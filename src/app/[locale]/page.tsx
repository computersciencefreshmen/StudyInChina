import { LocalizedProgramCard } from '@/components/features/LocalizedProgramCard'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { connection } from 'next/server'
import { CityConstellation } from '@/components/features/CityConstellation'
import { CollectedProgramCard } from '@/components/features/CollectedProgram'
import { CraftHomeVisual } from '@/components/features/CraftHomeVisual'
import { DeadlineAlertCapture } from '@/components/features/DeadlineAlertCapture'
import { UniversityCard } from '@/components/features/RecordCards'
import styles from '@/components/features/CraftHomeVisual.module.css'
import { COLLECTIONS_QUICK_STARTS, VALUE_AND_PARTNER_STRIP } from '@/i18n/home-funnel-extra'
import { formatStudentCityTitle, getHomeExperienceCopy } from '@/i18n/home-experience'
import { getMessages } from '@/i18n/messages'
import { cvMatchEntry } from '@/i18n/cv-match-entry'
import { localize } from '@/lib/data/format'
import { classifyProgramField, programFieldTaxonomy } from '@/lib/data/fields'
import { getUnifiedCatalogData } from '@/lib/data/load'
import { getTodayDate } from '@/lib/data/freshness'
import { guides } from '@/lib/guides'
import { getDataReleaseDate } from '@/lib/data/release'
import { getProgramFeedIndex } from '@/lib/program-feed'
import { parseProgramCatalogFilters } from '@/lib/program-catalog'
import { buildHomeJsonLd, serializeJsonLd } from '@/lib/seo/json-ld'
import { combineProgramRecords, queryUnifiedProgramData, unifiedCatalogRevision } from '@/lib/unified-programs'
import { pageMetadata, requireLocale } from '@/lib/site'

