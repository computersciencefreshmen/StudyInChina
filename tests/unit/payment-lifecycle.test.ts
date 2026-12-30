import { createHash, createHmac } from 'node:crypto'
import { computeUpgradeQuote } from '@/lib/billing/entitlements'
import { PaddlePaymentProvider } from '@/lib/billing/paddle-provider'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { POST as paddle } from '@/app/api/billing/webhook/paddle/route'
import { POST as creem } from '@/app/api/billing/webhook/creem/route'
import { POST as checkout } from '@/app/api/billing/checkout/route'
import { createMemoryDurableLedger, type MemoryDurableLedger } from '@/lib/billing/ledger'

let ledger: MemoryDurableLedger
const subject = 'student_lifecycle'
const secret = 'local_only_webhook_signing_key_12345'
const origin = 'https://atlas.example'
vi.mock('@/lib/billing/ledger', async load => ({
  ...await load<typeof import('@/lib/billing/ledger')>(),
  getDurableLedger: () => ledger,
}))
vi.mock('@/lib/student-account', async load => ({
  ...await load<typeof import('@/lib/student-account')>(),
  loadStudentSession: async () => ({ subject, account: 'test' }),
}))

beforeEach(() => {
  ledger = createMemoryDurableLedger()
  vi.stubEnv('NEXT_PUBLIC_SITE_URL', origin)
  vi.stubEnv('PADDLE_ENV', 'sandbox')
  vi.stubEnv('PADDLE_API_KEY', 'sandbox_dummy')
  vi.stubEnv('PADDLE_PRICE_TIER1', 'pri_single')
  vi.stubEnv('PADDLE_PRICE_TIER2', 'pri_season')
  vi.stubEnv('PADDLE_WEBHOOK_SECRET', secret)
  vi.stubEnv('CREEM_WEBHOOK_SECRET', secret)
  vi.stubEnv('CREEM_API_KEY', 'creem_test_dummy')
  vi.stubEnv('CREEM_PRODUCT_TIER1', 'prod_single')
  vi.stubEnv('CREEM_PRODUCT_TIER2', 'prod_season')
  vi.stubEnv('BILLING_PROVIDER', 'paddle')
  vi.stubEnv('UPSTASH_REDIS_REST_URL', '')
  vi.stubEnv('VERCEL_ENV', 'preview')
  vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('unexpected external call')))
})
afterEach(() => {
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
  vi.unstubAllEnvs()
})

async function send(id: string, event: string, data: object, provider: 'paddle' | 'creem' = 'paddle') {
  const body = JSON.stringify(provider === 'paddle'
    ? { event_id: id, event_type: event, data }
    : { id, eventType: event, object: data })
  const time = Math.floor(Date.now() / 1000)
  const signature = createHmac('sha256', secret).update(provider === 'paddle' ? time + ':' + body : body).digest('hex')
  const request = new Request(origin + '/api/billing/webhook/' + provider, {
    method: 'POST', body,
    headers: { [provider + '-signature']: provider === 'paddle' ? 'ts=' + time + ';h1=' + signature : signature },
  })
  const response = await (provider === 'paddle' ? paddle : creem)(request)
  return { http: response.status, ...await response.json() }
}

function pay(eventId = 'evt_payment', txn = 'txn_single', amount = '990', credit?: string) {
  return send(eventId, 'transaction.completed', {
    id: txn, currency_code: 'USD', details: { totals: { grand_total: amount, tax: '0' } },
    items: [{ price: { id: credit ? 'pri_season' : 'pri_single' }, quantity: 1 }],
    custom_data: {
      subject, sku: credit ? 'tier2_upgrade_from_t1' : 'tier1_single_eval',
      cycleIds: ['cycle-test'], appliedCreditOrderId: credit,
    },
  })
}
function adjustment(id: string, status = 'approved', type = 'full', total = '990', event = 'adjustment.created') {
  return send(id, event, {
    id: 'adj_' + id, transaction_id: 'txn_single', action: 'refund', status, type,
    currency_code: 'USD', totals: { total },
  })
}
function upgrade() {
  return checkout(new Request(origin + '/api/billing/checkout', {
    method: 'POST', headers: { origin, 'content-type': 'application/json' },
    body: JSON.stringify({ sku: 'tier2_upgrade_from_t1', locale: 'en', currency: 'USD' }),
  }))
}

