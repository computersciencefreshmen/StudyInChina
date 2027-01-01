import { notFound } from 'next/navigation'
import { cookies } from 'next/headers'

import { Badge, Card, LinkButton, PageHero, SectionHeading } from '@/components/ui'
import { UniversityCard } from '@/components/features/RecordCards'
import { RealityCheckCard } from '@/components/features/RealityCheckCard'
import { publicRealityCheck } from '@/components/features/public-reality-check'
import { indexedLocales, type PublicLocale } from '@/i18n/config'
import { getMessages } from '@/i18n/messages'
import { getEntitlements } from '@/lib/billing/entitlements'
import { selectCityPrebuildSlugs } from '@/lib/data/detail-prebuild'
import { formatDate, localize } from '@/lib/data/format'
import { regionLabels } from '@/lib/data/labels'
import { getCatalogData, getData } from '@/lib/data/load'
import { getCityRealityCheck } from '@/lib/data/reality-checks'
import { getCitySummary } from '@/lib/data/city-enrichment'
import type { Program, University } from '@/lib/data/types'
import { isIndexableCity } from '@/lib/seo/indexability'
import { buildBreadcrumbJsonLd, buildCityJsonLd, serializeJsonLd } from '@/lib/seo/json-ld'
import { pageMetadata, requireLocale } from '@/lib/site'
import { loadStudentSession, studentWorkspaceConfigured } from '@/lib/student-account'

export const dynamicParams = true
export const dynamic = 'force-dynamic'

const CITY_DETAIL_UNIVERSITY_LIMIT = 36

function indexUniversityDisciplines(programs: Program[]): Map<string, Set<string>> {
  const disciplinesByUniversityId = new Map<string, Set<string>>()

  for (const program of programs) {
    const disciplines = disciplinesByUniversityId.get(program.universityId) ?? new Set<string>()
    disciplines.add(program.discipline)
    disciplinesByUniversityId.set(program.universityId, disciplines)
  }

  return disciplinesByUniversityId
}

function sortCityUniversities(universities: University[], locale: PublicLocale): University[] {
  return [...universities].sort((left, right) => {
    const featuredOrder = Number(right.featured) - Number(left.featured)
    if (featuredOrder !== 0) return featuredOrder

    const nameOrder = localize(left.name, locale).localeCompare(
      localize(right.name, locale),
      locale,
    )
    return nameOrder || left.slug.localeCompare(right.slug)
  })
}

export function generateStaticParams() {
  const slugs = selectCityPrebuildSlugs(getData())
  return indexedLocales.flatMap((locale) => slugs.map((slug) => ({ locale, slug })))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>
}) {
  const { locale: raw, slug } = await params
  const locale = requireLocale(raw) || 'en'
  const data = await getCatalogData()
  const city = data.cities.find((item) => item.slug === slug)
  if (!city) return {}
  return pageMetadata(
    locale,
    localize(city.name, locale),
    localize(getCitySummary(city.slug, city.overview), locale),
    `cities/${slug}`,
    { indexable: isIndexableCity(city, data.universities) },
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

export default async function CityDetail({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>
}) {
  const { locale: raw, slug } = await params
  const locale = requireLocale(raw)
  if (!locale) notFound()

  const data = await getCatalogData()
  const city = data.cities.find((item) => item.slug === slug)
  if (!city) notFound()

  const messages = getMessages(locale)
  const universities = sortCityUniversities(
    data.universities.filter((item) => item.cityId === city.id),
    locale,
  )
  const disciplinesByUniversityId = indexUniversityDisciplines(data.programs)
  const visibleUniversities = universities.slice(0, CITY_DETAIL_UNIVERSITY_LIMIT)
  const hasMoreUniversities = universities.length > visibleUniversities.length
  const universityDirectoryHref = `/${locale}/universities?city=${encodeURIComponent(city.slug)}`
  const realityCheck = getCityRealityCheck(city.slug)
  const isTier2Unlocked = realityCheck ? await checkServerTier2Unlocked() : false

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: messages.nav.home, path: `/${locale}` },
    { name: messages.nav.cities, path: `/${locale}/cities` },
    { name: localize(city.name, locale), path: `/${locale}/cities/${city.slug}` },
  ])
  const cityJsonLd = {
    ...buildCityJsonLd(locale, city, `/${locale}/cities/${city.slug}`),
    mainEntityOfPage: {
      '@type': 'WebPage',
      breadcrumb: breadcrumbJsonLd,
    },
  }

  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(cityJsonLd) }} />
    <PageHero
      variant="compact"
      eyebrow={`${city.region ? regionLabels(locale)[city.region] : messages.common.unknown} · ${localize(city.province, locale)}`}
      title={localize(city.name, locale)}
      description={localize(getCitySummary(city.slug, city.overview), locale)}
      meta={<>
        <span>{universities.length} {messages.nav.universities}</span>
        <span>{messages.common.lastVerified}: {formatDate(city.verifiedAt, locale, '—')}</span>
      </>}
    />
    <section className="atlas-container atlas-section detail-layout">
      <div className="detail-main">
        <div className="content-grid content-grid--two">
          <Card accent="jade">
            <Badge tone="jade">{messages.cities.climate}</Badge>
            <h2 className="atlas-card__title">{messages.cities.climate}</h2>
            <p>{localize(city.climate, locale)}</p>
          </Card>
          <Card>
            <Badge tone="gold">{messages.cities.food}</Badge>
            <h2 className="atlas-card__title">{messages.cities.food}</h2>
            <ul>{city.foodHighlights.map((item, index) => <li key={index}>{localize(item, locale)}</li>)}</ul>
          </Card>
        </div>
        <div className="prose-panel">
          <h2>{messages.cities.sights}</h2>
          <ul>{city.sights.map((item, index) => <li key={index}>{localize(item, locale)}</li>)}</ul>
        </div>
        {realityCheck ? <RealityCheckCard locale={locale} summary={isTier2Unlocked ? realityCheck : publicRealityCheck(realityCheck)} isTier2Unlocked={isTier2Unlocked} /> : null}
        <div>
          <SectionHeading
            title={messages.cities.universities}
            level={2}
            action={hasMoreUniversities
              ? <LinkButton href={universityDirectoryHref} variant="quiet">
                  {messages.common.explore} {messages.nav.universities} ({universities.length}) →
                </LinkButton>
              : undefined}
          />
          <div className="content-grid content-grid--two">
            {visibleUniversities.map((university) => <UniversityCard
              key={university.id}
              university={university}
              city={city}
              fields={[...(disciplinesByUniversityId.get(university.id) ?? [])]}
              locale={locale}
              messages={messages}
            />)}
          </div>
        </div>
      </div>
      <aside className="detail-aside">
        <Card>
          <h2 className="atlas-card__title">{messages.cities.contentTitle}</h2>
          <p className="atlas-card__description">{messages.cities.contentNotice}</p>
          <div className="notice">{messages.common.authoritativeNotice}</div>
        </Card>
      </aside>
    </section>
  </>
}
