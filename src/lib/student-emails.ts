import type { LaunchLocale } from '@/i18n/config'
import { escapeHtml } from './feedback/security'

export type RenderedEmail = {
  subject: string
  text: string
  html: string
}

export type ReminderEmailInput = {
  locale: LaunchLocale
  programTitle: string
  universityName: string
  closesOn: string
  applyUrl: string
  unsubscribeUrl: string
}

function safeHttpUrl(value: string): string {
  try {
    const parsed = new URL(value)
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString()
    }
  } catch {
    // Fall back to a non-navigating hash if an invalid URL is passed.
  }
  return '#'
}

type OtpCopy = {
  subject: string
  heading: string
  intro: string
  codeLabel: string
  expiry: string
  ignore: string
  footer: string
}

const otpCopy: Record<LaunchLocale, OtpCopy> = {
  en: {
    subject: 'Your StudyInChina sign-in code',
    heading: 'StudyInChina · Atlas AI sign-in code',
    intro: 'Use the 8-digit verification code below to sign in to your StudyInChina workspace and Atlas AI toolkit.',
    codeLabel: 'Verification code',
    expiry: 'This code expires in 10 minutes.',
    ignore: 'If you did not request this sign-in code, you can safely ignore this email.',
    footer: 'Sent by StudyInChina (Atlas AI). Your email address is not stored in our login cache.',
  },
  zh: {
    subject: '你的 StudyInChina 登录验证码',
    heading: 'StudyInChina · Atlas AI 登录验证码',
    intro: '请使用下方 8 位验证码登录你的 StudyInChina 工作台与 Atlas AI 申请工具。',
    codeLabel: '验证码',
    expiry: '此验证码将在 10 分钟后失效。',
    ignore: '如果这不是你本人发起的操作，请直接忽略这封邮件。',
    footer: '由 StudyInChina（Atlas AI）发送。登录缓存不会保存你的邮箱地址。',
  },
  ru: {
    subject: 'Ваш код входа в StudyInChina',
    heading: 'StudyInChina · Код входа Atlas AI',
    intro: 'Используйте 8-значный код подтверждения ниже для входа в рабочее пространство StudyInChina и инструменты Atlas AI.',
    codeLabel: 'Код подтверждения',
    expiry: 'Срок действия кода — 10 минут.',
    ignore: 'Если вы не запрашивали этот код, просто проигнорируйте это письмо.',
    footer: 'Отправлено StudyInChina (Atlas AI). Ваш адрес электронной почты не сохраняется в кэше входа.',
  },
  de: {
    subject: 'Ihr StudyInChina-Anmeldecode',
    heading: 'StudyInChina · Atlas AI Anmeldecode',
    intro: 'Verwenden Sie den folgenden 8-stelligen Code, um sich in Ihrem StudyInChina-Arbeitsbereich und bei Atlas AI anzumelden.',
    codeLabel: 'Bestätigungscode',
    expiry: 'Dieser Code ist 10 Minuten lang gültig.',
    ignore: 'Falls Sie diesen Code nicht angefordert haben, können Sie diese E-Mail ignorieren.',
    footer: 'Gesendet von StudyInChina (Atlas AI). Ihre E-Mail-Adresse wird im Login-Cache nicht gespeichert.',
  },
  fr: {
    subject: 'Votre code de connexion StudyInChina',
    heading: 'StudyInChina · Code de connexion Atlas AI',
    intro: 'Utilisez le code à 8 chiffres ci-dessous pour accéder à votre espace StudyInChina et aux outils Atlas AI.',
    codeLabel: 'Code de vérification',
    expiry: 'Ce code expire dans 10 minutes.',
    ignore: 'Si vous n’êtes pas à l’origine de cette demande, vous pouvez ignorer cet e-mail.',
    footer: 'Envoyé par StudyInChina (Atlas AI). Votre adresse e-mail n’est pas conservée dans le cache de connexion.',
  },
  es: {
    subject: 'Tu código de acceso a StudyInChina',
    heading: 'StudyInChina · Código de acceso Atlas AI',
    intro: 'Usa el siguiente código de 8 dígitos para iniciar sesión en tu espacio de StudyInChina y las herramientas de Atlas AI.',
    codeLabel: 'Código de verificación',
    expiry: 'Este código caduca en 10 minutos.',
    ignore: 'Si no solicitaste este código, puedes ignorar este mensaje con tranquilidad.',
    footer: 'Enviado por StudyInChina (Atlas AI). Tu correo no se almacena en la caché de inicio de sesión.',
  },
}

