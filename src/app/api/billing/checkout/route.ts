import { randomUUID } from 'node:crypto'
import { NextResponse } from 'next/server'
import { z } from 'zod'
import { isPublicLocale, type LaunchLocale } from '@/i18n/config'
import { computeUpgradeQuote, getEntitlements, invalidateEntitlementCache } from '@/lib/billing/entitlements'
import { getDurableLedger } from '@/lib/billing/ledger'
import { getPublicCreemConfig } from '@/lib/billing/creem-provider'
import { BillingUnavailableError, getPublicPaddleConfig, PaddlePaymentProvider } from '@/lib/billing/paddle-provider'
import { getPaymentProvider } from '@/lib/billing/provider'
import { evaluationOnSale, salesMode } from '@/lib/billing/availability'
import { hasPaidAccess } from '@/lib/billing/coverage'
import { getEvaluationCatalog } from '@/lib/billing/evaluation-catalog'
import { getTodayDate } from '@/lib/data/freshness'
import { TIER2_LIST_PRICE_CENTS, type NormalizedPaymentEvent } from '@/lib/billing/types'
import { isAllowedFeedbackOrigin, readFeedbackJson } from '@/lib/feedback'
import { trackCheckout } from '@/lib/growth/server-billing'
import { loadStudentSession } from '@/lib/student-account'

export const runtime = 'nodejs'
export const maxDuration = 30

const responseHeaders = {
  'Cache-Control': 'private, no-store',
  'X-Content-Type-Options': 'nosniff',
}

function reply(body: object, status = 200) {
  return NextResponse.json(body, { status, headers: responseHeaders })
}

const checkoutRequestSchema = z.object({
  // Attribution is optional and validated separately from checkout inputs.
  growth: z.unknown().optional(),
  sku: z.enum([
    'tier1_single_eval',
    'tier2_season_pass',
    'tier2_upgrade_from_t1',
    'tier3_doc_polish',
    'tier3_1v1_diagnosis',
  ]),
  locale: z.string().refine(isPublicLocale).optional().default('en'),
  targetCycleIds: z.array(z.string().trim().min(1).max(200)).max(5).optional(),
  currency: z.enum(['USD', 'CNY', 'EUR', 'HKD']).optional(),
  countryCode: z.string().trim().regex(/^[A-Za-z]{2}$/).optional(),
})

function resolveSessionSubject(session: NonNullable<Awaited<ReturnType<typeof loadStudentSession>>>): string {
  const maybeWithSubject = session as { subject?: unknown; account: string }
  return typeof maybeWithSubject.subject === 'string' && maybeWithSubject.subject
    ? maybeWithSubject.subject
    : maybeWithSubject.account
}

function resolveValidatedOrigin(request: Request): string {
  const originHeader = request.headers.get('origin')
  if (originHeader) {
    try {
      return new URL(originHeader).origin
    } catch {
      // fall back to request URL
    }
  }
  return new URL(request.url).origin
}

