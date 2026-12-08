import Link from 'next/link'
import { notFound } from 'next/navigation'
import { connection } from 'next/server'

import {
  CollectionPageView,
  CollectionTableSection,
  collectionStyles,
} from '@/components/features/CollectionPageView'
import { getCollectionPageCopy, getCollectionUiLabels } from '@/i18n/collections'
import { getTopStudyCitiesCollection } from '@/lib/collections/catalog-collections'
import { formatCny, formatDate } from '@/lib/data/format'
import { buildCollectionJsonLd } from '@/lib/seo/json-ld'
import { pageMetadata, requireLocale } from '@/lib/site'

export const dynamic = 'force-dynamic'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const locale = requireLocale((await params).locale) || 'en'
  const copy = getCollectionPageCopy('top-study-cities', locale)
  return pageMetadata(
    locale,
    copy.metaTitle,
    copy.metaDescription,
    'collections/top-study-cities',
  )
}

export default async function TopStudyCitiesPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  await connection()
  const locale = requireLocale((await params).locale)
  if (!locale) notFound()

  const copy = getCollectionPageCopy('top-study-cities', locale)
  const ui = getCollectionUiLabels(locale)
  const collection = await getTopStudyCitiesCollection(locale)

  const stats: [string, string, string, string] = [
    collection.realityCheckedCount.toLocaleString(locale),
    collection.indexableCitiesCount.toLocaleString(locale),
    collection.totalCitiesCount.toLocaleString(locale),
    collection.universitiesCount.toLocaleString(locale),
  ]

  const jsonLd = buildCollectionJsonLd({
    locale,
    path: `/${locale}/collections/top-study-cities`,
    name: copy.title,
    description: copy.description,
    dateModified: collection.releaseDate,
    breadcrumbs: [
      { name: ui.home, path: `/${locale}` },
      { name: ui.collections, path: `/${locale}/collections` },
      { name: copy.title, path: `/${locale}/collections/top-study-cities` },
    ],
    listName: copy.primaryTableTitle,
    items: collection.realityCheckedCities.map((city) => ({
      name: city.name,
      path: city.cityHref,
      description: `${formatCny(city.monthlyLivingCostCny.min, locale, '')}–${formatCny(city.monthlyLivingCostCny.max, locale, '')} ${ui.perMonth} · ${ui.universitiesCountLabel(city.universityCount)}`,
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
      secondaryCtaHref={`/${locale}/cities`}
      jsonLd={jsonLd}
    >
      <CollectionTableSection
        id="reality-checked-cities-table"
        title={copy.primaryTableTitle}
        description={copy.primaryTableDescription}
        headings={copy.primaryTableHeadings}
        scrollHint={ui.tableScrollHint}
        badge={{ label: ui.verified, tone: 'jade' }}
      >
        {collection.realityCheckedCities.map((city) => (
          <tr key={city.slug}>
            <td>
              <div className={collectionStyles.cellStack}>
                <Link className={collectionStyles.primaryLink} href={city.cityHref}>
                  {city.name}
                </Link>
                <span className={collectionStyles.valueStrong}>
                  {ui.universitiesCountLabel(city.universityCount)}
                </span>
                <div className={collectionStyles.badgeRow}>
                  <span
                    className={`${collectionStyles.statusPill} ${
                      city.isIndexable ? collectionStyles.statusOpen : collectionStyles.statusInfo
                    }`}
                  >
                    {city.isIndexable ? ui.indexableBadge : ui.routableOnlyBadge}
                  </span>
                </div>
                {city.province || city.regionLabel ? (
                  <span className={collectionStyles.cellMuted}>
                    {[city.province, city.regionLabel].filter(Boolean).join(' · ')}
                  </span>
                ) : null}
              </div>
            </td>
            <td>
              <div className={collectionStyles.cellStack}>
                <span className={collectionStyles.valueStrong}>
                  {formatCny(city.monthlyLivingCostCny.min, locale, ui.notAnnounced)} –{' '}
                  {formatCny(city.monthlyLivingCostCny.max, locale, ui.notAnnounced)} {ui.perMonth}
                </span>
                <span className={collectionStyles.cellMuted}>
                  {city.monthlyLivingCostCny.breakdown}
                </span>
              </div>
            </td>
            <td>
              <div className={collectionStyles.cellStack}>
                <span className={collectionStyles.valueStrong}>
                  {ui.dormLabel}: {city.dormReality.rating} {ui.outOfFive}
                </span>
                <span
                  className={`${collectionStyles.statusPill} ${
                    city.dormReality.offCampusRisk
                      ? collectionStyles.statusWarning
                      : collectionStyles.statusOpen
                  }`}
                >
                  {city.dormReality.offCampusRisk ? ui.offCampusRiskYes : ui.offCampusRiskNo}
                </span>
                <span className={collectionStyles.cellMuted}>{city.dormReality.summary}</span>
              </div>
            </td>
            <td>
              <span className={collectionStyles.valueStrong}>
                {ui.englishLabel}: {city.englishClassroomScore} {ui.outOfFive}
              </span>
            </td>
            <td>
              <div className={collectionStyles.cellStack}>
                <span className={collectionStyles.cellMeta}>{city.headlineWatchOut}</span>
                <time className={collectionStyles.verifiedTime} dateTime={city.updatedAt}>
                  {ui.verifiedOn}: {formatDate(city.updatedAt, locale, city.updatedAt)}
                </time>
              </div>
            </td>
            <td>
              <div className={collectionStyles.cellStack}>
                <Link className={collectionStyles.secondaryLink} href={city.cityHref}>
                  {ui.seeCityGuide} →
                </Link>
                <Link className={collectionStyles.secondaryLink} href={city.universitiesHref}>
                  {ui.universitiesInCity} →
                </Link>
                {city.officialSourceUrl ? (
                  <a
                    className={collectionStyles.externalLink}
                    href={city.officialSourceUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {ui.officialSource} ↗
                  </a>
                ) : null}
              </div>
            </td>
          </tr>
        ))}
      </CollectionTableSection>

      <CollectionTableSection
        id="additional-hub-cities-table"
        title={copy.secondaryTableTitle}
        description={copy.secondaryTableDescription}
        headings={copy.secondaryTableHeadings}
        scrollHint={ui.tableScrollHint}
        badge={{ label: ui.routableOnlyBadge, tone: 'neutral' }}
      >
        {collection.additionalHubCities.map((city) => (
          <tr key={city.slug}>
            <td>
              <div className={collectionStyles.cellStack}>
                <Link className={collectionStyles.primaryLink} href={city.cityHref}>
                  {city.name}
                </Link>
                {city.province ? (
                  <span className={collectionStyles.cellMuted}>{city.province}</span>
                ) : null}
              </div>
            </td>
            <td>
              <span className={collectionStyles.cellMeta}>
                {city.regionLabel ?? ui.notAnnounced}
              </span>
            </td>
            <td>
              <div className={collectionStyles.cellStack}>
                <span className={collectionStyles.valueStrong}>
                  {ui.universitiesCountLabel(city.universityCount)}
                </span>
                <Link className={collectionStyles.secondaryLink} href={city.universitiesHref}>
                  {ui.universitiesInCity} →
                </Link>
              </div>
            </td>
            <td>
              <div className={collectionStyles.cellStack}>
                <span className={`${collectionStyles.statusPill} ${collectionStyles.statusNeutral}`}>
                  {ui.notAnnounced}
                </span>
                <span className={collectionStyles.cellMuted}>{ui.seeCityGuide}</span>
              </div>
            </td>
            <td>
              <div className={collectionStyles.cellStack}>
                <Link className={collectionStyles.secondaryLink} href={city.cityHref}>
                  {ui.seeCityGuide} →
                </Link>
                {city.officialSourceUrl ? (
                  <a
                    className={collectionStyles.externalLink}
                    href={city.officialSourceUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {ui.officialSource} ↗
                  </a>
                ) : null}
                <time className={collectionStyles.verifiedTime} dateTime={city.verifiedAt}>
                  {ui.verifiedOn}: {formatDate(city.verifiedAt, locale, city.verifiedAt)}
                </time>
              </div>
            </td>
          </tr>
        ))}
      </CollectionTableSection>
    </CollectionPageView>
  )
}
