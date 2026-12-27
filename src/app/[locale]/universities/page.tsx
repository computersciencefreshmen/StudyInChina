import { CatalogResetNotice } from '@/components/features/CatalogResetNotice'
import { DirectorySchema } from '@/components/features/DirectorySchema'
import { notFound } from 'next/navigation'
import { UniversityExplorerV2 } from '@/components/features/UniversityExplorerV2'
import { LinkButton, PageHero } from '@/components/ui'
import { cvMatchEntry } from '@/i18n/cv-match-entry'
import { getMessages } from '@/i18n/messages'
import { getCatalogRepository } from '@/lib/catalog'
import { getCatalogData } from '@/lib/data/load'
import { getTodayDate } from '@/lib/data/freshness'
import {
  parseUniversityCatalogFilters,
  queryUniversityCatalogRepository,
  queryUniversitiesByUnifiedProgramCount,
  withUnifiedUniversityProgramCounts,
  type UniversityCatalogSearchParams,
} from '@/lib/university-catalog'
import { getUnifiedUniversityProgramCounts } from '@/lib/unified-programs'
import { hasSearchParameters, pageMetadata, requireLocale } from '@/lib/site'

export async function generateMetadata({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>
  searchParams?: Promise<UniversityCatalogSearchParams>
}) {
  const locale = requireLocale((await params).locale) || 'en'
  const messages = getMessages(locale)
  const parameterized = searchParams ? hasSearchParameters(await searchParams) : false
  return pageMetadata(
    locale,
    messages.universities.title,
    messages.universities.intro,
    'universities',
    { indexable: !parameterized },
  )
}

export default async function UniversitiesPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>
  searchParams: Promise<UniversityCatalogSearchParams>
}) {
  const locale = requireLocale((await params).locale)
  if (!locale) notFound()
  const messages = getMessages(locale)
  const filters = parseUniversityCatalogFilters(await searchParams)
  const result = await (async () => {
    if (filters.sort === 'programs-desc') {
      const today = getTodayDate()
      const data = await getCatalogData()
      const counts = await getUnifiedUniversityProgramCounts(today, data)
      return queryUniversitiesByUnifiedProgramCount(data, filters, counts, today)
    }
    const [catalog, counts] = await Promise.all([
      queryUniversityCatalogRepository(getCatalogRepository(), filters),
      getUnifiedUniversityProgramCounts(),
    ])
    return withUnifiedUniversityProgramCounts(catalog, counts)
  })()
  const coverageLabel = {
    zh: '查看非军校双一流高校数据表',
    en: 'View non-military Double First-Class coverage',
    ru: 'Охват невоенных вузов Double First-Class',
    de: 'Abdeckung ziviler Double-First-Class-Hochschulen',
    fr: 'Couverture des universités civiles Double First-Class',
    es: 'Cobertura de universidades civiles Double First-Class',
  }[locale]
  const totalLabel = `${result.total.toLocaleString(locale)}${result.totalExact ? '' : '+'}`

  return <>
    <DirectorySchema locale={locale} section="universities" title={messages.universities.title} description={messages.universities.intro} />
    <PageHero
      variant="compact"
      className="catalog-hero"
      eyebrow={`${totalLabel} ${messages.nav.universities}`}
      title={messages.universities.title}
      description={messages.universities.intro}
      actions={<><LinkButton href={`/${locale}/match`} variant="primary">{cvMatchEntry(locale).title} →</LinkButton><LinkButton href={`/${locale}/double-first-class`} variant="secondary">{coverageLabel} →</LinkButton></>}
      meta={<><span>{messages.common.authoritativeNotice}</span></>}
    />
    <section className="atlas-container atlas-section catalog-top">
      {filters.cursor && result.page === 1 && !result.filters.cursor && <CatalogResetNotice locale={locale} />}
      <UniversityExplorerV2 result={result} locale={locale} messages={messages} />
    </section>
  </>
}
