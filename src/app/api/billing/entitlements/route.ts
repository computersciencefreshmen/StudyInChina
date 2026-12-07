import { NextResponse } from 'next/server'
import { computeUpgradeQuote, getEntitlements } from '@/lib/billing/entitlements'
import { getDurableLedger } from '@/lib/billing/ledger'
import { getPublicPaddleConfig } from '@/lib/billing/paddle-provider'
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

function resolveSessionSubject(session: NonNullable<Awaited<ReturnType<typeof loadStudentSession>>>): string {
  const maybeWithSubject = session as { subject?: unknown; account: string }
  return typeof maybeWithSubject.subject === 'string' && maybeWithSubject.subject
    ? maybeWithSubject.subject
    : maybeWithSubject.account
}

export async function GET(request: Request) {
  try {
    const ledger = getDurableLedger()
    const paddleConfig = getPublicPaddleConfig()
    const billing = {
      configured: paddleConfig.configured,
      env: paddleConfig.env,
      ledgerKind: ledger.kind,
      hasClientToken: Boolean(paddleConfig.clientToken),
    }
    const [availability, session] = await Promise.all([
      ledger.getTier3SlotAvailability(),
      loadStudentSession(request).catch(() => null),
    ])

    if (!session) {
      return reply({
        authenticated: false,
        entitlement: null,
        upgradeQuote: null,
        slotsRemainingThisWeek: availability.slotsRemainingThisWeek,
        tier3Availability: availability,
        billing,
      })
    }

    const subject = resolveSessionSubject(session)
    const [entitlement, upgradeQuote] = await Promise.all([
      getEntitlements(subject, ledger),
      computeUpgradeQuote(ledger, subject),
    ])

    return reply({
      authenticated: true,
      subject,
      entitlement,
      upgradeQuote,
      slotsRemainingThisWeek: availability.slotsRemainingThisWeek,
      tier3Availability: availability,
      billing,
    })
  } catch {
    return reply({ error: 'unavailable' }, 503)
  }
}
