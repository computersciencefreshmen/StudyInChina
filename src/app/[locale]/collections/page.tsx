import { notFound } from 'next/navigation'
import { connection } from 'next/server'

import { CollectionsHubView } from '@/components/features/CollectionPageView'
import { Badge, Card, LinkButton } from '@/components/ui'
import {
  COLLECTION_SLUGS,
  getCollectionUiLabels,
  getCollectionsHubCopy,
} from '@/i18n/collections'
import { getTodayDate } from '@/lib/data/freshness'
import { getCatalogData } from '@/lib/data/load'
import { getDataReleaseDate } from '@/lib/data/release'
import { getProgramFeedIndex } from '@/lib/program-feed'
import { buildCollectionJsonLd } from '@/lib/seo/json-ld'
import { pageMetadata, requireLocale } from '@/lib/site'
import { combineProgramRecords, unifiedCatalogRevision } from '@/lib/unified-programs'

export const dynamic = 'force-dynamic'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const locale = requireLocale((await params).locale) || 'en'
  const copy = getCollectionsHubCopy(locale)
  return pageMetadata(locale, copy.metaTitle, copy.metaDescription, 'collections')
}

export default async function CollectionsHubPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  await connection()
  const locale = requireLocale((await params).locale)
  if (!locale) notFound()

  const copy = getCollectionsHubCopy(locale)
  const ui = getCollectionUiLabels(locale)
  const [data, feed] = await Promise.all([getCatalogData(), getProgramFeedIndex()])
  const today = getTodayDate()
  const revision = unifiedCatalogRevision(data, feed.revision, today)
  const projection = combineProgramRecords(data, feed.programs, today, revision)
  const releaseDate = getDataReleaseDate(data)

  const verifiedScholarshipsCount = data.scholarships.length
  const officialSourcesCount = data.sources.filter((s) => s.official).length

  const stats: [string, string, string, string] = [
    data.universities.length.toLocaleString(locale),
    projection.items.length.toLocaleString(locale),
    verifiedScholarshipsCount.toLocaleString(locale),
    officialSourcesCount.toLocaleString(locale),
  ]

  const jsonLd = buildCollectionJsonLd({
    locale,
    path: `/${locale}/collections`,
    name: copy.title,
    description: copy.description,
    dateModified: releaseDate,
    breadcrumbs: [
      { name: ui.home, path: `/${locale}` },
      { name: ui.collections, path: `/${locale}/collections` },
    ],
    listName: copy.cardsTitle,
    items: [
      ...COLLECTION_SLUGS.map((slug) => ({
        name: copy.cards[slug].title,
        path: `/${locale}/collections/${slug}`,
        description: copy.cards[slug].description,
      })),
      {
        name: copy.doubleFirstClassCard.title,
        path: `/${locale}/double-first-class`,
        description: copy.doubleFirstClassCard.description,
      },
      {
        name: copy.visualMediaCard.title,
        path: `/${locale}/visual-media`,
        description: copy.visualMediaCard.description,
      },
    ],
  })

  const stripCopy = ({
    en: {
      badge: 'Decision Tools & Regional Self-Funded Tracks',
      title: 'Interactive Checkers & English Southeast Asia Pathways',
      description:
        'Verify eligibility, CSC Type A/B rules, CSCA subjects, and HSK thresholds, or explore English-only 2027 self-funded guides for Thailand, Vietnam, and Indonesia.',
      toolsCta: 'Open Decision Tools',
      thailand: 'Thailand Track (EN)',
      vietnam: 'Vietnam Track (EN)',
      indonesia: 'Indonesia Track (EN)',
    },
    zh: {
      badge: '交互决策工具 & 东南亚英文自费通道',
      title: '申请决策工具箱 & 泰国 / 越南 / 印尼英文直申专题',
      description:
        '在线核对资格条款、CSC Type A/B 机构代码、CSCA 科目与 HSK 双门槛，或浏览泰国、越南、印尼英文自费直申指南。',
      toolsCta: '打开决策工具箱',
      thailand: '泰国自费通道 (EN)',
      vietnam: '越南自费通道 (EN)',
      indonesia: '印尼自费通道 (EN)',
    },
    ru: {
      badge: 'Инструменты и англоязычные треки ЮВА',
      title: 'Калькуляторы поступления и гиды для Таиланда, Вьетнама и Индонезии',
      description:
        'Проверьте соответствие требованиям, правила CSC Type A/B, предметы CSCA и пороги HSK или откройте англоязычные обзоры для Юго-Восточной Азии.',
      toolsCta: 'Открыть инструменты',
      thailand: 'Таиланд (EN)',
      vietnam: 'Вьетнам (EN)',
      indonesia: 'Индонезия (EN)',
    },
    de: {
      badge: 'Entscheidungshilfen & Südostasien-Tracks',
      title: 'Interaktive Tools & englische Länder-Guides (Thailand, Vietnam, Indonesien)',
      description:
        'Prüfen Sie Eignung, CSC Typ A/B, CSCA-Fächer und HSK-Schwellen oder entdecken Sie die englischen Selbstzahler-Guides 2027.',
      toolsCta: 'Entscheidungshilfen öffnen',
      thailand: 'Thailand-Track (EN)',
      vietnam: 'Vietnam-Track (EN)',
      indonesia: 'Indonesien-Track (EN)',
    },
    fr: {
      badge: 'Outils de décision & Parcours Asie du Sud-Est',
      title: 'Outils interactifs et guides anglophones (Thaïlande, Vietnam, Indonésie)',
      description:
        'Vérifiez votre éligibilité, les règles CSC Type A/B, les matières CSCA et les seuils HSK, ou consultez les parcours anglophones 2027.',
      toolsCta: 'Ouvrir les outils',
      thailand: 'Parcours Thaïlande (EN)',
      vietnam: 'Parcours Vietnam (EN)',
      indonesia: 'Parcours Indonésie (EN)',
    },
    es: {
      badge: 'Herramientas de decisión y rutas en inglés',
      title: 'Asistentes interactivos y guías para Tailandia, Vietnam e Indonesia',
      description:
        'Verifica elegibilidad, reglas CSC Tipo A/B, materias CSCA y umbrales HSK o explora las guías autofinanciadas en inglés 2027.',
      toolsCta: 'Abrir herramientas',
      thailand: 'Guía Tailandia (EN)',
      vietnam: 'Guía Vietnam (EN)',
      indonesia: 'Guía Indonesia (EN)',
    },
  })[locale]

  return (
    <>
      <CollectionsHubView
        locale={locale}
        copy={copy}
        ui={ui}
        releaseDate={releaseDate}
        stats={stats}
        jsonLd={jsonLd}
      />
      <section
        className="atlas-container atlas-section section-block--tight"
        data-testid="collections-tools-sea-strip"
      >
        <Card accent="jade">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            <div>
              <Badge tone="jade">{stripCopy.badge}</Badge>
              <h2 style={{ margin: '0.6rem 0 0.35rem', fontSize: '1.35rem' }}>{stripCopy.title}</h2>
              <p style={{ margin: 0, color: 'var(--atlas-ink-soft)' }}>{stripCopy.description}</p>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem', alignItems: 'center' }}>
              <LinkButton href={`/${locale}/tools`} variant="primary" size="medium">
                {stripCopy.toolsCta} →
              </LinkButton>
              <LinkButton href="/en/countries/thailand" variant="secondary" size="small">
                {stripCopy.thailand}
              </LinkButton>
              <LinkButton href="/en/countries/vietnam" variant="secondary" size="small">
                {stripCopy.vietnam}
              </LinkButton>
              <LinkButton href="/en/countries/indonesia" variant="secondary" size="small">
                {stripCopy.indonesia}
              </LinkButton>
            </div>
          </div>
        </Card>
      </section>
    </>
  )
}
