import { notFound } from 'next/navigation'
import { ScholarshipExplorerV2 } from '@/components/features/ScholarshipExplorerV2'
import { DiscoveryNotice } from '@/components/features/DiscoveryNotice'
import { LinkButton, PageHero } from '@/components/ui'
import { cvMatchEntry } from '@/i18n/cv-match-entry'
import { getMessages } from '@/i18n/messages'
import { getTodayDate } from '@/lib/data/freshness'
import { getCatalogRepository } from '@/lib/catalog'
import {
  parseScholarshipCatalogFilters,
  queryScholarshipCatalogRepository,
  type ScholarshipCatalogSearchParams,
} from '@/lib/scholarship-catalog'
import { hasSearchParameters, pageMetadata, requireLocale } from '@/lib/site'

export async function generateMetadata({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>
  searchParams?: Promise<ScholarshipCatalogSearchParams>
}) {
  const locale = requireLocale((await params).locale) || 'en'
  const messages = getMessages(locale)
  const parameterized = searchParams ? hasSearchParameters(await searchParams) : false
  return pageMetadata(locale, messages.scholarships.title, messages.scholarships.intro, 'scholarships', {
    indexable: !parameterized,
  })
}
export default async function ScholarshipsPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>
  searchParams: Promise<ScholarshipCatalogSearchParams>
}) {
  const locale = requireLocale((await params).locale)
  if (!locale) notFound()
  const messages = getMessages(locale)
  const today = getTodayDate()
  const filters = parseScholarshipCatalogFilters(await searchParams)
  const result = await queryScholarshipCatalogRepository(getCatalogRepository(), filters, today)

  return <>
    <PageHero
      variant="compact"
      eyebrow={`${result.total} ${messages.nav.scholarships}`}
      title={messages.scholarships.title}
      description={messages.scholarships.intro}
      actions={<LinkButton href={`/${locale}/match`} variant="secondary">{cvMatchEntry(locale).title} →</LinkButton>}
      meta={<><span>{messages.common.authoritativeNotice}</span></>}
    />
    <section className="atlas-container atlas-section">
      <DiscoveryNotice locale={locale} />
      <div className="notice scholarship-notice">{messages.scholarships.catalogueNotice}</div>
      <ScholarshipExplorerV2 result={result} locale={locale} messages={messages} today={today} />
    </section>
  </>
}
