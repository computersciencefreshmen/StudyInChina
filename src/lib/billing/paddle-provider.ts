import { createHash, createHmac, timingSafeEqual } from 'node:crypto'
import {
  TIER2_LIST_PRICE_CENTS,
  type BillingCurrency,
  type CheckoutSessionInput,
  type NormalizedPaymentEvent,
  type PaymentProvider,
  type ProductSku,
} from './types'

export class BillingUnavailableError extends Error {
  readonly status = 503

  constructor(message = 'billing_unavailable') {
    super(message)
    this.name = 'BillingUnavailableError'
  }
}

export interface PaddleProviderOptions {
  env?: NodeJS.ProcessEnv
  fetcher?: typeof fetch
  nowSeconds?: () => number
}

export interface PublicPaddleConfig {
  configured: boolean
  env: 'sandbox' | 'production' | 'unconfigured'
  clientToken: string | null
}

/** Return non-secret Paddle deployment status & client-side token for overlay checkout. */
export function getPublicPaddleConfig(env: NodeJS.ProcessEnv = process.env): PublicPaddleConfig {
  const hasApiKey = Boolean(env.PADDLE_API_KEY?.trim())
  const hasPrices = Boolean(env.PADDLE_PRICE_TIER1?.trim() && env.PADDLE_PRICE_TIER2?.trim())
  const hasWebhookSecret = Boolean(env.PADDLE_WEBHOOK_SECRET?.trim())
  const clientToken = env.NEXT_PUBLIC_PADDLE_CLIENT_TOKEN?.trim()
    || env.PADDLE_CLIENT_TOKEN?.trim()
    || null
  const rawEnv = env.PADDLE_ENV?.trim().toLowerCase()
  const resolvedEnv: PublicPaddleConfig['env'] = !hasApiKey
    ? 'unconfigured'
    : rawEnv === 'sandbox'
      ? 'sandbox'
      : 'production'
  return {
    configured: hasApiKey && hasPrices && hasWebhookSecret,
    env: resolvedEnv,
    clientToken,
  }
}

const VALID_CURRENCIES = new Set<BillingCurrency>(['USD', 'CNY', 'EUR', 'HKD'])
const VALID_SKUS = new Set<ProductSku>([
  'tier1_single_eval',
  'tier2_season_pass',
  'tier2_upgrade_from_t1',
  'tier3_doc_polish',
  'tier3_1v1_diagnosis',
])

function normalizeCurrency(code: unknown): BillingCurrency {
  const upper = typeof code === 'string' ? code.trim().toUpperCase() : ''
  return VALID_CURRENCIES.has(upper as BillingCurrency) ? (upper as BillingCurrency) : 'USD'
}

function normalizeSku(sku: unknown): ProductSku | null {
  return typeof sku === 'string' && VALID_SKUS.has(sku as ProductSku) ? (sku as ProductSku) : null
}

function parseMinorUnits(value: unknown): number {
  if (typeof value === 'number' && Number.isFinite(value)) return Math.max(0, Math.round(value))
  if (typeof value === 'string' && /^-?\d+$/.test(value.trim())) {
    return Math.max(0, Number.parseInt(value.trim(), 10))
  }
  return 0
}

function parsePaddleSignature(headerValue: string | null): { ts: number; h1: string } | null {
  if (!headerValue) return null
  let ts: number | null = null
  let h1: string | null = null

  for (const part of headerValue.split(';')) {
    const [rawKey, ...rest] = part.trim().split('=')
    const key = rawKey?.trim()
    const val = rest.join('=').trim()
    if (key === 'ts' && /^\d+$/.test(val)) {
      ts = Number.parseInt(val, 10)
    } else if (key === 'h1' && /^[a-fA-F0-9]+$/.test(val)) {
      h1 = val.toLowerCase()
    }
  }

  if (ts === null || !h1) return null
  return { ts, h1 }
}

