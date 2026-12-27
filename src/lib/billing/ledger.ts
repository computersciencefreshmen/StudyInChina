import { createHash, randomUUID } from 'node:crypto'
import type { LaunchLocale } from '@/i18n/config'
import type { CertaintyTierId } from './certainty-tiers'
import type { EvaluationLease } from './evaluation-lease'
import {
  ENTITLEMENT_DURATION_MS,
  OTP_FREE_EVAL_LIMIT,
  TIER2_EVAL_CAP,
  TIER2_PLAYBOOK_SLOTS_LIMIT,
  type BillingCurrency,
  type CertaintyInquiryRecord,
  type EntitlementStatus,
  type EntitlementTier,
  type NormalizedPaymentEvent,
  type OrderRecord,
  type OrderStatus,
  type PaymentProviderId,
  type ProductSku,
  type ReminderSubscriptionRecord,
  type StudentEntitlementState,
  type Tier3SlotAvailability,
  type Tier3WaitlistEntry,
} from './types'

export const DURABLE_LEDGER_SCHEMA_SQL = `
CREATE TABLE IF NOT EXISTS orders (
  id TEXT PRIMARY KEY,
  provider TEXT NOT NULL,
  provider_order_id TEXT NOT NULL UNIQUE,
  subject TEXT NOT NULL,
  sku TEXT NOT NULL,
  status TEXT NOT NULL,
  currency TEXT NOT NULL,
  gross_amount_cents INTEGER NOT NULL,
  tax_amount_cents INTEGER NOT NULL,
  net_amount_cents INTEGER NOT NULL,
  payment_country TEXT,
  buyer_email TEXT,
  email_enc TEXT,
  cycle_ids_json TEXT NOT NULL DEFAULT '[]',
  applied_credit_order_id TEXT,
  credit_consumed_by_order_id TEXT,
  conflict_reason TEXT,
  expires_at TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_orders_subject ON orders(subject);
CREATE INDEX IF NOT EXISTS idx_orders_provider_order_id ON orders(provider_order_id);

CREATE TABLE IF NOT EXISTS entitlements (
  subject TEXT PRIMARY KEY,
  tier TEXT NOT NULL,
  status TEXT NOT NULL,
  eval_cycle_ids_json TEXT NOT NULL DEFAULT '[]',
  chat_turns_json TEXT NOT NULL DEFAULT '{}',
  unlocked_cycle_ids_json TEXT NOT NULL DEFAULT '[]',
  playbook_cycle_ids_json TEXT NOT NULL DEFAULT '[]',
  playbook_slots_limit INTEGER NOT NULL DEFAULT 0,
  deep_eval_count INTEGER NOT NULL DEFAULT 0,
  eval_cap INTEGER NOT NULL DEFAULT 3,
  paid_until TEXT,
  reminder_opt_in INTEGER NOT NULL DEFAULT 0,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS webhook_events (
  provider TEXT NOT NULL,
  provider_event_id TEXT NOT NULL,
  payload_hash TEXT NOT NULL,
  received_at TEXT NOT NULL,
  PRIMARY KEY (provider, provider_event_id)
);

CREATE TABLE IF NOT EXISTS reminder_subscriptions (
  subject TEXT PRIMARY KEY,
  email_enc TEXT NOT NULL,
  locale TEXT NOT NULL,
  cycle_ids_json TEXT NOT NULL DEFAULT '[]',
  unsubscribed_at TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS human_service_slots (
  id TEXT PRIMARY KEY,
  week_key TEXT NOT NULL,
  sku TEXT NOT NULL,
  subject TEXT,
  email_enc TEXT,
  locale TEXT NOT NULL,
  target_cycle_ids_json TEXT NOT NULL DEFAULT '[]',
  status TEXT NOT NULL DEFAULT 'waitlisted',
  consent_no_guarantee INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_human_service_slots_week ON human_service_slots(week_key);

CREATE TABLE IF NOT EXISTS certainty_inquiries (
  id TEXT PRIMARY KEY,
  tier_id TEXT NOT NULL,
  email_enc TEXT,
  locale TEXT NOT NULL,
  target_track_or_programs TEXT NOT NULL DEFAULT '',
  notes TEXT NOT NULL DEFAULT '',
  consent_no_guarantee INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_certainty_inquiries_created ON certainty_inquiries(created_at);
`.trim()

export interface OrderMutationResult {
  order: OrderRecord
  entitlement: StudentEntitlementState | null
  creditConflictRefundRequired?: boolean
}

export interface AddWaitlistInput {
  id?: string
  sku: 'tier3_doc_polish' | 'tier3_1v1_diagnosis'
  subject: string | null
  emailEnc: string | null
  locale: LaunchLocale
  targetCycleIds: string[]
  consentNoGuarantee: true
  createdAt?: string
}

export interface RecordCertaintyInquiryInput {
  id?: string
  tierId: CertaintyTierId
  emailEnc: string | null
  locale: LaunchLocale
  targetTrackOrPrograms: string
  notes: string
  consentNoGuarantee: true
  createdAt?: string
}

export interface DurableLedger {
  readonly kind: 'turso' | 'postgres_http' | 'upstash' | 'memory'
  recordWebhookEventIfNew(provider: PaymentProviderId, providerEventId: string, payloadHash: string): Promise<boolean>
  getWebhookEventHash(provider: PaymentProviderId, providerEventId: string): Promise<string | null>
  deleteWebhookEvent(provider: PaymentProviderId, providerEventId: string): Promise<void>
  findOrderByProviderOrderId(providerOrderId: string): Promise<OrderRecord | null>
  findOrderById(orderId: string): Promise<OrderRecord | null>
  listOrdersBySubject(subject: string): Promise<OrderRecord[]>
  createOrUpdateOrderFromEvent(
    event: NormalizedPaymentEvent,
    options?: { emailEnc?: string | null },
  ): Promise<OrderMutationResult>
  getEntitlement(subject: string): Promise<StudentEntitlementState | null>
  upsertEntitlement(record: StudentEntitlementState): Promise<StudentEntitlementState>
  commitEvaluationQuota(
    original: StudentEntitlementState | null, next: StudentEntitlementState, lease: EvaluationLease,
  ): Promise<boolean>
  pseudonymizeSubject(subject: string): Promise<void>
  upsertReminderSubscription(sub: ReminderSubscriptionRecord): Promise<ReminderSubscriptionRecord>
  unsubscribeReminderBySubject(subject: string): Promise<ReminderSubscriptionRecord | null>
  getReminderSubscription(subject: string): Promise<ReminderSubscriptionRecord | null>
  getTier3SlotAvailability(): Promise<Tier3SlotAvailability>
  addTier3WaitlistEntry(
    entry: AddWaitlistInput,
  ): Promise<{ entry: Tier3WaitlistEntry; availability: Tier3SlotAvailability }>
  recordCertaintyInquiry(input: RecordCertaintyInquiryInput): Promise<CertaintyInquiryRecord>
  listCertaintyInquiries(limit?: number): Promise<CertaintyInquiryRecord[]>
}

export function createDefaultEntitlement(subject: string, nowIso = new Date().toISOString()): StudentEntitlementState {
  return {
    subject,
    tier: 'otp_free',
    status: 'active',
    evalCycleIds: [],
    chatTurnsByCycle: {},
    unlockedCycleIds: [],
    playbookCycleIds: [],
    playbookSlotsLimit: 0,
    deepEvalCount: 0,
    evalCap: OTP_FREE_EVAL_LIMIT,
    paidUntil: null,
    reminderOptIn: false,
    updatedAt: nowIso,
  }
}

export function pseudonymizedSubjectId(subject: string): string {
  return `deleted_${createHash('sha256').update(subject).digest('hex').slice(0, 16)}`
}

export function currentIsoWeekKey(date = new Date()): string {
  const utc = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()))
  const day = utc.getUTCDay() || 7
  utc.setUTCDate(utc.getUTCDate() + 4 - day)
  const yearStart = new Date(Date.UTC(utc.getUTCFullYear(), 0, 1))
  const weekNo = Math.ceil((((utc.getTime() - yearStart.getTime()) / 86_400_000) + 1) / 7)
  return `${utc.getUTCFullYear()}-W${String(weekNo).padStart(2, '0')}`
}

export function configuredTier3WeeklyCap(): number {
  const raw = Number(process.env.TIER3_WEEKLY_SLOT_CAP ?? 5)
  return Number.isInteger(raw) && raw > 0 ? Math.min(raw, 100) : 5
}

function dedupeStrings(values: readonly string[]): string[] {
  return [...new Set(values.map(item => item.trim()).filter(Boolean))]
}

function maxIsoDate(a: string | null | undefined, b: string | null | undefined): string | null {
  if (!a) return b ?? null
  if (!b) return a
  return Date.parse(a) >= Date.parse(b) ? a : b
}

function computeTier2Expiration(existingExpiresAt: string | null | undefined, eventExpiresAt?: string): string {
  const defaultExp = new Date(Date.now() + ENTITLEMENT_DURATION_MS).toISOString()
  const baseExp = maxIsoDate(defaultExp, eventExpiresAt) ?? defaultExp
  return maxIsoDate(existingExpiresAt, baseExp) ?? baseExp
}

// A claim may commit before the order insert. Reusing the same local ID lets
// the original transaction resume its own claim without letting another use it.
function paymentOrderId(event: NormalizedPaymentEvent) {
  return 'ord_' + createHash('sha256').update(event.provider + ':' + event.providerOrderId).digest('hex')
}

