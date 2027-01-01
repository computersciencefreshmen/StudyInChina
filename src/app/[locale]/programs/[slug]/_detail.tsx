import { cache } from 'react'
import { notFound, permanentRedirect } from 'next/navigation'
import type { LaunchLocale } from '@/i18n/config'
import { CollectedProgramDetail, programSourceText } from '@/components/features/CollectedProgram'
import { collectedDisplayName } from '@/lib/program-display-name'
import { resolveUnifiedProgram } from '@/lib/unified-programs'
import { localize, localizeProgramText } from '@/lib/data/format'
import * as dataLoad from '@/lib/data/load'
import { selectUnifiedProgramForDetail, type UnifiedProgramDetailResult } from '@/lib/data/publication'
import type { DataBundle } from '@/lib/data/types'
import { getProgramReplacementSlug, isWithdrawnProgramRouteSlug } from '@/lib/program-lifecycle-redirects'
import { withOptionalDetail } from '@/lib/seo/admission-summary'
import { collectedProgramNotice } from '@/lib/data/university-notices'
import { pageMetadata } from '@/lib/site'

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

// A single request must publish a consistent title, robots policy and body,
// including when the remote detail service times out.
const loadListing = cache(async (slug: string, today: string) =>
  resolveUnifiedProgram(slug, today, undefined, { allowSummary: true }))

export async function programDetailMetadata(locale: LaunchLocale, slug: string, today: string) {
  if (isWithdrawnProgramRouteSlug(slug)) {
    return { robots: { index: false, follow: false } }
  }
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
  const { officialProgramMetadata } = await import('./_official')
  return officialProgramMetadata(detail, locale, today)
}

export async function renderProgramDetail(locale: LaunchLocale, slug: string, today: string, anonymous: boolean) {
  if (isWithdrawnProgramRouteSlug(slug)) notFound()

  const replacementFromRoute = getProgramReplacementSlug(slug)
  if (replacementFromRoute) {
    permanentRedirect(`/${locale}/programs/${encodeURIComponent(replacementFromRoute)}`)
  }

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

  // Collected records never need the official programme layout, local insights
  // or the student entitlement service.
  const { renderOfficialProgram } = await import('./_official')
  return renderOfficialProgram(detail, locale, today, anonymous)
}
