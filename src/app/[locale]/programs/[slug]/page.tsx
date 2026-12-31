import { LocalizedProgramCard } from '@/components/features/LocalizedProgramCard'
import { collectedDisplayName, officialDisplayName } from '@/lib/program-display-name'
import { consultationLabels, programConsultationHref } from '@/i18n/program-consultation'
import { notFound, permanentRedirect } from 'next/navigation'
import { cookies } from 'next/headers'
import { CollectedProgramDetail, ProgramSourceReferences, programSourceText } from '@/components/features/CollectedProgram'
import { resolveUnifiedProgram } from '@/lib/unified-programs'
import { cache } from 'react'
import { connection } from 'next/server'
import { AdmissionTrackCards, applicationStateLabels } from '@/components/features/AdmissionTrackCards'
import { ApplicationSummaryCard } from '@/components/features/ApplicationSummaryCard'
import { DataFreshnessPanel } from '@/components/features/DataFreshnessPanel'
import { DeadlineAlertCapture } from '@/components/features/DeadlineAlertCapture'
import { DiscoveryNotice } from '@/components/features/DiscoveryNotice'
import { FavoriteButton } from '@/components/features/FavoriteButton'
import { FollowUpdates } from '@/components/features/FollowUpdates'
import { RealityCheckCard } from '@/components/features/RealityCheckCard'
import { ScholarshipCard } from '@/components/features/ScholarshipCard'
import { SourceTransparency } from '@/components/features/SourceTransparency'
import { OfficialFieldSources } from '@/components/features/OfficialFieldSources'
import { Badge, Card, LinkButton, PageHero, SectionHeading, VerificationBadge } from '@/components/ui'
import { indexedLocales } from '@/i18n/config'
import { ProgramExample } from '@/components/features/ProgramExample'
import { matchNavCopy } from '@/i18n/cv-match-entry'
import { getDecisionExperienceCopy } from '@/i18n/decision-experience'
import { formatNeedsRefreshNotice, getLifecycleCopy } from '@/i18n/lifecycle'
import { getEntitlements } from '@/lib/billing/entitlements'
import { classifyProgramField } from '@/lib/data/fields'
import { programMatchHref } from '@/lib/cases/program-intent'
import { officialReferenceTuitionCopy } from '@/i18n/tuition-reference'
import { getMessages } from '@/i18n/messages'
import { getApplicationState, isCurrentOfficialReferenceTuition, selectAdmissionCycle } from '@/lib/data/admission'
import { selectProgramPrebuildSlugs } from '@/lib/data/detail-prebuild'
import { formatProgramDuration, hasConfirmedProgramDuration, programIsoDuration } from '@/lib/data/duration'
import { formatCny, formatDate, formatTuition, localize, localizeProgramText } from '@/lib/data/format'
import { getTodayDate, isCurrentVerifiedRecord, isNeedsRefreshRecord } from '@/lib/data/freshness'
import { degreeLabels, disciplineLabels, languageLabel } from '@/lib/data/labels'
import * as dataLoad from '@/lib/data/load'
import { selectUnifiedProgramForDetail, type UnifiedProgramDetailResult } from '@/lib/data/publication'
import type { DataBundle } from '@/lib/data/types'
import { getProgramReplacementSlug, isWithdrawnProgramRouteSlug } from '@/lib/program-lifecycle-redirects'
import { getProgramDetails } from '@/lib/data/program-detail-enrichment'
import { getProgramCycleDisplayDetails, getProgramDisplayDetails } from '@/lib/data/program-details'
import { localizeProgramSource, programSourceHref } from '@/lib/data/program-source-labels'
import { languageConditionText } from '@/lib/match-requirements'
import { getCityRealityCheck, getUniversityRealityCheck } from '@/lib/data/reality-checks'
import { scholarshipAppliesToProgram } from '@/lib/data/scholarship-scope'
import { isIndexableProgram } from '@/lib/seo/indexability'
import { admissionSummary, withOptionalDetail } from '@/lib/seo/admission-summary'
import { collectedProgramNotice } from '@/lib/data/university-notices'
import { buildBreadcrumbJsonLd, serializeJsonLd } from '@/lib/seo/json-ld'
import { pageMetadata, requireLocale, siteUrl } from '@/lib/site'
import { loadStudentSession, studentWorkspaceConfigured } from '@/lib/student-account'
import styles from './ProgramDetail.module.css'

export const dynamicParams = true
// Directory identities remain routable even when the current prebuild set is empty.
export const dynamic = 'force-dynamic'

async function loadProgramBundle(today: string): Promise<DataBundle> {
  let getUnified: typeof dataLoad.getUnifiedCatalogData | undefined
  try {
    getUnified = dataLoad.getUnifiedCatalogData
  } catch {
    getUnified = undefined
  }
  if (typeof getUnified === 'function') return getUnified(today)
  return dataLoad.getCatalogData()
}

// React shares this read between metadata and body only within one render.
const loadUnifiedDetail = cache(async (slug: string, today: string): Promise<UnifiedProgramDetailResult | undefined> => {
  let getDetail: typeof dataLoad.getUnifiedProgramForDetail | undefined
  try {
    getDetail = dataLoad.getUnifiedProgramForDetail
  } catch {
    getDetail = undefined
  }
  if (typeof getDetail === 'function') return getDetail(slug, today)
  const fallbackData = await loadProgramBundle(today)
  return selectUnifiedProgramForDetail(fallbackData, slug, today, fallbackData)
})

export function generateStaticParams() {
  const data = dataLoad.getData()
  const slugs = selectProgramPrebuildSlugs(data, getTodayDate())
  return indexedLocales.flatMap((locale) => slugs.map((slug) => ({ locale, slug })))
}