function reversalStatus(event: NormalizedPaymentEvent): 'refunded' | 'disputed' {
  if (event.eventType === 'payment.refunded') return 'refunded'
  if (event.eventType === 'dispute.created') return 'disputed'
  throw new Error('not_a_payment_reversal')
}

async function recoverExistingOrder(
  ledger: DurableLedger, order: OrderRecord, nowIso: string,
): Promise<OrderMutationResult> {
  const current = await ledger.getEntitlement(order.subject)
  const existing = {
    order,
    entitlement: current,
    creditConflictRefundRequired: order.status === 'refund_pending',
  }
  if (order.status !== 'paid' || order.conflictReason || current?.status === 'suspended_clawback'
    || !order.expiresAt || !(Date.parse(order.expiresAt) > Date.now())) return existing
  // Merge from the persisted order and latest state, never from replay metadata.
  // Preserve quota usage, user-selected slots and any subsequent higher tier.
  const isSeason = order.sku === 'tier2_season_pass' || order.sku === 'tier2_upgrade_from_t1'
  const hasSeason = current?.tier === 'tier2_season' && !!current.paidUntil && Date.parse(current.paidUntil) > Date.now()
  if (hasSeason && !isSeason) return existing
  if (current && (hasSeason || (!isSeason && current.tier === 'tier1_single'))
    && current.paidUntil && Date.parse(current.paidUntil) >= Date.parse(order.expiresAt)
    && order.cycleIds.every(id => current.unlockedCycleIds.includes(id))) return existing
  if (order.appliedCreditOrderId) {
    const source = await ledger.findOrderById(order.appliedCreditOrderId)
    if (source?.status !== 'paid' || source.creditConsumedByOrderId !== order.id) return existing
  }
  const base = current ?? createDefaultEntitlement(order.subject, nowIso)
  const entitlement = await ledger.upsertEntitlement(applyPaidOrderToEntitlement(base, order, nowIso))
  return { ...existing, entitlement }
}

function applyPaidOrderToEntitlement(
  current: StudentEntitlementState,
  order: OrderRecord,
  nowIso: string,
): StudentEntitlementState {
  if (order.sku === 'tier2_season_pass' || order.sku === 'tier2_upgrade_from_t1') {
    const mergedUnlocked = dedupeStrings([...current.unlockedCycleIds, ...order.cycleIds])
    const mergedPlaybook = dedupeStrings([...current.playbookCycleIds, ...order.cycleIds]).slice(0, TIER2_PLAYBOOK_SLOTS_LIMIT)
    return {
      ...current,
      tier: 'tier2_season',
      status: 'active',
      unlockedCycleIds: mergedUnlocked,
      playbookCycleIds: mergedPlaybook,
      playbookSlotsLimit: TIER2_PLAYBOOK_SLOTS_LIMIT,
      evalCap: TIER2_EVAL_CAP,
      paidUntil: maxIsoDate(current.paidUntil, order.expiresAt),
      updatedAt: nowIso,
    }
  }

  if (order.sku === 'tier1_single_eval') {
    const unlockedFromOrder = order.cycleIds.slice(0, 1)
    const mergedUnlocked = dedupeStrings([...current.unlockedCycleIds, ...unlockedFromOrder])
    const alreadyActiveTier2 = current.tier === 'tier2_season'
      && current.status === 'active'
      && current.paidUntil !== null
      && Date.parse(current.paidUntil) > Date.now()
    return {
      ...current,
      tier: alreadyActiveTier2 ? 'tier2_season' : 'tier1_single',
      status: 'active',
      unlockedCycleIds: mergedUnlocked,
      paidUntil: maxIsoDate(current.paidUntil, order.expiresAt),
      updatedAt: nowIso,
    }
  }

  return current
}

function recomputeEntitlement(
  subject: string,
  previous: StudentEntitlementState | null,
  subjectOrders: readonly OrderRecord[],
  revokedOrder: OrderRecord | null,
  nowIso: string,
): StudentEntitlementState {
  const base = previous ?? createDefaultEntitlement(subject, nowIso)
  const nowMs = Date.now()

  // A consumed-credit pointer is historical. Only a still-active upgrade can
  // depend on a revoked payment. Its refund or expiry ends that dependency.
  const activePaidOrders = subjectOrders.filter(
    item => item.status === 'paid' && !item.conflictReason && (!item.expiresAt || Date.parse(item.expiresAt) > nowMs),
  )
  const orderById = new Map(subjectOrders.map(item => [item.id, item]))
  const hasInvalidatedCreditChain = activePaidOrders.some(item => {
    if (!item.appliedCreditOrderId) return false
    const creditSrc = orderById.get(item.appliedCreditOrderId)
    return Boolean(creditSrc && (creditSrc.status === 'refunded' || creditSrc.status === 'disputed'))
  })

  if (hasInvalidatedCreditChain) {
    return {
      ...base,
      status: 'suspended_clawback',
      tier: 'otp_free',
      paidUntil: null,
      unlockedCycleIds: [],
      playbookCycleIds: [],
      playbookSlotsLimit: 0,
      evalCap: OTP_FREE_EVAL_LIMIT,
      updatedAt: nowIso,
    }
  }

  const activeTier2 = activePaidOrders.filter(
    item => item.sku === 'tier2_season_pass' || item.sku === 'tier2_upgrade_from_t1',
  )
  if (activeTier2.length > 0) {
    const paidUntil = activeTier2.reduce<string | null>((acc, item) => maxIsoDate(acc, item.expiresAt), null)
    const unlockedCycleIds = dedupeStrings(activePaidOrders.flatMap(item => item.cycleIds))
    const playbookCycleIds = base.playbookCycleIds
      .filter(cycleId => !revokedOrder?.cycleIds.includes(cycleId) || unlockedCycleIds.includes(cycleId))
      .slice(0, TIER2_PLAYBOOK_SLOTS_LIMIT)
    return {
      ...base,
      tier: 'tier2_season',
      status: 'active',
      unlockedCycleIds,
      playbookCycleIds,
      playbookSlotsLimit: TIER2_PLAYBOOK_SLOTS_LIMIT,
      evalCap: TIER2_EVAL_CAP,
      paidUntil,
      updatedAt: nowIso,
    }
  }

  const activeTier1 = activePaidOrders.filter(item => item.sku === 'tier1_single_eval')
  if (activeTier1.length > 0) {
    const paidUntil = activeTier1.reduce<string | null>((acc, item) => maxIsoDate(acc, item.expiresAt), null)
    const unlockedCycleIds = dedupeStrings(activeTier1.flatMap(item => item.cycleIds.slice(0, 1)))
    return {
      ...base,
      tier: 'tier1_single',
      status: 'active',
      unlockedCycleIds,
      playbookCycleIds: [],
      playbookSlotsLimit: 0,
      evalCap: OTP_FREE_EVAL_LIMIT,
      paidUntil,
      updatedAt: nowIso,
    }
  }

  return {
    ...base,
    tier: 'otp_free',
    status: 'active',
    unlockedCycleIds: [],
    playbookCycleIds: [],
    playbookSlotsLimit: 0,
    evalCap: OTP_FREE_EVAL_LIMIT,
    paidUntil: null,
    updatedAt: nowIso,
  }
}

export class MemoryDurableLedger implements DurableLedger {
  readonly kind = 'memory' as const
  private readonly webhookEvents = new Map<string, string>()
  private readonly ordersById = new Map<string, OrderRecord>()
  private readonly orderIdByProviderOrderId = new Map<string, string>()
  private readonly entitlements = new Map<string, StudentEntitlementState>()
  private readonly reminders = new Map<string, ReminderSubscriptionRecord>()
  private readonly waitlistEntries: Array<
    Tier3WaitlistEntry & { status: 'waitlisted' | 'reserved'; weekKey: string }
  > = []
  private readonly certaintyInquiries: CertaintyInquiryRecord[] = []

  async recordWebhookEventIfNew(
    provider: PaymentProviderId,
    providerEventId: string,
    payloadHash: string,
  ): Promise<boolean> {
    const key = `${provider}:${providerEventId}`
    if (this.webhookEvents.has(key)) return false
    this.webhookEvents.set(key, payloadHash)
    return true
  }

  async getWebhookEventHash(provider: PaymentProviderId, providerEventId: string): Promise<string | null> {
    return this.webhookEvents.get(`${provider}:${providerEventId}`) ?? null
  }

  async deleteWebhookEvent(provider: PaymentProviderId, providerEventId: string): Promise<void> {
    this.webhookEvents.delete(`${provider}:${providerEventId}`)
  }

  async findOrderByProviderOrderId(providerOrderId: string): Promise<OrderRecord | null> {
    const id = this.orderIdByProviderOrderId.get(providerOrderId)
    if (!id) return null
    const order = this.ordersById.get(id)
    return order ? { ...order, cycleIds: [...order.cycleIds] } : null
  }

  async findOrderById(orderId: string): Promise<OrderRecord | null> {
    const order = this.ordersById.get(orderId)
    return order ? { ...order, cycleIds: [...order.cycleIds] } : null
  }

