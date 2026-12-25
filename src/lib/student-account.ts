import 'server-only'
import { createHash, createHmac, randomBytes, randomInt } from 'node:crypto'
import { NextResponse } from 'next/server'
import type { LaunchLocale } from '@/i18n/config'
import { feedbackChallengeSiteKey, isAllowedFeedbackOrigin, isInteractiveTurnstileRequired } from './feedback/security'
import { studentWorkspaceSchema, type StudentWorkspaceData } from './student-account-schema'
import { anonCookieName } from './student-crypto'
import { renderOtpEmail } from './student-emails'

const prefix = 'studyinchina:student:v1'
const anonPrefix = 'studyinchina:anon:'
const challengeSeconds = 600
const sessionSeconds = 30 * 24 * 60 * 60
const workspaceSeconds = 365 * 24 * 60 * 60
const anonIdSeconds = 30 * 24 * 60 * 60
const anonIpSeconds = 48 * 60 * 60
const opaqueValue = /^[A-Za-z0-9_-]{43}$/
const identityPattern = /^[a-f0-9]{64}\.[A-Za-z0-9_-]{43}$/
const emptyWorkspace = { revision: 0, favorites: [], preferences: {} } satisfies StudentWorkspaceData

export type AnonQuotaState = {
  unlockedCycleId: string | null
  evalCount: number
  chatCount: number
}

type MemoryAnonEntry =
  | { kind: 'quota'; state: AnonQuotaState; expiresAt: number }
  | { kind: 'counter'; count: number; expiresAt: number }

const ANON_MEMORY_SYMBOL = Symbol.for('studyinchina.studentAccount.anonMemory')
const ANON_MEMORY_MAX_ENTRIES = 10_000

function getAnonMemoryStore(): Map<string, MemoryAnonEntry> {
  const store = globalThis as typeof globalThis & { [ANON_MEMORY_SYMBOL]?: Map<string, MemoryAnonEntry> }
  if (!store[ANON_MEMORY_SYMBOL]) {
    store[ANON_MEMORY_SYMBOL] = new Map()
  }
  const map = store[ANON_MEMORY_SYMBOL]
  const now = Date.now()
  if (map.size > ANON_MEMORY_MAX_ENTRIES) {
    for (const [key, entry] of map.entries()) {
      if (entry.expiresAt <= now) map.delete(key)
    }
    while (map.size > ANON_MEMORY_MAX_ENTRIES) {
      const oldestKey = map.keys().next().value
      if (oldestKey === undefined) break
      map.delete(oldestKey)
    }
  }
  return map
}

function hasUpstashRedis(): boolean {
  return Boolean(process.env.UPSTASH_REDIS_REST_URL?.trim() && process.env.UPSTASH_REDIS_REST_TOKEN?.trim())
}

export function studentWorkspaceConfigured() {
  const env = process.env
  const challengeOk = !isInteractiveTurnstileRequired(env) || Boolean(feedbackChallengeSiteKey(env))
  return env.STUDENT_WORKSPACE_ENABLED === 'true'
    && challengeOk
    && (env.RATE_LIMIT_SALT?.length ?? 0) >= 32
    && Boolean(env.RESEND_API_KEY && env.RESEND_FROM
      && env.UPSTASH_REDIS_REST_URL && env.UPSTASH_REDIS_REST_TOKEN
      && (env.STUDENT_WORKSPACE_SECRET?.length ?? 0) >= 32)
}

export function studentWorkspaceOrigin(request: Request) {
  return isAllowedFeedbackOrigin(request.headers.get('origin'), request.url)
}

export function studentReply(body: object, status = 200, headers?: Record<string, string>) {
  return NextResponse.json(body, {
    status,
    headers: { 'Cache-Control': 'private, no-store', 'X-Content-Type-Options': 'nosniff', ...headers },
  })
}

function secretDigest(purpose: string, ...parts: string[]) {
  return createHmac('sha256', process.env.STUDENT_WORKSPACE_SECRET ?? '')
    .update(JSON.stringify([purpose, ...parts])).digest('hex')
}