// A single request must publish a consistent title, robots policy and body,
// including when the remote detail service times out.
const loadListing = cache(async (slug: string, today: string) =>
  resolveUnifiedProgram(slug, today, await loadProgramBundle(today), { allowSummary: true }))

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  // Evaluate publication and admission dates for this request, not a cached build day.
  await connection()
  const { locale: raw, slug } = await params
  const locale = requireLocale(raw) || 'en'
  if (isWithdrawnProgramRouteSlug(slug)) {
    return { robots: { index: false, follow: false } }
  }
  const today = getTodayDate()
  const detail = await loadUnifiedDetail(slug, today)
  if (!detail) {
    const resolved = await loadListing(slug, today)
    if (resolved && 'collected' in resolved.item) {
      const record = resolved.item.collected
      const summaryOnly = resolved.item.detailState === 'summary'
      const displayName = summaryOnly ? localizeProgramText(record.name, locale) : await collectedDisplayName(record, locale)
      const schoolName = resolved.item.university ? localize(resolved.item.university.name, locale) : record.schoolName
      const copy = programSourceText(locale)
      const title = [displayName, schoolName].filter(Boolean).join(' · ')
      const confirmations: Partial<Record<typeof locale, string>> = {
        en: 'Check current fees and dates with the university.',
        zh: '费用和申请时间请向校方核实。',
        ru: 'Уточните стоимость и сроки в вузе.',
      }
      const label = confirmations[locale] ?? copy.notice
      const summary = [title, record.provider, copy.collected].filter(Boolean).join(' · ')
      const notice = collectedProgramNotice(resolved.item, locale, today)
      const description = notice
        ? withOptionalDetail(schoolName + ' · ' + notice.answer, label)
        : withOptionalDetail(summary + (locale === 'zh' ? '。' : '.'), label)
      return pageMetadata(locale, title, description,
        `programs/${encodeURIComponent(resolved.canonical)}`, {
          indexable: !summaryOnly && resolved.item.sourceDeclared?.applicationState !== 'closed',
        })
    }
    return {}
  }
  if (detail.lifecycle === 'withdrawn') {
    return { robots: { index: false, follow: false } }
  }
  const { program, university, bundle } = detail
  const displayName = await officialDisplayName(program, university, locale)
  const faculty = program.degreeLevel === 'doctorate' && getProgramDisplayDetails(program, today)?.faculty
  const degreeText = degreeLabels(locale)[program.degreeLevel]
  const heading = locale === 'en' && /^(?:MSc|MA|MBA|BSc|BA|PhD|MBBS)\b/i.test(displayName)
    ? displayName : [displayName, degreeText].join(' · ')
  const baseTitle = university
    ? `${heading} — ${localize(university.name, locale)}`
    : heading
  const title = faculty ? `${baseTitle} · ${localize(faculty, locale)}` : baseTitle

  const uniName = university ? localize(university.name, locale) : ''
  const programLabel = faculty ? `${displayName} · ${localize(faculty, locale)}` : displayName
  const disciplineText = disciplineLabels(locale)[program.discipline]
  const langList = program.teachingLanguages.map((lang) => languageLabel(lang, locale)).join(' / ')
  const durationText = hasConfirmedProgramDuration(program)
    ? formatProgramDuration(program, locale, getMessages(locale).common.months)
    : ''
  const summary = [uniName, displayName, faculty && localize(faculty, locale), degreeText, disciplineText, langList, durationText]
    .filter(Boolean).join(' · ')
  const metaDescription = summary + ({
    en: '. Check entry requirements, tuition and application dates with the university.',
    zh: '。核对校方公布的招生条件、学费与申请时间。',
    ru: '. Уточните условия поступления, стоимость и сроки подачи на сайте вуза.',
    de: '. Voraussetzungen, Gebühren und Fristen bei der Hochschule prüfen.',
    fr: '. Vérifiez les conditions, les frais et les dates auprès de l’université.',
    es: '. Consulta los requisitos, las tasas y los plazos de la universidad.',
  })[locale]

  const indexable = detail.lifecycle !== 'archived'
    && !detail.needsRefresh
    && isIndexableProgram(program, bundle.admissionCycles, today)

  const current = selectAdmissionCycle(bundle.admissionCycles, program.id, today)
  const facts = indexable && admissionSummary(locale, program, current, bundle.admissionCycles, today, uniName, programLabel)
  return pageMetadata(
    locale,
    title,
    facts ? facts.description : metaDescription,
    `programs/${program.slug}`,
    { indexable },
  )
}

async function checkServerTier2Unlocked(): Promise<boolean> {
  if (!studentWorkspaceConfigured()) return false
  try {
    const cookieStore = await cookies()
    const cookieHeader = cookieStore.getAll().map(item => `${item.name}=${item.value}`).join('; ')
    if (!cookieHeader) return false
    const session = await loadStudentSession(new Request('https://localhost/', { headers: { cookie: cookieHeader } }))
    if (!session) return false
    const entitlement = await getEntitlements(session.subject ?? session.account)
    return entitlement.tier === 'tier2_season' && entitlement.status === 'active'
  } catch {
    return false
  }
}

