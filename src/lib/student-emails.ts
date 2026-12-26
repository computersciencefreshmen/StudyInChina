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
  brandSubtitle: string
  greeting: string
  heading: string
  intro: string
  codeLabel: string
  expiry: string
  securityHeading: string
  securityBullets: readonly [string, string, string]
  footer: string
}

const otpCopy: Record<LaunchLocale, OtpCopy> = {
  en: {
    subject: 'Your Study in China Atlas sign-in code',
    brandSubtitle: 'Independent University & Scholarship Atlas',
    greeting: 'Hello,',
    heading: 'Welcome back to Study in China Atlas',
    intro: 'Use the 8-digit verification code below to sign in securely to your saved shortlist and application tools.',
    codeLabel: 'One-time verification code',
    expiry: 'This code expires in 10 minutes.',
    securityHeading: 'Security reminder',
    securityBullets: [
      'Never share this verification code with anyone.',
      'Our team will never contact you to ask for your sign-in code.',
      'If you did not request this code, you can safely ignore this email.',
    ],
    footer: 'Sent by Study in China Atlas · One-time verification to protect your privacy. Need help? support@studyinchinaatlas.com',
  },
  zh: {
    subject: '你的 Study in China Atlas 登录验证码',
    brandSubtitle: '独立中国高校与奖学金申请指南',
    greeting: '你好，同学！',
    heading: '欢迎回到 Study in China Atlas',
    intro: '请使用下方 8 位一次性验证码，安全登录你的收藏清单与申请规划工具。',
    codeLabel: '一次性验证码',
    expiry: '验证码有效期为 10 分钟，请尽快完成验证。',
    securityHeading: '安全提示',
    securityBullets: [
      '请勿将此验证码分享给任何人。',
      '我们的团队绝不会主动向你索要登录验证码。',
      '如果这不是你本人的操作，请直接忽略此邮件。',
    ],
    footer: '由 Study in China Atlas 发送 · 一次性验证以保护你的隐私。如需帮助，请联系 support@studyinchinaatlas.com',
  },
  ru: {
    subject: 'Ваш код входа в Study in China Atlas',
    brandSubtitle: 'Независимый гид по вузам и стипендиям Китая',
    greeting: 'Здравствуйте!',
    heading: 'С возвращением в Study in China Atlas',
    intro: 'Используйте 8-значный одноразовый код ниже, чтобы безопасно войти в ваш список программ и инструменты поступления.',
    codeLabel: 'Одноразовый код входа',
    expiry: 'Код действителен в течение 10 минут.',
    securityHeading: 'Напоминание о безопасности',
    securityBullets: [
      'Никому не передавайте этот код подтверждения.',
      'Наша команда никогда не запрашивает коды входа.',
      'Если вы не запрашивали этот код, просто проигнорируйте это письмо.',
    ],
    footer: 'Отправлено Study in China Atlas · Одноразовая проверка для защиты вашей конфиденциальности. Вопросы? support@studyinchinaatlas.com',
  },
  de: {
    subject: 'Ihr Anmeldecode für Study in China Atlas',
    brandSubtitle: 'Unabhängiger Hochschul- & Stipendien-Atlas für China',
    greeting: 'Hallo!',
    heading: 'Willkommen zurück bei Study in China Atlas',
    intro: 'Verwenden Sie den folgenden 8-stelligen Einmalcode, um sich sicher bei Ihrer Merkliste und Ihren Bewerbungstools anzumelden.',
    codeLabel: 'Einmaliger Bestätigungscode',
    expiry: 'Dieser Code ist 10 Minuten lang gültig.',
    securityHeading: 'Sicherheitshinweis',
    securityBullets: [
      'Geben Sie diesen Bestätigungscode niemals an andere Personen weiter.',
      'Unser Team wird Sie niemals nach Ihrem Anmeldecode fragen.',
      'Falls Sie diesen Code nicht angefordert haben, können Sie diese E-Mail einfach ignorieren.',
    ],
    footer: 'Gesendet von Study in China Atlas · Einmalige Bestätigung zum Schutz Ihrer Privatsphäre. Hilfe: support@studyinchinaatlas.com',
  },
  fr: {
    subject: 'Votre code de connexion Study in China Atlas',
    brandSubtitle: 'Atlas indépendant des universités et bourses en Chine',
    greeting: 'Bonjour,',
    heading: 'Bon retour sur Study in China Atlas',
    intro: 'Utilisez le code de vérification à 8 chiffres ci-dessous pour vous connecter en toute sécurité à votre sélection et à vos outils de candidature.',
    codeLabel: 'Code de vérification à usage unique',
    expiry: 'Ce code expire dans 10 minutes.',
    securityHeading: 'Rappel de sécurité',
    securityBullets: [
      'Ne partagez jamais ce code de vérification avec qui que ce soit.',
      'Notre équipe ne vous demandera jamais votre code de connexion.',
      'Si vous n’êtes pas à l’origine de cette demande, vous pouvez ignorer cet e-mail en toute sécurité.',
    ],
    footer: 'Envoyé par Study in China Atlas · Vérification à usage unique pour protéger votre confidentialité. Besoin d’aide ? support@studyinchinaatlas.com',
  },
  es: {
    subject: 'Tu código de acceso a Study in China Atlas',
    brandSubtitle: 'Atlas independiente de universidades y becas en China',
    greeting: '¡Hola!',
    heading: 'Te damos la bienvenida de nuevo a Study in China Atlas',
    intro: 'Usa el siguiente código de verificación de 8 dígitos para iniciar sesión de forma segura en tu lista guardada y tus herramientas de solicitud.',
    codeLabel: 'Código de verificación de un solo uso',
    expiry: 'Este código caduca en 10 minutos.',
    securityHeading: 'Aviso de seguridad',
    securityBullets: [
      'No compartas nunca este código de verificación con nadie.',
      'Nuestro equipo nunca te pedirá tu código de acceso.',
      'Si no solicitaste este código, puedes ignorar este correo con total tranquilidad.',
    ],
    footer: 'Enviado por Study in China Atlas · Verificación de un solo uso para proteger tu privacidad. ¿Necesitas ayuda? support@studyinchinaatlas.com',
  },
}

