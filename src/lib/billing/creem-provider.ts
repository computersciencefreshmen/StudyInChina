import { createHash, createHmac, randomUUID, timingSafeEqual } from 'node:crypto'
import { BillingUnavailableError } from './paddle-provider'
import {
  TIER1_LIST_PRICE_CENTS,
  TIER2_LIST_PRICE_CENTS,
  type BillingCurrency,
  type CheckoutSessionInput,
  type NormalizedPaymentEvent,
  type PaymentProvider,
  type ProductSku,
} from './types'

export interface CreemProviderOptions {
  env?: Record<string, string | undefined>
  fetcher?: typeof fetch
}

export interface PublicCreemConfig {
  configured: boolean
  env: 'test' | 'production' | 'unconfigured'
}

export function isCreemTestKey(apiKey?: string | null, creemEnv?: string | null): boolean {
  const key = apiKey?.trim() ?? ''
  const rawEnv = creemEnv?.trim().toLowerCase() ?? ''
  if (key.startsWith('creem_test_')) return true
  if (rawEnv === 'test' || rawEnv === 'sandbox') return true
  return false
}

/** Return non-secret Creem deployment status for diagnostics and client routing. */
export function getPublicCreemConfig(env: Record<string, string | undefined> = process.env): PublicCreemConfig {
  const apiKey = env.CREEM_API_KEY?.trim() ?? ''
  const hasApiKey = Boolean(apiKey)
  const hasProducts = Boolean(env.CREEM_PRODUCT_TIER1?.trim() && env.CREEM_PRODUCT_TIER2?.trim())
  const hasWebhookSecret = Boolean(env.CREEM_WEBHOOK_SECRET?.trim())

  const resolvedEnv: PublicCreemConfig['env'] = !hasApiKey
    ? 'unconfigured'
    : isCreemTestKey(apiKey, env.CREEM_ENV)
      ? 'test'
      : 'production'

  return {
    configured: hasApiKey && hasProducts && hasWebhookSecret,
    env: resolvedEnv,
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

function parseCycleIds(raw: unknown): string[] | undefined {
  if (Array.isArray(raw)) {
    const cleaned = raw.map(item => String(item).trim()).filter(Boolean)
    return cleaned.length > 0 ? cleaned : undefined
  }
  if (typeof raw === 'string' && raw.trim()) {
    const trimmed = raw.trim()
    if (trimmed.startsWith('[')) {
      try {
        const parsed = JSON.parse(trimmed) as unknown
        if (Array.isArray(parsed)) {
          const cleaned = parsed.map(item => String(item).trim()).filter(Boolean)
          return cleaned.length > 0 ? cleaned : undefined
        }
      } catch {
        // Fall through to comma-separated parsing
      }
    }
    const split = trimmed.split(',').map(item => item.trim()).filter(Boolean)
    return split.length > 0 ? split : undefined
  }
  return undefined
}

function asRecord(value: unknown): Record<string, unknown> {
  return value && typeof value === 'object' && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {}
}

function nonEmptyString(value: unknown): string {
  return typeof value === 'string' ? value.trim() : ''
}

/**
 * Verify Creem `creem-signature` header using bare hex HMAC-SHA256 over the raw
 * unmodified HTTP request body with constant-time comparison.
 */
export function verifyCreemWebhookSignature(
  rawBody: string,
  headers: Headers,
  secret: string | undefined = process.env.CREEM_WEBHOOK_SECRET,
): boolean {
  const trimmedSecret = secret?.trim()
  if (!trimmedSecret || !rawBody) return false

  const signature = headers.get('creem-signature')?.trim() ?? ''
  if (!/^[a-fA-F0-9]{64}$/.test(signature)) return false

  const expectedHex = createHmac('sha256', trimmedSecret)
    .update(rawBody)
    .digest('hex')

  const providedBuf = Buffer.from(signature.toLowerCase(), 'hex')
  const expectedBuf = Buffer.from(expectedHex, 'hex')
  return providedBuf.length === expectedBuf.length && timingSafeEqual(providedBuf, expectedBuf)
}

export class CreemPaymentProvider implements PaymentProvider {
  readonly id = 'creem' as const
  private readonly env: Record<string, string | undefined>
  private readonly fetcher: typeof fetch

  constructor(options: CreemProviderOptions = {}) {
    this.env = options.env ?? process.env
    this.fetcher = options.fetcher ?? fetch
  }

  private apiBaseUrl(): string {
    return isCreemTestKey(this.env.CREEM_API_KEY, this.env.CREEM_ENV)
      ? 'https://test-api.creem.io'
      : 'https://api.creem.io'
  }

  private isMockModeAllowed(): boolean {
    return this.env.NODE_ENV !== 'production' || this.env.BILLING_MOCK_MODE === 'true'
  }

  private productIdForSku(sku: ProductSku): string | null {
    if (sku === 'tier1_single_eval') {
      return this.env.CREEM_PRODUCT_TIER1?.trim() || null
    }
    if (sku === 'tier2_season_pass') {
      return this.env.CREEM_PRODUCT_TIER2?.trim() || null
    }
    if (sku === 'tier2_upgrade_from_t1') {
      return this.env.CREEM_PRODUCT_TIER2_UPGRADE?.trim()
        || this.env.CREEM_PRODUCT_TIER2?.trim()
        || null
    }
    return null
  }

  private skuForProductId(productId: string): ProductSku | null {
    if (!productId) return null
    if (productId === this.env.CREEM_PRODUCT_TIER1?.trim()) return 'tier1_single_eval'
    if (productId === this.env.CREEM_PRODUCT_TIER2_UPGRADE?.trim()) return 'tier2_upgrade_from_t1'
    if (productId === this.env.CREEM_PRODUCT_TIER2?.trim()) return 'tier2_season_pass'
    return null
  }

  private async creemRequest<T>(path: string, body: Record<string, unknown>, apiKey: string): Promise<T> {
    const response = await this.fetcher(`${this.apiBaseUrl()}${path}`, {
      method: 'POST',
      headers: {
        'x-api-key': apiKey,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
      cache: 'no-store',
      signal: AbortSignal.timeout(8_000),
    })

    if (!response.ok) {
      throw new BillingUnavailableError(`creem_api_${response.status}`)
    }

    return (await response.json()) as T
  }

  async createCheckout(
    input: CheckoutSessionInput & { creditDiscountCents?: number },
  ): Promise<{ checkoutUrl: string; providerSessionId: string }> {
    if (input.sku === 'tier3_doc_polish' || input.sku === 'tier3_1v1_diagnosis') {
      throw new Error('tier3_waitlist_only')
    }

    const apiKey = this.env.CREEM_API_KEY?.trim()
    if (!apiKey) {
      if (!this.isMockModeAllowed()) {
        throw new BillingUnavailableError('billing_unavailable')
      }
      const digest = createHash('sha256')
        .update(
          JSON.stringify({
            provider: 'creem',
            sku: input.sku,
            subject: input.subject,
            targetCycleIds: input.targetCycleIds ?? [],
            appliedCreditOrderId: input.appliedCreditOrderId ?? null,
            overrideAmountCents: input.overrideAmountCents ?? null,
          }),
        )
        .digest('hex')
        .slice(0, 16)
      const providerSessionId = `mock_creem_chk_${digest}`
      const url = new URL(input.successUrl)
      url.searchParams.set('mock_checkout', '1')
      url.searchParams.set('provider', 'creem')
      url.searchParams.set('session_id', providerSessionId)
      return {
        checkoutUrl: url.toString(),
        providerSessionId,
      }
    }

    const productId = this.productIdForSku(input.sku)
    if (!productId) {
      throw new BillingUnavailableError('missing_creem_product_id')
    }

    const targetCurrency = input.currency ?? 'USD'
    const hasDedicatedUpgradeProduct = Boolean(
      this.env.CREEM_PRODUCT_TIER2_UPGRADE?.trim()
      && productId === this.env.CREEM_PRODUCT_TIER2_UPGRADE.trim(),
    )

    let discountCode: string | undefined
    if (input.sku === 'tier2_upgrade_from_t1' && !hasDedicatedUpgradeProduct) {
      let discountAmountCents = input.creditDiscountCents ?? 0
      if (discountAmountCents <= 0 && input.overrideAmountCents !== undefined) {
        discountAmountCents = Math.max(0, TIER2_LIST_PRICE_CENTS[targetCurrency] - input.overrideAmountCents)
      }
      if (discountAmountCents > 0) {
        const discountCurrency = targetCurrency === 'EUR' ? 'EUR' : 'USD'
        const normalizedAmount = targetCurrency === discountCurrency
          ? discountAmountCents
          : TIER1_LIST_PRICE_CENTS[discountCurrency]
        const uniqueSuffix = randomUUID().replace(/-/g, '').slice(0, 10).toUpperCase()
        const code = `UPGT1${uniqueSuffix}`
        const discountResp = await this.creemRequest<{ code?: string; id?: string }>(
          '/v1/discounts',
          {
            name: `Tier 1 Upgrade Credit (${uniqueSuffix})`,
            code,
            type: 'fixed',
            amount: normalizedAmount,
            currency: discountCurrency,
            duration: 'once',
            max_redemptions: 1,
            applies_to_products: [productId],
          },
          apiKey,
        )
        discountCode = nonEmptyString(discountResp.code)
        if (!discountCode || discountCode !== code) throw new BillingUnavailableError('creem_discount_missing')
      }
    }

    const requestId = `chk_${randomUUID().replace(/-/g, '').slice(0, 20)}`
    const checkoutPayload: Record<string, unknown> = {
      product_id: productId,
      request_id: requestId,
      success_url: input.successUrl,
      ...(input.email ? { customer: { email: input.email } } : {}),
      ...(discountCode ? { discount_code: discountCode } : {}),
      metadata: {
        referenceId: input.subject,
        subject: input.subject,
        sku: input.sku,
        locale: input.locale,
        cycleIds: JSON.stringify(input.targetCycleIds ?? []),
        appliedCreditOrderId: input.appliedCreditOrderId ?? '',
      },
    }

    const checkoutResp = await this.creemRequest<{
      id?: string
      checkout_url?: string
    }>('/v1/checkouts', checkoutPayload, apiKey)

    const providerSessionId = nonEmptyString(checkoutResp.id)
    const checkoutUrl = nonEmptyString(checkoutResp.checkout_url)
    if (!providerSessionId || !checkoutUrl) {
      throw new BillingUnavailableError('creem_checkout_missing_url')
    }

    return {
      checkoutUrl,
      providerSessionId,
    }
  }

  async verifyAndNormalizeWebhook(
    rawBody: string,
    headers: Headers,
  ): Promise<NormalizedPaymentEvent | null> {
    if (!verifyCreemWebhookSignature(rawBody, headers, this.env.CREEM_WEBHOOK_SECRET)) {
      return null
    }

    let payload: Record<string, unknown>
    try {
      payload = JSON.parse(rawBody) as Record<string, unknown>
    } catch {
      return null
    }

    const providerEventId = nonEmptyString(payload.id)
    const eventType = nonEmptyString(payload.eventType ?? payload.event_type)
    const data = asRecord(payload.object ?? payload.data)
    if (!providerEventId || !eventType || Object.keys(data).length === 0) return null

    const metadata = asRecord(data.metadata)
    const order = asRecord(data.order)
    const transaction = asRecord(data.transaction)
    const customer = asRecord(data.customer)
    const product = asRecord(data.product)

    const subject = nonEmptyString(metadata.subject) || nonEmptyString(metadata.referenceId)
    const productId = nonEmptyString(product.id) || nonEmptyString(order.product)
    const sku = normalizeSku(metadata.sku) ?? this.skuForProductId(productId) ?? 'tier1_single_eval'

    if (eventType === 'checkout.completed') {
      const providerOrderId =
        nonEmptyString(transaction.id)
        || nonEmptyString(order.transaction)
        || nonEmptyString(order.id)
        || nonEmptyString(data.id)
      if (!subject || !providerOrderId) return null

      const currencyCode = order.currency ?? transaction.currency ?? data.currency ?? product.currency
      const currency = normalizeCurrency(currencyCode)
      if (currencyCode !== currency) throw new BillingUnavailableError('creem_currency_unsupported')
      const grossAmountCents = parseMinorUnits(
        order.amount_paid ?? transaction.amount_paid ?? transaction.total ?? order.amount ?? transaction.amount,
      )
      const taxAmountCents = parseMinorUnits(order.tax_amount ?? transaction.tax)
      const buyerEmail = nonEmptyString(customer.email).toLowerCase()
      const rawCountry = nonEmptyString(customer.country ?? order.country)
      const paymentCountry = rawCountry ? rawCountry.toUpperCase() : undefined
      const cycleIds = parseCycleIds(metadata.cycleIds)
      const appliedCreditOrderId = nonEmptyString(metadata.appliedCreditOrderId) || undefined
      const expectedProduct = this.productIdForSku(sku)
      if (!expectedProduct || productId !== expectedProduct
        || (sku === 'tier2_upgrade_from_t1') !== Boolean(appliedCreditOrderId)
        || (sku === 'tier1_single_eval' && cycleIds?.length !== 1)) {
        throw new BillingUnavailableError('creem_order_mismatch')
      }

      return {
        provider: 'creem',
        providerEventId,
        providerSessionId: nonEmptyString(data.id) || undefined,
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

    if (eventType === 'refund.created' || eventType === 'dispute.created') {
      const normalizedType: NormalizedPaymentEvent['eventType'] =
        eventType === 'refund.created' ? 'payment.refunded' : 'dispute.created'
      const providerOrderId =
        nonEmptyString(transaction.id)
        || nonEmptyString(data.transaction_id)
        || nonEmptyString(order.transaction)
        || nonEmptyString(data.order_id)
        || nonEmptyString(order.id)
        || nonEmptyString(data.id)
      if (!providerOrderId) return null

      // Creem refunds are denominated in the buyer's currency. order.amount_paid
      // can be in a different currency. A refund event never proves its own size
      // just by carrying the original product price.
      const currency = normalizeCurrency(transaction.currency ?? data.refund_currency ?? order.currency ?? data.currency)
      const isRefund = eventType === 'refund.created'
      const paid = parseMinorUnits(transaction.amount_paid)
      const grossAmountCents = isRefund
        ? parseMinorUnits(transaction.refunded_amount ?? data.refund_amount)
        : parseMinorUnits(transaction.amount_paid ?? transaction.amount ?? order.amount ?? data.amount)
      if (isRefund) {
        if (data.status && data.status !== 'succeeded') return null
        if (data.refund_currency && transaction.currency && data.refund_currency !== transaction.currency) return null
        if (!Number.isSafeInteger(grossAmountCents) || grossAmountCents <= 0) return null
        if (paid > 0 && grossAmountCents !== paid) return null
        if (paid <= 0 && !VALID_CURRENCIES.has((transaction.currency ?? data.refund_currency) as BillingCurrency)) return null
      }
      const taxAmountCents = parseMinorUnits(order.tax_amount ?? transaction.tax)

      return {
        provider: 'creem',
        providerEventId,
        eventType: normalizedType,
        fullRefundConfirmed: isRefund && paid > 0,
        sku,
        subject,
        buyerEmail: nonEmptyString(customer.email).toLowerCase(),
        grossAmountCents,
        currency,
        taxAmountCents,
        providerOrderId,
      }
    }

    return null
  }

  async issueRefund(providerOrderId: string): Promise<{ refunded: boolean; pending?: boolean }> {
    const apiKey = this.env.CREEM_API_KEY?.trim()
    if (!apiKey) {
      if (this.isMockModeAllowed()) {
        return { refunded: true }
      }
      throw new BillingUnavailableError('billing_unavailable')
    }

    try {
      const result = await this.creemRequest<{ id?: string; status?: string }>(
        '/v1/refunds',
        { transaction_id: providerOrderId },
        apiKey,
      )
      if (!result.id || result.status === 'failed' || result.status === 'canceled') return { refunded: false }
      return result.status === 'succeeded' ? { refunded: true } : { refunded: false, pending: true }
    } catch {
      return { refunded: false }
    }
  }
}
