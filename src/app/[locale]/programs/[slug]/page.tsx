import { LocalizedProgramCard } from '@/components/features/LocalizedProgramCard'
import { collectedDisplayName, officialDisplayName } from '@/lib/program-display-name'
import { consultationLabels, programConsultationHref } from '@/i18n/program-consultation'
import { notFound, permanentRedirect } from 'next/navigation'
import { cookies } from 'next/headers'
import { CollectedProgramDetail, ProgramSourceReferences } from '@/components/features/CollectedProgram'
import { resolveUnifiedProgram } from '@/lib/unified-programs'
import { connection } from 'next/server'
import { AdmissionTrackCards } from '@/components/features/AdmissionTrackCards'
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
import { matchNavCopy } from '@/i18n/cv-match-entry'
import { getDecisionExperienceCopy } from '@/i18n/decision-experience'
import { getEntitlements } from '@/lib/billing/entitlements'
import { classifyProgramField } from '@/lib/data/fields'
import { officialReferenceTuitionCopy } from '@/i18n/tuition-reference'
import { getMessages } from '@/i18n/messages'
import { getApplicationState, isCurrentOfficialReferenceTuition, selectAdmissionCycle } from '@/lib/data/admission'
import { selectProgramPrebuildSlugs } from '@/lib/data/detail-prebuild'
import { formatProgramDuration, hasConfirmedProgramDuration, programIsoDuration } from '@/lib/data/duration'
import { formatCny, formatDate, formatTuition, localize, localizeProgramText } from '@/lib/data/format'
import { getTodayDate, isCurrentVerifiedRecord } from '@/lib/data/freshness'
import { degreeLabels, disciplineLabels, languageLabel } from '@/lib/data/labels'
import { getCatalogData, getData } from '@/lib/data/load'
import { getProgramCycleDisplayDetails } from '@/lib/data/program-details'
import { localizeProgramSource, programSourceHref } from '@/lib/data/program-source-labels'
import { getCityRealityCheck, getUniversityRealityCheck } from '@/lib/data/reality-checks'
import { scholarshipAppliesToProgram } from '@/lib/data/scholarship-scope'
import { isIndexableProgram } from '@/lib/seo/indexability'
import { buildBreadcrumbJsonLd, serializeJsonLd } from '@/lib/seo/json-ld'
import { pageMetadata, requireLocale, siteUrl } from '@/lib/site'
import { loadStudentSession, studentWorkspaceConfigured } from '@/lib/student-account'
import styles from './ProgramDetail.module.css'

export const dynamicParams = true
// Directory identities remain routable even when the current prebuild set is empty.
export const dynamic = 'force-dynamic'