describe('settled payments and reversals', () => {
  it.each([
    { total: '1078', tax: '88', credit: '0', grand_total: '1078', grand_total_tax: '88', net: 990 },
    { total: '1078', tax: '88', credit: '539', grand_total: '539', grand_total_tax: '44', net: 495 },
    { total: '990', tax: '81', credit: '0', grand_total: '990', grand_total_tax: '81', net: 909 },
    { total: '1078', tax: '88', credit: '0', grand_total: '1078', grand_total_tax: undefined, net: 990 },
  ])('uses the tax included in the settled amount for upgrade credit (#%#)', async ({ net, ...totals }) => {
    const receipt = await send('evt_tax', 'transaction.completed', {
      id: 'txn_tax', currency_code: 'USD', details: { totals },
      items: [{ price: { id: 'pri_single' }, quantity: 1 }],
      custom_data: { subject, sku: 'tier1_single_eval', cycleIds: ['cycle-test'] },
    })
    expect(receipt).toMatchObject({ http: 200, status: 'paid' })
    expect((await ledger.findOrderById(receipt.orderId))?.netAmountCents).toBe(net)
    expect(await computeUpgradeQuote(ledger, subject, 2900, 'USD')).toMatchObject({
      sourceNetPaidCents: net, unusedCreditCents: net, deltaCents: 2900 - net,
    })
  })

  it('retains a signed reversal delivered before the checkout, even on redelivery', async () => {
    expect(await adjustment('evt_early')).toMatchObject({ deferred: true })
    expect(await pay()).toMatchObject({ ignored: true, status: 'refunded' })
    expect(await adjustment('evt_early')).toMatchObject({ duplicate: true })
    expect(await ledger.getEntitlement(subject)).toBeNull()
  })

  it('waits for actual approval before withdrawing access', async () => {
    await pay()
    await adjustment('evt_review', 'pending_approval')
    await adjustment('evt_denied', 'rejected', 'full', '990', 'adjustment.updated')
    expect((await ledger.getEntitlement(subject))?.tier).toBe('tier1_single')
    await adjustment('evt_approved', 'approved', 'full', '990', 'adjustment.updated')
    expect((await ledger.getEntitlement(subject))?.tier).toBe('otp_free')
    expect((await pay('evt_late')).status).toBe('refunded')
  })

  it('uses the processor balance for multiple partial refunds, including repeated notifications', async () => {
    await pay()
    let remaining = '495'
    vi.stubGlobal('fetch', async () => Response.json({ data: {
      id: 'txn_single', currency_code: 'USD',
      details: { totals: { grand_total: '990' }, adjusted_totals: { grand_total: remaining } },
    } }))
    await adjustment('evt_first', 'approved', 'partial', '495')
    await adjustment('evt_replay', 'approved', 'partial', '495')
    expect((await ledger.getEntitlement(subject))?.tier).toBe('tier1_single')
    remaining = '0'
    await adjustment('evt_second', 'approved', 'partial', '495')
    expect((await ledger.getEntitlement(subject))?.tier).toBe('otp_free')
  })

  it('retries unreadable partial balances and rejects zero or missing payment amounts', async () => {
    expect((await pay('evt_unknown', 'txn_single', 'unknown')).ignored).toBe(true)
    expect((await pay('evt_zero', 'txn_single', '0')).ignored).toBe(true)
    expect(await ledger.getEntitlement(subject)).toBeNull()
    await pay()
    expect((await adjustment('evt_part', 'approved', 'partial', '100')).http).toBe(500)
    expect((await ledger.getEntitlement(subject))?.tier).toBe('tier1_single')
  })

  it('retries a failed refund, then suppresses further refunds for the same transaction', async () => {
    const { orderId } = await pay()
    await pay('evt_upgrade', 'txn_upgrade', '1910', orderId)
    const api = vi.fn()
      .mockResolvedValueOnce(Response.json({}, { status: 503 }))
      .mockResolvedValueOnce(Response.json({ data: { id: 'adj', status: 'pending_approval' } }))
    vi.stubGlobal('fetch', api)
    const conflict = (id: string) => pay(id, 'txn_duplicate', '1910', orderId)
    expect((await conflict('evt_failure')).http).toBe(500)
    expect(await conflict('evt_failure')).toMatchObject({ http: 200, refunded: false, status: 'refund_pending' })
    expect((await conflict('evt_again')).duplicate).toBe(true)
    expect(api).toHaveBeenCalledTimes(2)
    const log = vi.spyOn(console, 'error').mockImplementation(() => undefined)
    const rejected = () => send('evt_rejection', 'adjustment.updated', {
      id: 'adj', transaction_id: 'txn_duplicate', action: 'refund', status: 'rejected', type: 'full',
    })
    expect((await rejected()).manualReview).toBe(true)
    expect((await rejected()).duplicate).toBe(true)
    const review = 'refund-review:' + createHash('sha256').update('txn_duplicate').digest('hex')
    expect(await ledger.getWebhookEventHash('paddle', review)).toBeTruthy()
    expect(log).toHaveBeenCalledTimes(1)
    expect(log.mock.calls[0][0]).toContain('billing.refund_rejected')
    expect(log.mock.calls[0][0]).not.toContain(subject)
    expect((await conflict('evt_after_rejection')).manualReview).toBe(true)
    expect(api).toHaveBeenCalledTimes(2)
    expect((await ledger.getEntitlement(subject))?.tier).toBe('tier2_season')
  })

  it('releases both locks when the refund adapter throws before submitting', async () => {
    const { orderId } = await pay()
    await pay('evt_upgrade', 'txn_upgrade', '1910', orderId)
    const api = vi.spyOn(PaddlePaymentProvider.prototype, 'issueRefund')
      .mockRejectedValueOnce(new Error('adapter not configured'))
      .mockResolvedValueOnce({ refunded: true })
    const retry = () => pay('evt_conflict', 'txn_duplicate', '1910', orderId)
    expect((await retry()).http).toBe(500)
    expect((await retry()).refunded).toBe(true)
    expect(api).toHaveBeenCalledTimes(2)
  })

  it('compares Creem refunds in buyer currency and waits for the cumulative paid amount', async () => {
    await send('evt_creem', 'checkout.completed', {
      id: 'ch_1', product: { id: 'prod_single' }, metadata: { subject, sku: 'tier1_single_eval', cycleIds: '["cycle-test"]' },
      order: { amount_paid: 990, currency: 'USD', transaction: 'tran_1' },
    }, 'creem')
    const refund = (id: string, cumulative: number) => send(id, 'refund.created', {
      id: 'ref_' + id, status: 'succeeded', refund_amount: 495, refund_currency: 'EUR',
      transaction: { id: 'tran_1', currency: 'EUR', amount_paid: 990, refunded_amount: cumulative },
    }, 'creem')
    expect((await refund('evt_creem_part', 495)).ignored).toBe(true)
    expect((await ledger.getEntitlement(subject))?.tier).toBe('tier1_single')
    await refund('evt_creem_rest', 990)
    expect((await ledger.getEntitlement(subject))?.tier).toBe('otp_free')
  })

  it.each(['paddle', 'creem'])('does not create a full-price %s checkout with stale or missing credit', async provider => {
    vi.stubEnv('BILLING_PROVIDER', provider)
    const api = vi.fn(async (url: string) => url.endsWith('/pricing-preview')
      ? Response.json({ data: { currency_code: 'USD', details: { line_items: [{ totals: { subtotal: '2900' } }] } } })
      : Response.json({ data: {} }))
    vi.stubGlobal('fetch', api)
    expect((await upgrade()).status).toBe(409)
    await pay()
    expect((await upgrade()).status).toBe(503)
    expect(api.mock.calls.some(([url]) => url.endsWith('/discounts'))).toBe(true)
    expect(api.mock.calls.some(([url]) => /\/(transactions|checkouts)$/.test(url))).toBe(false)
  })
})
