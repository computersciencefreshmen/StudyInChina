import { NextResponse } from 'next/server'
import { z } from 'zod'
import { isPublicLocale, type LaunchLocale } from '@/i18n/config'
import { deliverWithQuota } from '@/lib/cv-program-fit-quota'
import { generatePlaybookDrafts } from '@/lib/cv-minimax'
import { stripCvContacts } from '@/lib/cv-profile'
import { PROGRAM_FIELD_KEYS } from '@/lib/data/fields'
import { getTodayDate } from '@/lib/data/freshness'
import { evaluationServiceKey } from '@/lib/billing/availability'
import { getEvaluationCatalog } from '@/lib/billing/evaluation-catalog'
import {
  consumeFeedbackRateLimit,
  isAllowedFeedbackOrigin,
  readFeedbackJson,
} from '@/lib/feedback'
import { loadStudentSession } from '@/lib/student-account'

export const runtime = 'nodejs'
export const maxDuration = 60

const responseHeaders = {
  'Cache-Control': 'private, no-store',
  'X-Content-Type-Options': 'nosniff',
}

const languageScoreSchema = z.string().regex(
  /^(?:IELTS \d(?:\.\d)?|TOEFL \d{2,3}|HSK [1-9](?: \(\d{2,3}\))?|Duolingo \d{2,3})$/,
)
const focusKeywordSchema = z.string().trim().min(2).max(40).regex(/^[\p{L}\p{N}\s.&+/-]+$/u)

const profileSchema = z.object({
  education: z.enum(['', 'secondary', 'bachelor', 'master', 'doctorate']),
  language: z.enum(['', 'English', 'Chinese']),
  budget: z.string().regex(/^\d{0,9}$/),
  intake: z.string().regex(/^(?:20\d{2}-(?:spring|autumn))?$/),
  degree: z.enum(['', 'bachelor', 'master', 'doctorate', 'language', 'foundation', 'other']).optional(),
  field: z.union([z.literal(''), z.enum(PROGRAM_FIELD_KEYS)]).optional(),
  inProgressLevel: z.enum(['', 'secondary', 'bachelor', 'master', 'doctorate']).optional(),
  expectedGraduation: z.string().regex(/^(?:20\d{2}(?:-(?:0[1-9]|1[0-2]))?)?$/).optional(),
  languageScores: z.array(languageScoreSchema).max(4).optional(),
  focusKeywords: z.array(focusKeywordSchema).max(6).optional(),
}).strict()

const draftsRequestSchema = z.object({
  locale: z.string().refine(isPublicLocale),
  cycleId: z.string().trim().min(3).max(200),
  draftKind: z.enum(['personal_statement', 'study_plan', 'supervisor_email']),
  profile: profileSchema,
  excerpt: z.string().max(1_600).optional(),
  supplementaryNotes: z.array(z.string().trim().min(1).max(160)).max(6).optional(),
}).strict()

function reply(body: object, status: number, extraHeaders: Record<string, string> = {}) {
  return NextResponse.json(body, { status, headers: { ...responseHeaders, ...extraHeaders } })
}

function resolveSessionSubject(
  session: NonNullable<Awaited<ReturnType<typeof loadStudentSession>>>,
): string {
  const candidate = session as { subject?: unknown; account: string }
  return typeof candidate.subject === 'string' && candidate.subject.trim().length > 0
    ? candidate.subject.trim()
    : candidate.account
}

export async function POST(request: Request) {
  if (!isAllowedFeedbackOrigin(request.headers.get('origin'), request.url)) {
    return reply({ error: 'forbidden', code: 'forbidden' }, 403)
  }

  const session = await loadStudentSession(request).catch(() => null)
  if (!session) {
    return reply({ error: 'unauthorized', code: 'unauthorized' }, 401)
  }

  const parsed = draftsRequestSchema.safeParse(await readFeedbackJson(request).catch(() => null))
  if (!parsed.success || !isPublicLocale(parsed.data.locale)) {
    return reply({ error: 'invalid_request', code: 'invalid_request' }, 400)
  }

  const req = parsed.data
  const locale = req.locale as LaunchLocale
  const subject = resolveSessionSubject(session)

  try {
    const subjectLimit = await consumeFeedbackRateLimit(`playbook-drafts:${subject}`, { limit: 40 })
    if (!subjectLimit.allowed) {
      return reply({ error: 'rate_limited', retryAfterSeconds: subjectLimit.retryAfterSeconds }, 429, {
        'Retry-After': String(subjectLimit.retryAfterSeconds),
      })
    }

    const globalLimit = await consumeFeedbackRateLimit('playbook-drafts:global', { limit: 400 })
    if (!globalLimit.allowed) {
      return reply({ error: 'rate_limited', retryAfterSeconds: globalLimit.retryAfterSeconds }, 429, {
        'Retry-After': String(globalLimit.retryAfterSeconds),
      })
    }

    const generatedOn = getTodayDate()
    const { byCycle } = await getEvaluationCatalog(locale, generatedOn)
    const opportunity = byCycle.get(req.cycleId)
    if (!opportunity) {
      return reply({ error: 'not_found', code: 'not_found' }, 404)
    }

    const safeExcerpt = req.excerpt ? stripCvContacts(req.excerpt).trim() : undefined
    const safeNotes = req.supplementaryNotes
      ?.map(item => stripCvContacts(item).replaceAll('[removed]', '').trim())
      .filter(Boolean)

    const quota = await deliverWithQuota({
      request, cycleId: req.cycleId, action: 'draft', session,
      generate: () => generatePlaybookDrafts({
        locale,
        draftKind: req.draftKind,
        profile: req.profile,
        academicExcerpt: safeExcerpt,
        supplementaryNotes: safeNotes,
        opportunity,
      }, evaluationServiceKey()),
    })
    if (!quota.allowed) return reply(quota.body, quota.status, quota.headers)
    return reply({ draft: quota.value, generatedOn }, 200)
  } catch (error) {
    const rawCode = error instanceof Error ? error.message : ''
    const safeCode = /^cv_provider_[a-z0-9_]{1,40}$/u.test(rawCode) ? rawCode : 'internal_error'
    return reply({ error: 'unavailable' }, 503, { 'X-Draft-Error': safeCode })
  }
}
