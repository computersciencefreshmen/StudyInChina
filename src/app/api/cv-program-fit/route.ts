import { NextResponse } from 'next/server'
import { z } from 'zod'
import { isPublicLocale } from '@/i18n/config'
import { chatAboutProgramFit, evaluateProgramFit } from '@/lib/cv-minimax'
import { stripCvContacts } from '@/lib/cv-profile'
import { checkAndConsumeProgramFitQuota } from '@/lib/cv-program-fit-quota'
import { PROGRAM_FIELD_KEYS } from '@/lib/data/fields'
import { getTodayDate } from '@/lib/data/freshness'
import { getCatalogData } from '@/lib/data/load'
import { consumeFeedbackRateLimit, getClientIp, hashClientIp, isAllowedFeedbackOrigin, readFeedbackJson } from '@/lib/feedback'
import { writeAnonCookie } from '@/lib/student-account'
import { studentMatchCatalog } from '@/lib/student-matching-data'

export const runtime = 'nodejs'
export const maxDuration = 60

const headers = { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' }
const languageScoreSchema = z.string().regex(/^(?:IELTS \d(?:\.\d)?|TOEFL \d{2,3}|HSK [1-9](?: \(\d{2,3}\))?|Duolingo \d{2,3})$/)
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

const baseFields = {
  locale: z.string().refine(isPublicLocale),
  cycleId: z.string().trim().min(3).max(200),
  consent: z.literal(true),
  excerpt: z.string().max(1_600).optional(),
  supplementaryNotes: z.array(z.string().trim().min(1).max(160)).max(6).optional(),
  profile: profileSchema,
}

const evaluateRequestSchema = z.object({
  action: z.literal('evaluate').optional(),
  ...baseFields,
}).strict()

const chatRequestSchema = z.object({
  action: z.literal('chat'),
  ...baseFields,
  priorEvaluation: z.object({
    fitVerdict: z.enum(['strong', 'moderate', 'stretch', 'verify']),
    headline: z.string().trim().min(1).max(260),
    risks: z.array(z.string().trim().min(1).max(240)).max(4).optional(),
  }).strict().optional(),
  history: z.array(z.object({
    role: z.enum(['user', 'assistant']),
    content: z.string().trim().min(1).max(360),
  }).strict()).max(6).default([]),
  message: z.string().trim().min(1).max(400),
  promptHint: z.enum(['passport', 'scores', 'budget', 'deadline']).optional(),
}).strict()

const fitRequestSchema = z.union([evaluateRequestSchema, chatRequestSchema])

export async function POST(request: Request) {
  const reply = (body: object, status: number, extraHeaders: Record<string, string> = {}) =>
    NextResponse.json(body, { status, headers: { ...headers, ...extraHeaders } })
  if (!isAllowedFeedbackOrigin(request.headers.get('origin'), request.url)) return reply({ error: 'forbidden' }, 403)

  const key = process.env.CV_MINIMAX_API_KEY?.trim()
  if (!key) return reply({ error: 'unavailable' }, 503)

  const parsed = fitRequestSchema.safeParse(await readFeedbackJson(request).catch(() => null))
  if (!parsed.success || !isPublicLocale(parsed.data.locale)) return reply({ error: 'invalid_request' }, 400)

  const req = parsed.data
  const isChat = req.action === 'chat'
  const cleanMessage = isChat ? stripCvContacts(req.message).replaceAll('[removed]', '').trim() : ''
  if (isChat && !cleanMessage) return reply({ error: 'invalid_request' }, 400)

  try {
    const client = hashClientIp(getClientIp(request.headers), process.env.RATE_LIMIT_SALT ?? '')
    const observer = await consumeFeedbackRateLimit(
      isChat ? `cv-program-chat:${client}` : `cv-program-fit:${client}`,
      { limit: isChat ? 80 : 40 },
    )
    if (!observer.allowed) {
      return reply({ error: 'rate_limited', retryAfterSeconds: observer.retryAfterSeconds }, 429, {
        'Retry-After': String(observer.retryAfterSeconds),
      })
    }
    const capacity = await consumeFeedbackRateLimit(
      isChat ? 'cv-program-chat:global' : 'cv-program-fit:global',
      { limit: isChat ? 600 : 300 },
    )
    if (!capacity.allowed) {
      return reply({ error: 'rate_limited', retryAfterSeconds: capacity.retryAfterSeconds }, 429, {
        'Retry-After': String(capacity.retryAfterSeconds),
      })
    }

    const evaluatedOn = getTodayDate()
    const data = await getCatalogData()
    const rows = studentMatchCatalog(data, req.locale, evaluatedOn)
    const opportunity = rows.find(row => row.cycleId === req.cycleId)
    if (!opportunity) return reply({ error: 'not_found' }, 404)

    const quota = await checkAndConsumeProgramFitQuota({
      request,
      cycleId: req.cycleId,
      action: isChat ? 'chat' : 'evaluate',
    })
    if (!quota.allowed) {
      return reply(quota.body, quota.status, quota.headers)
    }

    const attachAnonCookie = (response: NextResponse) => {
      if (quota.anonCookieValue) {
        writeAnonCookie(response, quota.anonCookieValue)
      }
      return response
    }

    const safeExcerpt = req.excerpt ? stripCvContacts(req.excerpt).trim() : undefined
    const safeNotes = req.supplementaryNotes
      ?.map(item => stripCvContacts(item).replaceAll('[removed]', '').trim())
      .filter(Boolean)

    if (isChat) {
      const safeHistory = req.history
        .map(turn => ({
          role: turn.role,
          content: stripCvContacts(turn.content).replaceAll('[removed]', '').trim(),
        }))
        .filter(turn => Boolean(turn.content))
      const chat = await chatAboutProgramFit({
        locale: req.locale,
        profile: req.profile,
        academicExcerpt: safeExcerpt,
        supplementaryNotes: safeNotes,
        priorEvaluation: req.priorEvaluation,
        history: safeHistory,
        message: cleanMessage,
        promptHint: req.promptHint,
        opportunity,
      }, key)
      return attachAnonCookie(reply({ chat, evaluatedOn, model: 'MiniMax-M4' }, 200))
    }

    const evaluation = await evaluateProgramFit({
      locale: req.locale,
      profile: req.profile,
      academicExcerpt: safeExcerpt,
      supplementaryNotes: safeNotes,
      opportunity,
    }, key)
    return attachAnonCookie(reply({ evaluation, evaluatedOn, model: 'MiniMax-M4' }, 200))
  } catch (error) {
    const rawCode = error instanceof Error ? error.message : ''
    const safeCode = /^cv_provider_[a-z0-9_]{1,40}$/u.test(rawCode) ? rawCode : 'internal_error'
    return reply({ error: 'unavailable' }, 503, { 'X-Fit-Error': safeCode })
  }
}
