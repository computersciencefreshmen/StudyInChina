import Link from 'next/link'
import { notFound } from 'next/navigation'
import { connection } from 'next/server'

import {
  CollectionPageView,
  CollectionTableSection,
  collectionStyles,
} from '@/components/features/CollectionPageView'
import { Badge } from '@/components/ui'
import {
  getCollectionPageCopy,
  getCollectionUiLabels,
  type CollectionUiLabels,
} from '@/i18n/collections'
import {
  getEnglishTaughtMastersCollection,
  type ReviewedEnglishMasterRow,
} from '@/lib/collections/catalog-collections'
import {
  getTop50SpotlightCopy,
  type Top50SpotlightCopy,
} from '@/lib/collections/english-masters-top50'
import type { LaunchLocale } from '@/i18n/config'
import type { ApplicationState } from '@/lib/data/admission'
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
  const copy = getCollectionPageCopy('english-taught-masters', locale)
  return pageMetadata(
    locale,
    copy.metaTitle,
    copy.metaDescription,
    'collections/english-taught-masters',
  )
}

function applicationStateBadge(state: ApplicationState, ui: CollectionUiLabels): {
  label: string
  className: string
} {
  switch (state) {
    case 'open':
      return { label: ui.openNow, className: collectionStyles.statusOpen }
    case 'rolling':
      return { label: ui.rolling, className: collectionStyles.statusOpen }
    case 'upcoming':
      return { label: ui.upcoming, className: collectionStyles.statusInfo }
    case 'dates-published':
      return { label: ui.datesPublished, className: collectionStyles.statusInfo }
    case 'previous-cycle':
      return { label: ui.previousCycle, className: collectionStyles.statusWarning }
    case 'closed':
      return { label: ui.closed, className: collectionStyles.statusNeutral }
    default:
      return { label: ui.notAnnounced, className: collectionStyles.statusNeutral }
  }
}