export const dynamic = 'force-dynamic'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const locale = requireLocale((await params).locale) || 'en'
  const messages = getMessages(locale)
  return pageMetadata(locale, messages.brand, messages.home.intro)
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = requireLocale((await params).locale)
  if (!locale) notFound()
  // Homepage figures must refresh with the same cloud snapshot as Programs,
  // rather than retaining the reviewed-only count from a deployment build.
  await connection()
  const [data, feed] = await Promise.all([getUnifiedCatalogData(), getProgramFeedIndex()])
  const today = getTodayDate(), messages = getMessages(locale), experience = getHomeExperienceCopy(locale)
  const revision = unifiedCatalogRevision(data, feed.revision, today)
  const projection = combineProgramRecords(data, feed.programs, today, revision)
  const programs = queryUnifiedProgramData(data, feed.programs, parseProgramCatalogFilters({}), today, revision, projection)
  const allPrograms = projection.items
  const previews = programs.items.slice(0, 6)
  const featured = data.universities.filter(item => item.featured).slice(0, 6)
  const fields = programFieldTaxonomy(locale)
  const fieldCounts = Object.fromEntries(fields.map(({ key }) => [key, 0]))
  const fieldsByUniversity = new Map<string, Set<string>>()
  for (const item of allPrograms) {
    const field = classifyProgramField('collected' in item
      ? { name: { en: item.collected.name }, degreeLevel: item.degree || 'other', discipline: 'other' }
      : item.program)
    fieldCounts[field] = (fieldCounts[field] || 0) + 1
    if (item.university) {
      const schoolFields = fieldsByUniversity.get(item.university.id) || new Set<string>()
      schoolFields.add(field); fieldsByUniversity.set(item.university.id, schoolFields)
    }
  }
  const officialSourceCount = data.sources.filter(source => source.official).length
  const latestSourceCheck = data.sources.reduce<string | null>((latest, source) => !latest || source.accessedAt > latest ? source.accessedAt : latest, null)
  const sourceCheckLabel = latestSourceCheck ? new Intl.DateTimeFormat(locale, { dateStyle: 'medium', timeZone: 'UTC' }).format(new Date(`${latestSourceCheck}T00:00:00Z`)) : null
  const pathwayHrefs = ['match', 'programs', 'collections/csc-2027-deadlines', 'pricing'] as const
  const quickStarts = COLLECTIONS_QUICK_STARTS[locale]
  const valueStrip = VALUE_AND_PARTNER_STRIP[locale]
  const homeJsonLd = buildHomeJsonLd(locale, {
    universities: data.universities.length,
    programs: programs.total,
    scholarships: data.scholarships.length,
    cities: data.cities.length,
    releaseDate: getDataReleaseDate(data),
  })

  return <div className={styles.home} data-program-revision={programs.revision} data-public-program-count={programs.total}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(homeJsonLd) }} />
    <section className={styles.hero} aria-labelledby="home-title">
      <p className={styles.eyebrow}>{messages.home.eyebrow}</p>
      <h1 id="home-title">{messages.home.title}</h1>
      <p className={styles.intro}>{messages.home.intro}</p>
      <div className={styles.actions}>
        <Link href={`/${locale}/match`}>{cvMatchEntry(locale).title}<span aria-hidden="true">↗</span></Link>
        <Link href={`/${locale}/universities`}>{messages.home.findUniversity}</Link>
        <Link href={`/${locale}/programs`}>{messages.home.explorePrograms}</Link>
      </div>
      <CraftHomeVisual locale={locale} labels={{ ...messages.nav, search: messages.common.search, searchPlaceholder: messages.programs.searchPlaceholder }} counts={{ universities: data.universities.length, programs: programs.total, cities: data.cities.length, guides: guides.length }} />
    </section>

    <section className={styles.ledger} aria-label={experience.catalogEyebrow}>
      <dl className={styles.metrics}><div><dt>{messages.nav.universities}</dt><dd>{data.universities.length.toLocaleString(locale)}</dd></div><div><dt>{messages.nav.programs}</dt><dd data-home-program-count={programs.total}>{programs.total.toLocaleString(locale)}</dd></div><div><dt>{messages.nav.scholarships}</dt><dd>{data.scholarships.length.toLocaleString(locale)}</dd></div><div><dt>{experience.officialSources}</dt><dd>{officialSourceCount.toLocaleString(locale)}</dd></div></dl>
      <div className={styles.sourceLine}>{sourceCheckLabel ? <span>{experience.latestSourceCheck}: <time dateTime={latestSourceCheck!}>{sourceCheckLabel}</time></span> : null}<Link href={`/${locale}/data-policy`}>{experience.policyLink} ↗</Link></div>
      <p className={styles.principle}>{experience.noGuessing}</p>
    </section>

    <section className={styles.section} aria-labelledby="applicant-pathway-title">
      <header className={styles.sectionHeading}><span className={styles.eyebrow}>{experience.pathwayEyebrow}</span><h2 id="applicant-pathway-title">{experience.pathwayTitle}</h2><p>{experience.pathwayIntro}</p></header>
      <ol className={styles.pathway}>{experience.steps.map((step, index) => <li key={step.title}><Link href={`/${locale}/${pathwayHrefs[index]}`}><div className={styles.stepTop}><span>0{index + 1}</span><span aria-hidden="true">↗</span></div><h3>{step.title}</h3><p>{step.description}</p></Link></li>)}</ol>
    </section>

    <section className={styles.section} aria-labelledby="quick-starts-2027-title">
      <header className={styles.sectionHeading}><span className={styles.eyebrow}>{quickStarts.eyebrow}</span><h2 id="quick-starts-2027-title">{quickStarts.title}</h2><p>{quickStarts.intro}</p><Link href={`/${locale}/collections`}>{messages.common.explore} ↗</Link></header>
      <div className={styles.guideGrid}>{quickStarts.cards.map((card, index) => <Link className={styles.guideCard} href={`/${locale}/${card.href}`} key={card.href}><span className={styles.guideNumber}>0{index + 1}</span><h3>{card.title}</h3><p>{card.description}</p><span>{card.cta}<span aria-hidden="true">↗</span></span></Link>)}</div>
    </section>

    <section className={styles.section} aria-label={valueStrip.title}>
      <DeadlineAlertCapture locale={locale} targetType="general" targetId="home-2027" />
      <div className="notice" style={{ marginTop: '1rem', display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <strong>{valueStrip.title}</strong> — <span>{valueStrip.body}</span>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
          <Link className="text-link" href={`/${locale}/pricing`}>{valueStrip.pricingCta} →</Link>
          <Link className="text-link" href={`/${locale}/partners`}>{valueStrip.partnersCta} →</Link>
        </div>
      </div>
    </section>

    <section className={styles.section} aria-labelledby="featured-schools-title">
      <header className={styles.sectionHeading}><span className={styles.eyebrow}>{messages.nav.universities}</span><h2 id="featured-schools-title">{messages.home.featured}</h2><p>{messages.home.featuredIntro}</p><Link href={`/${locale}/universities`}>{messages.common.explore} ↗</Link></header>
      <div className="content-grid">{featured.map(university => <UniversityCard key={university.id} university={university} city={data.cities.find(city => city.id === university.cityId)} fields={[...fieldsByUniversity.get(university.id) || []]} locale={locale} messages={messages} />)}</div>
    </section>

    {previews.length ? <section className={styles.section} aria-labelledby="home-programs-title" data-testid="home-program-previews">
      <header className={styles.sectionHeading}><span className={styles.eyebrow}>{messages.nav.programs}</span><h2 id="home-programs-title">{messages.programs.title}</h2><p>{messages.programs.intro}</p><Link href={`/${locale}/programs`}>{messages.home.explorePrograms} ↗</Link></header>
      <div className="content-grid">{previews.map(item => 'collected' in item
        ? <CollectedProgramCard key={item.collected.id} item={item} locale={locale} messages={messages} />
        : <LocalizedProgramCard key={item.program.id} program={item.program} university={item.university} cycle={item.cycle} latestTuitionReference={item.latestTuitionReference} locale={locale} messages={messages} today={today} />)}</div>
    </section> : null}

    <section className={styles.section} aria-labelledby="study-fields-title">
      <header className={styles.sectionHeading}><span className={styles.eyebrow}>{messages.nav.programs}</span><h2 id="study-fields-title">{messages.home.disciplines}</h2></header>
      {programs.total ? <div className={styles.fieldGrid}>{fields.map(({ key, label, description }) => <Link className={styles.field} href={`/${locale}/programs?discipline=${key}`} key={key}><b>{label}</b><small>{description}</small><span data-field-program-count={fieldCounts[key]}>{fieldCounts[key].toLocaleString(locale)} {messages.nav.programs}<span aria-hidden="true">↗</span></span></Link>)}</div> : <div className="notice" data-testid="program-publication-note">{messages.home.programVerificationNote}</div>}
    </section>

    <section className={styles.section} aria-labelledby="student-cities-title">
      <header className={styles.sectionHeading}><span className={styles.eyebrow}>{messages.nav.cities}</span><h2 id="student-cities-title">{formatStudentCityTitle(data.cities.length, locale)}</h2><p>{messages.cities.intro}</p><Link href={`/${locale}/cities`}>{messages.common.explore} ↗</Link></header>
      <div className={styles.cityFrame}><CityConstellation cities={data.cities} locale={locale} /></div>
    </section>

    <section className={styles.section} aria-labelledby="application-guides-title">
      <header className={styles.sectionHeading}><span className={styles.eyebrow}>{messages.nav.guides}</span><h2 id="application-guides-title">{messages.home.guideTitle}</h2><p>{messages.guide.intro}</p><Link href={`/${locale}/guides`}>{messages.common.explore} ↗</Link></header>
      <div className={styles.guideGrid}>{guides.slice(0, 3).map((guide, index) => <Link className={styles.guideCard} href={`/${locale}/guides/${guide.slug}`} key={guide.slug}><span className={styles.guideNumber}>0{index + 1}</span><h3>{localize(guide.title, locale)}</h3><p>{localize(guide.summary, locale)}</p><span>{messages.common.viewDetails}<span aria-hidden="true">↗</span></span></Link>)}</div>
    </section>
  </div>
}
