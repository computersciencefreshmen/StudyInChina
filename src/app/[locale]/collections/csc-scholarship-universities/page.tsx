import Link from 'next/link'
import { notFound } from 'next/navigation'
import { connection } from 'next/server'

import {
  CollectionPageView,
  CollectionTableSection,
  collectionStyles,
} from '@/components/features/CollectionPageView'
import {
  getCollectionPageCopy,
  getCollectionUiLabels,
  type CollectionUiLabels,
} from '@/i18n/collections'
import {
  getCscScholarshipCollection,
  type CscScholarshipRow,
} from '@/lib/collections/catalog-collections'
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
  const copy = getCollectionPageCopy('csc-scholarship-universities', locale)
  return pageMetadata(
    locale,
    copy.metaTitle,
    copy.metaDescription,
    'collections/csc-scholarship-universities',
  )
}

function deadlineStatusBadge(
  state: CscScholarshipRow['deadlineState'],
  ui: CollectionUiLabels,
): { label: string; className: string } {
  if (state === 'future') {
    return { label: ui.deadlineAhead, className: collectionStyles.statusOpen }
  }
  if (state === 'closed') {
    return { label: ui.deadlineClosed, className: collectionStyles.statusNeutral }
  }
  return { label: ui.notAnnounced, className: collectionStyles.statusWarning }
}

export default async function CscScholarshipUniversitiesPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  await connection()
  const locale = requireLocale((await params).locale)
  if (!locale) notFound()

  const today = getTodayDate()
  const copy = getCollectionPageCopy('csc-scholarship-universities', locale)
  const ui = getCollectionUiLabels(locale)
  const collection = await getCscScholarshipCollection(locale, today)

  const stats: [string, string, string, string] = [
    collection.totalVerifiedScholarships.toLocaleString(locale),
    collection.cscCount.toLocaleString(locale),
    collection.provincialAndCityCount.toLocaleString(locale),
    (collection.universityAwardCount + collection.otherAwardCount).toLocaleString(locale),
  ]

  const jsonLd = buildCollectionJsonLd({
    locale,
    path: `/${locale}/collections/csc-scholarship-universities`,
    name: copy.title,
    description: copy.description,
    dateModified: collection.releaseDate,
    breadcrumbs: [
      { name: ui.home, path: `/${locale}` },
      { name: ui.collections, path: `/${locale}/collections` },
      { name: copy.title, path: `/${locale}/collections/csc-scholarship-universities` },
    ],
    listName: copy.primaryTableTitle,
    items: [...collection.cscItems, ...collection.alternativeItems]
      .slice(0, 15)
      .map((item) => ({
        name: item.name,
        path: item.scholarshipHref,
        description: item.providerLabel,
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
      secondaryCtaHref={`/${locale}/scholarships`}
      jsonLd={jsonLd}
    >
      <CollectionTableSection
        id="csc-scholarships-table"
        title={copy.primaryTableTitle}
        description={copy.primaryTableDescription}
        headings={copy.primaryTableHeadings}
        scrollHint={ui.tableScrollHint}
        badge={{ label: ui.verified, tone: 'jade' }}
      >
        {collection.cscItems.map((row) => {
          const deadlineBadge = deadlineStatusBadge(row.deadlineState, ui)
          return (
            <tr key={row.id}>
              <td>
                <div className={collectionStyles.cellStack}>
                  <Link className={collectionStyles.primaryLink} href={row.scholarshipHref}>
                    {row.name}
                  </Link>
                  <span className={collectionStyles.cellMuted}>{row.providerLabel}</span>
                </div>
              </td>
              <td>
                <div className={collectionStyles.cellStack}>
                  {row.universities.length > 0 ? (
                    row.universities.map((uni) => (
                      <Link className={collectionStyles.secondaryLink} href={uni.href} key={uni.slug}>
                        {uni.name}
                      </Link>
                    ))
                  ) : (
                    <span className={collectionStyles.cellMeta}>{ui.allParticipatingUniversities}</span>
                  )}
                </div>
              </td>
              <td>
                <dl className={collectionStyles.definitionList}>
                  <div className={collectionStyles.definitionRow}>
                    <dt>{ui.tuitionCoverageLabel}:</dt>
                    <dd>
                      {row.tuitionCoverage === 'unknown' ? ui.notAnnounced : row.tuitionCoverageLabel}
                    </dd>
                  </div>
                  <div className={collectionStyles.definitionRow}>
                    <dt>{ui.accommodationCoverageLabel}:</dt>
                    <dd>
                      {row.accommodationCoverage === 'unknown'
                        ? ui.notAnnounced
                        : row.accommodationCoverageLabel}
                    </dd>
                  </div>
                  <div className={collectionStyles.definitionRow}>
                    <dt>{ui.insuranceCoverageLabel}:</dt>
                    <dd>
                      {row.insuranceCoverage === 'unknown'
                        ? ui.notAnnounced
                        : row.insuranceCoverageLabel}
                    </dd>
                  </div>
                </dl>
              </td>
              <td>
                {row.stipendDisplay ? (
                  <span className={collectionStyles.valueStrong}>
                    {row.stipendDisplay} {ui.perMonth}
                  </span>
                ) : (
                  <span className={collectionStyles.cellMuted}>{ui.notAnnounced}</span>
                )}
              </td>
              <td>
                <div className={collectionStyles.cellStack}>
                  <span className={`${collectionStyles.statusPill} ${deadlineBadge.className}`}>
                    {deadlineBadge.label}
                  </span>
                  {row.deadline && row.deadlineDisplay ? (
                    <time className={collectionStyles.cellMeta} dateTime={row.deadline}>
                      {row.deadlineDisplay}
                    </time>
                  ) : (
                    <span className={collectionStyles.cellMuted}>{ui.notAnnounced}</span>
                  )}
                </div>
              </td>
              <td>
                <div className={collectionStyles.cellStack}>
                  {row.applicationUrl ? (
                    <a
                      className={collectionStyles.routeLink}
                      href={row.applicationUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {ui.officialApplicationRoute} ↗
                    </a>
                  ) : null}
                  {row.officialSourceUrl ? (
                    <a
                      className={collectionStyles.externalLink}
                      href={row.officialSourceUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {ui.officialSource} ↗
                    </a>
                  ) : null}
                  {!row.applicationUrl && !row.officialSourceUrl ? (
                    <span className={collectionStyles.cellMuted}>{ui.notAnnounced}</span>
                  ) : null}
                  <time className={collectionStyles.verifiedTime} dateTime={row.verifiedAt}>
                    {ui.verifiedOn}: {formatDate(row.verifiedAt, locale, row.verifiedAt)}
                  </time>
                </div>
              </td>
            </tr>
          )
        })}
      </CollectionTableSection>

      <CollectionTableSection
        id="alternative-scholarships-table"
        title={copy.secondaryTableTitle}
        description={copy.secondaryTableDescription}
        headings={copy.secondaryTableHeadings}
        scrollHint={ui.tableScrollHint}
        badge={{ label: ui.verified, tone: 'blue' }}
      >
        {collection.alternativeItems.map((row) => {
          const deadlineBadge = deadlineStatusBadge(row.deadlineState, ui)
          return (
            <tr key={row.id}>
              <td>
                <div className={collectionStyles.cellStack}>
                  <Link className={collectionStyles.primaryLink} href={row.scholarshipHref}>
                    {row.name}
                  </Link>
                </div>
              </td>
              <td>
                <div className={collectionStyles.cellStack}>
                  <span className={collectionStyles.valueStrong}>{row.providerLabel}</span>
                  {row.universities.length > 0 ? (
                    row.universities.map((uni) => (
                      <Link className={collectionStyles.secondaryLink} href={uni.href} key={uni.slug}>
                        {uni.name}
                      </Link>
                    ))
                  ) : (
                    <span className={collectionStyles.cellMuted}>{ui.allParticipatingUniversities}</span>
                  )}
                </div>
              </td>
              <td>
                <dl className={collectionStyles.definitionList}>
                  <div className={collectionStyles.definitionRow}>
                    <dt>{ui.tuitionCoverageLabel}:</dt>
                    <dd>
                      {row.tuitionCoverage === 'unknown' ? ui.notAnnounced : row.tuitionCoverageLabel}
                    </dd>
                  </div>
                  <div className={collectionStyles.definitionRow}>
                    <dt>{ui.accommodationCoverageLabel}:</dt>
                    <dd>
                      {row.accommodationCoverage === 'unknown'
                        ? ui.notAnnounced
                        : row.accommodationCoverageLabel}
                    </dd>
                  </div>
                  <div className={collectionStyles.definitionRow}>
                    <dt>{ui.insuranceCoverageLabel}:</dt>
                    <dd>
                      {row.insuranceCoverage === 'unknown'
                        ? ui.notAnnounced
                        : row.insuranceCoverageLabel}
                    </dd>
                  </div>
                  <div className={collectionStyles.definitionRow}>
                    <dt>{ui.stipendLabel}:</dt>
                    <dd>
                      {row.stipendDisplay
                        ? `${row.stipendDisplay} ${ui.perMonth}`
                        : ui.notAnnounced}
                    </dd>
                  </div>
                </dl>
              </td>
              <td>
                <div className={collectionStyles.cellStack}>
                  <span className={`${collectionStyles.statusPill} ${deadlineBadge.className}`}>
                    {deadlineBadge.label}
                  </span>
                  {row.deadline && row.deadlineDisplay ? (
                    <time className={collectionStyles.cellMeta} dateTime={row.deadline}>
                      {row.deadlineDisplay}
                    </time>
                  ) : (
                    <span className={collectionStyles.cellMuted}>{ui.notAnnounced}</span>
                  )}
                </div>
              </td>
              <td>
                <div className={collectionStyles.cellStack}>
                  {row.applicationUrl ? (
                    <a
                      className={collectionStyles.routeLink}
                      href={row.applicationUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {ui.officialApplicationRoute} ↗
                    </a>
                  ) : null}
                  {row.officialSourceUrl ? (
                    <a
                      className={collectionStyles.externalLink}
                      href={row.officialSourceUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {ui.officialSource} ↗
                    </a>
                  ) : null}
                  {!row.applicationUrl && !row.officialSourceUrl ? (
                    <span className={collectionStyles.cellMuted}>{ui.notAnnounced}</span>
                  ) : null}
                  <time className={collectionStyles.verifiedTime} dateTime={row.verifiedAt}>
                    {ui.verifiedOn}: {formatDate(row.verifiedAt, locale, row.verifiedAt)}
                  </time>
                </div>
              </td>
            </tr>
          )
        })}
      </CollectionTableSection>
    </CollectionPageView>
  )
}
