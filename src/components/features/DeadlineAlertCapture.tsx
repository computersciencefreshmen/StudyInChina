'use client'

import { useId, useState, type FormEvent } from 'react'
import { Button } from '@/components/ui/Button'
import type { LaunchLocale } from '@/i18n/config'
import { getLifecycleCopy } from '@/i18n/lifecycle'
import styles from './DeadlineAlertCapture.module.css'

export type AlertTargetType = 'csc-2027' | 'university' | 'program' | 'scholarship' | 'mbbs' | 'country' | 'general'

type Copy = {
  eyebrow: string
  defaultTitle: string
  description: string
  emailLabel: string
  emailPlaceholder: string
  trackLabel: string
  countryLabel: string
  countryPlaceholder: string
  tracks: Array<[string, string]>
  consentText: string
  submit: string
  submitting: string
  success: string
  errorGeneric: string
}

const copyByLocale: Record<LaunchLocale, Copy> = {
  en: {
    eyebrow: 'Free Forever · Zero Spam',
    defaultTitle: 'Get verified 2027 deadline & scholarship alerts',
    description: 'Receive email notifications when official portals publish 2027 deadlines, CSC Type A/B windows, or CSCA exam updates.',
    emailLabel: 'Your email',
    emailPlaceholder: 'you@example.com',
    trackLabel: 'Target track',
    countryLabel: 'Nationality / region (optional)',
    countryPlaceholder: 'e.g. Pakistan, Sweden, Thailand',
    tracks: [
      ['csc-postgrad', 'CSC Master / PhD (Type A / B)'],
      ['csc-undergrad', 'CSC Undergrad & CSCA Exam'],
      ['english-masters', 'Self-funded / Partial Scholarship Master’s'],
      ['mbbs', 'English-taught MBBS (Medical)'],
      ['general', 'All verified China 2027 updates'],
    ],
    consentText: 'Send me free verified deadline & scholarship updates (1-click unsubscribe anytime).',
    submit: 'Notify me for free',
    submitting: 'Saving...',
    success: 'Subscribed! Check your inbox for confirmation — we only alert on verified official updates.',
    errorGeneric: 'Could not save subscription right now. Please double-check your email and try again.',
  },
  zh: {
    eyebrow: '永久免费 · 拒绝垃圾营销',
    defaultTitle: '订阅 2027 官方申请截止与奖学金开放提醒',
    description: '高校官网或国家留学基金委（CSC）发布 2027 招生简章、Type A/B 截止日或 CSCA 考试变动时第一时间邮件通知你。',
    emailLabel: '接收提醒的邮箱',
    emailPlaceholder: 'name@example.com',
    trackLabel: '意向申请通道',
    countryLabel: '国籍/地区（选填）',
    countryPlaceholder: '如：巴基斯坦、泰国、瑞典',
    tracks: [
      ['csc-postgrad', 'CSC 硕博奖学金 (Type A / B)'],
      ['csc-undergrad', 'CSC 本科与 CSCA 考试'],
      ['english-masters', '自费 / 省校奖学金英文硕士'],
      ['mbbs', '临床医学 MBBS 英文项目'],
      ['general', '全部 2027 官方重要更新'],
    ],
    consentText: '同意接收免费官方截止提醒（随时可 1 键退订，绝不出卖邮箱）。',
    submit: '免费开启提醒',
    submitting: '提交中...',
    success: '订阅成功！确认邮件已发出，后续仅推送官方核验后的真实节点。',
    errorGeneric: '暂时无法保存订阅，请检查邮箱格式后重试。',
  },
  ru: {
    eyebrow: 'Бесплатно · Без спама',
    defaultTitle: 'Получайте уведомления о сроках и стипендиях 2027',
    description: 'Сообщим по email, как только вузы Китая или CSC опубликуют официальные даты и правила приёма на 2027 год.',
    emailLabel: 'Ваш email',
    emailPlaceholder: 'you@example.com',
    trackLabel: 'Направление',
    countryLabel: 'Страна (необязательно)',
    countryPlaceholder: 'Напр.: Казахстан, Россия',
    tracks: [
      ['csc-postgrad', 'CSC Магистратура / Аспирантура'],
      ['csc-undergrad', 'Бакалавриат CSC и экзамен CSCA'],
      ['english-masters', 'Магистратура на английском / гранты вузов'],
      ['mbbs', 'Медицина MBBS на английском'],
      ['general', 'Все проверенные обновления 2027'],
    ],
    consentText: 'Отправлять только проверенные официальные уведомления (отписка в 1 клик).',
    submit: 'Подписаться бесплатно',
    submitting: 'Сохранение...',
    success: 'Готово! Подписка оформлена.',
    errorGeneric: 'Не удалось сохранить подписку. Проверьте email и попробуйте снова.',
  },
  de: {
    eyebrow: 'Kostenlos · Kein Spam',
    defaultTitle: 'Verifizierte Frist- & Stipendien-Benachrichtigungen 2027',
    description: 'Erhalten Sie E-Mail-Hinweise, sobald chinesische Hochschulen oder CSC offizielle Termine für 2027 bestätigen.',
    emailLabel: 'Ihre E-Mail-Adresse',
    emailPlaceholder: 'you@example.com',
    trackLabel: 'Zielprogramm',
    countryLabel: 'Land / Region (optional)',
    countryPlaceholder: 'z. B. Deutschland, Österreich',
    tracks: [
      ['csc-postgrad', 'CSC Master / Promotion'],
      ['csc-undergrad', 'Bachelor & CSCA-Prüfung'],
      ['english-masters', 'Englischsprachige Masterprogramme'],
      ['mbbs', 'MBBS Medizin'],
      ['general', 'Alle offiziellen Updates 2027'],
    ],
    consentText: 'Kostenlose offizielle Frist-Erinnerungen senden (jederzeit abbestellbar).',
    submit: 'Kostenlos erinnern',
    submitting: 'Wird gespeichert...',
    success: 'Aktiviert! Prüfen Sie Ihr Postfach für die Bestätigung.',
    errorGeneric: 'Anmeldung fehlgeschlagen. Bitte prüfen Sie Ihre E-Mail-Adresse.',
  },
  fr: {
    eyebrow: 'Gratuit · Zéro spam',
    defaultTitle: 'Alertes officielles sur les échéances et bourses 2027',
    description: 'Recevez un e-mail dès que les universités chinoises ou le CSC publient des dates officielles pour 2027.',
    emailLabel: 'Votre e-mail',
    emailPlaceholder: 'vous@exemple.com',
    trackLabel: 'Parcours ciblé',
    countryLabel: 'Pays / région (optionnel)',
    countryPlaceholder: 'ex. France, Maroc, Sénégal',
    tracks: [
      ['csc-postgrad', 'Bourse CSC Master / Doctorat'],
      ['csc-undergrad', 'Licence & examen CSCA'],
      ['english-masters', 'Masters en anglais / bourses locales'],
      ['mbbs', 'Médecine MBBS en anglais'],
      ['general', 'Toutes les mises à jour 2027'],
    ],
    consentText: 'Recevoir ces alertes gratuites (désinscription en 1 clic).',
    submit: 'M’alerter gratuitement',
    submitting: 'Enregistrement...',
    success: 'Inscription confirmée ! Vérifiez votre boîte de réception.',
    errorGeneric: 'Impossible d’enregistrer votre alerte pour le moment.',
  },
  es: {
    eyebrow: 'Gratis · Sin spam',
    defaultTitle: 'Alertas verificadas de plazos y becas 2027',
    description: 'Recibe avisos por correo cuando las universidades o CSC publiquen fechas oficiales para 2027.',
    emailLabel: 'Tu correo electrónico',
    emailPlaceholder: 'tu@ejemplo.com',
    trackLabel: 'Ruta objetivo',
    countryLabel: 'País o región (opcional)',
    countryPlaceholder: 'ej. México, España, Perú',
    tracks: [
      ['csc-postgrad', 'Beca CSC Máster / Doctorado'],
      ['csc-undergrad', 'Grado y examen CSCA'],
      ['english-masters', 'Máster en inglés / becas locales'],
      ['mbbs', 'Medicina MBBS en inglés'],
      ['general', 'Todas las novedades oficiales 2027'],
    ],
    consentText: 'Acepto recibir avisos oficiales gratuitos (baja en 1 clic).',
    submit: 'Activar alerta gratis',
    submitting: 'Guardando...',
    success: '¡Listo! Revisa tu bandeja para la confirmación.',
    errorGeneric: 'No se pudo guardar ahora mismo. Revisa tu correo e inténtalo de nuevo.',
  },
}

