import { NextResponse } from 'next/server'
import { z } from 'zod'
import { isPublicLocale, type LaunchLocale } from '@/i18n/config'
import { invalidateEntitlementCache } from '@/lib/billing/entitlements'
import { getDurableLedger } from '@/lib/billing/ledger'
import { escapeHtml, readFeedbackJson } from '@/lib/feedback'
import { loadStudentSession, studentReply, studentWorkspaceOrigin } from '@/lib/student-account'
import { encryptStudentEmail, verifyUnsubscribeToken } from '@/lib/student-crypto'

export const runtime = 'nodejs'
export const maxDuration = 30

const MAX_FORM_BYTES = 16_384

const unsubscribeJsonSchema = z.object({
  unsubscribeToken: z.string().trim().min(1).max(512),
}).strict()

const subscribeSchema = z.object({
  consent: z.literal(true),
  email: z.string().trim().max(254).email().transform(value => value.toLowerCase()),
  cycleIds: z.array(z.string().trim().min(1).max(200)).max(20).transform(ids => [...new Set(ids)]),
  locale: z.enum(['en', 'zh', 'ru', 'de', 'fr', 'es']).default('en'),
}).strict()

type UnsubscribePageCopy = {
  okTitle: string
  okBody: string
  invalidTitle: string
  invalidBody: string
  homeLink: string
}

const unsubscribePageCopy: Record<LaunchLocale, UnsubscribePageCopy> = {
  en: {
    okTitle: 'Unsubscribed from deadline reminders',
    okBody: 'You have been unsubscribed from StudyInChina (Atlas AI) deadline reminder emails, and your encrypted reminder address has been cleared.',
    invalidTitle: 'Invalid or expired unsubscribe link',
    invalidBody: 'We could not verify this unsubscribe link. You can manage or delete your reminder settings from your student workspace.',
    homeLink: 'Return to StudyInChina',
  },
  zh: {
    okTitle: '已退订申请截止提醒邮件',
    okBody: '你已成功退订 StudyInChina（Atlas AI）的截止提醒邮件，加密保存的提醒邮箱已清除。',
    invalidTitle: '退订链接无效或已失效',
    invalidBody: '无法验证该退订链接。你可以在工作台管理提醒设置或删除账户资料。',
    homeLink: '返回 StudyInChina',
  },
  ru: {
    okTitle: 'Вы отписались от напоминаний о дедлайнах',
    okBody: 'Вы отписаны от уведомлений о дедлайнах StudyInChina (Atlas AI), а зашифрованный адрес для напоминаний удалён.',
    invalidTitle: 'Недействительная ссылка отписки',
    invalidBody: 'Не удалось проверить эту ссылку. Вы можете управлять напоминаниями или удалить данные в своём аккаунте.',
    homeLink: 'Вернуться в StudyInChina',
  },
  de: {
    okTitle: 'Von Frist-Erinnerungen abgemeldet',
    okBody: 'Sie wurden erfolgreich von den Frist-Erinnerungen von StudyInChina (Atlas AI) abgemeldet und Ihre verschlüsselte Erinnerungs-E-Mail wurde gelöscht.',
    invalidTitle: 'Ungültiger Abmeldelink',
    invalidBody: 'Dieser Abmeldelink konnte nicht bestätigt werden. Sie können Ihre Einstellungen direkt in Ihrem Arbeitsbereich verwalten.',
    homeLink: 'Zurück zu StudyInChina',
  },
  fr: {
    okTitle: 'Désinscription confirmée',
    okBody: 'Vous êtes désinscrit des rappels d’échéance StudyInChina (Atlas AI) et votre adresse e-mail chiffrée pour les rappels a été effacée.',
    invalidTitle: 'Lien de désinscription invalide',
    invalidBody: 'Nous n’avons pas pu vérifier ce lien. Vous pouvez gérer vos préférences ou supprimer vos données depuis votre espace étudiant.',
    homeLink: 'Retourner sur StudyInChina',
  },
  es: {
    okTitle: 'Suscripción a recordatorios cancelada',
    okBody: 'Te has dado de baja de los recordatorios de plazos de StudyInChina (Atlas AI) y se ha eliminado tu correo cifrado para avisos.',
    invalidTitle: 'Enlace de baja no válido',
    invalidBody: 'No pudimos verificar este enlace. Puedes gestionar tus recordatorios o eliminar tus datos desde tu espacio de estudiante.',
    homeLink: 'Volver a StudyInChina',
  },
}

function renderUnsubscribeHtml(locale: LaunchLocale, valid: boolean): string {
  const copy = unsubscribePageCopy[locale] ?? unsubscribePageCopy.en
  const title = valid ? copy.okTitle : copy.invalidTitle
  const body = valid ? copy.okBody : copy.invalidBody
  const homeHref = `/${locale}`

  return `<!doctype html>
<html lang="${escapeHtml(locale)}">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${escapeHtml(title)} | StudyInChina</title>
</head>
<body style="margin:0;padding:32px 16px;background:#f7f5f0;color:#171717;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;">
  <main style="max-width:520px;margin:0 auto;background:#ffffff;border:1px solid #e5e0d5;border-radius:14px;padding:28px;">
    <p style="margin:0 0 10px;font-size:12px;font-weight:600;letter-spacing:0.05em;text-transform:uppercase;color:#1b5e4a;">StudyInChina · Atlas AI</p>
    <h1 style="margin:0 0 12px;font-size:22px;line-height:1.3;color:#141414;">${escapeHtml(title)}</h1>
    <p style="margin:0 0 22px;font-size:15px;line-height:1.6;color:#333333;">${escapeHtml(body)}</p>
    <a href="${escapeHtml(homeHref)}" style="display:inline-block;padding:10px 16px;background:#1b5e4a;color:#ffffff;text-decoration:none;border-radius:8px;font-weight:600;font-size:14px;">${escapeHtml(copy.homeLink)}</a>
  </main>
</body>
</html>`
}

