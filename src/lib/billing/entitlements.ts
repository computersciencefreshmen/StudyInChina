import { randomUUID } from 'node:crypto'
import {
  OTP_FREE_CHAT_LIMIT_PER_CYCLE,
  OTP_FREE_EVAL_LIMIT,
  TIER1_LIST_PRICE_CENTS,
  TIER2_EVAL_CAP,
  TIER2_LIST_PRICE_CENTS,
  TIER2_PLAYBOOK_SLOTS_LIMIT,
  type BillingCurrency,
  type EntitlementTier,
  type StudentEntitlementState,
  type UpgradeQuote,
} from './types'
import { createDefaultEntitlement, getDurableLedger, type DurableLedger } from './ledger'

const ENTITLEMENT_CACHE_PREFIX = 'studyinchina:student:v2:entitlement:'
const ENTITLEMENT_LOCK_PREFIX = 'studyinchina:student:v2:lock:'
const ENTITLEMENT_CACHE_TTL_SECONDS = 3600

const subjectLocks = new Map<string, Promise<void>>()

export function entitlementCacheKey(subject: string): string {
  return `${ENTITLEMENT_CACHE_PREFIX}${subject}`
}

function redisConfig(env: NodeJS.ProcessEnv = process.env): { url: string; token: string } | null {
  const url = env.UPSTASH_REDIS_REST_URL?.trim().replace(/\/+$/, '')
  const token = env.UPSTASH_REDIS_REST_TOKEN?.trim()
  return url && token ? { url, token } : null
}

async function redisCommand<T>(command: string[], env: NodeJS.ProcessEnv = process.env): Promise<T | null> {
  const cfg = redisConfig(env)
  if (!cfg) return null
  try {
    const response = await fetch(cfg.url, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${cfg.token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(command),
      cache: 'no-store',
      signal: AbortSignal.timeout(4_000),
    })
    if (!response.ok) return null
    const payload = await response.json() as { result?: T; error?: string }
    if (payload.error || !Object.hasOwn(payload, 'result')) return null
    return (payload.result ?? null) as T | null
  } catch {
    return null
  }
}

async function withRedisSubjectLock<T>(subject: string, fn: () => Promise<T>): Promise<T> {
  if (!redisConfig()) return fn()

  const lockKey = `${ENTITLEMENT_LOCK_PREFIX}${subject}`
  const lockToken = randomUUID()
  let acquired = false

  for (let attempt = 0; attempt < 30; attempt += 1) {
    const res = await redisCommand<string>(['SET', lockKey, lockToken, 'NX', 'EX', '5'])
    if (res === 'OK') {
      acquired = true
      break
    }
    const existing = await redisCommand<string>(['GET', lockKey])
    if (existing === null) {
      // Mocked or unavailable Redis store that does not persist NX locks; fall back to in-process mutex
      break
    }
    await new Promise(resolve => setTimeout(resolve, 15))
  }

  try {
    return await fn()
  } finally {
    if (acquired) {
      await redisCommand([
        'EVAL',
        "if redis.call('GET', KEYS[1]) == ARGV[1] then return redis.call('DEL', KEYS[1]) end return 0",
        '1',
        lockKey,
        lockToken,
      ])
    }
  }
}

export async function withSubjectLock<T>(subject: string, fn: () => Promise<T>): Promise<T> {
  const prev = subjectLocks.get(subject) ?? Promise.resolve()
  let release!: () => void
  const current = new Promise<void>(resolve => {
    release = resolve
  })
  const chained = prev.then(() => current, () => current)
  subjectLocks.set(subject, chained)

  await prev
  try {
    return await withRedisSubjectLock(subject, fn)
  } finally {
    release()
    if (subjectLocks.get(subject) === chained) {
      subjectLocks.delete(subject)
    }
  }
}

function normalizeActiveExpiration(entitlement: StudentEntitlementState): StudentEntitlementState {
  if (
    entitlement.status === 'active'
    && (entitlement.tier === 'tier1_single' || entitlement.tier === 'tier2_season')
    && entitlement.paidUntil
    && Date.parse(entitlement.paidUntil) <= Date.now()
  ) {
    return {
      ...entitlement,
      tier: 'otp_free',
      unlockedCycleIds: [],
      playbookCycleIds: [],
      playbookSlotsLimit: 0,
      evalCap: OTP_FREE_EVAL_LIMIT,
      paidUntil: null,
    }
  }
  return entitlement
}

export async function invalidateEntitlementCache(subject: string): Promise<void> {
  if (!subject) return
  await redisCommand(['DEL', entitlementCacheKey(subject)])
}