  async listOrdersBySubject(subject: string): Promise<OrderRecord[]> {
    return [...this.ordersById.values()]
      .filter(order => order.subject === subject)
      .sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt))
      .map(order => ({ ...order, cycleIds: [...order.cycleIds] }))
  }

  async createOrUpdateOrderFromEvent(
    event: NormalizedPaymentEvent,
    options?: { emailEnc?: string | null },
  ): Promise<OrderMutationResult> {
    const nowIso = new Date().toISOString()

    if (event.eventType === 'checkout.completed') {
      const existingId = this.orderIdByProviderOrderId.get(event.providerOrderId)
      if (existingId) {
        const existing = this.ordersById.get(existingId)!
        const ent = await this.getEntitlement(existing.subject)
        return {
          order: { ...existing, cycleIds: [...existing.cycleIds] },
          entitlement: ent,
          creditConflictRefundRequired: existing.status === 'refund_pending',
        }
      }

      const newOrderId = paymentOrderId(event)
      const netAmountCents = Math.max(0, event.grossAmountCents - event.taxAmountCents)
      let creditConflict = false
      let existingT1ExpiresAt: string | null = null

      if (event.appliedCreditOrderId) {
        const creditOrder = this.ordersById.get(event.appliedCreditOrderId)
        if (
          !creditOrder
          || creditOrder.subject !== event.subject
          || creditOrder.status !== 'paid'
          || creditOrder.creditConsumedByOrderId !== null
        ) {
          creditConflict = true
        } else {
          // Atomic claim in single-threaded JS without any await in between
          creditOrder.creditConsumedByOrderId = newOrderId
          creditOrder.updatedAt = nowIso
          existingT1ExpiresAt = creditOrder.expiresAt
        }
      } else if (event.sku === 'tier2_season_pass' || event.sku === 'tier2_upgrade_from_t1') {
        for (const item of this.ordersById.values()) {
          if (item.subject === event.subject && item.sku === 'tier1_single_eval' && item.status === 'paid') {
            existingT1ExpiresAt = maxIsoDate(existingT1ExpiresAt, item.expiresAt)
          }
        }
      }

      const expiresAt = event.sku === 'tier2_season_pass' || event.sku === 'tier2_upgrade_from_t1'
        ? computeTier2Expiration(existingT1ExpiresAt, event.expiresAt)
        : (event.expiresAt ?? new Date(Date.now() + ENTITLEMENT_DURATION_MS).toISOString())

      const order: OrderRecord = {
        id: newOrderId,
        provider: event.provider,
        providerOrderId: event.providerOrderId,
        subject: event.subject,
        sku: event.sku,
        status: creditConflict ? 'refund_pending' : 'paid',
        currency: event.currency,
        grossAmountCents: event.grossAmountCents,
        taxAmountCents: event.taxAmountCents,
        netAmountCents,
        paymentCountry: event.paymentCountry ?? null,
        buyerEmail: event.buyerEmail || null,
        emailEnc: options?.emailEnc ?? null,
        cycleIds: dedupeStrings(event.cycleIds ?? []),
        appliedCreditOrderId: event.appliedCreditOrderId ?? null,
        creditConsumedByOrderId: null,
        conflictReason: creditConflict ? 'credit_already_consumed' : null,
        expiresAt,
        createdAt: nowIso,
        updatedAt: nowIso,
      }

      this.ordersById.set(order.id, order)
      this.orderIdByProviderOrderId.set(order.providerOrderId, order.id)

      if (creditConflict) {
        return {
          order: { ...order, cycleIds: [...order.cycleIds] },
          entitlement: await this.getEntitlement(event.subject),
          creditConflictRefundRequired: true,
        }
      }

      const currentEntitlement = this.entitlements.get(event.subject) ?? createDefaultEntitlement(event.subject, nowIso)
      const nextEntitlement = currentEntitlement.status === 'suspended_clawback'
        ? recomputeEntitlement(event.subject, currentEntitlement,
          [...this.ordersById.values()].filter(item => item.subject === event.subject), null, nowIso)
        : applyPaidOrderToEntitlement(currentEntitlement, order, nowIso)
      this.entitlements.set(event.subject, nextEntitlement)

      return {
        order: { ...order, cycleIds: [...order.cycleIds] },
        entitlement: { ...nextEntitlement },
      }
    }

    // payment.refunded or dispute.created
    const targetId = this.orderIdByProviderOrderId.get(event.providerOrderId)
    if (!targetId) {
      const placeholder: OrderRecord = {
        id: `ord_missing_${randomUUID()}`,
        provider: event.provider,
        providerOrderId: event.providerOrderId,
        subject: event.subject,
        sku: event.sku,
        status: reversalStatus(event),
        currency: event.currency,
        grossAmountCents: event.grossAmountCents,
        taxAmountCents: event.taxAmountCents,
        netAmountCents: Math.max(0, event.grossAmountCents - event.taxAmountCents),
        paymentCountry: event.paymentCountry ?? null,
        buyerEmail: event.buyerEmail || null,
        emailEnc: null,
        cycleIds: dedupeStrings(event.cycleIds ?? []),
        appliedCreditOrderId: event.appliedCreditOrderId ?? null,
        creditConsumedByOrderId: null,
        conflictReason: null,
        expiresAt: null,
        createdAt: nowIso,
        updatedAt: nowIso,
      }
      return { order: placeholder, entitlement: null }
    }

    const existing = this.ordersById.get(targetId)!
    existing.status = reversalStatus(event)
    existing.updatedAt = nowIso

    const subjectOrders = [...this.ordersById.values()].filter(item => item.subject === existing.subject)
    const prevEntitlement = this.entitlements.get(existing.subject) ?? null
    const nextEntitlement = recomputeEntitlement(
      existing.subject,
      prevEntitlement,
      subjectOrders,
      existing,
      nowIso,
    )
    this.entitlements.set(existing.subject, nextEntitlement)

    return {
      order: { ...existing, cycleIds: [...existing.cycleIds] },
      entitlement: { ...nextEntitlement },
    }
  }

  async getEntitlement(subject: string): Promise<StudentEntitlementState | null> {
    const ent = this.entitlements.get(subject)
    return ent
      ? {
          ...ent,
          evalCycleIds: [...ent.evalCycleIds],
          chatTurnsByCycle: { ...ent.chatTurnsByCycle },
          unlockedCycleIds: [...ent.unlockedCycleIds],
          playbookCycleIds: [...ent.playbookCycleIds],
        }
      : null
  }

  async commitEvaluationQuota(
    original: StudentEntitlementState | null, next: StudentEntitlementState, lease: EvaluationLease,
  ): Promise<boolean> {
    if (Date.now() >= lease.expiresAt) return false
    if (JSON.stringify(this.entitlements.get(next.subject) ?? null) !== JSON.stringify(original)) return false
    this.entitlements.set(next.subject, structuredClone(next))
    return true
  }

  async upsertEntitlement(record: StudentEntitlementState): Promise<StudentEntitlementState> {
    const next: StudentEntitlementState = {
      ...record,
      evalCycleIds: dedupeStrings(record.evalCycleIds),
      chatTurnsByCycle: { ...record.chatTurnsByCycle },
      unlockedCycleIds: dedupeStrings(record.unlockedCycleIds),
      playbookCycleIds: dedupeStrings(record.playbookCycleIds),
      updatedAt: new Date().toISOString(),
    }
    this.entitlements.set(record.subject, next)
    return { ...next }
  }

  async pseudonymizeSubject(subject: string): Promise<void> {
    const anon = pseudonymizedSubjectId(subject)
    const nowIso = new Date().toISOString()
    for (const order of this.ordersById.values()) {
      if (order.subject === subject) {
        order.subject = anon
        order.buyerEmail = null
        order.emailEnc = null
        order.updatedAt = nowIso
      }
    }
    this.entitlements.delete(subject)
    this.reminders.delete(subject)
  }

  async upsertReminderSubscription(sub: ReminderSubscriptionRecord): Promise<ReminderSubscriptionRecord> {
    const existing = this.reminders.get(sub.subject)
    const nowIso = new Date().toISOString()
    const next: ReminderSubscriptionRecord = {
      ...sub,
      cycleIds: dedupeStrings(sub.cycleIds),
      createdAt: existing?.createdAt ?? sub.createdAt ?? nowIso,
      updatedAt: nowIso,
    }
    this.reminders.set(sub.subject, next)
    const ent = this.entitlements.get(sub.subject)
    if (ent) {
      ent.reminderOptIn = next.unsubscribedAt === null
      ent.updatedAt = nowIso
    }
    return { ...next, cycleIds: [...next.cycleIds] }
  }

  async unsubscribeReminderBySubject(subject: string): Promise<ReminderSubscriptionRecord | null> {
    const existing = this.reminders.get(subject)
    const nowIso = new Date().toISOString()
    const ent = this.entitlements.get(subject)
    if (ent) {
      ent.reminderOptIn = false
      ent.updatedAt = nowIso
    }
    if (!existing) return null
    existing.unsubscribedAt = nowIso
    existing.emailEnc = ''
    existing.updatedAt = nowIso
    return { ...existing, cycleIds: [...existing.cycleIds] }
  }

  async getReminderSubscription(subject: string): Promise<ReminderSubscriptionRecord | null> {
    const existing = this.reminders.get(subject)
    return existing ? { ...existing, cycleIds: [...existing.cycleIds] } : null
  }

  async getTier3SlotAvailability(): Promise<Tier3SlotAvailability> {
    const weekKey = currentIsoWeekKey()
    const weeklyCap = configuredTier3WeeklyCap()
    const entries = this.waitlistEntries.filter(item => item.weekKey === weekKey)
    const reservedCount = entries.filter(item => item.status === 'reserved').length
    return {
      weekKey,
      weeklyCap,
      reservedCount,
      slotsRemainingThisWeek: Math.max(0, weeklyCap - reservedCount),
      waitlistCount: entries.length,
    }
  }

  async addTier3WaitlistEntry(
    input: AddWaitlistInput,
  ): Promise<{ entry: Tier3WaitlistEntry; availability: Tier3SlotAvailability }> {
    const weekKey = currentIsoWeekKey()
    const entry: Tier3WaitlistEntry = {
      id: input.id ?? `t3w_${randomUUID()}`,
      sku: input.sku,
      subject: input.subject,
      emailEnc: input.emailEnc,
      locale: input.locale,
      targetCycleIds: dedupeStrings(input.targetCycleIds),
      consentNoGuarantee: true,
      createdAt: input.createdAt ?? new Date().toISOString(),
    }
    this.waitlistEntries.push({ ...entry, status: 'waitlisted', weekKey })
    const availability = await this.getTier3SlotAvailability()
    return { entry, availability }
  }

  async recordCertaintyInquiry(input: RecordCertaintyInquiryInput): Promise<CertaintyInquiryRecord> {
    const record: CertaintyInquiryRecord = {
      id: input.id ?? `cert_${randomUUID()}`,
      tierId: input.tierId,
      emailEnc: input.emailEnc,
      locale: input.locale,
      targetTrackOrPrograms: input.targetTrackOrPrograms.trim(),
      notes: input.notes.trim(),
      consentNoGuarantee: true,
      createdAt: input.createdAt ?? new Date().toISOString(),
    }
    this.certaintyInquiries.unshift(record)
    if (this.certaintyInquiries.length > 500) {
      this.certaintyInquiries.length = 500
    }
    return { ...record }
  }

  async listCertaintyInquiries(limit = 50): Promise<CertaintyInquiryRecord[]> {
    const safeLimit = Math.max(1, Math.min(200, Math.trunc(limit)))
    return this.certaintyInquiries.slice(0, safeLimit).map(item => ({ ...item }))
  }
}

