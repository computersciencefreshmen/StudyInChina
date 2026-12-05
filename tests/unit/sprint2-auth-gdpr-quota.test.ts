import React from 'react'
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { StudentWorkspace } from '@/components/features/StudentWorkspace'
import { launchLocales } from '@/i18n/config'
import { getBillingPlaybookCopy } from '@/i18n/billing-playbook'
import { studentBillingAndReminderPrivacy, studentWorkspacePrivacy } from '@/i18n/student-workspace-privacy'
import {
  createMemoryDurableLedger,
  type MemoryDurableLedger,
} from '@/lib/billing/ledger'
import * as ledgerModule from '@/lib/billing/ledger'
import { ENTITLEMENT_DURATION_MS } from '@/lib/billing/types'
import { CITY_REALITY_CHECKS, UNIVERSITY_REALITY_CHECKS } from '@/lib/data/reality-checks'
import * as feedbackModule from '@/lib/feedback'
import {
  createSignedAnonId,
  createUnsubscribeToken,
  decryptStudentEmail,
  encryptStudentEmail,
  resolveWorkspaceSigningSecret,
  verifySignedAnonCookie,
  verifyUnsubscribeToken,
} from '@/lib/student-crypto'
import { renderOtpEmail, renderReminderEmail } from '@/lib/student-emails'
import * as studentAccountModule from '@/lib/student-account'
import { GET as SESSION_GET, POST as SESSION_POST } from '@/app/api/student/session/route'
import { DELETE as WORKSPACE_DELETE } from '@/app/api/student/workspace/route'
import { GET as REMINDERS_GET, POST as REMINDERS_POST } from '@/app/api/student/reminders/route'
import { POST as FIT_POST } from '@/app/api/cv-program-fit/route'
import { POST as PLAYBOOK_DRAFTS_POST } from '@/app/api/playbook/drafts/route'

const ORIGIN = 'https://study.example.test'
const FORBIDDEN_BRANDING = /minimax|\bm4\b|M4/i

const mockOpportunities = Array.from({ length: 25 }, (_, index) => ({
  id: `p-test-${index + 1}`,
  slug: `program-test-${index + 1}`,
  cycleId: `cycle-${index + 1}`,
  name: `Computer Science Track ${index + 1}`,
  university: index === 0 ? 'Tsinghua University' : `Test University ${index + 1}`,
  year: '2027',
  track: 'English',
  round: 'round-1',
  qsRank: 20 + index,
  bestRank: 20 + index,
  education: { value: ['Bachelor degree required.'], url: 'https://admissions.example.edu.cn/apply' },
  language: { value: ['English'], url: 'https://admissions.example.edu.cn/apply' },
  budget: { value: 30000, url: 'https://admissions.example.edu.cn/apply' },
  intake: { value: '2027-autumn', url: 'https://admissions.example.edu.cn/apply' },
  deadline: { value: '2027-03-31', url: 'https://admissions.example.edu.cn/apply' },
  duration: { value: '2 years', url: 'https://admissions.example.edu.cn/apply' },
  materials: { value: ['Passport copy', 'Official transcripts', 'Two recommendation letters'], url: 'https://admissions.example.edu.cn/apply' },
  languageConditions: { value: ['IELTS 6.5 or TOEFL 90'], url: 'https://admissions.example.edu.cn/apply' },
  applicationState: 'open' as const,
}))

vi.mock('@/lib/data/load', () => ({
  getCatalogData: async () => ({
    sources: [],
    cities: [],
    universities: [],
    programs: [],
    admissionCycles: [],
    scholarships: [],
  }),
}))

vi.mock('@/lib/student-matching-data', () => ({
  studentMatchCatalog: vi.fn(() => mockOpportunities),
}))

vi.mock('@/lib/program-feed', () => ({
  getProgramFeedIndex: async () => ({ programs: [], revision: 'test' }),
}))

type MockSessionOverride =
  | {
      session: string
      identity: string
      generation: string
      account: string
      challenge: string
      subject?: string
    }
  | null
  | undefined

const testHooks = vi.hoisted(() => ({
  sessionOverride: undefined as MockSessionOverride,
  deleteWorkspaceOverride: undefined as ((session: unknown) => Promise<number | null>) | undefined,
  ledger: null as MemoryDurableLedger | null,
}))

vi.mock('@/lib/student-account', async importOriginal => {
  const actual = await importOriginal<typeof import('@/lib/student-account')>()
  return {
    ...actual,
    loadStudentSession: vi.fn(async (request: Request) => {
      if (testHooks.sessionOverride !== undefined) {
        return testHooks.sessionOverride as Awaited<ReturnType<typeof actual.loadStudentSession>>
      }
      return actual.loadStudentSession(request)
    }),
    deleteStudentWorkspace: vi.fn(async (session: Parameters<typeof actual.deleteStudentWorkspace>[0]) => {
      if (testHooks.deleteWorkspaceOverride !== undefined) {
        return testHooks.deleteWorkspaceOverride(session)
      }
      return actual.deleteStudentWorkspace(session)
    }),
  }
})

const ANON_MEMORY_SYMBOL = Symbol.for('studyinchina.studentAccount.anonMemory')

function clearAnonMemoryStore() {
  const store = globalThis as typeof globalThis & { [ANON_MEMORY_SYMBOL]?: Map<string, unknown> }
  store[ANON_MEMORY_SYMBOL]?.clear()
}

function collectStrings(value: unknown, trail = ''): Array<{ path: string; text: string }> {
  if (typeof value === 'string') return [{ path: trail, text: value }]
  if (typeof value === 'function') {
    try {
      const sample = (value as (arg: number | string, arg2?: string) => unknown)(5, '2026-12-05')
      return typeof sample === 'string' ? [{ path: trail, text: sample }] : []
    } catch {
      return []
    }
  }
  if (Array.isArray(value)) {
    return value.flatMap((entry, index) => collectStrings(entry, `${trail}[${index}]`))
  }
  if (value && typeof value === 'object') {
    return Object.entries(value).flatMap(([key, entry]) =>
      collectStrings(entry, trail ? `${trail}.${key}` : key),
    )
  }
  return []
}

function extractCookiePair(setCookieHeader: string | null, name: string): string | null {
  if (!setCookieHeader) return null
  const match = new RegExp(`(?:^|,\\s*)${name}=([^;]+)`).exec(setCookieHeader)
  return match ? `${name}=${match[1]}` : null
}

const baseProfile = {
  education: 'bachelor' as const,
  language: 'English' as const,
  budget: '40000',
  intake: '2027-autumn',
  degree: 'master' as const,
  field: 'computing-data' as const,
  languageScores: ['IELTS 7.0'],
  focusKeywords: ['distributed systems', 'machine learning'],
}

function makeFitRequest(
  body: Record<string, unknown>,
  options?: { cookie?: string; ip?: string; origin?: string },
) {
  const headers: Record<string, string> = {
    Origin: options?.origin ?? ORIGIN,
    'Content-Type': 'application/json',
    'x-forwarded-for': options?.ip ?? '198.51.100.10',
  }
  if (options?.cookie) {
    headers.Cookie = options.cookie
  }
  return new Request(`${ORIGIN}/api/cv-program-fit`, {
    method: 'POST',
    headers,
    body: JSON.stringify(body),
  })
}

function makeMiniMaxFetchMock() {
  return vi.fn<typeof fetch>(async (_input, init) => {
    const reqBody = JSON.parse(String(init?.body ?? '{}')) as {
      messages?: Array<{ content?: string }>
    }
    const content = reqBody.messages?.[0]?.content ?? ''
    const isChat = content.includes('followUpQuestion')
    const jsonPayload = isChat
      ? JSON.stringify({
          reply: 'Your IELTS 7.0 meets the English-taught requirement for this cycle.',
          groundedIn: ['language', 'eligibility'],
          unconfirmedNote: null,
          detectedFacts: [],
          suggestReevaluate: false,
        })
      : JSON.stringify({
          fitVerdict: 'strong',
          headline: 'Strong academic and language fit for this verified cycle.',
          advantages: ['Bachelor background aligns with target Master program.'],
          risks: ['Confirm notarized transcript window before deadline.'],
          actionPlan: ['Prepare passport copy and two academic references.'],
          questionsForAdmissions: ['Are provisional graduation letters accepted at application?'],
        })
    return Response.json({
      model: 'MiniMax-M4',
      stop_reason: 'end_turn',
      content: [{ type: 'text', text: jsonPayload }],
    })
  })
}

