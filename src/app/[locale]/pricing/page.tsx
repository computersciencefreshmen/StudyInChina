import Link from 'next/link'
import { notFound } from 'next/navigation'
import { NativeCheckoutHide, NativeCompanionPricingNotice } from '@/components/features/NativeComplianceGuards'
import { Card, PageHero, SectionHeading } from '@/components/ui'
import type { LaunchLocale } from '@/i18n/config'
import { getPricingPageCopy } from '@/i18n/pricing-terms'
import { buildPricingJsonLd, serializeJsonLd } from '@/lib/seo/json-ld'
import { pageMetadata, requireLocale } from '@/lib/site'

const certaintyRowsByLocale: Record<LaunchLocale, {
  title: string
  subtitle: string
  headers: [string, string, string]
  rows: Array<[string, string, string]>
}> = {
  en: {
    title: 'Certainty & savings vs. commercial agencies',
    subtitle: 'Why self-applicants choose transparent self-serve software packs ($0–$29) over $1,390–$2,585 agency packages.',
    headers: ['Applicant Uncertainty', 'Typical Agency Route ($1,390–$2,585)', 'Atlas Official + Software Packs ($0–$29)'],
    rows: [
      ['CSC Type A / B & Agency Number', 'Often steers applicants toward commission-paying schools instead of optimal CSC routes.', 'Clear Type A/B eligibility guide + official Agency Number verification links.'],
      ['CSCA & HSK Threshold Checks', 'Discover missing CSCA subjects or HSK gaps late in the cycle.', 'Pre-check academic, HSK & CSCA requirements matched against your CV locally.'],
      ['Tuition & Scholarship Tax', '$500–$2,585 total fees or success fees charged on "full scholarships".', '0% commission, 0% scholarship success tax; pay $0 or flat $9.90 / $29 (PPP $14.90–$19).'],
      ['Requirement & Timeline Readiness', 'Opaque process and generic checklists reused across applicants.', 'Automated prerequisite gap checklist, document readiness checks & milestone timeline planner.'],
      ['Deadline & Scam Safety', 'Payment via middleman invoices; unclear portal credentials.', 'Verified direct university portal links + free official deadline alerts + 1-click .ics export.'],
    ],
  },
  zh: {
    title: '对比高价中介：你真正买到的是“确定性”',
    subtitle: '同样是提升申请准备确定性与防踩坑，对比传统 $1,390–$2,585（甚至对全奖生抽成）的商业中介方案，可按需选择 $0 免费目录或 $9.90 / $29 自助评估软件工具包。',
    headers: ['核心申请痛点', '常见商业中介（$1,390–$2,585）', 'Atlas 官源目录 + 自助工具包（$0–$29）'],
    rows: [
      ['CSC Type A/B 与机构代码', '常出于返佣利益引导申请合作校，难以确认真实机构代码与配额。', '明确区分 Type A/B 限报规则，全部链接至 CSC 与高校官方招生网页。'],
      ['CSCA 本科新考 & HSK 门槛', '临近截止才发现缺少 CSCA 必考科目或语言门槛不符。', '基于本机简历解析预先核验专业匹配度、HSK 与 CSCA 要求缺口。'],
      ['学费与“奖学金抽成税”', '常见 $500–$2,585 服务费或所谓“全奖成功费”。', '0% 院校返佣、0% 奖学金抽成；目录免费，深评工具仅 $9.90 / ¥69 起。'],
      ['申请条件与时间线核查', '流程不透明，常跨届沿用通用清单而遗漏院系前置要求。', '自动化对照官网条件核对材料完整性、差距诊断与分阶段申请时间线导出。'],
      ['官方网申安全与截止防漏', '材料与汇款经中间人转手，状态黑箱。', '100% 直达大学官方申请端口 + 免费截止提醒邮件 + 日历 .ics 导出。'],
    ],
  },
  ru: {
    title: 'Сравнение с платными агентствами',
    subtitle: 'Почему самостоятельная подача с Atlas ($0–$29) надёжнее и выгоднее агентств за $1,390–$2,585.',
    headers: ['Вопрос абитуриента', 'Обычное агентство ($1,390–$2,585)', 'Atlas ($0–$29 разово)'],
    rows: [
      ['CSC Type A/B и коды', 'Нередко направляют в партнёрские вузы с комиссией.', 'Прозрачные правила Type A/B и прямые ссылки на официальные порталы.'],
      ['Пороги CSCA и HSK', 'Риск поздно узнать об обязательных предметах.', 'Локальная проверка резюме и требований до подачи.'],
      ['Комиссии со стипендий', 'Сборы до $2,585 за «гарантию гранта».', '0 % комиссии: каталог бесплатный, AI-пакеты от $9.90 (PPP $14.90–$19).'],
      ['Готовность требований и этапы', 'Непрозрачные шаги и общие списки.', 'Структурный чек-лист официальных требований и календарь этапов подачи.'],
      ['Контроль сроков и безопасность', 'Посредник управляет аккаунтом.', 'Ваши документы, официальные порталы, бесплатные напоминания и .ics.'],
    ],
  },
  de: {
    title: 'Gewissheit & Ersparnis im Vergleich zu Agenturen',
    subtitle: 'Transparente Vorbereitung ($0–$29) statt $1,390–$2,585 Vermittlungsgebühr.',
    headers: ['Bewerbungsfrage', 'Kommerzielle Agentur ($1,390–$2,585)', 'Atlas ($0–$29 einmalig)'],
    rows: [
      ['CSC Typ A/B & Agency Numbers', 'Oft Fokus auf Provisions-Partneruniversitäten.', 'Neutrale Übersicht mit direkten offiziellen Hochschul-Links.'],
      ['CSCA- & HSK-Anforderungen', 'Späte Entdeckung fehlender Nachweise.', 'Privater Browser-CV-Abgleich zeigt Lücken vor Fristablauf.'],
      ['Stipendien-Gebühren', 'Hohe Erfolgs- und Servicegebühren.', '0 % Provision, 0 % Stipendiensteuer; $0 Katalog oder $9.90 / $29 Paket.'],
      ['Anforderungs- & Zeitplan-Check', 'Standardlisten ohne Fachbereichsprüfung.', 'Strukturierte Voraussetzungs-Checkliste und Meilenstein-Zeitplan.'],
      ['Portalsicherheit & Fristen', 'Abhängigkeit von Dritten.', 'Direktes Portal-Login + kostenlose Frist-Alerts + .ics-Export.'],
    ],
  },
  fr: {
    title: 'Certitude et économies face aux agences',
    subtitle: 'Pourquoi les candidats autonomes préfèrent Atlas ($0–$29) aux forfaits à $1,390–$2,585.',
    headers: ['Incertitude clé', 'Agence commerciale ($1,390–$2,585)', 'Atlas ($0–$29 unique)'],
    rows: [
      ['CSC Type A/B et codes agence', 'Orientation fréquente vers les universités commissionnées.', 'Guide neutre avec liens directs vers les portails officiels.'],
      ['Prérequis CSCA & HSK', 'Découverte tardive d’épreuves obligatoires.', 'Vérification locale de votre CV face aux critères officiels.'],
      ['Taxes sur bourses', 'Frais de dossier ou de succès jusqu’à $2,585.', '0 % commission, 0 % prélevé sur les bourses ; packs dès $9.90.'],
      ['Vérification des prérequis et calendrier', 'Listes génériques sans contrôle officiel.', 'Liste structurée des pièces officielles et planificateur d’échéances.'],
      ['Contrôle et sécurité', 'Dossier géré par un tiers.', 'Candidature directe sur le portail officiel + alertes gratuites + .ics.'],
    ],
  },
  es: {
    title: 'Certeza y ahorro frente a agencias comerciales',
    subtitle: 'Preparación directa ($0–$29) frente a paquetes de agencia de $1,390–$2,585.',
    headers: ['Duda del solicitante', 'Agencia comercial ($1,390–$2,585)', 'Atlas ($0–$29 pago único)'],
    rows: [
      ['CSC Tipo A/B y códigos', 'Suelen priorizar universidades que pagan comisión.', 'Guía neutral con enlaces directos a portales oficiales.'],
      ['Requisitos CSCA y HSK', 'Riesgo de detectar tarde materias obligatorias.', 'Revisión privada de CV en tu navegador antes de aplicar.'],
      ['Tasas sobre becas', 'Cargos elevados por «beca garantizada».', '0 % comisión; directorio gratis o packs opcionales desde $9.90.'],
      ['Control de requisitos y calendario', 'Listas genéricas sin validar la facultad.', 'Lista automatizada de requisitos oficiales y cronograma de hitos.'],
      ['Control y seguridad', 'Intermediarios externos.', 'Portales oficiales directos + alertas gratuitas + exportación .ics.'],
    ],
  },
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const locale = requireLocale((await params).locale) || 'en'
  const copy = getPricingPageCopy(locale)
  return pageMetadata(locale, copy.title, copy.intro, 'pricing')
}

