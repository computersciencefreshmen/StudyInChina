import type { LaunchLocale } from '@/i18n/config'
import type { CertaintyTierId } from './certainty-tiers'

export type BillingCurrency = 'USD' | 'CNY' | 'EUR' | 'HKD'

export type ProductSku =
  | 'tier1_single_eval'
  | 'tier2_season_pass'
  | 'tier2_upgrade_from_t1'
  | 'tier3_doc_polish'
  | 'tier3_1v1_diagnosis'

export type EntitlementTier = 'anon' | 'otp_free' | 'tier1_single' | 'tier2_season'

export type EntitlementStatus = 'active' | 'suspended_clawback'

export type OrderStatus = 'pending' | 'paid' | 'refunded' | 'disputed' | 'refund_pending'

export type PaymentProviderId = 'paddle' | 'creem' | 'stripe_hk'

export const ENTITLEMENT_DURATION_DAYS = 180
export const ENTITLEMENT_DURATION_MS = ENTITLEMENT_DURATION_DAYS * 24 * 60 * 60 * 1000

export const OTP_FREE_EVAL_LIMIT = 3
export const OTP_FREE_CHAT_LIMIT_PER_CYCLE = 4
export const TIER2_PLAYBOOK_SLOTS_LIMIT = 5
export const TIER2_EVAL_CAP = 20

export const TIER1_LIST_PRICE_CENTS: Record<BillingCurrency, number> = {
  USD: 990,
  CNY: 6900,
  EUR: 920,
  HKD: 7800,
}

export const TIER2_LIST_PRICE_CENTS: Record<BillingCurrency, number> = {
  USD: 2900,
  CNY: 19900,
  EUR: 2700,
  HKD: 22800,
}

export interface CheckoutSessionInput {
  sku: ProductSku
  subject: string
  email?: string
  locale: LaunchLocale
  countryCode?: string
  targetCycleIds?: string[]
  appliedCreditOrderId?: string
  overrideAmountCents?: number
  creditDiscountCents?: number
  currency?: BillingCurrency
  successUrl: string
  cancelUrl: string
}

export interface NormalizedPaymentEvent {
  provider: PaymentProviderId
  providerEventId: string
  /** Creem uses distinct identifiers for the checkout and paid transaction. */
  providerSessionId?: string
  eventType: 'checkout.completed' | 'payment.refunded' | 'dispute.created' | 'refund.rejected'
  /** Verified by the provider using the buyer's currency, possibly different from the catalog price. */
  fullRefundConfirmed?: boolean
  sku: ProductSku
  subject: string
  buyerEmail: string
  paymentCountry?: string
  grossAmountCents: number
  currency: BillingCurrency
  taxAmountCents: number
  providerOrderId: string
  appliedCreditOrderId?: string
  cycleIds?: string[]
  expiresAt?: string
}

export interface PaymentProvider {
  readonly id: PaymentProviderId
  createCheckout(input: CheckoutSessionInput): Promise<{ checkoutUrl: string; providerSessionId: string }>
  verifyAndNormalizeWebhook(
    rawBody: string,
    headers: Headers,
    maxAgeSeconds?: number,
  ): Promise<NormalizedPaymentEvent | null>
  issueRefund(providerOrderId: string, amountCents?: number): Promise<{ refunded: boolean; pending?: boolean }>
}

export interface OrderRecord {
  id: string
  provider: PaymentProviderId
  providerOrderId: string
  subject: string
  sku: ProductSku
  status: OrderStatus
  currency: BillingCurrency
  grossAmountCents: number
  taxAmountCents: number
  netAmountCents: number
  paymentCountry: string | null
  buyerEmail: string | null
  emailEnc: string | null
  cycleIds: string[]
  appliedCreditOrderId: string | null
  creditConsumedByOrderId: string | null
  conflictReason: string | null
  expiresAt: string | null
  createdAt: string
  updatedAt: string
}

export interface StudentEntitlementState {
  subject: string
  tier: EntitlementTier
  status: EntitlementStatus
  evalCycleIds: string[]
  chatTurnsByCycle: Record<string, number>
  unlockedCycleIds: string[]
  playbookCycleIds: string[]
  playbookSlotsLimit: number
  deepEvalCount: number
  evalCap: number
  paidUntil: string | null
  reminderOptIn: boolean
  updatedAt: string
}

export interface ReminderSubscriptionRecord {
  subject: string
  emailEnc: string
  locale: LaunchLocale
  cycleIds: string[]
  unsubscribedAt: string | null
  createdAt: string
  updatedAt: string
}

export interface Tier3WaitlistEntry {
  id: string
  sku: 'tier3_doc_polish' | 'tier3_1v1_diagnosis'
  subject: string | null
  emailEnc: string | null
  locale: LaunchLocale
  targetCycleIds: string[]
  consentNoGuarantee: true
  createdAt: string
}

export interface Tier3SlotAvailability {
  weekKey: string
  weeklyCap: number
  reservedCount: number
  slotsRemainingThisWeek: number
  waitlistCount: number
}

export interface UpgradeQuote {
  eligible: boolean
  appliedCreditOrderId: string | null
  sourceCurrency: BillingCurrency | null
  targetCurrency: BillingCurrency
  sourceNetPaidCents: number
  unusedCreditCents: number
  effectiveTier2PriceCents: number
  deltaCents: number
  existingTier1ExpiresAt: string | null
}

export interface CertaintyInquiryRecord {
  id: string
  tierId: CertaintyTierId
  emailEnc: string | null
  locale: LaunchLocale
  targetTrackOrPrograms: string
  notes: string
  consentNoGuarantee: true
  createdAt: string
}
