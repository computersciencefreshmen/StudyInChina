'use client'

import { useId, useState, type FormEvent } from 'react'
import { Button } from '@/components/ui/Button'
import type { LaunchLocale } from '@/i18n/config'
import styles from './DeadlineAlertCapture.module.css'

const labelsByLocale: Record<LaunchLocale, {
  orgType: string
  orgTypes: Array<[string, string]>
  orgName: string
  orgNamePlaceholder: string
  contactName: string
  contactPlaceholder: string
  email: string
  emailPlaceholder: string
  region: string
  regionPlaceholder: string
  tier: string
  tiers: Array<[string, string]>
  message: string
  messagePlaceholder: string
  consent: string
  submit: string
  submitting: string
  success: string
  error: string
}> = {
  en: {
    orgType: 'Organization type',
    orgTypes: [
      ['university', 'Chinese University ISO / Admissions Office'],
      ['government_association', 'Provincial Education Bureau / Association'],
      ['high_school_counselor', 'Overseas High School Counselor / University IRO'],
      ['agency', 'Licensed Recruitment Agency (Self-funded leads)'],
      ['data_buyer', 'Institutional Data / API Buyer'],
    ],
    orgName: 'Institution / Organization name',
    orgNamePlaceholder: 'e.g. Zhejiang University International College',
    contactName: 'Your name & title',
    contactPlaceholder: 'e.g. Dr. Li Wei, Admissions Director',
    email: 'Official work email',
    emailPlaceholder: 'name@university.edu.cn',
    region: 'Province / Country',
    regionPlaceholder: 'e.g. Jiangsu / Sweden / Pakistan',
    tier: 'Collaboration focus',
    tiers: [
      ['tier1-29800', 'University Pilot Tier 1 (¥29,800/yr)'],
      ['tier2-49800', 'University Pilot Tier 2 (¥49,800/yr)'],
      ['tier3-79800', 'Regional / Europe Flagship Pilot (¥79,800/yr)'],
      ['counselor-free', 'Free Overseas Counselor Fact Sheet Kit'],
      ['data-sla', 'SLA Verified Data / Lead Pilot Inquiry'],
    ],
    message: 'How would you like to collaborate?',
    messagePlaceholder: 'Share your target intake (e.g. 2027 English-taught Master’s / European recruitment), questions, or SLA requirements.',
    consent: 'Confirm this inquiry seeks transparent informational / outreach collaboration with zero ranking or admission guarantees.',
    submit: 'Send partner inquiry',
    submitting: 'Sending...',
    success: 'Inquiry received! We will respond to your work email with the matching 1-pager and onboarding details.',
    error: 'Unable to submit right now. Please verify all required fields (minimum 10 characters in message) and try again.',
  },
  zh: {
    orgType: '机构类型',
    orgTypes: [
      ['university', '中国高校国际教育学院 / 留学生招生办'],
      ['government_association', '省市教育厅 / 国际教育交流协会'],
      ['high_school_counselor', '海外中学升学指导 / 海外高校国际处'],
      ['agency', '合规持证留学服务机构'],
      ['data_buyer', '科研或行业 SLA 数据采购方'],
    ],
    orgName: '机构 / 高校名称',
    orgNamePlaceholder: '例如：浙江大学国际教育学院',
    contactName: '联系人与职务',
    contactPlaceholder: '例如：王老师（国际招生负责人）',
    email: '对公 / 工作邮箱',
    emailPlaceholder: 'admissions@university.edu.cn',
    region: '所在省份 / 国家',
    regionPlaceholder: '例如：江苏 / 浙江 / 瑞典 / 泰国',
    tier: '意向合作方案',
    tiers: [
      ['tier1-29800', '高校试点 Tier 1 · 官方核验档案托管（¥29,800/年）'],
      ['tier2-49800', '高校试点 Tier 2 · 项目增强与授权线索（¥49,800/年）'],
      ['tier3-79800', '高校试点 Tier 3 · 欧洲翻番/重点区域专项（¥79,800/年）'],
      ['counselor-free', '海外中学/大学免费 2027 来华留学资料包'],
      ['data-sla', '省市协会专场活动 / SLA 数据授权试用'],
    ],
    message: '合作需求与重点生源方向说明',
    messagePlaceholder: '请简述希望拓展的专业或生源地区（如欧洲英文硕士“欧洲翻番”宣传、东南亚自费本科、项目核验等），便于我们准备对应方案。',
    consent: '确认本合作遵循中立透明原则（不涉及任何有偿排名干预、保录取或按人头买卖生源）。',
    submit: '发送机构合作意向',
    submitting: '提交中...',
    success: '合作意向已收到！我们将在 1–2 个工作日内通过邮件回复对应《高校/机构合作 1-Pager》方案。',
    error: '提交失败，请确认所有必填项完整（需求说明不少于 10 个字）后重试。',
  },
  ru: {
    orgType: 'Тип организации',
    orgTypes: [
      ['university', 'Университет Китая (Международный отдел)'],
      ['government_association', 'Ассоциация образования / Департамент'],
      ['high_school_counselor', 'Школа / Зарубежный советник'],
      ['agency', 'Лицензированное агентство'],
      ['data_buyer', 'Покупатель данных / API'],
    ],
    orgName: 'Название организации',
    orgNamePlaceholder: 'Напр.: Zhejiang University ISO',
    contactName: 'Контактное лицо',
    contactPlaceholder: 'Имя и должность',
    email: 'Рабочий email',
    emailPlaceholder: 'name@university.edu.cn',
    region: 'Регион / Страна',
    regionPlaceholder: 'Напр.: Пекин / Казахстан / Швеция',
    tier: 'Интересующий формат',
    tiers: [
      ['tier1-29800', 'University Pilot Tier 1 (¥29,800/год)'],
      ['tier2-49800', 'University Pilot Tier 2 (¥49,800/год)'],
      ['tier3-79800', 'Regional Flagship Pilot (¥79,800/год)'],
      ['counselor-free', 'Бесплатный пакет для школ и советников'],
      ['data-sla', 'Лицензирование данных по SLA'],
    ],
    message: 'Комментарий или запрос',
    messagePlaceholder: 'Опишите ваши задачи по приёму иностранных студентов или доступу к данным.',
    consent: 'Подтверждаю соблюдение принципа нейтральности и отсутствия гарантий поступления.',
    submit: 'Отправить запрос',
    submitting: 'Отправка...',
    success: 'Запрос получен! Мы свяжемся с вами по указанному рабочему email.',
    error: 'Проверьте правильность заполнения полей (минимум 10 символов в сообщении).',
  },
  de: {
    orgType: 'Organisationstyp',
    orgTypes: [
      ['university', 'Chinesische Hochschule (ISO / Admissions)'],
      ['government_association', 'Bildungsbehörde / Hochschulverband'],
      ['high_school_counselor', 'Internationale Schule / Studienberatung'],
      ['agency', 'Zugelassene Bildungsberatung'],
      ['data_buyer', 'Datenkunde / API-Lizenz'],
    ],
    orgName: 'Name der Organisation',
    orgNamePlaceholder: 'z. B. Zhejiang University ISO',
    contactName: 'Name & Position',
    contactPlaceholder: 'Vorname Nachname, Rolle',
    email: 'Dienstliche E-Mail-Adresse',
    emailPlaceholder: 'name@university.edu.cn',
    region: 'Land / Provinz',
    regionPlaceholder: 'z. B. Jiangsu / Deutschland',
    tier: 'Gewünschtes Paket',
    tiers: [
      ['tier1-29800', 'Pilot Tier 1 (¥29,800/Jahr)'],
      ['tier2-49800', 'Pilot Tier 2 (¥49,800/Jahr)'],
      ['tier3-79800', 'Europe/SEA Flagship (¥79,800/Jahr)'],
      ['counselor-free', 'Kostenloses Materialpaket für Schulen'],
      ['data-sla', 'SLA-Datenlizenz / API'],
    ],
    message: 'Ihre Anfrage',
    messagePlaceholder: 'Beschreiben Sie kurz Ihren Zielmarkt oder Datenbedarf.',
    consent: 'Ich bestätige die Beachtung der strikten redaktionellen Neutralitäts-Charta.',
    submit: 'Anfrage senden',
    submitting: 'Wird gesendet...',
    success: 'Vielen Dank! Ihre Anfrage wurde übermittelt.',
    error: 'Bitte prüfen Sie Ihre Eingaben (mindestens 10 Zeichen Nachricht).',
  },
  fr: {
    orgType: 'Type d’organisation',
    orgTypes: [
      ['university', 'Université chinoise (Bureau international)'],
      ['government_association', 'Association éducative / Institution publique'],
      ['high_school_counselor', 'Lycée / Conseiller d’orientation'],
      ['agency', 'Agence agréée'],
      ['data_buyer', 'Acheteur de données / API'],
    ],
    orgName: 'Nom de l’organisation',
    orgNamePlaceholder: 'ex. Zhejiang University ISO',
    contactName: 'Nom et fonction',
    contactPlaceholder: 'Nom complet, poste',
    email: 'E-mail professionnel',
    emailPlaceholder: 'nom@university.edu.cn',
    region: 'Province / Pays',
    regionPlaceholder: 'ex. Shanghai / France',
    tier: 'Option souhaitée',
    tiers: [
      ['tier1-29800', 'Pilote Université Niveau 1 (¥29,800/an)'],
      ['tier2-49800', 'Pilote Université Niveau 2 (¥49,800/an)'],
      ['tier3-79800', 'Campagne Europe / Asie (¥79,800/an)'],
      ['counselor-free', 'Kit gratuit pour lycées et conseillers'],
      ['data-sla', 'Licence de données SLA / API'],
    ],
    message: 'Votre message',
    messagePlaceholder: 'Précisez vos besoins d’attractivité internationale ou de licence.',
    consent: 'Je confirme l’engagement de neutralité sans classement sponsorisé ni promesse d’admission.',
    submit: 'Envoyer la demande',
    submitting: 'Envoi...',
    success: 'Demande transmise ! Nous vous répondrons rapidement par e-mail.',
    error: 'Veuillez vérifier tous les champs obligatoires (10 caractères minimum).',
  },
  es: {
    orgType: 'Tipo de entidad',
    orgTypes: [
      ['university', 'Universidad china (Admisiones internacionales)'],
      ['government_association', 'Asociación educativa o departamento'],
      ['high_school_counselor', 'Colegio / Orientador académico'],
      ['agency', 'Agencia autorizada'],
      ['data_buyer', 'Comprador de datos / API'],
    ],
    orgName: 'Nombre de la entidad',
    orgNamePlaceholder: 'ej. Zhejiang University ISO',
    contactName: 'Nombre y cargo',
    contactPlaceholder: 'Nombre, cargo',
    email: 'Correo institucional',
    emailPlaceholder: 'nombre@university.edu.cn',
    region: 'Provincia / País',
    regionPlaceholder: 'ej. Jiangsu / España',
    tier: 'Interés principal',
    tiers: [
      ['tier1-29800', 'Piloto Universitario Nivel 1 (¥29,800/año)'],
      ['tier2-49800', 'Piloto Universitario Nivel 2 (¥49,800/año)'],
      ['tier3-79800', 'Campaña Europa / Regional (¥79,800/año)'],
      ['counselor-free', 'Kit gratuito para orientadores'],
      ['data-sla', 'Licencia de datos SLA / API'],
    ],
    message: 'Detalles de la consulta',
    messagePlaceholder: 'Describe tu objetivo de captación o necesidades de datos verificados.',
    consent: 'Confirmo el cumplimiento de la carta de neutralidad editorial y cero garantías pagadas.',
    submit: 'Enviar consulta',
    submitting: 'Enviando...',
    success: '¡Consulta recibida! Te responderemos al correo corporativo indicado.',
    error: 'Verifica los campos requeridos (mínimo 10 caracteres en el mensaje).',
  },
}

