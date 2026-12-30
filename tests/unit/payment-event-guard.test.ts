import { createHmac } from 'node:crypto'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { POST as paddle } from '@/app/api/billing/webhook/paddle/route'
import { POST as creem } from '@/app/api/billing/webhook/creem/route'
import { acceptsBillingEvents } from '@/lib/billing/event-environment'
import { createMemoryDurableLedger, type MemoryDurableLedger } from '@/lib/billing/ledger'

const secret = 'local-only-test-key'.repeat(2)
let ledger: MemoryDurableLedger
vi.mock('@/lib/billing/ledger', async load => ({
  ...await load<typeof import('@/lib/billing/ledger')>(),
  getDurableLedger: () => ledger,
}))

beforeEach(() => {
  ledger = createMemoryDurableLedger()
  vi.stubEnv('VERCEL_ENV', 'preview')
  vi.stubEnv('PADDLE_ENV', 'sandbox')
  vi.stubEnv('PADDLE_API_KEY', 'pdl_sdbx_apikey_fixture')
  vi.stubEnv('PADDLE_PRICE_TIER1', 'pri_single')
  vi.stubEnv('PADDLE_PRICE_TIER2', 'pri_season')
  vi.stubEnv('PADDLE_WEBHOOK_SECRET', secret)
  vi.stubEnv('CREEM_ENV', 'test')
  vi.stubEnv('CREEM_API_KEY', 'creem_test_fixture')
  vi.stubEnv('CREEM_PRODUCT_TIER1', 'prod_single')
  vi.stubEnv('CREEM_PRODUCT_TIER2', 'prod_season')
  vi.stubEnv('CREEM_WEBHOOK_SECRET', secret)
})
afterEach(() => vi.unstubAllEnvs())

function deliver(provider: 'paddle' | 'creem', extra: Record<string, unknown> = {}) {
  const isPaddle = provider === 'paddle'
  const metadata = { subject: 'fixture', sku: 'tier2_season_pass' }
  const body = JSON.stringify(isPaddle ? {
    event_type: 'transaction.completed', event_id: 'evt_123',
    data: {
      id: 'txn_123', currency_code: 'USD', details: { totals: { grand_total: '2900' } },
      items: [{ price: { id: 'pri_season' }, quantity: 1 }], custom_data: metadata, ...extra,
    },
  } : {
    eventType: 'checkout.completed', id: 'evt_123',
    object: { id: 'ch_123', product: { id: 'prod_season' }, metadata,
      order: { transaction: 'txn_123', amount_paid: 2900, currency: 'USD' }, ...extra },
  })
  const ts = Math.floor(Date.now() / 1000)
  const sig = createHmac('sha256', secret).update(isPaddle ? ts + ':' + body : body).digest('hex')
  return (isPaddle ? paddle : creem)(new Request('https://atlas.example/api/billing/webhook/' + provider, {
    method: 'POST', body, headers: { [provider + '-signature']: isPaddle ? 'ts=' + ts + ';h1=' + sig : sig },
  }))
}

describe('payment environment and product validation', () => {
  it.each(['paddle', 'creem'] as const)('keeps %s test orders out of production even when correctly signed', async provider => {
    vi.stubEnv('VERCEL_ENV', 'production')
    expect(await (await deliver(provider)).json()).toMatchObject({ ignored: true, reason: 'environment_mismatch' })
    expect(await ledger.listOrdersBySubject('fixture')).toHaveLength(0)
  })

  it('allows a live refund from the previous processor after checkout switches', () => {
    const env = { VERCEL_ENV: 'production', BILLING_PROVIDER: 'creem',
      PADDLE_API_KEY: 'pdl_live_apikey_fixture', PADDLE_ENV: 'live' }
    expect(acceptsBillingEvents('paddle', env)).toBe(true)
    expect(acceptsBillingEvents('paddle', { ...env, PADDLE_ENV: 'sandbox' })).toBe(false)
    expect(acceptsBillingEvents('paddle', { ...env, VERCEL_ENV: 'preview' })).toBe(false)
  })

  it.each([
    ['paddle', { items: [{ price: { id: 'pri_single' }, quantity: 1 }] }],
    ['paddle', { items: [{ price: { id: 'pri_season' }, quantity: 2 }] }],
    ['paddle', { items: [] }],
    ['paddle', { currency_code: 'JPY' }],
    ['paddle', { custom_data: { subject: 'fixture', sku: 'tier2_upgrade_from_t1' } }],
    ['creem', { product: { id: 'prod_single' } }],
    ['creem', { metadata: { subject: 'fixture', sku: 'tier2_upgrade_from_t1' } }],
    ['creem', { order: { transaction: 'txn_123', amount_paid: 2900, currency: 'JPY' } }],
  ] as const)('rejects mismatched %s receipts and supports a corrected retry (#%#)', async (provider, extra) => {
    expect((await deliver(provider, extra)).status).toBe(500)
    expect(await ledger.listOrdersBySubject('fixture')).toHaveLength(0)
    expect(await (await deliver(provider)).json()).toMatchObject({ status: 'paid' })
    expect((await ledger.getEntitlement('fixture'))?.tier).toBe('tier2_season')
  })
})
