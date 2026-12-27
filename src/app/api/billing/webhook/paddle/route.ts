import { createHash } from 'node:crypto'
import { NextResponse } from 'next/server'
import { invalidateEntitlementCache } from '@/lib/billing/entitlements'
import { getDurableLedger } from '@/lib/billing/ledger'
import { verifyPaddleWebhookSignature } from '@/lib/billing/paddle-provider'
import { getPaymentProvider, getPaymentProviderById, resolveActivePaymentProviderId } from '@/lib/billing/provider'
import { trackPaidOrder } from '@/lib/growth/server-billing'
import { encryptStudentEmail } from '@/lib/student-crypto'

export const runtime = 'nodejs'
export const maxDuration = 30

const responseHeaders = {
  'Cache-Control': 'private, no-store',
  'X-Content-Type-Options': 'nosniff',
}

function reply(body: object, status = 200) {
  return NextResponse.json(body, { status, headers: responseHeaders })
}

export async function POST(request: Request) {
  const rawBody = await request.text().catch(() => '')
  if (!rawBody) {
    return reply({ error: 'invalid_signature' }, 401)
  }

  if (!verifyPaddleWebhookSignature(rawBody, request.headers)) {
    return reply({ error: 'invalid_signature' }, 401)
  }

  const provider = resolveActivePaymentProviderId() === 'paddle'
    ? getPaymentProvider()
    : getPaymentProviderById('paddle')
  const event = await provider.verifyAndNormalizeWebhook(rawBody, request.headers)
  if (!event) {
    return reply({ ok: true, ignored: true }, 200)
  }

  const ledger = getDurableLedger()
  let recordedNewEvent = false

  try {
    const emailEnc = event.buyerEmail ? encryptStudentEmail(event.buyerEmail) : null
    const payloadHash = createHash('sha256').update(rawBody).digest('hex')
    const isNew = await ledger.recordWebhookEventIfNew(
      event.provider,
      event.providerEventId,
      payloadHash,
    )

    if (!isNew) {
      return reply({ ok: true, duplicate: true }, 200)
    }
    recordedNewEvent = true

    const mutation = await ledger.createOrUpdateOrderFromEvent(event, { emailEnc })
    const resolvedSubject = mutation.order.subject || event.subject
    if (resolvedSubject) {
      await invalidateEntitlementCache(resolvedSubject)
    }

    if (mutation.creditConflictRefundRequired) {
      const refundResult = await provider.issueRefund(event.providerOrderId, event.grossAmountCents)
      return reply({
        ok: true,
        conflictRefundTriggered: true,
        refunded: refundResult.refunded,
      }, 200)
    }

    trackPaidOrder(event, mutation.order)
    return reply({
      ok: true,
      orderId: mutation.order.id,
      status: mutation.order.status,
    }, 200)
  } catch {
    if (recordedNewEvent) {
      await ledger.deleteWebhookEvent(event.provider, event.providerEventId).catch(() => undefined)
    }
    return reply({ error: 'webhook_processing_failed' }, 500)
  }
}
