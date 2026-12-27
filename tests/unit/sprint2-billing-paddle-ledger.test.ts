import { createHmac } from 'node:crypto'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { launchLocales } from '@/i18n/config'
import { getPricingPageCopy, getTermsPageCopy } from '@/i18n/pricing-terms'
import type { ApplicationChecklist } from '@/lib/application-checklist'
import type { ProgramFitEvaluation } from '@/lib/cv-insights-types'
import { UNIVERSITY_REALITY_CHECKS } from '@/lib/data/reality-checks'
import { decryptStudentEmail } from '@/lib/student-crypto'
import {
  computeUpgradeQuote,
  entitlementCacheKey,
  getEntitlements,
  invalidateEntitlementCache,
} from '@/lib/billing/entitlements'
import {
  createMemoryDurableLedger,
  getDurableLedger,
  MemoryDurableLedger,
  pseudonymizedSubjectId,
  type DurableLedger,
} from '@/lib/billing/ledger'
import {
  BillingUnavailableError,
  PaddlePaymentProvider,
  verifyPaddleWebhookSignature,
} from '@/lib/billing/paddle-provider'
import { buildPlaybookPrintHtml, generatePlaybookIcs } from '@/lib/export/playbook-export'

const hoisted = vi.hoisted(() => ({
  ledger: null as DurableLedger | null,
  session: vi.fn(),
  providerFactory: vi.fn(),
  realGetDurableLedger: null as null | ((env?: NodeJS.ProcessEnv) => DurableLedger),
}))

vi.mock('@/lib/billing/ledger', async importOriginal => {
  const actual = await importOriginal<typeof import('@/lib/billing/ledger')>()
  hoisted.realGetDurableLedger = actual.getDurableLedger
  return {
    ...actual,
    getDurableLedger: (env?: NodeJS.ProcessEnv) => {
      if (env !== undefined) return actual.getDurableLedger(env)
      if (!hoisted.ledger) hoisted.ledger = actual.createMemoryDurableLedger()
      return hoisted.ledger
    },
  }
})

vi.mock('@/lib/billing/provider', async importOriginal => {
  const actual = await importOriginal<typeof import('@/lib/billing/provider')>()
  return {
    ...actual,
    getPaymentProvider: (options?: Parameters<typeof actual.getPaymentProvider>[0]) =>
      hoisted.providerFactory(options) ?? actual.getPaymentProvider(options),
  }
})

vi.mock('@/lib/student-account', async importOriginal => {
  const actual = await importOriginal<typeof import('@/lib/student-account')>()
  return {
    ...actual,
    loadStudentSession: hoisted.session,
  }
})

import { POST as checkoutPost } from '@/app/api/billing/checkout/route'
import { GET as entitlementsGet } from '@/app/api/billing/entitlements/route'
import { POST as waitlistPost } from '@/app/api/billing/waitlist/route'
import { POST as paddleWebhookPost } from '@/app/api/billing/webhook/paddle/route'

const TEST_WEBHOOK_SECRET = 'pdl_ntfset_test_webhook_secret_1234567890'
const FORBIDDEN_BRANDING = /minimax|\bm4\b|M4/i

function signPaddlePayload(rawBody: string, secret = TEST_WEBHOOK_SECRET, ts = Math.floor(Date.now() / 1000)): string {
  const h1 = createHmac('sha256', secret).update(`${ts}:${rawBody}`).digest('hex')
  return `ts=${ts};h1=${h1}`
}

function makePaddleTransactionCompletedPayload(overrides?: {
  eventId?: string
  transactionId?: string
  subject?: string
  sku?: string
  buyerEmail?: string
  currency?: string
  total?: string
  tax?: string
  countryCode?: string
  cycleIds?: string[]
  appliedCreditOrderId?: string | null
}) {
  return JSON.stringify({
    event_id: overrides?.eventId ?? 'evt_txn_1',
    event_type: 'transaction.completed',
    data: {
      id: overrides?.transactionId ?? 'txn_01abc',
      items: [{ price: { id: overrides?.sku?.startsWith('tier2_') ? 'pri_season' : 'pri_single' }, quantity: 1 }],
      currency_code: overrides?.currency ?? 'USD',
      customer: {
        email: overrides?.buyerEmail ?? 'parent-card@example.com',
      },
      address: {
        country_code: overrides?.countryCode ?? 'US',
      },
      details: {
        totals: {
          currency_code: overrides?.currency ?? 'USD',
          subtotal: overrides?.total ?? '990',
          tax: overrides?.tax ?? '0',
          total: overrides?.total ?? '990',
          grand_total: overrides?.total ?? '990',
        },
      },
      custom_data: {
        subject: overrides?.subject ?? 'subj_student_1',
        sku: overrides?.sku ?? 'tier1_single_eval',
        cycleIds: overrides?.cycleIds ?? ['cycle-tsinghua-2027'],
        ...(overrides?.appliedCreditOrderId !== undefined
          ? { appliedCreditOrderId: overrides.appliedCreditOrderId }
          : {}),
      },
    },
  })
}

function makePaddleAdjustmentPayload(overrides: {
  eventId?: string
  transactionId: string
  action: 'refund' | 'credit' | 'chargeback' | 'chargeback_warning'
  total?: string
  currency?: string
}) {
  return JSON.stringify({
    event_id: overrides.eventId ?? `evt_adj_${overrides.action}`,
    event_type: 'adjustment.created',
    data: {
      id: 'adj_01xyz',
      transaction_id: overrides.transactionId,
      action: overrides.action,
      status: 'approved',
      type: 'full',
      currency_code: overrides.currency ?? 'USD',
      totals: {
        subtotal: overrides.total ?? '990',
        tax: '0',
        total: overrides.total ?? '990',
      },
      // Note: Paddle adjustment.created typically omits custom_data
    },
  })
}

function jsonRequest(url: string, method: string, body?: unknown, headers?: Record<string, string>) {
  return new Request(url, {
    method,
    headers: {
      origin: 'https://atlas.example',
      'content-type': 'application/json',
      ...headers,
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  })
}

function webhookRequest(rawBody: string, signature?: string) {
  const headers = new Headers({ 'content-type': 'application/json' })
  if (signature) headers.set('paddle-signature', signature)
  return new Request('https://atlas.example/api/billing/webhook/paddle', {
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
    account: 'studyinchina:student:v1:account:subj_student_1',
    challenge: 'studyinchina:student:v1:code:subj_student_1',
    subject: 'subj_student_1',
  })
  hoisted.providerFactory.mockImplementation(options => new PaddlePaymentProvider(options))

  vi.stubEnv('NODE_ENV', 'test')
  vi.stubEnv('NEXT_PUBLIC_SITE_URL', 'https://atlas.example')
  vi.stubEnv('STUDENT_WORKSPACE_SECRET', 'w'.repeat(32))
  vi.stubEnv('RATE_LIMIT_SALT', 'r'.repeat(32))
  vi.stubEnv('PADDLE_WEBHOOK_SECRET', TEST_WEBHOOK_SECRET)
  vi.stubEnv('PADDLE_API_KEY', '')
  vi.stubEnv('PADDLE_PRICE_TIER1', 'pri_single')
  vi.stubEnv('PADDLE_PRICE_TIER2', 'pri_season')
  vi.stubEnv('BILLING_MOCK_MODE', '')
  vi.stubEnv('TURSO_DATABASE_URL', '')
  vi.stubEnv('TURSO_AUTH_TOKEN', '')
  vi.stubEnv('NEON_HTTP_URL', '')
  vi.stubEnv('DATABASE_URL', '')
  vi.stubEnv('UPSTASH_REDIS_REST_URL', '')
  vi.stubEnv('UPSTASH_REDIS_REST_TOKEN', '')
  vi.stubEnv('TIER3_WEEKLY_SLOT_CAP', '5')
})

afterEach(() => {
  vi.unstubAllEnvs()
  vi.restoreAllMocks()
})