function renderReviewedMasterRow(
  row: ReviewedEnglishMasterRow,
  keyPrefix: string,
  locale: LaunchLocale,
  ui: CollectionUiLabels,
  spotlightCopy: Top50SpotlightCopy,
  isSpotlight: boolean,
) {
  const stateBadge = applicationStateBadge(row.applicationState, ui)
  return (
    <tr key={`${keyPrefix}${row.id}`}>
      <td>
        <div className={collectionStyles.cellStack}>
          <Link className={collectionStyles.primaryLink} href={row.programHref}>
            {row.programName}
          </Link>
          <div className={collectionStyles.badgeRow}>
            <Badge tone={isSpotlight ? 'gold' : 'jade'}>
              {isSpotlight ? spotlightCopy.spotlightPill : ui.reviewedOfficial}
            </Badge>
            <span className={collectionStyles.cellMuted}>
              {row.degreeLabel} · {row.languageLabel}
            </span>
          </div>
          {isSpotlight || row.languageThresholdDisplay ? (
            <span className={collectionStyles.cellMuted}>
              {spotlightCopy.languageLabel}:{' '}
              {row.languageThresholdDisplay ?? ui.notAnnounced}
            </span>
          ) : null}
        </div>
      </td>
      <td>
        <div className={collectionStyles.cellStack}>
          <Link className={collectionStyles.secondaryLink} href={row.universityHref}>
            {row.universityName}
          </Link>
          {row.cityName ? (
            <span className={collectionStyles.cellMuted}>{row.cityName}</span>
          ) : null}
        </div>
      </td>
      <td>
        <span className={collectionStyles.cellMeta}>{row.fieldLabel}</span>
      </td>
      <td>
        <div className={collectionStyles.cellStack}>
          {row.tuitionKind === 'confirmed' && row.tuitionDisplay ? (
            <>
              <span className={collectionStyles.valueStrong}>{row.tuitionDisplay}</span>
              <span className={`${collectionStyles.statusPill} ${collectionStyles.statusOpen}`}>
                {ui.tuitionConfirmedBadge}
                {row.tuitionAcademicYear ? ` · ${row.tuitionAcademicYear}` : ''}
              </span>
            </>
          ) : row.tuitionKind === 'reference' && row.tuitionDisplay ? (
            <>
              <span className={collectionStyles.valueStrong}>{row.tuitionDisplay}</span>
              <span className={`${collectionStyles.statusPill} ${collectionStyles.statusWarning}`}>
                {row.tuitionReferenceLabel}
                {row.tuitionAcademicYear ? ` (${row.tuitionAcademicYear})` : ''}
              </span>
            </>
          ) : (
            <span className={collectionStyles.cellMuted}>{ui.notAnnounced}</span>
          )}
        </div>
      </td>
      <td>
        <div className={collectionStyles.cellStack}>
          <span className={`${collectionStyles.statusPill} ${stateBadge.className}`}>
            {stateBadge.label}
          </span>
          {row.closesOn && row.deadlineDisplay ? (
            <time className={collectionStyles.cellMeta} dateTime={row.closesOn}>
              {row.deadlineDisplay}
            </time>
          ) : (
            <span className={collectionStyles.cellMuted}>{ui.notAnnounced}</span>
          )}
        </div>
      </td>
      <td>
        <div className={collectionStyles.cellStack}>
          {row.applyUrl ? (
            <a
              className={collectionStyles.routeLink}
              href={row.applyUrl}
              target="_blank"
              rel="noreferrer"
            >
              {ui.officialApplicationRoute} ↗
            </a>
          ) : null}
          {row.sourceUrl ? (
            <a
              className={collectionStyles.externalLink}
              href={row.sourceUrl}
              target="_blank"
              rel="noreferrer"
            >
              {ui.officialSource} ↗
            </a>
          ) : row.officialUniversityUrl ? (
            <a
              className={collectionStyles.externalLink}
              href={row.officialUniversityUrl}
              target="_blank"
              rel="noreferrer"
            >
              {ui.officialUniversityPortal} ↗
            </a>
          ) : (
            <span className={collectionStyles.cellMuted}>{ui.notAnnounced}</span>
          )}
          <time className={collectionStyles.verifiedTime} dateTime={row.verifiedAt}>
            {ui.verifiedOn}: {formatDate(row.verifiedAt, locale, row.verifiedAt)}
          </time>
        </div>
      </td>
    </tr>
  )
}

export default async function EnglishTaughtMastersCollectionPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  await connection()
  const locale = requireLocale((await params).locale)
  if (!locale) notFound()

  const today = getTodayDate()
  const copy = getCollectionPageCopy('english-taught-masters', locale)
  const ui = getCollectionUiLabels(locale)
  const spotlightCopy = getTop50SpotlightCopy(locale)
  const collection = await getEnglishTaughtMastersCollection(locale, today)
  const top50UniCount = new Set(collection.top50Items.map((item) => item.universitySlug)).size

  const stats: [string, string, string, string] = [
    collection.reviewedCount.toLocaleString(locale),
    collection.collectedCount.toLocaleString(locale),
    collection.reviewedEngineeringAndTechCount.toLocaleString(locale),
    collection.officialSourcesCount.toLocaleString(locale),
  ]

  const jsonLd = buildCollectionJsonLd({
    locale,
    path: `/${locale}/collections/english-taught-masters`,
    name: copy.title,
    description: copy.description,
    dateModified: collection.releaseDate,
    breadcrumbs: [
      { name: ui.home, path: `/${locale}` },
      { name: ui.collections, path: `/${locale}/collections` },
      { name: copy.title, path: `/${locale}/collections/english-taught-masters` },
    ],
    listName: copy.primaryTableTitle,
    items: collection.reviewedItems.slice(0, 15).map((item) => ({
      name: `${item.programName} — ${item.universityName}`,
      path: item.programHref,
      description: [item.fieldLabel, item.tuitionDisplay ?? ui.notAnnounced].join(' · '),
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
      primaryCtaHref={`/${locale}/match?degree=master&language=English`}
      secondaryCtaHref={`/${locale}/programs?degree=master&language=English`}
      jsonLd={jsonLd}
    >
      <CollectionTableSection
        id="top-50-english-masters-spotlight"
        title={spotlightCopy.title}
        description={spotlightCopy.description(collection.top50Items.length, top50UniCount)}
        headings={copy.primaryTableHeadings}
        scrollHint={ui.tableScrollHint}
        badge={{ label: spotlightCopy.badge, tone: 'gold' }}
      >
        {collection.top50Items.map((row) =>
          renderReviewedMasterRow(row, 'top50-', locale, ui, spotlightCopy, true),
        )}
      </CollectionTableSection>

      <CollectionTableSection
        id="reviewed-english-masters-table"
        title={copy.primaryTableTitle}
        description={copy.primaryTableDescription}
        headings={copy.primaryTableHeadings}
        scrollHint={ui.tableScrollHint}
        badge={{ label: ui.reviewedOfficial, tone: 'jade' }}
      >
        {collection.reviewedItems.map((row) =>
          renderReviewedMasterRow(row, '', locale, ui, spotlightCopy, false),
        )}
      </CollectionTableSection>

      {collection.collectedLeads.length > 0 ? (
        <CollectionTableSection
          id="collected-english-masters-leads-table"
          title={copy.secondaryTableTitle}
          description={copy.secondaryTableDescription}
          headings={copy.secondaryTableHeadings}
          scrollHint={ui.tableScrollHint}
          badge={{ label: ui.collectedLead, tone: 'warning' }}
        >
          {collection.collectedLeads.map((lead) => (
            <tr key={lead.id}>
              <td>
                <div className={collectionStyles.cellStack}>
                  <Link className={collectionStyles.primaryLink} href={lead.programHref}>
                    {lead.programName}
                  </Link>
                  <div className={collectionStyles.badgeRow}>
                    <span className={`${collectionStyles.statusPill} ${collectionStyles.statusLead}`}>
                      {ui.collectedLead}
                    </span>
                  </div>
                </div>
              </td>
              <td>
                {lead.universityHref ? (
                  <Link className={collectionStyles.secondaryLink} href={lead.universityHref}>
                    {lead.institutionName}
                  </Link>
                ) : (
                  <span className={collectionStyles.cellMeta}>{lead.institutionName}</span>
                )}
              </td>
              <td>
                <span className={collectionStyles.cellMeta}>
                  {ui.sourceAttribution}: {lead.provider}
                </span>
              </td>
              <td>
                <div className={collectionStyles.cellStack}>
                  <span className={collectionStyles.cellMeta}>
                    <span data-nosnippet="">{lead.tuitionSourceText ?? ui.notAnnounced}</span>
                  </span>
                  {lead.durationSourceText ? (
                    <span className={collectionStyles.cellMuted}>{lead.durationSourceText}</span>
                  ) : null}
                  {lead.deadlineSourceText ? (
                    <span data-nosnippet="" className={collectionStyles.cellMuted}>{lead.deadlineSourceText}</span>
                  ) : null}
                </div>
              </td>
              <td>
                <div className={collectionStyles.cellStack}>
                  {lead.sourceUrl ? (
                    <a
                      className={collectionStyles.externalLink}
                      href={lead.sourceUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {lead.provider} ↗
                    </a>
                  ) : (
                    <span className={collectionStyles.cellMuted}>{ui.notAnnounced}</span>
                  )}
                  {lead.fetchedAt ? (
                    <time className={collectionStyles.verifiedTime} dateTime={lead.fetchedAt}>
                      {ui.collectedOn}: {formatDate(lead.fetchedAt, locale, lead.fetchedAt)}
                    </time>
                  ) : (
                    <span className={collectionStyles.cellMuted}>{ui.notAnnounced}</span>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </CollectionTableSection>
      ) : null}
    </CollectionPageView>
  )
}
