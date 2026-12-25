import { z } from 'zod'
import type { LaunchLocale } from '@/i18n/config'
import { getEntitlements, computeUpgradeQuote, mergeAnonUnlockedCycleIntoSubject } from '@/lib/billing/entitlements'
import { getDurableLedger } from '@/lib/billing/ledger'
import { OTP_FREE_EVAL_LIMIT } from '@/lib/billing/types'
import {
  consumeFeedbackRateLimit, getClientIp, hashClientIp, interactiveChallengeSiteKey, isInteractiveTurnstileRequired,
  readFeedbackJson, verifyTurnstileToken,
} from '@/lib/feedback'
import {
  clearAnonCookie, clearAnonQuotaState, endStudentSession, getAnonQuotaState, loadStudentSession,
  readAnonCookieValue, sendStudentCode, studentReply, studentSubject, studentWorkspaceConfigured,
  studentWorkspaceOrigin, verifyStudentCode, writeStudentCookie,
} from '@/lib/student-account'
import { verifySignedAnonCookie } from '@/lib/student-crypto'

export const runtime = 'nodejs'
export const maxDuration = 30

const email = z.string().trim().max(254).email().transform(value => value.toLowerCase())
const localeSchema = z.enum(['en', 'zh', 'ru', 'de', 'fr', 'es'])
const sessionRequest = z.union([
  z.object({
    email,
    turnstileToken: z.string().max(2_048).optional(),
    website: z.string().max(200).optional(),
    locale: localeSchema.optional(),
  }).strict(),
  z.object({ email, code: z.string().regex(/^\d{8}$/) }).strict(),
])

export async function GET(request: Request) {
  const available = studentWorkspaceConfigured()
  const siteKey = interactiveChallengeSiteKey()

  try {
    const session = available ? await loadStudentSession(request) : null
    if (session) {
      const subject = session.subject ?? session.account
      const ledger = getDurableLedger()
      const [entitlements, quote] = await Promise.all([
        getEntitlements(subject, ledger),
        computeUpgradeQuote(ledger, subject),
      ])
      const tier = entitlements.tier === 'anon' ? 'otp_free' : entitlements.tier
      const reminderSub = entitlements.reminderOptIn ? null : await ledger.getReminderSubscription(subject)
      const reminderOptIn = entitlements.reminderOptIn
        || Boolean(reminderSub && reminderSub.unsubscribedAt === null && reminderSub.emailEnc)

      const remainingFreeEvals = entitlements.status === 'suspended_clawback'
        ? 0
        : tier === 'tier2_season'
          ? Math.max(0, entitlements.evalCap - entitlements.deepEvalCount)
          : Math.max(0, OTP_FREE_EVAL_LIMIT - entitlements.evalCycleIds.length)

      const playbookSlotsUsed = tier === 'tier2_season'
        ? entitlements.playbookCycleIds.length
        : tier === 'tier1_single'
          ? Math.max(entitlements.playbookCycleIds.length, entitlements.unlockedCycleIds.length)
          : 0

      return studentReply({
        available,
        authenticated: true,
        subject,
        tier,
        status: entitlements.status,
        remainingFreeEvals,
        unlockedCycleIds: entitlements.unlockedCycleIds,
        playbookSlotsUsed,
        playbookSlotsLimit: entitlements.playbookSlotsLimit,
        paidUntil: entitlements.paidUntil,
        upgradeCreditCents: quote.unusedCreditCents,
        reminderOptIn,
        ...(siteKey ? { siteKey } : {}),
      })
    }

    const rawAnon = readAnonCookieValue(request)
    const anonId = rawAnon ? verifySignedAnonCookie(rawAnon) : null
    const anonState = anonId ? await getAnonQuotaState(anonId).catch(() => null) : null

    return studentReply({
      available,
      authenticated: false,
      tier: 'anon' as const,
      status: 'active' as const,
      remainingFreeEvals: anonState?.evalCount ? 0 : 1,
      anonUnlockedCycleId: anonState?.unlockedCycleId ?? null,
      anonChatTurnsUsed: anonState?.chatCount ?? 0,
      unlockedCycleIds: anonState?.unlockedCycleId ? [anonState.unlockedCycleId] : [],
      playbookSlotsUsed: 0,
      playbookSlotsLimit: 0,
      paidUntil: null,
      upgradeCreditCents: 0,
      reminderOptIn: false,
      ...(siteKey ? { siteKey } : {}),
    })
  } catch {
    return studentReply({ error: 'unavailable' }, 503)
  }
}