function stubWorkspaceEnv(enabled = true) {
  vi.stubEnv('NODE_ENV', 'test')
  vi.stubEnv('NEXT_PUBLIC_SITE_URL', ORIGIN)
  vi.stubEnv('STUDENT_WORKSPACE_ENABLED', enabled ? 'true' : 'false')
  vi.stubEnv('STUDENT_WORKSPACE_SECRET', 's'.repeat(40))
  vi.stubEnv('RATE_LIMIT_SALT', 'r'.repeat(40))
  vi.stubEnv('NEXT_PUBLIC_TURNSTILE_SITE_KEY', 'turnstile-site-key')
  vi.stubEnv('TURNSTILE_SECRET_KEY', 'turnstile-secret-key')
  vi.stubEnv('RESEND_API_KEY', 'resend-api-key')
  vi.stubEnv('RESEND_FROM', 'noreply@study.example.test')
  vi.stubEnv('UPSTASH_REDIS_REST_URL', '')
  vi.stubEnv('UPSTASH_REDIS_REST_TOKEN', '')
}

beforeEach(() => {
  vi.restoreAllMocks()
  clearAnonMemoryStore()
  testHooks.sessionOverride = undefined
  testHooks.deleteWorkspaceOverride = undefined
  testHooks.ledger = createMemoryDurableLedger()
  vi.spyOn(ledgerModule, 'getDurableLedger').mockImplementation(() => testHooks.ledger!)
  vi.spyOn(feedbackModule, 'consumeFeedbackRateLimit').mockResolvedValue({
    allowed: true,
    remaining: 99,
    retryAfterSeconds: 3600,
  })
  vi.spyOn(feedbackModule, 'verifyTurnstileToken').mockResolvedValue(true)
})

afterEach(() => {
  vi.unstubAllEnvs()
  vi.unstubAllGlobals()
})

// ---------------------------------------------------------------------------
// 1. Crypto & Localized Emails
// ---------------------------------------------------------------------------

describe('Sprint 2 crypto & localized emails', () => {
  it('encrypts and decrypts student emails with AES-256-GCM and rejects tampering', () => {
    const secret = 'k'.repeat(32)
    const email = 'applicant+2027@example.edu'
    const encrypted = encryptStudentEmail(email, secret)

    expect(encrypted).toMatch(/^v1:[A-Za-z0-9_-]+:[A-Za-z0-9_-]+:[A-Za-z0-9_-]+$/)
    expect(encrypted).not.toContain(email)
    expect(decryptStudentEmail(encrypted, secret)).toBe(email)

    const flipFirstByte = (b64url: string) => {
      const buf = Buffer.from(b64url, 'base64url')
      buf[0] ^= 0xff
      return buf.toString('base64url')
    }
    const [ver, iv, tag, ct] = encrypted.split(':')
    const flippedCt = flipFirstByte(ct)
    const flippedTag = flipFirstByte(tag)

    expect(decryptStudentEmail(`${ver}:${iv}:${tag}:${flippedCt}`, secret)).toBeNull()
    expect(decryptStudentEmail(`${ver}:${iv}:${flippedTag}:${ct}`, secret)).toBeNull()
    expect(decryptStudentEmail(`v2:${iv}:${tag}:${ct}`, secret)).toBeNull()
    expect(decryptStudentEmail('not-a-cipher', secret)).toBeNull()
    expect(decryptStudentEmail(encrypted, 'wrong-secret-' + 'x'.repeat(20))).toBeNull()
  })

  it('uses non-prod fallback secret when env secrets are unset, and fails closed in production', () => {
    vi.stubEnv('NODE_ENV', 'test')
    vi.stubEnv('STUDENT_WORKSPACE_SECRET', '')
    vi.stubEnv('RATE_LIMIT_SALT', '')

    const devSecret = resolveWorkspaceSigningSecret()
    expect(devSecret).toBeTruthy()
    const devEncrypted = encryptStudentEmail('dev@example.test')
    expect(decryptStudentEmail(devEncrypted)).toBe('dev@example.test')

    vi.stubEnv('NODE_ENV', 'production')
    expect(resolveWorkspaceSigningSecret()).toBeNull()
    expect(() => encryptStudentEmail('prod@example.test')).toThrow('student_crypto_unavailable')
    expect(decryptStudentEmail(devEncrypted)).toBeNull()
    expect(() => createUnsubscribeToken('sub-prod')).toThrow('student_crypto_unavailable')
    expect(verifyUnsubscribeToken('Zm9v.invalid')).toBeNull()
  })

  it('creates and verifies HMAC unsubscribe tokens and rejects tampered tokens', () => {
    const secret = 'u'.repeat(32)
    const subject = 'subject_abc_123'
    const token = createUnsubscribeToken(subject, secret)

    expect(verifyUnsubscribeToken(token, secret)).toBe(subject)
    const [payload, sig] = token.split('.')
    const sigBuf = Buffer.from(sig, 'base64url')
    sigBuf[0] ^= 0xff
    const tamperedSig = sigBuf.toString('base64url')
    const tamperedPayload = Buffer.from('subject_evil_999', 'utf8').toString('base64url')

    expect(verifyUnsubscribeToken(`${payload}.${tamperedSig}`, secret)).toBeNull()
    expect(verifyUnsubscribeToken(`${tamperedPayload}.${sig}`, secret)).toBeNull()
    expect(verifyUnsubscribeToken(token, 'other-' + 'z'.repeat(28))).toBeNull()
    expect(verifyUnsubscribeToken('malformed-token', secret)).toBeNull()
  })

  it('creates and verifies signed anon cookies with tamper rejection', () => {
    const secret = 'a'.repeat(32)
    const { anonId, cookieValue } = createSignedAnonId(secret)
    expect(verifySignedAnonCookie(cookieValue, secret)).toBe(anonId)
    expect(verifySignedAnonCookie(`${anonId}.${'A'.repeat(43)}`, secret)).toBeNull()
    expect(verifySignedAnonCookie('tampered', secret)).toBeNull()
  })

  it('renders OTP and reminder emails in all 6 locales with HTML escaping and zero MiniMax/M4 strings', () => {
    const enOtp = renderOtpEmail('en', '12345678')
    const xssPayload = '<script>alert("xss")</script> & University'

    for (const locale of launchLocales) {
      const otp = renderOtpEmail(locale, '<b>87654321</b>')
      expect(otp.subject.trim().length).toBeGreaterThan(0)
      expect(otp.text).toContain('87654321')
      expect(otp.html).toContain('&lt;b&gt;87654321&lt;/b&gt;')
      expect(otp.html).not.toContain('<b>87654321</b>')
      if (locale !== 'en') {
        expect(otp.subject).not.toBe(enOtp.subject)
      }

      const reminder = renderReminderEmail({
        locale,
        programTitle: xssPayload,
        universityName: 'Tsinghua <Test> & Co',
        closesOn: '2027-03-31',
        applyUrl: 'https://yzbm.tsinghua.edu.cn/intlLogin',
        unsubscribeUrl: `${ORIGIN}/api/student/reminders?unsubscribe=tok123`,
      })
      expect(reminder.subject).toContain(xssPayload)
      expect(reminder.html).toContain('&lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt; &amp; University')
      expect(reminder.html).not.toContain('<script>alert')
      expect(reminder.html).toContain('&lt;Test&gt;')

      const unsafeUrlReminder = renderReminderEmail({
        locale,
        programTitle: 'AI Master',
        universityName: 'SJTU',
        closesOn: '2027-04-01',
        applyUrl: 'javascript:alert(1)',
        unsubscribeUrl: 'data:text/html,evil',
      })
      expect(unsafeUrlReminder.html).not.toContain('javascript:alert')
      expect(unsafeUrlReminder.html).not.toContain('data:text/html')

      for (const surface of [otp.subject, otp.text, otp.html, reminder.subject, reminder.text, reminder.html]) {
        expect(surface, `Forbidden vendor leak in ${locale} email`).not.toMatch(FORBIDDEN_BRANDING)
      }
    }
  })
})

// ---------------------------------------------------------------------------
// 2. Session, Carryover, Reminders & GDPR Deletion
// ---------------------------------------------------------------------------

