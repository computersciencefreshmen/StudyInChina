import 'server-only'
import { tryConsumeProgramFitEntitlementQuota } from './billing/entitlements'
import { getDurableLedger } from './billing/ledger'
import { type EntitlementTier } from './billing/types'
import { getTodayDate } from './data/freshness'
import { getClientIp, hashClientIp } from './feedback/security'
import {
  type AnonQuotaState,
  getAnonQuotaState,
  incrementAnonIpDailyUnlocks,
  loadStudentSession,
  readAnonCookieValue,
  saveAnonQuotaState,
} from './student-account'
import {
  anonCookieName,
  createSignedAnonId,
  resolveWorkspaceSigningSecret,
  verifySignedAnonCookie,
} from './student-crypto'

const ANON_MAX_EVALS_PER_CYCLE = 1
const ANON_MAX_CHATS_PER_CYCLE = 4
const ANON_DAILY_IP_UNLOCK_CAP = 10
const ANON_COOKIE_MAX_AGE_SECONDS = 30 * 24 * 60 * 60
const ANON_ID_TTL_SECONDS = 30 * 24 * 60 * 60
const ANON_IP_TTL_SECONDS = 48 * 60 * 60

const ANON_LOCKS_SYMBOL = Symbol.for('studyinchina.cvProgramFitQuota.anonLocks')

function getAnonLockMap(): Map<string, Promise<void>> {
  const store = globalThis as typeof globalThis & { [ANON_LOCKS_SYMBOL]?: Map<string, Promise<void>> }
  if (!store[ANON_LOCKS_SYMBOL]) {
    store[ANON_LOCKS_SYMBOL] = new Map()
  }
  return store[ANON_LOCKS_SYMBOL]
}

async function withSingleAnonLock<T>(key: string, fn: () => Promise<T>): Promise<T> {
  const locks = getAnonLockMap()
  const prev = locks.get(key) ?? Promise.resolve()
  let release!: () => void
  const current = new Promise<void>(resolve => {
    release = resolve
  })
  const tail = prev.then(() => current, () => current)
  locks.set(key, tail)
  try {
    await prev
    return await fn()
  } finally {
    release()
    if (locks.get(key) === tail) {
      locks.delete(key)
    }
  }
}

async function withAnonLocks<T>(keys: readonly string[], fn: () => Promise<T>): Promise<T> {
  const sorted = [...new Set(keys)].sort()
  const run = (index: number): Promise<T> => {
    if (index >= sorted.length) return fn()
    return withSingleAnonLock(sorted[index], () => run(index + 1))
  }
  return run(0)
}

function upstashRedisConfig(): { url: string; token: string } | null {
  const url = process.env.UPSTASH_REDIS_REST_URL?.trim().replace(/\/+$/, '')
  const token = process.env.UPSTASH_REDIS_REST_TOKEN?.trim()
  return url && token ? { url, token } : null
}