export function renderOtpEmail(locale: LaunchLocale, code: string): RenderedEmail {
  const copy = otpCopy[locale] ?? otpCopy.en
  const cleanCode = code.trim()
  const safeCode = escapeHtml(cleanCode)
  const safeLocale = escapeHtml(locale)

  const text = [
    `Study in China Atlas — ${copy.brandSubtitle}`,
    '',
    copy.greeting,
    copy.heading,
    '',
    copy.intro,
    '',
    `${copy.codeLabel}: ${cleanCode}`,
    copy.expiry,
    '',
    `${copy.securityHeading}:`,
    ...copy.securityBullets.map((bullet) => `- ${bullet}`),
    '',
    copy.footer,
  ].join('\n')

  const securityBulletsHtml = copy.securityBullets
    .map(
      (bullet, index) =>
        `<li style="margin:${index < copy.securityBullets.length - 1 ? '0 0 4px' : '0'};">${escapeHtml(bullet)}</li>`,
    )
    .join('')

  const html = `<!doctype html>
<html lang="${safeLocale}">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="x-apple-disable-message-reformatting" />
  <title>${escapeHtml(copy.subject)}</title>
  <style>
    @media only screen and (max-width: 480px) {
      .email-outer-td {
        padding: 16px 10px !important;
      }
      .email-header-td {
        padding: 24px 20px 22px !important;
      }
      .email-body-td {
        padding: 24px 20px 22px !important;
      }
      .email-footer-td {
        padding: 16px 20px 22px !important;
      }
      .email-code-box {
        padding: 16px 10px !important;
      }
      .email-code-digits {
        font-size: 22px !important;
        letter-spacing: 0.12em !important;
      }
    }
  </style>
</head>
<body style="margin:0;padding:0;background-color:#fcf9f7;color:#10283d;font-family:'Avenir Next',Avenir,'Segoe UI','PingFang SC','Hiragino Sans GB','Microsoft YaHei',system-ui,-apple-system,sans-serif;-webkit-text-size-adjust:100%;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="width:100%;background-color:#fcf9f7;border-collapse:collapse;">
    <tr>
      <td class="email-outer-td" align="center" style="padding:36px 16px;">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="width:100%;max-width:580px;margin:0 auto;background-color:#ffffff;border:1px solid #e6e2dc;border-radius:18px;overflow:hidden;border-collapse:separate;border-spacing:0;">
          <tr>
            <td class="email-header-td" align="center" style="padding:30px 32px 26px;background-color:#28533e;background-image:linear-gradient(135deg,#214635 0%,#3a6652 100%);text-align:center;">
              <div style="margin:0;line-height:1.25;">
                <span style="display:inline-block;vertical-align:middle;width:26px;height:26px;line-height:26px;border-radius:999px;background-color:rgba(255,255,255,0.16);border:1px solid rgba(255,255,255,0.34);color:#f5e8c7;font-size:13px;font-weight:700;text-align:center;margin-right:10px;">✦</span><span style="display:inline-block;vertical-align:middle;font-family:'Iowan Old Style','Palatino Linotype','Book Antiqua','Songti SC','STSong',Georgia,serif;font-size:22px;font-weight:700;letter-spacing:0.01em;color:#ffffff;">Study in China Atlas</span>
              </div>
              <p style="margin:10px 0 0;font-size:13px;line-height:1.45;letter-spacing:0.02em;color:#dcebe3;">${escapeHtml(copy.brandSubtitle)}</p>
            </td>
          </tr>
          <tr>
            <td class="email-body-td" style="padding:32px 32px 24px;text-align:left;">
              <p style="margin:0 0 6px;font-family:'Iowan Old Style','Palatino Linotype','Book Antiqua','Songti SC','STSong',Georgia,serif;font-size:22px;font-weight:700;line-height:1.3;color:#10283d;">${escapeHtml(copy.greeting)}</p>
              <h1 style="margin:0 0 14px;font-size:16px;font-weight:600;line-height:1.4;color:#28533e;">${escapeHtml(copy.heading)}</h1>
              <p style="margin:0 0 24px;font-size:15px;line-height:1.65;color:#31475a;">${escapeHtml(copy.intro)}</p>
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="width:100%;margin:0 0 18px;background-color:#f1f7f3;border:1px solid #cfe0d6;border-radius:14px;border-collapse:separate;border-spacing:0;">
                <tr>
                  <td class="email-code-box" align="center" style="padding:20px 16px;text-align:center;">
                    <div style="margin:0 0 10px;font-size:11px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:#28533e;">${escapeHtml(copy.codeLabel)}</div>
                    <div class="email-code-digits" style="margin:0;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,'Liberation Mono',monospace;font-size:30px;font-weight:700;line-height:1.2;letter-spacing:0.18em;font-variant-numeric:tabular-nums;white-space:nowrap;color:#143626;">${safeCode}</div>
                  </td>
                </tr>
              </table>
              <p style="margin:0 0 24px;font-size:14px;font-weight:600;line-height:1.55;color:#10283d;text-align:center;">${escapeHtml(copy.expiry)}</p>
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="width:100%;margin:0;background-color:#fdf9ed;border:1px solid #eadcb8;border-left:4px solid #78613d;border-radius:10px;border-collapse:separate;border-spacing:0;">
                <tr>
                  <td style="padding:14px 16px;">
                    <p style="margin:0 0 8px;font-size:13px;font-weight:700;letter-spacing:0.02em;color:#5c4728;">${escapeHtml(copy.securityHeading)}</p>
                    <ul style="margin:0;padding-left:18px;font-size:13px;line-height:1.6;color:#574730;">${securityBulletsHtml}</ul>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td class="email-footer-td" style="padding:18px 32px 26px;border-top:1px solid #ece7de;background-color:#fcfaf7;text-align:center;">
              <p style="margin:0;font-size:12px;line-height:1.6;color:#68737a;">${escapeHtml(copy.footer)}</p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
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
