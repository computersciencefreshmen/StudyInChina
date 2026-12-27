import { DirectorySchema } from '@/components/features/DirectorySchema'
import { notFound } from 'next/navigation'
import { caseNav, casesHref } from '@/i18n/application-cases'
import { Badge, Card, LinkButton, PageHero, SectionHeading } from '@/components/ui'
import { getCityGuideExperience } from '@/i18n/city-guide-experience'
import { getMessages } from '@/i18n/messages'
import { formatDate, localize } from '@/lib/data/format'
import { getGuideEnhancement } from '@/lib/guide-experience'
import { guides } from '@/lib/guides'
import { pageMetadata, requireLocale } from '@/lib/site'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const locale = requireLocale((await params).locale) || 'en'
  const messages = getMessages(locale)
  return pageMetadata(locale, messages.guide.title, messages.guide.intro, 'guides')
}

export default async function GuidesPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = requireLocale((await params).locale)
  if (!locale) notFound()

  const messages = getMessages(locale)
  const experience = getCityGuideExperience(locale).guides
  const flagshipGuides = guides.filter((guide) => getGuideEnhancement(guide.slug))
  const checklistGuides = guides.filter((guide) => !getGuideEnhancement(guide.slug))
  const toolsCallout = ({
    en: {
      badge: 'Interactive Decision Helpers & Country Tracks',
      title: 'Check eligibility, CSC Type A/B, CSCA subjects & HSK thresholds',
      description:
        'Run our 4 interactive admissions checkers before submitting on campuschina.org or explore English-only 2027 self-funded tracks for Southeast Asia.',
      toolsCta: 'Open Decision Tools',
      thailand: 'Thailand Track (EN)',
      vietnam: 'Vietnam Track (EN)',
      indonesia: 'Indonesia Track (EN)',
    },
    zh: {
      badge: '交互式申请工具 & 东南亚英文通道',
      title: '一键核对申请资格、CSC Type A/B 机构代码、CSCA 科目与 HSK 双门槛',
      description:
        '在 campuschina.org 提交网申前先完成 4 项交互自检，或查看面向泰国、越南、印尼学生的英文自费直申通道。',
      toolsCta: '打开决策工具箱',
      thailand: '泰国自费通道 (EN)',
      vietnam: '越南自费通道 (EN)',
      indonesia: '印尼自费通道 (EN)',
    },
    ru: {
      badge: 'Интерактивные инструменты и треки ЮВА',
      title: 'Проверьте требования, CSC Type A/B, предметы CSCA и пороги HSK',
      description:
        'Используйте 4 интерактивных инструмента перед подачей на campuschina.org или откройте англоязычные треки для Таиланда, Вьетнама и Индонезии.',
      toolsCta: 'Открыть инструменты',
      thailand: 'Таиланд (EN)',
      vietnam: 'Вьетнам (EN)',
      indonesia: 'Индонезия (EN)',
    },
    de: {
      badge: 'Entscheidungshilfen & Länder-Tracks',
      title: 'Eignung, CSC Typ A/B, CSCA-Fächer & HSK-Schwellen prüfen',
      description:
        'Nutzen Sie die 4 interaktiven Bewerbungstools vor der Einreichung oder öffnen Sie die englischsprachigen Südostasien-Tracks.',
      toolsCta: 'Entscheidungshilfen öffnen',
      thailand: 'Thailand-Track (EN)',
      vietnam: 'Vietnam-Track (EN)',
      indonesia: 'Indonesien-Track (EN)',
    },
    fr: {
      badge: 'Outils de décision & Parcours Asie du Sud-Est',
      title: 'Vérifiez votre éligibilité, CSC Type A/B, matières CSCA et seuils HSK',
      description:
        'Utilisez nos 4 assistants interactifs avant de postuler ou consultez les parcours anglophones 2027 pour l’Asie du Sud-Est.',
      toolsCta: 'Ouvrir les outils',
      thailand: 'Parcours Thaïlande (EN)',
      vietnam: 'Parcours Vietnam (EN)',
      indonesia: 'Parcours Indonésie (EN)',
    },
    es: {
      badge: 'Herramientas de decisión y rutas de países',
      title: 'Verifica elegibilidad, CSC Tipo A/B, materias CSCA y umbrales HSK',
      description:
        'Usa las 4 herramientas interactivas antes de enviar tu solicitud o consulta las guías autofinanciadas en inglés para el Sudeste Asiático.',
      toolsCta: 'Abrir herramientas',
      thailand: 'Guía Tailandia (EN)',
      vietnam: 'Guía Vietnam (EN)',
      indonesia: 'Guía Indonesia (EN)',
    },
  })[locale]

  const renderGuide = (guide: (typeof guides)[number], index: number, flagship: boolean) => {
    const enhancement = getGuideEnhancement(guide.slug)
    const chapterCount = enhancement?.chapters.length ?? guide.sections.length
    const updatedAt = enhancement?.updatedAt ?? guide.updatedAt
    const readTime = enhancement?.readTimeMinutes ?? Math.max(4, chapterCount * 2)

    return <Card
      key={guide.slug}
      accent={flagship ? 'vermilion' : index === 0 ? 'jade' : 'none'}
      className={`record-card guide-library-card${flagship ? ' guide-library-card--flagship' : ''}`}
    >
      <div className="record-card__top">
        <Badge tone={flagship ? 'vermilion' : 'neutral'}>{flagship ? experience.flagship : experience.checklist}</Badge>
        <time className="atlas-muted" dateTime={updatedAt}>{formatDate(updatedAt, locale, updatedAt)}</time>
      </div>
      <h2 className="record-card__title">{localize(guide.title, locale)}</h2>
      <p className="record-card__summary">{localize(guide.summary, locale)}</p>
      <div className="guide-library-card__meta" aria-label={`${chapterCount} ${experience.chapters}, ${readTime} ${experience.minuteRead}`}>
        <span><b>{chapterCount}</b> {experience.chapters}</span>
        <span><b>{readTime}</b> {experience.minuteRead}</span>
      </div>
      <div className="atlas-card__footer">
        <LinkButton href={`/${locale}/guides/${guide.slug}`} variant={flagship ? 'primary' : 'quiet'}>
          {experience.openGuide} →
        </LinkButton>
      </div>
    </Card>
  }

  return <>
    <DirectorySchema locale={locale} section="guides" title={messages.guide.title} description={messages.guide.intro} />
    <PageHero variant="compact" eyebrow={messages.guide.eyebrow} title={messages.guide.title} description={messages.guide.intro} />
    <section className="atlas-container atlas-section section-block--tight">
      <Card accent="jade" data-testid="guides-tools-callout">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <div>
            <Badge tone="jade">{toolsCallout.badge}</Badge>
            <h2 style={{ margin: '0.6rem 0 0.35rem', fontSize: '1.35rem' }}>{toolsCallout.title}</h2>
            <p style={{ margin: 0, color: 'var(--atlas-ink-soft)' }}>{toolsCallout.description}</p>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem', alignItems: 'center' }}>
            <LinkButton href={`/${locale}/tools`} variant="primary" size="medium">
              {toolsCallout.toolsCta} →
            </LinkButton>
            <LinkButton href={casesHref(locale)} variant="secondary" size="small">
              {caseNav[locale]} →
            </LinkButton>
            {locale === 'ru' && <LinkButton href="/ru/countries/russia" variant="secondary" size="small">
              Поступление в Китай из России
            </LinkButton>}
            <LinkButton href="/en/countries/thailand" variant="secondary" size="small">
              {toolsCallout.thailand}
            </LinkButton>
            <LinkButton href="/en/countries/vietnam" variant="secondary" size="small">
              {toolsCallout.vietnam}
            </LinkButton>
            <LinkButton href="/en/countries/indonesia" variant="secondary" size="small">
              {toolsCallout.indonesia}
            </LinkButton>
          </div>
        </div>
      </Card>
    </section>
    <section className="atlas-container atlas-section guide-library">
      <SectionHeading eyebrow="01" title={experience.flagship} description={messages.guide.intro} />
      <div className="guide-library__flagships">
        {flagshipGuides.map((guide, index) => renderGuide(guide, index, true))}
      </div>
      <SectionHeading eyebrow="02" title={experience.checklist} />
      <div className="content-grid">
        {checklistGuides.map((guide, index) => renderGuide(guide, index, false))}
      </div>
    </section>
  </>
}
