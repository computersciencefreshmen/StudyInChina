import { notFound } from 'next/navigation'
import Link from 'next/link'
import { connection } from 'next/server'
import { cache } from 'react'
import { ApplicationSummaryCard } from '@/components/features/ApplicationSummaryCard'
import { DeadlineAlertCapture } from '@/components/features/DeadlineAlertCapture'
import { DiscoveryNotice } from '@/components/features/DiscoveryNotice'
import { DataFreshnessPanel } from '@/components/features/DataFreshnessPanel'
import { SourceTransparency } from '@/components/features/SourceTransparency'
import { OfficialFieldSources } from '@/components/features/OfficialFieldSources'
import { Badge, Card, PageHero, VerificationBadge } from '@/components/ui'
import { formatUniversityCoverage, getDecisionExperienceCopy } from '@/i18n/decision-experience'
import { getMessages } from '@/i18n/messages'
import { formatCny, formatDate, localize } from '@/lib/data/format'
import { getTodayDate, isCurrentVerifiedRecord } from '@/lib/data/freshness'
import * as dataLoad from '@/lib/data/load'
import { coverageLabel, providerLabel } from '@/lib/data/scholarship'
import { getPublicScholarshipEnrichment, scholarshipReferenceLabel, scholarshipTiming } from '@/lib/data/scholarship-notices'
import { getMergedCatalogScholarships } from '@/lib/data/scholarship-expanded-catalog'
import type { DataBundle } from '@/lib/data/types'
import { isIndexableScholarship } from '@/lib/seo/indexability'
import { buildBreadcrumbJsonLd, buildScholarshipJsonLd, serializeJsonLd } from '@/lib/seo/json-ld'
import { selectScholarshipCurrentCycle } from '@/lib/scholarship-catalog'
import { localizeScholarshipName } from '@/lib/scholarship-display-name'
import { comparableScholarships, scholarshipNavigation, scholarshipSnippet, scholarshipSummary } from '@/lib/scholarship-discovery'
import { universityMatchHref } from '@/lib/university-admissions'
import { pageMetadata, requireLocale } from '@/lib/site'

export const dynamicParams = true
// Directory identities remain addressable when no award has current facts.
// An empty static-params list otherwise creates an ISR fallback, where the
// request-time freshness check cannot safely become a static render.
export const dynamic = 'force-dynamic'

async function loadScholarshipBundle(today: string): Promise<DataBundle> {
  let getUnified: typeof dataLoad.getUnifiedCatalogData | undefined
  try {
    getUnified = dataLoad.getUnifiedCatalogData
  } catch {
    getUnified = undefined
  }
  if (typeof getUnified === 'function') return getUnified(today)
  return dataLoad.getCatalogData()
}

const scholarshipDetail = cache(async (slug: string, today: string) => {
  const data = await loadScholarshipBundle(today)
  const catalog = getMergedCatalogScholarships(data.scholarships)
  const item = catalog.find(entry => entry.slug === slug)
  if (item && isCurrentVerifiedRecord(item, today) && item.verifiedAt <= today) {
    return { data, item, catalog }
  }
  // An expired round can disappear from the current list while the public
  // directory still accepts its identity. Only the sanitised record is safe.
  const directory = await dataLoad.getCatalogData()
  const identity = directory.scholarships.find(entry => entry.slug === slug && entry.status === 'stale')
  if (identity) return { data: directory, item: identity, catalog }
  if (!item || item.verifiedAt > today || item.status === 'archived' || item.status === 'draft') return
  return { data, catalog, item: {
    ...item, status: 'stale' as const, deadline: null, applicationUrl: null, summary: null, eligibility: [],
    coverage: { tuition: 'unknown' as const, accommodation: 'unknown' as const, insurance: 'unknown' as const, stipendCnyPerMonth: null },
  } }
})

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>
}) {
  // Evaluate publication and admission dates for this request, not a cached build day.
  await connection()
  const { locale: raw, slug } = await params
  const locale = requireLocale(raw) || 'en'
  const today = getTodayDate()
  const item = (await scholarshipDetail(slug, today))?.item
  if (!item) return {}

  const name = localizeScholarshipName(item, locale)
  const title = locale === 'ru' && !/\p{Script=Cyrillic}/u.test(name)
    ? 'Условия стипендии · ' + name : name
  return pageMetadata(
    locale,
    title,
    scholarshipSnippet(item, locale, today),
    `scholarships/${slug}`,
    { indexable: isIndexableScholarship(item, today) },
  )
}