export function studentSubject(email: string) {
  return secretDigest('account', email)
}

function tokenValue() {
  return randomBytes(32).toString('base64url')
}

function sessionKey(token: string) {
  return `${prefix}:session:${createHash('sha256').update(token).digest('hex')}`
}

function cookieName(kind: 'session' | 'challenge') {
  return `${process.env.NODE_ENV === 'production' ? '__Host-' : ''}studyin-student-${kind}`
}

function readNamedCookie(request: Request, name: string): string | null {
  const cookies = request.headers.get('cookie') ?? ''
  const cookiePrefix = `${name}=`
  const value = cookies
    .split(';')
    .map(cookie => cookie.trim())
    .find(cookie => cookie.startsWith(cookiePrefix))
    ?.slice(cookiePrefix.length)
  return value ? value : null
}

function readCookie(request: Request, kind: 'session' | 'challenge') {
  const value = readNamedCookie(request, cookieName(kind))
  return value && opaqueValue.test(value) ? value : null
}

export function readAnonCookieValue(request: Request): string | null {
  return readNamedCookie(request, anonCookieName())
}

export function writeStudentCookie(response: NextResponse, kind: 'session' | 'challenge', value: string) {
  response.cookies.set(cookieName(kind), value, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    path: '/',
    maxAge: !value ? 0 : kind === 'session' ? sessionSeconds : challengeSeconds,
  })
  return response
}

export function writeAnonCookie(response: NextResponse, cookieValue: string) {
  response.cookies.set(anonCookieName(), cookieValue, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: cookieValue ? anonIdSeconds : 0,
  })
  return response
}

export function clearAnonCookie(response: NextResponse) {
  return writeAnonCookie(response, '')
}

async function redis<T>(command: string[]): Promise<T> {
  const endpoint = process.env.UPSTASH_REDIS_REST_URL?.replace(/\/+$/, '')
  const key = process.env.UPSTASH_REDIS_REST_TOKEN
  if (!endpoint || !key) throw new Error('student_storage_unavailable')
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(command), cache: 'no-store', redirect: 'error', signal: AbortSignal.timeout(5_000),
  })
  if (!response.ok) throw new Error('student_storage_unavailable')
  const payload = await response.json() as { result: T; error?: string }
  if (payload.error || !Object.hasOwn(payload, 'result')) throw new Error('student_storage_unavailable')
  return payload.result
}

function evaluate<T>(script: string, keys: string[], ...args: string[]) {
  return redis<T>(['EVAL', script, String(keys.length), ...keys, ...args])
}

const accountKey = (subject: string) => `${prefix}:account:${subject}`
const codeKey = (subject: string) => `${prefix}:code:${subject}`

export async function sendStudentCode(email: string, subject: string, locale: LaunchLocale = 'en') {
  const accepted = await redis<string | null>(['SET', `${prefix}:resend:${subject}`, '1', 'NX', 'EX', '60'])
  if (!accepted) return null
  const challenge = tokenValue()
  const code = String(randomInt(0, 100_000_000)).padStart(8, '0')
  const digest = secretDigest('code', subject, challenge, code)
  const browser = secretDigest('challenge', subject, challenge)
  await evaluate<number>(`
    local generation = redis.call('HGET', KEYS[2], 'generation') or '-'
    redis.call('HSET', KEYS[1], 'digest', ARGV[1], 'browser', ARGV[2], 'attempts', 0, 'generation', generation)
    return redis.call('EXPIRE', KEYS[1], ARGV[3])
  `, [codeKey(subject), accountKey(subject)], digest, browser, String(challengeSeconds))
  const rendered = renderOtpEmail(locale, code)
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: process.env.RESEND_FROM,
      to: [email],
      subject: rendered.subject,
      text: rendered.text,
      html: rendered.html,
    }),
    cache: 'no-store', redirect: 'error', signal: AbortSignal.timeout(7_000),
  })
  if (!response.ok) throw new Error('student_email_unavailable')
  return challenge
}