export async function cacheEntitlementState(record: StudentEntitlementState): Promise<void> {
  await redisCommand([
    'SET',
    entitlementCacheKey(record.subject),
    JSON.stringify(record),
    'EX',
    String(ENTITLEMENT_CACHE_TTL_SECONDS),
  ])
}

export async function saveEntitlementAndRefreshCache(
  ledger: DurableLedger,
  record: StudentEntitlementState,
): Promise<StudentEntitlementState> {
  const saved = await ledger.upsertEntitlement(record)
  await cacheEntitlementState(saved)
  return saved
}

export async function getEntitlements(
  subject: string,
  ledger: DurableLedger = getDurableLedger(),
): Promise<StudentEntitlementState> {
  const cachedRaw = await redisCommand<string>(['GET', entitlementCacheKey(subject)])
  if (cachedRaw) {
    try {
      const parsed = JSON.parse(cachedRaw) as StudentEntitlementState
      if (parsed && parsed.subject === subject) {
        return normalizeActiveExpiration(parsed)
      }
    } catch {
      // Ignore malformed cache entry and fall through to durable ledger
    }
  }

  const fromLedger = (await ledger.getEntitlement(subject)) ?? createDefaultEntitlement(subject)
  const normalized = normalizeActiveExpiration(fromLedger)
  await cacheEntitlementState(normalized)
  return normalized
}

export function normalizeCurrencyCents(
  amountCents: number,
  fromCurrency: BillingCurrency,
  toCurrency: BillingCurrency,
): number {
  const safeAmount = Math.max(0, Math.round(amountCents))
  if (fromCurrency === toCurrency) return safeAmount
  const fromBase = TIER1_LIST_PRICE_CENTS[fromCurrency]
  const toBase = TIER1_LIST_PRICE_CENTS[toCurrency]
  return Math.round((safeAmount * toBase) / fromBase)
}

export async function computeUpgradeQuote(
  ledger: DurableLedger,
  subject: string,
  effectiveTier2PriceCents?: number,
  targetCurrency: BillingCurrency = 'USD',
): Promise<UpgradeQuote> {
  const tier2Price = Math.max(0, Math.round(effectiveTier2PriceCents ?? TIER2_LIST_PRICE_CENTS[targetCurrency]))
  const orders = await ledger.listOrdersBySubject(subject)
  const nowMs = Date.now()

  const activeT1 = orders.find(order =>
    order.sku === 'tier1_single_eval'
    && order.status === 'paid'
    && !order.conflictReason
    && order.creditConsumedByOrderId === null
    && (!order.expiresAt || Date.parse(order.expiresAt) > nowMs),
  )

  if (!activeT1) {
    return {
      eligible: false,
      appliedCreditOrderId: null,
      sourceCurrency: null,
      targetCurrency,
      sourceNetPaidCents: 0,
      unusedCreditCents: 0,
      effectiveTier2PriceCents: tier2Price,
      deltaCents: tier2Price,
      existingTier1ExpiresAt: null,
    }
  }

  const sourceNetPaidCents = Math.max(0, activeT1.grossAmountCents - activeT1.taxAmountCents)
  const normalizedNetCents = normalizeCurrencyCents(sourceNetPaidCents, activeT1.currency, targetCurrency)
  const tier1ListInTarget = TIER1_LIST_PRICE_CENTS[targetCurrency]
  const unusedCreditCents = Math.min(tier1ListInTarget, normalizedNetCents)
  const deltaCents = Math.max(0, tier2Price - unusedCreditCents)

  return {
    eligible: true,
    appliedCreditOrderId: activeT1.id,
    sourceCurrency: activeT1.currency,
    targetCurrency,
    sourceNetPaidCents,
    unusedCreditCents,
    effectiveTier2PriceCents: tier2Price,
    deltaCents,
    existingTier1ExpiresAt: activeT1.expiresAt,
  }
}

export async function mergeAnonUnlockedCycleIntoSubject(
  subject: string,
  anonCycleId: string,
  ledger: DurableLedger = getDurableLedger(),
): Promise<StudentEntitlementState> {
  const cleanCycleId = anonCycleId.trim()
  return withSubjectLock(subject, async () => {
    const current = normalizeActiveExpiration(
      (await ledger.getEntitlement(subject)) ?? createDefaultEntitlement(subject),
    )
    if (!cleanCycleId) {
      return current
    }

    if (current.evalCycleIds.includes(cleanCycleId)) {
      return current
    }

    if (current.evalCycleIds.length >= OTP_FREE_EVAL_LIMIT) {
      return current
    }

    const next: StudentEntitlementState = {
      ...current,
      evalCycleIds: [...current.evalCycleIds, cleanCycleId],
      updatedAt: new Date().toISOString(),
    }

    return normalizeActiveExpiration(await saveEntitlementAndRefreshCache(ledger, next))
  })
}