export async function POST(request: Request) {
  if (!studentWorkspaceOrigin(request)) return studentReply({ error: 'forbidden' }, 403)
  if (!studentWorkspaceConfigured()) return studentReply({ error: 'unavailable' }, 503)
  const result = sessionRequest.safeParse(await readFeedbackJson(request).catch(() => null))
  if (!result.success) return studentReply({ error: 'invalid_request' }, 400)
  const input = result.data, subject = studentSubject(input.email)
  try {
    const ip = hashClientIp(getClientIp(request.headers), process.env.RATE_LIMIT_SALT ?? '')
    const perAddress = 'code' in input ? 20 : 4
    const action = 'code' in input ? 'verify' : 'send'
    const limits = [
      consumeFeedbackRateLimit(`student:${action}:ip:${ip}`, { limit: 'code' in input ? 60 : 20 }),
      consumeFeedbackRateLimit(`student:${action}:subject:${subject}`, { limit: perAddress }),
    ]
    const denied = (await Promise.all(limits)).find(limit => !limit.allowed)
    if (denied) return studentReply({ error: 'rate_limited' }, 429, { 'Retry-After': String(denied.retryAfterSeconds) })
    if ('code' in input) {
      const token = await verifyStudentCode(request, subject, input.code)
      if (!token) return studentReply({ error: 'invalid_code' }, 401)

      const rawAnon = readAnonCookieValue(request)
      const anonId = rawAnon ? verifySignedAnonCookie(rawAnon) : null
      if (anonId) {
        const anonState = await getAnonQuotaState(anonId).catch(() => null)
        if (anonState?.unlockedCycleId) {
          await mergeAnonUnlockedCycleIntoSubject(subject, anonState.unlockedCycleId).catch(() => null)
        }
        await clearAnonQuotaState(anonId).catch(() => null)
      }

      let response = writeStudentCookie(studentReply({ state: 'authenticated' }), 'challenge', '')
      response = writeStudentCookie(response, 'session', token)
      if (rawAnon !== null) {
        response = clearAnonCookie(response)
      }
      return response
    }
    if (input.website?.trim()) {
      return studentReply({ error: 'forbidden' }, 403)
    }
    if (isInteractiveTurnstileRequired()) {
      const token = input.turnstileToken?.trim() ?? ''
      if (!token || !await verifyTurnstileToken(token, process.env.TURNSTILE_SECRET_KEY ?? '')) {
        return studentReply({ error: 'forbidden' }, 403)
      }
    }
    const total = await consumeFeedbackRateLimit('student:send:global', { limit: 60 })
    if (!total.allowed) return studentReply({ error: 'rate_limited' }, 429, { 'Retry-After': String(total.retryAfterSeconds) })
    const locale: LaunchLocale = input.locale ?? 'en'
    const challenge = await sendStudentCode(input.email, subject, locale)
    if (!challenge) return studentReply({ error: 'rate_limited' }, 429, { 'Retry-After': '60' })
    return writeStudentCookie(studentReply({ state: 'sent' }), 'challenge', challenge)
  } catch {
    return studentReply({ error: 'unavailable' }, 503)
  }
}

export async function DELETE(request: Request) {
  if (!studentWorkspaceOrigin(request)) return studentReply({ error: 'forbidden' }, 403)
  try {
    await endStudentSession(request)
    return writeStudentCookie(writeStudentCookie(studentReply({ state: 'signed_out' }), 'session', ''), 'challenge', '')
  } catch {
    return studentReply({ error: 'unavailable' }, 503)
  }
}
