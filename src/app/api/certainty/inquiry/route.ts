import { NextResponse } from 'next/server'
import { z } from 'zod'
import {
  CERTAINTY_TIER_IDS,
  getCertaintyTier,
  resolveCertaintyCheckoutUrl,
} from '@/lib/billing/certainty-tiers'
import { getDurableLedger } from '@/lib/billing/ledger'
import {
  consumeFeedbackRateLimit,
  escapeHtml,
  getClientIp,
  hashClientIp,
  isAllowedFeedbackOrigin,
  MemoryFeedbackRateLimiter,
  readFeedbackJson,
} from '@/lib/feedback'
import { encryptStudentEmail, resolveWorkspaceSigningSecret } from '@/lib/student-crypto'

export const runtime = 'nodejs'
export const maxDuration = 30

const LOCAL_FALLBACK_SALT = 'local-certainty-rate-limit-salt-32ch'
const fallbackLimiter = new MemoryFeedbackRateLimiter()

const certaintyInquirySchema = z
  .object({
    tierId: z.enum(CERTAINTY_TIER_IDS),
    email: z
      .string()
      .trim()
      .email()
      .max(254)
      .transform((value) => value.toLowerCase()),
    locale: z.enum(['en', 'zh', 'ru', 'de', 'fr', 'es']),
    targetTrackOrPrograms: z.string().trim().max(300).optional().default(''),
    notes: z.string().trim().max(1_500).optional().default(''),
    consentNoGuarantee: z.literal(true),
    website: z.string().max(200).optional().default(''),
  })
  .strict()

function reply(
  body: object,
  status = 200,
  extraHeaders: Record<string, string> = {},
) {
  return NextResponse.json(body, {
    status,
    headers: {
      'Cache-Control': 'private, no-store',
      'X-Content-Type-Options': 'nosniff',
      ...extraHeaders,
    },
  })
}

async function forwardInquiryEmail(params: {
  inquiryId: string
  tierId: (typeof CERTAINTY_TIER_IDS)[number]
  priceDisplay: string
  email: string
  locale: string
  targetTrackOrPrograms: string
  notes: string
  checkoutUrl: string | null
}): Promise<'skipped' | 'sent' | 'failed'> {
  const apiKey = process.env.RESEND_API_KEY?.trim()
  const from = process.env.RESEND_FROM?.trim()
  const recipient = process.env.CONTACT_RECIPIENT?.trim()
  if (!apiKey || !from || !recipient) return 'skipped'

  const rows: Array<[string, string]> = [
    ['Inquiry ID', params.inquiryId],
    ['Certainty Tier', `${params.tierId} (${params.priceDisplay})`],
    ['Applicant Email', params.email],
    ['Locale', params.locale],
    ['Target Track / Programs', params.targetTrackOrPrograms || 'Not specified'],
    ['Compliance Consent', 'Confirmed no admission guarantee & $0 official CSC portal'],
    ['Checkout Link Sent', params.checkoutUrl ?? 'Waitlist / Manual follow-up'],
  ]

  const htmlRows = rows
    .map(
      ([label, value]) =>
        `<tr><th align="left" style="padding:4px 12px 4px 0;">${escapeHtml(label)}</th><td style="padding:4px 0;">${escapeHtml(value)}</td></tr>`,
    )
    .join('')

  const html = `<h1>[Certainty Inquiry] Study in China Atlas</h1><table>${htmlRows}</table><h2>Notes</h2><p>${escapeHtml(params.notes || 'None').replace(/\r?\n/g, '<br />')}</p>`
  const text = `${rows.map(([k, v]) => `${k}: ${v}`).join('\n')}\n\nNotes:\n${params.notes || 'None'}`

  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), 7_000)

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: [recipient],
        reply_to: params.email,
        subject: `[Certainty Inquiry] ${params.tierId} (${params.priceDisplay})`,
        html,
        text,
      }),
      cache: 'no-store',
      signal: controller.signal,
    })

    return response.ok ? 'sent' : 'failed'
  } catch {
    return 'failed'
  } finally {
    clearTimeout(timeout)
  }
}

export async function POST(request: Request) {
  if (
    !isAllowedFeedbackOrigin(
      request.headers.get('origin'),
      request.url,
      process.env,
    )
  ) {
    return reply({ ok: false, error: 'forbidden' }, 403)
  }

  let rawBody: unknown
  try {
    rawBody = await readFeedbackJson(request)
  } catch {
    return reply({ ok: false, error: 'invalid_request' }, 400)
  }

  const parsed = certaintyInquirySchema.safeParse(rawBody)
  if (!parsed.success) {
    return reply({ ok: false, error: 'invalid_request' }, 400)
  }
  const inquiry = parsed.data

  if (inquiry.website.length > 0) {
    return reply({ ok: true, status: 'received' }, 202)
  }

  const redisUrl = process.env.UPSTASH_REDIS_REST_URL?.trim()
  const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN?.trim()
  const salt = process.env.RATE_LIMIT_SALT?.trim() ?? ''
  const clientIp = getClientIp(request.headers)

  if (redisUrl && redisToken && salt.length >= 32) {
    try {
      const hashedIp = hashClientIp(clientIp, salt)
      const rateLimit = await consumeFeedbackRateLimit(`certainty:${hashedIp}`, {
        limit: 8,
      })
      if (!rateLimit.allowed) {
        return reply({ ok: false, error: 'rate_limited' }, 429, {
          'Retry-After': String(rateLimit.retryAfterSeconds),
        })
      }
    } catch {
      return reply({ ok: false, error: 'service_unavailable' }, 502)
    }
  } else if (process.env.VERCEL_ENV === 'production') {
    return reply({ ok: false, error: 'service_unavailable' }, 502)
  } else {
    const hashedIp = hashClientIp(clientIp, LOCAL_FALLBACK_SALT)
    const rateLimit = fallbackLimiter.consume(`certainty:${hashedIp}`, 8)
    if (!rateLimit.allowed) {
      return reply({ ok: false, error: 'rate_limited' }, 429, {
        'Retry-After': String(rateLimit.retryAfterSeconds),
      })
    }
  }

  const tier = getCertaintyTier(inquiry.tierId)
  const checkoutUrl = resolveCertaintyCheckoutUrl(inquiry.tierId, process.env)
  const secret = resolveWorkspaceSigningSecret()
  const emailEnc = secret ? encryptStudentEmail(inquiry.email, secret) : null

  try {
    const ledger = getDurableLedger()
    const record = await ledger.recordCertaintyInquiry({
      tierId: inquiry.tierId,
      emailEnc,
      locale: inquiry.locale,
      targetTrackOrPrograms: inquiry.targetTrackOrPrograms,
      notes: inquiry.notes,
      consentNoGuarantee: true,
    })

    const emailOutcome = await forwardInquiryEmail({
      inquiryId: record.id,
      tierId: inquiry.tierId,
      priceDisplay: tier.priceDisplay,
      email: inquiry.email,
      locale: inquiry.locale,
      targetTrackOrPrograms: inquiry.targetTrackOrPrograms,
      notes: inquiry.notes,
      checkoutUrl,
    })

    if (emailOutcome === 'failed') {
      return reply({ ok: false, error: 'service_unavailable' }, 502)
    }

    return reply(
      {
        ok: true,
        status: 'received',
        inquiryId: record.id,
        tierId: inquiry.tierId,
        checkoutUrl,
      },
      200,
    )
  } catch {
    return reply({ ok: false, error: 'service_unavailable' }, 502)
  }
}
