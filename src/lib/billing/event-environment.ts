import type { PaymentProviderId } from './types'
import { isCreemTestKey } from './creem-provider'

// Checkout availability may change while refunds and disputes are in flight.
// Validate the processor for this delivery, independent of the active checkout.
export function acceptsBillingEvents(
  provider: PaymentProviderId,
  env: Record<string, string | undefined> = process.env,
) {
  const production = env.VERCEL_ENV === 'production'
  if (provider === 'paddle') {
    const mode = env.PADDLE_ENV?.trim().toLowerCase()
    const liveKey = env.PADDLE_API_KEY?.trim().startsWith('pdl_live_apikey_')
    const liveMode = mode === 'live' || mode === 'production'
    return production ? Boolean(liveMode && liveKey) : !liveMode && !liveKey
  }
  if (provider === 'creem') {
    const mode = env.CREEM_ENV?.trim().toLowerCase()
    const key = env.CREEM_API_KEY?.trim()
    const test = isCreemTestKey(key, mode)
    return production ? Boolean(mode === 'production' && key && !test) : mode !== 'production' && (!key || test)
  }
  return false
}
