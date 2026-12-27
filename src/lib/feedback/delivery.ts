import 'server-only'
import { feedbackChallengeSiteKey } from './security'

// Check configuration only. An API success is counted separately after
// the mail provider or encrypted store acknowledges the specific message.
export function deliverySettings(env: NodeJS.ProcessEnv = process.env) {
  const email = Boolean(env.RESEND_API_KEY?.trim() && env.RESEND_FROM?.trim() && env.CONTACT_RECIPIENT?.trim())
  const redis = Boolean(env.UPSTASH_REDIS_REST_URL?.trim().startsWith('https://') && env.UPSTASH_REDIS_REST_TOKEN?.trim())
  const inbox = env.VERCEL_ENV === 'production' && redis && (env.STUDENT_WORKSPACE_SECRET?.length ?? 0) >= 32
  const limiter = redis && (env.RATE_LIMIT_SALT?.length ?? 0) >= 32
  const challenge = !env.TURNSTILE_SECRET_KEY?.trim() ? 'off'
    : feedbackChallengeSiteKey(env)?.trim() ? 'configured' : 'incomplete'
  return { email, inbox, limiter, challenge } as const
}
