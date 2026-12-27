import { LocalizedProgramCard } from '@/components/features/LocalizedProgramCard'
import { notFound, redirect } from 'next/navigation'
import { cookies } from 'next/headers'
import { connection } from 'next/server'
import { Badge, Card, LinkButton, PageHero, SectionHeading, VerificationBadge } from '@/components/ui'
import { UniversityRankingLinks } from '@/components/features/RankingFilterFields'
import { DataFreshnessPanel } from '@/components/features/DataFreshnessPanel'
import { DeadlineAlertCapture } from '@/components/features/DeadlineAlertCapture'
import { SourceTransparency } from '@/components/features/SourceTransparency'
import { FollowUpdates } from '@/components/features/FollowUpdates'
import { UniversityProgramsPending } from '@/components/features/UniversityProgramsPending'
import { CollectedProgramCard } from '@/components/features/CollectedProgram'
import { RealityCheckCard } from '@/components/features/RealityCheckCard'
import { localizeScholarshipName } from '@/lib/scholarship-display-name'
import { queryUnifiedPrograms } from '@/lib/unified-programs'
import { parseProgramCatalogFilters } from '@/lib/program-catalog'
import { indexedLocales, isBetaLocale } from '@/i18n/config'
import { admissionsCopy } from '@/i18n/university-admissions'
import { matchingSchool, schoolBrowseHref, universityAdmissionsOverview, universityMatchHref } from '@/lib/university-admissions'
import { withOptionalDetail } from '@/lib/seo/admission-summary'
import { universityNotice } from '@/lib/data/university-notices'
import { currentCases } from '@/lib/cases/discovery'
import Link from 'next/link'
import styles from './admissions.module.css'
import { matchNavCopy } from '@/i18n/cv-match-entry'
import { getMessages } from '@/i18n/messages'
import { getEntitlements } from '@/lib/billing/entitlements'
import { getApplicationState, selectAdmissionCycle } from '@/lib/data/admission'
import { selectUniversityPrebuildSlugs } from '@/lib/data/detail-prebuild'
import { formatDate, localize } from '@/lib/data/format'
import { getTodayDate } from '@/lib/data/freshness'
import { disciplineLabels, regionLabels } from '@/lib/data/labels'
import * as dataLoad from '@/lib/data/load'
import { resolveProgramLifecycle } from '@/lib/data/publication'
import type { DataBundle } from '@/lib/data/types'
import { getCityRealityCheck, getUniversityRealityCheck } from '@/lib/data/reality-checks'
import { getUniversitySummary } from '@/lib/data/university-enrichment'
import { getUniversityTuitionAudit } from '@/lib/data/university-tuition-audit'
import { universityTierBadges } from '@/lib/data/university-tier-badges'
import { providerLabel } from '@/lib/data/scholarship'
import { EXPANDED_SCHOLARSHIPS } from '@/lib/data/scholarship-expanded-catalog'
import { isEligibleScholarship, scholarshipAppliesToUniversity } from '@/lib/data/scholarship-scope'
import { canonicalUniversitySlug } from '@/lib/data/slug-aliases'
import { buildBreadcrumbJsonLd, serializeJsonLd } from '@/lib/seo/json-ld'
import { pageMetadata, requireLocale, siteUrl } from '@/lib/site'
import { loadStudentSession, studentWorkspaceConfigured } from '@/lib/student-account'

export const dynamicParams = true
export const dynamic = 'force-dynamic'

async function loadUniversityBundle(today: string): Promise<DataBundle> {
  let getUnified: typeof dataLoad.getUnifiedCatalogData | undefined
  try {
    getUnified = dataLoad.getUnifiedCatalogData
  } catch {
    getUnified = undefined
  }
  if (typeof getUnified === 'function') return getUnified(today)
  return dataLoad.getCatalogData()
}