export function verifyPaddleWebhookSignature(
  rawBody: string,
  headers: Headers,
  secret: string | undefined = process.env.PADDLE_WEBHOOK_SECRET,
  maxAgeSeconds = 300,
  nowSeconds: () => number = () => Math.floor(Date.now() / 1000),
): boolean {
  const trimmedSecret = secret?.trim()
  if (!trimmedSecret) return false

  const signature = parsePaddleSignature(headers.get('paddle-signature'))
  if (!signature) return false

  const ageSeconds = Math.abs(nowSeconds() - signature.ts)
  if (ageSeconds > maxAgeSeconds) return false

  const expectedHex = createHmac('sha256', trimmedSecret)
    .update(`${signature.ts}:${rawBody}`)
    .digest('hex')

  const providedBuf = Buffer.from(signature.h1, 'hex')
  const expectedBuf = Buffer.from(expectedHex, 'hex')
  return providedBuf.length === expectedBuf.length && timingSafeEqual(providedBuf, expectedBuf)
}

export class PaddlePaymentProvider implements PaymentProvider {
  readonly id = 'paddle' as const
  private readonly env: NodeJS.ProcessEnv
  private readonly fetcher: typeof fetch
  private readonly nowSeconds: () => number

  constructor(options: PaddleProviderOptions = {}) {
    this.env = options.env ?? process.env
    this.fetcher = options.fetcher ?? fetch
    this.nowSeconds = options.nowSeconds ?? (() => Math.floor(Date.now() / 1000))
  }

  private apiBaseUrl(): string {
    return this.env.PADDLE_ENV?.trim() === 'sandbox'
      ? 'https://sandbox-api.paddle.com'
      : 'https://api.paddle.com'
  }

  private isMockModeAllowed(): boolean {
    return this.env.NODE_ENV !== 'production' || this.env.BILLING_MOCK_MODE === 'true'
  }

  private priceIdForSku(sku: ProductSku): string | null {
    if (sku === 'tier1_single_eval') {
      return this.env.PADDLE_PRICE_TIER1?.trim() || null
    }
    if (sku === 'tier2_season_pass' || sku === 'tier2_upgrade_from_t1') {
      return this.env.PADDLE_PRICE_TIER2?.trim() || null
    }
    return null
  }

  private async paddleRequest<T>(path: string, body: Record<string, unknown>, apiKey: string): Promise<T> {
    const response = await this.fetcher(`${this.apiBaseUrl()}${path}`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
      cache: 'no-store',
      signal: AbortSignal.timeout(8_000),
    })

    if (!response.ok) {
      throw new BillingUnavailableError(`paddle_api_${response.status}`)
    }