export function PartnerInquiryForm({ locale }: { locale: LaunchLocale }) {
  const id = useId()
  const copy = labelsByLocale[locale] ?? labelsByLocale.en
  const [orgType, setOrgType] = useState(copy.orgTypes[0]![0])
  const [organizationName, setOrganizationName] = useState('')
  const [contactName, setContactName] = useState('')
  const [email, setEmail] = useState('')
  const [countryOrProvince, setCountryOrProvince] = useState('')
  const [tierInterest, setTierInterest] = useState(copy.tiers[0]![0])
  const [message, setMessage] = useState('')
  const [website, setWebsite] = useState('')
  const [consent, setConsent] = useState(true)
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!organizationName.trim() || !email.trim() || message.trim().length < 10 || !consent) {
      setStatus('error')
      return
    }
    setStatus('submitting')

    try {
      const response = await fetch('/api/partners/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          orgType,
          organizationName: organizationName.trim(),
          contactName: contactName.trim(),
          email: email.trim(),
          countryOrProvince: countryOrProvince.trim(),
          tierInterest,
          message: message.trim(),
          locale,
          consent: true,
          website,
        }),
      })
      if (!response.ok) {
        setStatus('error')
        return
      }
      setStatus('success')
      setMessage('')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section className={styles.card} id="partner-inquiry-form">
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

          <div className={styles.row}>
            <div className={styles.field}>
              <label htmlFor={`${id}-orgType`}>{copy.orgType}</label>
              <select id={`${id}-orgType`} value={orgType} onChange={(e) => setOrgType(e.target.value)}>
                {copy.orgTypes.map(([val, lbl]) => <option key={val} value={val}>{lbl}</option>)}
              </select>
            </div>
            <div className={styles.field}>
              <label htmlFor={`${id}-tier`}>{copy.tier}</label>
              <select id={`${id}-tier`} value={tierInterest} onChange={(e) => setTierInterest(e.target.value)}>
                {copy.tiers.map(([val, lbl]) => <option key={val} value={val}>{lbl}</option>)}
              </select>
            </div>
          </div>

          <div className={styles.row}>
            <div className={styles.field}>
              <label htmlFor={`${id}-orgName`}>{copy.orgName}</label>
              <input
                id={`${id}-orgName`}
                type="text"
                required
                placeholder={copy.orgNamePlaceholder}
                value={organizationName}
                onChange={(e) => setOrganizationName(e.target.value)}
              />
            </div>
            <div className={styles.field}>
              <label htmlFor={`${id}-contactName`}>{copy.contactName}</label>
              <input
                id={`${id}-contactName`}
                type="text"
                required
                placeholder={copy.contactPlaceholder}
                value={contactName}
                onChange={(e) => setContactName(e.target.value)}
              />
            </div>
          </div>

          <div className={styles.row}>
            <div className={styles.field}>
              <label htmlFor={`${id}-email`}>{copy.email}</label>
              <input
                id={`${id}-email`}
                type="email"
                required
                placeholder={copy.emailPlaceholder}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className={styles.field}>
              <label htmlFor={`${id}-region`}>{copy.region}</label>
              <input
                id={`${id}-region`}
                type="text"
                required
                placeholder={copy.regionPlaceholder}
                value={countryOrProvince}
                onChange={(e) => setCountryOrProvince(e.target.value)}
              />
            </div>
          </div>

          <div className={styles.field}>
            <label htmlFor={`${id}-message`}>{copy.message}</label>
            <textarea
              id={`${id}-message`}
              rows={4}
              required
              minLength={10}
              placeholder={copy.messagePlaceholder}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              style={{
                width: '100%',
                padding: '0.55rem 0.7rem',
                borderRadius: '0.55rem',
                border: '1px solid var(--atlas-line, #d9d2c5)',
                background: 'var(--atlas-paper-bright, #ffffff)',
                font: 'inherit',
                fontSize: '0.9rem',
              }}
            />
          </div>

          <label className={styles.consent}>
            <input type="checkbox" checked={consent} required onChange={(e) => setConsent(e.target.checked)} />
            <span>{copy.consent}</span>
          </label>

          <div className={styles.actions}>
            <Button type="submit" variant="primary" size="medium" disabled={status === 'submitting'}>
              {status === 'submitting' ? copy.submitting : copy.submit}
            </Button>
          </div>

          {status === 'error' ? <p className={styles.error} role="alert">{copy.error}</p> : null}
        </form>
      )}
    </section>
  )
}
