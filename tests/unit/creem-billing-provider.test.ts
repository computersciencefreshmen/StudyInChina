import { createHmac } from 'node:crypto'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import {
  CreemPaymentProvider,
  getPublicCreemConfig,
  verifyCreemWebhookSignature,
} from '@/lib/billing/creem-provider'
import {
  createMemoryDurableLedger,
  type DurableLedger,
} from '@/lib/billing/ledger'
import { BillingUnavailableError, PaddlePaymentProvider } from '@/lib/billing/paddle-provider'
import {
  getPaymentProvider,
  getPaymentProviderById,
  resolveActivePaymentProviderId,
} from '@/lib/billing/provider'

const hoisted = vi.hoisted(() => ({
  ledger: null as DurableLedger | null,
  session: vi.fn(),
}))

vi.mock('@/lib/billing/ledger', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/lib/billing/ledger')>()
  return {
    ...actual,
    getDurableLedger: (env?: NodeJS.ProcessEnv) => {
      if (env !== undefined) return actual.getDurableLedger(env)
      if (!hoisted.ledger) hoisted.ledger = actual.createMemoryDurableLedger()
      return hoisted.ledger
    },
  }
})

vi.mock('@/lib/student-account', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/lib/student-account')>()
  return {
    ...actual,
    loadStudentSession: hoisted.session,
  }
})

import { POST as checkoutPost } from '@/app/api/billing/checkout/route'
import { GET as entitlementsGet } from '@/app/api/billing/entitlements/route'
import { POST as creemWebhookPost } from '@/app/api/billing/webhook/creem/route'

const TEST_CREEM_WEBHOOK_SECRET = 'whsec_creem_test_secret_1234567890abcdef'

function signCreemPayload(rawBody: string, secret = TEST_CREEM_WEBHOOK_SECRET): string {
  return createHmac('sha256', secret).update(rawBody).digest('hex')
}

function makeCreemCheckoutCompletedPayload(overrides?: {
  eventId?: string
  transactionId?: string
  orderId?: string
  subject?: string
  sku?: string
  amountCents?: number
  taxCents?: number
  currency?: string
  email?: string
  country?: string
  cycleIds?: string[] | string
  appliedCreditOrderId?: string
}) {
  return JSON.stringify({
    id: overrides?.eventId ?? 'evt_creem_chk_1',
    eventType: 'checkout.completed',
    created_at: 1797471200000,
    object: {
      id: 'ch_creem_sess_1',
      status: 'completed',
      customer: {
        id: 'cust_creem_1',
        email: overrides?.email ?? 'student@example.com',
        country: overrides?.country ?? 'PK',
      },
      product: {
        id: overrides?.sku?.startsWith('tier2_') ? 'prod_tier2_test' : 'prod_tier1_test',
        name: 'Single-School Pack',
        price: overrides?.amountCents ?? 990,
        currency: overrides?.currency ?? 'USD',
      },
      order: {
        id: overrides?.orderId ?? 'ord_creem_1',
        transaction: overrides?.transactionId ?? 'tran_creem_1',
        amount: overrides?.amountCents ?? 990,
        tax_amount: overrides?.taxCents ?? 0,
        currency: overrides?.currency ?? 'USD',
      },
      transaction: {
        id: overrides?.transactionId ?? 'tran_creem_1',
        amount: overrides?.amountCents ?? 990,
        tax: overrides?.taxCents ?? 0,
        total: overrides?.amountCents ?? 990,
        currency: overrides?.currency ?? 'USD',
      },
      metadata: {
        referenceId: overrides?.subject ?? 'subj_creem_1',
        subject: overrides?.subject ?? 'subj_creem_1',
        sku: overrides?.sku ?? 'tier1_single_eval',
        cycleIds: overrides?.cycleIds ?? JSON.stringify(['cycle-sjtu-2027']),
        ...(overrides?.appliedCreditOrderId
          ? { appliedCreditOrderId: overrides.appliedCreditOrderId }
          : {}),
      },
    },
  })
}

function makeCreemWebhookRequest(rawBody: string, signature?: string) {
  const headers = new Headers({ 'content-type': 'application/json' })
  if (signature !== undefined) {
    headers.set('creem-signature', signature)
  }
  return new Request('https://atlas.example/api/billing/webhook/creem', {
    method: 'POST',
    headers,
    body: rawBody,
  })
}