export function renderOtpEmail(locale: LaunchLocale, code: string): RenderedEmail {
  const copy = otpCopy[locale] ?? otpCopy.en
  const cleanCode = code.trim()
  const safeCode = escapeHtml(cleanCode)

  const text = [
    copy.heading,
    '',
    copy.intro,
    `${copy.codeLabel}: ${cleanCode}`,
    '',
    copy.expiry,
    copy.ignore,
    '',
    copy.footer,
  ].join('\n')

  const html = `<!doctype html>
<html lang="${escapeHtml(locale)}">
<body style="margin:0;padding:24px;background:#f7f5f0;color:#171717;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:560px;margin:0 auto;background:#ffffff;border:1px solid #e5e0d5;border-radius:12px;padding:28px;">
    <tr><td>
      <p style="margin:0 0 12px;font-size:13px;font-weight:600;letter-spacing:0.04em;text-transform:uppercase;color:#1b5e4a;">StudyInChina · Atlas AI</p>
      <h1 style="margin:0 0 14px;font-size:20px;line-height:1.3;color:#141414;">${escapeHtml(copy.heading)}</h1>
      <p style="margin:0 0 20px;font-size:15px;line-height:1.6;color:#333333;">${escapeHtml(copy.intro)}</p>
      <div style="margin:0 0 20px;padding:16px 20px;background:#f3f6f4;border:1px solid #d7e3dc;border-radius:10px;text-align:center;">
        <div style="font-size:12px;color:#4a5a52;margin-bottom:6px;">${escapeHtml(copy.codeLabel)}</div>
        <div style="font-size:30px;font-weight:700;letter-spacing:0.22em;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;color:#103a2d;">${safeCode}</div>
      </div>
      <p style="margin:0 0 8px;font-size:14px;line-height:1.5;color:#333333;">${escapeHtml(copy.expiry)}</p>
      <p style="margin:0 0 20px;font-size:14px;line-height:1.5;color:#555555;">${escapeHtml(copy.ignore)}</p>
      <hr style="border:none;border-top:1px solid #ece8df;margin:20px 0;" />
      <p style="margin:0;font-size:12px;line-height:1.5;color:#6b6b6b;">${escapeHtml(copy.footer)}</p>
    </td></tr>
  </table>
</body>
</html>`

  return { subject: copy.subject, text, html }
}

type ReminderCopy = {
  subjectPrefix: string
  heading: string
  intro: string
  programLabel: string
  universityLabel: string
  closesLabel: string
  applyCta: string
  disclaimer: string
  unsubscribeLabel: string
  footer: string
}

const reminderCopy: Record<LaunchLocale, ReminderCopy> = {
  en: {
    subjectPrefix: 'Application deadline reminder',
    heading: 'Upcoming application deadline',
    intro: 'You opted in to deadline alerts from StudyInChina (Atlas AI) for your shortlisted program.',
    programLabel: 'Program',
    universityLabel: 'University',
    closesLabel: 'Official deadline',
    applyCta: 'Open official application portal',
    disclaimer: 'Always verify final dates, fees, and document requirements on the official university portal before submitting.',
    unsubscribeLabel: 'Unsubscribe from deadline reminders in 1 click',
    footer: 'StudyInChina · Atlas AI — Independent source-backed admissions toolkit.',
  },
  zh: {
    subjectPrefix: '申请截止提醒',
    heading: '即将到来的申请截止日期',
    intro: '你已主动开启 StudyInChina（Atlas AI）的收藏项目截止提醒。',
    programLabel: '项目',
    universityLabel: '大学',
    closesLabel: '官方截止日期',
    applyCta: '前往学校官方申请入口',
    disclaimer: '提交前请务必在学校官方招生系统再次核对最终截止时间、费用与材料要求。',
    unsubscribeLabel: '一键退订截止提醒邮件',
    footer: 'StudyInChina · Atlas AI — 基于官方来源的独立留学申请工具。',
  },
  ru: {
    subjectPrefix: 'Напоминание о дедлайне',
    heading: 'Приближается срок подачи заявки',
    intro: 'Вы подписались на уведомления о дедлайнах от StudyInChina (Atlas AI) для выбранной программы.',
    programLabel: 'Программа',
    universityLabel: 'Университет',
    closesLabel: 'Официальный дедлайн',
    applyCta: 'Перейти на официальный портал подачи',
    disclaimer: 'Перед отправкой документов обязательно перепроверьте итоговые сроки, сборы и требования на официальном сайте вуза.',
    unsubscribeLabel: 'Отписаться от напоминаний в 1 клик',
    footer: 'StudyInChina · Atlas AI — независимый навигатор для поступающих с опорой на официальные источники.',
  },
  de: {
    subjectPrefix: 'Bewerbungsfrist-Erinnerung',
    heading: 'Bevorstehende Bewerbungsfrist',
    intro: 'Sie haben Frist-Erinnerungen von StudyInChina (Atlas AI) für Ihr gemerktes Programm aktiviert.',
    programLabel: 'Programm',
    universityLabel: 'Universität',
    closesLabel: 'Offizielle Frist',
    applyCta: 'Offizielles Bewerbungsportal öffnen',
    disclaimer: 'Bitte prüfen Sie endgültige Termine, Gebühren und Unterlagen vor der Einreichung stets direkt im offiziellen Hochschulportal.',
    unsubscribeLabel: 'Mit 1 Klick von Frist-Erinnerungen abmelden',
    footer: 'StudyInChina · Atlas AI — Unabhängiges Bewerbungs-Toolkit auf Basis offizieller Quellen.',
  },
  fr: {
    subjectPrefix: 'Rappel de date limite de candidature',
    heading: 'Échéance de candidature à venir',
    intro: 'Vous avez activé les alertes d’échéance StudyInChina (Atlas AI) pour ce programme suivi.',
    programLabel: 'Programme',
    universityLabel: 'Université',
    closesLabel: 'Date limite officielle',
    applyCta: 'Ouvrir le portail officiel de candidature',
    disclaimer: 'Vérifiez toujours les dates définitives, les frais et les pièces requises sur le portail officiel de l’université avant de postuler.',
    unsubscribeLabel: 'Se désinscrire des rappels en 1 clic',
    footer: 'StudyInChina · Atlas AI — Outil indépendant fondé sur les sources officielles.',
  },
  es: {
    subjectPrefix: 'Recordatorio de fecha límite',
    heading: 'Próxima fecha límite de solicitud',
    intro: 'Activaste las alertas de vencimiento de StudyInChina (Atlas AI) para este programa guardado.',
    programLabel: 'Programa',
    universityLabel: 'Universidad',
    closesLabel: 'Fecha límite oficial',
    applyCta: 'Abrir portal oficial de solicitud',
    disclaimer: 'Confirma siempre las fechas definitivas, tasas y requisitos documentales en el portal oficial de la universidad antes de enviar tu solicitud.',
    unsubscribeLabel: 'Cancelar suscripción a recordatorios en 1 clic',
    footer: 'StudyInChina · Atlas AI — Herramienta independiente respaldada por fuentes oficiales.',
  },
}