describe('Sprint 2 session, carryover, reminders & GDPR deletion', () => {
  it('loadStudentSession exposes subject alongside session/identity/account', async () => {
    stubWorkspaceEnv(true)
    vi.stubEnv('UPSTASH_REDIS_REST_URL', 'https://redis.example.test')
    vi.stubEnv('UPSTASH_REDIS_REST_TOKEN', 'redis-token')

    const subject = 'a'.repeat(64)
    const generation = 'g'.repeat(43)
    const sessionToken = 't'.repeat(43)

    vi.stubGlobal('fetch', vi.fn<typeof fetch>(async () =>
      Response.json({ result: `${subject}.${generation}` }),
    ))

    const req = new Request(`${ORIGIN}/api/student/session`, {
      headers: { cookie: `studyin-student-session=${sessionToken}` },
    })

    const loaded = await studentAccountModule.loadStudentSession(req)
    expect(loaded).not.toBeNull()
    expect(loaded?.subject).toBe(subject)
    expect(loaded?.generation).toBe(generation)
    expect(loaded?.account).toContain(subject)
  })

  it('GET /api/student/session returns expected shape for anon & authenticated tiers and never exposes raw email', async () => {
    // 1. Degraded mode when workspace storage env vars are unset -> available: false
    stubWorkspaceEnv(true)
    const unavailableRes = await SESSION_GET(new Request(`${ORIGIN}/api/student/session`))
    expect(unavailableRes.status).toBe(200)
    expect(await unavailableRes.json()).toMatchObject({
      available: false,
      authenticated: false,
      tier: 'anon',
    })

    // 2. Configured mode with Upstash Redis -> available: true
    vi.stubEnv('UPSTASH_REDIS_REST_URL', 'https://redis.example.test')
    vi.stubEnv('UPSTASH_REDIS_REST_TOKEN', 'redis-token')
    const secret = process.env.STUDENT_WORKSPACE_SECRET!
    const { anonId, cookieValue } = createSignedAnonId(secret)
    const redisMap = new Map<string, string>([
      [
        `studyinchina:anon:id:${anonId}`,
        JSON.stringify({ unlockedCycleId: 'cycle-1', evalCount: 1, chatCount: 2 }),
      ],
    ])
    vi.stubGlobal('fetch', vi.fn<typeof fetch>(async (_input, init) => {
      const cmd = JSON.parse(String(init?.body ?? '[]')) as string[]
      if (cmd[0] === 'GET') {
        return Response.json({ result: redisMap.get(cmd[1]) ?? null })
      }
      if (cmd[0] === 'SET') {
        redisMap.set(cmd[1], cmd[2])
        return Response.json({ result: 'OK' })
      }
      if (cmd[0] === 'DEL') {
        redisMap.delete(cmd[1])
        return Response.json({ result: 1 })
      }
      return Response.json({ result: null })
    }))

    const anonRes = await SESSION_GET(new Request(`${ORIGIN}/api/student/session`, {
      headers: { cookie: `studyin-anon=${cookieValue}` },
    }))
    expect(anonRes.status).toBe(200)
    expect(anonRes.headers.get('cache-control')).toBe('private, no-store')
    expect(anonRes.headers.get('x-content-type-options')).toBe('nosniff')
    const anonPayload = await anonRes.json()
    expect(anonPayload).toMatchObject({
      available: true,
      authenticated: false,
      tier: 'anon',
      status: 'active',
      remainingFreeEvals: 0,
      anonUnlockedCycleId: 'cycle-1',
      anonChatTurnsUsed: 2,
      unlockedCycleIds: ['cycle-1'],
      playbookSlotsUsed: 0,
      playbookSlotsLimit: 0,
      paidUntil: null,
      upgradeCreditCents: 0,
      reminderOptIn: false,
    })

    // 3. Authenticated Tier 1 with paid order + encrypted email -> never exposes raw email
    const subject = 'sub-session-shape'
    const rawEmail = 'private-student@example.edu'
    testHooks.sessionOverride = {
      session: 'sess-key',
      identity: `${subject}.gen`,
      generation: 'gen',
      account: `studyinchina:student:v1:account:${subject}`,
      challenge: `studyinchina:student:v1:code:${subject}`,
      subject,
    }
    const futureIso = new Date(Date.now() + ENTITLEMENT_DURATION_MS).toISOString()
    await testHooks.ledger!.createOrUpdateOrderFromEvent(
      {
        provider: 'paddle',
        providerEventId: 'evt-t1-shape',
        eventType: 'checkout.completed',
        sku: 'tier1_single_eval',
        subject,
        buyerEmail: rawEmail,
        grossAmountCents: 990,
        currency: 'USD',
        taxAmountCents: 0,
        providerOrderId: 'txn-t1-shape',
        cycleIds: ['cycle-1'],
        expiresAt: futureIso,
      },
      { emailEnc: encryptStudentEmail(rawEmail) },
    )

    const authRes = await SESSION_GET(new Request(`${ORIGIN}/api/student/session`))
    expect(authRes.status).toBe(200)
    const authText = await authRes.text()
    expect(authText).not.toContain(rawEmail)
    const authPayload = JSON.parse(authText)
    expect(authPayload).toMatchObject({
      available: true,
      authenticated: true,
      subject,
      tier: 'tier1_single',
      status: 'active',
      remainingFreeEvals: 3,
      unlockedCycleIds: ['cycle-1'],
      playbookSlotsUsed: 1,
      upgradeCreditCents: 990,
      reminderOptIn: false,
    })
    expect(authPayload.paidUntil).toBeTruthy()
  })

  it('POST /api/student/session sends localized OTP email, merges anon cycle idempotently (cap 3), and clears anon cookie', async () => {
    stubWorkspaceEnv(true)
    vi.stubEnv('UPSTASH_REDIS_REST_URL', 'https://redis.example.test')
    vi.stubEnv('UPSTASH_REDIS_REST_TOKEN', 'redis-token')

    const studentEmail = 'carryover@example.edu'
    const subject = studentAccountModule.studentSubject(studentEmail)
    const redisStore = new Map<string, unknown>()
    const sentEmails: Array<{ subject: string; text: string; html: string }> = []

    vi.stubGlobal('fetch', vi.fn<typeof fetch>(async (input, init) => {
      const url = String(input)
      if (url === 'https://api.resend.com/emails') {
        const body = JSON.parse(String(init?.body ?? '{}')) as { subject: string; text: string; html: string }
        sentEmails.push(body)
        return Response.json({ id: 'email-1' })
      }
      if (url.startsWith('https://redis.example.test')) {
        const cmd = JSON.parse(String(init?.body ?? '[]')) as string[]
        const op = cmd[0]
        if (op === 'GET') {
          return Response.json({ result: (redisStore.get(cmd[1]) as string | undefined) ?? null })
        }
        if (op === 'SET') {
          if (cmd.includes('NX') && redisStore.has(cmd[1])) {
            return Response.json({ result: null })
          }
          redisStore.set(cmd[1], cmd[2])
          return Response.json({ result: 'OK' })
        }
        if (op === 'DEL') {
          redisStore.delete(cmd[1])
          return Response.json({ result: 1 })
        }
        if (op === 'EVAL') {
          const script = cmd[1]
          const numKeys = Number(cmd[2])
          const keys = cmd.slice(3, 3 + numKeys)
          const args = cmd.slice(3 + numKeys)
          if (script.includes("redis.call('HSET', KEYS[1], 'digest'")) {
            redisStore.set(`${keys[0]}:digest`, args[0])
            redisStore.set(`${keys[0]}:browser`, args[1])
            redisStore.set(`${keys[0]}:generation`, '-')
            return Response.json({ result: 1 })
          }
          if (script.includes("local expected = redis.call('HGET', KEYS[1], 'digest')")) {
            const expected = redisStore.get(`${keys[0]}:digest`)
            const browser = redisStore.get(`${keys[0]}:browser`)
            if (!expected || browser !== args[6] || expected !== args[0]) {
              return Response.json({ result: 0 })
            }
            redisStore.set(keys[2], `${args[1]}.${args[2]}`)
            return Response.json({ result: 1 })
          }
        }
      }
      return Response.json({ result: null })
    }))

    // Step 1: request OTP in German ('de')
    const step1Res = await SESSION_POST(new Request(`${ORIGIN}/api/student/session`, {
      method: 'POST',
      headers: { Origin: ORIGIN, 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: studentEmail, turnstileToken: 'tok-valid', locale: 'de' }),
    }))
    expect(step1Res.status).toBe(200)
    expect(sentEmails).toHaveLength(1)
    expect(sentEmails[0].subject).toBe(renderOtpEmail('de', '00000000').subject)
    expect(sentEmails[0].html).not.toMatch(FORBIDDEN_BRANDING)

    const challengeCookie = extractCookiePair(step1Res.headers.get('set-cookie'), 'studyin-student-challenge')
    expect(challengeCookie).toBeTruthy()
    const challengeVal = challengeCookie!.split('=')[1]
    const codeMatch = /\b(\d{8})\b/.exec(sentEmails[0].text)
    expect(codeMatch).not.toBeNull()
    const otpCode = codeMatch![1]
    expect(challengeVal).toBeTruthy()

    // Seed an anon cookie with cycle-1 unlocked
    const { anonId, cookieValue } = createSignedAnonId(process.env.STUDENT_WORKSPACE_SECRET!)
    redisStore.set(`studyinchina:anon:id:${anonId}`, JSON.stringify({
      unlockedCycleId: 'cycle-1',
      evalCount: 1,
      chatCount: 2,
    }))

    // Step 2: verify OTP with anon cookie present -> merges cycle-1 and clears anon cookie
    const step2Res = await SESSION_POST(new Request(`${ORIGIN}/api/student/session`, {
      method: 'POST',
      headers: {
        Origin: ORIGIN,
        'Content-Type': 'application/json',
        Cookie: `${challengeCookie}; studyin-anon=${cookieValue}`,
      },
      body: JSON.stringify({ email: studentEmail, code: otpCode }),
    }))
    expect(step2Res.status).toBe(200)
    expect(await step2Res.json()).toEqual({ state: 'authenticated' })
    const setCookieHeader = step2Res.headers.get('set-cookie') ?? ''
    expect(setCookieHeader).toMatch(/studyin-anon=;.*Max-Age=0/i)
    expect(setCookieHeader).toMatch(/studyin-student-session=/)

    const entAfterFirstLogin = await testHooks.ledger!.getEntitlement(subject)
    expect(entAfterFirstLogin?.evalCycleIds).toEqual(['cycle-1'])
    expect(redisStore.has(`studyinchina:anon:id:${anonId}`)).toBe(false)

    // Idempotent set-union & cap at 3:
    // Already has cycle-1; add cycle-2 and cycle-3 -> total 3; merging cycle-1 again or cycle-4 stays capped at 3
    const { mergeAnonUnlockedCycleIntoSubject } = await import('@/lib/billing/entitlements')
    await mergeAnonUnlockedCycleIntoSubject(subject, 'cycle-1', testHooks.ledger!)
    await mergeAnonUnlockedCycleIntoSubject(subject, 'cycle-2', testHooks.ledger!)
    await mergeAnonUnlockedCycleIntoSubject(subject, 'cycle-3', testHooks.ledger!)
    const capped = await mergeAnonUnlockedCycleIntoSubject(subject, 'cycle-4', testHooks.ledger!)
    expect(capped.evalCycleIds).toEqual(['cycle-1', 'cycle-2', 'cycle-3'])
  })

  it('supports explicit reminder opt-in, RFC 8058 One-Click POST unsubscribe, and GET token unsubscribe', async () => {
    stubWorkspaceEnv(true)
    const subject = 'sub-reminder-1'
    testHooks.sessionOverride = {
      session: 'sess-rem',
      identity: `${subject}.gen`,
      generation: 'gen',
      account: `studyinchina:student:v1:account:${subject}`,
      challenge: `studyinchina:student:v1:code:${subject}`,
      subject,
    }

    // Reject missing consent (consent: false)
    const badConsentRes = await REMINDERS_POST(new Request(`${ORIGIN}/api/student/reminders`, {
      method: 'POST',
      headers: { Origin: ORIGIN, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        consent: false,
        email: 'alerts@example.edu',
        cycleIds: ['cycle-1'],
        locale: 'en',
      }),
    }))
    expect(badConsentRes.status).toBe(400)

    // Explicit opt-in stores AES-256-GCM encrypted email
    const subRes = await REMINDERS_POST(new Request(`${ORIGIN}/api/student/reminders`, {
      method: 'POST',
      headers: { Origin: ORIGIN, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        consent: true,
        email: 'alerts@example.edu',
        cycleIds: ['cycle-1', 'cycle-2', 'cycle-1'],
        locale: 'fr',
      }),
    }))
    expect(subRes.status).toBe(200)
    expect(await subRes.json()).toEqual({
      status: 'subscribed',
      reminderOptIn: true,
      cycleIds: ['cycle-1', 'cycle-2'],
    })

    const storedSub = await testHooks.ledger!.getReminderSubscription(subject)
    expect(storedSub).not.toBeNull()
    expect(storedSub?.emailEnc).toMatch(/^v1:/)
    expect(decryptStudentEmail(storedSub!.emailEnc)).toBe('alerts@example.edu')
    expect(storedSub?.unsubscribedAt).toBeNull()

    // RFC 8058 One-Click POST unsubscribe
    const unsubToken = createUnsubscribeToken(subject)
    const missingOneClick = await REMINDERS_POST(new Request(`${ORIGIN}/api/student/reminders`, {
      method: 'POST',
      headers: { Origin: ORIGIN, 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ unsubscribeToken: unsubToken }).toString(),
    }))
    expect(missingOneClick.status).toBe(400)

    const oneClickRes = await REMINDERS_POST(new Request(`${ORIGIN}/api/student/reminders`, {
      method: 'POST',
      headers: { Origin: ORIGIN, 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        'List-Unsubscribe': 'One-Click',
        unsubscribeToken: unsubToken,
      }).toString(),
    }))
    expect(oneClickRes.status).toBe(200)
    expect(await oneClickRes.json()).toEqual({ status: 'unsubscribed', ok: true })
    const afterOneClick = await testHooks.ledger!.getReminderSubscription(subject)
    expect(afterOneClick?.unsubscribedAt).toBeTruthy()
    expect(afterOneClick?.emailEnc).toBe('')

    // Re-subscribe and test GET ?unsubscribe=<token>
    await REMINDERS_POST(new Request(`${ORIGIN}/api/student/reminders`, {
      method: 'POST',
      headers: { Origin: ORIGIN, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        consent: true,
        email: 'alerts@example.edu',
        cycleIds: ['cycle-1'],
        locale: 'zh',
      }),
    }))

    const badGet = await REMINDERS_GET(new Request(`${ORIGIN}/api/student/reminders?unsubscribe=tampered.token&locale=zh`))
    expect(badGet.status).toBe(400)

    const validGet = await REMINDERS_GET(
      new Request(`${ORIGIN}/api/student/reminders?unsubscribe=${encodeURIComponent(unsubToken)}`),
    )
    expect(validGet.status).toBe(200)
    expect(validGet.headers.get('content-type')).toContain('text/html')
    const html = await validGet.text()
    expect(html).toContain('已退订')
    expect(html).not.toMatch(FORBIDDEN_BRANDING)

    const afterGet = await testHooks.ledger!.getReminderSubscription(subject)
    expect(afterGet?.unsubscribedAt).toBeTruthy()
    expect(afterGet?.emailEnc).toBe('')
  })

  it('DELETE /api/student/workspace purges PII/reminders, pseudonymizes orders, and supports legacy { account } sessions', async () => {
    stubWorkspaceEnv(true)
    vi.stubEnv('UPSTASH_REDIS_REST_URL', 'https://redis.example.test')
    vi.stubEnv('UPSTASH_REDIS_REST_TOKEN', 'redis-token')
    vi.stubGlobal('fetch', vi.fn<typeof fetch>(async () => Response.json({ result: 1 })))

    const subject = 'sub-gdpr-delete'
    const buyerEmail = 'gdpr-erase@example.edu'
    const encrypted = encryptStudentEmail(buyerEmail)

    testHooks.sessionOverride = {
      session: 'sess-del',
      identity: `${subject}.gen`,
      generation: 'gen',
      account: `studyinchina:student:v1:account:${subject}`,
      challenge: `studyinchina:student:v1:code:${subject}`,
      subject,
    }
    testHooks.deleteWorkspaceOverride = async () => 1

    const { order } = await testHooks.ledger!.createOrUpdateOrderFromEvent(
      {
        provider: 'paddle',
        providerEventId: 'evt-del-1',
        eventType: 'checkout.completed',
        sku: 'tier1_single_eval',
        subject,
        buyerEmail,
        grossAmountCents: 990,
        currency: 'USD',
        taxAmountCents: 0,
        providerOrderId: 'txn-del-1',
        cycleIds: ['cycle-1'],
      },
      { emailEnc: encrypted },
    )
    await testHooks.ledger!.upsertReminderSubscription({
      subject,
      emailEnc: encrypted,
      locale: 'en',
      cycleIds: ['cycle-1'],
      unsubscribedAt: null,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    })

    const delRes = await WORKSPACE_DELETE(new Request(`${ORIGIN}/api/student/workspace`, {
      method: 'DELETE',
      headers: { Origin: ORIGIN },
    }))
    expect(delRes.status).toBe(200)
    expect(await delRes.json()).toEqual({ state: 'deleted' })
    expect(delRes.headers.get('set-cookie')).toMatch(/Max-Age=0/i)

    expect(await testHooks.ledger!.getEntitlement(subject)).toBeNull()
    expect(await testHooks.ledger!.getReminderSubscription(subject)).toBeNull()
    expect(await testHooks.ledger!.listOrdersBySubject(subject)).toEqual([])

    const retainedOrder = await testHooks.ledger!.findOrderById(order.id)
    expect(retainedOrder).not.toBeNull()
    expect(retainedOrder?.subject).toMatch(/^deleted_[a-f0-9]{16}$/)
    expect(retainedOrder?.buyerEmail).toBeNull()
    expect(retainedOrder?.emailEnc).toBeNull()
    expect(retainedOrder?.grossAmountCents).toBe(990)

    // Backward compatibility when session.subject is absent ({ account: 'student-a' })
    testHooks.sessionOverride = {
      session: 'sess-legacy',
      identity: 'legacy.gen',
      generation: 'gen',
      account: 'student-a',
      challenge: 'code-legacy',
    }
    await testHooks.ledger!.createOrUpdateOrderFromEvent({
      provider: 'paddle',
      providerEventId: 'evt-legacy-del',
      eventType: 'checkout.completed',
      sku: 'tier1_single_eval',
      subject: 'student-a',
      buyerEmail: 'legacy@example.edu',
      grossAmountCents: 990,
      currency: 'USD',
      taxAmountCents: 0,
      providerOrderId: 'txn-legacy-del',
      cycleIds: ['cycle-2'],
    })

    const legacyDelRes = await WORKSPACE_DELETE(new Request(`${ORIGIN}/api/student/workspace`, {
      method: 'DELETE',
      headers: { Origin: ORIGIN },
    }))
    expect(legacyDelRes.status).toBe(200)
    expect(await testHooks.ledger!.listOrdersBySubject('student-a')).toEqual([])
    const legacyOrder = await testHooks.ledger!.findOrderByProviderOrderId('txn-legacy-del')
    expect(legacyOrder?.subject).toBe(ledgerModule.pseudonymizedSubjectId('student-a'))
    expect(legacyOrder?.buyerEmail).toBeNull()
  })
})

