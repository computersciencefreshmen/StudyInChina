import { NextResponse } from 'next/server'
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
  const feedback = parsed.data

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

  const hasEmailDelivery = Boolean(
    process.env.RESEND_API_KEY?.trim()
    && process.env.RESEND_FROM?.trim()
    && process.env.CONTACT_RECIPIENT?.trim(),
  )

  if (hasEmailDelivery) {
    try {
      await sendFeedbackEmail(feedback)
    } catch {
      return errorResponse('service_unavailable', 502)
    }
    return NextResponse.json(
      { ok: true, delivered: true },
      { status: 202, headers: responseHeaders },
    )
  }

  if (process.env.VERCEL_ENV !== 'production') {
    recordLocalFeedbackInquiry(feedback)
    return NextResponse.json(
      { ok: true, delivered: false, stored: true },
      { status: 202, headers: responseHeaders },
    )
  }

  return errorResponse('service_unavailable', 502)
}