async function performUnsubscribe(subject: string) {
  const ledger = getDurableLedger()
  const existing = await ledger.getReminderSubscription(subject)
  await ledger.unsubscribeReminderBySubject(subject)
  await invalidateEntitlementCache(subject)
  return existing
}

async function readBoundedText(request: Request): Promise<string> {
  const contentLength = request.headers.get('content-length')
  if (contentLength && Number(contentLength) > MAX_FORM_BYTES) {
    throw new Error('payload_too_large')
  }
  const text = await request.text()
  if (Buffer.byteLength(text, 'utf8') > MAX_FORM_BYTES) {
    throw new Error('payload_too_large')
  }
  return text
}

export async function GET(request: Request) {
  const url = new URL(request.url)
  const token = url.searchParams.get('unsubscribe') ?? ''
  const rawLocale = url.searchParams.get('locale') ?? ''
  const subject = token ? verifyUnsubscribeToken(token) : null

  if (!subject) {
    const fallbackLocale: LaunchLocale = isPublicLocale(rawLocale) ? rawLocale : 'en'
    return new NextResponse(renderUnsubscribeHtml(fallbackLocale, false), {
      status: 400,
      headers: {
        'Content-Type': 'text/html; charset=utf-8',
        'Cache-Control': 'private, no-store',
        'X-Content-Type-Options': 'nosniff',
      },
    })
  }

  try {
    const existing = await performUnsubscribe(subject)
    const locale: LaunchLocale = isPublicLocale(rawLocale)
      ? rawLocale
      : existing?.locale && isPublicLocale(existing.locale)
        ? existing.locale
        : 'en'

    return new NextResponse(renderUnsubscribeHtml(locale, true), {
      status: 200,
      headers: {
        'Content-Type': 'text/html; charset=utf-8',
        'Cache-Control': 'private, no-store',
        'X-Content-Type-Options': 'nosniff',
      },
    })
  } catch {
    return studentReply({ error: 'unavailable' }, 503)
  }
}

export async function POST(request: Request) {
  if (!studentWorkspaceOrigin(request)) return studentReply({ error: 'forbidden' }, 403)

  const contentType = request.headers.get('content-type')?.toLowerCase() ?? ''
  if (contentType.includes('application/x-www-form-urlencoded')) {
    try {
      const text = await readBoundedText(request)
      const params = new URLSearchParams(text)
      if (params.get('List-Unsubscribe') !== 'One-Click') {
        return studentReply({ error: 'invalid_request' }, 400)
      }
      const url = new URL(request.url)
      const token = params.get('unsubscribeToken')
        ?? params.get('unsubscribe')
        ?? url.searchParams.get('unsubscribe')
        ?? url.searchParams.get('token')
        ?? ''
      const subject = token ? verifyUnsubscribeToken(token) : null
      if (!subject) return studentReply({ error: 'invalid_token' }, 400)
      await performUnsubscribe(subject)
      return studentReply({ status: 'unsubscribed', ok: true })
    } catch (error) {
      if (error instanceof Error && error.message === 'payload_too_large') {
        return studentReply({ error: 'invalid_request' }, 400)
      }
      return studentReply({ error: 'unavailable' }, 503)
    }
  }

  const rawBody = await readFeedbackJson(request).catch(() => null)
  if (!rawBody || typeof rawBody !== 'object') {
    return studentReply({ error: 'invalid_request' }, 400)
  }

  const unsubParsed = unsubscribeJsonSchema.safeParse(rawBody)
  if (unsubParsed.success) {
    const subject = verifyUnsubscribeToken(unsubParsed.data.unsubscribeToken)
    if (!subject) return studentReply({ error: 'invalid_token' }, 400)
    try {
      await performUnsubscribe(subject)
      return studentReply({ status: 'unsubscribed', ok: true })
    } catch {
      return studentReply({ error: 'unavailable' }, 503)
    }
  }

  const subParsed = subscribeSchema.safeParse(rawBody)
  if (!subParsed.success) {
    return studentReply({ error: 'invalid_request' }, 400)
  }

  try {
    const session = await loadStudentSession(request)
    if (!session) return studentReply({ error: 'unauthorized' }, 401)
    const subject = session.subject ?? session.account
    const ledger = getDurableLedger()
    const emailEnc = encryptStudentEmail(subParsed.data.email)
    const nowIso = new Date().toISOString()
    const existing = await ledger.getReminderSubscription(subject)
    await ledger.upsertReminderSubscription({
      subject,
      emailEnc,
      locale: subParsed.data.locale,
      cycleIds: subParsed.data.cycleIds,
      unsubscribedAt: null,
      createdAt: existing?.createdAt ?? nowIso,
      updatedAt: nowIso,
    })
    await invalidateEntitlementCache(subject)
    return studentReply({
      status: 'subscribed',
      reminderOptIn: true,
      cycleIds: subParsed.data.cycleIds,
    })
  } catch {
    return studentReply({ error: 'unavailable' }, 503)
  }
}
