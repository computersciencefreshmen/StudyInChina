import { verifyPaddleWebhookSignature } from '@/lib/billing/paddle-provider'
import { paymentWebhook } from '@/lib/billing/payment-webhook'
import { getPaymentProvider, getPaymentProviderById, resolveActivePaymentProviderId } from '@/lib/billing/provider'

export const runtime = 'nodejs'
export const maxDuration = 30

export async function POST(request: Request) {
  const provider = resolveActivePaymentProviderId() === 'paddle' ? getPaymentProvider() : getPaymentProviderById('paddle')
  return paymentWebhook(request, verifyPaddleWebhookSignature, provider)
}
