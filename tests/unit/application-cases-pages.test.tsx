import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import { renderToStaticMarkup } from 'react-dom/server'
import CasesPage, { generateMetadata as indexMeta } from '@/app/[locale]/cases/page'
import CasePage, { generateMetadata as detailMeta } from '@/app/[locale]/cases/[slug]/page'
import { caseCopy } from '@/i18n/application-cases'
import { caseMatchCopy } from '@/i18n/case-match'
import { indexedLocales } from '@/i18n/config'
import { applicationCases } from '@/lib/cases/catalog'
import { caseDigest, caseMatchContext, caseMatchHref, caseSitemapPaths } from '@/lib/cases/discovery'

function props(locale: string, slug = applicationCases[0].slug, query = {}) {
  return { params: Promise.resolve({ locale, slug }), searchParams: Promise.resolve(query) }
}

describe('public application cases', () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['Date'] })
    vi.setSystemTime(new Date('2026-12-27T04:00:00Z'))
  })
  afterEach(() => { vi.useRealTimers() })

  it.each(indexedLocales)('keeps distinct %s search snippets within Bing’s limits including the brand', async locale => {
    const pages = [await indexMeta(props(locale)), ...await Promise.all(
      applicationCases.map(item => detailMeta(props(locale, item.slug))),
    )]
    expect(new Set(pages.map(page => page.title)).size).toBe(pages.length)
    for (const { title, description } of pages) {
      expect(typeof title).toBe('string')
      expect(String(title).length, String(title)).toBeLessThan(70)
      expect(description?.length).toBeGreaterThanOrEqual(25)
      expect(description?.length, String(title)).toBeLessThanOrEqual(160)
    }
  })

  it.each(indexedLocales)('makes every %s case readable before hydration, with evidence and an editable match link', async locale => {
    const markup = renderToStaticMarkup(await CasesPage(props(locale)))
    const parser = new DOMParser()
    const library = parser.parseFromString(markup, 'text/html')
    const [structuredList] = JSON.parse(library.querySelector('script')!.textContent!)
    expect(structuredList.mainEntity.numberOfItems).toBe(applicationCases.length)
    for (const item of applicationCases) {
      const path = `/${locale}/cases/${item.slug}`
      expect(library.querySelector(`a[href="${path}"]`)?.textContent).toContain(item.title[locale])
      const input = props(locale, item.slug, { utm_source: 'chatgpt.com' })
      const metadata = await detailMeta(input)
      expect(metadata.alternates?.canonical).toBe(path)
      expect(metadata.alternates?.languages).toMatchObject({ 'x-default': `/en/cases/${item.slug}` })
      expect(metadata.robots).toBeUndefined()
      const doc = parser.parseFromString(renderToStaticMarkup(await CasePage(input)), 'text/html')
      const [breadcrumb, article] = JSON.parse(doc.querySelector('script')!.textContent!)
      expect(breadcrumb.itemListElement).toHaveLength(3)
      expect(article).toMatchObject({ '@type': 'Article', headline: item.title[locale], inLanguage: locale })
      expect(doc.querySelector('article')?.dataset.caseSlug).toBe(item.slug)
      expect(doc.querySelector('article')?.textContent).toContain(item.answer[locale])
      const href = caseMatchHref(item, locale)
      expect(doc.querySelector('[data-growth-event="case_match_click"]')?.getAttribute('href')).toBe(href)
      const { searchParams, hash } = new URL(href, window.location.origin)
      expect(hash).toBe('#match-filters')
      const query = Object.fromEntries(searchParams)
      expect(query).toEqual({ ...item.filters, case: item.slug })
      const context = caseMatchContext(query, locale, item.validThrough)
      expect(context?.subject?.key).toBe(item.programScope)
      expect(context).toMatchObject({
        href: path, title: item.title[locale], note: caseMatchCopy[locale][item.topic], back: caseMatchCopy[locale].back,
      })
      expect(article.citation).toHaveLength(item.sources.length)
      for (const source of item.sources) {
        expect([...doc.querySelectorAll('[data-growth-event="source_open"]')].some(a => a.getAttribute('href') === source.url)).toBe(true)
      }
    }
  })

  it('omits the case note on altered, ambiguous, expired or unsupported links', () => {
    const item = applicationCases.find(entry => entry.slug === 'mbbs-tuition-xian-zhejiang-2027')!
    const query = { ...item.filters, case: item.slug }
    expect(caseMatchContext(query, 'fr', item.reviewed)).toBeUndefined()
    expect(caseMatchContext(query, 'zh', '2027-07-01')).toBeUndefined()
    expect(caseMatchContext(query, 'zh', '2026-01-01')).toBeUndefined()
    for (const change of [
      { case: undefined }, { case: [item.slug, item.slug] }, { case: 'unknown' },
      { degree: 'master' }, { field: undefined }, { language: 'Chinese' }, { degree: ['bachelor', 'master'] },
    ]) {
      expect(caseMatchContext({ ...query, ...change }, 'en', item.reviewed)).toBeUndefined()
    }
  })

  it('filters the library without orphaning any index links', async () => {
    render(await CasesPage(props('zh')))
    const all = screen.getByRole('button', { name: caseCopy.zh.all })
    fireEvent.click(screen.getByRole('button', { name: caseCopy.zh.topics.tuition }))
    expect(screen.getAllByRole('listitem')).toHaveLength(applicationCases.filter(item => item.topic === 'tuition').length)
    fireEvent.click(all)
    expect(screen.getAllByRole('listitem')).toHaveLength(applicationCases.length)
  })

  it('includes current cases in both digests and retires outdated facts independently of the whole article', async () => {
    const item = applicationCases.find(test => test.topic === 'funding')!
    const path = 'cases/' + item.slug
    const input = props('zh', item.slug)
    expect(caseSitemapPaths('2026-12-24')).toContainEqual({ path, lastModified: item.reviewed })
    expect(caseSitemapPaths('2026-12-28')).toContainEqual({ path, lastModified: '2026-12-27' })
    for (const lang of ['en', 'zh', 'ru']) {
      expect(caseDigest('2026-12-24').join('\n')).toContain('/' + lang + '/' + path)
    }
    expect(caseDigest('2026-12-24', true).join('\n')).toContain(item.sources[0].url)
    vi.setSystemTime(new Date('2027-01-05T00:00:00Z'))
    expect(renderToStaticMarkup(await CasePage(input))).toContain(caseCopy.zh.passed)
    expect((await detailMeta(input)).robots).toBeUndefined()
    vi.setSystemTime(new Date('2028-01-05T00:00:00Z'))
    expect(caseSitemapPaths('2028-01-05').map(entry => entry.path)).toEqual(['cases'])
    expect(caseDigest('2028-01-05', true).join('\n')).not.toContain(path)
    expect((await detailMeta(input)).robots).toMatchObject({ index: false })
    expect(renderToStaticMarkup(await CasePage(input))).toContain(caseCopy.zh.old)
  })

  it('rejects invented content, redirects beta readers and does not index arbitrary filters', async () => {
    await expect(CasePage(props('zh', 'unknown-case'))).rejects.toThrow(/404/)
    await expect(CasesPage(props('es'))).rejects.toThrow(/NEXT_REDIRECT/)
    expect((await indexMeta(props('en', '', { q: 'search' }))).robots).toMatchObject({ index: false })
    expect((await indexMeta(props('en', '', { utm_source: 'google' }))).robots).toBeUndefined()
  })
})
