import { createHash } from 'node:crypto'
import { NextResponse } from 'next/server'
import { z } from 'zod'
import type { LaunchLocale } from '@/i18n/config'
import { getDurableLedger } from '@/lib/billing/ledger'
import {
  consumeFeedbackRateLimit,
  escapeHtml,
  getClientIp,
  hashClientIp,
  isAllowedFeedbackOrigin,
  readFeedbackJson,
} from '@/lib/feedback'
import { siteUrl } from '@/lib/site'
import { createUnsubscribeToken, encryptStudentEmail, resolveWorkspaceSigningSecret } from '@/lib/student-crypto'

export const runtime = 'nodejs'
export const maxDuration = 30

const subscribeSchema = z.object({
  email: z.string().trim().max(254).email().transform((v) => v.toLowerCase()),
  locale: z.enum(['en', 'zh', 'ru', 'de', 'fr', 'es']).default('en'),
  targetType: z.enum(['csc-2027', 'university', 'program', 'scholarship', 'mbbs', 'country', 'general']).default('general'),
  targetId: z.string().trim().min(1).max(160).default('global-2027'),
  targetLabel: z.string().trim().min(1).max(200).default('China 2027 Deadlines & Scholarships'),
  track: z.string().trim().max(80).optional().default(''),
  country: z.string().trim().max(80).optional().default(''),
  consent: z.literal(true),
  website: z.string().max(200).optional().default(''),
}).strict()

function reply(body: object, status = 200, extraHeaders: Record<string, string> = {}) {
  return NextResponse.json(body, {
    status,
    headers: { 'Cache-Control': 'private, no-store', 'X-Content-Type-Options': 'nosniff', ...extraHeaders },
  })
}

const confirmCopy: Record<LaunchLocale, { subject: string; heading: string; intro: string; unsub: string }> = {
  en: {
    subject: '2027 China Admissions & Scholarship Alerts — Subscribed',
    heading: 'You are subscribed to verified deadline alerts',
    intro: 'We will only notify you when official universities or scholarship portals announce verified deadlines, openings, or major policy updates (e.g., CSC Type A/B or CSCA changes).',
    unsub: 'Unsubscribe in 1 click',
  },
  zh: {
    subject: '2027 来华留学与奖学金官方截止提醒已开启',
    heading: '你已成功订阅官方核验截止提醒',
    intro: '我们仅在高校官网或国家留学基金委等官方渠道发布 2027 申请开放、截止日期或重要政策（如 CSC / CSCA）变更时向你发送通知，绝不发送垃圾营销邮件。',
    unsub: '一键退订提醒',
  },
  ru: {
    subject: 'Подписка на уведомления о дедлайнах (Китай 2027)',
    heading: 'Вы подписаны на проверенные напоминания о сроках',
    intro: 'Мы сообщим вам только при публикации официальных дат приёма и стипендий CSC или вузов Китая.',
    unsub: 'Отписаться в 1 клик',
  },
  de: {
    subject: 'Frist-Erinnerungen China 2027 — Aktiviert',
    heading: 'Sie erhalten jetzt geprüfte Frist-Erinnerungen',
    intro: 'Wir benachrichtigen Sie nur bei offiziell bestätigten Bewerbungsfristen und Stipendien-Updates.',
    unsub: 'Mit 1 Klick abmelden',
  },
  fr: {
    subject: 'Alertes échéances Chine 2027 — Activées',
    heading: 'Vous êtes inscrit aux alertes vérifiées',
    intro: 'Nous vous écrirons uniquement lors de publications officielles des universités chinoises ou du programme CSC.',
    unsub: 'Se désinscrire en 1 clic',
  },
  es: {
    subject: 'Alertas de plazos China 2027 — Activadas',
    heading: 'Suscripción a avisos verificados confirmada',
    intro: 'Solo te avisaremos cuando se publiquen fechas oficiales de admisión o becas CSC en portales oficiales.',
    unsub: 'Cancelar suscripción en 1 clic',
  },
}