export default async function ScholarshipDetail({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>
}) {
  // Evaluate publication and admission dates for this request, not a cached build day.
  await connection()
  const { locale: raw, slug } = await params
  const locale = requireLocale(raw)
  if (!locale) notFound()

  const today = getTodayDate()
  const detail = await scholarshipDetail(slug, today)
  if (!detail) notFound()
  const { data, item, catalog } = detail
  const related = comparableScholarships(item, catalog, today)
  const navigation = scholarshipNavigation[locale]
  const summary = scholarshipSummary(item, locale, today)

  const messages = getMessages(locale)
  const decisionCopy = getDecisionExperienceCopy(locale)
  const universities = data.universities.filter((university) => (
    item.universityIds.includes(university.id)
  ))
  const sources = data.sources.filter((source) => item.sourceIds.includes(source.id))
  const copy = messages.scholarships
  const universityCoverage = formatUniversityCoverage(item.universityIds.length, locale, messages.common.all)
  const enrichment = item.status === 'stale' ? null : getPublicScholarshipEnrichment(item.slug, today)
  const lastSourceCheckedAt = sources.map((source) => source.accessedAt).sort().at(-1)
    ?? enrichment?.dateReview?.reviewedOn ?? enrichment?.verifiedAt ?? item.verifiedAt
  const referenceOnly = sources.length === 0 && Boolean(enrichment?.officialSourceUrl)
  const effectiveTuition = item.coverage.tuition !== 'unknown' ? item.coverage.tuition : (enrichment?.tuition ?? 'unknown')
  const effectiveStipend = item.coverage.stipendCnyPerMonth ?? enrichment?.stipendCnyPerMonth ?? null
  const effectiveAccommodation = item.coverage.accommodation !== 'unknown' ? item.coverage.accommodation : (enrichment?.accommodation ?? 'unknown')
  const effectiveInsurance = item.coverage.insurance !== 'unknown' ? item.coverage.insurance : (enrichment?.insurance ?? 'unknown')
  const fundingHighlights = [
    effectiveTuition !== 'unknown' ? coverageLabel(effectiveTuition, locale) : null,
    effectiveStipend !== null
      ? formatCny(effectiveStipend, locale, '')
      : enrichment?.stipendRangeNote
        ? (locale === 'zh' ? enrichment.stipendRangeNote.zh : enrichment.stipendRangeNote.en)
        : null,
  ].filter(value => value !== null).join(' · ')
  const isStaleIdentity = item.status === 'stale'
  const currentCycle = selectScholarshipCurrentCycle(item, today)
  const effectiveDeadline = currentCycle.deadline ?? enrichment?.deadline2027 ?? null
  const effectiveDeadlineState = effectiveDeadline
    ? (effectiveDeadline >= today ? 'future' : 'closed')
    : currentCycle.deadlineState
  const deadlineLabels = {
    future: decisionCopy.deadlineAhead,
    closed: decisionCopy.deadlineClosed,
    'not-announced': messages.programs.notAnnounced,
  }
  const deadlineTones = {
    future: 'jade',
    closed: 'neutral',
    'not-announced': 'warning',
  } as const
  const deadlineLabel = effectiveDeadline
    ? deadlineLabels[effectiveDeadlineState]
    : isStaleIdentity
      ? messages.common.stale
      : deadlineLabels[currentCycle.deadlineState]
  const deadlineTone = effectiveDeadline
    ? deadlineTones[effectiveDeadlineState]
    : isStaleIdentity
      ? 'warning' as const
      : deadlineTones[currentCycle.deadlineState]
  const officialActionHref = !referenceOnly && item.status === 'verified' && item.applicationUrl
    ? item.applicationUrl
    : enrichment?.officialSourceUrl ?? sources[0]?.url ?? null

  const displayTitle = localizeScholarshipName(item, locale)
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: messages.nav.home, path: `/${locale}` },
    { name: messages.nav.scholarships, path: `/${locale}/scholarships` },
    { name: displayTitle, path: `/${locale}/scholarships/${item.slug}` },
  ])
  const scholarshipJsonLd = {
    ...buildScholarshipJsonLd(locale, item, `/${locale}/scholarships/${item.slug}`),
    name: displayTitle,
    description: summary,
    sameAs: referenceOnly ? undefined : item.applicationUrl || undefined,
    mainEntityOfPage: {
      '@type': 'WebPage',
      inLanguage: locale,
      citation: enrichment?.officialSourceUrl || sources[0]?.url,
      breadcrumb: breadcrumbJsonLd,
    },
  }

  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(scholarshipJsonLd) }} />
    <PageHero
      variant="compact"
      eyebrow={providerLabel(item.providerType, locale)}
      title={displayTitle}
      description={summary}
      actions={officialActionHref ? (
        <a
          className="atlas-button atlas-button--secondary atlas-button--medium"
          href={officialActionHref}
          data-growth-event="official_open"
          target="_blank"
          rel="noreferrer"
        >
          {referenceOnly ? navigation.official : item.status === 'verified' && item.applicationUrl ? decisionCopy.officialApplicationRoute : messages.common.officialSource} ↗
        </a>
      ) : undefined}
      meta={referenceOnly ? <Badge tone="neutral">{scholarshipReferenceLabel[locale]}</Badge> : (
        <VerificationBadge collection="scholarships" recordId={item.id}
          status={item.status}
          verifiedAt={enrichment?.verifiedAt ?? item.verifiedAt}
          locale={locale}
          verifiedDateLabel={messages.common.lastVerified}
          labels={{
            verified: messages.common.verified,
            stale: messages.common.stale,
            draft: messages.common.draft,
            archived: messages.common.archived,
          }}
        />
      )}
    />
    <div className="atlas-container">
      <DiscoveryNotice locale={locale} />
      {referenceOnly && <p className="notice">{navigation.check}{' '}
        <a className="text-link" href="#official-evidence">{copy.sources} ↓</a>
      </p>}
      {enrichment?.dateReview && effectiveDeadline && <p>{scholarshipTiming(enrichment, locale)}</p>}
      {!referenceOnly && <DataFreshnessPanel record={item} locale={locale} today={today} />}
    </div>
    <section className="atlas-container atlas-section detail-layout" data-scholarship-detail>
      <div className="detail-main">
        {effectiveTuition !== 'unknown' || effectiveAccommodation !== 'unknown' || effectiveInsurance !== 'unknown' || effectiveStipend !== null || effectiveDeadline || enrichment ? <div className="prose-panel">
          <h2>{copy.coverage}</h2>
          <dl className="detail-facts">
            {effectiveTuition !== 'unknown' ? <div><dt>{copy.tuition}</dt><dd>{coverageLabel(effectiveTuition, locale)}</dd></div> : null}
            {effectiveAccommodation !== 'unknown' ? <div><dt>{copy.accommodation}</dt><dd>{coverageLabel(effectiveAccommodation, locale)}</dd></div> : null}
            {effectiveInsurance !== 'unknown' ? <div>
              <dt>{copy.insurance}</dt>
              <dd>{effectiveInsurance ? copy.included : copy.notIncluded}</dd>
            </div> : null}
            {effectiveStipend !== null ? <div>
              <dt>{copy.stipend}</dt>
              <dd>{formatCny(
                effectiveStipend,
                locale,
                messages.common.unknown,
              )}</dd>
            </div> : enrichment?.stipendRangeNote ? <div>
              <dt>{copy.stipend}</dt>
              <dd>{locale === 'zh' ? enrichment.stipendRangeNote.zh : enrichment.stipendRangeNote.en}</dd>
            </div> : null}
            {effectiveDeadline ? <div>
              <dt>{messages.common.deadline}</dt>
              <dd>{formatDate(effectiveDeadline, locale, messages.common.unknown)}</dd>
            </div> : enrichment?.cycleWindowHint ? <div>
              <dt>{messages.common.deadline}</dt>
              <dd>{scholarshipTiming(enrichment, locale) ?? null}</dd>
            </div> : null}
            {enrichment?.degreeScope ? <div>
              <dt>{locale === 'zh' ? '适用层次' : 'Degree Scope'}</dt>
              <dd>{locale === 'zh' ? enrichment.degreeScope.zh : enrichment.degreeScope.en}</dd>
            </div> : null}
            {enrichment?.nationalityScope ? <div>
              <dt>{locale === 'zh' ? '国籍与资格' : 'Eligibility Scope'}</dt>
              <dd>{locale === 'zh' ? enrichment.nationalityScope.zh : enrichment.nationalityScope.en}</dd>
            </div> : null}
          </dl>
          {enrichment?.missingFieldsNote ? (
            <p className="notice" style={{ marginTop: '0.75rem' }}>
              {locale === 'zh' ? enrichment.missingFieldsNote.zh : enrichment.missingFieldsNote.en}
            </p>
          ) : null}
        </div> : null}
        {item.eligibility?.length ? <section className="prose-panel" data-scholarship-eligibility>
          <h2>{messages.programs.eligibility}</h2>
          <ul>{item.eligibility.map((condition, index) => <li key={index}>{localize(condition, locale)}</li>)}</ul>
        </section> : null}
        <div className="prose-panel">
          <h2>{isStaleIdentity ? (locale === 'zh' ? '关联学校（本期适用范围待核对）' : 'Associated institutions — current eligibility unconfirmed') : copy.scope}</h2>
          {universities.length ? (
            <ul className="link-list">
              {universities.map((university) => (
                <li key={university.id}>
                  <a href={`/${locale}/universities/${university.slug}`}>
                    {localize(university.name, locale)} →
                  </a>
                </li>
              ))}
            </ul>
          ) : <p>{messages.common.unknown}</p>}
          {universities.length === 1 && !isStaleIdentity && <Link
            className="atlas-button atlas-button--secondary atlas-button--small"
            href={universityMatchHref(locale, universities[0].slug)} prefetch={false}
          >{navigation.match} →</Link>}
        </div>
        {related.length > 0 && <section className="prose-panel">
          <h2>{navigation.related}</h2>
          <ul className="link-list">{related.map(other => <li key={other.id}>
            <Link prefetch={false} href={`/${locale}/scholarships/${other.slug}`}>
              {localizeScholarshipName(other, locale)} →
            </Link>
          </li>)}</ul>
        </section>}
      </div>
      <aside className="detail-aside">
        <DeadlineAlertCapture locale={locale} targetType="scholarship" targetId={item.slug} targetLabel={displayTitle} compact />
        <ApplicationSummaryCard
          eyebrow={providerLabel(item.providerType, locale)}
          title={decisionCopy.fundingSnapshot}
          status={isStaleIdentity || effectiveDeadline ? <Badge tone={deadlineTone} dot>{deadlineLabel}</Badge> : undefined}
          accent="none"
          facts={[
            { label: messages.common.deadline, value: effectiveDeadline
              ? <time dateTime={effectiveDeadline}>{formatDate(effectiveDeadline, locale, messages.common.unknown)}</time>
              : enrichment?.cycleWindowHint
                ? (scholarshipTiming(enrichment, locale) ?? null)
                : null },
            { label: decisionCopy.fundingHighlights, value: fundingHighlights },
            { label: copy.accommodation, value: effectiveAccommodation !== 'unknown' ? coverageLabel(effectiveAccommodation, locale) : null },
            { label: messages.common.university, value: universityCoverage },
            { label: messages.common.lastVerified, value: formatDate(enrichment?.verifiedAt ?? item.verifiedAt, locale, '—') },
          ]}
          notice={messages.common.authoritativeNotice}
          actions={officialActionHref
            ? <a className="atlas-button atlas-button--secondary atlas-button--small" href={officialActionHref} target="_blank" rel="noreferrer">
                {referenceOnly ? navigation.official : item.status === 'verified' && item.applicationUrl ? decisionCopy.officialApplicationRoute : messages.common.officialSource} ↗
              </a>
            : undefined}
        />
        <Card accent="jade" id="official-evidence">
          <h2 className="atlas-card__title">{copy.sources}</h2>
          <OfficialFieldSources locale={locale} records={[item]} />
          <div className="tag-list">
            {referenceOnly ? <Badge tone="neutral">{scholarshipReferenceLabel[locale]}</Badge> :
            <VerificationBadge collection="scholarships" recordId={item.id}
              status={item.status}
              locale={locale}
              labels={{
                verified: messages.common.verified,
                stale: messages.common.stale,
                draft: messages.common.draft,
                archived: messages.common.archived,
              }}
              showDate={false}
            />}
            <Badge tone="neutral">{formatDate(lastSourceCheckedAt, locale, '—')}</Badge>
          </div>
          <ul className="source-list">
            {sources.map((source) => (
              <li key={source.id}>
                <a data-growth-event="official_open" href={source.url} target="_blank" rel="noreferrer">{source.title} ↗</a>
                <small>{source.publisher} · {formatDate(source.accessedAt, locale, '—')}</small>
              </li>
            ))}
            {sources.length === 0 && enrichment?.officialSourceUrl ? (
              <li>
                <a data-growth-event="official_open" href={enrichment.officialSourceUrl} target="_blank" rel="noreferrer">{messages.common.officialSource} ↗</a>
                <small>{providerLabel(item.providerType, locale)} · {formatDate(lastSourceCheckedAt, locale, '—')}</small>
              </li>
            ) : null}
          </ul>
          <SourceTransparency
            locale={locale}
            lastCheckedAt={lastSourceCheckedAt}
            lastCheckedLabel={messages.common.sourcesLastChecked}
            notice={messages.common.automatedCollectionNotice}
            reportErrorLabel={messages.common.reportInformationError}
          />
        </Card>
      </aside>
    </section>
  </>
}
