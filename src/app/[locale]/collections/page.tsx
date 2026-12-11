import { notFound } from 'next/navigation'
import { connection } from 'next/server'

import { CollectionsHubView } from '@/components/features/CollectionPageView'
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

  return (
    <CollectionsHubView
      locale={locale}
      copy={copy}
      ui={ui}
      releaseDate={releaseDate}
      stats={stats}
      jsonLd={jsonLd}
    />
  )
}
