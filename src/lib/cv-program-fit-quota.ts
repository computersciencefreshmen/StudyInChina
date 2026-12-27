import 'server-only'
import { invalidateEntitlementCache, planEvaluationQuota, type EvaluationAction } from './billing/entitlements'
import { ownsEvaluationLease, withEvaluationLease, type EvaluationLease } from './billing/evaluation-lease'
import { createDefaultEntitlement, getDurableLedger } from './billing/ledger'
import { redis } from './storage/redis'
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
  createSignedAnonId,
  resolveWorkspaceSigningSecret,
  verifySignedAnonCookie,
} from './student-crypto'

const ANON_MAX_EVALS_PER_CYCLE = 1
const ANON_MAX_CHATS_PER_CYCLE = 4
const ANON_DAILY_IP_UNLOCK_CAP = 10
const ANON_ID_TTL_SECONDS = 30 * 24 * 60 * 60
const ANON_IP_TTL_SECONDS = 48 * 60 * 60

type ProgramFitQuotaAction = 'evaluate' | 'chat'
type Denied = {
  allowed: false
  status: 401 | 402 | 429 | 503
  body: Record<string, unknown>
  headers?: Record<string, string>
}
type Delivery<T> = Denied | { allowed: true; value: T; anonCookieValue?: string }

function busy(): Denied {
  return {
    allowed: false, status: 429, headers: { 'Retry-After': '5' },
    body: { error: 'rate_limited', code: 'rate_limited', retryAfterSeconds: 5 },
  }
}

function otpRequired(unlockedCycleId: string | null): Denied {
  return {
    allowed: false, status: 402,
    body: { error: 'otp_required', code: 'otp_required', remainingFree: 0, unlockedCycleId },
  }
}

