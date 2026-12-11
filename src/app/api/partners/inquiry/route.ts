import { NextResponse } from 'next/server'
import { z } from 'zod'
import {
  consumeFeedbackRateLimit,
  escapeHtml,
  getClientIp,
  hashClientIp,
  isAllowedFeedbackOrigin,
  readFeedbackJson,
} from '@/lib/feedback'

export const runtime = 'nodejs'
export const maxDuration = 30

const partnerInquirySchema = z.object({
  orgType: z.enum([
    'university',
    'government_association',
    'high_school_counselor',
    'agency',
    'data_buyer',
  ]),
  organizationName: z.string().trim().min(2).max(160),
  contactName: z.string().trim().min(2).max(120),
  email: z.string().trim().max(254).email().transform((v) => v.toLowerCase()),
  countryOrProvince: z.string().trim().min(2).max(120),
  tierInterest: z.string().trim().max(120).optional().default(''),
  message: z.string().trim().min(10).max(2_500),
  locale: z.enum(['en', 'zh', 'ru', 'de', 'fr', 'es']).default('en'),
  consent: z.literal(true),
  website: z.string().max(200).optional().default(''),
}).strict()

const ORG_TYPE_LABELS: Record<z.infer<typeof partnerInquirySchema>['orgType'], string> = {
  university: 'University / ISO (高校国际教育学院/招生办)',
  government_association: 'Government / Association (省市教育厅/交流协会)',
  high_school_counselor: 'Overseas High School / University Office (海外中学/大学国际处)',
  agency: 'Licensed Recruitment Agency (合规留学机构)',
  data_buyer: 'Institutional Data / API Buyer (数据/科研机构采购)',
}

function reply(body: object, status = 200, extraHeaders: Record<string, string> = {}) {
  return NextResponse.json(body, {
    status,
    headers: { 'Cache-Control': 'private, no-store', 'X-Content-Type-Options': 'nosniff', ...extraHeaders },
  })
}

export async function POST(request: Request) {
  if (!isAllowedFeedbackOrigin(request.headers.get('origin'), request.url, process.env)) {
    return reply({ ok: false, error: 'forbidden' }, 403)
  }

  let rawBody: unknown
  try {
    rawBody = await readFeedbackJson(request)
  } catch {
    return reply({ ok: false, error: 'invalid_request' }, 400)
  }

  const parsed = partnerInquirySchema.safeParse(rawBody)
  if (!parsed.success) {
    return reply({ ok: false, error: 'invalid_request' }, 400)
  }
  const inquiry = parsed.data

  if (inquiry.website.length > 0) {
    return reply({ ok: true }, 202)
  }

  try {
    const salt = process.env.RATE_LIMIT_SALT ?? ''
    if (salt.length >= 32 || process.env.NODE_ENV === 'production') {
      const hashedIp = hashClientIp(getClientIp(request.headers), salt)
      const rateLimit = await consumeFeedbackRateLimit(`partner:${hashedIp}`, { limit: 6 })
      if (!rateLimit.allowed) {
        return reply({ ok: false, error: 'rate_limited' }, 429, {
          'Retry-After': String(rateLimit.retryAfterSeconds),
        })
      }
    }
  } catch {
    return reply({ ok: false, error: 'service_unavailable' }, 503)
  }

  const apiKey = process.env.RESEND_API_KEY
  const from = process.env.RESEND_FROM
  const recipient = process.env.CONTACT_RECIPIENT

  if (!apiKey || !from || !recipient) {
    if (process.env.NODE_ENV === 'production') {
      return reply({ ok: false, error: 'service_unavailable' }, 502)
    }
    return reply({ ok: true, delivered: false }, 202)
  }

  const rows: Array<[string, string]> = [
    ['Partner Type', ORG_TYPE_LABELS[inquiry.orgType]],
    ['Organization', inquiry.organizationName],
    ['Contact Person', inquiry.contactName],
    ['Work Email', inquiry.email],
    ['Region / Country', inquiry.countryOrProvince],
    ['Interest / Tier', inquiry.tierInterest || 'Not specified'],
    ['Locale', inquiry.locale],
  ]

  const htmlRows = rows
    .map(([label, val]) => `<tr><th align="left" style="padding:4px 12px 4px 0;">${escapeHtml(label)}</th><td style="padding:4px 0;">${escapeHtml(val)}</td></tr>`)
    .join('')

  const html = `<h1>[Partner Inquiry] Study in China Atlas</h1><table>${htmlRows}</table><h2>Message</h2><p>${escapeHtml(inquiry.message).replace(/\r?\n/g, '<br />')}</p>`
  const text = `${rows.map(([k, v]) => `${k}: ${v}`).join('\n')}\n\nMessage:\n${inquiry.message}`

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
        reply_to: inquiry.email,
        subject: `[Partner Inquiry] ${inquiry.organizationName} (${inquiry.orgType})`,
        html,
        text,
      }),
      cache: 'no-store',
      signal: controller.signal,
    })

    if (!response.ok) {
      return reply({ ok: false, error: 'service_unavailable' }, 502)
    }
    return reply({ ok: true, delivered: true }, 202)
  } catch {
    return reply({ ok: false, error: 'service_unavailable' }, 502)
  } finally {
    clearTimeout(timeout)
  }
}