async function sendConfirmationEmail(params: {
  email: string
  locale: LaunchLocale
  targetLabel: string
  unsubscribeUrl: string
}): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY
  const from = process.env.RESEND_FROM
  if (!apiKey || !from) return false

  const copy = confirmCopy[params.locale] ?? confirmCopy.en
  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), 5_000)

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: [params.email],
        subject: copy.subject,
        html: `
          <div style="font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;max-width:560px;margin:0 auto;padding:24px;color:#181818;">
            <p style="font-size:12px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:#1b5e4a;margin:0 0 8px;">Study in China Atlas</p>
            <h1 style="font-size:20px;margin:0 0 12px;">${escapeHtml(copy.heading)}</h1>
            <p style="font-size:15px;line-height:1.6;margin:0 0 12px;">${escapeHtml(copy.intro)}</p>
            <p style="font-size:14px;background:#f7f5f0;padding:12px 14px;border-radius:8px;margin:0 0 18px;">
              <strong>Tracking:</strong> ${escapeHtml(params.targetLabel)}
            </p>
            <p style="font-size:13px;color:#666;">
              <a href="${escapeHtml(params.unsubscribeUrl)}" style="color:#1b5e4a;">${escapeHtml(copy.unsub)}</a>
            </p>
          </div>
        `.trim(),
        text: `${copy.heading}\n\nTracking: ${params.targetLabel}\n\n${copy.intro}\n\n${copy.unsub}: ${params.unsubscribeUrl}`,
      }),
      cache: 'no-store',
      signal: controller.signal,
    })
    return response.ok
  } catch {
    return false
  } finally {
    clearTimeout(timeout)
  }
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

  const parsed = subscribeSchema.safeParse(rawBody)
  if (!parsed.success) {
    return reply({ ok: false, error: 'invalid_request' }, 400)
  }
  const input = parsed.data

  if (input.website.length > 0) {
    return reply({ ok: true, subscribed: true }, 202)
  }

  try {
    const salt = process.env.RATE_LIMIT_SALT ?? ''
    if (salt.length >= 32 || process.env.NODE_ENV === 'production') {
      const hashedIp = hashClientIp(getClientIp(request.headers), salt)
      const rateLimit = await consumeFeedbackRateLimit(`alerts:${hashedIp}`, { limit: 10 })
      if (!rateLimit.allowed) {
        return reply({ ok: false, error: 'rate_limited' }, 429, {
          'Retry-After': String(rateLimit.retryAfterSeconds),
        })
      }
    }
  } catch {
    return reply({ ok: false, error: 'service_unavailable' }, 503)
  }

  const cryptoSecret = resolveWorkspaceSigningSecret() ?? (
    process.env.NODE_ENV !== 'production' ? 'test-dev-signing-secret-at-least-32-chars' : null
  )
  if (!cryptoSecret) {
    return reply({ ok: false, error: 'service_unavailable' }, 503)
  }

  try {
    const subjectHash = createHash('sha256').update(input.email).digest('hex').slice(0, 32)
    const subject = `alert:${subjectHash}`
    const ledger = getDurableLedger()
    const existing = await ledger.getReminderSubscription(subject)
    const tag = [
      `${input.targetType}:${input.targetId}`,
      input.track ? `track:${input.track}` : null,
      input.country ? `country:${input.country}` : null,
    ].filter((v): v is string => Boolean(v))
    const mergedCycleIds = [...new Set([...(existing?.cycleIds ?? []), ...tag])].slice(0, 20)
    const nowIso = new Date().toISOString()

    await ledger.upsertReminderSubscription({
      subject,
      emailEnc: encryptStudentEmail(input.email, cryptoSecret),
      locale: input.locale,
      cycleIds: mergedCycleIds,
      unsubscribedAt: null,
      createdAt: existing?.createdAt ?? nowIso,
      updatedAt: nowIso,
    })

    const unsubToken = createUnsubscribeToken(subject, cryptoSecret)
    const unsubscribeUrl = new URL(
      `/api/student/reminders?unsubscribe=${encodeURIComponent(unsubToken)}&locale=${input.locale}`,
      siteUrl,
    ).toString()

    const emailSent = await sendConfirmationEmail({
      email: input.email,
      locale: input.locale,
      targetLabel: input.targetLabel,
      unsubscribeUrl,
    })

    return reply({
      ok: true,
      subscribed: true,
      emailSent,
      trackedCount: mergedCycleIds.length,
    })
  } catch {
    return reply({ ok: false, error: 'service_unavailable' }, 503)
  }
}