export function generateStaticParams() {
  const slugs = selectUniversityPrebuildSlugs(dataLoad.getData())
  return indexedLocales.flatMap((locale) => slugs.map((slug) => ({ locale, slug })))
}
export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  // Evaluate publication and admission dates for this request, not a cached build day.
  await connection()
  const { locale: raw, slug } = await params
  const locale = requireLocale(raw) || 'en'
  const today = getTodayDate()
  const data = await loadUniversityBundle(today)
  const university = data.universities.find((item) => item.slug === canonicalUniversitySlug(slug))
  if (!university) return {}
  const name = localize(university.name, locale)
  const city = data.cities.find(item => item.id === university.cityId)
  const copy = admissionsCopy[locale]
  const programs = data.programs.filter(item => item.universityId === university.id)
  const { firstExample: summary } = universityAdmissionsOverview(locale, name, programs, data.admissionCycles, today)
  const notice = universityNotice(university.slug, locale, today)
  // A single intake is an example, never the institution-wide deadline.
  const example = locale === 'zh' ? '招生示例' : locale === 'ru' ? 'Пример программы' : 'Example program'
  const description = summary ? withOptionalDetail([name, example, summary.line].join(' · '), summary.timing)
    : notice ? [name, notice.answer].join(' · ')
    : copy.description(name, city ? localize(city.name, locale) : '')
  return pageMetadata(locale, copy.title(name),
    description, `universities/${university.slug}`)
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

