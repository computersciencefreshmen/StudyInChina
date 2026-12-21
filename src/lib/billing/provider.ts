import { CreemPaymentProvider, type CreemProviderOptions } from './creem-provider'
import { PaddlePaymentProvider, type PaddleProviderOptions } from './paddle-provider'
import type { PaymentProvider } from './types'

export type PaymentProviderOptions = Omit<PaddleProviderOptions, 'env'> & Omit<CreemProviderOptions, 'env'> & {
  env?: Record<string, string | undefined>
}

export function resolveActivePaymentProviderId(env: Record<string, string | undefined> = process.env): 'creem' | 'paddle' {
  const configured = env.BILLING_PROVIDER?.trim().toLowerCase()
  if (configured === 'creem') return 'creem'
  if (configured === 'paddle') return 'paddle'
  if (env.PADDLE_API_KEY?.trim()) return 'paddle'
  if (env.CREEM_API_KEY?.trim()) return 'creem'
  return 'paddle'
}

export function getPaymentProviderById(
  id: 'creem' | 'paddle',
  options?: PaymentProviderOptions,
): PaymentProvider {
  return id === 'creem'
    ? new CreemPaymentProvider(options)
    : new PaddlePaymentProvider(options as PaddleProviderOptions | undefined)
}

export function getPaymentProvider(options?: PaymentProviderOptions): PaymentProvider {
  return getPaymentProviderById(resolveActivePaymentProviderId(options?.env), options)
}