// ---------- Turso / libSQL HTTP & Postgres HTTP SQL Adapters ----------

type SqlValue = string | number | null

interface SqlDriver {
  readonly kind: 'turso' | 'postgres_http'
  exec(sql: string, params?: SqlValue[]): Promise<{ rowsAffected: number; rows: Array<Record<string, SqlValue>> }>
  batch(statements: Array<{ sql: string; params?: SqlValue[] }>): Promise<void>
}

export class TursoSqlDriver implements SqlDriver {
  readonly kind = 'turso' as const
  private schemaPromise: Promise<void> | null = null

  constructor(
    private readonly baseUrl: string,
    private readonly authToken: string,
    private readonly schemaSql = DURABLE_LEDGER_SCHEMA_SQL,
  ) {}

  private endpoint(): string {
    const httpBase = this.baseUrl.replace(/^libsql:\/\//, 'https://').replace(/\/+$/, '')
    return `${httpBase}/v2/pipeline`
  }

  private async ensureSchema(): Promise<void> {
    if (!this.schemaPromise) {
      const statements = this.schemaSql
        .split(';')
        .map(s => s.trim())
        .filter(Boolean)
        .map(sql => ({ sql }))
      this.schemaPromise = this.runPipeline(statements)
        .then(() => undefined)
        .catch(error => {
          this.schemaPromise = null
          throw error
        })
    }
    await this.schemaPromise
  }

  private encodeArgs(params: SqlValue[]) {
    return params.map(val => {
      if (val === null) return { type: 'null' }
      if (typeof val === 'number') return { type: 'integer', value: String(Math.trunc(val)) }
      return { type: 'text', value: String(val) }
    })
  }

  private async runPipeline(statements: Array<{ sql: string; params?: SqlValue[] }>) {
    const requests: Array<Record<string, unknown>> = statements.map(stmt => ({
      type: 'execute',
      stmt: {
        sql: stmt.sql,
        args: this.encodeArgs(stmt.params ?? []),
      },
    }))
    requests.push({ type: 'close' })

    const response = await fetch(this.endpoint(), {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${this.authToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ requests }),
      cache: 'no-store',
      signal: AbortSignal.timeout(8_000),
    })

    if (!response.ok) {
      throw new Error(`turso_http_${response.status}`)
    }

    const payload = await response.json() as {
      results?: Array<{
        type: string
        error?: { message?: string }
        response?: {
          result?: {
            cols?: Array<{ name: string }>
            rows?: Array<Array<{ type: string; value?: string | null }>>
            affected_row_count?: number
          }
        }
      }>
    }

    const results = payload.results ?? []
    for (const item of results) {
      if (item.type === 'error') {
        throw new Error(`turso_sql_error:${item.error?.message ?? 'unknown'}`)
      }
    }
    return results
  }

  async exec(sql: string, params: SqlValue[] = []) {
    await this.ensureSchema()
    const [first] = await this.runPipeline([{ sql, params }])
    const res = first?.response?.result
    const cols = (res?.cols ?? []).map(c => c.name)
    const rows = (res?.rows ?? []).map(row => {
      const record: Record<string, SqlValue> = {}
      cols.forEach((col, index) => {
        const cell = row[index]
        if (!cell || cell.type === 'null' || cell.value === undefined || cell.value === null) {
          record[col] = null
        } else if (cell.type === 'integer' || cell.type === 'float') {
          record[col] = Number(cell.value)
        } else {
          record[col] = String(cell.value)
        }
      })
      return record
    })
    return { rowsAffected: res?.affected_row_count ?? 0, rows }
  }

  async batch(statements: Array<{ sql: string; params?: SqlValue[] }>) {
    await this.ensureSchema()
    await this.runPipeline(statements)
  }
}

class PostgresHttpSqlDriver implements SqlDriver {
  readonly kind = 'postgres_http' as const
  private schemaPromise: Promise<void> | null = null

  constructor(
    private readonly httpUrl: string,
    private readonly authToken?: string,
    private readonly connectionString?: string,
  ) {}

  private toPgPlaceholders(sql: string): string {
    let idx = 0
    return sql.replace(/\?/g, () => `$${++idx}`)
  }

  private async ensureSchema(): Promise<void> {
    if (!this.schemaPromise) {
      const statements = DURABLE_LEDGER_SCHEMA_SQL
        .split(';')
        .map(s => s.trim())
        .filter(Boolean)
      this.schemaPromise = (async () => {
        for (const stmt of statements) {
          await this.rawExec(stmt, [])
        }
      })().catch(error => {
        this.schemaPromise = null
        throw error
      })
    }
    await this.schemaPromise
  }

  private async rawExec(sql: string, params: SqlValue[]) {
    const headers: Record<string, string> = { 'Content-Type': 'application/json' }
    if (this.authToken) headers.Authorization = `Bearer ${this.authToken}`
    if (this.connectionString) headers['Neon-Connection-String'] = this.connectionString

    const response = await fetch(this.httpUrl, {
      method: 'POST',
      headers,
      body: JSON.stringify({ query: this.toPgPlaceholders(sql), params }),
      cache: 'no-store',
      signal: AbortSignal.timeout(8_000),
    })

    if (!response.ok) {
      throw new Error(`postgres_http_${response.status}`)
    }

    const payload = await response.json() as {
      rows?: Array<Record<string, SqlValue>>
      rowCount?: number
    }
    return {
      rowsAffected: payload.rowCount ?? (payload.rows?.length ?? 0),
      rows: payload.rows ?? [],
    }
  }

  async exec(sql: string, params: SqlValue[] = []) {
    await this.ensureSchema()
    return this.rawExec(sql, params)
  }

  async batch(statements: Array<{ sql: string; params?: SqlValue[] }>) {
    await this.ensureSchema()
    for (const stmt of statements) {
      await this.rawExec(stmt.sql, stmt.params ?? [])
    }
  }
}

function rowToOrder(row: Record<string, SqlValue>): OrderRecord {
  return {
    id: String(row.id),
    provider: String(row.provider) as PaymentProviderId,
    providerOrderId: String(row.provider_order_id),
    subject: String(row.subject),
    sku: String(row.sku) as ProductSku,
    status: String(row.status) as OrderStatus,
    currency: String(row.currency) as BillingCurrency,
    grossAmountCents: Number(row.gross_amount_cents ?? 0),
    taxAmountCents: Number(row.tax_amount_cents ?? 0),
    netAmountCents: Number(row.net_amount_cents ?? 0),
    paymentCountry: row.payment_country ? String(row.payment_country) : null,
    buyerEmail: row.buyer_email ? String(row.buyer_email) : null,
    emailEnc: row.email_enc ? String(row.email_enc) : null,
    cycleIds: JSON.parse(String(row.cycle_ids_json ?? '[]')) as string[],
    appliedCreditOrderId: row.applied_credit_order_id ? String(row.applied_credit_order_id) : null,
    creditConsumedByOrderId: row.credit_consumed_by_order_id ? String(row.credit_consumed_by_order_id) : null,
    conflictReason: row.conflict_reason ? String(row.conflict_reason) : null,
    expiresAt: row.expires_at ? String(row.expires_at) : null,
    createdAt: String(row.created_at),
    updatedAt: String(row.updated_at),
  }
}

function rowToEntitlement(row: Record<string, SqlValue>): StudentEntitlementState {
  return {
    subject: String(row.subject),
    tier: String(row.tier) as EntitlementTier,
    status: String(row.status) as EntitlementStatus,
    evalCycleIds: JSON.parse(String(row.eval_cycle_ids_json ?? '[]')) as string[],
    chatTurnsByCycle: JSON.parse(String(row.chat_turns_json ?? '{}')) as Record<string, number>,
    unlockedCycleIds: JSON.parse(String(row.unlocked_cycle_ids_json ?? '[]')) as string[],
    playbookCycleIds: JSON.parse(String(row.playbook_cycle_ids_json ?? '[]')) as string[],
    playbookSlotsLimit: Number(row.playbook_slots_limit ?? 0),
    deepEvalCount: Number(row.deep_eval_count ?? 0),
    evalCap: Number(row.eval_cap ?? OTP_FREE_EVAL_LIMIT),
    paidUntil: row.paid_until ? String(row.paid_until) : null,
    reminderOptIn: Number(row.reminder_opt_in ?? 0) === 1,
    updatedAt: String(row.updated_at),
  }
}