export default async function UniversityDetailPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  // Evaluate publication and admission dates for this request, not a cached build day.
  await connection()
  const { locale: raw, slug } = await params
  const locale = requireLocale(raw)
  if (!locale) notFound()
  const today = getTodayDate()
  const data = await loadUniversityBundle(today)
  const university = data.universities.find((item) => item.slug === canonicalUniversitySlug(slug))
  if (!university) {
    const external = matchingSchool(canonicalUniversitySlug(slug), [])
    if (external) redirect(schoolBrowseHref(locale, external))
    notFound()
  }
  const messages = getMessages(locale)
  const city = data.cities.find((item) => item.id === university.cityId)
  const programs = data.programs.filter((item) => {
    if (item.universityId !== university.id) return false
    const lifecycle = resolveProgramLifecycle(item, data.admissionCycles, today)
    return lifecycle !== 'archived' && lifecycle !== 'withdrawn'
  })
  const fields = [...new Set(programs.map((item) => item.discipline))]
  const citiesById = new Map(data.cities.map((item) => [item.id, item]))
  const universitiesById = new Map(data.universities.map((item) => [item.id, item]))
  const baseScholarships = data.scholarships.filter((item) => item.universityIds.includes(university.id))
  const seenScholarshipIds = new Set(baseScholarships.map((item) => item.id))
  const seenScholarshipSlugs = new Set(baseScholarships.map((item) => item.slug))
  const linkedExpandedScholarships = EXPANDED_SCHOLARSHIPS.filter((item) => (
    !seenScholarshipIds.has(item.id)
    && !seenScholarshipSlugs.has(item.slug)
    && isEligibleScholarship(item, today)
    && scholarshipAppliesToUniversity(item, university, citiesById, universitiesById)
  ))
  const scholarships = [...baseScholarships, ...linkedExpandedScholarships]
  const nationalPathways = data.scholarships.filter(
    (item) => item.universityIds.length === 0 && item.providerType === 'csc',
  ).slice(0, 4)
  const unifiedPrograms = await queryUnifiedPrograms(parseProgramCatalogFilters({ institution: university.slug }), today, data)
  const stateScores = { open: 7, rolling: 6, upcoming: 5, 'dates-published': 4, 'not-announced': 3, closed: 2, 'previous-cycle': 1 } as const
  const programEntries = programs
    .map((program) => {
      const cycle = selectAdmissionCycle(data.admissionCycles, program.id, today)
      return { program, cycle, score: stateScores[getApplicationState(cycle, today)] + (program.details ? 4 : 0) }
    })
    .sort((left, right) => right.score - left.score || left.program.slug.localeCompare(right.program.slug))
  const visibleProgramEntries = programEntries.slice(0, 8)
  const visibleScholarships = scholarships.slice(0, 6)
  const visibleProgramIds = new Set(visibleProgramEntries.map(({ program }) => program.id))
  const sources = data.sources.filter((source) => (
    university.sourceIds.includes(source.id)
    || programs.some((program) => visibleProgramIds.has(program.id) && program.sourceIds.includes(source.id))
  ))
  const copy = messages.universities
  const tuitionAudit = getUniversityTuitionAudit(university.slug)
  const hasTuitionFacts = Boolean(
    tuitionAudit && (
      tuitionAudit.bachelorTuitionCnyYr
      || tuitionAudit.masterTuitionCnyYr
      || tuitionAudit.phdTuitionCnyYr
      || tuitionAudit.applicationFeeCny
      || tuitionAudit.dormRangeCny
    ),
  )
  const admissions = admissionsCopy[locale]
  const { rounds, firstDeadline, firstExample } = universityAdmissionsOverview(
    locale, localize(university.name, locale), programs, data.admissionCycles, today,
  )
  const notice = universityNotice(university.slug, locale, today)
  const example = !isBetaLocale(locale) ? currentCases(today).find(item =>
    item.reviewed <= today && item.links.some(link => link.path === '/universities/' + university.slug
      || programs.some(program => link.path === '/programs/' + program.slug)),
  ) : undefined
  const schoolHref = universityMatchHref(locale, university.slug)
  const realityCheck = getUniversityRealityCheck(university.slug) ?? (city ? getCityRealityCheck(city.slug) : null)
  const isTier2Unlocked = realityCheck ? await checkServerTier2Unlocked() : false
  const uniName = localize(university.name, locale)
  const canonicalUrl = new URL(`/${locale}/universities/${university.slug}`, siteUrl).toString()
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: messages.nav.home, path: `/${locale}` },
    { name: messages.nav.universities, path: `/${locale}/universities` },
    { name: uniName, path: `/${locale}/universities/${university.slug}` },
  ])
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollegeOrUniversity',
    name: uniName,
    description: getUniversitySummary(university.slug, university.summary) ? localize(getUniversitySummary(university.slug, university.summary), locale) : undefined,
    url: canonicalUrl,
    sameAs: [university.officialUrl, university.admissionsUrl].filter((value): value is string => Boolean(value)),
    address: city ? { '@type': 'PostalAddress', addressLocality: localize(city.name, locale), addressCountry: 'CN' } : undefined,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': canonicalUrl,
      ...(notice && { citation: { '@type': 'CreativeWork', name: notice.title, url: notice.url } }),
      breadcrumb: breadcrumbJsonLd,
    },
  }

  return <>
    <script type="application/ld+json" data-program-revision={unifiedPrograms.revision} data-public-program-count={unifiedPrograms.total} dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />
    <PageHero variant="compact" eyebrow={city ? `${localize(city.name, locale)} · ${university.region ? regionLabels(locale)[university.region] : messages.common.unknown}` : university.region ? regionLabels(locale)[university.region] : messages.common.unknown} title={localize(university.name, locale)} description={localize(getUniversitySummary(university.slug, university.summary), locale)} actions={<><a className="atlas-button atlas-button--primary atlas-button--medium" data-growth-event="official_open" href={university.admissionsUrl || university.officialUrl} target="_blank" rel="noreferrer">{university.admissionsUrl ? copy.admission : messages.common.officialSource} ↗</a><LinkButton href={schoolHref} variant="secondary" size="medium">{matchNavCopy(locale).checkFit} →</LinkButton><a className="atlas-button atlas-button--ghost atlas-button--medium" href={university.officialUrl} target="_blank" rel="noreferrer">{copy.official} ↗</a></>} meta={<VerificationBadge collection="universities" recordId={university.id} status={university.status} verifiedAt={university.verifiedAt} locale={locale} verifiedDateLabel={messages.common.lastVerified} labels={{ verified: messages.common.verified, stale: messages.common.stale, draft: messages.common.draft, archived: messages.common.archived }} />} />
    <div className="atlas-container">
      <DataFreshnessPanel record={university} locale={locale} today={today} />
      <UniversityRankingLinks university={university} locale={locale} style={{ marginBlockStart: '1rem' }} />
    </div>
    <section className="atlas-container atlas-section">
      <div className="stat-strip">
        <div className="stat"><strong>{unifiedPrograms.total}</strong><span>{copy.programs}</span></div>
        <div className="stat"><strong>{scholarships.length > 0 ? scholarships.length : (locale === 'zh' ? 'CSC / 省校' : 'CSC & National')}</strong><span>{copy.funding}</span></div>
        <div className="stat"><strong>{fields.length}</strong><span>{messages.programs.discipline}</span></div>
        <div className="stat"><strong>{city ? localize(city.name, locale) : '—'}</strong><span>{messages.common.city}</span></div>
      </div>
    </section>
    <section className="atlas-container section-block--tight detail-layout">
      <div className="detail-main">
        <section className={styles.admissions} aria-labelledby="admissions-now">
          <h2 id="admissions-now">{admissions.question}</h2>
          <p>{rounds.length ? admissions.open(rounds.length) : firstExample?.timing || admissions.unknown}</p>
          {notice && <div data-admission-notice>
            <p>{notice.answer}</p>
            <a className="text-link" href={notice.url} rel="noreferrer" target="_blank" data-growth-event="official_open">
              {notice.title} ↗
            </a>{' · '}
            <small>{messages.common.sourcesLastChecked} <time dateTime={notice.checked}>
              {formatDate(notice.checked, locale, '—')}
            </time></small>
          </div>}
          {firstExample && firstDeadline ? <p>
            <Link href={`/${locale}/programs/${firstDeadline.program.slug}`} prefetch={false}>
              {firstExample.line}
            </Link>
          </p> : firstDeadline?.cycle.closesOn && <p>
            {admissions.nextDeadline} · <strong><time dateTime={firstDeadline.cycle.closesOn}>
              {formatDate(firstDeadline.cycle.closesOn, locale, '—')}
            </time></strong>{' · '}
            <Link href={`/${locale}/programs/${firstDeadline.program.slug}`} prefetch={false}>
              {localize(firstDeadline.program.name, locale)}
            </Link>
          </p>}
          <div className={styles.links}>
            {unifiedPrograms.total > 0 && <Link href={`/${locale}/programs?institution=${encodeURIComponent(university.slug)}`} prefetch={false}>
              {admissions.routes} ({unifiedPrograms.total}) →
            </Link>}
            <a href={university.admissionsUrl || university.officialUrl} rel="noreferrer" target="_blank" data-growth-event="official_open">
              {admissions.source} ↗
            </a>
          </div>
          {example && !isBetaLocale(locale) && <Link className={styles.example} prefetch={false} href={`/${locale}/cases/${example.slug}`}>
            {admissions.caseExample} · {example.title[locale]} →
          </Link>}
        </section>
        {(fields.length > 0 || universityTierBadges(university.slug, locale).length > 0) && <div className="prose-panel"><h2>{copy.facts}</h2>{universityTierBadges(university.slug, locale).length ? <div className="tag-list" data-testid="university-tier-tags">{universityTierBadges(university.slug, locale).map((label) => <Badge key={label} tone="gold">{label}</Badge>)}</div> : null}<div className="tag-list">{fields.map((field) => <Badge key={field} tone="neutral">{disciplineLabels(locale)[field]}</Badge>)}</div></div>}
        {hasTuitionFacts && tuitionAudit ? <Card data-testid="university-tuition-audit">
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', marginBottom: '0.75rem' }}>
            <h2 className="atlas-card__title" style={{ margin: 0 }}>
              {locale === 'zh' ? '学费与住宿费用参考（官网核验）' : locale === 'ru' ? 'Ориентир по стоимости обучения и проживания' : locale === 'de' ? 'Studien- und Wohnheimgebühren (Referenz)' : locale === 'fr' ? 'Frais de scolarité et logement (référence)' : locale === 'es' ? 'Tasas académicas y residencia (referencia)' : 'Tuition & Campus Fees Reference'}
            </h2>
            <Badge tone={tuitionAudit.verificationStatus === 'verified_edu_cn' ? 'jade' : 'neutral'}>
              {tuitionAudit.verificationStatus === 'verified_edu_cn'
                ? (locale === 'zh' ? '官方已核验' : 'Official Verified')
                : (locale === 'zh' ? '部分已核验' : 'Partial Verified')}
            </Badge>
          </div>
          <dl style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: '0.75rem', margin: 0 }}>
            {tuitionAudit.bachelorTuitionCnyYr ? <div><dt style={{ fontSize: '0.78rem', opacity: 0.72 }}>{locale === 'zh' ? '本科（CNY/年）' : 'Bachelor (CNY/yr)'}</dt><dd style={{ margin: '0.2rem 0 0', fontWeight: 600 }}>{tuitionAudit.bachelorTuitionCnyYr}</dd></div> : null}
            {tuitionAudit.masterTuitionCnyYr ? <div><dt style={{ fontSize: '0.78rem', opacity: 0.72 }}>{locale === 'zh' ? '硕士（CNY/年）' : 'Master (CNY/yr)'}</dt><dd style={{ margin: '0.2rem 0 0', fontWeight: 600 }}>{tuitionAudit.masterTuitionCnyYr}</dd></div> : null}
            {tuitionAudit.phdTuitionCnyYr ? <div><dt style={{ fontSize: '0.78rem', opacity: 0.72 }}>{locale === 'zh' ? '博士（CNY/年）' : 'PhD (CNY/yr)'}</dt><dd style={{ margin: '0.2rem 0 0', fontWeight: 600 }}>{tuitionAudit.phdTuitionCnyYr}</dd></div> : null}
            {tuitionAudit.applicationFeeCny ? <div><dt style={{ fontSize: '0.78rem', opacity: 0.72 }}>{locale === 'zh' ? '申请费（CNY）' : 'Application Fee (CNY)'}</dt><dd style={{ margin: '0.2rem 0 0', fontWeight: 600 }}>{tuitionAudit.applicationFeeCny}</dd></div> : null}
            {tuitionAudit.dormRangeCny ? <div><dt style={{ fontSize: '0.78rem', opacity: 0.72 }}>{locale === 'zh' ? '校内宿舍参考' : 'Dormitory Reference'}</dt><dd style={{ margin: '0.2rem 0 0', fontWeight: 600 }}>{tuitionAudit.dormRangeCny}</dd></div> : null}
          </dl>
          <p style={{ margin: '0.75rem 0 0', fontSize: '0.82rem', opacity: 0.75 }}>
            {locale === 'zh' ? `核验日期：${tuitionAudit.checkedAt} · 具体标准请以学校当年简章为准：` : `Checked ${tuitionAudit.checkedAt} · Confirm current-cycle figures on the official portal: `}
            <a href={tuitionAudit.officialEduCnUrl} target="_blank" rel="noreferrer">{new URL(tuitionAudit.officialEduCnUrl).hostname} ↗</a>
          </p>
        </Card> : null}
        <div>
          <SectionHeading title={copy.programs} level={2} />
          {unifiedPrograms.items.length ? <div className="content-grid content-grid--two">
            {unifiedPrograms.items.slice(0, 8).map(item => 'collected' in item
              ? <CollectedProgramCard key={item.collected.id} item={item} locale={locale} messages={messages} />
              : <LocalizedProgramCard key={item.program.id} program={item.program} university={item.university} cycle={item.cycle} latestTuitionReference={item.latestTuitionReference} scholarshipLinkage={item.scholarshipLinkage} locale={locale} messages={messages} today={today} />)}
          </div> : <UniversityProgramsPending locale={locale} universityName={localize(university.name, locale)} officialUrl={university.admissionsUrl || university.officialUrl} />}
          {unifiedPrograms.total > 8 ? <div className="atlas-card__footer"><LinkButton href={`/${locale}/programs?institution=${encodeURIComponent(university.slug)}`} variant="secondary">{messages.common.explore} ({unifiedPrograms.total}) →</LinkButton></div> : null}
        </div>
        {visibleScholarships.length ? <div id="scholarship-pathways"><SectionHeading title={copy.funding} level={2} /><div className="content-grid content-grid--two">{visibleScholarships.map((scholarship) => <Card key={scholarship.id}><Badge tone="gold">{providerLabel(scholarship.providerType, locale)}</Badge><h3 className="atlas-card__title">{localizeScholarshipName(scholarship, locale)}</h3><p className="atlas-card__description">{localize(scholarship.summary, locale)}</p><div className="atlas-card__footer"><LinkButton href={`/${locale}/scholarships/${scholarship.slug}`} variant="quiet">{messages.common.viewDetails} →</LinkButton></div></Card>)}</div>{scholarships.length > visibleScholarships.length ? <div className="atlas-card__footer"><LinkButton href={`/${locale}/scholarships?institution=${encodeURIComponent(university.slug)}`} variant="secondary">{messages.common.explore} ({scholarships.length}) →</LinkButton></div> : null}</div> : <div id="scholarship-pathways"><SectionHeading title={copy.funding} description={locale === 'zh' ? '该校未在本地目录单独绑定校级奖学金条目，但国际学生通常可通过以下国家级/公开奖学金渠道及院校官方招生网核实资助名额。' : 'No school-specific award record is separately cataloged here yet; check national CSC / language-teacher tracks and the university official admissions portal below.'} level={2} />{nationalPathways.length ? <div className="content-grid content-grid--two">{nationalPathways.map((scholarship) => <Card key={scholarship.id}><Badge tone="gold">{providerLabel(scholarship.providerType, locale)}</Badge><h3 className="atlas-card__title">{localizeScholarshipName(scholarship, locale)}</h3><p className="atlas-card__description">{localize(scholarship.summary, locale)}</p><div className="atlas-card__footer"><LinkButton href={`/${locale}/scholarships/${scholarship.slug}`} variant="quiet">{messages.common.viewDetails} →</LinkButton></div></Card>)}</div> : null}<div className="atlas-card__footer" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}><LinkButton href={`/${locale}/collections/csc-2027-deadlines`} variant="secondary">{locale === 'zh' ? '查看 CSC 2027 奖学金与截止全指南 →' : 'CSC 2027 Deadlines & Eligibility Guide →'}</LinkButton><a className="atlas-button atlas-button--ghost atlas-button--medium" href={university.admissionsUrl || university.officialUrl} target="_blank" rel="noreferrer">{university.admissionsUrl ? copy.admission : messages.common.officialSource} ↗</a></div></div>}
        {realityCheck ? <RealityCheckCard locale={locale} summary={realityCheck} isTier2Unlocked={isTier2Unlocked} /> : null}
      </div>
      <aside className="detail-aside">
        <FollowUpdates locale={locale} targets={[{ kind: 'university', id: university.id, label: localize(university.name, locale) }]} />
        <DeadlineAlertCapture locale={locale} targetType="university" targetId={university.slug} targetLabel={localize(university.name, locale)} compact />
        <Card accent="jade" id="official-evidence">
          <h2 className="atlas-card__title">{copy.sources}</h2>
          <ul className="source-list">{sources.map((source) => <li key={source.id}>
            <a href={source.url} target="_blank" rel="noreferrer">{source.title} ↗</a>
            <small>{source.publisher} · <time dateTime={source.accessedAt}>{formatDate(source.accessedAt, locale, '—')}</time></small>
          </li>)}</ul>
          <SourceTransparency
            locale={locale}
            lastCheckedAt={sources.map((source) => source.accessedAt).sort().at(-1) ?? university.verifiedAt}
            lastCheckedLabel={messages.common.sourcesLastChecked}
            notice={messages.common.automatedCollectionNotice}
            reportErrorLabel={messages.common.reportInformationError}
            officialLink={{ href: university.officialUrl, label: messages.common.officialSource }}
          />
        </Card>
        <div className="notice">{messages.common.authoritativeNotice}</div>
      </aside>
    </section>
  </>
}