export function renderReminderEmail(input: ReminderEmailInput): RenderedEmail {
  const copy = reminderCopy[input.locale] ?? reminderCopy.en
  const programTitle = input.programTitle.trim()
  const universityName = input.universityName.trim()
  const closesOn = input.closesOn.trim()
  const applyUrl = safeHttpUrl(input.applyUrl)
  const unsubscribeUrl = safeHttpUrl(input.unsubscribeUrl)

  const subject = `[StudyInChina] ${copy.subjectPrefix}: ${programTitle} (${closesOn})`

  const text = [
    copy.heading,
    '',
    copy.intro,
    '',
    `${copy.programLabel}: ${programTitle}`,
    `${copy.universityLabel}: ${universityName}`,
    `${copy.closesLabel}: ${closesOn}`,
    `${copy.applyCta}: ${applyUrl}`,
    '',
    copy.disclaimer,
    '',
    `${copy.unsubscribeLabel}: ${unsubscribeUrl}`,
    copy.footer,
  ].join('\n')

  const html = `<!doctype html>
<html lang="${escapeHtml(input.locale)}">
<body style="margin:0;padding:24px;background:#f7f5f0;color:#171717;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:580px;margin:0 auto;background:#ffffff;border:1px solid #e5e0d5;border-radius:12px;padding:28px;">
    <tr><td>
      <p style="margin:0 0 10px;font-size:13px;font-weight:600;letter-spacing:0.04em;text-transform:uppercase;color:#1b5e4a;">StudyInChina · Atlas AI</p>
      <h1 style="margin:0 0 12px;font-size:20px;line-height:1.3;color:#141414;">${escapeHtml(copy.heading)}</h1>
      <p style="margin:0 0 18px;font-size:15px;line-height:1.6;color:#333333;">${escapeHtml(copy.intro)}</p>
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin:0 0 20px;background:#f8f7f3;border:1px solid #e7e2d8;border-radius:10px;padding:14px 16px;">
        <tr><td style="padding:4px 0;font-size:14px;"><strong>${escapeHtml(copy.programLabel)}:</strong> ${escapeHtml(programTitle)}</td></tr>
        <tr><td style="padding:4px 0;font-size:14px;"><strong>${escapeHtml(copy.universityLabel)}:</strong> ${escapeHtml(universityName)}</td></tr>
        <tr><td style="padding:4px 0;font-size:14px;"><strong>${escapeHtml(copy.closesLabel)}:</strong> ${escapeHtml(closesOn)}</td></tr>
      </table>
      <p style="margin:0 0 20px;">
        <a href="${escapeHtml(applyUrl)}" style="display:inline-block;padding:11px 18px;background:#1b5e4a;color:#ffffff;text-decoration:none;border-radius:8px;font-weight:600;font-size:14px;">${escapeHtml(copy.applyCta)}</a>
      </p>
      <p style="margin:0 0 18px;font-size:13px;line-height:1.55;color:#555555;">${escapeHtml(copy.disclaimer)}</p>
      <hr style="border:none;border-top:1px solid #ece8df;margin:18px 0;" />
      <p style="margin:0 0 8px;font-size:12px;line-height:1.5;">
        <a href="${escapeHtml(unsubscribeUrl)}" style="color:#1b5e4a;text-decoration:underline;">${escapeHtml(copy.unsubscribeLabel)}</a>
      </p>
      <p style="margin:0;font-size:12px;line-height:1.5;color:#6b6b6b;">${escapeHtml(copy.footer)}</p>
    </td></tr>
  </table>
</body>
</html>`

  return { subject, text, html }
}
