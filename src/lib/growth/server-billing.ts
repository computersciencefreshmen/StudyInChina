import 'server-only'

import { createHash } from 'node:crypto'
import { background } from './background'
import { getPublicCreemConfig } from '@/lib/billing/creem-provider'
import { getPublicPaddleConfig } from '@/lib/billing/paddle-provider'
import type { NormalizedPaymentEvent, OrderRecord, PaymentProviderId } from '@/lib/billing/types'
import { growthContextSchema } from './schema'
import { linkGrowthCheckout, optedOut, recordGrowthPurchase, validCaseSlug } from './server'

function checkoutReference(provider: PaymentProviderId, id?: string) {
  if (!id || id.startsWith('mock_') || provider === 'stripe_hk') return null
  const env = provider === 'paddle' ? getPublicPaddleConfig().env : getPublicCreemConfig().env
  if (env === 'unconfigured') return null
  const key = createHash('sha256').update(`${provider}:${env}:${id}`).digest('hex')
  return { key, live: env === 'production' && process.env.VERCEL_ENV === 'production' }
}

export function trackCheckout(
  headers: Headers,
  context: unknown,
  provider: PaymentProviderId,
  providerSessionId: string,
) {
  if (!context || optedOut(headers)) return
  background(async () => {
    const parsed = growthContextSchema.safeParse(context)
    if (!parsed.success || !validCaseSlug(parsed.data.caseSlug)) return
    const ref = checkoutReference(provider, providerSessionId)
    if (ref) await linkGrowthCheckout(ref.key, parsed.data)
  })
}

// Only called after signature verification, ledger idempotency and credit
// conflict checks. Refunds are not new purchases. No browser callback counts.
export function trackPaidOrder(event: NormalizedPaymentEvent, order: OrderRecord) {
  if (event.eventType !== 'checkout.completed' || order.status !== 'paid'
    || order.grossAmountCents <= 0 || event.grossAmountCents <= 0) return
  background(async () => {
    const id = event.provider === 'creem' ? event.providerSessionId : event.providerOrderId
    const ref = checkoutReference(event.provider, id)
    if (ref) await recordGrowthPurchase(ref.key, ref.live ? 'purchase' : 'purchase_test')
  })
}