describe('1. Paddle PaymentProvider (paddle-provider.ts)', () => {
  it('calls Paddle POST /transactions with custom_data and single-use POST /discounts for Tier 1 -> Tier 2 upgrade', async () => {
    const fetchCalls: Array<{ url: string; method: string; auth: string | null; body: Record<string, unknown> }> = []
    const mockFetch: typeof fetch = async (input, init) => {
      const url = typeof input === 'string' ? input : input.toString()
      const headers = new Headers(init?.headers)
      const body = JSON.parse(String(init?.body ?? '{}')) as Record<string, unknown>
      fetchCalls.push({ url, method: init?.method ?? 'GET', auth: headers.get('authorization'), body })

      if (url.endsWith('/discounts')) {
        return new Response(JSON.stringify({ data: { id: 'dsc_single_use_1' } }), { status: 201 })
      }
      if (url.endsWith('/transactions')) {
        return new Response(
          JSON.stringify({
            data: {
              id: 'txn_live_999',
              checkout: { url: 'https://checkout.paddle.com/txn_live_999' },
            },
          }),
          { status: 201 },
        )
      }
      return new Response('{}', { status: 404 })
    }

    const provider = new PaddlePaymentProvider({
      env: {
        NODE_ENV: 'production',
        PADDLE_API_KEY: 'pdl_live_key',
        PADDLE_ENV: 'sandbox',
        PADDLE_PRICE_TIER1: 'pri_tier1_abc',
        PADDLE_PRICE_TIER2: 'pri_tier2_xyz',
      },
      fetcher: mockFetch,
    })

    const t1Result = await provider.createCheckout({
      sku: 'tier1_single_eval',
      subject: 'subj_abc',
      locale: 'en',
      targetCycleIds: ['cycle-sjtu-2027'],
      successUrl: 'https://atlas.example/en/match?checkout=success',
      cancelUrl: 'https://atlas.example/en/match?checkout=cancelled',
    })

    expect(t1Result).toEqual({
      checkoutUrl: 'https://checkout.paddle.com/txn_live_999',
      providerSessionId: 'txn_live_999',
    })
    expect(fetchCalls[0].url).toBe('https://sandbox-api.paddle.com/transactions')
    expect(fetchCalls[0].auth).toBe('Bearer pdl_live_key')
    expect(fetchCalls[0].body).toMatchObject({
      items: [{ price_id: 'pri_tier1_abc', quantity: 1 }],
      custom_data: {
        subject: 'subj_abc',
        sku: 'tier1_single_eval',
        cycleIds: ['cycle-sjtu-2027'],
        appliedCreditOrderId: null,
      },
    })

    fetchCalls.length = 0
    const upgradeResult = await provider.createCheckout({
      sku: 'tier2_upgrade_from_t1',
      subject: 'subj_abc',
      locale: 'zh',
      currency: 'USD',
      targetCycleIds: ['cycle-sjtu-2027', 'cycle-thu-2027'],
      appliedCreditOrderId: 'ord_t1_123',
      creditDiscountCents: 990,
      successUrl: 'https://atlas.example/zh/match?checkout=success',
      cancelUrl: 'https://atlas.example/zh/match?checkout=cancelled',
    })

    expect(upgradeResult.providerSessionId).toBe('txn_live_999')
    expect(fetchCalls).toHaveLength(2)
    expect(fetchCalls[0].url).toBe('https://sandbox-api.paddle.com/discounts')
    expect(fetchCalls[0].body).toMatchObject({
      amount: '990',
      currency_code: 'USD',
      type: 'flat',
      enabled_for_checkout: true,
      usage_limit: 1,
      restrict_to: ['pri_tier2_xyz'],
    })
    expect(fetchCalls[1].url).toBe('https://sandbox-api.paddle.com/transactions')
    expect(fetchCalls[1].body).toMatchObject({
      items: [{ price_id: 'pri_tier2_xyz', quantity: 1 }],
      discount_id: 'dsc_single_use_1',
      custom_data: {
        subject: 'subj_abc',
        sku: 'tier2_upgrade_from_t1',
        cycleIds: ['cycle-sjtu-2027', 'cycle-thu-2027'],
        appliedCreditOrderId: 'ord_t1_123',
      },
    })
  })

  it('uses deterministic mock checkout in non-prod without auto-granting entitlements, and fails 503 in prod when unconfigured', async () => {
    const devProvider = new PaddlePaymentProvider({ env: { NODE_ENV: 'test' } })
    const mockOut = await devProvider.createCheckout({
      sku: 'tier1_single_eval',
      subject: 'subj_mock_only',
      locale: 'en',
      targetCycleIds: ['cycle-1'],
      successUrl: 'https://atlas.example/en/match?checkout=success',
      cancelUrl: 'https://atlas.example/en/match?checkout=cancelled',
    })
    expect(mockOut.providerSessionId).toMatch(/^mock_txn_[a-f0-9]{16}$/)
    expect(mockOut.checkoutUrl).toContain('mock_checkout=1')
    expect(mockOut.checkoutUrl).toContain(`session_id=${mockOut.providerSessionId}`)

    // ?mock_checkout=1 NEVER auto-grants entitlements
    const ent = await getEntitlements('subj_mock_only', hoisted.ledger!)
    expect(ent.tier).toBe('otp_free')
    expect(ent.unlockedCycleIds).toEqual([])

    const prodProvider = new PaddlePaymentProvider({ env: { NODE_ENV: 'production' } })
    await expect(
      prodProvider.createCheckout({
        sku: 'tier1_single_eval',
        subject: 'subj_prod',
        locale: 'en',
        targetCycleIds: ['cycle-1'],
        successUrl: 'https://atlas.example/en/match?checkout=success',
        cancelUrl: 'https://atlas.example/en/match?checkout=cancelled',
      }),
    ).rejects.toMatchObject({ name: 'BillingUnavailableError', status: 503 })

    expect(prodProvider).toBeInstanceOf(PaddlePaymentProvider)
    try {
      await prodProvider.createCheckout({
        sku: 'tier2_season_pass',
        subject: 'subj_prod',
        locale: 'en',
        successUrl: 'https://atlas.example/en/match?checkout=success',
        cancelUrl: 'https://atlas.example/en/match?checkout=cancelled',
      })
    } catch (error) {
      expect(error).toBeInstanceOf(BillingUnavailableError)
      expect((error as BillingUnavailableError).status).toBe(503)
    }

    // Production with BILLING_MOCK_MODE=true explicitly allows mock checkout
    const prodMockProvider = new PaddlePaymentProvider({
      env: { NODE_ENV: 'production', BILLING_MOCK_MODE: 'true' },
    })
    const prodMock = await prodMockProvider.createCheckout({
      sku: 'tier2_season_pass',
      subject: 'subj_prod',
      locale: 'en',
      successUrl: 'https://atlas.example/en/match?checkout=success',
      cancelUrl: 'https://atlas.example/en/match?checkout=cancelled',
    })
    expect(prodMock.checkoutUrl).toContain('mock_checkout=1')
  })

  it('verifies Paddle HMAC-SHA256 signatures, rejects tampered/stale payloads, binds subject via custom_data, and normalizes adjustment.created without custom_data', async () => {
    const fixedNow = 1_765_000_000
    const provider = new PaddlePaymentProvider({
      env: { NODE_ENV: 'test', PADDLE_WEBHOOK_SECRET: TEST_WEBHOOK_SECRET, PADDLE_PRICE_TIER1: 'pri_single' },
      nowSeconds: () => fixedNow,
    })

    // Valid transaction.completed where buyerEmail != otpEmail
    const rawTxn = makePaddleTransactionCompletedPayload({
      eventId: 'evt_valid_1',
      transactionId: 'txn_valid_1',
      subject: 'subj_otp_user',
      buyerEmail: 'dad-visa-card@example.com',
      sku: 'tier1_single_eval',
      total: '1120',
      tax: '130',
      countryCode: 'DE',
      cycleIds: ['cycle-bit-2027'],
    })
    const validSig = signPaddlePayload(rawTxn, TEST_WEBHOOK_SECRET, fixedNow - 30)
    const normalized = await provider.verifyAndNormalizeWebhook(
      rawTxn,
      new Headers({ 'paddle-signature': validSig }),
    )

    expect(normalized).toEqual({
      provider: 'paddle',
      providerEventId: 'evt_valid_1',
      eventType: 'checkout.completed',
      sku: 'tier1_single_eval',
      subject: 'subj_otp_user',
      buyerEmail: 'dad-visa-card@example.com',
      paymentCountry: 'DE',
      grossAmountCents: 1120,
      currency: 'USD',
      taxAmountCents: 130,
      providerOrderId: 'txn_valid_1',
      appliedCreditOrderId: undefined,
      cycleIds: ['cycle-bit-2027'],
    })

    // Tampered signature rejected
    const tamperedSig = validSig.slice(0, -4) + 'dead'
    expect(
      await provider.verifyAndNormalizeWebhook(rawTxn, new Headers({ 'paddle-signature': tamperedSig })),
    ).toBeNull()

    // Tampered body rejected
    expect(
      await provider.verifyAndNormalizeWebhook(
        rawTxn.replace('1120', '100'),
        new Headers({ 'paddle-signature': validSig }),
      ),
    ).toBeNull()

    // Stale timestamp (> 300s) rejected
    const staleSig = signPaddlePayload(rawTxn, TEST_WEBHOOK_SECRET, fixedNow - 301)
    expect(
      await provider.verifyAndNormalizeWebhook(rawTxn, new Headers({ 'paddle-signature': staleSig })),
    ).toBeNull()
    expect(
      verifyPaddleWebhookSignature(
        rawTxn,
        new Headers({ 'paddle-signature': staleSig }),
        TEST_WEBHOOK_SECRET,
        300,
        () => fixedNow,
      ),
    ).toBe(false)

    // adjustment.created (refund & chargeback) without custom_data normalizes cleanly
    const refundBody = makePaddleAdjustmentPayload({
      eventId: 'evt_ref_1',
      transactionId: 'txn_valid_1',
      action: 'refund',
      total: '1120',
    })
    const refundEvent = await provider.verifyAndNormalizeWebhook(
      refundBody,
      new Headers({ 'paddle-signature': signPaddlePayload(refundBody, TEST_WEBHOOK_SECRET, fixedNow) }),
    )
    expect(refundEvent).toMatchObject({
      provider: 'paddle',
      providerEventId: 'evt_ref_1',
      eventType: 'payment.refunded',
      subject: '',
      providerOrderId: 'txn_valid_1',
      grossAmountCents: 1120,
    })

    const chargebackBody = makePaddleAdjustmentPayload({
      eventId: 'evt_cb_1',
      transactionId: 'txn_valid_1',
      action: 'chargeback',
      total: '1120',
    })
    const cbEvent = await provider.verifyAndNormalizeWebhook(
      chargebackBody,
      new Headers({ 'paddle-signature': signPaddlePayload(chargebackBody, TEST_WEBHOOK_SECRET, fixedNow) }),
    )
    expect(cbEvent).toMatchObject({
      provider: 'paddle',
      providerEventId: 'evt_cb_1',
      eventType: 'dispute.created',
      subject: '',
      providerOrderId: 'txn_valid_1',
    })
  })

  it('supports mock and live Paddle API calls in issueRefund', async () => {
    const devProvider = new PaddlePaymentProvider({ env: { NODE_ENV: 'test' } })
    expect(await devProvider.issueRefund('txn_mock_1', 990)).toEqual({ refunded: true })

    const prodNoKey = new PaddlePaymentProvider({ env: { NODE_ENV: 'production' } })
    await expect(prodNoKey.issueRefund('txn_prod_1')).rejects.toBeInstanceOf(BillingUnavailableError)

    const refundCalls: Array<{ url: string; body: Record<string, unknown> }> = []
    const liveProvider = new PaddlePaymentProvider({
      env: { NODE_ENV: 'production', PADDLE_API_KEY: 'pdl_live_secret' },
      fetcher: async (input, init) => {
        refundCalls.push({
          url: typeof input === 'string' ? input : input.toString(),
          body: JSON.parse(String(init?.body ?? '{}')) as Record<string, unknown>,
        })
        return new Response(JSON.stringify({ data: { id: 'adj_refund_1', status: 'approved' } }), { status: 201 })
      },
    })

    expect(await liveProvider.issueRefund('txn_live_1', 1910)).toEqual({ refunded: true })
    expect(refundCalls).toHaveLength(1)
    expect(refundCalls[0].url).toBe('https://api.paddle.com/adjustments')
    expect(refundCalls[0].body).toMatchObject({
      action: 'refund',
      transaction_id: 'txn_live_1',
      type: 'full',
    })
    expect(refundCalls[0].body).not.toHaveProperty('custom_data')

    const failingLiveProvider = new PaddlePaymentProvider({
      env: { NODE_ENV: 'production', PADDLE_API_KEY: 'pdl_live_secret' },
      fetcher: async () => new Response('error', { status: 502 }),
    })
    expect(await failingLiveProvider.issueRefund('txn_live_1')).toEqual({ refunded: false })
  })
})