export async function POST(request: Request) {
  if (!isAllowedFeedbackOrigin(request.headers.get('origin'), request.url)) {
    return reply({ error: 'forbidden' }, 403)
  }

  const mode = salesMode()
  if (mode === 'inquiry') return reply({ error: 'checkout_not_open' }, 503)

  let session: Awaited<ReturnType<typeof loadStudentSession>> = null
  try {
    session = await loadStudentSession(request)
  } catch {
    session = null
  }
  if (!session) {
    return reply({ error: 'unauthorized' }, 401)
  }

  const parsed = checkoutRequestSchema.safeParse(await readFeedbackJson(request).catch(() => null))
  if (!parsed.success || !isPublicLocale(parsed.data.locale)) {
    return reply({ error: 'invalid_request' }, 400)
  }

  const { sku, targetCycleIds, countryCode } = parsed.data
  const locale = parsed.data.locale as LaunchLocale
  const currency = parsed.data.currency ?? 'USD'
  const subject = resolveSessionSubject(session)

  if (sku === 'tier3_doc_polish' || sku === 'tier3_1v1_diagnosis') {
    return reply({ error: 'waitlist_only' }, 409)
  }

  if (sku === 'tier1_single_eval' && (!targetCycleIds || targetCycleIds.length !== 1)) {
    return reply({ error: 'invalid_request', message: 'tier1_single_eval requires exactly one targetCycleId' }, 400)
  }

  const origin = resolveValidatedOrigin(request)
  const successUrl = `${origin}/${locale}/match?checkout=success`
  const cancelUrl = `${origin}/${locale}/match?checkout=cancelled`

  try {
    if (mode === 'live') {
      const { byCycle } = await getEvaluationCatalog(locale, getTodayDate())
      if (!evaluationOnSale(mode, byCycle.size) || targetCycleIds?.some(id => !byCycle.has(id))) {
        return reply({ error: 'cycle_unavailable' }, 409)
      }
    }
    const ledger = getDurableLedger()
    if (mode === 'live') {
      const existing = await getEntitlements(subject, ledger)
      if (existing.status === 'suspended_clawback') return reply({ error: 'account_suspended' }, 403)
      if (hasPaidAccess(existing, sku, targetCycleIds?.[0])) return reply({ error: 'already_unlocked' }, 409)
    }
    const provider = getPaymentProvider()

    if (sku === 'tier2_upgrade_from_t1') {
      const preview = provider instanceof PaddlePaymentProvider
        ? await provider.previewTier2Price(countryCode, currency)
        : { amountCents: TIER2_LIST_PRICE_CENTS[currency], currency }

      const quote = await computeUpgradeQuote(ledger, subject, preview.amountCents, preview.currency)
      // A second tab or a refund may have invalidated the user's displayed credit.
      if (!quote.eligible || !quote.appliedCreditOrderId || quote.unusedCreditCents <= 0) {
        return reply({ error: 'credit_conflict' }, 409)
      }
      if (!Number.isSafeInteger(preview.amountCents) || preview.amountCents <= 0) {
        return reply({ error: 'billing_unavailable' }, 503)
      }

      if (quote.deltaCents === 0) {
        const instantEvent: NormalizedPaymentEvent = {
          provider: provider.id,
          providerEventId: `instant_${randomUUID()}`,
          eventType: 'checkout.completed',
          sku: 'tier2_upgrade_from_t1',
          subject,
          buyerEmail: '',
          paymentCountry: countryCode?.toUpperCase(),
          grossAmountCents: 0,
          currency: quote.targetCurrency,
          taxAmountCents: 0,
          providerOrderId: `instant_ord_${randomUUID()}`,
          appliedCreditOrderId: quote.appliedCreditOrderId,
          cycleIds: targetCycleIds,
        }
        const mutation = await ledger.createOrUpdateOrderFromEvent(instantEvent)
        if (mutation.creditConflictRefundRequired) {
          return reply({ error: 'credit_conflict' }, 409)
        }
        await invalidateEntitlementCache(subject)
        return reply({
          instantUpgrade: true,
          checkoutUrl: null,
          providerSessionId: mutation.order.providerOrderId,
          quote,
        })
      }

      const checkout = await provider.createCheckout({
        sku,
        subject,
        locale,
        countryCode,
        targetCycleIds,
        appliedCreditOrderId: quote.appliedCreditOrderId ?? undefined,
        overrideAmountCents: quote.deltaCents,
        creditDiscountCents: quote.unusedCreditCents,
        currency: quote.targetCurrency,
        successUrl,
        cancelUrl,
      })

      trackCheckout(request.headers, parsed.data.growth, provider.id, checkout.providerSessionId)
      const paddleConfig = provider.id === 'paddle' ? getPublicPaddleConfig() : null
      const creemConfig = provider.id === 'creem' ? getPublicCreemConfig() : null
      return reply({
        provider: provider.id,
        instantUpgrade: false,
        checkoutUrl: checkout.checkoutUrl || null,
        providerSessionId: checkout.providerSessionId,
        successUrl,
        ...(paddleConfig ? {
          paddle: {
            env: paddleConfig.env,
            clientToken: paddleConfig.clientToken,
          },
        } : {}),
        ...(creemConfig ? { creem: creemConfig } : {}),
        quote,
      })
    }

    const quote = await computeUpgradeQuote(ledger, subject, undefined, currency)
    const checkout = await provider.createCheckout({
      sku,
      subject,
      locale,
      countryCode,
      targetCycleIds,
      currency,
      successUrl,
      cancelUrl,
    })

    trackCheckout(request.headers, parsed.data.growth, provider.id, checkout.providerSessionId)
    const paddleConfig = provider.id === 'paddle' ? getPublicPaddleConfig() : null
    const creemConfig = provider.id === 'creem' ? getPublicCreemConfig() : null
    return reply({
      provider: provider.id,
      instantUpgrade: false,
      checkoutUrl: checkout.checkoutUrl || null,
      providerSessionId: checkout.providerSessionId,
      successUrl,
      ...(paddleConfig ? {
        paddle: {
          env: paddleConfig.env,
          clientToken: paddleConfig.clientToken,
        },
      } : {}),
      ...(creemConfig ? { creem: creemConfig } : {}),
      quote,
    })
  } catch (error) {
    if (error instanceof BillingUnavailableError) {
      return reply({ error: 'billing_unavailable' }, 503)
    }
    return reply({ error: 'billing_unavailable' }, 503)
  }
}