function rowToReminder(row: Record<string, SqlValue>): ReminderSubscriptionRecord {
  return {
    subject: String(row.subject),
    emailEnc: String(row.email_enc ?? ''),
    locale: String(row.locale) as LaunchLocale,
    cycleIds: JSON.parse(String(row.cycle_ids_json ?? '[]')) as string[],
    unsubscribedAt: row.unsubscribed_at ? String(row.unsubscribed_at) : null,
    createdAt: String(row.created_at),
    updatedAt: String(row.updated_at),
  }
}

function rowToCertaintyInquiry(row: Record<string, SqlValue>): CertaintyInquiryRecord {
  return {
    id: String(row.id),
    tierId: String(row.tier_id) as CertaintyTierId,
    emailEnc: row.email_enc ? String(row.email_enc) : null,
    locale: String(row.locale) as LaunchLocale,
    targetTrackOrPrograms: String(row.target_track_or_programs ?? ''),
    notes: String(row.notes ?? ''),
    consentNoGuarantee: true,
    createdAt: String(row.created_at),
  }
}

class SqlDurableLedger implements DurableLedger {
  readonly kind: 'turso' | 'postgres_http'

  constructor(private readonly driver: SqlDriver) {
    this.kind = driver.kind
  }

  async recordWebhookEventIfNew(
    provider: PaymentProviderId,
    providerEventId: string,
    payloadHash: string,
  ): Promise<boolean> {
    const nowIso = new Date().toISOString()
    const res = await this.driver.exec(
      `INSERT INTO webhook_events (provider, provider_event_id, payload_hash, received_at)
       VALUES (?, ?, ?, ?)
       ON CONFLICT (provider, provider_event_id) DO NOTHING`,
      [provider, providerEventId, payloadHash, nowIso],
    )
    return res.rowsAffected > 0
  }

  async getWebhookEventHash(provider: PaymentProviderId, providerEventId: string): Promise<string | null> {
    const { rows } = await this.driver.exec(
      'SELECT payload_hash FROM webhook_events WHERE provider = ? AND provider_event_id = ?',
      [provider, providerEventId],
    )
    return rows[0] ? String(rows[0].payload_hash) : null
  }

  async deleteWebhookEvent(provider: PaymentProviderId, providerEventId: string): Promise<void> {
    await this.driver.exec(
      'DELETE FROM webhook_events WHERE provider = ? AND provider_event_id = ?',
      [provider, providerEventId],
    )
  }

  async findOrderByProviderOrderId(providerOrderId: string): Promise<OrderRecord | null> {
    const res = await this.driver.exec(
      'SELECT * FROM orders WHERE provider_order_id = ? LIMIT 1',
      [providerOrderId],
    )
    return res.rows[0] ? rowToOrder(res.rows[0]) : null
  }

  async findOrderById(orderId: string): Promise<OrderRecord | null> {
    const res = await this.driver.exec('SELECT * FROM orders WHERE id = ? LIMIT 1', [orderId])
    return res.rows[0] ? rowToOrder(res.rows[0]) : null
  }

  async listOrdersBySubject(subject: string): Promise<OrderRecord[]> {
    const res = await this.driver.exec(
      'SELECT * FROM orders WHERE subject = ? ORDER BY created_at DESC',
      [subject],
    )
    return res.rows.map(rowToOrder)
  }

  async getEntitlement(subject: string): Promise<StudentEntitlementState | null> {
    const res = await this.driver.exec('SELECT * FROM entitlements WHERE subject = ? LIMIT 1', [subject])
    return res.rows[0] ? rowToEntitlement(res.rows[0]) : null
  }

  async commitEvaluationQuota(
    original: StudentEntitlementState | null, next: StudentEntitlementState, lease: EvaluationLease,
  ): Promise<boolean> {
    // Compare every relevant field, not just updated_at (millisecond collisions).
    // A deleted account cannot be reinserted by a late update.
    const nowMs = this.kind === 'turso'
      ? "CAST((julianday('now') - 2440587.5) * 86400000 AS INTEGER)"
      : 'EXTRACT(EPOCH FROM clock_timestamp()) * 1000'
    const expires = next.paidUntil ? Math.min(Date.parse(next.paidUntil), lease.expiresAt) : lease.expiresAt
    const fields = (row: StudentEntitlementState) => [
      JSON.stringify(row.evalCycleIds), JSON.stringify(row.chatTurnsByCycle),
      JSON.stringify(row.unlockedCycleIds), JSON.stringify(row.playbookCycleIds), row.deepEvalCount,
    ]
    const result = original === null
      ? await this.driver.exec(
          `INSERT INTO entitlements (subject, tier, status, eval_cycle_ids_json, chat_turns_json,
            unlocked_cycle_ids_json, playbook_cycle_ids_json, deep_eval_count, updated_at)
           SELECT ?, 'otp_free', 'active', ?, ?, ?, ?, ?, ? WHERE ${nowMs} < ?
           ON CONFLICT (subject) DO NOTHING`,
          [next.subject, ...fields(next), next.updatedAt, expires],
        )
      : await this.driver.exec(
          `UPDATE entitlements SET eval_cycle_ids_json = ?, chat_turns_json = ?,
            unlocked_cycle_ids_json = ?, playbook_cycle_ids_json = ?, deep_eval_count = ?, updated_at = ?
           WHERE subject = ? AND tier = ? AND status = ? AND eval_cycle_ids_json = ? AND chat_turns_json = ?
             AND unlocked_cycle_ids_json = ? AND playbook_cycle_ids_json = ? AND deep_eval_count = ?
             AND playbook_slots_limit = ? AND eval_cap = ? AND COALESCE(paid_until, '') = ?
             AND reminder_opt_in = ? AND updated_at = ? AND ${nowMs} < ?`,
          [...fields(next), next.updatedAt, next.subject, original.tier, original.status, ...fields(original),
            original.playbookSlotsLimit, original.evalCap, original.paidUntil ?? '', original.reminderOptIn ? 1 : 0,
            original.updatedAt, expires],
        )
    return result.rowsAffected === 1
  }

  async upsertEntitlement(record: StudentEntitlementState): Promise<StudentEntitlementState> {
    const nowIso = new Date().toISOString()
    const next: StudentEntitlementState = {
      ...record,
      evalCycleIds: dedupeStrings(record.evalCycleIds),
      unlockedCycleIds: dedupeStrings(record.unlockedCycleIds),
      playbookCycleIds: dedupeStrings(record.playbookCycleIds),
      updatedAt: nowIso,
    }
    await this.driver.exec(
      `INSERT INTO entitlements (
        subject, tier, status, eval_cycle_ids_json, chat_turns_json,
        unlocked_cycle_ids_json, playbook_cycle_ids_json, playbook_slots_limit,
        deep_eval_count, eval_cap, paid_until, reminder_opt_in, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT (subject) DO UPDATE SET
        tier = excluded.tier,
        status = excluded.status,
        eval_cycle_ids_json = excluded.eval_cycle_ids_json,
        chat_turns_json = excluded.chat_turns_json,
        unlocked_cycle_ids_json = excluded.unlocked_cycle_ids_json,
        playbook_cycle_ids_json = excluded.playbook_cycle_ids_json,
        playbook_slots_limit = excluded.playbook_slots_limit,
        deep_eval_count = excluded.deep_eval_count,
        eval_cap = excluded.eval_cap,
        paid_until = excluded.paid_until,
        reminder_opt_in = excluded.reminder_opt_in,
        updated_at = excluded.updated_at`,
      [
        next.subject,
        next.tier,
        next.status,
        JSON.stringify(next.evalCycleIds),
        JSON.stringify(next.chatTurnsByCycle),
        JSON.stringify(next.unlockedCycleIds),
        JSON.stringify(next.playbookCycleIds),
        next.playbookSlotsLimit,
        next.deepEvalCount,
        next.evalCap,
        next.paidUntil,
        next.reminderOptIn ? 1 : 0,
        next.updatedAt,
      ],
    )
    return next
  }