async function evalUpstashAnonQuota(
  cfg: { url: string; token: string },
  keys: [string, string, string],
  args: string[],
): Promise<string[]> {
  const script = `
    local idKey = KEYS[1]
    local ipKey = KEYS[2]
    local dailyKey = KEYS[3]
    local hasCookie = ARGV[1] == '1'
    local cycleId = ARGV[2]
    local action = ARGV[3]
    local maxEval = tonumber(ARGV[4])
    local maxChat = tonumber(ARGV[5])
    local dailyCap = tonumber(ARGV[6])
    local idTtl = tonumber(ARGV[7])
    local ipTtl = tonumber(ARGV[8])

    local function decodeState(raw)
      if not raw or raw == false then return nil end
      local ok, decoded = pcall(cjson.decode, raw)
      if not ok or type(decoded) ~= 'table' then return nil end
      local c = decoded.unlockedCycleId
      if type(c) ~= 'string' or c == '' then c = nil end
      local ev = tonumber(decoded.evalCount) or 0
      local ch = tonumber(decoded.chatCount) or 0
      if ev < 0 then ev = 0 end
      if ch < 0 then ch = 0 end
      return { unlockedCycleId = c, evalCount = math.floor(ev), chatCount = math.floor(ch) }
    end

    local ipState = decodeState(redis.call('GET', ipKey))

    if hasCookie then
      local idState = decodeState(redis.call('GET', idKey))
      if idState and idState.unlockedCycleId and idState.unlockedCycleId ~= cycleId then
        return {'DENY', idState.unlockedCycleId}
      end

      local effEval = idState and idState.evalCount or 0
      local effChat = idState and idState.chatCount or 0
      local effCycle = idState and idState.unlockedCycleId or nil

      if ipState and ipState.unlockedCycleId == cycleId then
        effCycle = cycleId
        if ipState.evalCount > effEval then effEval = ipState.evalCount end
        if ipState.chatCount > effChat then effChat = ipState.chatCount end
      end

      if effCycle == cycleId then
        if action == 'evaluate' and effEval >= maxEval then
          return {'DENY', cycleId}
        end
        if action == 'chat' and effChat >= maxChat then
          return {'DENY', cycleId}
        end
      end

      if not idState or not idState.unlockedCycleId then
        local n = redis.call('INCR', dailyKey)
        if n == 1 then redis.call('EXPIRE', dailyKey, ipTtl) end
        if n > dailyCap then
          return {'RATE_LIMITED'}
        end
      end

      local nextState = {
        unlockedCycleId = cycleId,
        evalCount = effEval + (action == 'evaluate' and 1 or 0),
        chatCount = effChat + (action == 'chat' and 1 or 0),
      }
      local encoded = cjson.encode(nextState)
      redis.call('SET', idKey, encoded, 'EX', idTtl)
      if not ipState or not ipState.unlockedCycleId or ipState.unlockedCycleId == cycleId then
        redis.call('SET', ipKey, encoded, 'EX', ipTtl)
      end
      return {'ALLOW', '0'}
    end

    if ipState and ipState.unlockedCycleId then
      if ipState.unlockedCycleId ~= cycleId then
        return {'DENY', ipState.unlockedCycleId}
      end
      if action == 'evaluate' and ipState.evalCount >= maxEval then
        return {'DENY', cycleId}
      end
      if action == 'chat' and ipState.chatCount >= maxChat then
        return {'DENY', cycleId}
      end
      local nextState = {
        unlockedCycleId = cycleId,
        evalCount = ipState.evalCount + (action == 'evaluate' and 1 or 0),
        chatCount = ipState.chatCount + (action == 'chat' and 1 or 0),
      }
      redis.call('SET', ipKey, cjson.encode(nextState), 'EX', ipTtl)
      return {'ALLOW', '0'}
    end

    local n = redis.call('INCR', dailyKey)
    if n == 1 then redis.call('EXPIRE', dailyKey, ipTtl) end
    if n > dailyCap then
      return {'RATE_LIMITED'}
    end

    local nextState = {
      unlockedCycleId = cycleId,
      evalCount = action == 'evaluate' and 1 or 0,
      chatCount = action == 'chat' and 1 or 0,
    }
    local encoded = cjson.encode(nextState)
    redis.call('SET', idKey, encoded, 'EX', idTtl)
    redis.call('SET', ipKey, encoded, 'EX', ipTtl)
    return {'ALLOW', '1'}
  `
  const response = await fetch(cfg.url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${cfg.token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(['EVAL', script, String(keys.length), ...keys, ...args]),
    cache: 'no-store',
    redirect: 'error',
    signal: AbortSignal.timeout(5_000),
  })
  if (!response.ok) throw new Error('student_storage_unavailable')
  const payload = await response.json() as { result?: unknown; error?: string }
  if (payload.error || !Array.isArray(payload.result)) throw new Error('student_storage_unavailable')
  return payload.result.map(item => String(item ?? ''))
}

export type ProgramFitQuotaAction = 'evaluate' | 'chat'

export type ProgramFitQuotaResult =
  | {
      allowed: true
      tier: EntitlementTier
      subject?: string
      anonCookieValue?: string
      setCookieHeader?: string
      remainingFree?: number
    }
  | {
      allowed: false
      status: 402 | 429 | 503
      body: Record<string, unknown>
      headers?: Record<string, string>
    }

function buildAnonSetCookieHeader(cookieValue: string): string {
  const parts = [
    `${anonCookieName()}=${cookieValue}`,
    'Path=/',
    `Max-Age=${ANON_COOKIE_MAX_AGE_SECONDS}`,
    'HttpOnly',
    'SameSite=Lax',
  ]
  if (process.env.NODE_ENV === 'production') {
    parts.push('Secure')
  }
  return parts.join('; ')
}

function resolveSessionSubject(
  session: NonNullable<Awaited<ReturnType<typeof loadStudentSession>>>,
): string {
  const candidate = session as { subject?: unknown; account: string }
  return typeof candidate.subject === 'string' && candidate.subject.trim().length > 0
    ? candidate.subject.trim()
    : candidate.account
}

