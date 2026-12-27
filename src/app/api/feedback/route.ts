import { NextResponse } from 'next/server'
import { saveInquiry } from '@/lib/feedback/inbox'
import { deliverySettings } from '@/lib/feedback/delivery'
import { optedOut, recordGrowthEvent, validCaseSlug } from '@/lib/growth/server'
import { background } from '@/lib/growth/background'
import { applicationServices } from '@/i18n/program-consultation'
import {
  MemoryFeedbackRateLimiter,
  consumeFeedbackRateLimit,
  feedbackRequestSchema,
  getClientIp,
  hashClientIp,
  isAllowedFeedbackOrigin,
  readFeedbackJson,
  recordLocalFeedbackInquiry,
  sendFeedbackEmail,
  verifyTurnstileToken,
} from '@/lib/feedback'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const LOCAL_FALLBACK_RATE_LIMIT_SALT = 'local-fallback-rate-limit-salt-32chars'
const localFallbackLimiter = new MemoryFeedbackRateLimiter()

const responseHeaders = {
  'Cache-Control': 'no-store',
  'Content-Type': 'application/json',
}

function errorResponse(
  error: 'invalid_request' | 'forbidden' | 'rate_limited' | 'service_unavailable',
  status: 400 | 403 | 429 | 502,
  extraHeaders: Record<string, string> = {},
) {
  return NextResponse.json(
    { ok: false, error },
    { status, headers: { ...responseHeaders, ...extraHeaders } },
  )
}

export async function POST(request: Request) {
  if (
    !isAllowedFeedbackOrigin(
      request.headers.get('origin'),
      request.url,
      process.env,
    )
  ) {
    return errorResponse('forbidden', 403)
  }

  let rawBody: unknown
  try {
    rawBody = await readFeedbackJson(request)
  } catch {
    return errorResponse('invalid_request', 400)
  }

  const parsed = feedbackRequestSchema.safeParse(rawBody)
  if (!parsed.success) return errorResponse('invalid_request', 400)
  // Always separate attribution before passing anything to email or storage.
  const { growth, ...feedback } = parsed.data
  const category = feedback.category
  function acknowledge() {
    if (!growth || optedOut(request.headers) || !validCaseSlug(growth.caseSlug)) return
    const context = growth
    background(async () => {
      await recordGrowthEvent({ ...context, event: 'contact_submitted' })
      const event = category === 'plan-inquiry' ? 'plan_inquiry'
        : category === 'program-inquiry' ? 'program_inquiry'
        : applicationServices.some(value => value === category) ? 'service_inquiry' : null
      if (event) await recordGrowthEvent({ ...context, event })
    })
  }

  // A populated hidden field identifies simple form bots. A generic accepted
  // response prevents the endpoint from teaching bots how to bypass the trap.
  if (feedback.website.length > 0) {
    return NextResponse.json(
      { ok: true },
      { status: 202, headers: responseHeaders },
    )
  }

  const clientIp = getClientIp(request.headers)
  const hasDistributedRateLimit = Boolean(
    process.env.UPSTASH_REDIS_REST_URL?.trim()
    && process.env.UPSTASH_REDIS_REST_TOKEN?.trim()
    && (process.env.RATE_LIMIT_SALT?.length ?? 0) >= 32,
  )

  let rateLimit
  if (hasDistributedRateLimit) {
    try {
      const hashedIp = hashClientIp(clientIp, process.env.RATE_LIMIT_SALT ?? '')
      rateLimit = await consumeFeedbackRateLimit(hashedIp)
    } catch {
      return errorResponse('service_unavailable', 502)
    }
  } else if (process.env.VERCEL_ENV !== 'production') {
    const salt = (process.env.RATE_LIMIT_SALT?.length ?? 0) >= 32
      ? process.env.RATE_LIMIT_SALT!
      : LOCAL_FALLBACK_RATE_LIMIT_SALT
    const hashedIp = hashClientIp(clientIp, salt)
    rateLimit = localFallbackLimiter.consume(hashedIp)
  } else {
    return errorResponse('service_unavailable', 502)
  }

  if (!rateLimit.allowed) {
    return errorResponse('rate_limited', 429, {
      'Retry-After': String(rateLimit.retryAfterSeconds),
    })
  }

  const turnstileSecret = process.env.TURNSTILE_SECRET_KEY?.trim()
  if (turnstileSecret) {
    if (!feedback.turnstileToken) {
      return errorResponse('forbidden', 403)
    }
    let captchaIsValid: boolean
    try {
      captchaIsValid = await verifyTurnstileToken(
        feedback.turnstileToken,
        turnstileSecret,
      )
    } catch {
      return errorResponse('service_unavailable', 502)
    }
    if (!captchaIsValid) return errorResponse('forbidden', 403)
  }

  if (deliverySettings().email) {
    try {
      await sendFeedbackEmail(feedback)
      acknowledge()
      return NextResponse.json(
        { ok: true, delivered: true },
        { status: 202, headers: responseHeaders },
      )
    } catch {
      // Only confirm receipt when the private fallback also acknowledges it.
      if (process.env.VERCEL_ENV !== 'production') return errorResponse('service_unavailable', 502)
    }
  }

  if (process.env.VERCEL_ENV === 'production') {
    try {
      await saveInquiry(feedback)
      acknowledge()
      return NextResponse.json(
        { ok: true, delivered: false, stored: true },
        { status: 202, headers: responseHeaders },
      )
    } catch {
      return errorResponse('service_unavailable', 502)
    }
  }

  // The local receipt retains only metadata. No team member can read or
  // reply to the question, so do not acknowledge it as a conversion.
  recordLocalFeedbackInquiry(feedback)
  return NextResponse.json(
    { ok: true, delivered: false, stored: true },
    { status: 202, headers: { ...responseHeaders, 'X-Atlas-Receipt': 'simulation' } },
  )
}