export async function verifyStudentCode(request: Request, subject: string, code: string) {
  const challenge = readCookie(request, 'challenge')
  if (!challenge) return null
  const token = tokenValue()
  const generation = tokenValue()
  const digest = secretDigest('code', subject, challenge, code)
  const browser = secretDigest('challenge', subject, challenge)
  const changed = await evaluate<number>(`
    local expected = redis.call('HGET', KEYS[1], 'digest')
    if not expected then return 0 end
    if redis.call('HGET', KEYS[1], 'browser') ~= ARGV[7] then return 0 end
    local generation = redis.call('HGET', KEYS[2], 'generation') or '-'
    if redis.call('HGET', KEYS[1], 'generation') ~= generation then return 0 end
    if expected ~= ARGV[1] then
      if redis.call('HINCRBY', KEYS[1], 'attempts', 1) >= 5 then redis.call('DEL', KEYS[1]) end
      return 0
    end
    redis.call('DEL', KEYS[1])
    if generation == '-' then
      generation = ARGV[3]
      redis.call('HSET', KEYS[2], 'generation', generation, 'revision', 0, 'workspace', ARGV[6])
    end
    redis.call('EXPIRE', KEYS[2], ARGV[5])
    redis.call('SET', KEYS[3], ARGV[2] .. '.' .. generation, 'EX', ARGV[4])
    return 1
  `, [codeKey(subject), accountKey(subject), sessionKey(token)], digest, subject, generation,
    String(sessionSeconds), String(workspaceSeconds), JSON.stringify(emptyWorkspace), browser)
  return changed === 1 ? token : null
}

export async function endStudentSession(request: Request) {
  const token = readCookie(request, 'session')
  if (token) await redis<number>(['DEL', sessionKey(token)])
}

export async function loadStudentSession(request: Request) {
  const token = readCookie(request, 'session')
  if (!token) return null
  const session = sessionKey(token)
  const identity = await redis<string | null>(['GET', session])
  if (!identity || !identityPattern.test(identity)) return null
  const [subject, generation] = identity.split('.')
  return { session, identity, generation, account: accountKey(subject), challenge: codeKey(subject), subject }
}

type StudentSession = NonNullable<Awaited<ReturnType<typeof loadStudentSession>>>

const verifySession = `
  if redis.call('GET', KEYS[1]) ~= ARGV[1] then return nil end
  if redis.call('HGET', KEYS[2], 'generation') ~= ARGV[2] then return nil end
`

export async function readStudentWorkspace(session: StudentSession) {
  const stored = await evaluate<string | null>(`
    ${verifySession}
    return redis.call('HGET', KEYS[2], 'workspace')
  `, [session.session, session.account], session.identity, session.generation)
  return stored ? studentWorkspaceSchema.parse(JSON.parse(stored)) : null
}

export async function writeStudentWorkspace(session: StudentSession, workspace: StudentWorkspaceData) {
  const updated = { ...workspace, revision: workspace.revision + 1 }
  const result = await evaluate<number | null>(`
    ${verifySession}
    if redis.call('HGET', KEYS[2], 'revision') ~= ARGV[3] then return 0 end
    redis.call('HSET', KEYS[2], 'revision', ARGV[4], 'workspace', ARGV[5])
    redis.call('EXPIRE', KEYS[2], ARGV[6])
    return 1
  `, [session.session, session.account], session.identity, session.generation, String(workspace.revision),
    String(updated.revision), JSON.stringify(updated), String(workspaceSeconds))
  if (result === null) return null
  return result === 1 ? updated : 'conflict'
}

export async function deleteStudentWorkspace(session: StudentSession) {
  return evaluate<number | null>(`
    ${verifySession}
    redis.call('DEL', KEYS[1], KEYS[2], KEYS[3])
    return 1
  `, [session.session, session.account, session.challenge], session.identity, session.generation)
}

function resolveAnonStorageKey(key: string): { redisKey: string; ttlSeconds: number } {
  if (key.startsWith(`${anonPrefix}ip:`)) {
    return { redisKey: key, ttlSeconds: anonIpSeconds }
  }
  if (key.startsWith(`${anonPrefix}id:`)) {
    return { redisKey: key, ttlSeconds: anonIdSeconds }
  }
  return { redisKey: `${anonPrefix}id:${key}`, ttlSeconds: anonIdSeconds }
}