export default async function ProgramDetailPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  // Evaluate publication and admission dates for this request, not a cached build day.
  await connection()
  const { locale: raw, slug } = await params
  const locale = requireLocale(raw)
  if (!locale) notFound()
  if (isWithdrawnProgramRouteSlug(slug)) notFound()

  const replacementFromRoute = getProgramReplacementSlug(slug)
  if (replacementFromRoute) {
    permanentRedirect(`/${locale}/programs/${encodeURIComponent(replacementFromRoute)}`)
  }

  const today = getTodayDate()
  const detail = await loadUnifiedDetail(slug, today)
  if (!detail) {
    const resolved = await loadListing(slug, today)
    if (resolved && resolved.canonical !== slug) permanentRedirect(`/${locale}/programs/${encodeURIComponent(resolved.canonical)}`)
    if (resolved && 'collected' in resolved.item) return <div data-program-revision={resolved.revision}><CollectedProgramDetail item={resolved.item} locale={locale} today={today} /></div>
    notFound()
  }

  if (detail.lifecycle === 'withdrawn') notFound()
  if (detail.lifecycle === 'archived' && detail.program.replacementSlug) {
    permanentRedirect(`/${locale}/programs/${encodeURIComponent(detail.program.replacementSlug)}`)
  }
  if (detail.program.slug !== slug) {
    permanentRedirect(`/${locale}/programs/${encodeURIComponent(detail.program.slug)}`)
  }

  const { program, university, city, lifecycle, alternatives, bundle: data } = detail
  const isArchived = lifecycle === 'archived'
  const isCycleClosed = lifecycle === 'cycle_closed' || lifecycle === 'paused'
  const isNeedsRefresh = !isArchived && (detail.needsRefresh || isNeedsRefreshRecord(program, today))
  const resolved = !isArchived ? await resolveUnifiedProgram(program.slug, today, data) : undefined

  const messages = getMessages(locale)
  const decisionCopy = getDecisionExperienceCopy(locale)
  const lifecycleCopy = getLifecycleCopy(locale)
  const displayName = await officialDisplayName(program, university, locale)
  const fitHref = programMatchHref(locale, {
    school: university?.slug, degree: program.degreeLevel, languages: program.teachingLanguages,
    slug: program.slug, name: program.name.en || program.name.zh || displayName,
    field: classifyProgramField(program),
  })

  const realityCheck = getUniversityRealityCheck(university.slug) ?? (city ? getCityRealityCheck(city.slug) : null)
  const isTier2Unlocked = realityCheck ? await checkServerTier2Unlocked() : false
  const cycle = selectAdmissionCycle(data.admissionCycles, program.id, today)
  const hasScopedCycles = data.admissionCycles.some(item => item.programId === program.id && (item.teachingLanguage || item.applicationRound))
  // Keep the reviewed catalogue intact. Filling a partial record from the static
  // copy would give older requirements the catalogue's newer verification date.
  const fallback = !program.details && !program.supplementaryDetails ? getProgramDetails(program.slug) : undefined
  const details = getProgramCycleDisplayDetails(
    fallback ? { ...program, details: fallback } : program,
    cycle,
    today,
    hasScopedCycles,
  )
  const applicationUrl = cycle?.teachingLanguage || cycle?.applicationRound ? cycle.applyUrl : program.applyUrl
  const badgeStatus = isArchived
    ? 'archived'
    : isNeedsRefresh && program.status === 'verified'
      ? 'stale'
      : program.status

  const lifecycleBanner = isArchived ? (
    <aside className="notice" data-program-lifecycle="archived" role="status" style={{ marginBlockEnd: '1rem' }}>
      <Badge tone="danger">{messages.common.archived}</Badge>{' '}
      <strong>{lifecycleCopy.archivedBannerTitle}</strong>
      <p>{lifecycleCopy.archivedBannerBody}</p>
      <p data-last-verified={program.verifiedAt}>
        {messages.common.lastVerified}: <time dateTime={program.verifiedAt}>{formatDate(program.verifiedAt, locale, '—')}</time>
      </p>
    </aside>
  ) : isCycleClosed ? (
    <aside className="notice" data-program-lifecycle="cycle_closed" role="status" style={{ marginBlockEnd: '1rem' }}>
      <Badge tone="neutral">{lifecycleCopy.cycleClosedPriorCycleLabel}</Badge>{' '}
      <strong>{lifecycleCopy.cycleClosedBannerTitle}</strong>
      <p>{lifecycleCopy.cycleClosedBannerBody}</p>
    </aside>
  ) : isNeedsRefresh ? (
    <aside className="notice" data-program-lifecycle="needs-refresh" role="status" style={{ marginBlockEnd: '1rem' }}>
      <Badge tone="warning" data-needs-refresh="true">{lifecycleCopy.needsRefreshBadge}</Badge>{' '}
      <strong>{lifecycleCopy.needsRefreshNoticeTitle}</strong>
      <p>{formatNeedsRefreshNotice(locale, formatDate(program.verifiedAt, locale, '—'))}</p>
      <p data-last-verified={program.verifiedAt}>
        {messages.common.lastVerified}: <time dateTime={program.verifiedAt}>{formatDate(program.verifiedAt, locale, '—')}</time>
      </p>
    </aside>
  ) : null

  const archivedAlternativesSection = isArchived ? (
    <section data-testid="archived-alternatives" aria-labelledby="archived-alternatives-heading">
      <SectionHeading title={lifecycleCopy.archivedAlternativesHeading} level={2} />
      {alternatives.length > 0 ? (
        <div className="content-grid">
          {alternatives.map((alt) => (
            <LocalizedProgramCard
              key={alt.program.id}
              program={alt.program}
              university={alt.university}
              cycle={alt.cycle}
              locale={locale}
              messages={messages}
              today={today}
            />
          ))}
        </div>
      ) : (
        <p className="notice">{lifecycleCopy.archivedAlternativesEmpty}</p>
      )}
    </section>
  ) : null

  const cycleClosedAlertSection = isCycleClosed ? (
    <DeadlineAlertCapture
      locale={locale}
      targetType="program"
      targetId={program.slug}
      targetLabel={displayName}
      cycleClosedMode
    />
  ) : null

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: messages.nav.home, path: `/${locale}` },
    { name: messages.nav.programs, path: `/${locale}/programs` },
    { name: displayName, path: `/${locale}/programs/${program.slug}` },
  ])
  if (!details || !hasConfirmedProgramDuration(program) || !cycle) {
    const partialSourceIds = new Set([...program.sourceIds, ...(cycle?.sourceIds ?? [])])
    const sources = data.sources.filter((source) => partialSourceIds.has(source.id))
    const lastSourceCheckedAt = sources.map((source) => source.accessedAt).sort().at(-1)
      ?? program.verifiedAt
    const partialApplicationState = cycle
      ? getApplicationState(cycle, today)
      : 'not-announced'
    const partialApplicationStateTones = {
      open: 'jade',
      upcoming: 'gold',
      closed: 'neutral',
      rolling: 'jade',
      'dates-published': 'blue',
      'not-announced': 'warning',
      'previous-cycle': 'neutral',
    } as const
    const partialApplicationStateLabel = program.status === 'stale'
      ? messages.common.stale
      : applicationStateLabels(messages)[partialApplicationState]
    const partialApplicationStateTone = program.status === 'stale' ? 'warning' as const : partialApplicationStateTones[partialApplicationState]
    const partialTuitionPeriodLabels = {
      program: messages.programs.tuitionProgram,
      semester: messages.programs.tuitionSemester,
      'academic-year': messages.programs.tuitionAcademicYear,
      month: messages.programs.tuitionMonth,
      other: messages.programs.tuitionOther,
    }
    const partialDuration = formatProgramDuration(program, locale, messages.common.months)
    const partialReferenceTuition = isCurrentOfficialReferenceTuition(cycle, today)
      || (isCycleClosed && cycle?.tuitionCny != null)
    const partialTuition = cycle?.tuitionCny == null || cycle.tuitionStatus === 'reference' && !partialReferenceTuition
      ? null
      : formatTuition(cycle, locale, partialTuitionPeriodLabels[cycle.tuitionPeriod || 'other'], messages.common.unknown)
    const partialApplicationFee = cycle?.applicationFeeCny == null
      ? null
      : formatCny(cycle.applicationFeeCny, locale, messages.common.unknown)
    const partialCanApply = !isArchived && !isCycleClosed && !isNeedsRefresh
      && isCurrentVerifiedRecord(program, today) && Boolean(cycle && isCurrentVerifiedRecord(cycle, today))
      && (partialApplicationState === 'open' || partialApplicationState === 'rolling')
      && Boolean(applicationUrl)
    return <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbJsonLd) }} />
      <PageHero
        variant="compact"
        eyebrow={`${degreeLabels(locale)[program.degreeLevel]} \u00b7 ${disciplineLabels(locale)[program.discipline]}`}
        title={displayName}
        description={<>
          <span>{localize(university.name, locale)}</span>
          {city ? <span> {'\u00b7'} {localize(city.name, locale)}</span> : null}
        </>}
        actions={<>{partialCanApply && applicationUrl
          ? <a className="atlas-button atlas-button--primary atlas-button--medium" data-growth-event="official_open" href={applicationUrl} target="_blank" rel="noreferrer">{messages.common.applyOfficial} ↗</a>
          : <a className="atlas-button atlas-button--secondary atlas-button--medium" data-growth-event="official_open" href={program.programUrl} target="_blank" rel="noreferrer">
              {messages.common.officialSource} ↗
            </a>}
          <LinkButton href={fitHref} variant="ghost" size="medium">{matchNavCopy(locale).checkFit} →</LinkButton>
          <FavoriteButton programId={program.id} saveLabel={messages.common.save} savedLabel={messages.common.saved} />
          <a rel="nofollow" className="text-link" href={programConsultationHref(locale, program.slug)}>{consultationLabels[locale]}</a></>}
        meta={<VerificationBadge collection="programs" recordId={program.id}
          status={badgeStatus}
          verifiedAt={program.verifiedAt}
          locale={locale}
          verifiedDateLabel={messages.common.lastVerified}
          labels={{
            verified: messages.common.verified,
            stale: messages.common.stale,
            draft: messages.common.draft,
            archived: messages.common.archived,
          }}
        />}
      />
      <div className="atlas-container">
        {lifecycleBanner}
        <ProgramExample locale={locale} languages={program.teachingLanguages} degree={program.degreeLevel} name={program.name.en ?? displayName} slug={program.slug} />
        <DiscoveryNotice locale={locale} />
        <DataFreshnessPanel record={program} cycle={cycle} locale={locale} today={today} />
        <AdmissionTrackCards inactive={isArchived || isCycleClosed || isNeedsRefresh} program={program} cycles={data.admissionCycles} sources={data.sources} locale={locale} today={today} />
      </div>
      <section className={`atlas-container atlas-section ${styles.layout}`} data-program-detail data-program-revision={resolved?.revision}>
        <div className={styles.main}>
          {archivedAlternativesSection}
          {cycleClosedAlertSection}
          <article className={styles.panel}>
            <h2>{messages.programs.overview}</h2>
            <div className="notice">{messages.common.authoritativeNotice}</div>
            {details?.overview ? <p className={styles.lead}>{localize(details.overview, locale)}</p> : null}
            <dl className={styles.facts}>
              <div><dt>{messages.programs.university}</dt><dd><a href={`/${locale}/universities/${university.slug}`}>{localize(university.name, locale)}</a></dd></div>
              {details?.faculty ? <div><dt>{messages.programs.faculty}</dt><dd>{localize(details.faculty, locale)}</dd></div> : null}
              {details?.qualification ? <div><dt>{messages.programs.qualification}</dt><dd>{localize(details.qualification, locale)}</dd></div> : null}
              {details?.studyMode ? <div><dt>{messages.programs.studyMode}</dt><dd>{messages.programs[details.studyMode === 'full-time' ? 'fullTime' : details.studyMode === 'part-time' ? 'partTime' : 'hybrid']}</dd></div> : null}
              {partialDuration !== null ? <div><dt>{messages.common.duration}</dt><dd>{partialDuration}</dd></div> : null}
              {program.teachingLanguages.length ? <div><dt>{messages.common.language}</dt><dd>{program.teachingLanguages.map((item) => languageLabel(item, locale)).join(', ')}</dd></div> : null}
              {program.status === 'stale' || partialApplicationState !== 'not-announced' ? <div><dt>{messages.programs.applicationStatus}</dt><dd>{partialApplicationStateLabel}</dd></div> : null}
              {cycle?.opensOn ? <div><dt>{messages.programs.opens}</dt><dd>{formatDate(cycle.opensOn, locale, '')}</dd></div> : null}
              {cycle?.closesOn ? <div><dt>{messages.common.deadline}</dt><dd>{formatDate(cycle.closesOn, locale, '')}</dd></div> : null}
              {partialTuition !== null ? <div><dt>{partialReferenceTuition ? officialReferenceTuitionCopy(locale).label : messages.common.tuition}</dt><dd>{partialTuition}</dd></div> : null}
              {details?.campus ? <div><dt>{messages.programs.campus}</dt><dd>{localize(details.campus, locale)}</dd></div> : null}
            </dl>
            {details?.languagePolicy ? <><h3>{messages.programs.languagePolicy}</h3><p>{localize(details.languagePolicy, locale)}</p></> : null}
            {partialReferenceTuition ? <p data-fact-status="reference"><strong>{officialReferenceTuitionCopy(locale).notice}</strong></p> : null}
            {cycle?.notes ? <p className={styles.cycleNotes}>{localize(cycle.notes, locale)}</p> : null}
          </article>
          {details && (details.curriculumHighlights.length || details.eligibility.length || details.applicationMaterials.length) ? <article className={`${styles.panel} ${styles.sections}`}>
            {details.curriculumHighlights.length ? <section><h2>{messages.programs.curriculum}</h2><ul>{details.curriculumHighlights.map((item, index) => <li key={index}>{localize(item, locale)}</li>)}</ul></section> : null}
            {details.eligibility.length ? <section><h2>{messages.programs.eligibility}</h2><ul>{details.eligibility.map((item, index) => <li key={index}>{localize(item, locale)}</li>)}</ul></section> : null}
            {details.applicationMaterials.length ? <section><h2>{messages.programs.materials}</h2><ul>{details.applicationMaterials.map((item, index) => <li key={index}>{localize(item, locale)}</li>)}</ul></section> : null}
          </article> : null}
          {realityCheck ? <RealityCheckCard locale={locale} summary={realityCheck} isTier2Unlocked={isTier2Unlocked} activeCycleId={cycle?.id} /> : null}
        </div>
        <aside className={styles.aside}>
          <ApplicationSummaryCard
            eyebrow={degreeLabels(locale)[program.degreeLevel]}
            title={decisionCopy.applicationSnapshot}
            status={program.status === 'stale' || partialApplicationState !== 'not-announced' ? <Badge tone={partialApplicationStateTone} dot>{partialApplicationStateLabel}</Badge> : undefined}
            accent={partialCanApply ? 'jade' : 'none'}
            facts={[
              { label: decisionCopy.currentCycle, value: cycle?.academicYear },
              { label: messages.common.deadline, value: cycle?.closesOn
                ? <time dateTime={cycle.closesOn}>{formatDate(cycle.closesOn, locale, messages.common.unknown)}</time>
                : null },
              { label: partialReferenceTuition ? officialReferenceTuitionCopy(locale).label : messages.common.tuition, value: partialTuition && cycle?.tuitionSchedule ? <span className={styles.variableTuitionSummary}>{partialTuition}</span> : partialTuition },
              { label: decisionCopy.applicationFee, value: partialApplicationFee },
              { label: messages.common.lastVerified, value: formatDate(program.verifiedAt, locale, '—') },
            ]}
            notice={partialReferenceTuition ? officialReferenceTuitionCopy(locale).notice : messages.common.authoritativeNotice}
            actions={partialCanApply && applicationUrl
              ? <a className="atlas-button atlas-button--primary atlas-button--small" data-growth-event="official_open" href={applicationUrl} target="_blank" rel="noreferrer">{messages.common.applyOfficial} ↗</a>
              : <a className="atlas-button atlas-button--secondary atlas-button--small" data-growth-event="official_open" href={program.programUrl} target="_blank" rel="noreferrer">{messages.common.officialSource} ↗</a>}
          />
          <FollowUpdates locale={locale} targets={[{ kind: 'program', id: program.id, label: displayName }]} />
          {!isCycleClosed ? (
            <DeadlineAlertCapture locale={locale} targetType="program" targetId={program.slug} targetLabel={displayName} compact />
          ) : null}
          <Card accent="jade" id="official-evidence">
            <h2 className="atlas-card__title">{messages.programs.sources}</h2>
            <OfficialFieldSources locale={locale} records={[program, cycle]} />
            <ul className="source-list">
              {sources.map((source) => {
                const label = localizeProgramSource(source, university, locale)
                return <li key={source.id}>
                  <a data-growth-event={source.official ? 'official_open' : undefined} href={programSourceHref(source, program)} target="_blank" rel="noreferrer">{label.title}{' \u2197'}</a>
                  <small>{label.publisher} {'\u00b7'} {formatDate(source.accessedAt, locale, '\u2014')}</small>
                </li>
              })}
            </ul>
            <ProgramSourceReferences sources={resolved?.item.sources || []} locale={locale} />
            <SourceTransparency
              locale={locale}
              lastCheckedAt={lastSourceCheckedAt}
              lastCheckedLabel={messages.common.sourcesLastChecked}
              notice={messages.common.automatedCollectionNotice}
              reportErrorLabel={messages.common.reportInformationError}
              officialLink={{ href: program.programUrl, label: messages.common.officialSource }}
            />
          </Card>
        </aside>
      </section>
    </>
  }

  const applicationState = getApplicationState(cycle, today)
  const applicationStateTones = {
    open: 'jade',
    upcoming: 'gold',
    closed: 'neutral',
    rolling: 'jade',
    'dates-published': 'blue',
    'not-announced': 'warning',
    'previous-cycle': 'neutral',
  } as const
  const applicationStateLabel = applicationStateLabels(messages)[applicationState]
  const isAcceptingApplications = !isArchived && !isCycleClosed && !isNeedsRefresh
    && isCurrentVerifiedRecord(program, today) && isCurrentVerifiedRecord(cycle, today)
    && (applicationState === 'open' || applicationState === 'rolling')

  const intakeLabels = {
    spring: messages.programs.springIntake,
    autumn: messages.programs.autumnIntake,
    other: messages.programs.otherIntake,
  }
  const studyModeLabels = {
    'full-time': messages.programs.fullTime,
    'part-time': messages.programs.partTime,
    hybrid: messages.programs.hybrid,
  }
  const tuitionPeriodLabels = {
    program: messages.programs.tuitionProgram,
    semester: messages.programs.tuitionSemester,
    'academic-year': messages.programs.tuitionAcademicYear,
    month: messages.programs.tuitionMonth,
    other: messages.programs.tuitionOther,
  }
  const referenceTuition = isCurrentOfficialReferenceTuition(cycle, today)
    || (isCycleClosed && cycle.tuitionCny !== null)
  const tuition = cycle.tuitionCny === null || cycle.tuitionStatus === 'reference' && !referenceTuition
    ? null
    : formatTuition(cycle, locale, tuitionPeriodLabels[cycle.tuitionPeriod || 'other'], messages.common.unknown)
  const duration = formatProgramDuration(program, locale, messages.common.months)
  const evidenceBasis = cycle.evidenceBasis === 'recurring-official-rule'
    ? messages.programs.recurringRule
    : messages.programs.cycleSpecific
  // Alternative proof (e.g. prior English-medium education) is often stored
  // under "other". Keep the published wording, using the same formatter as tracks.
  const requirements = (cycle.teachingLanguage || cycle.applicationRound
    ? cycle.languageRequirements ?? []
    : program.teachingLanguages.length === 1 ? program.languageRequirements : [])
    .map(item => languageConditionText(item.test, item.minimum ? localizeProgramText(item.minimum, locale) : null))
    .filter(Boolean)
  const sourceIds = new Set([...program.sourceIds, ...cycle.sourceIds])
  const sources = data.sources.filter((source) => sourceIds.has(source.id))
  const lastSourceCheckedAt = sources.map((source) => source.accessedAt).sort().at(-1)
    ?? program.verifiedAt
  const related = data.programs
    .filter((item) => item.universityId === university.id && item.id !== program.id)
    .slice(0, 3)
  const scholarships = data.scholarships.filter((item) => scholarshipAppliesToProgram(item, program))

  const canonicalProgramUrl = new URL(`/${locale}/programs/${program.slug}`, siteUrl).toString()
  const currentFacts = !isArchived && !isCycleClosed && !isNeedsRefresh
    && isCurrentVerifiedRecord(cycle, today) && isIndexableProgram(program, data.admissionCycles, today)
  const datedIntake = currentFacts && (applicationState === 'open' || applicationState === 'upcoming'
    || applicationState === 'dates-published' || applicationState === 'rolling')
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'EducationalOccupationalProgram',
    name: displayName,
    description: details.overview ? localize(details.overview, locale) : undefined,
    provider: {
      '@type': 'CollegeOrUniversity',
      name: localize(university.name, locale),
      url: university.officialUrl,
    },
    url: program.programUrl,
    applicationStartDate: datedIntake ? cycle.opensOn || undefined : undefined,
    applicationDeadline: datedIntake ? cycle.closesOn || undefined : undefined,
    educationalCredentialAwarded: details.qualification ? localize(details.qualification, locale) : undefined,
    timeToComplete: programIsoDuration(program),
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': canonicalProgramUrl,
      inLanguage: locale,
      citation: currentFacts ? sources.filter(source => source.official && source.accessedAt <= today)
        .map(source => ({ '@type': 'CreativeWork', name: source.title, url: source.url })) : undefined,
      breadcrumb: breadcrumbJsonLd,
    },
  }

  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />
    <PageHero
      variant="compact"
      eyebrow={`${degreeLabels(locale)[program.degreeLevel]} · ${disciplineLabels(locale)[program.discipline]}`}
      title={displayName}
      description={<>
        <span>{localize(university.name, locale)}</span>
        {details.campus ? <span> · {localize(details.campus, locale)}</span> : city ? <span> · {localize(city.name, locale)}</span> : null}
      </>}
      actions={<>
        {isAcceptingApplications && applicationUrl
          ? <a className="atlas-button atlas-button--primary atlas-button--medium" data-growth-event="official_open" href={applicationUrl} target="_blank" rel="noreferrer">{messages.common.applyOfficial} ↗</a>
          : <a className="atlas-button atlas-button--secondary atlas-button--medium" data-growth-event="official_open" href={program.programUrl} target="_blank" rel="noreferrer">
          {messages.common.officialSource}{' \u2197'}
          </a>}
        <LinkButton href={fitHref} variant="ghost" size="medium">{matchNavCopy(locale).checkFit} →</LinkButton>
        <FavoriteButton programId={program.id} saveLabel={messages.common.save} savedLabel={messages.common.saved} />
        <a rel="nofollow" className="text-link" href={programConsultationHref(locale, program.slug)}>{consultationLabels[locale]}</a>
      </>}
      meta={<VerificationBadge collection="programs" recordId={program.id}
        status={badgeStatus}
        verifiedAt={program.verifiedAt}
        locale={locale}
        verifiedDateLabel={messages.common.lastVerified}
        labels={{
          verified: messages.common.verified,
          stale: messages.common.stale,
          draft: messages.common.draft,
          archived: messages.common.archived,
        }}
      />}
    />

    <div className="atlas-container">
      {lifecycleBanner}
      <ProgramExample locale={locale} languages={program.teachingLanguages} degree={program.degreeLevel} name={program.name.en ?? displayName} slug={program.slug} />
      <DiscoveryNotice locale={locale} />
      <DataFreshnessPanel record={program} cycle={cycle} locale={locale} today={today} />
        <AdmissionTrackCards inactive={isArchived || isCycleClosed || isNeedsRefresh} program={program} cycles={data.admissionCycles} sources={data.sources} locale={locale} today={today} />
    </div>
    <section className={`atlas-container atlas-section ${styles.layout}`} data-program-detail data-program-revision={resolved?.revision}>
      <div className={styles.main}>
        {archivedAlternativesSection}
        {cycleClosedAlertSection}
        <article className={styles.panel}>
          <h2>{messages.programs.overview}</h2>
          {details.overview ? <p className={styles.lead}>{localize(details.overview, locale)}</p> : null}
          <dl className={styles.facts}>
            <div><dt>{messages.programs.university}</dt><dd><a href={`/${locale}/universities/${university.slug}`}>{localize(university.name, locale)}</a></dd></div>
            {details.faculty ? <div><dt>{messages.programs.faculty}</dt><dd>{localize(details.faculty, locale)}</dd></div> : null}
            {details.qualification ? <div><dt>{messages.programs.qualification}</dt><dd>{localize(details.qualification, locale)}</dd></div> : null}
            {details.studyMode ? <div><dt>{messages.programs.studyMode}</dt><dd>{studyModeLabels[details.studyMode]}</dd></div> : null}
            <div><dt>{messages.common.duration}</dt><dd>{duration}</dd></div>
            {program.teachingLanguages.length ? <div><dt>{messages.common.language}</dt><dd>{program.teachingLanguages.map((item) => languageLabel(item, locale)).join(', ')}</dd></div> : null}
            {details.campus ? <div><dt>{messages.programs.campus}</dt><dd>{localize(details.campus, locale)}</dd></div> : null}
            {requirements.length ? <div><dt>{messages.common.requirements}</dt><dd>{requirements.join(' · ')}</dd></div> : null}
          </dl>
          {details.languagePolicy ? <><h3>{messages.programs.languagePolicy}</h3>
          <p>{localize(details.languagePolicy, locale)}</p></> : null}
        </article>

        {details.curriculumHighlights.length || details.eligibility.length || details.applicationMaterials.length ? <article className={`${styles.panel} ${styles.sections}`}>
          {details.curriculumHighlights.length ? <section>
            <h2>{messages.programs.curriculum}</h2>
            <ul>{details.curriculumHighlights.map((item, index) => <li key={index}>{localize(item, locale)}</li>)}</ul>
          </section> : null}
          {details.eligibility.length ? <section>
            <h2>{messages.programs.eligibility}</h2>
            <ul>{details.eligibility.map((item, index) => <li key={index}>{localize(item, locale)}</li>)}</ul>
          </section> : null}
          {details.applicationMaterials.length ? <section>
            <h2>{messages.programs.materials}</h2>
            <ul>{details.applicationMaterials.map((item, index) => <li key={index}>{localize(item, locale)}</li>)}</ul>
          </section> : null}
        </article> : null}

        <article className={styles.panel}>
          <div className={styles.sectionHeader}>
            <h2>{messages.programs.cycle}</h2>
            {applicationState !== 'not-announced' ? <Badge tone={applicationStateTones[applicationState]} dot>{applicationStateLabel}</Badge> : null}
          </div>
          <dl className={styles.facts}>
            <div><dt>{messages.programs.year}</dt><dd>{cycle.academicYear}</dd></div>
            <div><dt>{messages.programs.intake}</dt><dd>{intakeLabels[cycle.intake]}</dd></div>
            {applicationState !== 'not-announced' ? <div><dt>{messages.programs.applicationStatus}</dt><dd>{applicationStateLabel}</dd></div> : null}
            {cycle.dateStatus !== 'not-announced' ? <div><dt>{messages.programs.datePublished}</dt><dd>{messages.programs[cycle.dateStatus === 'published' ? 'datePublished' : cycle.dateStatus === 'rolling' ? 'rolling' : 'previousCycle']}</dd></div> : null}
            {cycle.evidenceBasis ? <div><dt>{messages.programs.evidenceBasis}</dt><dd>{evidenceBasis}</dd></div> : null}
            {cycle.opensOn ? <div><dt>{messages.programs.opens}</dt><dd>{formatDate(cycle.opensOn, locale, '')}</dd></div> : null}
            {cycle.closesOn ? <div><dt>{messages.common.deadline}</dt><dd>{formatDate(cycle.closesOn, locale, '')}</dd></div> : null}
            {tuition !== null ? <div><dt>{referenceTuition ? officialReferenceTuitionCopy(locale).label : messages.common.tuition}</dt><dd>{tuition}</dd></div> : null}
            {cycle.applicationFeeCny !== null ? <div><dt>{messages.programs.fee}</dt><dd>{formatCny(cycle.applicationFeeCny, locale, '')}</dd></div> : null}
          </dl>
          {referenceTuition ? <p data-fact-status="reference"><strong>{officialReferenceTuitionCopy(locale).notice}</strong></p> : null}
          {cycle.notes ? <p className={styles.cycleNotes}>{localize(cycle.notes, locale)}</p> : null}
        </article>

        {related.length ? <div>
          <SectionHeading title={messages.programs.related} level={2} />
          <div className="content-grid">
            {related.map((item) => <LocalizedProgramCard
              key={item.id}
              program={item}
              university={university}
              cycle={selectAdmissionCycle(data.admissionCycles, item.id, today)}
              locale={locale}
              messages={messages}
              today={today}
            />)}
          </div>
        </div> : null}

        {scholarships.length ? <div>
          <SectionHeading
            title={messages.universities.funding}
            description={messages.scholarships.catalogueNotice}
            level={2}
          />
          <div className="content-grid">
            {scholarships.map((scholarship) => <ScholarshipCard
              key={scholarship.id}
              scholarship={scholarship}
              locale={locale}
              messages={messages}
              today={today}
            />)}
          </div>
        </div> : null}
        {realityCheck ? <RealityCheckCard locale={locale} summary={realityCheck} isTier2Unlocked={isTier2Unlocked} activeCycleId={cycle.id} /> : null}
      </div>

      <aside className={styles.aside}>
        <ApplicationSummaryCard
          eyebrow={degreeLabels(locale)[program.degreeLevel]}
          title={decisionCopy.applicationSnapshot}
          status={applicationState !== 'not-announced' ? <Badge tone={applicationStateTones[applicationState]} dot>{applicationStateLabel}</Badge> : undefined}
          accent={isAcceptingApplications ? 'jade' : 'none'}
          facts={[
            { label: decisionCopy.currentCycle, value: cycle.academicYear },
            { label: messages.common.deadline, value: cycle.closesOn
              ? <time dateTime={cycle.closesOn}>{formatDate(cycle.closesOn, locale, messages.common.unknown)}</time>
              : null },
            { label: referenceTuition ? officialReferenceTuitionCopy(locale).label : messages.common.tuition, value: tuition && cycle.tuitionSchedule ? <span className={styles.variableTuitionSummary}>{tuition}</span> : tuition },
            { label: decisionCopy.applicationFee, value: cycle.applicationFeeCny === null ? null : formatCny(cycle.applicationFeeCny, locale, '') },
            { label: messages.common.lastVerified, value: formatDate(program.verifiedAt, locale, '—') },
          ]}
          notice={referenceTuition ? officialReferenceTuitionCopy(locale).notice : messages.common.authoritativeNotice}
          actions={isAcceptingApplications && applicationUrl
            ? <a className="atlas-button atlas-button--primary atlas-button--small" data-growth-event="official_open" href={applicationUrl} target="_blank" rel="noreferrer">{messages.common.applyOfficial} ↗</a>
            : <a className="atlas-button atlas-button--secondary atlas-button--small" data-growth-event="official_open" href={program.programUrl} target="_blank" rel="noreferrer">{messages.common.officialSource} ↗</a>}
        />
        <FollowUpdates locale={locale} targets={[{ kind: 'program', id: program.id, label: displayName }]} />
        {!isCycleClosed ? (
          <DeadlineAlertCapture locale={locale} targetType="program" targetId={program.slug} targetLabel={displayName} compact />
        ) : null}
        <Card accent="jade" id="official-evidence">
          <h2 className="atlas-card__title">{messages.programs.sources}</h2>
          <OfficialFieldSources locale={locale} records={[program, cycle]} />
          <dl className="record-facts">
            <div><dt>{messages.common.lastVerified}</dt><dd>{formatDate(program.verifiedAt, locale, '—')}</dd></div>
            <div><dt>{messages.common.status}</dt><dd><VerificationBadge collection="programs" recordId={program.id} status={program.status} locale={locale} showDate={false} labels={{ verified: messages.common.verified, stale: messages.common.stale, draft: messages.common.draft, archived: messages.common.archived }} /></dd></div>
          </dl>
          <ul className="source-list">
            {sources.map((source) => {
              const label = localizeProgramSource(source, university, locale)
              return <li key={source.id}>
                <a data-growth-event={source.official ? 'official_open' : undefined} href={programSourceHref(source, program)} target="_blank" rel="noreferrer">{label.title} ↗</a>
                <small>{label.publisher} · {formatDate(source.accessedAt, locale, '—')}</small>
              </li>
            })}
          </ul>
          <ProgramSourceReferences sources={resolved?.item.sources || []} locale={locale} />
          <SourceTransparency
            locale={locale}
            lastCheckedAt={lastSourceCheckedAt}
            lastCheckedLabel={messages.common.sourcesLastChecked}
            notice={messages.common.automatedCollectionNotice}
            reportErrorLabel={messages.common.reportInformationError}
            officialLink={{ href: program.programUrl, label: messages.common.officialSource }}
          />
        </Card>
      </aside>
    </section>
  </>
}
