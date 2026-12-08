import Link from 'next/link'
import { notFound } from 'next/navigation'
import { connection } from 'next/server'

import {
  CollectionPageView,
  CollectionTableSection,
  collectionStyles,
} from '@/components/features/CollectionPageView'
import { getCollectionPageCopy, getCollectionUiLabels } from '@/i18n/collections'
import { getDirectVsAgenciesCollection } from '@/lib/collections/catalog-collections'
import { formatDate } from '@/lib/data/format'
import { getTodayDate } from '@/lib/data/freshness'
import { buildCollectionJsonLd } from '@/lib/seo/json-ld'
import { pageMetadata, requireLocale } from '@/lib/site'

export const dynamic = 'force-dynamic'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const locale = requireLocale((await params).locale) || 'en'
  const copy = getCollectionPageCopy('direct-application-vs-agencies', locale)
  return pageMetadata(
    locale,
    copy.metaTitle,
    copy.metaDescription,
    'collections/direct-application-vs-agencies',
  )
}

export default async function DirectApplicationVsAgenciesPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  await connection()
  const locale = requireLocale((await params).locale)
  if (!locale) notFound()

  const today = getTodayDate()
  const copy = getCollectionPageCopy('direct-application-vs-agencies', locale)
  const ui = getCollectionUiLabels(locale)
  const collection = await getDirectVsAgenciesCollection(locale, today)

  const stats: [string, string, string, string] = [
    collection.officialAdmissionsPortalsCount.toLocaleString(locale),
    collection.officialSourcesCount.toLocaleString(locale),
    collection.reviewedProgramsCount.toLocaleString(locale),
    collection.scholarshipsCount.toLocaleString(locale),
  ]

  const jsonLd = buildCollectionJsonLd({
    locale,
    path: `/${locale}/collections/direct-application-vs-agencies`,
    name: copy.title,
    description: copy.description,
    dateModified: collection.releaseDate,
    breadcrumbs: [
      { name: ui.home, path: `/${locale}` },
      { name: ui.collections, path: `/${locale}/collections` },
      { name: copy.title, path: `/${locale}/collections/direct-application-vs-agencies` },
    ],
    listName: copy.secondaryTableTitle,
    items: collection.flagshipPortals.map((portal) => ({
      name: portal.name,
      path: portal.atlasHref,
      description: [portal.cityName, portal.bestRankingLabel].filter(Boolean).join(' · ') || undefined,
    })),
    faqs: copy.faqs,
  })

  return (
    <CollectionPageView
      locale={locale}
      copy={copy}
      ui={ui}
      releaseDate={collection.releaseDate}
      stats={stats}
      primaryCtaHref={`/${locale}/match`}
      secondaryCtaHref={`/${locale}/pricing`}
      jsonLd={jsonLd}
    >
      <CollectionTableSection
        id="direct-vs-agencies-matrix"
        title={copy.primaryTableTitle}
        description={copy.primaryTableDescription}
        headings={copy.primaryTableHeadings}
        scrollHint={ui.tableScrollHint}
        badge={{ label: ui.verified, tone: 'jade' }}
      >
        {collection.comparisonRows.map((row) => (
          <tr key={row.dimension}>
            <th scope="row">{row.dimension}</th>
            <td>
              <span className={collectionStyles.cellMeta}>{row.agency}</span>
            </td>
            <td>
              <span className={collectionStyles.cellMeta}>{row.direct}</span>
            </td>
            <td>
              <span className={collectionStyles.valueStrong}>{row.atlas}</span>
            </td>
          </tr>
        ))}
      </CollectionTableSection>

      <CollectionTableSection
        id="flagship-direct-portals-table"
        title={copy.secondaryTableTitle}
        description={copy.secondaryTableDescription}
        headings={copy.secondaryTableHeadings}
        scrollHint={ui.tableScrollHint}
        badge={{ label: ui.admissionsPortal, tone: 'vermilion' }}
      >
        {collection.flagshipPortals.map((portal) => (
          <tr key={portal.id}>
            <td>
              <div className={collectionStyles.cellStack}>
                <Link className={collectionStyles.primaryLink} href={portal.atlasHref}>
                  {portal.name}
                </Link>
                {portal.bestRankingLabel ? (
                  <span className={collectionStyles.cellMuted}>{portal.bestRankingLabel}</span>
                ) : null}
              </div>
            </td>
            <td>
              {portal.citySlug && portal.cityName ? (
                <Link className={collectionStyles.secondaryLink} href={`/${locale}/cities/${portal.citySlug}`}>
                  {portal.cityName}
                </Link>
              ) : (
                <span className={collectionStyles.cellMuted}>
                  {portal.cityName ?? ui.notAnnounced}
                </span>
              )}
            </td>
            <td>
              <div className={collectionStyles.cellStack}>
                {portal.admissionsUrl ? (
                  <a
                    className={collectionStyles.routeLink}
                    href={portal.admissionsUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {ui.admissionsPortal} ↗
                  </a>
                ) : null}
                {portal.officialUrl ? (
                  <a
                    className={collectionStyles.externalLink}
                    href={portal.officialUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {ui.officialUniversityPortal} ↗
                  </a>
                ) : portal.portalUrl && !portal.admissionsUrl ? (
                  <a
                    className={collectionStyles.externalLink}
                    href={portal.portalUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {ui.officialUniversityPortal} ↗
                  </a>
                ) : null}
                {portal.officialSourceUrl ? (
                  <a
                    className={collectionStyles.externalLink}
                    href={portal.officialSourceUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {ui.officialSource} ↗
                  </a>
                ) : null}
              </div>
            </td>
            <td>
              <time className={collectionStyles.verifiedTime} dateTime={portal.verifiedAt}>
                {formatDate(portal.verifiedAt, locale, portal.verifiedAt)}
              </time>
            </td>
            <td>
              <Link className={collectionStyles.secondaryLink} href={portal.atlasHref}>
                {ui.viewDetails} →
              </Link>
            </td>
          </tr>
        ))}
      </CollectionTableSection>
    </CollectionPageView>
  )
}