async function evalUpstashAnonQuota(
  lease: EvaluationLease, quotaKeys: string[], args: string[], mode: 'check' | 'commit',
) {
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
    local commit = ARGV[9] == 'commit'
    for i = 4, #KEYS do
      if redis.call('GET', KEYS[i]) ~= ARGV[10] then return {'BUSY'} end
    end

    local function canUnlock()
      if (tonumber(redis.call('GET', dailyKey)) or 0) >= dailyCap then return false end
      if commit and redis.call('INCR', dailyKey) == 1 then redis.call('EXPIRE', dailyKey, ipTtl) end
      return true
    end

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

      if (not idState or not idState.unlockedCycleId) and not canUnlock() then
        return {'RATE_LIMITED'}
      end
      if not commit then return {'ALLOW'} end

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
      if not commit then return {'ALLOW'} end
      local nextState = {
        unlockedCycleId = cycleId,
        evalCount = ipState.evalCount + (action == 'evaluate' and 1 or 0),
        chatCount = ipState.chatCount + (action == 'chat' and 1 or 0),
      }
      redis.call('SET', ipKey, cjson.encode(nextState), 'EX', ipTtl)
      return {'ALLOW', '0'}
    end

    if not canUnlock() then return {'RATE_LIMITED'} end
    if not commit then return {'ALLOW'} end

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
  const keys = [...quotaKeys, ...lease.keys]
  const result = await redis<string[]>(['EVAL', script, String(keys.length), ...keys, ...args, mode, lease.token])
  if (result?.[0] === 'DENY') return otpRequired(result[1] || null)
  if (result?.[0] === 'BUSY' || result?.[0] === 'RATE_LIMITED') return busy()
  if (result?.[0] !== 'ALLOW') throw new Error('student_storage_unavailable')
  return { allowed: true as const, issueCookie: result[1] === '1' }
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

export async function deliverWithQuota<T>({
  request, cycleId, action, generate, session: authenticated,
}: {
  request: Request
  session?: NonNullable<Awaited<ReturnType<typeof loadStudentSession>>>
  cycleId: string
  action: EvaluationAction
  generate: () => Promise<T>
}): Promise<Delivery<T>> {
  const session = authenticated ?? await loadStudentSession(request)
  if (session) {
    const subject = resolveSessionSubject(session)
    return await withEvaluationLease<Delivery<T>>([`subject:${subject}`], async lease => {
      const ledger = getDurableLedger()
      const original = await ledger.getEntitlement(subject)
      const plan = await planEvaluationQuota(ledger, original ?? createDefaultEntitlement(subject), cycleId, action)
      if (!plan.allowed) return plan

      const value = await generate()
      // Do not resurrect rights if the student logged out, upgraded, received a
      // refund, exhausted a quota, or deleted their account during generation.
      const latestSession = await loadStudentSession(request)
      if (!latestSession || latestSession.identity !== session.identity || resolveSessionSubject(latestSession) !== subject) {
        return { allowed: false, status: 401, body: { error: 'unauthorized', code: 'unauthorized' } }
      }
      if (!await ownsEvaluationLease(lease)) return busy()
      if (plan.next.paidUntil && Date.parse(plan.next.paidUntil) <= Date.now()) return busy()
      const next = { ...plan.next, updatedAt: new Date().toISOString() }
      if (!await ledger.commitEvaluationQuota(original, next, lease)) return busy()
      await invalidateEntitlementCache(subject)
      return { allowed: true, value }
    }) ?? busy()
  }
  if (action === 'draft') {
    return { allowed: false, status: 401, body: { error: 'unauthorized', code: 'unauthorized' } }
  }

  const signingSecret = resolveWorkspaceSigningSecret()
  if (!signingSecret) {
    return {
      allowed: false, status: 503,
      body: { error: 'workspace_secret_unconfigured', code: 'workspace_secret_unconfigured' },
    }
  }
  const cookie = readAnonCookieValue(request)
  const id = cookie ? verifySignedAnonCookie(cookie, signingSecret) : null
  const ipSalt = process.env.RATE_LIMIT_SALT && process.env.RATE_LIMIT_SALT.length >= 32
    ? process.env.RATE_LIMIT_SALT
    : signingSecret
  const hashedIp = hashClientIp(getClientIp(request.headers), ipSalt)
  const dateKey = getTodayDate()
  const ipKey = `studyinchina:anon:ip:${hashedIp}:${dateKey}`
  const identities = [`anon-ip:${hashedIp}`, ...(id ? [`anon-id:${id}`] : [])]

  return await withEvaluationLease<Delivery<T>>(identities, async lease => {
    const fresh = id ? null : createSignedAnonId(signingSecret)
    const targetId = id ?? fresh!.anonId

    if (lease.distributed) {
      const keys = [`studyinchina:anon:id:${targetId}`, ipKey, `studyinchina:anon:ip-ids:${hashedIp}:${dateKey}`]
      const args = [
        id ? '1' : '0', cycleId, action,
        String(ANON_MAX_EVALS_PER_CYCLE), String(ANON_MAX_CHATS_PER_CYCLE), String(ANON_DAILY_IP_UNLOCK_CAP),
        String(ANON_ID_TTL_SECONDS), String(ANON_IP_TTL_SECONDS),
      ]
      const check = await evalUpstashAnonQuota(lease, keys, args, 'check')
      if (!check.allowed) return check
      const value = await generate()
      const committed = await evalUpstashAnonQuota(lease, keys, args, 'commit')
      if (!committed.allowed) return committed
      return { allowed: true, value, anonCookieValue: committed.issueCookie ? fresh?.cookieValue : undefined }
    }

    // Local-only fallback. The daily IP abuse limit continues to count attempts.
    const ipState = (await getAnonQuotaState(ipKey)) ?? emptyAnonQuotaState()
    const own = id ? (await getAnonQuotaState(id)) ?? emptyAnonQuotaState() : ipState
    if (own.unlockedCycleId && own.unlockedCycleId !== cycleId) return otpRequired(own.unlockedCycleId)
    const effective = id && ipState.unlockedCycleId === cycleId
      ? {
          unlockedCycleId: cycleId,
          evalCount: Math.max(own.evalCount, ipState.evalCount),
          chatCount: Math.max(own.chatCount, ipState.chatCount),
        }
      : own
    if (!isAnonCycleActionAllowed(effective, cycleId, action)) return otpRequired(effective.unlockedCycleId)
    const first = !own.unlockedCycleId
    if (first && await incrementAnonIpDailyUnlocks(hashedIp, dateKey) > ANON_DAILY_IP_UNLOCK_CAP) return busy()
    const value = await generate()
    if (!await ownsEvaluationLease(lease)) return busy()
    const next = nextAnonQuotaState(effective, cycleId, action)
    if (id || first) await saveAnonQuotaState(targetId, next)
    if (!ipState.unlockedCycleId || ipState.unlockedCycleId === cycleId) await saveAnonQuotaState(ipKey, next)
    return { allowed: true, value, anonCookieValue: first ? fresh?.cookieValue : undefined }
  }) ?? busy()
}