export function generateStaticParams() {
  const data = getData()
  const slugs = selectProgramPrebuildSlugs(data, getTodayDate())
  return indexedLocales.flatMap((locale) => slugs.map((slug) => ({ locale, slug })))
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  // Evaluate publication and admission dates for this request, not a cached build day.
  await connection()
  const { locale: raw, slug } = await params
  const locale = requireLocale(raw) || 'en'
  const data = await getCatalogData()
  const resolved = await resolveUnifiedProgram(slug, getTodayDate(), data)
  if (resolved && 'collected' in resolved.item) {
    const record = resolved.item.collected
    const displayName = await collectedDisplayName(record, locale)
    const schoolName = resolved.item.university ? localize(resolved.item.university.name, locale) : record.schoolName
    return pageMetadata(locale, `${displayName} · ${schoolName}`, displayName, `programs/${encodeURIComponent(resolved.canonical)}`)
  }
  const program = data.programs.find((item) => item.slug === slug)
  if (!program) return {}
  const university = data.universities.find((item) => item.id === program.universityId)
  const displayName = await officialDisplayName(program, university, locale)
  const title = university
    ? `${displayName} — ${localize(university.name, locale)}`
    : displayName

  const uniName = university ? localize(university.name, locale) : ''
  const degreeText = degreeLabels(locale)[program.degreeLevel]
  const disciplineText = disciplineLabels(locale)[program.discipline]
  const langList = program.teachingLanguages.map((lang) => languageLabel(lang, locale)).join(' / ')
  const durationText = hasConfirmedProgramDuration(program)
    ? formatProgramDuration(program, locale, getMessages(locale).common.months)
    : ''
  const metaDescription = locale === 'zh'
    ? `${uniName ? `${uniName} ` : ''}${displayName}（${degreeText} · ${disciplineText}${langList ? ` · ${langList}` : ''}${durationText ? ` · ${durationText}` : ''}）— 查看官方招生要求、学费与申请时间。`
    : `${uniName ? `${uniName} — ` : ''}${displayName}: ${degreeText} in ${disciplineText}${langList ? `, ${langList}` : ''}${durationText ? `, ${durationText}` : ''}. Verified official requirements, tuition & dates.`

  return pageMetadata(
    locale,
    title,
    metaDescription,
    `programs/${slug}`,
    { indexable: isIndexableProgram(program, data.admissionCycles, getTodayDate()) },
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

  const data = await getCatalogData()
  const resolved = await resolveUnifiedProgram(slug, getTodayDate(), data)
  if (resolved && resolved.canonical !== slug) permanentRedirect(`/${locale}/programs/${encodeURIComponent(resolved.canonical)}`)
  if (resolved && 'collected' in resolved.item) return <div data-program-revision={resolved.revision}><CollectedProgramDetail item={resolved.item} locale={locale} /></div>

  const program = data.programs.find((item) => item.slug === slug)
  if (!program) notFound()

  const messages = getMessages(locale)
  const decisionCopy = getDecisionExperienceCopy(locale)
  const university = data.universities.find((item) => item.id === program.universityId)
  if (!university) notFound()
  const displayName = await officialDisplayName(program, university, locale)

  const city = data.cities.find((item) => item.id === university.cityId)
  const realityCheck = getUniversityRealityCheck(university.slug) ?? (city ? getCityRealityCheck(city.slug) : null)
  const isTier2Unlocked = realityCheck ? await checkServerTier2Unlocked() : false
  const today = getTodayDate()
  const cycle = selectAdmissionCycle(data.admissionCycles, program.id, today)
  const hasScopedCycles = data.admissionCycles.some(item => item.programId === program.id && (item.teachingLanguage || item.applicationRound))
  const details = getProgramCycleDisplayDetails(program, cycle, today, hasScopedCycles)
  const applicationUrl = cycle?.teachingLanguage || cycle?.applicationRound ? cycle.applyUrl : program.applyUrl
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
    const partialApplicationStateLabels = {
      open: messages.common.openNow,
      upcoming: messages.programs.upcoming,
      closed: messages.programs.applicationsClosed,
      rolling: messages.programs.rolling,
      'dates-published': messages.programs.datePublished,
      'not-announced': messages.programs.notAnnounced,
      'previous-cycle': messages.programs.previousCycle,
    }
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
      : partialApplicationStateLabels[partialApplicationState]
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
    const partialTuition = cycle?.tuitionCny == null || cycle.tuitionStatus === 'reference' && !partialReferenceTuition
      ? null
      : formatTuition(cycle, locale, partialTuitionPeriodLabels[cycle.tuitionPeriod || 'other'], messages.common.unknown)
    const partialApplicationFee = cycle?.applicationFeeCny == null
      ? null
      : formatCny(cycle.applicationFeeCny, locale, messages.common.unknown)
    const partialCanApply = isCurrentVerifiedRecord(program, today) && Boolean(cycle && isCurrentVerifiedRecord(cycle, today)) && (partialApplicationState === 'open' || partialApplicationState === 'rolling')
      && Boolean(applicationUrl)
    const matchQuery = new URLSearchParams({
      degree: program.degreeLevel,
      field: classifyProgramField(program),
      ...(program.teachingLanguages.length === 1 && (program.teachingLanguages[0] === 'English' || program.teachingLanguages[0] === 'Chinese')
        ? { language: program.teachingLanguages[0] }
        : {}),
    })
    const programMatchHref = `/${locale}/match?${matchQuery.toString()}`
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
          ? <a className="atlas-button atlas-button--primary atlas-button--medium" href={applicationUrl} target="_blank" rel="noreferrer">{messages.common.applyOfficial} ↗</a>
          : <a className="atlas-button atlas-button--secondary atlas-button--medium" href={program.programUrl} target="_blank" rel="noreferrer">
              {messages.common.officialSource} ↗
            </a>}
          <LinkButton href={programMatchHref} variant="ghost" size="medium">{matchNavCopy(locale).checkFit} →</LinkButton>
          <FavoriteButton programId={program.id} saveLabel={messages.common.save} savedLabel={messages.common.saved} />
          <a className="text-link" href={programConsultationHref(locale, program.slug)}>{consultationLabels[locale]}</a></>}
        meta={<VerificationBadge collection="programs" recordId={program.id}
          status={program.status}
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
        <DiscoveryNotice locale={locale} />
        <DataFreshnessPanel record={program} cycle={cycle} locale={locale} today={today} />
        <AdmissionTrackCards program={program} cycles={data.admissionCycles} sources={data.sources} locale={locale} today={today} />
      </div>
      <section className={`atlas-container atlas-section ${styles.layout}`} data-program-detail data-program-revision={resolved?.revision}>
        <div className={styles.main}>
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
              ? <a className="atlas-button atlas-button--primary atlas-button--small" href={applicationUrl} target="_blank" rel="noreferrer">{messages.common.applyOfficial} ↗</a>
              : <a className="atlas-button atlas-button--secondary atlas-button--small" href={program.programUrl} target="_blank" rel="noreferrer">{messages.common.officialSource} ↗</a>}
          />
          <FollowUpdates locale={locale} targets={[{ kind: 'program', id: program.id, label: displayName }]} />
        <DeadlineAlertCapture locale={locale} targetType="program" targetId={program.slug} targetLabel={displayName} compact />
          <DeadlineAlertCapture locale={locale} targetType="program" targetId={program.slug} targetLabel={displayName} compact />
          <Card accent="jade" id="official-evidence">
            <h2 className="atlas-card__title">{messages.programs.sources}</h2>
            <OfficialFieldSources locale={locale} records={[program, cycle]} />
            <ul className="source-list">
              {sources.map((source) => {
                const label = localizeProgramSource(source, university, locale)
                return <li key={source.id}>
                  <a href={programSourceHref(source, program)} target="_blank" rel="noreferrer">{label.title}{' \u2197'}</a>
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
  const applicationStateLabels = {
    open: messages.common.openNow,
    upcoming: messages.programs.upcoming,
    closed: messages.programs.applicationsClosed,
    rolling: messages.programs.rolling,
    'dates-published': messages.programs.datePublished,
    'not-announced': messages.programs.notAnnounced,
    'previous-cycle': messages.programs.previousCycle,
  }
  const applicationStateTones = {
    open: 'jade',
    upcoming: 'gold',
    closed: 'neutral',
    rolling: 'jade',
    'dates-published': 'blue',
    'not-announced': 'warning',
    'previous-cycle': 'neutral',
  } as const
  const applicationStateLabel = applicationStateLabels[applicationState]
  const isAcceptingApplications = isCurrentVerifiedRecord(program, today) && isCurrentVerifiedRecord(cycle, today) && (applicationState === 'open' || applicationState === 'rolling')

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
  const tuition = cycle.tuitionCny === null || cycle.tuitionStatus === 'reference' && !referenceTuition
    ? null
    : formatTuition(cycle, locale, tuitionPeriodLabels[cycle.tuitionPeriod || 'other'], messages.common.unknown)
  const duration = formatProgramDuration(program, locale, messages.common.months)
  const evidenceBasis = cycle.evidenceBasis === 'recurring-official-rule'
    ? messages.programs.recurringRule
    : messages.programs.cycleSpecific
  const requirements = (cycle.teachingLanguage || cycle.applicationRound ? cycle.languageRequirements ?? [] : program.teachingLanguages.length <= 1 ? program.languageRequirements : []).filter((item) => item.test !== 'other').map((item) => (
    `${item.test}${item.minimum ? `: ${localizeProgramText(item.minimum, locale)}` : ''}`
  ))
  const sourceIds = new Set([...program.sourceIds, ...cycle.sourceIds])
  const sources = data.sources.filter((source) => sourceIds.has(source.id))
  const lastSourceCheckedAt = sources.map((source) => source.accessedAt).sort().at(-1)
    ?? program.verifiedAt
  const related = data.programs
    .filter((item) => item.universityId === university.id && item.id !== program.id)
    .slice(0, 3)
  const scholarships = data.scholarships.filter((item) => scholarshipAppliesToProgram(item, program))

  const canonicalProgramUrl = new URL(`/${locale}/programs/${program.slug}`, siteUrl).toString()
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
    applicationStartDate: cycle.opensOn || undefined,
    applicationDeadline: cycle.closesOn || undefined,
    educationalCredentialAwarded: details.qualification ? localize(details.qualification, locale) : undefined,
    timeToComplete: programIsoDuration(program),
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': canonicalProgramUrl,
      breadcrumb: breadcrumbJsonLd,
    },
  }

  const verifiedMatchQuery = new URLSearchParams({
    degree: program.degreeLevel,
    field: classifyProgramField(program),
    ...(program.teachingLanguages.length === 1 && (program.teachingLanguages[0] === 'English' || program.teachingLanguages[0] === 'Chinese')
      ? { language: program.teachingLanguages[0] }
      : {}),
  })
  const verifiedMatchHref = `/${locale}/match?${verifiedMatchQuery.toString()}`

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
          ? <a className="atlas-button atlas-button--primary atlas-button--medium" href={applicationUrl} target="_blank" rel="noreferrer">{messages.common.applyOfficial} ↗</a>
          : <a className="atlas-button atlas-button--secondary atlas-button--medium" href={program.programUrl} target="_blank" rel="noreferrer">
          {messages.common.officialSource}{' \u2197'}
          </a>}
        <LinkButton href={verifiedMatchHref} variant="ghost" size="medium">{matchNavCopy(locale).checkFit} →</LinkButton>
        <FavoriteButton programId={program.id} saveLabel={messages.common.save} savedLabel={messages.common.saved} />
        <a className="text-link" href={programConsultationHref(locale, program.slug)}>{consultationLabels[locale]}</a>
      </>}
      meta={<VerificationBadge collection="programs" recordId={program.id}
        status={program.status}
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
      <DiscoveryNotice locale={locale} />
      <DataFreshnessPanel record={program} cycle={cycle} locale={locale} today={today} />
        <AdmissionTrackCards program={program} cycles={data.admissionCycles} sources={data.sources} locale={locale} today={today} />
    </div>
    <section className={`atlas-container atlas-section ${styles.layout}`} data-program-detail data-program-revision={resolved?.revision}>
      <div className={styles.main}>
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
            ? <a className="atlas-button atlas-button--primary atlas-button--small" href={applicationUrl} target="_blank" rel="noreferrer">{messages.common.applyOfficial} ↗</a>
            : <a className="atlas-button atlas-button--secondary atlas-button--small" href={program.programUrl} target="_blank" rel="noreferrer">{messages.common.officialSource} ↗</a>}
        />
        <FollowUpdates locale={locale} targets={[{ kind: 'program', id: program.id, label: displayName }]} />
        <DeadlineAlertCapture locale={locale} targetType="program" targetId={program.slug} targetLabel={displayName} compact />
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
                <a href={programSourceHref(source, program)} target="_blank" rel="noreferrer">{label.title} ↗</a>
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