function emptyAnonQuotaState(): AnonQuotaState {
  return { unlockedCycleId: null, evalCount: 0, chatCount: 0 }
}

function isAnonCycleActionAllowed(
  state: AnonQuotaState,
  cycleId: string,
  action: ProgramFitQuotaAction,
): boolean {
  if (state.unlockedCycleId === null) return true
  if (state.unlockedCycleId !== cycleId) return false
  if (action === 'evaluate') return state.evalCount < ANON_MAX_EVALS_PER_CYCLE
  return state.chatCount < ANON_MAX_CHATS_PER_CYCLE
}

function nextAnonQuotaState(
  state: AnonQuotaState,
  cycleId: string,
  action: ProgramFitQuotaAction,
): AnonQuotaState {
  return {
    unlockedCycleId: state.unlockedCycleId ?? cycleId,
    evalCount: state.evalCount + (action === 'evaluate' ? 1 : 0),
    chatCount: state.chatCount + (action === 'chat' ? 1 : 0),
  }
}

export async function checkAndConsumeProgramFitQuota({
  request,
  cycleId,
  action,
}: {
  request: Request
  cycleId: string
  action: ProgramFitQuotaAction
}): Promise<ProgramFitQuotaResult> {
  const cleanCycleId = cycleId.trim()
  const session = await loadStudentSession(request).catch(() => null)

  // Step 2: Authenticated session (OTP Free, Tier 1 Single, Tier 2 Season)
  if (session) {
    const subject = resolveSessionSubject(session)
    const ledger = getDurableLedger()
    const quota = await tryConsumeProgramFitEntitlementQuota({
      subject,
      cycleId: cleanCycleId,
      action,
      ledger,
    })
    if (!quota.allowed) {
      return quota
    }
    return {
      allowed: true,
      tier: quota.tier,
      subject: quota.subject,
      remainingFree: quota.remainingFree,
    }
  }

  // Step 3: Anonymous (1 cycle free, 1 eval + 4 chats)
  const signingSecret = resolveWorkspaceSigningSecret()
  if (!signingSecret) {
    return {
      allowed: false,
      status: 503,
      body: { error: 'workspace_secret_unconfigured', code: 'workspace_secret_unconfigured' },
    }
  }

  const rawAnonCookie = readAnonCookieValue(request)
  const verifiedAnonId = rawAnonCookie ? verifySignedAnonCookie(rawAnonCookie, signingSecret) : null

  const ipSalt = process.env.RATE_LIMIT_SALT && process.env.RATE_LIMIT_SALT.length >= 32
    ? process.env.RATE_LIMIT_SALT
    : signingSecret
  const hashedIp = hashClientIp(getClientIp(request.headers), ipSalt)
  const dateKey = getTodayDate()

  const ipQuotaKey = `studyinchina:anon:ip:${hashedIp}:${dateKey}`
  const ipDailyKey = `studyinchina:anon:ip-ids:${hashedIp}:${dateKey}`
  const lockKeys = verifiedAnonId ? [ipQuotaKey, `studyinchina:anon:id:${verifiedAnonId}`] : [ipQuotaKey]

  try {
    return await withAnonLocks(lockKeys, async () => {
      const redisCfg = upstashRedisConfig()
      if (redisCfg) {
        const fresh = verifiedAnonId ? null : createSignedAnonId(signingSecret)
        const targetAnonId = verifiedAnonId ?? fresh!.anonId
        const result = await evalUpstashAnonQuota(
          redisCfg,
          [`studyinchina:anon:id:${targetAnonId}`, ipQuotaKey, ipDailyKey],
          [
            verifiedAnonId ? '1' : '0',
            cleanCycleId,
            action,
            String(ANON_MAX_EVALS_PER_CYCLE),
            String(ANON_MAX_CHATS_PER_CYCLE),
            String(ANON_DAILY_IP_UNLOCK_CAP),
            String(ANON_ID_TTL_SECONDS),
            String(ANON_IP_TTL_SECONDS),
          ],
        )

        if (result[0] === 'DENY') {
          return {
            allowed: false,
            status: 402,
            body: {
              error: 'otp_required',
              code: 'otp_required',
              remainingFree: 0,
              unlockedCycleId: result[1] || null,
            },
          }
        }

        if (result[0] === 'RATE_LIMITED') {
          return {
            allowed: false,
            status: 429,
            body: { error: 'rate_limited', code: 'rate_limited' },
          }
        }

        if (result[1] === '1' && fresh) {
          return {
            allowed: true,
            tier: 'anon',
            anonCookieValue: fresh.cookieValue,
            setCookieHeader: buildAnonSetCookieHeader(fresh.cookieValue),
            remainingFree: 0,
          }
        }

        return {
          allowed: true,
          tier: 'anon',
          remainingFree: 0,
        }
      }

      if (verifiedAnonId) {
        const [stateRaw, ipStateRaw] = await Promise.all([
          getAnonQuotaState(verifiedAnonId),
          getAnonQuotaState(ipQuotaKey),
        ])
        const state = stateRaw ?? emptyAnonQuotaState()
        const ipState = ipStateRaw ?? emptyAnonQuotaState()

        if (state.unlockedCycleId !== null && state.unlockedCycleId !== cleanCycleId) {
          return {
            allowed: false,
            status: 402,
            body: {
              error: 'otp_required',
              code: 'otp_required',
              remainingFree: 0,
              unlockedCycleId: state.unlockedCycleId,
            },
          }
        }

        const shouldMergeIpState = ipState.unlockedCycleId === cleanCycleId
        const effectiveState: AnonQuotaState = shouldMergeIpState
          ? {
              unlockedCycleId: state.unlockedCycleId ?? ipState.unlockedCycleId,
              evalCount: Math.max(state.evalCount, ipState.evalCount),
              chatCount: Math.max(state.chatCount, ipState.chatCount),
            }
          : state

        if (!isAnonCycleActionAllowed(effectiveState, cleanCycleId, action)) {
          return {
            allowed: false,
            status: 402,
            body: {
              error: 'otp_required',
              code: 'otp_required',
              remainingFree: 0,
              unlockedCycleId: effectiveState.unlockedCycleId,
            },
          }
        }

        if (state.unlockedCycleId === null) {
          const dailyUnlocks = await incrementAnonIpDailyUnlocks(hashedIp, dateKey)
          if (dailyUnlocks > ANON_DAILY_IP_UNLOCK_CAP) {
            return {
              allowed: false,
              status: 429,
              body: { error: 'rate_limited', code: 'rate_limited' },
            }
          }
        }

        const updated = nextAnonQuotaState(effectiveState, cleanCycleId, action)
        const shouldSyncIpState = ipState.unlockedCycleId === null || ipState.unlockedCycleId === cleanCycleId
        await Promise.all([
          saveAnonQuotaState(verifiedAnonId, updated),
          ...(shouldSyncIpState ? [saveAnonQuotaState(ipQuotaKey, updated)] : []),
        ])
        return {
          allowed: true,
          tier: 'anon',
          remainingFree: 0,
        }
      }

      // No valid signed anon cookie (e.g. first visit or cookie-dropping client):
      // Track strictly by hashed IP + date, and issue a signed anon cookie on 1st unlock.
      const ipState = (await getAnonQuotaState(ipQuotaKey)) ?? emptyAnonQuotaState()

      if (!isAnonCycleActionAllowed(ipState, cleanCycleId, action)) {
        return {
          allowed: false,
          status: 402,
          body: {
            error: 'otp_required',
            code: 'otp_required',
            remainingFree: 0,
            unlockedCycleId: ipState.unlockedCycleId,
          },
        }
      }

      const isFirstUnlock = ipState.unlockedCycleId === null
      if (isFirstUnlock) {
        const dailyUnlocks = await incrementAnonIpDailyUnlocks(hashedIp, dateKey)
        if (dailyUnlocks > ANON_DAILY_IP_UNLOCK_CAP) {
          return {
            allowed: false,
            status: 429,
            body: { error: 'rate_limited', code: 'rate_limited' },
          }
        }
      }

      const updated = nextAnonQuotaState(ipState, cleanCycleId, action)
      if (isFirstUnlock) {
        const { anonId, cookieValue } = createSignedAnonId(signingSecret)
        await Promise.all([
          saveAnonQuotaState(ipQuotaKey, updated),
          saveAnonQuotaState(anonId, updated),
        ])
        return {
          allowed: true,
          tier: 'anon',
          anonCookieValue: cookieValue,
          setCookieHeader: buildAnonSetCookieHeader(cookieValue),
          remainingFree: 0,
        }
      }

      await saveAnonQuotaState(ipQuotaKey, updated)
      return {
        allowed: true,
        tier: 'anon',
        remainingFree: 0,
      }
    })
  } catch {
    return {
      allowed: false,
      status: 503,
      body: { error: 'unavailable', code: 'unavailable' },
    }
  }
}
