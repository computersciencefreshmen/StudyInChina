import { NextResponse } from 'next/server'
import { z } from 'zod'
import { isPublicLocale, type LaunchLocale } from '@/i18n/config'
import { getDurableLedger } from '@/lib/billing/ledger'
import {
  consumeFeedbackRateLimit,
  getClientIp,
  hashClientIp,
  isAllowedFeedbackOrigin,
  readFeedbackJson,
} from '@/lib/feedback'
import { loadStudentSession } from '@/lib/student-account'
import { encryptStudentEmail } from '@/lib/student-crypto'

export const runtime = 'nodejs'
export const maxDuration = 30

const DEV_RATE_LIMIT_SALT = 'dev-billing-waitlist-rate-limit-salt-32'

const responseHeaders = {
  'Cache-Control': 'private, no-store',
  'X-Content-Type-Options': 'nosniff',
}

function reply(body: object, status = 200, extraHeaders?: Record<string, string>) {
  return NextResponse.json(body, {
    status,
    headers: { ...responseHeaders, ...extraHeaders },
  })
}

const waitlistRequestSchema = z.object({
  sku: z.enum(['tier3_doc_polish', 'tier3_1v1_diagnosis']),
  email: z.string().trim().email().max(254).transform(value => value.toLowerCase()).optional(),
  locale: z.string().refine(isPublicLocale).optional().default('en'),
  consentNoGuarantee: z.literal(true),
  targetCycleIds: z.array(z.string().trim().min(1).max(200)).max(5).optional().default([]),
}).strict()

function resolveSessionSubject(session: Awaited<ReturnType<typeof loadStudentSession>>): string | null {
  if (!session) return null
  const maybeWithSubject = session as { subject?: unknown; account: string }
  return typeof maybeWithSubject.subject === 'string' && maybeWithSubject.subject
    ? maybeWithSubject.subject
    : maybeWithSubject.account
}

export async function POST(request: Request) {
  if (!isAllowedFeedbackOrigin(request.headers.get('origin'), request.url)) {
    return reply({ error: 'forbidden' }, 403)
  }

  const parsed = waitlistRequestSchema.safeParse(await readFeedbackJson(request).catch(() => null))
  if (!parsed.success || !isPublicLocale(parsed.data.locale)) {
    return reply({ error: 'invalid_request' }, 400)
  }

  const rawSalt = process.env.RATE_LIMIT_SALT?.trim() ?? ''
  if (rawSalt.length < 32 && process.env.NODE_ENV === 'production') {
    return reply({ error: 'unavailable' }, 503)
  }
  const salt = rawSalt.length >= 32 ? rawSalt : DEV_RATE_LIMIT_SALT

  try {
    const hashedIp = hashClientIp(getClientIp(request.headers), salt)
    const [ipLimit, globalLimit] = await Promise.all([
      consumeFeedbackRateLimit(`billing:waitlist:ip:${hashedIp}`, { limit: 10 }),
      consumeFeedbackRateLimit('billing:waitlist:global', { limit: 120 }),
    ])
    const denied = [ipLimit, globalLimit].find(item => !item.allowed)
    if (denied) {
      return reply({ error: 'rate_limited', retryAfterSeconds: denied.retryAfterSeconds }, 429, {
        'Retry-After': String(denied.retryAfterSeconds),
      })
    }

    const session = await loadStudentSession(request).catch(() => null)
    const subject = resolveSessionSubject(session)
    const emailEnc = parsed.data.email ? encryptStudentEmail(parsed.data.email) : null

    const ledger = getDurableLedger()
    const { entry, availability } = await ledger.addTier3WaitlistEntry({
      sku: parsed.data.sku,
      subject,
      emailEnc,
      locale: parsed.data.locale as LaunchLocale,
      targetCycleIds: parsed.data.targetCycleIds,
      consentNoGuarantee: true,
    })

    return reply({
      status: 'waitlisted',
      entryId: entry.id,
      slotsRemainingThisWeek: availability.slotsRemainingThisWeek,
      tier3Availability: availability,
    })
  } catch {
    return reply({ error: 'unavailable' }, 503)
  }
}
