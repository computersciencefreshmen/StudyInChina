import { caseCopy } from '@/i18n/application-cases'
import { caseMatchCopy, caseSubjectCopy } from '@/i18n/case-match'
import { isBetaLocale, type IndexedLocale, type LaunchLocale } from '@/i18n/config'
import { siteUrl, type PageSearchParams } from '@/lib/site'
import { applicationCases, type ApplicationCase } from './catalog'

export function currentCases(today: string) {
  return applicationCases.filter(item => item.reviewed <= today && item.validThrough >= today)
}

export function caseMatchHref(item: ApplicationCase, locale: IndexedLocale) {
  const { degree, field, language } = item.filters
  const params = new URLSearchParams({ degree })
  if (language) params.set('language', language)
  if (field) params.set('field', field)
  params.set('case', item.slug)
  return `/${locale}/match?${params.toString()}#match-filters`
}

// A case link supplies context only. Never copy raw URL text or an example's
// total budget into the applicant's profile.
export function caseMatchContext(params: PageSearchParams | undefined, locale: LaunchLocale, today: string) {
  if (!params || typeof params.case !== 'string' || isBetaLocale(locale)) return
  const item = currentCases(today).find(entry => entry.slug === params.case)
  if (!item || item.reviewed > today) return
  const { degree, field, language } = item.filters
  if (params.degree !== degree || params.field !== field || params.language !== language) return
  const copy = caseMatchCopy[locale]
  return {
    slug: item.slug,
    priorityLabel: {
      en: 'Show verified matches at the schools in this example first',
      zh: '优先显示案例中学校的已核实匹配',
      ru: 'Сначала показать проверенные варианты из вузов в примере',
    }[locale],
    href: `/${locale}/cases/${item.slug}`,
    back: copy.back,
    title: item.title[locale],
    note: copy[item.topic],
    subject: item.programScope ? {
      key: item.programScope,
      label: caseSubjectCopy[locale][item.programScope],
      copy: caseSubjectCopy[locale],
    } : undefined,
  }
}

export type CaseMatchContext = NonNullable<ReturnType<typeof caseMatchContext>>

// The case layout added source-linked decisions and a budget handoff on
// this date. Article review dates continue to describe the underlying facts.
const caseLayoutChanged = '2026-12-27'

export function caseSitemapPaths(today: string) {
  const pageDate = (reviewed: string) =>
    caseLayoutChanged <= today && caseLayoutChanged > reviewed ? caseLayoutChanged : reviewed
  const latest = applicationCases.filter(item => item.reviewed <= today).map(item => item.reviewed).sort().at(-1) ?? today
  return [
    { path: 'cases', lastModified: pageDate(latest) },
    ...currentCases(today).map(item => ({ path: `cases/${item.slug}`, lastModified: pageDate(item.reviewed) })),
  ]
}

export function caseLibraryJsonLd(locale: IndexedLocale, items: readonly ApplicationCase[]) {
  const url = new URL(`/${locale}/cases`, siteUrl).href
  return {
    '@context': 'https://schema.org', '@type': 'CollectionPage',
    name: caseCopy[locale].heading, description: caseCopy[locale].subtitle, url, inLanguage: locale,
    mainEntity: {
      '@type': 'ItemList', numberOfItems: items.length,
      itemListElement: items.map((item, index) => ({
        '@type': 'ListItem', position: index + 1, name: item.title[locale], url: `${url}/${item.slug}`,
      })),
    },
  }
}

export function caseArticleJsonLd(locale: IndexedLocale, item: ApplicationCase) {
  const url = new URL(`/${locale}/cases/${item.slug}`, siteUrl).href
  return {
    '@context': 'https://schema.org', '@type': 'Article',
    headline: item.title[locale], description: item.answer[locale],
    inLanguage: locale, url, mainEntityOfPage: url, dateModified: item.reviewed,
    articleSection: caseCopy[locale].topics[item.topic],
    author: { '@type': 'Organization', name: 'Study in China Atlas', url: siteUrl.href },
    citation: item.sources.map(source => ({
      '@type': 'CreativeWork', name: source.title[locale], url: source.url,
    })),
  }
}

export function caseDigest(today: string, full = false) {
  return [
    '## Application cases',
    '',
    `- [Application cases](${new URL('/en/cases', siteUrl)}) · [中文](${new URL('/zh/cases', siteUrl)}) · [Русский](${new URL('/ru/cases', siteUrl)})`,
    'Illustrative applicant profiles. Verify each application track with the university before applying.',
    ...currentCases(today).flatMap(item => [
      `- [${item.title.en}](${new URL('/en/cases/' + item.slug, siteUrl)}) · [中文](${new URL('/zh/cases/' + item.slug, siteUrl)}) · [Русский](${new URL('/ru/cases/' + item.slug, siteUrl)})`,
      ...(full ? [
        `  - ${item.answer.en} ${item.caution.en}`,
        `  - Reviewed ${item.reviewed}`,
        ...item.sources.map(source => `  - [${source.title.en}](${source.url})`),
      ] : []),
    ]),
    '',
  ]
}
