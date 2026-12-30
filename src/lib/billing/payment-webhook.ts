import 'server-only'
import { createHash } from 'node:crypto'
import { NextResponse } from 'next/server'
import { trackPaidOrder } from '@/lib/growth/server-billing'
import { encryptStudentEmail } from '@/lib/student-crypto'
import { invalidateEntitlementCache } from './entitlements'
import { acceptsBillingEvents } from './event-environment'
import { getDurableLedger, type DurableLedger } from './ledger'
import type { NormalizedPaymentEvent, OrderRecord, PaymentProvider } from './types'

function reply(body: object, status = 200) {
  return NextResponse.json(body, {
    status,
    headers: { 'Cache-Control': 'private, no-store', 'X-Content-Type-Options': 'nosniff' },
  })
}

const digest = (value: string) => createHash('sha256').update(value).digest('hex')
const refunded = digest('refunded')
const disputed = digest('disputed')

// A processor may deliver two different completion events for one transaction.
// Claim the refund by order, separately from the delivery ID. An accepted refund
// stays pending in the ledger until a signed, final adjustment confirms it.
async function resolveConflict(ledger: DurableLedger, provider: PaymentProvider, order: OrderRecord) {
  if (await ledger.getWebhookEventHash(order.provider, 'refund-review:' + digest(order.providerOrderId))) {
    return reply({ ok: true, status: 'refund_pending', manualReview: true })
  }
  const key = 'auto-refund:' + digest(order.providerOrderId)
  const claimed = await ledger.recordWebhookEventIfNew(order.provider, key, digest(order.id))
  if (!claimed) return reply({ ok: true, duplicate: true, status: 'refund_pending' })
  try {
    const result = await provider.issueRefund(order.providerOrderId, order.grossAmountCents)
    if (!result.refunded && !result.pending) throw new Error('conflict_refund_failed')
    return reply({ ok: true, conflictRefundTriggered: true, refunded: result.refunded, status: 'refund_pending' })
  } catch (error) {
    await ledger.deleteWebhookEvent(order.provider, key)
    throw error
  }
}

export async function paymentWebhook(
  request: Request,
  verify: (body: string, headers: Headers) => boolean,
  provider: PaymentProvider,
) {
  const body = await request.text().catch(() => '')
  if (!body || !verify(body, request.headers)) return reply({ error: 'invalid_signature' }, 401)
  if (!acceptsBillingEvents(provider.id)) return reply({ ok: true, ignored: true, reason: 'environment_mismatch' })
  const ledger = getDurableLedger()
  let claimedId: string | undefined
  try {
    const event = await provider.verifyAndNormalizeWebhook(body, request.headers)
    if (!event) return reply({ ok: true, ignored: true })
    const { providerOrderId, providerEventId, eventType } = event
    if (eventType === 'checkout.completed' && (!Number.isSafeInteger(event.grossAmountCents)
      || event.grossAmountCents <= 0 || event.taxAmountCents > event.grossAmountCents)) {
      return reply({ ok: true, ignored: true })
    }
    const emailEnc = event.buyerEmail ? encryptStudentEmail(event.buyerEmail) : null
    if (!await ledger.recordWebhookEventIfNew(provider.id, providerEventId, digest(body))) {
      return reply({ ok: true, duplicate: true })
    }
    claimedId = providerEventId
    if (eventType === 'refund.rejected') {
      const order = await ledger.findOrderByProviderOrderId(providerOrderId)
      if (order?.provider !== provider.id || order.status !== 'refund_pending') return reply({ ok: true, ignored: true })
      const key = 'refund-review:' + digest(providerOrderId)
      if (await ledger.recordWebhookEventIfNew(provider.id, key, digest(body))) {
        // Log only our local reference. Request bodies, email and merchant IDs are private.
        console.error(JSON.stringify({ event: 'billing.refund_rejected', provider: provider.id, orderId: order.id, action: 'manual_review' }))
      }
      return reply({ ok: true, status: 'refund_pending', manualReview: true })
    }
    const reversalKey = 'reversal:' + digest(providerOrderId)
    if (eventType !== 'checkout.completed') {
      const order = await ledger.findOrderByProviderOrderId(providerOrderId)
      if (order && order.provider !== provider.id) throw new Error('provider_mismatch')
      if (eventType === 'payment.refunded' && !event.fullRefundConfirmed) {
        if (!order) throw new Error('waiting_for_original_order')
        if (order.currency !== event.currency || order.grossAmountCents !== event.grossAmountCents) {
          return reply({ ok: true, ignored: true })
        }
      }
      // Retain full reversals even if the matching payment hasn't arrived yet.
      await ledger.recordWebhookEventIfNew(provider.id, reversalKey, eventType === 'payment.refunded' ? refunded : disputed)
      if (!order && !await ledger.findOrderByProviderOrderId(providerOrderId)) {
        return reply({ ok: true, deferred: true })
      }
    } else {
      const prior = await ledger.getWebhookEventHash(provider.id, reversalKey)
      if (prior) return reply({ ok: true, ignored: true, status: prior === disputed ? 'disputed' : 'refunded' })
    }

    let mutation = await ledger.createOrUpdateOrderFromEvent(event, { emailEnc })
    if (eventType === 'checkout.completed') {
      // Close the race where a refund lands during the order insert.
      const reversal = await ledger.getWebhookEventHash(provider.id, reversalKey)
      if (reversal) {
        const correction: NormalizedPaymentEvent = {
          ...event, eventType: reversal === disputed ? 'dispute.created' : 'payment.refunded',
        }
        mutation = await ledger.createOrUpdateOrderFromEvent(correction)
      }
    }
    const subject = mutation.order.subject || event.subject
    if (subject) await invalidateEntitlementCache(subject)
    if (mutation.creditConflictRefundRequired) return await resolveConflict(ledger, provider, mutation.order)
    trackPaidOrder(event, mutation.order)
    return reply({ ok: true, orderId: mutation.order.id, status: mutation.order.status })
  } catch {
    if (claimedId) await ledger.deleteWebhookEvent(provider.id, claimedId).catch(() => undefined)
    return reply({ error: 'webhook_processing_failed' }, 500)
  }
}