export interface ConsumeEntitlementQuotaInput {
  subject: string
  cycleId: string
  action: 'evaluate' | 'chat'
  ledger?: DurableLedger
}

export type ConsumeEntitlementQuotaResult =
  | {
      allowed: true
      tier: EntitlementTier
      subject: string
      entitlement: StudentEntitlementState
      remainingFree?: number
    }
  | {
      allowed: false
      status: 402
      body: Record<string, unknown>
    }

function canUseOtpFreeSlot(
  entitlement: StudentEntitlementState,
  cycleId: string,
  action: 'evaluate' | 'chat',
): boolean {
  const alreadyEvaluated = entitlement.evalCycleIds.includes(cycleId)
  const hasFreeCycleSlot = alreadyEvaluated || entitlement.evalCycleIds.length < OTP_FREE_EVAL_LIMIT
  if (!hasFreeCycleSlot) return false
  if (action === 'evaluate') return true
  const chatCount = entitlement.chatTurnsByCycle[cycleId] ?? 0
  return chatCount < OTP_FREE_CHAT_LIMIT_PER_CYCLE
}

function cloneEntitlementForMutation(current: StudentEntitlementState): StudentEntitlementState {
  return {
    ...current,
    evalCycleIds: [...current.evalCycleIds],
    chatTurnsByCycle: { ...current.chatTurnsByCycle },
    unlockedCycleIds: [...current.unlockedCycleIds],
    playbookCycleIds: [...current.playbookCycleIds],
    updatedAt: new Date().toISOString(),
  }
}

export async function tryConsumeProgramFitEntitlementQuota({
  subject,
  cycleId,
  action,
  ledger = getDurableLedger(),
}: ConsumeEntitlementQuotaInput): Promise<ConsumeEntitlementQuotaResult> {
  const cleanCycleId = cycleId.trim()

  return withSubjectLock(subject, async () => {
    const raw = (await ledger.getEntitlement(subject)) ?? createDefaultEntitlement(subject)
    const entitlement = normalizeActiveExpiration(raw)

    if (entitlement.status === 'suspended_clawback') {
      return {
        allowed: false,
        status: 402,
        body: { error: 'clawback_suspended', code: 'clawback_suspended' },
      }
    }

    const paidActive = Boolean(entitlement.paidUntil && Date.parse(entitlement.paidUntil) > Date.now())

    if (entitlement.tier === 'tier2_season' && paidActive) {
      const slotsLimit = entitlement.playbookSlotsLimit > 0
        ? entitlement.playbookSlotsLimit
        : TIER2_PLAYBOOK_SLOTS_LIMIT
      const evalCap = entitlement.evalCap > 0 ? entitlement.evalCap : TIER2_EVAL_CAP

      if (
        !entitlement.playbookCycleIds.includes(cleanCycleId)
        && entitlement.playbookCycleIds.length >= slotsLimit
      ) {
        return {
          allowed: false,
          status: 402,
          body: {
            error: 'playbook_slots_full',
            code: 'playbook_slots_full',
            slotsUsed: entitlement.playbookCycleIds.length,
            slotsLimit,
          },
        }
      }

      if (action === 'evaluate' && entitlement.deepEvalCount >= evalCap) {
        return {
          allowed: false,
          status: 402,
          body: {
            error: 'season_eval_cap_reached',
            code: 'season_eval_cap_reached',
          },
        }
      }

      const next = cloneEntitlementForMutation(entitlement)
      if (!next.playbookCycleIds.includes(cleanCycleId) && next.playbookCycleIds.length < slotsLimit) {
        next.playbookCycleIds.push(cleanCycleId)
      }
      if (!next.unlockedCycleIds.includes(cleanCycleId)) {
        next.unlockedCycleIds.push(cleanCycleId)
      }
      if (action === 'evaluate') {
        next.deepEvalCount += 1
      } else {
        next.chatTurnsByCycle[cleanCycleId] = (next.chatTurnsByCycle[cleanCycleId] ?? 0) + 1
      }

      const saved = await saveEntitlementAndRefreshCache(ledger, next)
      return { allowed: true, tier: 'tier2_season', subject, entitlement: saved }
    }

    if (entitlement.tier === 'tier1_single' && paidActive) {
      if (entitlement.unlockedCycleIds.includes(cleanCycleId)) {
        const next = cloneEntitlementForMutation(entitlement)
        if (action === 'chat') {
          next.chatTurnsByCycle[cleanCycleId] = (next.chatTurnsByCycle[cleanCycleId] ?? 0) + 1
        }
        const saved = await saveEntitlementAndRefreshCache(ledger, next)
        return { allowed: true, tier: 'tier1_single', subject, entitlement: saved }
      }

      if (canUseOtpFreeSlot(entitlement, cleanCycleId, action)) {
        const next = cloneEntitlementForMutation(entitlement)
        if (!next.evalCycleIds.includes(cleanCycleId) && next.evalCycleIds.length < OTP_FREE_EVAL_LIMIT) {
          next.evalCycleIds.push(cleanCycleId)
        }
        if (action === 'chat') {
          next.chatTurnsByCycle[cleanCycleId] = (next.chatTurnsByCycle[cleanCycleId] ?? 0) + 1
        }
        const saved = await saveEntitlementAndRefreshCache(ledger, next)
        return {
          allowed: true,
          tier: 'tier1_single',
          subject,
          entitlement: saved,
          remainingFree: Math.max(0, OTP_FREE_EVAL_LIMIT - saved.evalCycleIds.length),
        }
      }

      const quote = await computeUpgradeQuote(ledger, subject)
      return {
        allowed: false,
        status: 402,
        body: {
          error: 'upgrade_required',
          code: 'upgrade_required',
          tier: 'tier1_single',
          upgradeEligible: true,
          unusedCreditCents: quote.unusedCreditCents,
        },
      }
    }

    if (canUseOtpFreeSlot(entitlement, cleanCycleId, action)) {
      const next = cloneEntitlementForMutation(entitlement)
      if (!next.evalCycleIds.includes(cleanCycleId) && next.evalCycleIds.length < OTP_FREE_EVAL_LIMIT) {
        next.evalCycleIds.push(cleanCycleId)
      }
      if (action === 'chat') {
        next.chatTurnsByCycle[cleanCycleId] = (next.chatTurnsByCycle[cleanCycleId] ?? 0) + 1
      }
      const saved = await saveEntitlementAndRefreshCache(ledger, next)
      return {
        allowed: true,
        tier: 'otp_free',
        subject,
        entitlement: saved,
        remainingFree: Math.max(0, OTP_FREE_EVAL_LIMIT - saved.evalCycleIds.length),
      }
    }

    return {
      allowed: false,
      status: 402,
      body: {
        error: 'upgrade_required',
        code: 'upgrade_required',
        tier: 'otp_free',
        remainingFree: 0,
      },
    }
  })
}