export function DeadlineAlertCapture({
  locale,
  targetType = 'general',
  targetId = 'global-2027',
  targetLabel = 'China 2027 Deadlines & Scholarships',
  title,
  compact = false,
  cycleClosedMode = false,
}: {
  locale: LaunchLocale
  targetType?: AlertTargetType
  targetId?: string
  targetLabel?: string
  title?: string
  compact?: boolean
  cycleClosedMode?: boolean
}) {
  const id = useId()
  const copy = copyByLocale[locale] ?? copyByLocale.en
  const lifecycleCopy = getLifecycleCopy(locale)
  const headingTitle = title ?? (cycleClosedMode ? lifecycleCopy.cycleClosedNotifyTitle : copy.defaultTitle)
  const descriptionText = cycleClosedMode ? lifecycleCopy.cycleClosedNotifyDescription : copy.description
  const submitLabel = cycleClosedMode ? lifecycleCopy.cycleClosedNotifyCta : copy.submit
  const [email, setEmail] = useState('')
  const [track, setTrack] = useState(copy.tracks[0]![0])
  const [country, setCountry] = useState('')
  const [website, setWebsite] = useState('')
  const [consent, setConsent] = useState(true)
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!email.trim() || !consent) return
    setStatus('submitting')

    try {
      const response = await fetch('/api/alerts/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: email.trim(),
          locale,
          targetType,
          targetId,
          targetLabel,
          track,
          country: country.trim(),
          consent: true,
          website,
        }),
      })
      if (!response.ok) {
        setStatus('error')
        return
      }
      setStatus('success')
      setEmail('')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section
      className={styles.card}
      id="deadline-alert"
      data-cycle-closed-alert={cycleClosedMode ? 'true' : undefined}
      aria-labelledby={`${id}-heading`}
    >
      <div className={styles.header}>
        <p className={styles.eyebrow}>{copy.eyebrow}</p>
        <h2 className={styles.title} id={`${id}-heading`}>{headingTitle}</h2>
        <p className={styles.description}>{descriptionText}</p>
      </div>

      {status === 'success' ? (
        <p className={styles.success} role="status">{copy.success}</p>
      ) : (
        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.honeypot} aria-hidden="true">
            <label htmlFor={`${id}-website`}>Website</label>
            <input
              id={`${id}-website`}
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
            />
          </div>

          <div className={compact ? undefined : styles.row}>
            <div className={styles.field}>
              <label htmlFor={`${id}-email`}>{copy.emailLabel}</label>
              <input
                id={`${id}-email`}
                name="email"
                type="email"
                required
                placeholder={copy.emailPlaceholder}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            {!compact ? (
              <>
                <div className={styles.field}>
                  <label htmlFor={`${id}-track`}>{copy.trackLabel}</label>
                  <select
                    id={`${id}-track`}
                    name="track"
                    value={track}
                    onChange={(e) => setTrack(e.target.value)}
                  >
                    {copy.tracks.map(([val, label]) => (
                      <option key={val} value={val}>{label}</option>
                    ))}
                  </select>
                </div>
                <div className={styles.field}>
                  <label htmlFor={`${id}-country`}>{copy.countryLabel}</label>
                  <input
                    id={`${id}-country`}
                    name="country"
                    type="text"
                    placeholder={copy.countryPlaceholder}
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                  />
                </div>
              </>
            ) : null}
          </div>

          <label className={styles.consent}>
            <input
              type="checkbox"
              checked={consent}
              required
              onChange={(e) => setConsent(e.target.checked)}
            />
            <span>{copy.consentText}</span>
          </label>

          <div className={styles.actions}>
            <Button type="submit" variant="primary" size="small" disabled={status === 'submitting'}>
              {status === 'submitting' ? copy.submitting : submitLabel}
            </Button>
          </div>

          {status === 'error' ? <p className={styles.error} role="alert">{copy.errorGeneric}</p> : null}
        </form>
      )}
    </section>
  )
}
