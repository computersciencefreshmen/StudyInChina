import { cvAnalysisRequest, interpretCv, interpretCvDeep } from '@/lib/cv-minimax'
import { stripCvContacts } from '@/lib/cv-profile'
import {
  consumeFeedbackRateLimit, getClientIp, hashClientIp, isAllowedFeedbackOrigin, isInteractiveTurnstileRequired,
  readFeedbackJson, verifyTurnstileToken,
} from '@/lib/feedback'
import { extractApplicantProfileSignals } from '@/lib/student-matching'

export const runtime = 'nodejs'
export const maxDuration = 60

const headers = { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' }

export async function POST(request: Request) {
  const reply = (body: object, status: number, extraHeaders: Record<string, string> = {}) =>
    Response.json(body, { status, headers: { ...headers, ...extraHeaders } })
  if (!isAllowedFeedbackOrigin(request.headers.get('origin'), request.url)) return reply({ error: 'forbidden' }, 403)

  const key = process.env.CV_MINIMAX_API_KEY?.trim()
  const turnstileRequired = isInteractiveTurnstileRequired()
  if (!key || (process.env.RATE_LIMIT_SALT?.length ?? 0) < 32 || (turnstileRequired && !process.env.TURNSTILE_SECRET_KEY)) {
    return reply({ error: 'unavailable' }, 503)
  }

  const parsed = cvAnalysisRequest.safeParse(await readFeedbackJson(request).catch(() => null))
  if (!parsed.success) return reply({ error: 'invalid_request' }, 400)
  if (parsed.data.website?.trim()) return reply({ error: 'forbidden' }, 403)
  const excerpt = stripCvContacts(parsed.data.excerpt).trim()
  if (!excerpt) return reply({ error: 'invalid_request' }, 400)
  try {
    if (turnstileRequired) {
      const token = parsed.data.turnstileToken?.trim() ?? ''
      const valid = token ? await verifyTurnstileToken(token, process.env.TURNSTILE_SECRET_KEY ?? '') : false
      if (!valid) return reply({ error: 'forbidden' }, 403)
    }
    const client = hashClientIp(getClientIp(request.headers), process.env.RATE_LIMIT_SALT ?? '')
    const observer = await consumeFeedbackRateLimit(`cv-analysis:${client}`, { limit: 30 })
    if (!observer.allowed) return reply({ error: 'rate_limited' }, 429, { 'Retry-After': String(observer.retryAfterSeconds) })
    const capacity = await consumeFeedbackRateLimit('cv-analysis:global', { limit: 300 })
    if (!capacity.allowed) return reply({ error: 'rate_limited' }, 429, { 'Retry-After': String(capacity.retryAfterSeconds) })
    if (parsed.data.mode === 'deep') {
      const deep = await interpretCvDeep(excerpt, key, parsed.data.locale ?? 'en')
      const localSignals = extractApplicantProfileSignals(excerpt)
      const mergedProfile = {
        ...deep.profile,
        ...(!deep.profile.applicantTier && localSignals.applicantTier !== 'standard'
          ? { applicantTier: localSignals.applicantTier }
          : {}),
      }
      return reply({ profile: mergedProfile, insights: deep.insights }, 200)
    }
    const profile = await interpretCv(excerpt, key)
    return reply({ profile }, 200)
  } catch {
    return reply({ error: 'unavailable' }, 503)
  }
}