// ---------------------------------------------------------------------------
// 3. 1+2+Tier1/2 Quota Gate on /api/cv-program-fit (evaluate AND chat)
// ---------------------------------------------------------------------------

describe('Sprint 2 1+2+Tier1/2 quota gate on /api/cv-program-fit', () => {
  beforeEach(() => {
    stubWorkspaceEnv(true)
    vi.stubEnv('CV_MINIMAX_API_KEY', 'synthetic-key')
    vi.stubGlobal('fetch', makeMiniMaxFetchMock())
  })

  it('enforces anonymous 1 cycle (1 eval + 4 chat turns) and blocks 2nd cycle or 5th chat with 402 otp_required', async () => {
    const ip = '198.51.100.21'
    const eval1 = await FIT_POST(makeFitRequest({
      action: 'evaluate',
      locale: 'en',
      cycleId: 'cycle-1',
      consent: true,
      profile: baseProfile,
    }, { ip }))
    expect(eval1.status).toBe(200)
    const anonCookie = extractCookiePair(eval1.headers.get('set-cookie'), 'studyin-anon')
    expect(anonCookie).toBeTruthy()

    // 4 chat turns allowed on cycle-1
    for (let turn = 1; turn <= 4; turn += 1) {
      const chatRes = await FIT_POST(makeFitRequest({
        action: 'chat',
        locale: 'en',
        cycleId: 'cycle-1',
        consent: true,
        profile: baseProfile,
        message: `Question ${turn} about scholarship`,
      }, { cookie: anonCookie!, ip }))
      expect(chatRes.status).toBe(200)
    }

    // 5th chat turn on same cycle -> 402 otp_required
    const chat5 = await FIT_POST(makeFitRequest({
      action: 'chat',
      locale: 'en',
      cycleId: 'cycle-1',
      consent: true,
      profile: baseProfile,
      message: 'Question 5 exceeds limit',
    }, { cookie: anonCookie!, ip }))
    expect(chat5.status).toBe(402)
    expect(await chat5.json()).toMatchObject({ error: 'otp_required', code: 'otp_required', unlockedCycleId: 'cycle-1' })

    // 2nd distinct cycle evaluate -> 402 otp_required
    const evalCycle2 = await FIT_POST(makeFitRequest({
      action: 'evaluate',
      locale: 'en',
      cycleId: 'cycle-2',
      consent: true,
      profile: baseProfile,
    }, { cookie: anonCookie!, ip }))
    expect(evalCycle2.status).toBe(402)
    expect(await evalCycle2.json()).toMatchObject({ error: 'otp_required', code: 'otp_required', unlockedCycleId: 'cycle-1' })

    // 2nd distinct cycle chat (even on a fresh anon session with 0 chats used) -> 402 otp_required
    const ip2 = '198.51.100.22'
    const freshEval = await FIT_POST(makeFitRequest({
      action: 'evaluate',
      locale: 'en',
      cycleId: 'cycle-1',
      consent: true,
      profile: baseProfile,
    }, { ip: ip2 }))
    expect(freshEval.status).toBe(200)
    const freshCookie = extractCookiePair(freshEval.headers.get('set-cookie'), 'studyin-anon')!

    const chatCycle2 = await FIT_POST(makeFitRequest({
      action: 'chat',
      locale: 'en',
      cycleId: 'cycle-2',
      consent: true,
      profile: baseProfile,
      message: 'Trying to chat on a 2nd cycle anonymously',
    }, { cookie: freshCookie, ip: ip2 }))
    expect(chatCycle2.status).toBe(402)
    expect(await chatCycle2.json()).toMatchObject({ error: 'otp_required', code: 'otp_required', unlockedCycleId: 'cycle-1' })
  })

  it('prevents cookie-replay and cookie-drop bypasses for anonymous users', async () => {
    // Cookie-replay: capture initial cookie, consume 4 chats, replay initial cookie -> still blocked on 5th
    const replayIp = '198.51.100.31'
    const firstRes = await FIT_POST(makeFitRequest({
      action: 'evaluate',
      locale: 'en',
      cycleId: 'cycle-1',
      consent: true,
      profile: baseProfile,
    }, { ip: replayIp }))
    expect(firstRes.status).toBe(200)
    const capturedCookie = extractCookiePair(firstRes.headers.get('set-cookie'), 'studyin-anon')!

    for (let i = 1; i <= 4; i += 1) {
      const res = await FIT_POST(makeFitRequest({
        action: 'chat',
        locale: 'en',
        cycleId: 'cycle-1',
        consent: true,
        profile: baseProfile,
        message: `Replay test turn ${i}`,
      }, { cookie: capturedCookie, ip: replayIp }))
      expect(res.status).toBe(200)
    }

    // Replaying exact same captured cookie cannot grant a 5th chat turn or 2nd eval
    const replayBlockedChat = await FIT_POST(makeFitRequest({
      action: 'chat',
      locale: 'en',
      cycleId: 'cycle-1',
      consent: true,
      profile: baseProfile,
      message: 'Replayed cookie 5th turn',
    }, { cookie: capturedCookie, ip: replayIp }))
    expect(replayBlockedChat.status).toBe(402)
    expect(await replayBlockedChat.json()).toMatchObject({ code: 'otp_required' })

    // Cookie-drop: omit Cookie header across requests from same IP -> 2nd distinct cycle blocked
    const dropIp = '198.51.100.32'
    const dropReq1 = await FIT_POST(makeFitRequest({
      action: 'evaluate',
      locale: 'en',
      cycleId: 'cycle-1',
      consent: true,
      profile: baseProfile,
    }, { ip: dropIp }))
    expect(dropReq1.status).toBe(200)

    const dropReq2Eval = await FIT_POST(makeFitRequest({
      action: 'evaluate',
      locale: 'en',
      cycleId: 'cycle-2',
      consent: true,
      profile: baseProfile,
    }, { ip: dropIp }))
    expect(dropReq2Eval.status).toBe(402)
    expect(await dropReq2Eval.json()).toMatchObject({ code: 'otp_required', unlockedCycleId: 'cycle-1' })

    const dropReq2Chat = await FIT_POST(makeFitRequest({
      action: 'chat',
      locale: 'en',
      cycleId: 'cycle-2',
      consent: true,
      profile: baseProfile,
      message: 'Cookie-less chat on 2nd cycle',
    }, { ip: dropIp }))
    expect(dropReq2Chat.status).toBe(402)
    expect(await dropReq2Chat.json()).toMatchObject({ code: 'otp_required', unlockedCycleId: 'cycle-1' })
  })

  it('prevents cookie-drop chat bypass on the same cycle (4 chats total, never 8)', async () => {
    const ip = '198.51.100.33'
    const evalRes = await FIT_POST(makeFitRequest({
      action: 'evaluate',
      locale: 'en',
      cycleId: 'cycle-1',
      consent: true,
      profile: baseProfile,
    }, { ip }))
    expect(evalRes.status).toBe(200)
    const anonCookie = extractCookiePair(evalRes.headers.get('set-cookie'), 'studyin-anon')!
    expect(anonCookie).toBeTruthy()

    for (let turn = 1; turn <= 4; turn += 1) {
      const chatRes = await FIT_POST(makeFitRequest({
        action: 'chat',
        locale: 'en',
        cycleId: 'cycle-1',
        consent: true,
        profile: baseProfile,
        message: `Cookie chat turn ${turn}`,
      }, { cookie: anonCookie, ip }))
      expect(chatRes.status).toBe(200)
    }

    // 5th chat on the same cycle without Cookie header from the same IP must be blocked (402 otp_required)
    const droppedCookieChat5 = await FIT_POST(makeFitRequest({
      action: 'chat',
      locale: 'en',
      cycleId: 'cycle-1',
      consent: true,
      profile: baseProfile,
      message: 'Cookie-dropped 5th chat on same cycle',
    }, { ip }))
    expect(droppedCookieChat5.status).toBe(402)
    expect(await droppedCookieChat5.json()).toMatchObject({
      error: 'otp_required',
      code: 'otp_required',
      unlockedCycleId: 'cycle-1',
    })
  })

  it('prevents concurrent quota races across anon evaluates, anon chats, and otp_free evaluates', async () => {
    // 1. 5 concurrent anon evaluate requests across 5 distinct cycles from same IP -> 1x 200, 4x 402
    const raceIpEval = '198.51.100.41'
    const anonEvalResults = await Promise.all(
      ['cycle-1', 'cycle-2', 'cycle-3', 'cycle-4', 'cycle-5'].map(cycleId =>
        FIT_POST(makeFitRequest({
          action: 'evaluate',
          locale: 'en',
          cycleId,
          consent: true,
          profile: baseProfile,
        }, { ip: raceIpEval })),
      ),
    )
    const anonEvalStatuses = anonEvalResults.map(res => res.status)
    expect(anonEvalStatuses.filter(status => status === 200)).toHaveLength(1)
    expect(anonEvalStatuses.filter(status => status === 402)).toHaveLength(4)

    // 2. 8 concurrent anon chat requests on cycle-1 with the same studyin-anon cookie -> <=4x 200, rest 402
    const raceIpChat = '198.51.100.42'
    const initEval = await FIT_POST(makeFitRequest({
      action: 'evaluate',
      locale: 'en',
      cycleId: 'cycle-1',
      consent: true,
      profile: baseProfile,
    }, { ip: raceIpChat }))
    expect(initEval.status).toBe(200)
    const sharedCookie = extractCookiePair(initEval.headers.get('set-cookie'), 'studyin-anon')!

    const anonChatResults = await Promise.all(
      Array.from({ length: 8 }, (_, idx) =>
        FIT_POST(makeFitRequest({
          action: 'chat',
          locale: 'en',
          cycleId: 'cycle-1',
          consent: true,
          profile: baseProfile,
          message: `Concurrent anon chat ${idx + 1}`,
        }, { cookie: sharedCookie, ip: raceIpChat })),
      ),
    )
    const anonChat200Count = anonChatResults.filter(res => res.status === 200).length
    const anonChat402Count = anonChatResults.filter(res => res.status === 402).length
    expect(anonChat200Count).toBeLessThanOrEqual(4)
    expect(anonChat200Count).toBe(4)
    expect(anonChat402Count).toBe(4)

    // 3. 5 concurrent otp_free evaluate requests across 5 distinct cycles -> 3x 200, 2x 402
    const subject = 'sub-otp-race'
    testHooks.sessionOverride = {
      session: 'sess-otp-race',
      identity: `${subject}.gen`,
      generation: 'gen',
      account: `studyinchina:student:v1:account:${subject}`,
      challenge: `studyinchina:student:v1:code:${subject}`,
      subject,
    }
    const otpEvalResults = await Promise.all(
      ['cycle-1', 'cycle-2', 'cycle-3', 'cycle-4', 'cycle-5'].map(cycleId =>
        FIT_POST(makeFitRequest({
          action: 'evaluate',
          locale: 'en',
          cycleId,
          consent: true,
          profile: baseProfile,
        })),
      ),
    )
    const otpEvalStatuses = otpEvalResults.map(res => res.status)
    expect(otpEvalStatuses.filter(status => status === 200)).toHaveLength(3)
    expect(otpEvalStatuses.filter(status => status === 402)).toHaveLength(2)
  })

  it('enforces OTP Free 3 lifetime free cycles (including carried-over anon cycle) and 402 upgrade_required on 4th cycle', async () => {
    const subject = 'sub-otp-free'
    testHooks.sessionOverride = {
      session: 'sess-otp',
      identity: `${subject}.gen`,
      generation: 'gen',
      account: `studyinchina:student:v1:account:${subject}`,
      challenge: `studyinchina:student:v1:code:${subject}`,
      subject,
    }

    // Carry over 1 anon cycle into OTP account
    const { mergeAnonUnlockedCycleIntoSubject } = await import('@/lib/billing/entitlements')
    await mergeAnonUnlockedCycleIntoSubject(subject, 'cycle-1', testHooks.ledger!)

    // Cycle 2 and Cycle 3 allowed (total 3 lifetime cycles)
    for (const cycleId of ['cycle-2', 'cycle-3']) {
      const ev = await FIT_POST(makeFitRequest({
        action: 'evaluate',
        locale: 'en',
        cycleId,
        consent: true,
        profile: baseProfile,
      }))
      expect(ev.status).toBe(200)

      for (let turn = 1; turn <= 4; turn += 1) {
        const ch = await FIT_POST(makeFitRequest({
          action: 'chat',
          locale: 'en',
          cycleId,
          consent: true,
          profile: baseProfile,
          message: `Turn ${turn}`,
        }))
        expect(ch.status).toBe(200)
      }

      const ch5 = await FIT_POST(makeFitRequest({
        action: 'chat',
        locale: 'en',
        cycleId,
        consent: true,
        profile: baseProfile,
        message: 'Turn 5',
      }))
      expect(ch5.status).toBe(402)
      expect(await ch5.json()).toMatchObject({ error: 'upgrade_required', code: 'upgrade_required', tier: 'otp_free' })
    }

    // 4th distinct cycle returns 402 upgrade_required for both evaluate and chat
    const eval4 = await FIT_POST(makeFitRequest({
      action: 'evaluate',
      locale: 'en',
      cycleId: 'cycle-4',
      consent: true,
      profile: baseProfile,
    }))
    expect(eval4.status).toBe(402)
    expect(await eval4.json()).toMatchObject({ error: 'upgrade_required', code: 'upgrade_required', tier: 'otp_free', remainingFree: 0 })

    const chat4 = await FIT_POST(makeFitRequest({
      action: 'chat',
      locale: 'en',
      cycleId: 'cycle-4',
      consent: true,
      profile: baseProfile,
      message: 'Chat on 4th cycle',
    }))
    expect(chat4.status).toBe(402)
    expect(await chat4.json()).toMatchObject({ error: 'upgrade_required', code: 'upgrade_required', tier: 'otp_free', remainingFree: 0 })
  })

  it('allows unlimited evaluate & chat on Tier 1 unlocked cycle while falling back on other cycles', async () => {
    const subject = 'sub-tier1'
    testHooks.sessionOverride = {
      session: 'sess-t1',
      identity: `${subject}.gen`,
      generation: 'gen',
      account: `studyinchina:student:v1:account:${subject}`,
      challenge: `studyinchina:student:v1:code:${subject}`,
      subject,
    }
    await testHooks.ledger!.createOrUpdateOrderFromEvent({
      provider: 'paddle',
      providerEventId: 'evt-t1-quota',
      eventType: 'checkout.completed',
      sku: 'tier1_single_eval',
      subject,
      buyerEmail: 't1@example.edu',
      grossAmountCents: 990,
      currency: 'USD',
      taxAmountCents: 0,
      providerOrderId: 'txn-t1-quota',
      cycleIds: ['cycle-1'],
      expiresAt: new Date(Date.now() + ENTITLEMENT_DURATION_MS).toISOString(),
    })

    // Unlimited evaluates & chats (>4) on unlocked cycle-1
    for (let i = 0; i < 3; i += 1) {
      const ev = await FIT_POST(makeFitRequest({
        action: 'evaluate',
        locale: 'en',
        cycleId: 'cycle-1',
        consent: true,
        profile: baseProfile,
      }))
      expect(ev.status).toBe(200)
    }
    for (let turn = 1; turn <= 6; turn += 1) {
      const ch = await FIT_POST(makeFitRequest({
        action: 'chat',
        locale: 'en',
        cycleId: 'cycle-1',
        consent: true,
        profile: baseProfile,
        message: `Tier 1 unlimited chat ${turn}`,
      }))
      expect(ch.status).toBe(200)
    }

    // Other cycles consume remaining 3 free slots, then 4th non-unlocked cycle returns 402 upgrade_required with unusedCreditCents
    for (const c of ['cycle-2', 'cycle-3', 'cycle-4']) {
      const ev = await FIT_POST(makeFitRequest({
        action: 'evaluate',
        locale: 'en',
        cycleId: c,
        consent: true,
        profile: baseProfile,
      }))
      expect(ev.status).toBe(200)
    }
    const overFree = await FIT_POST(makeFitRequest({
      action: 'evaluate',
      locale: 'en',
      cycleId: 'cycle-5',
      consent: true,
      profile: baseProfile,
    }))
    expect(overFree.status).toBe(402)
    expect(await overFree.json()).toMatchObject({
      error: 'upgrade_required',
      code: 'upgrade_required',
      tier: 'tier1_single',
      upgradeEligible: true,
      unusedCreditCents: 990,
    })
  })

  it('enforces Tier 2 caps (5 playbookCycleIds, 20 deep evals, unlimited seasonal chats)', async () => {
    const subject = 'sub-tier2'
    testHooks.sessionOverride = {
      session: 'sess-t2',
      identity: `${subject}.gen`,
      generation: 'gen',
      account: `studyinchina:student:v1:account:${subject}`,
      challenge: `studyinchina:student:v1:code:${subject}`,
      subject,
    }
    await testHooks.ledger!.createOrUpdateOrderFromEvent({
      provider: 'paddle',
      providerEventId: 'evt-t2-quota',
      eventType: 'checkout.completed',
      sku: 'tier2_season_pass',
      subject,
      buyerEmail: 't2@example.edu',
      grossAmountCents: 2900,
      currency: 'USD',
      taxAmountCents: 0,
      providerOrderId: 'txn-t2-quota',
      cycleIds: [],
      expiresAt: new Date(Date.now() + ENTITLEMENT_DURATION_MS).toISOString(),
    })

    // Use 5 distinct playbookCycleIds across 20 evaluations (4 evals per cycle = 20)
    const fiveCycles = ['cycle-1', 'cycle-2', 'cycle-3', 'cycle-4', 'cycle-5']
    for (let round = 0; round < 4; round += 1) {
      for (const cycleId of fiveCycles) {
        const res = await FIT_POST(makeFitRequest({
          action: 'evaluate',
          locale: 'en',
          cycleId,
          consent: true,
          profile: baseProfile,
        }))
        expect(res.status).toBe(200)
      }
    }

    // 6th distinct cycle -> 402 playbook_slots_full (checked on both evaluate and chat)
    const eval6th = await FIT_POST(makeFitRequest({
      action: 'evaluate',
      locale: 'en',
      cycleId: 'cycle-6',
      consent: true,
      profile: baseProfile,
    }))
    expect(eval6th.status).toBe(402)
    expect(await eval6th.json()).toMatchObject({
      error: 'playbook_slots_full',
      code: 'playbook_slots_full',
      slotsUsed: 5,
      slotsLimit: 5,
    })

    const chat6th = await FIT_POST(makeFitRequest({
      action: 'chat',
      locale: 'en',
      cycleId: 'cycle-6',
      consent: true,
      profile: baseProfile,
      message: 'Attempting 6th playbook slot via chat',
    }))
    expect(chat6th.status).toBe(402)
    expect(await chat6th.json()).toMatchObject({
      error: 'playbook_slots_full',
      code: 'playbook_slots_full',
    })

    // 21st deep evaluation on an existing playbook slot -> 402 season_eval_cap_reached
    const eval21 = await FIT_POST(makeFitRequest({
      action: 'evaluate',
      locale: 'en',
      cycleId: 'cycle-1',
      consent: true,
      profile: baseProfile,
    }))
    expect(eval21.status).toBe(402)
    expect(await eval21.json()).toMatchObject({
      error: 'season_eval_cap_reached',
      code: 'season_eval_cap_reached',
    })

    // Unlimited seasonal follow-up chats still allowed on unlocked playbook cycles even after 20 evals
    for (let turn = 1; turn <= 10; turn += 1) {
      const ch = await FIT_POST(makeFitRequest({
        action: 'chat',
        locale: 'en',
        cycleId: 'cycle-1',
        consent: true,
        profile: baseProfile,
        message: `Seasonal follow-up turn ${turn}`,
      }))
      expect(ch.status).toBe(200)
    }
  })

  it('returns 402 clawback_suspended when status is suspended_clawback', async () => {
    const subject = 'sub-clawback'
    testHooks.sessionOverride = {
      session: 'sess-claw',
      identity: `${subject}.gen`,
      generation: 'gen',
      account: `studyinchina:student:v1:account:${subject}`,
      challenge: `studyinchina:student:v1:code:${subject}`,
      subject,
    }
    await testHooks.ledger!.upsertEntitlement({
      ...ledgerModule.createDefaultEntitlement(subject),
      tier: 'tier2_season',
      status: 'suspended_clawback',
      paidUntil: new Date(Date.now() + ENTITLEMENT_DURATION_MS).toISOString(),
    })

    const evalBlocked = await FIT_POST(makeFitRequest({
      action: 'evaluate',
      locale: 'en',
      cycleId: 'cycle-1',
      consent: true,
      profile: baseProfile,
    }))
    expect(evalBlocked.status).toBe(402)
    expect(await evalBlocked.json()).toEqual({ error: 'clawback_suspended', code: 'clawback_suspended' })

    const chatBlocked = await FIT_POST(makeFitRequest({
      action: 'chat',
      locale: 'en',
      cycleId: 'cycle-1',
      consent: true,
      profile: baseProfile,
      message: 'Should be blocked by clawback',
    }))
    expect(chatBlocked.status).toBe(402)
    expect(await chatBlocked.json()).toEqual({ error: 'clawback_suspended', code: 'clawback_suspended' })
  })
})

