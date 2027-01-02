import { CatalogResetNotice } from '@/components/features/CatalogResetNotice'
import { DirectorySchema } from '@/components/features/DirectorySchema'
import Link from 'next/link'
import { isVisualMediaQuery } from '@/lib/visual-media'
import { notFound } from 'next/navigation'
import { ProgramExplorerV2 } from '@/components/features/ProgramExplorerV2'
import { LinkButton, PageHero } from '@/components/ui'
import { getMessages } from '@/i18n/messages'
import { collectionsNavLabel, getCollectionsHubCopy } from '@/i18n/collections'
import { cvMatchEntry } from '@/i18n/cv-match-entry'
import { isProgramField } from '@/lib/data/fields'
import { getTodayDate } from '@/lib/data/freshness'
import { queryUnifiedPrograms } from '@/lib/unified-programs'
import { observeProgramRender } from '@/lib/catalog/program-observations'
import { programQueryRevision, programWebRevision } from '@/lib/catalog/program-web-revision'
import {
  parseProgramCatalogFilters,
  type ProgramCatalogSearchParams,
} from '@/lib/program-catalog'
import { hasSearchParameters, pageMetadata, requireLocale } from '@/lib/site'

export async function generateMetadata({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>
  searchParams?: Promise<ProgramCatalogSearchParams>
}) {
  const locale = requireLocale((await params).locale) || 'en'
  const messages = getMessages(locale)
  const parameterized = searchParams ? hasSearchParameters(await searchParams) : false
  return pageMetadata(locale, messages.programs.title, messages.programs.intro, 'programs', {
    indexable: !parameterized,
  })
}
export default async function ProgramsPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>
  searchParams: Promise<ProgramCatalogSearchParams>
}) {
  const locale = requireLocale((await params).locale)
  if (!locale) notFound()
  const messages = getMessages(locale)
  const raw = await searchParams
  const today = getTodayDate()
  const filters = parseProgramCatalogFilters(raw)
  if (filters.revision) {
    // A trimmed or truncated value must not become a valid pagination token.
    filters.revision = raw.revision === filters.revision ? programQueryRevision(filters.revision, today) : 'expired'
  }
  const result = await queryUnifiedPrograms(filters, today, undefined, 'render')
  observeProgramRender(filters, result.revision)
  const webResult = {
    ...result,
    filters: { ...result.filters, revision: programWebRevision(result.revision, today) },
  }
  const matchParams = new URLSearchParams()
  if (filters.degree) matchParams.set('degree', filters.degree)
  if (filters.discipline && isProgramField(filters.discipline)) matchParams.set('field', filters.discipline)
  if (filters.language === 'English' || filters.language === 'Chinese') matchParams.set('language', filters.language)
  const matchHref = matchParams.size ? `/${locale}/match?${matchParams.toString()}` : `/${locale}/match`
  const mastersCollection = getCollectionsHubCopy(locale).cards['english-taught-masters']

  return <>
    <DirectorySchema locale={locale} section="programs" title={messages.programs.title} description={messages.programs.intro} />
    <PageHero
      variant="compact"
      className="catalog-hero"
      eyebrow={`${result.total.toLocaleString(locale)} ${messages.nav.programs}`}
      title={messages.programs.title}
      description={messages.programs.intro}
      actions={<LinkButton href={matchHref} variant="primary">{cvMatchEntry(locale).title} →</LinkButton>}
      meta={<><span>{messages.common.authoritativeNotice}</span></>}
    />
    <section className="atlas-container atlas-section catalog-top">
      {result.page === 1 && <CatalogResetNotice locale={locale}
        fragment={!filters.cursor && (!filters.revision || filters.revision === result.filters.revision)} />}
      <aside className="notice catalog-shortcut-notice" aria-label={mastersCollection.eyebrow} data-testid="english-masters-collection-shortcut" style={{ marginBlockEnd: '0.65rem', paddingBlock: '0.6rem' }}>
        <Link className="text-link" href={`/${locale}/collections/english-taught-masters`}>
          {collectionsNavLabel(locale)} · {mastersCollection.title} — {mastersCollection.ctaLabel} →
        </Link>
      </aside>
      {isVisualMediaQuery(filters.query) ? <aside className="notice" data-testid="visual-media-collection-shortcut">
        <Link href={`/${locale}/visual-media`}>{locale === 'zh' ? 'Visual Media 硕士专题与英语优先申请简报' : 'Visual Media master’s collection and English-first applicant brief'} →</Link>
      </aside> : null}
      {result.total === 0 ? <div className="notice" data-testid="program-publication-note">{messages.programs.verificationNote}</div> : null}
      <ProgramExplorerV2 result={webResult} locale={locale} messages={messages} today={today} />
    </section>
  </>
}
