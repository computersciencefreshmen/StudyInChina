import { CatalogResetNotice } from '@/components/features/CatalogResetNotice'
import { DirectorySchema } from '@/components/features/DirectorySchema'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ScholarshipExplorerV2 } from '@/components/features/ScholarshipExplorerV2'
import { DiscoveryNotice } from '@/components/features/DiscoveryNotice'
import styles from '@/components/features/ScholarshipExplorerV2.module.css'
import { LinkButton, PageHero } from '@/components/ui'
import { collectionsNavLabel, getCollectionsHubCopy } from '@/i18n/collections'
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
  const cscCollection = getCollectionsHubCopy(locale).cards['csc-scholarship-universities']

  return <>
    <DirectorySchema locale={locale} section="scholarships" title={messages.scholarships.title} description={messages.scholarships.intro} />
    <PageHero
      variant="compact"
      className="catalog-hero"
      eyebrow={`${result.total.toLocaleString(locale)} ${messages.nav.scholarships}`}
      title={messages.scholarships.title}
      description={messages.scholarships.intro}
      actions={<LinkButton href={`/${locale}/match`} variant="secondary">{cvMatchEntry(locale).title} →</LinkButton>}
      meta={<><span>{messages.common.authoritativeNotice}</span></>}
    />
    <section className="atlas-container atlas-section catalog-top">
      {filters.cursor && result.page === 1 && !result.filters.cursor && <CatalogResetNotice locale={locale} />}
      <div className={styles.noticeStack}>
        <div className={styles.verificationPair}>
          <DiscoveryNotice locale={locale} />
          <div className="notice catalog-prose-notice">{messages.scholarships.catalogueNotice}</div>
        </div>
        <aside className={`notice scholarship-notice catalog-shortcut-notice ${styles.shortcutNotice}`} aria-label={cscCollection.eyebrow} data-testid="csc-scholarships-collection-shortcut">
          <Link className="text-link" href={`/${locale}/collections/csc-scholarship-universities`}>
            {collectionsNavLabel(locale)} · {cscCollection.title} — {cscCollection.ctaLabel} →
          </Link>
        </aside>
      </div>
      <ScholarshipExplorerV2 result={result} locale={locale} messages={messages} today={today} />
    </section>
  </>
}