beforeEach(() => {
  vi.clearAllMocks()
  hoisted.ledger = createMemoryDurableLedger()
  hoisted.session.mockResolvedValue({
    session: 'sess-key',
    identity: 'a'.repeat(64) + '.' + 'b'.repeat(43),
    generation: 'b'.repeat(43),
    account: 'studyinchina:student:v1:account:subj_creem_1',
    challenge: 'studyinchina:student:v1:code:subj_creem_1',
    subject: 'subj_creem_1',
  })

  vi.stubEnv('NODE_ENV', 'test')
  vi.stubEnv('NEXT_PUBLIC_SITE_URL', 'https://atlas.example')
  vi.stubEnv('STUDENT_WORKSPACE_SECRET', 'w'.repeat(32))
  vi.stubEnv('RATE_LIMIT_SALT', 'r'.repeat(32))
  vi.stubEnv('BILLING_PROVIDER', 'creem')
  vi.stubEnv('CREEM_API_KEY', '')
  vi.stubEnv('CREEM_WEBHOOK_SECRET', TEST_CREEM_WEBHOOK_SECRET)
  vi.stubEnv('CREEM_PRODUCT_TIER1', 'prod_tier1_test')
  vi.stubEnv('CREEM_PRODUCT_TIER2', 'prod_tier2_test')
  vi.stubEnv('CREEM_PRODUCT_TIER2_UPGRADE', '')
  vi.stubEnv('BILLING_MOCK_MODE', '')
})

afterEach(() => {
  vi.unstubAllEnvs()
  vi.restoreAllMocks()
})