    return (await response.json()) as T
  }

  async previewTier2Price(
    countryCode?: string,
    currency: BillingCurrency = 'USD',
  ): Promise<{ amountCents: number; currency: BillingCurrency }> {
    const apiKey = this.env.PADDLE_API_KEY?.trim()
    const tier2PriceId = this.priceIdForSku('tier2_season_pass')
    if (!apiKey || !tier2PriceId) {
      return { amountCents: TIER2_LIST_PRICE_CENTS[currency], currency }
    }

    try {
      const payload = await this.paddleRequest<{
        data?: {
          currency_code?: string
          details?: {
            line_items?: Array<{
              totals?: { subtotal?: string; total?: string }
            }>
          }
        }
      }>(
        '/pricing-preview',
        {
          items: [{ price_id: tier2PriceId, quantity: 1 }],
          currency_code: currency,
          ...(countryCode ? { address: { country_code: countryCode.toUpperCase() } } : {}),
        },
        apiKey,
      )

      const resolvedCurrency = payload.data?.currency_code?.trim().toUpperCase() ?? currency
      if (resolvedCurrency !== currency) throw new BillingUnavailableError('paddle_price_currency_mismatch')
      const lineTotal = payload.data?.details?.line_items?.[0]?.totals?.subtotal
        ?? payload.data?.details?.line_items?.[0]?.totals?.total
      const parsed = parseMinorUnits(lineTotal)
      if (!Number.isSafeInteger(parsed) || parsed <= 0) throw new BillingUnavailableError('paddle_price_unknown')
      return { amountCents: parsed, currency }
    } catch {
      throw new BillingUnavailableError('paddle_price_unavailable')
    }
  }

  async createCheckout(
    input: CheckoutSessionInput & { creditDiscountCents?: number },
  ): Promise<{ checkoutUrl: string; providerSessionId: string }> {
    if (input.sku === 'tier3_doc_polish' || input.sku === 'tier3_1v1_diagnosis') {
      throw new Error('tier3_waitlist_only')
    }

    const apiKey = this.env.PADDLE_API_KEY?.trim()
    if (!apiKey) {
      if (!this.isMockModeAllowed()) {
        throw new BillingUnavailableError('billing_unavailable')
      }
      const digest = createHash('sha256')
        .update(
          JSON.stringify({
            sku: input.sku,
            subject: input.subject,
            targetCycleIds: input.targetCycleIds ?? [],
            appliedCreditOrderId: input.appliedCreditOrderId ?? null,
            overrideAmountCents: input.overrideAmountCents ?? null,
          }),
        )
        .digest('hex')
        .slice(0, 16)
      const providerSessionId = `mock_txn_${digest}`
      const url = new URL(input.successUrl)
      url.searchParams.set('mock_checkout', '1')
      url.searchParams.set('session_id', providerSessionId)
      return {
        checkoutUrl: url.toString(),
        providerSessionId,
      }
    }

    const priceId = this.priceIdForSku(input.sku)
    if (!priceId) {
      throw new BillingUnavailableError('missing_paddle_price_id')
    }

    let discountId: string | undefined
    const targetCurrency = input.currency ?? 'USD'

    if (input.sku === 'tier2_upgrade_from_t1') {
      let discountAmountCents = input.creditDiscountCents ?? 0
      if (discountAmountCents <= 0 && input.overrideAmountCents !== undefined) {
        const preview = await this.previewTier2Price(input.countryCode, targetCurrency)
        discountAmountCents = Math.max(0, preview.amountCents - input.overrideAmountCents)
      }

      if (discountAmountCents > 0) {
        const discountResp = await this.paddleRequest<{ data?: { id?: string } }>(
          '/discounts',
          {
            amount: String(discountAmountCents),
            currency_code: targetCurrency,
            description: 'Tier 1 single-evaluation 100% upgrade credit',
            type: 'flat',
            enabled_for_checkout: true,
            usage_limit: 1,
            restrict_to: [priceId],
          },
          apiKey,
        )
        discountId = discountResp.data?.id?.trim() || undefined
        if (!discountId) throw new BillingUnavailableError('paddle_discount_missing')
      }
    }

    const txnResp = await this.paddleRequest<{
      data?: { id?: string; checkout?: { url?: string | null } | null }
    }>(
      '/transactions',
      {
        items: [{ price_id: priceId, quantity: 1 }],
        collection_mode: 'automatic',
        currency_code: targetCurrency,
        ...(discountId ? { discount_id: discountId } : {}),
        custom_data: {
          subject: input.subject,
          sku: input.sku,
          cycleIds: input.targetCycleIds ?? [],
          appliedCreditOrderId: input.appliedCreditOrderId ?? null,
        },
      },
      apiKey,
    )

    const providerSessionId = txnResp.data?.id?.trim()
    const checkoutUrl = txnResp.data?.checkout?.url?.trim() || ''
    if (!providerSessionId) {
      throw new BillingUnavailableError('paddle_transaction_missing_id')
    }

    return {
      checkoutUrl,
      providerSessionId,
    }
  }

  async verifyAndNormalizeWebhook(
    rawBody: string,
    headers: Headers,
    maxAgeSeconds = 300,
  ): Promise<NormalizedPaymentEvent | null> {
    if (
      !verifyPaddleWebhookSignature(
        rawBody,
        headers,
        this.env.PADDLE_WEBHOOK_SECRET,
        maxAgeSeconds,
        this.nowSeconds,
      )
    ) {
      return null
    }

    let payload: {
      event_id?: unknown
      event_type?: unknown
      data?: Record<string, unknown>
    }
    try {
      payload = JSON.parse(rawBody) as {
        event_id?: unknown
        event_type?: unknown
        data?: Record<string, unknown>
      }
    } catch {
      return null
    }

    const providerEventId = typeof payload.event_id === 'string' ? payload.event_id.trim() : ''
    const eventType = typeof payload.event_type === 'string' ? payload.event_type.trim() : ''
    const data = payload.data
    if (!providerEventId || !eventType || !data || typeof data !== 'object') return null

    const customData = (data.custom_data && typeof data.custom_data === 'object'
      ? data.custom_data
      : {}) as Record<string, unknown>

    if (eventType === 'transaction.completed') {
      const subject = typeof customData.subject === 'string' ? customData.subject.trim() : ''
      const providerOrderId = typeof data.id === 'string' ? data.id.trim() : ''
      if (!subject || !providerOrderId) return null

      const sku = normalizeSku(customData.sku)
      if (!sku || sku === 'tier3_doc_polish' || sku === 'tier3_1v1_diagnosis') return null
      const details = (data.details && typeof data.details === 'object' ? data.details : {}) as Record<string, unknown>
      const totals = (details.totals && typeof details.totals === 'object' ? details.totals : {}) as Record<string, unknown>
      const customer = (data.customer && typeof data.customer === 'object' ? data.customer : {}) as Record<string, unknown>
      const address = (data.address && typeof data.address === 'object' ? data.address : {}) as Record<string, unknown>

      const currencyCode = data.currency_code ?? totals.currency_code
      const currency = normalizeCurrency(currencyCode)
      if (currencyCode !== currency) throw new BillingUnavailableError('paddle_currency_unsupported')
      const grossAmountCents = parseMinorUnits(totals.grand_total ?? totals.total ?? totals.subtotal)
      // Paddle balance credits reduce both the amount due and its included tax.
      // Keep the original tax fallback for receipts without grand_total_tax.
      const taxAmountCents = parseMinorUnits(totals.grand_total == null
        ? totals.tax : totals.grand_total_tax ?? totals.tax)
      const buyerEmail = typeof customer.email === 'string' ? customer.email.trim().toLowerCase() : ''
      const paymentCountry = typeof address.country_code === 'string'
        ? address.country_code.trim().toUpperCase()
        : undefined
      const cycleIds = Array.isArray(customData.cycleIds)
        ? customData.cycleIds.map(item => String(item).trim()).filter(Boolean)
        : undefined
      const appliedCreditOrderId = typeof customData.appliedCreditOrderId === 'string'
        && customData.appliedCreditOrderId.trim()
        ? customData.appliedCreditOrderId.trim()
        : undefined

      // The checkout selection lives in custom_data. Use the processor's
      // actual line item as the independent record of what was paid for.
      const expectedPrice = this.priceIdForSku(sku)
      const items = data.items
      if (!expectedPrice || !Array.isArray(items) || items.length !== 1
        || items[0]?.price?.id !== expectedPrice || items[0]?.quantity !== 1
        || (sku === 'tier2_upgrade_from_t1') !== Boolean(appliedCreditOrderId)
        || (sku === 'tier1_single_eval' && cycleIds?.length !== 1)) {
        throw new BillingUnavailableError('paddle_order_mismatch')
      }
      return {
        provider: 'paddle',
        providerEventId,
        eventType: 'checkout.completed',
        sku,
        subject,
        buyerEmail,
        paymentCountry,
        grossAmountCents,
        currency,
        taxAmountCents,
        providerOrderId,
        appliedCreditOrderId,
        cycleIds,
      }
    }

    if (eventType === 'adjustment.created' || eventType === 'adjustment.updated') {
      const action = typeof data.action === 'string' ? data.action.trim().toLowerCase() : ''
      let normalizedType: NormalizedPaymentEvent['eventType'] | null = null
      if (action === 'refund') {
        // Most live refunds start pending_approval. Credits are issued on
        // unpaid invoices and must never revoke a paid checkout.
        if (data.status === 'rejected') normalizedType = 'refund.rejected'
        else if (data.status === 'approved' && (data.type === 'full' || data.type === 'partial')) {
          normalizedType = 'payment.refunded'
        } else return null
      } else if (action === 'chargeback' || action === 'chargeback_warning') {
        normalizedType = 'dispute.created'
      }
      if (!normalizedType) return null

      const providerOrderId = typeof data.transaction_id === 'string' ? data.transaction_id.trim() : ''
      if (!providerOrderId) return null

      const totals = (data.totals && typeof data.totals === 'object' ? data.totals : {}) as Record<string, unknown>
      let grossAmountCents = parseMinorUnits(totals.total)
      if (normalizedType === 'payment.refunded') {
        if (!Number.isSafeInteger(grossAmountCents) || grossAmountCents <= 0) return null
        if (data.type === 'partial') {
          // Never add webhook amounts: created/updated can describe the same
          // adjustment. Use the processor's cumulative post-adjustment balance.
          const original = await this.fullyAdjustedAmount(providerOrderId, data.currency_code)
          if (original === null) return null
          grossAmountCents = original
        }
      }
      const subject = typeof customData.subject === 'string' ? customData.subject.trim() : ''
      const sku = normalizeSku(customData.sku) ?? 'tier1_single_eval'

      return {
        provider: 'paddle',
        providerEventId,
        eventType: normalizedType,
        sku,
        subject,
        buyerEmail: '',
        grossAmountCents,
        fullRefundConfirmed: normalizedType === 'payment.refunded',
        currency: normalizeCurrency(data.currency_code),
        taxAmountCents: parseMinorUnits(totals.tax),
        providerOrderId,
      }
    }

    return null
  }

  private async fullyAdjustedAmount(id: string, currency: unknown): Promise<number | null> {
    const apiKey = this.env.PADDLE_API_KEY?.trim()
    if (!apiKey) throw new BillingUnavailableError('paddle_transaction_unavailable')
    const response = await this.fetcher(`${this.apiBaseUrl()}/transactions/${encodeURIComponent(id)}`, {
      headers: { Authorization: `Bearer ${apiKey}` },
      cache: 'no-store',
      signal: AbortSignal.timeout(8_000),
    })
    if (!response.ok) throw new BillingUnavailableError('paddle_transaction_unavailable')
    const { data } = await response.json() as {
      data?: { id: string; currency_code: string; details?: {
        totals?: { grand_total?: string }; adjusted_totals?: { grand_total?: string }
      } }
    }
    const remaining = data?.details?.adjusted_totals?.grand_total
    const original = parseMinorUnits(data?.details?.totals?.grand_total)
    if (!data || data.id !== id || data.currency_code !== currency || !/^\d+$/.test(remaining ?? '')
      || !Number.isSafeInteger(original) || original <= 0) {
      throw new BillingUnavailableError('paddle_adjusted_total_unknown')
    }
    return Number(remaining) === 0 ? original : null
  }

  async issueRefund(providerOrderId: string, amountCents?: number): Promise<{ refunded: boolean; pending?: boolean }> {
    if (amountCents !== undefined && (!Number.isSafeInteger(amountCents) || amountCents <= 0)) return { refunded: false }
    const apiKey = this.env.PADDLE_API_KEY?.trim()
    if (!apiKey) {
      if (this.isMockModeAllowed()) {
        return { refunded: true }
      }
      throw new BillingUnavailableError('billing_unavailable')
    }

    try {
      const result = await this.paddleRequest<{ data?: { id?: string; status?: string } }>(
        '/adjustments',
        {
          action: 'refund',
          transaction_id: providerOrderId,
          reason: 'Automatic refund for duplicate upgrade credit conflict',
          type: 'full',
        },
        apiKey,
      )
      if (!result.data?.id || result.data.status === 'rejected') return { refunded: false }
      return result.data.status === 'approved' ? { refunded: true } : { refunded: false, pending: true }
    } catch {
      return { refunded: false }
    }
  }
}
