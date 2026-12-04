import { z } from 'zod'
import { isPublicLocale } from '@/i18n/config'
import { evaluateProgramFit } from '@/lib/cv-minimax'
import { stripCvContacts } from '@/lib/cv-profile'
import { PROGRAM_FIELD_KEYS } from '@/lib/data/fields'
import { getTodayDate } from '@/lib/data/freshness'
import { getCatalogData } from '@/lib/data/load'
import { consumeFeedbackRateLimit, getClientIp, hashClientIp, isAllowedFeedbackOrigin, readFeedbackJson } from '@/lib/feedback'
import { studentMatchCatalog } from '@/lib/student-matching-data'

export const runtime = 'nodejs'
export const maxDuration = 60

const headers = { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' }
const languageScoreSchema = z.string().regex(/^(?:IELTS \d(?:\.\d)?|TOEFL \d{2,3}|HSK [1-9](?: \(\d{2,3}\))?|Duolingo \d{2,3})$/)
const focusKeywordSchema = z.string().trim().min(2).max(40).regex(/^[\p{L}\p{N}\s.&+/-]+$/u)

const fitRequestSchema = z.object({
  locale: z.string().refine(isPublicLocale),
  cycleId: z.string().trim().min(3).max(200),
  consent: z.literal(true),
  excerpt: z.string().max(1_600).optional(),
  profile: z.object({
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
  }).strict(),
}).strict()

export async function POST(request: Request) {
  const reply = (body: object, status: number, extraHeaders: Record<string, string> = {}) =>
    Response.json(body, { status, headers: { ...headers, ...extraHeaders } })
  if (!isAllowedFeedbackOrigin(request.headers.get('origin'), request.url)) return reply({ error: 'forbidden' }, 403)

  const key = process.env.CV_MINIMAX_API_KEY?.trim()
  if (!key) return reply({ error: 'unavailable' }, 503)

  const parsed = fitRequestSchema.safeParse(await readFeedbackJson(request).catch(() => null))
  if (!parsed.success || !isPublicLocale(parsed.data.locale)) return reply({ error: 'invalid_request' }, 400)

  try {
    const client = hashClientIp(getClientIp(request.headers), process.env.RATE_LIMIT_SALT ?? '')
    const observer = await consumeFeedbackRateLimit(`cv-program-fit:${client}`, { limit: 40 })
    if (!observer.allowed) return reply({ error: 'rate_limited' }, 429, { 'Retry-After': String(observer.retryAfterSeconds) })
    const capacity = await consumeFeedbackRateLimit('cv-program-fit:global', { limit: 300 })
    if (!capacity.allowed) return reply({ error: 'rate_limited' }, 429, { 'Retry-After': String(capacity.retryAfterSeconds) })

    const evaluatedOn = getTodayDate()
    const data = await getCatalogData()
    const rows = studentMatchCatalog(data, parsed.data.locale, evaluatedOn)
    const opportunity = rows.find(row => row.cycleId === parsed.data.cycleId)
    if (!opportunity) return reply({ error: 'not_found' }, 404)

    const safeExcerpt = parsed.data.excerpt ? stripCvContacts(parsed.data.excerpt).trim() : undefined
    const evaluation = await evaluateProgramFit({
      locale: parsed.data.locale,
      profile: parsed.data.profile,
      academicExcerpt: safeExcerpt,
      opportunity,
    }, key)
    return reply({ evaluation, evaluatedOn, model: 'MiniMax-M4' }, 200)
  } catch (error) {
    const rawCode = error instanceof Error ? error.message : ''
    const safeCode = /^cv_provider_[a-z0-9_]{1,40}$/u.test(rawCode) ? rawCode : 'internal_error'
    return reply({ error: 'unavailable' }, 503, { 'X-Fit-Error': safeCode })
  }
}
