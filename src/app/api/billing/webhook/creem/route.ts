import { verifyCreemWebhookSignature } from '@/lib/billing/creem-provider'
import { paymentWebhook } from '@/lib/billing/payment-webhook'
import { getPaymentProviderById } from '@/lib/billing/provider'

export const runtime = 'nodejs'
export const maxDuration = 30

export async function POST(request: Request) {
  const provider = getPaymentProviderById('creem')
  return paymentWebhook(request, verifyCreemWebhookSignature, provider)
}