describe('2. Webhook Idempotency, Atomic Upgrade Credit & Refund/Dispute Clawback', () => {
  it('rejects invalid signature with 401, processes transaction.completed once, and returns duplicate: true on replay', async () => {
    const rawBody = makePaddleTransactionCompletedPayload({
      eventId: 'evt_t1_once',
      transactionId: 'txn_t1_once',
      subject: 'subj_student_1',
      buyerEmail: 'guardian-payer@example.com',
      sku: 'tier1_single_eval',
      total: '1100',
      tax: '110',
      cycleIds: ['cycle-tsinghua-2027'],
    })

    // Missing/invalid signature -> 401
    expect((await paddleWebhookPost(webhookRequest(rawBody))).status).toBe(401)
    expect((await paddleWebhookPost(webhookRequest(rawBody, 'ts=1700000000;h1=badbeef'))).status).toBe(401)

    const sig = signPaddlePayload(rawBody)
    const firstResp = await paddleWebhookPost(webhookRequest(rawBody, sig))
    expect(firstResp.status).toBe(200)
    const firstJson = await firstResp.json()
    expect(firstJson).toMatchObject({ ok: true, status: 'paid' })

    // Bound by custom_data.subject even though buyerEmail != otpEmail
    const ent = await getEntitlements('subj_student_1', hoisted.ledger!)
    expect(ent.tier).toBe('tier1_single')
    expect(ent.status).toBe('active')
    expect(ent.unlockedCycleIds).toEqual(['cycle-tsinghua-2027'])

    const order = await hoisted.ledger!.findOrderByProviderOrderId('txn_t1_once')
    expect(order?.subject).toBe('subj_student_1')
    expect(order?.netAmountCents).toBe(990)
    expect(decryptStudentEmail(order?.emailEnc ?? '')).toBe('guardian-payer@example.com')

    // Replay returns 200 duplicate: true without creating a second order
    const replayResp = await paddleWebhookPost(webhookRequest(rawBody, sig))
    expect(replayResp.status).toBe(200)
    expect(await replayResp.json()).toEqual({ ok: true, duplicate: true })
    expect(await hoisted.ledger!.listOrdersBySubject('subj_student_1')).toHaveLength(1)
  })

  it('does not poison webhook idempotency when downstream processing fails before completion (500 then retry 200)', async () => {
    // Case A: NODE_ENV=production with STUDENT_WORKSPACE_SECRET & RATE_LIMIT_SALT unset -> encryptStudentEmail throws (500)
    const rawBodyA = makePaddleTransactionCompletedPayload({
      eventId: 'evt_poison_crypto',
      transactionId: 'txn_poison_crypto',
      subject: 'subj_poison_crypto',
      buyerEmail: 'retry-crypto@example.com',
      sku: 'tier1_single_eval',
      total: '990',
      cycleIds: ['cycle-poison-1'],
    })
    const sigA = signPaddlePayload(rawBodyA)

    vi.stubEnv('NODE_ENV', 'production')
    vi.stubEnv('STUDENT_WORKSPACE_SECRET', '')
    vi.stubEnv('RATE_LIMIT_SALT', '')

    const failedCryptoResp = await paddleWebhookPost(webhookRequest(rawBodyA, sigA))
    expect(failedCryptoResp.status).toBe(500)
    expect(await failedCryptoResp.json()).toEqual({ error: 'webhook_processing_failed' })

    // Restore secret and retry exact same event_id -> must process as new, NOT { duplicate: true }
    vi.stubEnv('STUDENT_WORKSPACE_SECRET', 'w'.repeat(32))
    vi.stubEnv('RATE_LIMIT_SALT', 'r'.repeat(32))
    vi.stubEnv('NODE_ENV', 'test')

    const retryCryptoResp = await paddleWebhookPost(webhookRequest(rawBodyA, sigA))
    expect(retryCryptoResp.status).toBe(200)
    const retryCryptoJson = await retryCryptoResp.json()
    expect(retryCryptoJson).toMatchObject({ ok: true, status: 'paid' })
    expect(retryCryptoJson.duplicate).toBeUndefined()

    const cryptoOrder = await hoisted.ledger!.findOrderByProviderOrderId('txn_poison_crypto')
    expect(cryptoOrder?.status).toBe('paid')
    const cryptoEnt = await getEntitlements('subj_poison_crypto', hoisted.ledger!)
    expect(cryptoEnt.tier).toBe('tier1_single')
    expect(cryptoEnt.unlockedCycleIds).toEqual(['cycle-poison-1'])

    // Case B: createOrUpdateOrderFromEvent throws transiently AFTER recordWebhookEventIfNew -> deleteWebhookEvent rolls back idempotency guard
    const rawBodyB = makePaddleTransactionCompletedPayload({
      eventId: 'evt_poison_db',
      transactionId: 'txn_poison_db',
      subject: 'subj_poison_db',
      buyerEmail: 'retry-db@example.com',
      sku: 'tier2_season_pass',
      total: '2900',
      cycleIds: ['cycle-poison-2'],
    })
    const sigB = signPaddlePayload(rawBodyB)

    const orderSpy = vi
      .spyOn(hoisted.ledger!, 'createOrUpdateOrderFromEvent')
      .mockRejectedValueOnce(new Error('transient_ledger_outage'))

    const failedDbResp = await paddleWebhookPost(webhookRequest(rawBodyB, sigB))
    expect(failedDbResp.status).toBe(500)
    expect(await failedDbResp.json()).toEqual({ error: 'webhook_processing_failed' })

    orderSpy.mockRestore()

    const retryDbResp = await paddleWebhookPost(webhookRequest(rawBodyB, sigB))
    expect(retryDbResp.status).toBe(200)
    const retryDbJson = await retryDbResp.json()
    expect(retryDbJson).toMatchObject({ ok: true, status: 'paid' })
    expect(retryDbJson.duplicate).toBeUndefined()

    const dbOrder = await hoisted.ledger!.findOrderByProviderOrderId('txn_poison_db')
    expect(dbOrder?.status).toBe('paid')
    const dbEnt = await getEntitlements('subj_poison_db', hoisted.ledger!)
    expect(dbEnt.tier).toBe('tier2_season')
    expect(dbEnt.unlockedCycleIds).toEqual(['cycle-poison-2'])
  })

  it('computes pre-tax currency-matched upgrade quotes ($9.90 vs $14.90 PPP, $29.00 list, CNY<->USD, and $0 delta)', async () => {
    const ledger = createMemoryDurableLedger()

    // Tier 1 paid in USD with tax ($9.90 net + $1.10 tax = $11.00 gross)
    await ledger.createOrUpdateOrderFromEvent({
      provider: 'paddle',
      providerEventId: 'evt_q_usd',
      eventType: 'checkout.completed',
      sku: 'tier1_single_eval',
      subject: 'subj_usd',
      buyerEmail: 'u@example.com',
      grossAmountCents: 1100,
      currency: 'USD',
      taxAmountCents: 110,
      providerOrderId: 'txn_q_usd',
      cycleIds: ['cycle-1'],
    })

    // Against $14.90 PPP -> $5.00 (500 cents) delta
    const pppQuote = await computeUpgradeQuote(ledger, 'subj_usd', 1490, 'USD')
    expect(pppQuote).toMatchObject({
      eligible: true,
      sourceCurrency: 'USD',
      targetCurrency: 'USD',
      sourceNetPaidCents: 990,
      unusedCreditCents: 990,
      effectiveTier2PriceCents: 1490,
      deltaCents: 500,
    })

    // Against $29.00 list -> $19.10 (1910 cents) delta
    const listQuote = await computeUpgradeQuote(ledger, 'subj_usd', 2900, 'USD')
    expect(listQuote).toMatchObject({
      eligible: true,
      unusedCreditCents: 990,
      effectiveTier2PriceCents: 2900,
      deltaCents: 1910,
    })

    // Against <= $9.90 price -> $0 delta
    const zeroQuote = await computeUpgradeQuote(ledger, 'subj_usd', 990, 'USD')
    expect(zeroQuote).toMatchObject({
      eligible: true,
      unusedCreditCents: 990,
      deltaCents: 0,
    })

    // Tier 1 paid in CNY (¥69 = 6900 fen) normalized to USD cents (990), never raw-subtracting 6900 from 2900
    await ledger.createOrUpdateOrderFromEvent({
      provider: 'paddle',
      providerEventId: 'evt_q_cny',
      eventType: 'checkout.completed',
      sku: 'tier1_single_eval',
      subject: 'subj_cny',
      buyerEmail: 'cny@example.com',
      grossAmountCents: 6900,
      currency: 'CNY',
      taxAmountCents: 0,
      providerOrderId: 'txn_q_cny',
      cycleIds: ['cycle-1'],
    })

    const cnyToUsdQuote = await computeUpgradeQuote(ledger, 'subj_cny', 2900, 'USD')
    expect(cnyToUsdQuote).toMatchObject({
      eligible: true,
      sourceCurrency: 'CNY',
      targetCurrency: 'USD',
      sourceNetPaidCents: 6900,
      unusedCreditCents: 990,
      effectiveTier2PriceCents: 2900,
      deltaCents: 1910,
    })

    const cnyToCnyQuote = await computeUpgradeQuote(ledger, 'subj_cny', 19900, 'CNY')
    expect(cnyToCnyQuote).toMatchObject({
      eligible: true,
      sourceCurrency: 'CNY',
      targetCurrency: 'CNY',
      unusedCreditCents: 6900,
      deltaCents: 13000,
    })
  })

  it('prevents concurrent appliedCreditOrderId double-consume, returns 200 to Paddle, and triggers automatic issueRefund', async () => {
    const refundSpy = vi.fn(async () => ({ refunded: true }))
    hoisted.providerFactory.mockImplementation(options => {
      const provider = new PaddlePaymentProvider(options)
      provider.issueRefund = refundSpy
      return provider
    })

    // Seed Tier 1 order
    const t1Body = makePaddleTransactionCompletedPayload({
      eventId: 'evt_t1_base',
      transactionId: 'txn_t1_base',
      subject: 'subj_race',
      sku: 'tier1_single_eval',
      total: '990',
      cycleIds: ['cycle-a'],
    })
    expect((await paddleWebhookPost(webhookRequest(t1Body, signPaddlePayload(t1Body)))).status).toBe(200)
    const t1Order = await hoisted.ledger!.findOrderByProviderOrderId('txn_t1_base')
    expect(t1Order).not.toBeNull()

    // Fire two concurrent Tier 2 upgrade webhooks referencing the same appliedCreditOrderId
    const upg1Body = makePaddleTransactionCompletedPayload({
      eventId: 'evt_upg_1',
      transactionId: 'txn_upg_1',
      subject: 'subj_race',
      sku: 'tier2_upgrade_from_t1',
      total: '1910',
      cycleIds: ['cycle-a', 'cycle-b'],
      appliedCreditOrderId: t1Order!.id,
    })
    const upg2Body = makePaddleTransactionCompletedPayload({
      eventId: 'evt_upg_2',
      transactionId: 'txn_upg_2',
      subject: 'subj_race',
      sku: 'tier2_upgrade_from_t1',
      total: '1910',
      cycleIds: ['cycle-a', 'cycle-c'],
      appliedCreditOrderId: t1Order!.id,
    })

    const [resp1, resp2] = await Promise.all([
      paddleWebhookPost(webhookRequest(upg1Body, signPaddlePayload(upg1Body))),
      paddleWebhookPost(webhookRequest(upg2Body, signPaddlePayload(upg2Body))),
    ])

    expect(resp1.status).toBe(200)
    expect(resp2.status).toBe(200)

    const bodies = [await resp1.json(), await resp2.json()]
    const paidResp = bodies.find(b => b.status === 'paid')
    const conflictResp = bodies.find(b => b.conflictRefundTriggered === true)

    expect(paidResp).toBeDefined()
    expect(conflictResp).toMatchObject({
      ok: true,
      conflictRefundTriggered: true,
      refunded: true,
    })
    expect(refundSpy).toHaveBeenCalledTimes(1)
    expect(refundSpy).toHaveBeenCalledWith(expect.stringMatching(/^txn_upg_[12]$/), 1910)

    const refreshedT1 = await hoisted.ledger!.findOrderById(t1Order!.id)
    expect(refreshedT1?.creditConsumedByOrderId).toBe(paidResp.orderId)

    const orders = await hoisted.ledger!.listOrdersBySubject('subj_race')
    const refundPending = orders.find(o => o.status === 'refund_pending')
    expect(refundPending?.conflictReason).toBe('credit_already_consumed')
  })

  it('claws back Tier 2 entitlement (suspended_clawback) when credited Tier 1 order is refunded or disputed without custom_data', async () => {
    for (const action of ['refund', 'chargeback'] as const) {
      hoisted.ledger = createMemoryDurableLedger()
      const subject = `subj_clawback_${action}`
      const t1Txn = `txn_t1_${action}`
      const t2Txn = `txn_t2_${action}`

      const t1Body = makePaddleTransactionCompletedPayload({
        eventId: `evt_t1_${action}`,
        transactionId: t1Txn,
        subject,
        sku: 'tier1_single_eval',
        total: '990',
        cycleIds: ['cycle-1'],
      })
      expect((await paddleWebhookPost(webhookRequest(t1Body, signPaddlePayload(t1Body)))).status).toBe(200)
      const t1Order = await hoisted.ledger.findOrderByProviderOrderId(t1Txn)

      const t2Body = makePaddleTransactionCompletedPayload({
        eventId: `evt_t2_${action}`,
        transactionId: t2Txn,
        subject,
        sku: 'tier2_upgrade_from_t1',
        total: '1910',
        cycleIds: ['cycle-1', 'cycle-2'],
        appliedCreditOrderId: t1Order!.id,
      })
      expect((await paddleWebhookPost(webhookRequest(t2Body, signPaddlePayload(t2Body)))).status).toBe(200)
      expect((await getEntitlements(subject, hoisted.ledger)).tier).toBe('tier2_season')
      expect((await getEntitlements(subject, hoisted.ledger)).status).toBe('active')

      // Send adjustment.created WITHOUT custom_data referencing Tier 1 transaction_id
      const adjBody = makePaddleAdjustmentPayload({
        eventId: `evt_adj_${action}_1`,
        transactionId: t1Txn,
        action,
        total: '990',
      })
      const adjResp = await paddleWebhookPost(webhookRequest(adjBody, signPaddlePayload(adjBody)))
      expect(adjResp.status).toBe(200)
      expect(await adjResp.json()).toMatchObject({
        ok: true,
        status: action === 'refund' ? 'refunded' : 'disputed',
      })

      const afterEnt = await getEntitlements(subject, hoisted.ledger)
      expect(afterEnt.status).toBe('suspended_clawback')
    }
  })
})

