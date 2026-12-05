import { PaddlePaymentProvider, type PaddleProviderOptions } from './paddle-provider'
import type { PaymentProvider } from './types'

export function getPaymentProvider(options?: PaddleProviderOptions): PaymentProvider {
  return new PaddlePaymentProvider(options)
}