  async createOrUpdateOrderFromEvent(
    event: NormalizedPaymentEvent,
    options?: { emailEnc?: string | null },
  ): Promise<OrderMutationResult> {
    const nowIso = new Date().toISOString()

    if (event.eventType === 'checkout.completed') {
      const existing = await this.findOrderByProviderOrderId(event.providerOrderId)
      if (existing) return recoverExistingOrder(this, existing, nowIso)

      const newOrderId = paymentOrderId(event)
      const netAmountCents = Math.max(0, event.grossAmountCents - event.taxAmountCents)
      let creditConflict = false
      let existingT1ExpiresAt: string | null = null

      if (event.appliedCreditOrderId) {
        const claim = await this.driver.exec(
          `UPDATE orders
           SET credit_consumed_by_order_id = ?, updated_at = ?
           WHERE id = ? AND subject = ? AND status = 'paid'
             AND (credit_consumed_by_order_id IS NULL OR credit_consumed_by_order_id = ?)`,
          [newOrderId, nowIso, event.appliedCreditOrderId, event.subject, newOrderId],
        )
        if (claim.rowsAffected === 0) {
          creditConflict = true
        } else {
          const creditOrder = await this.findOrderById(event.appliedCreditOrderId)
          existingT1ExpiresAt = creditOrder?.expiresAt ?? null
        }
      } else if (event.sku === 'tier2_season_pass' || event.sku === 'tier2_upgrade_from_t1') {
        const orders = await this.listOrdersBySubject(event.subject)
        for (const item of orders) {
          if (item.sku === 'tier1_single_eval' && item.status === 'paid') {
            existingT1ExpiresAt = maxIsoDate(existingT1ExpiresAt, item.expiresAt)
          }
        }
      }

      const expiresAt = event.sku === 'tier2_season_pass' || event.sku === 'tier2_upgrade_from_t1'
        ? computeTier2Expiration(existingT1ExpiresAt, event.expiresAt)
        : (event.expiresAt ?? new Date(Date.now() + ENTITLEMENT_DURATION_MS).toISOString())

      const order: OrderRecord = {
        id: newOrderId,
        provider: event.provider,
        providerOrderId: event.providerOrderId,
        subject: event.subject,
        sku: event.sku,
        status: creditConflict ? 'refund_pending' : 'paid',
        currency: event.currency,
        grossAmountCents: event.grossAmountCents,
        taxAmountCents: event.taxAmountCents,
        netAmountCents,
        paymentCountry: event.paymentCountry ?? null,
        buyerEmail: event.buyerEmail || null,
        emailEnc: options?.emailEnc ?? null,
        cycleIds: dedupeStrings(event.cycleIds ?? []),
        appliedCreditOrderId: event.appliedCreditOrderId ?? null,
        creditConsumedByOrderId: null,
        conflictReason: creditConflict ? 'credit_already_consumed' : null,
        expiresAt,
        createdAt: nowIso,
        updatedAt: nowIso,
      }

      await this.driver.exec(
        `INSERT INTO orders (
          id, provider, provider_order_id, subject, sku, status, currency,
          gross_amount_cents, tax_amount_cents, net_amount_cents, payment_country,
          buyer_email, email_enc, cycle_ids_json, applied_credit_order_id,
          credit_consumed_by_order_id, conflict_reason, expires_at, created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          order.id,
          order.provider,
          order.providerOrderId,
          order.subject,
          order.sku,
          order.status,
          order.currency,
          order.grossAmountCents,
          order.taxAmountCents,
          order.netAmountCents,
          order.paymentCountry,
          order.buyerEmail,
          order.emailEnc,
          JSON.stringify(order.cycleIds),
          order.appliedCreditOrderId,
          order.creditConsumedByOrderId,
          order.conflictReason,
          order.expiresAt,
          order.createdAt,
          order.updatedAt,
        ],
      )

      if (creditConflict) {
        return {
          order,
          entitlement: await this.getEntitlement(event.subject),
          creditConflictRefundRequired: true,
        }
      }

      const currentEntitlement = (await this.getEntitlement(event.subject)) ?? createDefaultEntitlement(event.subject, nowIso)
      const nextEntitlement = await this.upsertEntitlement(currentEntitlement.status === 'suspended_clawback'
        ? recomputeEntitlement(event.subject, currentEntitlement, await this.listOrdersBySubject(event.subject), null, nowIso)
        : applyPaidOrderToEntitlement(currentEntitlement, order, nowIso))
      return { order, entitlement: nextEntitlement }
    }

    const existing = await this.findOrderByProviderOrderId(event.providerOrderId)
    if (!existing) {
      return {
        order: {
          id: `ord_missing_${randomUUID()}`,
          provider: event.provider,
          providerOrderId: event.providerOrderId,
          subject: event.subject,
          sku: event.sku,
          status: reversalStatus(event),
          currency: event.currency,
          grossAmountCents: event.grossAmountCents,
          taxAmountCents: event.taxAmountCents,
          netAmountCents: Math.max(0, event.grossAmountCents - event.taxAmountCents),
          paymentCountry: event.paymentCountry ?? null,
          buyerEmail: event.buyerEmail || null,
          emailEnc: null,
          cycleIds: dedupeStrings(event.cycleIds ?? []),
          appliedCreditOrderId: event.appliedCreditOrderId ?? null,
          creditConsumedByOrderId: null,
          conflictReason: null,
          expiresAt: null,
          createdAt: nowIso,
          updatedAt: nowIso,
        },
        entitlement: null,
      }
    }

    const nextStatus: OrderStatus = reversalStatus(event)
    await this.driver.exec(
      'UPDATE orders SET status = ?, updated_at = ? WHERE id = ?',
      [nextStatus, nowIso, existing.id],
    )
    const updatedOrder: OrderRecord = { ...existing, status: nextStatus, updatedAt: nowIso }

    const subjectOrders = await this.listOrdersBySubject(existing.subject)
    const prevEntitlement = await this.getEntitlement(existing.subject)
    const nextEntitlement = await this.upsertEntitlement(
      recomputeEntitlement(existing.subject, prevEntitlement, subjectOrders, updatedOrder, nowIso),
    )

    return { order: updatedOrder, entitlement: nextEntitlement }
  }

  async pseudonymizeSubject(subject: string): Promise<void> {
    const anon = pseudonymizedSubjectId(subject)
    const nowIso = new Date().toISOString()
    await this.driver.batch([
      {
        sql: 'UPDATE orders SET subject = ?, buyer_email = NULL, email_enc = NULL, updated_at = ? WHERE subject = ?',
        params: [anon, nowIso, subject],
      },
      { sql: 'DELETE FROM entitlements WHERE subject = ?', params: [subject] },
      { sql: 'DELETE FROM reminder_subscriptions WHERE subject = ?', params: [subject] },
    ])
  }

  async upsertReminderSubscription(sub: ReminderSubscriptionRecord): Promise<ReminderSubscriptionRecord> {
    const existing = await this.getReminderSubscription(sub.subject)
    const nowIso = new Date().toISOString()
    const next: ReminderSubscriptionRecord = {
      ...sub,
      cycleIds: dedupeStrings(sub.cycleIds),
      createdAt: existing?.createdAt ?? sub.createdAt ?? nowIso,
      updatedAt: nowIso,
    }
    await this.driver.exec(
      `INSERT INTO reminder_subscriptions (subject, email_enc, locale, cycle_ids_json, unsubscribed_at, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?)
       ON CONFLICT (subject) DO UPDATE SET
         email_enc = excluded.email_enc,
         locale = excluded.locale,
         cycle_ids_json = excluded.cycle_ids_json,
         unsubscribed_at = excluded.unsubscribed_at,
         updated_at = excluded.updated_at`,
      [
        next.subject,
        next.emailEnc,
        next.locale,
        JSON.stringify(next.cycleIds),
        next.unsubscribedAt,
        next.createdAt,
        next.updatedAt,
      ],
    )
    const ent = await this.getEntitlement(sub.subject)
    if (ent) {
      await this.upsertEntitlement({ ...ent, reminderOptIn: next.unsubscribedAt === null })
    }
    return next
  }

  async unsubscribeReminderBySubject(subject: string): Promise<ReminderSubscriptionRecord | null> {
    const existing = await this.getReminderSubscription(subject)
    const nowIso = new Date().toISOString()
    const ent = await this.getEntitlement(subject)
    if (ent) {
      await this.upsertEntitlement({ ...ent, reminderOptIn: false })
    }
    if (!existing) return null
    await this.driver.exec(
      'UPDATE reminder_subscriptions SET unsubscribed_at = ?, email_enc = ?, updated_at = ? WHERE subject = ?',
      [nowIso, '', nowIso, subject],
    )
    return { ...existing, emailEnc: '', unsubscribedAt: nowIso, updatedAt: nowIso }
  }

  async getReminderSubscription(subject: string): Promise<ReminderSubscriptionRecord | null> {
    const res = await this.driver.exec('SELECT * FROM reminder_subscriptions WHERE subject = ? LIMIT 1', [subject])
    return res.rows[0] ? rowToReminder(res.rows[0]) : null
  }

  async getTier3SlotAvailability(): Promise<Tier3SlotAvailability> {
    const weekKey = currentIsoWeekKey()
    const weeklyCap = configuredTier3WeeklyCap()
    const res = await this.driver.exec(
      'SELECT status, COUNT(*) AS cnt FROM human_service_slots WHERE week_key = ? GROUP BY status',
      [weekKey],
    )
    let reservedCount = 0
    let waitlistCount = 0
    for (const row of res.rows) {
      const cnt = Number(row.cnt ?? 0)
      waitlistCount += cnt
      if (row.status === 'reserved') reservedCount += cnt
    }
    return {
      weekKey,
      weeklyCap,
      reservedCount,
      slotsRemainingThisWeek: Math.max(0, weeklyCap - reservedCount),
      waitlistCount,
    }
  }

  async addTier3WaitlistEntry(
    input: AddWaitlistInput,
  ): Promise<{ entry: Tier3WaitlistEntry; availability: Tier3SlotAvailability }> {
    const weekKey = currentIsoWeekKey()
    const entry: Tier3WaitlistEntry = {
      id: input.id ?? `t3w_${randomUUID()}`,
      sku: input.sku,
      subject: input.subject,
      emailEnc: input.emailEnc,
      locale: input.locale,
      targetCycleIds: dedupeStrings(input.targetCycleIds),
      consentNoGuarantee: true,
      createdAt: input.createdAt ?? new Date().toISOString(),
    }
    await this.driver.exec(
      `INSERT INTO human_service_slots (
        id, week_key, sku, subject, email_enc, locale, target_cycle_ids_json, status, consent_no_guarantee, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, 'waitlisted', 1, ?)`,
      [
        entry.id,
        weekKey,
        entry.sku,
        entry.subject,
        entry.emailEnc,
        entry.locale,
        JSON.stringify(entry.targetCycleIds),
        entry.createdAt,
      ],
    )
    const availability = await this.getTier3SlotAvailability()
    return { entry, availability }
  }

  async recordCertaintyInquiry(input: RecordCertaintyInquiryInput): Promise<CertaintyInquiryRecord> {
    const record: CertaintyInquiryRecord = {
      id: input.id ?? `cert_${randomUUID()}`,
      tierId: input.tierId,
      emailEnc: input.emailEnc,
      locale: input.locale,
      targetTrackOrPrograms: input.targetTrackOrPrograms.trim(),
      notes: input.notes.trim(),
      consentNoGuarantee: true,
      createdAt: input.createdAt ?? new Date().toISOString(),
    }
    await this.driver.exec(
      `INSERT INTO certainty_inquiries (
        id, tier_id, email_enc, locale, target_track_or_programs, notes, consent_no_guarantee, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, 1, ?)`,
      [
        record.id,
        record.tierId,
        record.emailEnc,
        record.locale,
        record.targetTrackOrPrograms,
        record.notes,
        record.createdAt,
      ],
    )
    return record
  }

  async listCertaintyInquiries(limit = 50): Promise<CertaintyInquiryRecord[]> {
    const safeLimit = Math.max(1, Math.min(200, Math.trunc(limit)))
    const res = await this.driver.exec(
      'SELECT * FROM certainty_inquiries ORDER BY created_at DESC LIMIT ?',
      [safeLimit],
    )
    return res.rows.map(rowToCertaintyInquiry)
  }
}

// ---------- Upstash Redis Durable Adapter ----------

class UpstashDurableLedger implements DurableLedger {
  readonly kind = 'upstash' as const
  private readonly prefix = 'studyinchina:billing:v1'

  constructor(
    private readonly url: string,
    private readonly token: string,
  ) {}

  private async redis<T>(command: string[]): Promise<T> {
    const response = await fetch(this.url.replace(/\/+$/, ''), {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${this.token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(command),
      cache: 'no-store',
      signal: AbortSignal.timeout(5_000),
    })
    if (!response.ok) throw new Error('billing_redis_unavailable')
    const payload = await response.json() as { result: T; error?: string }
    if (payload.error || !Object.hasOwn(payload, 'result')) throw new Error('billing_redis_unavailable')
    return payload.result
  }

  private orderKey = (id: string) => `${this.prefix}:order:${id}`
  private providerOrderKey = (providerOrderId: string) => `${this.prefix}:provider_order:${providerOrderId}`
  private subjectOrdersKey = (subject: string) => `${this.prefix}:subject_orders:${subject}`
  private entitlementKey = (subject: string) => `${this.prefix}:entitlement:${subject}`
  private webhookKey = (provider: PaymentProviderId, eventId: string) =>
    `${this.prefix}:webhook:${provider}:${eventId}`
  private reminderKey = (subject: string) => `${this.prefix}:reminder:${subject}`
  private tier3WeekKey = (weekKey: string) => `${this.prefix}:t3_week:${weekKey}`
  private certaintyInquiriesKey = () => `${this.prefix}:certainty_inquiries`

  async recordWebhookEventIfNew(
    provider: PaymentProviderId,
    providerEventId: string,
    payloadHash: string,
  ): Promise<boolean> {
    const res = await this.redis<string | null>([
      'SET',
      this.webhookKey(provider, providerEventId),
      payloadHash,
      'NX',
      'EX',
      String(90 * 24 * 60 * 60),
    ])
    return res === 'OK'
  }

  async getWebhookEventHash(provider: PaymentProviderId, providerEventId: string): Promise<string | null> {
    return this.redis<string | null>(['GET', this.webhookKey(provider, providerEventId)])
  }

  async deleteWebhookEvent(provider: PaymentProviderId, providerEventId: string): Promise<void> {
    await this.redis(['DEL', this.webhookKey(provider, providerEventId)])
  }

  async findOrderByProviderOrderId(providerOrderId: string): Promise<OrderRecord | null> {
    const orderId = await this.redis<string | null>(['GET', this.providerOrderKey(providerOrderId)])
    if (!orderId) return null
    return this.findOrderById(orderId)
  }

  async findOrderById(orderId: string): Promise<OrderRecord | null> {
    const raw = await this.redis<string | null>(['GET', this.orderKey(orderId)])
    return raw ? (JSON.parse(raw) as OrderRecord) : null
  }

  async listOrdersBySubject(subject: string): Promise<OrderRecord[]> {
    const ids = await this.redis<string[]>(['SMEMBERS', this.subjectOrdersKey(subject)])
    if (!ids.length) return []
    const orders = await Promise.all(ids.map(id => this.findOrderById(id)))
    return orders
      .filter((order): order is OrderRecord => Boolean(order))
      .sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt))
  }

  async getEntitlement(subject: string): Promise<StudentEntitlementState | null> {
    const raw = await this.redis<string | null>(['GET', this.entitlementKey(subject)])
    return raw ? (JSON.parse(raw) as StudentEntitlementState) : null
  }

  async commitEvaluationQuota(
    original: StudentEntitlementState | null, next: StudentEntitlementState, lease: EvaluationLease,
  ): Promise<boolean> {
    const result = await this.redis<number>(['EVAL', `
      if redis.call('GET', KEYS[2]) ~= ARGV[1] then return 0 end
      if (redis.call('GET', KEYS[1]) or '') ~= ARGV[2] then return 0 end
      redis.call('SET', KEYS[1], ARGV[3])
      return 1`, '2', this.entitlementKey(next.subject), lease.keys[0], lease.token,
      original ? JSON.stringify(original) : '', JSON.stringify(next)])
    return result === 1
  }

  async upsertEntitlement(record: StudentEntitlementState): Promise<StudentEntitlementState> {
    const next: StudentEntitlementState = {
      ...record,
      evalCycleIds: dedupeStrings(record.evalCycleIds),
      unlockedCycleIds: dedupeStrings(record.unlockedCycleIds),
      playbookCycleIds: dedupeStrings(record.playbookCycleIds),
      updatedAt: new Date().toISOString(),
    }
    await this.redis<string>(['SET', this.entitlementKey(record.subject), JSON.stringify(next)])
    return next
  }

  async createOrUpdateOrderFromEvent(
    event: NormalizedPaymentEvent,
    options?: { emailEnc?: string | null },
  ): Promise<OrderMutationResult> {
    const nowIso = new Date().toISOString()

    if (event.eventType === 'checkout.completed') {
      const existing = await this.findOrderByProviderOrderId(event.providerOrderId)
      if (existing) return recoverExistingOrder(this, existing, nowIso)

      const newOrderId = paymentOrderId(event)
      const netAmountCents = Math.max(0, event.grossAmountCents - event.taxAmountCents)
      let creditConflict = false
      let existingT1ExpiresAt: string | null = null

      if (event.appliedCreditOrderId) {
        const claimed = await this.redis<string>([
          'EVAL',
          `
            local raw = redis.call('GET', KEYS[1])
            if not raw then return 'CONFLICT' end
            local ord = cjson.decode(raw)
            if ord.subject ~= ARGV[1] or ord.status ~= 'paid' or (ord.creditConsumedByOrderId ~= nil and ord.creditConsumedByOrderId ~= cjson.null and ord.creditConsumedByOrderId ~= ARGV[2]) then
              return 'CONFLICT'
            end
            ord.creditConsumedByOrderId = ARGV[2]
            ord.updatedAt = ARGV[3]
            redis.call('SET', KEYS[1], cjson.encode(ord))
            return ord.expiresAt or ''
          `,
          '1',
          this.orderKey(event.appliedCreditOrderId),
          event.subject,
          newOrderId,
          nowIso,
        ])
        if (claimed === 'CONFLICT') {
          creditConflict = true
        } else {
          existingT1ExpiresAt = claimed || null
        }
      } else if (event.sku === 'tier2_season_pass' || event.sku === 'tier2_upgrade_from_t1') {
        const orders = await this.listOrdersBySubject(event.subject)
        for (const item of orders) {
          if (item.sku === 'tier1_single_eval' && item.status === 'paid') {
            existingT1ExpiresAt = maxIsoDate(existingT1ExpiresAt, item.expiresAt)
          }
        }
      }

      const expiresAt = event.sku === 'tier2_season_pass' || event.sku === 'tier2_upgrade_from_t1'
        ? computeTier2Expiration(existingT1ExpiresAt, event.expiresAt)
        : (event.expiresAt ?? new Date(Date.now() + ENTITLEMENT_DURATION_MS).toISOString())

      const order: OrderRecord = {
        id: newOrderId,
        provider: event.provider,
        providerOrderId: event.providerOrderId,
        subject: event.subject,
        sku: event.sku,
        status: creditConflict ? 'refund_pending' : 'paid',
        currency: event.currency,
        grossAmountCents: event.grossAmountCents,
        taxAmountCents: event.taxAmountCents,
        netAmountCents,
        paymentCountry: event.paymentCountry ?? null,
        buyerEmail: event.buyerEmail || null,
        emailEnc: options?.emailEnc ?? null,
        cycleIds: dedupeStrings(event.cycleIds ?? []),
        appliedCreditOrderId: event.appliedCreditOrderId ?? null,
        creditConsumedByOrderId: null,
        conflictReason: creditConflict ? 'credit_already_consumed' : null,
        expiresAt,
        createdAt: nowIso,
        updatedAt: nowIso,
      }

      // Publish the lookup key last. A crash before this point retries safely
      // without overwriting a previously persisted order or extending expiry.
      const inserted = await this.redis<string | null>(['SET', this.orderKey(order.id), JSON.stringify(order), 'NX'])
      await this.redis(['SADD', this.subjectOrdersKey(order.subject), order.id])
      await this.redis(['SET', this.providerOrderKey(order.providerOrderId), order.id])
      if (!inserted) {
        const saved = await this.findOrderById(order.id)
        if (!saved) throw new Error('billing_order_missing')
        return recoverExistingOrder(this, saved, nowIso)
      }

      if (creditConflict) {
        return {
          order,
          entitlement: await this.getEntitlement(event.subject),
          creditConflictRefundRequired: true,
        }
      }

      const currentEntitlement = (await this.getEntitlement(event.subject)) ?? createDefaultEntitlement(event.subject, nowIso)
      const nextEntitlement = await this.upsertEntitlement(currentEntitlement.status === 'suspended_clawback'
        ? recomputeEntitlement(event.subject, currentEntitlement, await this.listOrdersBySubject(event.subject), null, nowIso)
        : applyPaidOrderToEntitlement(currentEntitlement, order, nowIso))
      return { order, entitlement: nextEntitlement }
    }

    const existing = await this.findOrderByProviderOrderId(event.providerOrderId)
    if (!existing) {
      return {
        order: {
          id: `ord_missing_${randomUUID()}`,
          provider: event.provider,
          providerOrderId: event.providerOrderId,
          subject: event.subject,
          sku: event.sku,
          status: reversalStatus(event),
          currency: event.currency,
          grossAmountCents: event.grossAmountCents,
          taxAmountCents: event.taxAmountCents,
          netAmountCents: Math.max(0, event.grossAmountCents - event.taxAmountCents),
          paymentCountry: event.paymentCountry ?? null,
          buyerEmail: event.buyerEmail || null,
          emailEnc: null,
          cycleIds: dedupeStrings(event.cycleIds ?? []),
          appliedCreditOrderId: event.appliedCreditOrderId ?? null,
          creditConsumedByOrderId: null,
          conflictReason: null,
          expiresAt: null,
          createdAt: nowIso,
          updatedAt: nowIso,
        },
        entitlement: null,
      }
    }

    const updatedOrder: OrderRecord = {
      ...existing,
      status: reversalStatus(event),
      updatedAt: nowIso,
    }
    await this.redis(['SET', this.orderKey(updatedOrder.id), JSON.stringify(updatedOrder)])

    const subjectOrders = await this.listOrdersBySubject(updatedOrder.subject)
    const prevEntitlement = await this.getEntitlement(updatedOrder.subject)
    const nextEntitlement = await this.upsertEntitlement(
      recomputeEntitlement(updatedOrder.subject, prevEntitlement, subjectOrders, updatedOrder, nowIso),
    )

    return { order: updatedOrder, entitlement: nextEntitlement }
  }

  async pseudonymizeSubject(subject: string): Promise<void> {
    const anon = pseudonymizedSubjectId(subject)
    const nowIso = new Date().toISOString()
    const orders = await this.listOrdersBySubject(subject)
    await Promise.all(
      orders.map(async order => {
        const updated: OrderRecord = {
          ...order,
          subject: anon,
          buyerEmail: null,
          emailEnc: null,
          updatedAt: nowIso,
        }
        await this.redis(['SET', this.orderKey(order.id), JSON.stringify(updated)])
        await this.redis(['SADD', this.subjectOrdersKey(anon), order.id])
      }),
    )
    await Promise.all([
      this.redis(['DEL', this.subjectOrdersKey(subject)]),
      this.redis(['DEL', this.entitlementKey(subject)]),
      this.redis(['DEL', this.reminderKey(subject)]),
    ])
  }

  async upsertReminderSubscription(sub: ReminderSubscriptionRecord): Promise<ReminderSubscriptionRecord> {
    const existing = await this.getReminderSubscription(sub.subject)
    const nowIso = new Date().toISOString()
    const next: ReminderSubscriptionRecord = {
      ...sub,
      cycleIds: dedupeStrings(sub.cycleIds),
      createdAt: existing?.createdAt ?? sub.createdAt ?? nowIso,
      updatedAt: nowIso,
    }
    await this.redis(['SET', this.reminderKey(sub.subject), JSON.stringify(next)])
    const ent = await this.getEntitlement(sub.subject)
    if (ent) {
      await this.upsertEntitlement({ ...ent, reminderOptIn: next.unsubscribedAt === null })
    }
    return next
  }

  async unsubscribeReminderBySubject(subject: string): Promise<ReminderSubscriptionRecord | null> {
    const existing = await this.getReminderSubscription(subject)
    const nowIso = new Date().toISOString()
    const ent = await this.getEntitlement(subject)
    if (ent) {
      await this.upsertEntitlement({ ...ent, reminderOptIn: false })
    }
    if (!existing) return null
    const updated: ReminderSubscriptionRecord = {
      ...existing,
      emailEnc: '',
      unsubscribedAt: nowIso,
      updatedAt: nowIso,
    }
    await this.redis(['SET', this.reminderKey(subject), JSON.stringify(updated)])
    return updated
  }

  async getReminderSubscription(subject: string): Promise<ReminderSubscriptionRecord | null> {
    const raw = await this.redis<string | null>(['GET', this.reminderKey(subject)])
    return raw ? (JSON.parse(raw) as ReminderSubscriptionRecord) : null
  }

  async getTier3SlotAvailability(): Promise<Tier3SlotAvailability> {
    const weekKey = currentIsoWeekKey()
    const weeklyCap = configuredTier3WeeklyCap()
    const rawEntries = await this.redis<string[]>(['LRANGE', this.tier3WeekKey(weekKey), '0', '-1'])
    let reservedCount = 0
    for (const raw of rawEntries) {
      const parsed = JSON.parse(raw) as { status?: string }
      if (parsed.status === 'reserved') reservedCount += 1
    }
    return {
      weekKey,
      weeklyCap,
      reservedCount,
      slotsRemainingThisWeek: Math.max(0, weeklyCap - reservedCount),
      waitlistCount: rawEntries.length,
    }
  }

  async addTier3WaitlistEntry(
    input: AddWaitlistInput,
  ): Promise<{ entry: Tier3WaitlistEntry; availability: Tier3SlotAvailability }> {
    const weekKey = currentIsoWeekKey()
    const entry: Tier3WaitlistEntry = {
      id: input.id ?? `t3w_${randomUUID()}`,
      sku: input.sku,
      subject: input.subject,
      emailEnc: input.emailEnc,
      locale: input.locale,
      targetCycleIds: dedupeStrings(input.targetCycleIds),
      consentNoGuarantee: true,
      createdAt: input.createdAt ?? new Date().toISOString(),
    }
    await this.redis([
      'RPUSH',
      this.tier3WeekKey(weekKey),
      JSON.stringify({ ...entry, status: 'waitlisted', weekKey }),
    ])
    const availability = await this.getTier3SlotAvailability()
    return { entry, availability }
  }

  async recordCertaintyInquiry(input: RecordCertaintyInquiryInput): Promise<CertaintyInquiryRecord> {
    const record: CertaintyInquiryRecord = {
      id: input.id ?? `cert_${randomUUID()}`,
      tierId: input.tierId,
      emailEnc: input.emailEnc,
      locale: input.locale,
      targetTrackOrPrograms: input.targetTrackOrPrograms.trim(),
      notes: input.notes.trim(),
      consentNoGuarantee: true,
      createdAt: input.createdAt ?? new Date().toISOString(),
    }
    const key = this.certaintyInquiriesKey()
    await this.redis(['LPUSH', key, JSON.stringify(record)])
    await this.redis(['LTRIM', key, '0', '499'])
    return record
  }

  async listCertaintyInquiries(limit = 50): Promise<CertaintyInquiryRecord[]> {
    const safeLimit = Math.max(1, Math.min(200, Math.trunc(limit)))
    const rawEntries = await this.redis<string[]>(['LRANGE', this.certaintyInquiriesKey(), '0', String(safeLimit - 1)])
    return rawEntries.map(raw => JSON.parse(raw) as CertaintyInquiryRecord)
  }
}

let cachedMemoryLedger: MemoryDurableLedger | null = null

export function createMemoryDurableLedger(): MemoryDurableLedger {
  return new MemoryDurableLedger()
}

export function getDurableLedger(env: NodeJS.ProcessEnv = process.env): DurableLedger {
  const tursoUrl = env.TURSO_DATABASE_URL?.trim()
  const tursoToken = env.TURSO_AUTH_TOKEN?.trim()
  if (tursoUrl && tursoToken) {
    return new SqlDurableLedger(new TursoSqlDriver(tursoUrl, tursoToken))
  }

  const neonHttpUrl = env.NEON_HTTP_URL?.trim()
  if (neonHttpUrl) {
    return new SqlDurableLedger(
      new PostgresHttpSqlDriver(
        neonHttpUrl,
        env.DATABASE_AUTH_TOKEN?.trim(),
        env.DATABASE_URL?.trim(),
      ),
    )
  }

  const redisUrl = env.UPSTASH_REDIS_REST_URL?.trim()
  const redisToken = env.UPSTASH_REDIS_REST_TOKEN?.trim()
  if (redisUrl && redisToken) {
    return new UpstashDurableLedger(redisUrl, redisToken)
  }

  if (!cachedMemoryLedger) {
    cachedMemoryLedger = new MemoryDurableLedger()
  }
  return cachedMemoryLedger
}