describe('3. Pluggable DurableLedger Graceful Degradation & Hot Cache', () => {
  it('falls back to MemoryDurableLedger when all optional DB/Redis env vars are unset or only raw postgres:// DATABASE_URL is set', () => {
    const getRealLedger = hoisted.realGetDurableLedger ?? getDurableLedger
    const memoryLedger = getRealLedger({ NODE_ENV: 'test' })
    expect(memoryLedger.kind).toBe('memory')
    expect(memoryLedger).toBeInstanceOf(MemoryDurableLedger)

    const rawTcpOnlyLedger = getRealLedger({
      NODE_ENV: 'test',
      DATABASE_URL: 'postgres://user:pass@db.example.com:5432/app',
    })
    expect(rawTcpOnlyLedger.kind).toBe('memory')
  })

  it('operates Turso HTTP (/v2/pipeline) adapter with mocked fetch', async () => {
    const getRealLedger = hoisted.realGetDurableLedger ?? getDurableLedger
    const executedSql: string[] = []
    const webhookSet = new Set<string>()
    const orders = new Map<string, Record<string, string | number | null>>()

    vi.stubGlobal(
      'fetch',
      vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
        const url = typeof input === 'string' ? input : input.toString()
        expect(url).toBe('https://demo-db.turso.io/v2/pipeline')
        expect(new Headers(init?.headers).get('authorization')).toBe('Bearer turso-tok')

        const reqBody = JSON.parse(String(init?.body ?? '{}')) as {
          requests: Array<{ type: string; stmt?: { sql: string; args: Array<{ type: string; value?: string }> } }>
        }

        const results = reqBody.requests.map(req => {
          if (req.type === 'close') return { type: 'ok' }
          const sql = req.stmt?.sql ?? ''
          const args = (req.stmt?.args ?? []).map(a => (a.type === 'null' ? null : (a.value ?? null)))
          executedSql.push(sql)

          if (sql.startsWith('CREATE TABLE') || sql.startsWith('CREATE INDEX')) {
            return { type: 'ok', response: { result: { cols: [], rows: [], affected_row_count: 0 } } }
          }
          if (sql.includes('INSERT INTO webhook_events')) {
            const k = `${args[0]}:${args[1]}`
            const isNew = !webhookSet.has(k)
            webhookSet.add(k)
            return { type: 'ok', response: { result: { cols: [], rows: [], affected_row_count: isNew ? 1 : 0 } } }
          }
          if (sql.startsWith('SELECT * FROM orders WHERE provider_order_id')) {
            const match = [...orders.values()].find(o => o.provider_order_id === args[0])
            if (!match) return { type: 'ok', response: { result: { cols: [], rows: [] } } }
            const cols = Object.keys(match).map(name => ({ name }))
            const row = Object.values(match).map(v =>
              v === null
                ? { type: 'null' }
                : typeof v === 'number'
                  ? { type: 'integer', value: String(v) }
                  : { type: 'text', value: String(v) },
            )
            return { type: 'ok', response: { result: { cols, rows: [row] } } }
          }
          if (sql.includes('INSERT INTO orders')) {
            const record: Record<string, string | number | null> = {
              id: args[0],
              provider: args[1],
              provider_order_id: args[2],
              subject: args[3],
              sku: args[4],
              status: args[5],
              currency: args[6],
              gross_amount_cents: Number(args[7]),
              tax_amount_cents: Number(args[8]),
              net_amount_cents: Number(args[9]),
              payment_country: args[10],
              buyer_email: args[11],
              email_enc: args[12],
              cycle_ids_json: args[13],
              applied_credit_order_id: args[14],
              credit_consumed_by_order_id: args[15],
              conflict_reason: args[16],
              expires_at: args[17],
              created_at: args[18],
              updated_at: args[19],
            }
            orders.set(String(args[0]), record)
            return { type: 'ok', response: { result: { cols: [], rows: [], affected_row_count: 1 } } }
          }
          if (sql.startsWith('SELECT * FROM entitlements')) {
            return { type: 'ok', response: { result: { cols: [], rows: [] } } }
          }
          if (sql.includes('INSERT INTO entitlements')) {
            return { type: 'ok', response: { result: { cols: [], rows: [], affected_row_count: 1 } } }
          }
          if (sql.includes('INSERT INTO human_service_slots')) {
            return { type: 'ok', response: { result: { cols: [], rows: [], affected_row_count: 1 } } }
          }
          if (sql.includes('FROM human_service_slots')) {
            return {
              type: 'ok',
              response: {
                result: {
                  cols: [{ name: 'status' }, { name: 'cnt' }],
                  rows: [[{ type: 'text', value: 'waitlisted' }, { type: 'integer', value: '1' }]],
                },
              },
            }
          }
          return { type: 'ok', response: { result: { cols: [], rows: [], affected_row_count: 1 } } }
        })

        return new Response(JSON.stringify({ results }), { status: 200 })
      }),
    )

    const tursoLedger = getRealLedger({
      NODE_ENV: 'test',
      TURSO_DATABASE_URL: 'libsql://demo-db.turso.io',
      TURSO_AUTH_TOKEN: 'turso-tok',
    })
    expect(tursoLedger.kind).toBe('turso')

    expect(await tursoLedger.recordWebhookEventIfNew('paddle', 'evt_turso_1', 'hash1')).toBe(true)
    expect(await tursoLedger.recordWebhookEventIfNew('paddle', 'evt_turso_1', 'hash1')).toBe(false)

    const created = await tursoLedger.createOrUpdateOrderFromEvent({
      provider: 'paddle',
      providerEventId: 'evt_turso_1',
      eventType: 'checkout.completed',
      sku: 'tier1_single_eval',
      subject: 'subj_turso',
      buyerEmail: 'turso@example.com',
      grossAmountCents: 990,
      currency: 'USD',
      taxAmountCents: 0,
      providerOrderId: 'txn_turso_1',
      cycleIds: ['cycle-turso'],
    })
    expect(created.order.status).toBe('paid')
    expect(created.entitlement?.tier).toBe('tier1_single')

    await tursoLedger.pseudonymizeSubject('subj_turso')
    expect(executedSql.some(s => s.includes('UPDATE orders SET subject = ?'))).toBe(true)
    expect(executedSql.some(s => s.includes('DELETE FROM entitlements'))).toBe(true)

    const waitlist = await tursoLedger.addTier3WaitlistEntry({
      sku: 'tier3_doc_polish',
      subject: 'subj_turso',
      emailEnc: 'v1:enc',
      locale: 'en',
      targetCycleIds: ['cycle-turso'],
      consentNoGuarantee: true,
    })
    expect(waitlist.availability.waitlistCount).toBe(1)
  })

  it('operates Postgres HTTP (NEON_HTTP_URL) adapter with mocked fetch and converts ? placeholders to $N', async () => {
    const getRealLedger = hoisted.realGetDurableLedger ?? getDurableLedger
    const queries: Array<{ query: string; params: unknown[]; neonConn: string | null }> = []

    vi.stubGlobal(
      'fetch',
      vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
        const url = typeof input === 'string' ? input : input.toString()
        expect(url).toBe('https://neon-http.example/sql')
        const headers = new Headers(init?.headers)
        const body = JSON.parse(String(init?.body ?? '{}')) as { query: string; params: unknown[] }
        queries.push({
          query: body.query,
          params: body.params,
          neonConn: headers.get('neon-connection-string'),
        })
        if (body.query.includes('INSERT INTO webhook_events')) {
          return new Response(JSON.stringify({ rowCount: 1, rows: [] }), { status: 200 })
        }
        return new Response(JSON.stringify({ rowCount: 0, rows: [] }), { status: 200 })
      }),
    )

    const pgLedger = getRealLedger({
      NODE_ENV: 'test',
      NEON_HTTP_URL: 'https://neon-http.example/sql',
      DATABASE_AUTH_TOKEN: 'pg-token',
      DATABASE_URL: 'postgres://user:pass@ep.neon.tech/neondb',
    })
    expect(pgLedger.kind).toBe('postgres_http')

    const isNew = await pgLedger.recordWebhookEventIfNew('paddle', 'evt_pg_1', 'hash_pg')
    expect(isNew).toBe(true)
    const insertCall = queries.find(q => q.query.includes('INSERT INTO webhook_events'))
    expect(insertCall?.query).toContain('VALUES ($1, $2, $3, $4)')
    expect(insertCall?.neonConn).toBe('postgres://user:pass@ep.neon.tech/neondb')
  })

  it('operates Upstash Redis durable ledger & entitlement hot cache read-through/invalidation', async () => {
    const getRealLedger = hoisted.realGetDurableLedger ?? getDurableLedger
    const kv = new Map<string, string>()
    const sets = new Map<string, Set<string>>()
    const lists = new Map<string, string[]>()
    const redisCommands: string[][] = []

    vi.stubGlobal(
      'fetch',
      vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
        const url = typeof input === 'string' ? input : input.toString()
        expect(url).toBe('https://upstash.example')
        const cmd = JSON.parse(String(init?.body ?? '[]')) as string[]
        redisCommands.push(cmd)
        const [op, key, arg1, arg2] = cmd

        if (op === 'GET') {
          return new Response(JSON.stringify({ result: kv.get(key) ?? null }), { status: 200 })
        }
        if (op === 'SET') {
          if (cmd.includes('NX') && kv.has(key)) {
            return new Response(JSON.stringify({ result: null }), { status: 200 })
          }
          kv.set(key, arg1)
          return new Response(JSON.stringify({ result: 'OK' }), { status: 200 })
        }
        if (op === 'DEL') {
          let deleted = 0
          for (const k of cmd.slice(1)) {
            if (kv.delete(k) || sets.delete(k) || lists.delete(k)) deleted += 1
          }
          return new Response(JSON.stringify({ result: deleted }), { status: 200 })
        }
        if (op === 'SADD') {
          if (!sets.has(key)) sets.set(key, new Set())
          sets.get(key)!.add(arg1)
          return new Response(JSON.stringify({ result: 1 }), { status: 200 })
        }
        if (op === 'SMEMBERS') {
          return new Response(JSON.stringify({ result: [...(sets.get(key) ?? [])] }), { status: 200 })
        }
        if (op === 'RPUSH') {
          if (!lists.has(key)) lists.set(key, [])
          lists.get(key)!.push(arg1)
          return new Response(JSON.stringify({ result: lists.get(key)!.length }), { status: 200 })
        }
        if (op === 'LRANGE') {
          return new Response(JSON.stringify({ result: lists.get(key) ?? [] }), { status: 200 })
        }
        if (op === 'EVAL') {
          // Simulate Lua atomic credit claim on KEYS[1]
          const orderKey = cmd[3]
          const expectedSubj = cmd[4]
          const consumerId = cmd[5]
          const updatedAt = cmd[6]
          const raw = kv.get(orderKey)
          if (!raw) return new Response(JSON.stringify({ result: 'CONFLICT' }), { status: 200 })
          const ord = JSON.parse(raw) as {
            subject: string
            status: string
            creditConsumedByOrderId: string | null
            expiresAt: string | null
          }
          if (ord.subject !== expectedSubj || ord.status !== 'paid' || ord.creditConsumedByOrderId !== null) {
            return new Response(JSON.stringify({ result: 'CONFLICT' }), { status: 200 })
          }
          ord.creditConsumedByOrderId = consumerId
          const next = { ...ord, updatedAt }
          kv.set(orderKey, JSON.stringify(next))
          return new Response(JSON.stringify({ result: ord.expiresAt ?? '' }), { status: 200 })
        }
        void arg2
        return new Response(JSON.stringify({ result: null }), { status: 200 })
      }),
    )

    vi.stubEnv('UPSTASH_REDIS_REST_URL', 'https://upstash.example')
    vi.stubEnv('UPSTASH_REDIS_REST_TOKEN', 'upstash-token')

    const redisLedger = getRealLedger({
      NODE_ENV: 'test',
      UPSTASH_REDIS_REST_URL: 'https://upstash.example',
      UPSTASH_REDIS_REST_TOKEN: 'upstash-token',
    })
    expect(redisLedger.kind).toBe('upstash')

    expect(await redisLedger.recordWebhookEventIfNew('paddle', 'evt_r1', 'h1')).toBe(true)
    expect(await redisLedger.recordWebhookEventIfNew('paddle', 'evt_r1', 'h1')).toBe(false)

    const t1 = await redisLedger.createOrUpdateOrderFromEvent({
      provider: 'paddle',
      providerEventId: 'evt_r1',
      eventType: 'checkout.completed',
      sku: 'tier1_single_eval',
      subject: 'subj_redis',
      buyerEmail: 'redis@example.com',
      grossAmountCents: 990,
      currency: 'USD',
      taxAmountCents: 0,
      providerOrderId: 'txn_r1',
      cycleIds: ['cycle-r1'],
    })
    expect(t1.entitlement?.tier).toBe('tier1_single')

    // Read-through hot cache populates studyinchina:student:v2:entitlement:{subject} with EX 3600
    const cachedEnt = await getEntitlements('subj_redis', redisLedger)
    expect(cachedEnt.tier).toBe('tier1_single')
    const cacheKey = entitlementCacheKey('subj_redis')
    expect(cacheKey).toBe('studyinchina:student:v2:entitlement:subj_redis')
    expect(kv.has(cacheKey)).toBe(true)
    expect(
      redisCommands.some(c => c[0] === 'SET' && c[1] === cacheKey && c[3] === 'EX' && c[4] === '3600'),
    ).toBe(true)

    // Invalidation issues DEL on hot cache key
    await invalidateEntitlementCache('subj_redis')
    expect(kv.has(cacheKey)).toBe(false)
    expect(redisCommands.some(c => c[0] === 'DEL' && c[1] === cacheKey)).toBe(true)

    // Atomic credit claim + duplicate conflict in Redis Lua EVAL
    const upg1 = await redisLedger.createOrUpdateOrderFromEvent({
      provider: 'paddle',
      providerEventId: 'evt_r2',
      eventType: 'checkout.completed',
      sku: 'tier2_upgrade_from_t1',
      subject: 'subj_redis',
      buyerEmail: 'redis@example.com',
      grossAmountCents: 1910,
      currency: 'USD',
      taxAmountCents: 0,
      providerOrderId: 'txn_r2',
      appliedCreditOrderId: t1.order.id,
      cycleIds: ['cycle-r1', 'cycle-r2'],
    })
    expect(upg1.order.status).toBe('paid')

    const upg2 = await redisLedger.createOrUpdateOrderFromEvent({
      provider: 'paddle',
      providerEventId: 'evt_r3',
      eventType: 'checkout.completed',
      sku: 'tier2_upgrade_from_t1',
      subject: 'subj_redis',
      buyerEmail: 'redis@example.com',
      grossAmountCents: 1910,
      currency: 'USD',
      taxAmountCents: 0,
      providerOrderId: 'txn_r3',
      appliedCreditOrderId: t1.order.id,
      cycleIds: ['cycle-r1', 'cycle-r3'],
    })
    expect(upg2.creditConflictRefundRequired).toBe(true)
    expect(upg2.order.status).toBe('refund_pending')

    await redisLedger.pseudonymizeSubject('subj_redis')
    const anonymized = await redisLedger.listOrdersBySubject(pseudonymizedSubjectId('subj_redis'))
    expect(anonymized.length).toBe(3)
    expect(anonymized.every(o => o.buyerEmail === null && o.emailEnc === null)).toBe(true)
  })
})

