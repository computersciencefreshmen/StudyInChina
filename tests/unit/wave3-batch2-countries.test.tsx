import fs from 'node:fs'
import path from 'node:path'
import { renderToStaticMarkup } from 'react-dom/server'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

vi.mock('next/navigation', () => ({
  notFound: vi.fn(() => {
    throw new Error('NEXT_NOT_FOUND')
  }),
}))

vi.mock('next/server', async () => {
  const actual = await vi.importActual<typeof import('next/server')>('next/server')
  return {
    ...actual,
    connection: vi.fn(async () => undefined),
  }
})

import { notFound } from 'next/navigation'
import CountryTrackPage, { generateMetadata as countryMetadata } from '@/app/[locale]/countries/[slug]/page'
import sitemap from '@/app/sitemap'
import { GET as getLlms } from '@/app/llms.txt/route'
import {
  ALL_COUNTRY_SLUGS,
  getSeaCountryProfile,
  getSeaCountryTrackData,
  isCountryLocaleAllowed,
} from '@/lib/countries/sea-tracks'
import { siteUrl } from '@/lib/site'
import * as dataLoad from '@/lib/data/load'
import * as freshness from '@/lib/data/freshness'

const TEST_TODAY = '2026-12-12'
const FORBIDDEN_BRANDING = /minimax|\bm4\b|M4/i

describe('Wave 3 Batch 2: Bangladesh, Nigeria & Russia (EN+RU) country tracks', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    vi.spyOn(freshness, 'getTodayDate').mockReturnValue(TEST_TODAY)
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('allows only valid country/locale pairs and rejects disallowed locales via notFound()', async () => {
    expect(isCountryLocaleAllowed('en', 'bangladesh')).toBe(true)
    expect(isCountryLocaleAllowed('en', 'nigeria')).toBe(true)
    expect(isCountryLocaleAllowed('en', 'russia')).toBe(true)
    expect(isCountryLocaleAllowed('ru', 'russia')).toBe(true)

    expect(isCountryLocaleAllowed('ru', 'bangladesh')).toBe(false)
    expect(isCountryLocaleAllowed('zh', 'bangladesh')).toBe(false)
    expect(isCountryLocaleAllowed('de', 'russia')).toBe(false)
    expect(isCountryLocaleAllowed('zh', 'russia')).toBe(false)

    for (const bad of [
      { locale: 'zh', slug: 'bangladesh' },
      { locale: 'ru', slug: 'bangladesh' },
      { locale: 'fr', slug: 'nigeria' },
      { locale: 'de', slug: 'russia' },
      { locale: 'zh', slug: 'russia' },
    ]) {
      await expect(countryMetadata({ params: Promise.resolve(bad) })).resolves.toEqual({})
      await expect(CountryTrackPage({ params: Promise.resolve(bad) })).rejects.toThrow('NEXT_NOT_FOUND')
      expect(notFound).toHaveBeenCalled()
    }
  })

  it.each([
    { slug: 'bangladesh', locale: 'en' },
    { slug: 'nigeria', locale: 'en' },
    { slug: 'russia', locale: 'en' },
    { slug: 'russia', locale: 'ru' },
  ] as const)(
    'renders /$locale/countries/$slug with pure metadata, <=150 word quick answer, 5 FAQs, live catalog data, and single JSON-LD',
    async ({ slug, locale }) => {
      const catalogSpy = vi.spyOn(dataLoad, 'getCatalogData')

      const meta = await countryMetadata({ params: Promise.resolve({ locale, slug }) })
      expect(meta.alternates?.canonical).toBe(`/${locale}/countries/${slug}`)
      expect(JSON.stringify(meta)).not.toMatch(FORBIDDEN_BRANDING)
      expect(catalogSpy).not.toHaveBeenCalled()

      if (slug === 'russia') {
        expect(Object.keys(meta.alternates?.languages ?? {}).sort()).toEqual(['en', 'ru', 'x-default'])
      } else {
        expect(Object.keys(meta.alternates?.languages ?? {}).sort()).toEqual(['en', 'x-default'])
      }

      const profile = getSeaCountryProfile(slug, locale)
      const wordCount = profile.quickAnswer.trim().split(/\s+/).length
      expect(wordCount).toBeLessThanOrEqual(150)
      expect(profile.faqs).toHaveLength(5)

      const trackData = await getSeaCountryTrackData(slug, TEST_TODAY, locale)
      expect(trackData.reviewedPrograms.length).toBeGreaterThan(0)
      expect(trackData.featuredUniversities.length).toBeGreaterThan(0)

      const element = await CountryTrackPage({ params: Promise.resolve({ locale, slug }) })
      const markup = renderToStaticMarkup(element)
      expect(markup).not.toMatch(FORBIDDEN_BRANDING)

      const doc = new DOMParser().parseFromString(markup, 'text/html')
      expect(doc.querySelector('[data-testid="sea-quick-answer"]')).not.toBeNull()
      expect(doc.querySelector('[data-testid="sea-anti-scam-checklist"]')).not.toBeNull()
      expect(doc.querySelector('#deadline-alert')).not.toBeNull()
      expect(doc.querySelectorAll('table').length).toBeGreaterThanOrEqual(3)

      const scripts = doc.querySelectorAll('script[type="application/ld+json"]')
      expect(scripts).toHaveLength(1)
      const parsed = JSON.parse(scripts[0].textContent ?? '{}') as {
        '@graph'?: Array<Record<string, unknown>>
      }
      expect((parsed['@graph'] ?? []).map((n) => n['@type'])).toEqual([
        'CollectionPage',
        'BreadcrumbList',
        'ItemList',
        'FAQPage',
      ])

      if (slug === 'russia' && locale === 'ru') {
        expect(markup).toContain('Минобрнауки')
        expect(markup).toContain('/en/countries/russia')
      }
    },
    25_000,
  )

  it('wires all 6 country tracks and /ru/countries/russia into sitemap, llms.txt, and submit-indexnow', async () => {
    const entries = await sitemap()
    const urls = entries.map((e) => e.url)
    for (const slug of ALL_COUNTRY_SLUGS) {
      expect(urls).toContain(new URL(`/en/countries/${slug}`, siteUrl).toString())
    }
    expect(urls).toContain(new URL('/ru/countries/russia', siteUrl).toString())
    expect(urls).not.toContain(new URL('/ru/countries/bangladesh', siteUrl).toString())

    const llmsRes = await getLlms()
    const llmsBody = await llmsRes.text()
    expect(llmsBody).toContain('/en/countries/bangladesh')
    expect(llmsBody).toContain('/en/countries/nigeria')
    expect(llmsBody).toContain('/en/countries/russia')
    expect(llmsBody).toContain('/ru/countries/russia')

    const indexNow = fs.readFileSync(
      path.resolve(process.cwd(), 'scripts/submit-indexnow.mjs'),
      'utf8',
    )
    expect(indexNow).toContain("'/en/countries/bangladesh'")
    expect(indexNow).toContain("'/en/countries/nigeria'")
    expect(indexNow).toContain("'/en/countries/russia'")
    expect(indexNow).toContain("'/ru/countries/russia'")
  }, 20_000)
})