function normalizeAnonQuotaState(raw: unknown): AnonQuotaState | null {
  if (!raw || typeof raw !== 'object') return null
  const record = raw as Record<string, unknown>
  const unlockedCycleId = typeof record.unlockedCycleId === 'string' && record.unlockedCycleId.trim().length > 0
    ? record.unlockedCycleId.trim()
    : null
  const evalCount = typeof record.evalCount === 'number' && Number.isInteger(record.evalCount) && record.evalCount >= 0
    ? record.evalCount
    : 0
  const chatCount = typeof record.chatCount === 'number' && Number.isInteger(record.chatCount) && record.chatCount >= 0
    ? record.chatCount
    : 0
  return { unlockedCycleId, evalCount, chatCount }
}

export async function getAnonQuotaState(key: string): Promise<AnonQuotaState | null> {
  const { redisKey } = resolveAnonStorageKey(key)
  if (!hasUpstashRedis()) {
    if (process.env.NODE_ENV === 'production') {
      throw new Error('student_storage_unavailable')
    }
    const map = getAnonMemoryStore()
    const entry = map.get(redisKey)
    if (!entry || entry.kind !== 'quota') return null
    if (entry.expiresAt <= Date.now()) {
      map.delete(redisKey)
      return null
    }
    return { ...entry.state }
  }

  const raw = await redis<string | null>(['GET', redisKey])
  if (!raw) return null
  try {
    return normalizeAnonQuotaState(JSON.parse(raw))
  } catch {
    return null
  }
}

export async function saveAnonQuotaState(key: string, state: AnonQuotaState): Promise<void> {
  const { redisKey, ttlSeconds } = resolveAnonStorageKey(key)
  const sanitized: AnonQuotaState = {
    unlockedCycleId: typeof state.unlockedCycleId === 'string' && state.unlockedCycleId.trim().length > 0
      ? state.unlockedCycleId.trim()
      : null,
    evalCount: Math.max(0, Math.trunc(state.evalCount)),
    chatCount: Math.max(0, Math.trunc(state.chatCount)),
  }

  if (!hasUpstashRedis()) {
    if (process.env.NODE_ENV === 'production') {
      throw new Error('student_storage_unavailable')
    }
    const map = getAnonMemoryStore()
    map.set(redisKey, {
      kind: 'quota',
      state: sanitized,
      expiresAt: Date.now() + ttlSeconds * 1_000,
    })
    return
  }

  await redis<string>(['SET', redisKey, JSON.stringify(sanitized), 'EX', String(ttlSeconds)])
}

export async function clearAnonQuotaState(key: string): Promise<void> {
  const { redisKey } = resolveAnonStorageKey(key)
  if (!hasUpstashRedis()) {
    if (process.env.NODE_ENV === 'production') {
      throw new Error('student_storage_unavailable')
    }
    getAnonMemoryStore().delete(redisKey)
    return
  }
  await redis<number>(['DEL', redisKey])
}

export async function incrementAnonIpDailyUnlocks(hashedIp: string, dateKey: string): Promise<number> {
  const redisKey = `${anonPrefix}ip-ids:${hashedIp}:${dateKey}`
  if (!hasUpstashRedis()) {
    if (process.env.NODE_ENV === 'production') {
      throw new Error('student_storage_unavailable')
    }
    const map = getAnonMemoryStore()
    const now = Date.now()
    const existing = map.get(redisKey)
    if (!existing || existing.kind !== 'counter' || existing.expiresAt <= now) {
      map.set(redisKey, {
        kind: 'counter',
        count: 1,
        expiresAt: now + anonIpSeconds * 1_000,
      })
      return 1
    }
    existing.count += 1
    return existing.count
  }

  return evaluate<number>(`
    local n = redis.call('INCR', KEYS[1])
    if n == 1 then redis.call('EXPIRE', KEYS[1], ARGV[1]) end
    return n
  `, [redisKey], String(anonIpSeconds))
}