describe('4. Checkout, Entitlements, Waitlist & Playbook Export', () => {
  it('enforces auth, Tier 3 waitlist_only (409), server-side redirect URLs, and $0 delta instant upgrade on POST /api/billing/checkout', async () => {
    // 401 when anon
    hoisted.session.mockResolvedValueOnce(null)
    const anonResp = await checkoutPost(
      jsonRequest('https://atlas.example/api/billing/checkout', 'POST', {
        sku: 'tier2_season_pass',
        locale: 'en',
      }),
    )
    expect(anonResp.status).toBe(401)

    // 403 cross-origin
    const crossResp = await checkoutPost(
      jsonRequest(
        'https://atlas.example/api/billing/checkout',
        'POST',
        { sku: 'tier2_season_pass', locale: 'en' },
        { origin: 'https://evil.example' },
      ),
    )
    expect(crossResp.status).toBe(403)

    // 409 waitlist_only for Tier 3 SKUs
    for (const tier3Sku of ['tier3_doc_polish', 'tier3_1v1_diagnosis'] as const) {
      const t3Resp = await checkoutPost(
        jsonRequest('https://atlas.example/api/billing/checkout', 'POST', {
          sku: tier3Sku,
          locale: 'en',
        }),
      )
      expect(t3Resp.status).toBe(409)
      expect(await t3Resp.json()).toEqual({ error: 'waitlist_only' })
    }

    // 400 when tier1_single_eval omits targetCycleIds
    const badT1 = await checkoutPost(
      jsonRequest('https://atlas.example/api/billing/checkout', 'POST', {
        sku: 'tier1_single_eval',
        locale: 'en',
      }),
    )
    expect(badT1.status).toBe(400)

    // Server-side successUrl / cancelUrl construction (ignores arbitrary client-supplied redirect URLs)
    const checkoutResp = await checkoutPost(
      jsonRequest('https://atlas.example/api/billing/checkout', 'POST', {
        sku: 'tier1_single_eval',
        locale: 'de',
        targetCycleIds: ['cycle-de-1'],
        successUrl: 'https://phishing.evil/steal',
        cancelUrl: 'https://phishing.evil/cancel',
      }),
    )
    expect(checkoutResp.status).toBe(200)
    const checkoutData = await checkoutResp.json()
    expect(checkoutData.instantUpgrade).toBe(false)
    expect(checkoutData.checkoutUrl).toMatch(/^https:\/\/atlas\.example\/de\/match\?checkout=success/)
    expect(checkoutData.checkoutUrl).not.toContain('phishing.evil')

    // Mock checkout URL alone NEVER grants entitlement
    const entCheck = await entitlementsGet(new Request('https://atlas.example/api/billing/entitlements'))
    const entJson = await entCheck.json()
    expect(entJson.authenticated).toBe(true)
    expect(entJson.entitlement.tier).toBe('otp_free')

    // $0 delta instant upgrade when Tier 1 credit >= previewed Tier 2 price
    await hoisted.ledger!.createOrUpdateOrderFromEvent({
      provider: 'paddle',
      providerEventId: 'evt_t1_zero',
      eventType: 'checkout.completed',
      sku: 'tier1_single_eval',
      subject: 'subj_student_1',
      buyerEmail: 's@example.com',
      grossAmountCents: 990,
      currency: 'USD',
      taxAmountCents: 0,
      providerOrderId: 'txn_t1_zero',
      cycleIds: ['cycle-1'],
    })

    hoisted.providerFactory.mockImplementationOnce(options => {
      const p = new PaddlePaymentProvider(options)
      p.previewTier2Price = async () => ({ amountCents: 990, currency: 'USD' })
      return p
    })

    const instantResp = await checkoutPost(
      jsonRequest('https://atlas.example/api/billing/checkout', 'POST', {
        sku: 'tier2_upgrade_from_t1',
        locale: 'en',
        targetCycleIds: ['cycle-1', 'cycle-2'],
      }),
    )
    expect(instantResp.status).toBe(200)
    const instantJson = await instantResp.json()
    expect(instantJson).toMatchObject({
      instantUpgrade: true,
      checkoutUrl: null,
      quote: { deltaCents: 0, eligible: true },
    })
    const upgradedEnt = await getEntitlements('subj_student_1', hoisted.ledger!)
    expect(upgradedEnt.tier).toBe('tier2_season')
    expect(upgradedEnt.unlockedCycleIds).toEqual(['cycle-1', 'cycle-2'])
  })

  it('requires consentNoGuarantee: true, encrypts email, tracks slotsRemainingThisWeek, and enforces rate limit on POST /api/billing/waitlist', async () => {
    // Missing or false consentNoGuarantee -> 400
    const noConsent = await waitlistPost(
      jsonRequest(
        'https://atlas.example/api/billing/waitlist',
        'POST',
        { sku: 'tier3_doc_polish', email: 'a@example.com', consentNoGuarantee: false },
        { 'x-forwarded-for': '198.51.100.10' },
      ),
    )
    expect(noConsent.status).toBe(400)

    const okWaitlist = await waitlistPost(
      jsonRequest(
        'https://atlas.example/api/billing/waitlist',
        'POST',
        {
          sku: 'tier3_1v1_diagnosis',
          email: 'Applicant@Example.com',
          locale: 'fr',
          consentNoGuarantee: true,
          targetCycleIds: ['cycle-thu-2027'],
        },
        { 'x-forwarded-for': '198.51.100.11' },
      ),
    )
    expect(okWaitlist.status).toBe(200)
    const okJson = await okWaitlist.json()
    expect(okJson).toMatchObject({
      status: 'waitlisted',
      slotsRemainingThisWeek: 5,
      tier3Availability: { weeklyCap: 5, waitlistCount: 1, slotsRemainingThisWeek: 5 },
    })

    // GET /api/billing/entitlements reflects live Tier 3 slot state
    const entResp = await entitlementsGet(new Request('https://atlas.example/api/billing/entitlements'))
    expect(entResp.status).toBe(200)
    expect(entResp.headers.get('cache-control')).toBe('private, no-store')
    expect(await entResp.json()).toMatchObject({
      slotsRemainingThisWeek: 5,
      tier3Availability: { waitlistCount: 1 },
    })

    // Rate limit enforcement (limit = 10 per IP)
    let rateLimitedResp: Response | null = null
    for (let i = 0; i < 11; i++) {
      const r = await waitlistPost(
        jsonRequest(
          'https://atlas.example/api/billing/waitlist',
          'POST',
          {
            sku: 'tier3_doc_polish',
            consentNoGuarantee: true,
          },
          { 'x-forwarded-for': '198.51.100.99' },
        ),
      )
      if (r.status === 429) {
        rateLimitedResp = r
        break
      }
      expect(r.status).toBe(200)
    }
    expect(rateLimitedResp).not.toBeNull()
    expect(rateLimitedResp!.status).toBe(429)
    expect(Number(rateLimitedResp!.headers.get('retry-after'))).toBeGreaterThan(0)
  })

  it('generates valid RFC 5545 .ics calendars and 6-locale print HTML with zero MiniMax/M4 branding', () => {
    const cycles = [
      {
        cycleId: 'cycle-tsinghua-2027',
        university: 'Tsinghua University',
        name: 'M.Eng. Artificial Intelligence',
        round: 'Round 1',
        closesOn: '2027-02-28',
        tuitionCny: 40000,
        applicationFeeCny: 800,
        officialUrl: 'https://yzbm.tsinghua.edu.cn/intlLogin',
      },
      {
        cycleId: 'cycle-sjtu-2027',
        university: 'Shanghai Jiao Tong University',
        name: 'M.Sc. Computer Science',
        deadline: { value: '2027-03-31', url: 'https://apply.sjtu.edu.cn/' },
      },
      {
        // Duplicate cycleId should be deduplicated; missing deadline should be skipped in .ics
        cycleId: 'cycle-tsinghua-2027',
        university: 'Tsinghua University',
        name: 'Duplicate',
        closesOn: '2027-02-28',
      },
      {
        cycleId: 'cycle-no-date',
        university: 'Unannounced University',
        name: 'Pending Program',
        closesOn: null,
      },
    ]

    const ics = generatePlaybookIcs(cycles, new Date('2026-12-05T12:00:00.000Z'))
    expect(ics.startsWith('BEGIN:VCALENDAR\r\n')).toBe(true)
    expect(ics).toContain('VERSION:2.0\r\n')
    expect(ics).toContain('PRODID:-//StudyInChina//Atlas AI Playbook//EN\r\n')
    expect(ics.trimEnd().endsWith('END:VCALENDAR')).toBe(true)

    const vevents = ics.match(/BEGIN:VEVENT/g) ?? []
    expect(vevents).toHaveLength(2)
    expect(ics).toContain('DTSTART;VALUE=DATE:20270228\r\n')
    expect(ics).toContain('DTEND;VALUE=DATE:20270301\r\n')
    expect(ics).toContain('DTSTART;VALUE=DATE:20270331\r\n')
    expect(ics).toContain('DTEND;VALUE=DATE:20270401\r\n')
    expect(ics).toContain('TRIGGER:-P30D\r\n')
    expect(ics).toContain('TRIGGER:-P7D\r\n')
    expect(ics).toContain('TRIGGER:-P1D\r\n')
    expect(ics).not.toMatch(FORBIDDEN_BRANDING)

    const checklist: ApplicationChecklist = {
      evaluatedOn: '2026-12-05',
      catalogVersion: 'v1',
      cycles: [],
      sharedMaterials: [
        {
          category: 'passport',
          cycles: [
            {
              cycleId: 'cycle-tsinghua-2027',
              university: 'Tsinghua University',
              programName: 'M.Eng. AI',
              clauses: ['Valid ordinary passport bio page'],
            },
          ],
        },
      ],
      uniqueByCycle: [],
      diffMatrix: [],
      questions: [],
    }
    const evaluation: ProgramFitEvaluation = {
      fitVerdict: 'strong',
      headline: 'Strong quantitative profile for Tsinghua English track.',
      advantages: ['GPA 3.8/4.0'],
      risks: ['No HSK certificate yet'],
      actionPlan: ['Submit referee contacts before Feb 15'],
      questionsForAdmissions: ['Confirm supervisor availability'],
    }
    const drafts = [
      {
        kind: 'personal_statement' as const,
        title: 'Personal Statement Outline',
        sections: [
          {
            heading: 'Motivation',
            guidance: 'Connect prior robotics work to Tsinghua SIGS.',
            draftParagraph: 'My undergraduate research focused on multi-sensor localization.',
          },
        ],
        checklistReminders: ['Verify 800-word limit'],
        disclaimer: 'AI-assisted draft for review only.',
      },
    ]

    for (const locale of launchLocales) {
      const html = buildPlaybookPrintHtml({
        locale,
        evaluatedOn: '2026-12-05',
        cycles,
        checklist,
        checkedItems: { passport: true },
        evaluation,
        drafts,
        realityCheck: UNIVERSITY_REALITY_CHECKS['tsinghua-university'],
      })

      expect(html).toContain(`lang="${locale}"`)
      expect(html).toContain('Tsinghua University')
      expect(html).toContain('https://yzbm.tsinghua.edu.cn/intlLogin')
      expect(html).toContain('Atlas AI')
      expect(html).not.toMatch(FORBIDDEN_BRANDING)
    }
  })

  it('rejects impossible calendar dates (e.g. 2027-02-30, 2027-04-31) in generatePlaybookIcs while emitting valid dates', () => {
    const ics = generatePlaybookIcs(
      [
        {
          cycleId: 'cycle-bad-feb',
          university: 'Impossible Feb University',
          name: 'Invalid Feb 30',
          closesOn: '2027-02-30',
        },
        {
          cycleId: 'cycle-bad-apr',
          university: 'Impossible Apr University',
          name: 'Invalid Apr 31',
          deadline: { value: '2027-04-31' },
        },
        {
          cycleId: 'cycle-valid-mar',
          university: 'Valid March University',
          name: 'Valid March 15',
          closesOn: '2027-03-15',
        },
      ],
      new Date('2026-12-05T12:00:00.000Z'),
    )

    expect(ics).not.toContain('20270230')
    expect(ics).not.toContain('20270431')
    expect(ics).not.toContain('cycle-bad-feb')
    expect(ics).not.toContain('cycle-bad-apr')

    const vevents = ics.match(/BEGIN:VEVENT/g) ?? []
    expect(vevents).toHaveLength(1)
    expect(ics).toContain('UID:cycle-valid-mar-deadline@studyinchina.atlas\r\n')
    expect(ics).toContain('DTSTART;VALUE=DATE:20270315\r\n')
    expect(ics).toContain('DTEND;VALUE=DATE:20270316\r\n')
  })

  it('returns empty checkoutUrl (never successUrl) when Paddle returns checkout.url=null and exposes public Paddle config without secrets', async () => {
    const provider = new PaddlePaymentProvider({
      env: {
        NODE_ENV: 'production',
        PADDLE_API_KEY: 'pdl_sdbx_secret_key',
        PADDLE_WEBHOOK_SECRET: TEST_WEBHOOK_SECRET,
        PADDLE_ENV: 'sandbox',
        PADDLE_PRICE_TIER1: 'pri_t1_123',
        PADDLE_PRICE_TIER2: 'pri_t2_456',
      },
      fetcher: async () => new Response(
        JSON.stringify({ data: { id: 'txn_null_url_1', checkout: { url: null } } }),
        { status: 201 },
      ),
    })

    const out = await provider.createCheckout({
      sku: 'tier1_single_eval',
      subject: 'subj_student_1',
      locale: 'en',
      targetCycleIds: ['cycle-tsinghua-2027'],
      successUrl: 'https://atlas.example/en/match?checkout=success',
      cancelUrl: 'https://atlas.example/en/match?checkout=cancelled',
    })
    expect(out.providerSessionId).toBe('txn_null_url_1')
    expect(out.checkoutUrl).toBe('')

    vi.stubEnv('PADDLE_API_KEY', 'pdl_sdbx_secret_never_leak')
    vi.stubEnv('PADDLE_WEBHOOK_SECRET', 'pdl_ntfset_never_leak')
    vi.stubEnv('PADDLE_ENV', 'sandbox')
    vi.stubEnv('PADDLE_PRICE_TIER1', 'pri_t1_123')
    vi.stubEnv('PADDLE_PRICE_TIER2', 'pri_t2_456')
    vi.stubEnv('NEXT_PUBLIC_PADDLE_CLIENT_TOKEN', 'test_client_tok_123')
    hoisted.providerFactory.mockImplementation(() => provider)

    const entResp = await entitlementsGet(new Request('https://atlas.example/api/billing/entitlements'))
    const entJson = await entResp.json()
    expect(entResp.status).toBe(200)
    expect(entJson.billing).toEqual({
      sales: 'preview',
      configured: true,
      env: 'sandbox',
      ledgerKind: 'memory',
      hasClientToken: true,
    })

    const checkoutResp = await checkoutPost(
      jsonRequest('https://atlas.example/api/billing/checkout', 'POST', {
        sku: 'tier1_single_eval',
        locale: 'zh',
        targetCycleIds: ['cycle-tsinghua-2027'],
      }),
    )
    const rawCheckout = await checkoutResp.text()
    expect(checkoutResp.status).toBe(200)
    expect(rawCheckout).not.toContain('pdl_sdbx_secret_never_leak')
    expect(rawCheckout).not.toContain('pdl_ntfset_never_leak')
    const checkoutJson = JSON.parse(rawCheckout)
    expect(checkoutJson.checkoutUrl).toBeNull()
    expect(checkoutJson.providerSessionId).toBe('txn_null_url_1')
    expect(checkoutJson.paddle).toEqual({
      env: 'sandbox',
      clientToken: 'test_client_tok_123',
    })
  })

  it('publishes six-locale pricing and terms copy free of internal vendor branding', () => {
    for (const locale of launchLocales) {
      const pricing = getPricingPageCopy(locale)
      const terms = getTermsPageCopy(locale)
      expect(pricing.title.length).toBeGreaterThan(0)
      expect(pricing.billingFacts).toHaveLength(4)
      expect(terms.sections.length).toBeGreaterThanOrEqual(5)
      expect(JSON.stringify(pricing)).not.toMatch(FORBIDDEN_BRANDING)
      expect(JSON.stringify(terms)).not.toMatch(FORBIDDEN_BRANDING)
    }
  })
})
