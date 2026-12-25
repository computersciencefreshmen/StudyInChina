import { randomBytes } from 'node:crypto'
import { isAdminMutationOrigin, readAdminJson } from '@/lib/admin/auth'
import { consumeFeedbackRateLimit, MemoryFeedbackRateLimiter } from '@/lib/feedback/rate-limit'
import { getClientIp, hashClientIp } from '@/lib/feedback/security'
import { growthEventSchema } from '@/lib/growth/schema'
import { optedOut, recordGrowthEvent, validCaseSlug } from '@/lib/growth/server'

export const runtime = 'nodejs'

const headers = { 'Cache-Control': 'private, no-store', 'X-Content-Type-Options': 'nosniff' }
const localSalt = randomBytes(32).toString('hex')
const localLimiter = new MemoryFeedbackRateLimiter()
const limit = 180

function consumeLimit(request: Request) {
  const ip = getClientIp(request.headers)
  const salt = process.env.RATE_LIMIT_SALT
  if (salt && salt.length >= 32 && process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN) {
    return consumeFeedbackRateLimit(`growth:${hashClientIp(ip, salt)}`, { limit })
  }
  // A process-local fallback for deployments without a distributed rate limiter.
  return localLimiter.consume(hashClientIp(ip, localSalt), limit)
}

export async function POST(request: Request) {
  const site = request.headers.get('sec-fetch-site')
  if ((site && site !== 'same-origin') || !isAdminMutationOrigin(request)) {
    return new Response(null, { status: 403, headers })
  }
  if (optedOut(request.headers)) return new Response(null, { status: 204, headers })
  // The shared reader caps streamed bodies as well as declared sizes at 4 KiB.
  const parsed = growthEventSchema.safeParse(await readAdminJson(request).catch(() => null))
  if (!parsed.success || !validCaseSlug(parsed.data.caseSlug)) {
    return new Response(null, { status: 400, headers })
  }
  try {
    const rate = await consumeLimit(request)
    if (!rate.allowed) {
      return new Response(null, { status: 429, headers: { ...headers, 'Retry-After': String(rate.retryAfterSeconds) } })
    }
    await recordGrowthEvent(parsed.data)
    return new Response(null, { status: 204, headers })
  } catch {
    return new Response(null, { status: 503, headers })
  }
}
