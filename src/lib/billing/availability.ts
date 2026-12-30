import 'server-only'
import { getPublicCreemConfig, isCreemTestKey } from './creem-provider'
import { getPublicPaddleConfig } from './paddle-provider'
import { resolveActivePaymentProviderId } from './provider'
import { getDurableLedger } from './ledger'
import { studentWorkspaceConfigured } from '@/lib/student-account'

export function evaluationServiceKey() {
  return process.env.CV_MINIMAX_API_KEY?.trim()
}

export function evaluationConfigured() {
  return Boolean(evaluationServiceKey())
}

// A configured merchant cannot sell an empty catalog. Keep previews usable
// with synthetic checkout fixtures, even when no live catalog was loaded.
export function evaluationOnSale(mode: ReturnType<typeof salesMode>, supportedCycles?: number) {
  return mode === 'preview' || (mode === 'live' && (supportedCycles ?? 0) > 0)
}

// Never start a live purchase where its completion webhook would be ignored.
// Local fixtures can run without credentials. With keys, the selected adapter
// must route to its test endpoint even if the deployment inherited live settings.
function previewCheckoutAllowed(env: NodeJS.ProcessEnv) {
  if (resolveActivePaymentProviderId(env) === 'creem') {
    const mode = env.CREEM_ENV?.trim().toLowerCase()
    return (!mode || mode === 'test' || mode === 'sandbox')
      && (!env.CREEM_API_KEY?.trim() || isCreemTestKey(env.CREEM_API_KEY))
  }
  const mode = env.PADDLE_ENV?.trim()
  const key = env.PADDLE_API_KEY?.trim()
  // PaddlePaymentProvider defaults to the live endpoint unless explicitly sandboxed.
  return (mode === 'sandbox' || (!mode && !key))
    && !key?.startsWith('pdl_live_')
    && !getPublicPaddleConfig(env).clientToken?.startsWith('live_')
}

// The browser and API must agree on which plans can be purchased.
export function salesMode(): 'live' | 'preview' | 'inquiry' {
  const env = process.env
  if (env.VERCEL_ENV !== 'production') return previewCheckoutAllowed(env) ? 'preview' : 'inquiry'
  if (env.BILLING_MOCK_MODE === 'true' || getDurableLedger().kind === 'memory'
    || !studentWorkspaceConfigured() || !evaluationConfigured()) return 'inquiry'
  const selected = env.BILLING_PROVIDER?.trim().toLowerCase()
  if (selected && selected !== 'creem' && selected !== 'paddle') return 'inquiry'
  if (!selected && env.PADDLE_API_KEY?.trim() && env.CREEM_API_KEY?.trim()) return 'inquiry'
  if (resolveActivePaymentProviderId() === 'creem') {
    const config = getPublicCreemConfig()
    return config.configured && config.env === 'production'
      && env.CREEM_ENV?.trim().toLowerCase() === 'production' ? 'live' : 'inquiry'
  }
  const config = getPublicPaddleConfig()
  const environment = env.PADDLE_ENV?.trim().toLowerCase()
  return config.configured && config.env === 'production' && (environment === 'production' || environment === 'live')
    && config.clientToken?.startsWith('live_') && env.PADDLE_API_KEY?.trim().startsWith('pdl_live_apikey_')
    ? 'live' : 'inquiry'
}