// ---------------------------------------------------------------------------
// 4. Playbook Drafts & Branding Scan
// ---------------------------------------------------------------------------

describe('Sprint 2 Playbook Drafts & 6-locale branding scan', () => {
  beforeEach(() => {
    stubWorkspaceEnv(true)
    vi.stubEnv('CV_MINIMAX_API_KEY', '')
  })

  function makeDraftRequest(body: Record<string, unknown>) {
    return new Request(`${ORIGIN}/api/playbook/drafts`, {
      method: 'POST',
      headers: { Origin: ORIGIN, 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    })
  }

  it('enforces 401 anon, 402 otp_free/unmatched Tier 1, and 200 Tier 1/Tier 2 CV-grounded drafts with zero MiniMax/M4', async () => {
    const payload = {
      locale: 'en',
      cycleId: 'cycle-1',
      draftKind: 'personal_statement',
      profile: baseProfile,
      excerpt: 'BSc Computer Science, GPA 3.8/4.0, published distributed consensus workshop paper.',
      supplementaryNotes: ['Holds Canadian passport', 'IELTS 7.0 valid through 2028'],
    }

    // Anon -> 401
    testHooks.sessionOverride = null
    const anonRes = await PLAYBOOK_DRAFTS_POST(makeDraftRequest(payload))
    expect(anonRes.status).toBe(401)

    // OTP Free -> 402
    const otpSub = 'sub-draft-otp'
    testHooks.sessionOverride = {
      session: 's1',
      identity: `${otpSub}.g`,
      generation: 'g',
      account: `acc:${otpSub}`,
      challenge: `ch:${otpSub}`,
      subject: otpSub,
    }
    const otpRes = await PLAYBOOK_DRAFTS_POST(makeDraftRequest(payload))
    expect(otpRes.status).toBe(402)
    expect(await otpRes.json()).toMatchObject({ error: 'upgrade_required', code: 'upgrade_required', tier: 'otp_free' })

    // Tier 1 matching cycle -> 200; non-matching cycle -> 402
    const t1Sub = 'sub-draft-t1'
    testHooks.sessionOverride = {
      session: 's2',
      identity: `${t1Sub}.g`,
      generation: 'g',
      account: `acc:${t1Sub}`,
      challenge: `ch:${t1Sub}`,
      subject: t1Sub,
    }
    await testHooks.ledger!.createOrUpdateOrderFromEvent({
      provider: 'paddle',
      providerEventId: 'evt-draft-t1',
      eventType: 'checkout.completed',
      sku: 'tier1_single_eval',
      subject: t1Sub,
      buyerEmail: 'draft-t1@example.edu',
      grossAmountCents: 990,
      currency: 'USD',
      taxAmountCents: 0,
      providerOrderId: 'txn-draft-t1',
      cycleIds: ['cycle-1'],
      expiresAt: new Date(Date.now() + ENTITLEMENT_DURATION_MS).toISOString(),
    })

    const t1WrongCycle = await PLAYBOOK_DRAFTS_POST(makeDraftRequest({ ...payload, cycleId: 'cycle-2' }))
    expect(t1WrongCycle.status).toBe(402)
    expect(await t1WrongCycle.json()).toMatchObject({ error: 'upgrade_required', tier: 'tier1_single', upgradeEligible: true })

    const t1Ok = await PLAYBOOK_DRAFTS_POST(makeDraftRequest(payload))
    expect(t1Ok.status).toBe(200)
    const t1Json = await t1Ok.json()
    expect(t1Json.draft.kind).toBe('personal_statement')
    expect(t1Json.draft.sections.length).toBeGreaterThanOrEqual(3)
    expect(t1Json.draft.disclaimer.trim().length).toBeGreaterThan(0)
    const joinedT1 = JSON.stringify(t1Json)
    expect(joinedT1).toContain('Tsinghua University')
    expect(joinedT1).toContain('distributed systems')
    expect(joinedT1).not.toMatch(FORBIDDEN_BRANDING)

    // Tier 2 across study_plan and supervisor_email in multiple locales
    const t2Sub = 'sub-draft-t2'
    testHooks.sessionOverride = {
      session: 's3',
      identity: `${t2Sub}.g`,
      generation: 'g',
      account: `acc:${t2Sub}`,
      challenge: `ch:${t2Sub}`,
      subject: t2Sub,
    }
    await testHooks.ledger!.createOrUpdateOrderFromEvent({
      provider: 'paddle',
      providerEventId: 'evt-draft-t2',
      eventType: 'checkout.completed',
      sku: 'tier2_season_pass',
      subject: t2Sub,
      buyerEmail: 'draft-t2@example.edu',
      grossAmountCents: 2900,
      currency: 'USD',
      taxAmountCents: 0,
      providerOrderId: 'txn-draft-t2',
      cycleIds: [],
      expiresAt: new Date(Date.now() + ENTITLEMENT_DURATION_MS).toISOString(),
    })

    for (const draftKind of ['study_plan', 'supervisor_email'] as const) {
      const res = await PLAYBOOK_DRAFTS_POST(makeDraftRequest({
        ...payload,
        locale: 'es',
        cycleId: 'cycle-2',
        draftKind,
      }))
      expect(res.status).toBe(200)
      const json = await res.json()
      expect(json.draft.kind).toBe(draftKind)
      expect(json.draft.sections.length).toBeGreaterThanOrEqual(3)
      expect(JSON.stringify(json)).not.toMatch(FORBIDDEN_BRANDING)
    }
  })

  it('scans reality-checks, privacy copy, billing-playbook copy, and student emails across all 6 locales for zero MiniMax/M4', () => {
    const cityEntries = Object.values(CITY_REALITY_CHECKS)
    const uniEntries = Object.values(UNIVERSITY_REALITY_CHECKS)
    expect(cityEntries.length).toBeGreaterThan(0)
    expect(uniEntries.length).toBeGreaterThan(0)

    for (const entry of [...cityEntries, ...uniEntries]) {
      for (const locale of launchLocales) {
        const texts = [
          entry.monthlyLivingCostCny.breakdown[locale],
          entry.dormReality.summary[locale],
          entry.headlineWatchOut[locale],
          entry.tier2Insights.dormBookingWindow[locale],
          entry.tier2Insights.supervisorOutreachNorms[locale],
          entry.tier2Insights.scholarshipRenewalTrap[locale],
          entry.tier2Insights.adminBottlenecks[locale],
        ]
        for (const text of texts) {
          expect(typeof text, `${entry.slug}:${locale} reality check text should be defined`).toBe('string')
          expect((text ?? '').trim().length, `${entry.slug}:${locale} reality check text should be non-empty`).toBeGreaterThan(0)
          expect(text ?? '', `${entry.slug}:${locale} reality check leaked vendor brand`).not.toMatch(FORBIDDEN_BRANDING)
        }
      }
    }

    for (const locale of launchLocales) {
      const privacyEntries = [
        ...collectStrings(studentWorkspacePrivacy(locale)),
        ...collectStrings(studentBillingAndReminderPrivacy(locale)),
        ...collectStrings(getBillingPlaybookCopy(locale)),
      ]
      for (const { path: fieldPath, text } of privacyEntries) {
        expect(text.trim().length, `${locale}:${fieldPath} should be non-empty`).toBeGreaterThan(0)
        expect(text, `${locale}:${fieldPath} leaked MiniMax/M4`).not.toMatch(FORBIDDEN_BRANDING)
      }
    }
  })
})

// ---------------------------------------------------------------------------
// 5. StudentWorkspace Session-Change Refresh Regression (jsdom)
// ---------------------------------------------------------------------------

describe('StudentWorkspace session-change refresh regression', () => {
  it('refreshes and renders authenticated controls on studycn:student-session-changed without unmounting', async () => {
    let workspacePayload: Record<string, unknown> = {
      available: true,
      siteKey: 'turnstile-site-key',
      workspace: null,
    }

    const fetchMock = vi.fn<typeof fetch>(async input => {
      const url = typeof input === 'string' ? input : input instanceof URL ? input.toString() : input.url
      if (url === '/api/student/workspace') {
        return Response.json(workspacePayload)
      }
      return Response.json({}, { status: 404 })
    })
    vi.stubGlobal('fetch', fetchMock)

    const onRestore = vi.fn()
    const { container } = render(
      React.createElement(StudentWorkspace, {
        locale: 'en',
        enabled: true,
        confirmed: baseProfile,
        onRestore,
      }),
    )

    const detailsEl = container.querySelector('details')
    expect(detailsEl).not.toBeNull()
    expect(detailsEl!.open).toBe(false)

    // Open <details> to hydrate initial unauthenticated workspace state
    detailsEl!.open = true
    fireEvent(detailsEl!, new Event('toggle'))

    await waitFor(() => {
      expect(screen.getByLabelText('Email address')).toBeInTheDocument()
    })
    expect(screen.queryByRole('button', { name: 'Sign out' })).not.toBeInTheDocument()
    expect(fetchMock).toHaveBeenCalledTimes(1)

    // Switch mocked GET /api/student/workspace response to authenticated workspace and emit event
    workspacePayload = {
      available: true,
      siteKey: 'turnstile-site-key',
      workspace: { revision: 1, favorites: [], preferences: {} },
    }

    await act(async () => {
      window.dispatchEvent(new Event('studycn:student-session-changed'))
    })

    await waitFor(() => {
      expect(screen.getByRole('button', { name: 'Sign out' })).toBeInTheDocument()
    })
    expect(screen.getByRole('button', { name: 'Restore from the cloud' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Save this device/i })).toBeInTheDocument()

    // Confirm the <details> element stayed mounted & open (never unmounted)
    expect(container.querySelector('details')).toBe(detailsEl)
    expect(detailsEl!.open).toBe(true)
    expect(fetchMock).toHaveBeenCalledTimes(2)
  })
})