export async function recordCycleConsumption(
  subject: string,
  cycleId: string,
  action: 'evaluate' | 'chat',
  options?: {
    ledger?: DurableLedger
    mode?: 'otp_free' | 'tier1_single' | 'tier2_season'
  },
): Promise<StudentEntitlementState> {
  const ledger = options?.ledger ?? getDurableLedger()
  return withSubjectLock(subject, async () => {
    const current = normalizeActiveExpiration(
      (await ledger.getEntitlement(subject)) ?? createDefaultEntitlement(subject),
    )
    const mode = options?.mode ?? (current.tier === 'anon' ? 'otp_free' : current.tier)
    const next = cloneEntitlementForMutation(current)

    if (mode === 'tier2_season') {
      if (!next.playbookCycleIds.includes(cycleId) && next.playbookCycleIds.length < next.playbookSlotsLimit) {
        next.playbookCycleIds.push(cycleId)
      }
      if (!next.unlockedCycleIds.includes(cycleId)) {
        next.unlockedCycleIds.push(cycleId)
      }
      if (action === 'evaluate') {
        next.deepEvalCount += 1
      } else {
        next.chatTurnsByCycle[cycleId] = (next.chatTurnsByCycle[cycleId] ?? 0) + 1
      }
    } else if (mode === 'tier1_single') {
      if (action === 'chat') {
        next.chatTurnsByCycle[cycleId] = (next.chatTurnsByCycle[cycleId] ?? 0) + 1
      }
    } else {
      if (!next.evalCycleIds.includes(cycleId) && next.evalCycleIds.length < OTP_FREE_EVAL_LIMIT) {
        next.evalCycleIds.push(cycleId)
      }
      if (action === 'chat') {
        next.chatTurnsByCycle[cycleId] = (next.chatTurnsByCycle[cycleId] ?? 0) + 1
      }
    }

    return saveEntitlementAndRefreshCache(ledger, next)
  })
}