export default async function PricingPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = requireLocale((await params).locale)
  if (!locale) notFound()
  const copy = getPricingPageCopy(locale)
  const { freeTier, paywall } = copy
  const pricingJsonLd = buildPricingJsonLd(locale)

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(pricingJsonLd) }} />
      <PageHero
        variant="compact"
        eyebrow={copy.eyebrow}
        title={copy.title}
        description={copy.intro}
        actions={
          <Link className="atlas-button atlas-button--primary atlas-button--medium" href={`/${locale}/match`}>
            {freeTier.cta} →
          </Link>
        }
      />

      <section className="atlas-container atlas-section">
        <NativeCompanionPricingNotice locale={locale} />
        <NativeCheckoutHide>
          <div className="notice" style={{ marginBottom: '1.25rem' }} data-testid="pricing-anti-agency-banner">
            <strong>{paywall.antiAgencyBanner}</strong>
          </div>
        </NativeCheckoutHide>
        <div className="content-grid">
          <Card>
            <p className="atlas-eyebrow">{freeTier.badge}</p>
            <h2 className="atlas-card__title">{freeTier.title}</h2>
            <p style={{ fontSize: '1.75rem', fontWeight: 700, marginBlock: '0.35rem 0.2rem' }}>{freeTier.price}</p>
            <p style={{ opacity: 0.8, marginBottom: '0.85rem' }}>{freeTier.period}</p>
            <ul className="legal-list" style={{ paddingInlineStart: '1.1rem' }}>
              {freeTier.features.map((feat, idx) => (
                <li key={idx}>{feat}</li>
              ))}
            </ul>
            <div className="atlas-card__footer">
              <Link className="atlas-button atlas-button--secondary atlas-button--small" href={`/${locale}/match`}>
                {freeTier.cta} →
              </Link>
            </div>
          </Card>

          <NativeCheckoutHide contents>
            <Card accent="vermilion">
              <p className="atlas-eyebrow">{paywall.tier1Period}</p>
              <h2 className="atlas-card__title">{paywall.tier1Title}</h2>
              <p style={{ fontSize: '1.75rem', fontWeight: 700, marginBlock: '0.35rem 0.2rem' }}>{paywall.tier1Price}</p>
              <p style={{ opacity: 0.8, marginBottom: '0.85rem' }}>{paywall.tier1Period}</p>
              <ul className="legal-list" style={{ paddingInlineStart: '1.1rem' }}>
                {paywall.tier1Features.map((feat, idx) => (
                  <li key={idx}>{feat}</li>
                ))}
              </ul>
              <div className="atlas-card__footer">
                <Link className="atlas-button atlas-button--secondary atlas-button--small" href={`/${locale}/match`}>
                  {paywall.tier1Cta} →
                </Link>
              </div>
            </Card>

            <Card accent="jade">
              <p className="atlas-eyebrow">{copy.featuredBadge}</p>
              <h2 className="atlas-card__title">{paywall.tier2Title}</h2>
              <p style={{ fontSize: '1.75rem', fontWeight: 700, marginBlock: '0.35rem 0.2rem' }}>{paywall.tier2Price}</p>
              <p style={{ opacity: 0.85, marginBottom: '0.25rem' }}>{paywall.tier2Period}</p>
              <p style={{ opacity: 0.8, marginBottom: '0.85rem' }}>{paywall.tier2PppNote}</p>
              <ul className="legal-list" style={{ paddingInlineStart: '1.1rem' }}>
                {paywall.tier2Features.map((feat, idx) => (
                  <li key={idx}>{feat}</li>
                ))}
              </ul>
              <div className="atlas-card__footer">
                <Link className="atlas-button atlas-button--primary atlas-button--small" href={`/${locale}/match`}>
                  {paywall.tier2Cta} →
                </Link>
              </div>
            </Card>
          </NativeCheckoutHide>
        </div>
      </section>

      <NativeCheckoutHide>
        <section className="atlas-container atlas-section section-block--tight">
          <SectionHeading
            title={certaintyRowsByLocale[locale].title}
            description={certaintyRowsByLocale[locale].subtitle}
          />
          <Card>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.92rem' }}>
                <thead>
                  <tr>
                    {certaintyRowsByLocale[locale].headers.map((header) => (
                      <th key={header} scope="col" style={{ textAlign: 'left', padding: '0.65rem 0.75rem', borderBottom: '2px solid var(--atlas-line, #d9d2c5)' }}>
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {certaintyRowsByLocale[locale].rows.map(([pain, agency, atlas]) => (
                    <tr key={pain}>
                      <th scope="row" style={{ textAlign: 'left', padding: '0.65rem 0.75rem', borderBottom: '1px solid var(--atlas-line, #e5e0d5)', verticalAlign: 'top' }}>{pain}</th>
                      <td style={{ padding: '0.65rem 0.75rem', borderBottom: '1px solid var(--atlas-line, #e5e0d5)', opacity: 0.85, verticalAlign: 'top' }}>{agency}</td>
                      <td style={{ padding: '0.65rem 0.75rem', borderBottom: '1px solid var(--atlas-line, #e5e0d5)', fontWeight: 600, verticalAlign: 'top' }}>{atlas}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </section>
      </NativeCheckoutHide>

      <section className="atlas-container atlas-section section-block--tight">
        <SectionHeading title={copy.billingFactsTitle} />
        <div className="content-grid content-grid--two">
          {copy.billingFacts.map((fact) => (
            <Card key={fact.title}>
              <h3 className="atlas-card__title">{fact.title}</h3>
              <p>{fact.body}</p>
            </Card>
          ))}
        </div>

        <Card className="legal-list" style={{ marginTop: '1.25rem' }}>
          <p>{copy.waveOneNote}</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', alignItems: 'center' }}>
            <strong>{copy.policyLinksLabel}:</strong>
            <a className="text-link" href="mailto:support@studyinchinaatlas.com">support@studyinchinaatlas.com</a>
            <Link className="text-link" href={`/${locale}/terms`}>{copy.termsLabel}</Link>
            <Link className="text-link" href={`/${locale}/privacy`}>{copy.privacyLabel}</Link>
            <Link className="text-link" href={`/${locale}/refund`}>{copy.refundLabel}</Link>
            <Link className="text-link" href={`/${locale}/disclaimer`}>{copy.disclaimerLabel}</Link>
            <Link className="text-link" href={`/${locale}/contact`}>{copy.contactLabel}</Link>
          </div>
        </Card>
      </section>
    </>
  )
}