describe('Creem PaymentProvider & webhook stack', () => {
  it('verifies creem-signature bare hex HMAC-SHA256 cleanly and rejects tampered payloads', () => {
    const body = makeCreemCheckoutCompletedPayload()
    const validSig = signCreemPayload(body)

    expect(
      verifyCreemWebhookSignature(
        body,
        new Headers({ 'creem-signature': validSig }),
        TEST_CREEM_WEBHOOK_SECRET,
      ),
    ).toBe(true)

    expect(
      verifyCreemWebhookSignature(
        body,
        new Headers({ 'creem-signature': validSig.toUpperCase() }),
        TEST_CREEM_WEBHOOK_SECRET,
      ),
    ).toBe(true)

    expect(
      verifyCreemWebhookSignature(
        body.replace('990', '9999'),
        new Headers({ 'creem-signature': validSig }),
        TEST_CREEM_WEBHOOK_SECRET,
      ),
    ).toBe(false)

    expect(
      verifyCreemWebhookSignature(
        body,
        new Headers({ 'creem-signature': signCreemPayload(body, 'wrong_secret') }),
        TEST_CREEM_WEBHOOK_SECRET,
      ),
    ).toBe(false)

    expect(
      verifyCreemWebhookSignature(
        body,
        new Headers({ 'creem-signature': 'not-valid-hex' }),
        TEST_CREEM_WEBHOOK_SECRET,
      ),
    ).toBe(false)

    expect(verifyCreemWebhookSignature(body, new Headers(), TEST_CREEM_WEBHOOK_SECRET)).toBe(false)
  })

  it('routes active payment provider deterministically while preserving Paddle backward compatibility', () => {
    expect(resolveActivePaymentProviderId({})).toBe('paddle')
    expect(getPaymentProvider({ env: {} })).toBeInstanceOf(PaddlePaymentProvider)

    expect(resolveActivePaymentProviderId({ CREEM_API_KEY: 'creem_test_abc' })).toBe('creem')
    expect(getPaymentProvider({ env: { CREEM_API_KEY: 'creem_test_abc' } })).toBeInstanceOf(CreemPaymentProvider)

    expect(resolveActivePaymentProviderId({ BILLING_PROVIDER: 'paddle', CREEM_API_KEY: 'creem_test_abc' })).toBe('paddle')
    expect(resolveActivePaymentProviderId({ BILLING_PROVIDER: 'creem' })).toBe('creem')

    expect(getPaymentProviderById('creem')).toBeInstanceOf(CreemPaymentProvider)
    expect(getPaymentProviderById('paddle')).toBeInstanceOf(PaddlePaymentProvider)

    expect(getPublicCreemConfig({
      CREEM_API_KEY: 'creem_test_123',
      CREEM_PRODUCT_TIER1: 'prod_1',
      CREEM_PRODUCT_TIER2: 'prod_2',
      CREEM_WEBHOOK_SECRET: 'sec_1',
    })).toEqual({ configured: true, env: 'test' })

    expect(getPublicCreemConfig({
      CREEM_API_KEY: 'creem_live_123',
      CREEM_PRODUCT_TIER1: 'prod_1',
      CREEM_PRODUCT_TIER2: 'prod_2',
      CREEM_WEBHOOK_SECRET: 'sec_1',
    })).toEqual({ configured: true, env: 'production' })
  })

  it('creates Creem checkouts against test/prod base URLs and mints once fixed discounts on Tier 1 upgrade', async () => {
    const calls: Array<{ url: string; apiKey: string | null; body: Record<string, unknown> }> = []
    const mockFetch: typeof fetch = async (input, init) => {
      const url = typeof input === 'string' ? input : input.toString()
      const headers = new Headers(init?.headers)
      const body = JSON.parse(String(init?.body ?? '{}')) as Record<string, unknown>
      calls.push({ url, apiKey: headers.get('x-api-key'), body })

      if (url.endsWith('/v1/discounts')) {
        return new Response(JSON.stringify({ id: 'dis_test_1', code: body.code }), { status: 200 })
      }
      if (url.endsWith('/v1/checkouts')) {
        return new Response(
          JSON.stringify({ id: 'ch_test_123', checkout_url: 'https://creem.io/test/checkout/prod_1/ch_test_123' }),
          { status: 200 },
        )
      }
      return new Response('{}', { status: 404 })
    }

    const testProvider = new CreemPaymentProvider({
      env: {
        NODE_ENV: 'production',
        CREEM_API_KEY: 'creem_test_key_xyz',
        CREEM_PRODUCT_TIER1: 'prod_t1',
        CREEM_PRODUCT_TIER2: 'prod_t2',
      },
      fetcher: mockFetch,
    })

    const t1 = await testProvider.createCheckout({
      sku: 'tier1_single_eval',
      subject: 'subj_creem_1',
      locale: 'en',
      targetCycleIds: ['cycle-sjtu-2027'],
      successUrl: 'https://atlas.example/en/match?checkout=success',
      cancelUrl: 'https://atlas.example/en/match?checkout=cancelled',
    })

    expect(t1.providerSessionId).toBe('ch_test_123')
    expect(t1.checkoutUrl).toBe('https://creem.io/test/checkout/prod_1/ch_test_123')
    expect(calls[0]?.url).toBe('https://test-api.creem.io/v1/checkouts')
    expect(calls[0]?.apiKey).toBe('creem_test_key_xyz')
    expect(calls[0]?.body.product_id).toBe('prod_t1')
    expect((calls[0]?.body.metadata as Record<string, string>).referenceId).toBe('subj_creem_1')

    const upg = await testProvider.createCheckout({
      sku: 'tier2_upgrade_from_t1',
      subject: 'subj_creem_1',
      locale: 'zh',
      appliedCreditOrderId: 'ord_t1_prev',
      creditDiscountCents: 990,
      overrideAmountCents: 1910,
      currency: 'USD',
      successUrl: 'https://atlas.example/zh/match?checkout=success',
      cancelUrl: 'https://atlas.example/zh/match?checkout=cancelled',
    })

    expect(upg.providerSessionId).toBe('ch_test_123')
    expect(calls[1]?.url).toBe('https://test-api.creem.io/v1/discounts')
    expect(calls[1]?.body.type).toBe('fixed')
    expect(calls[1]?.body.amount).toBe(990)
    expect(calls[1]?.body.duration).toBe('once')
    expect(calls[2]?.url).toBe('https://test-api.creem.io/v1/checkouts')
    expect(calls[2]?.body.product_id).toBe('prod_t2')
    expect(calls[2]?.body.discount_code).toBe(calls[1]?.body.code)

    // Live key targets production api.creem.io
    const liveProvider = new CreemPaymentProvider({
      env: {
        NODE_ENV: 'production',
        CREEM_API_KEY: 'creem_live_key_xyz',
        CREEM_PRODUCT_TIER1: 'prod_live_t1',
        CREEM_PRODUCT_TIER2: 'prod_live_t2',
      },
      fetcher: mockFetch,
    })
    await liveProvider.createCheckout({
      sku: 'tier2_season_pass',
      subject: 'subj_live_1',
      locale: 'en',
      successUrl: 'https://atlas.example/en/match?checkout=success',
      cancelUrl: 'https://atlas.example/en/match?checkout=cancelled',
    })
    expect(calls[3]?.url).toBe('https://api.creem.io/v1/checkouts')

    // Tier 3 waitlist check and unconfigured production 503 guard
    await expect(
      testProvider.createCheckout({
        sku: 'tier3_doc_polish',
        subject: 'subj_creem_1',
        locale: 'en',
        successUrl: 'https://atlas.example/en/match?checkout=success',
        cancelUrl: 'https://atlas.example/en/match?checkout=cancelled',
      }),
    ).rejects.toThrow('tier3_waitlist_only')

    const unconfiguredProd = new CreemPaymentProvider({ env: { NODE_ENV: 'production' } })
    await expect(
      unconfiguredProd.createCheckout({
        sku: 'tier1_single_eval',
        subject: 'subj_creem_1',
        locale: 'en',
        successUrl: 'https://atlas.example/en/match?checkout=success',
        cancelUrl: 'https://atlas.example/en/match?checkout=cancelled',
      }),
    ).rejects.toBeInstanceOf(BillingUnavailableError)
  })

  it('normalizes Creem webhooks (checkout.completed, refund.created, dispute.created) and handles /api/billing/webhook/creem end-to-end', async () => {
    // 1. Invalid signature -> 401
    const badRes = await creemWebhookPost(
      makeCreemWebhookRequest(makeCreemCheckoutCompletedPayload(), '0'.repeat(64)),
    )
    expect(badRes.status).toBe(401)

    // 2. Valid checkout.completed grants tier1_single entitlement & cycle unlock
    const chkPayload = makeCreemCheckoutCompletedPayload({
      eventId: 'evt_creem_t1_1',
      transactionId: 'tran_creem_t1_1',
      subject: 'subj_creem_1',
      sku: 'tier1_single_eval',
      cycleIds: ['cycle-sjtu-2027'],
    })
    const okRes = await creemWebhookPost(makeCreemWebhookRequest(chkPayload, signCreemPayload(chkPayload)))
    expect(okRes.status).toBe(200)
    const okJson = await okRes.json()
    expect(okJson).toMatchObject({ ok: true, status: 'paid' })

    const entAfterBuy = await hoisted.ledger!.getEntitlement('subj_creem_1')
    expect(entAfterBuy?.tier).toBe('tier1_single')
    expect(entAfterBuy?.status).toBe('active')
    expect(entAfterBuy?.unlockedCycleIds).toContain('cycle-sjtu-2027')

    // 3. Duplicate replay is idempotent
    const dupRes = await creemWebhookPost(makeCreemWebhookRequest(chkPayload, signCreemPayload(chkPayload)))
    expect(dupRes.status).toBe(200)
    expect(await dupRes.json()).toMatchObject({ ok: true, duplicate: true })

    // 4. Refund webhook claws back entitlement
    const refundPayload = JSON.stringify({
      id: 'evt_creem_ref_1',
      eventType: 'refund.created',
      created_at: 1797471300000,
      object: {
        id: 'ref_1',
        status: 'succeeded',
        refund_amount: 990,
        refund_currency: 'USD',
        transaction: { id: 'tran_creem_t1_1', amount_paid: 990, refunded_amount: 990, currency: 'USD' },
        metadata: { subject: 'subj_creem_1', sku: 'tier1_single_eval' },
      },
    })
    const refRes = await creemWebhookPost(makeCreemWebhookRequest(refundPayload, signCreemPayload(refundPayload)))
    expect(refRes.status).toBe(200)

    const entAfterRefund = await hoisted.ledger!.getEntitlement('subj_creem_1')
    expect(entAfterRefund?.tier).toBe('otp_free')
    expect(entAfterRefund?.unlockedCycleIds).toEqual([])

    // 5. Dispute webhook marks suspended_clawback
    const buy2Payload = makeCreemCheckoutCompletedPayload({
      eventId: 'evt_creem_t2_2',
      transactionId: 'tran_creem_t2_2',
      orderId: 'ord_creem_t2_2',
      subject: 'subj_creem_2',
      sku: 'tier2_season_pass',
      amountCents: 2900,
    })
    await creemWebhookPost(makeCreemWebhookRequest(buy2Payload, signCreemPayload(buy2Payload)))
    const disputePayload = JSON.stringify({
      id: 'evt_creem_dsp_1',
      eventType: 'dispute.created',
      created_at: 1797471400000,
      object: {
        id: 'dsp_1',
        transaction: { id: 'tran_creem_t2_2', amount: 2900, currency: 'USD' },
        metadata: { subject: 'subj_creem_2', sku: 'tier2_season_pass' },
      },
    })
    const dspRes = await creemWebhookPost(makeCreemWebhookRequest(disputePayload, signCreemPayload(disputePayload)))
    expect(dspRes.status).toBe(200)
    const orderAfterDispute = await hoisted.ledger!.findOrderByProviderOrderId('tran_creem_t2_2')
    expect(orderAfterDispute?.status).toBe('disputed')
    const entAfterDispute = await hoisted.ledger!.getEntitlement('subj_creem_2')
    expect(entAfterDispute?.tier).toBe('otp_free')
  })

  it('triggers Creem POST /v1/refunds automatically on duplicate upgrade credit conflict', async () => {
    const refundCalls: Array<{ url: string; body: Record<string, unknown> }> = []
    vi.stubEnv('CREEM_API_KEY', 'creem_test_conflict_key')
    vi.stubGlobal('fetch', async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = typeof input === 'string' ? input : input.toString()
      const body = JSON.parse(String(init?.body ?? '{}')) as Record<string, unknown>
      refundCalls.push({ url, body })
      return new Response(JSON.stringify({ id: 'ref_auto_1', status: 'pending' }), { status: 200 })
    })

    // First grant Tier 1 order
    const t1 = makeCreemCheckoutCompletedPayload({
      eventId: 'evt_c_t1',
      transactionId: 'tran_c_t1',
      orderId: 'ord_c_t1',
      subject: 'subj_conflict_1',
      sku: 'tier1_single_eval',
    })
    await creemWebhookPost(makeCreemWebhookRequest(t1, signCreemPayload(t1)))
    const t1Order = await hoisted.ledger!.findOrderByProviderOrderId('tran_c_t1')
    expect(t1Order?.id).toBeTruthy()

    // First upgrade consumes the Tier 1 credit
    const up1 = makeCreemCheckoutCompletedPayload({
      eventId: 'evt_c_up1',
      transactionId: 'tran_c_up1',
      orderId: 'ord_c_up1',
      subject: 'subj_conflict_1',
      sku: 'tier2_upgrade_from_t1',
      amountCents: 1910,
      appliedCreditOrderId: t1Order!.id,
    })
    await creemWebhookPost(makeCreemWebhookRequest(up1, signCreemPayload(up1)))

    // Second concurrent upgrade reusing the same credit triggers conflict refund
    const up2 = makeCreemCheckoutCompletedPayload({
      eventId: 'evt_c_up2',
      transactionId: 'tran_c_up2',
      orderId: 'ord_c_up2',
      subject: 'subj_conflict_1',
      sku: 'tier2_upgrade_from_t1',
      amountCents: 1910,
      appliedCreditOrderId: t1Order!.id,
    })
    const up2Res = await creemWebhookPost(makeCreemWebhookRequest(up2, signCreemPayload(up2)))
    expect(up2Res.status).toBe(200)
    expect(await up2Res.json()).toMatchObject({
      ok: true,
      conflictRefundTriggered: true,
      refunded: false,
      status: 'refund_pending',
    })
    expect(refundCalls).toHaveLength(1)
    expect(refundCalls[0]?.url).toBe('https://test-api.creem.io/v1/refunds')
    expect(refundCalls[0]?.body).toEqual({ transaction_id: 'tran_c_up2' })
  })

  it('serves /api/billing/checkout and /api/billing/entitlements with provider=creem metadata', async () => {
    const chkReq = new Request('https://atlas.example/api/billing/checkout', {
      method: 'POST',
      headers: { origin: 'https://atlas.example', 'content-type': 'application/json' },
      body: JSON.stringify({
        sku: 'tier2_season_pass',
        locale: 'zh',
      }),
    })
    const chkRes = await checkoutPost(chkReq)
    expect(chkRes.status).toBe(200)
    const chkJson = await chkRes.json()
    expect(chkJson.provider).toBe('creem')
    expect(chkJson.providerSessionId).toMatch(/^mock_creem_chk_/)
    expect(chkJson.checkoutUrl).toContain('mock_checkout=1')
    expect(chkJson.paddle).toBeUndefined()
    expect(chkJson.creem).toEqual({ configured: false, env: 'unconfigured' })

    const entRes = await entitlementsGet(new Request('https://atlas.example/api/billing/entitlements'))
    expect(entRes.status).toBe(200)
    const entJson = await entRes.json()
    expect(entJson.provider).toBe('creem')
    expect(entJson.billing.hasClientToken).toBe(false)
  })
})
