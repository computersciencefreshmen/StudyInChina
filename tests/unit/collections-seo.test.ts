import fs from 'node:fs'
import path from 'node:path'
import { renderToStaticMarkup } from 'react-dom/server'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { connection } from 'next/server'

import sitemap from '@/app/sitemap'
import { GET as getLlmsFullTxt } from '@/app/llms-full.txt/route'
import { GET as getLlmsTxt } from '@/app/llms.txt/route'
import CollectionsHubPage, {
  dynamic as hubDynamic,
  generateMetadata as hubMetadata,
} from '@/app/[locale]/collections/page'
import EnglishTaughtMastersPage, {
  dynamic as mastersDynamic,
  generateMetadata as mastersMetadata,
} from '@/app/[locale]/collections/english-taught-masters/page'
import CscScholarshipUniversitiesPage, {
  dynamic as cscDynamic,
  generateMetadata as cscMetadata,
} from '@/app/[locale]/collections/csc-scholarship-universities/page'
import DirectVsAgenciesPage, {
  dynamic as directDynamic,
  generateMetadata as directMetadata,
} from '@/app/[locale]/collections/direct-application-vs-agencies/page'
import TopStudyCitiesPage, {
  dynamic as citiesDynamic,
  generateMetadata as citiesMetadata,
} from '@/app/[locale]/collections/top-study-cities/page'
import Csc2027DeadlinesPage, {
  dynamic as csc2027Dynamic,
  generateMetadata as csc2027Metadata,
} from '@/app/[locale]/collections/csc-2027-deadlines/page'
import MbbsInChinaPage, {
  dynamic as mbbsDynamic,
  generateMetadata as mbbsMetadata,
} from '@/app/[locale]/collections/mbbs-in-china/page'
import PakistanCscMbbsPage, {
  dynamic as pakistanDynamic,
  generateMetadata as pakistanMetadata,
} from '@/app/[locale]/collections/pakistan-csc-mbbs-2027/page'
import {
  COLLECTION_SLUGS,
  getCollectionPageCopy,
  getCollectionsHubCopy,
} from '@/i18n/collections'
import { indexedLocales, launchLocales } from '@/i18n/config'
import { getPricingPageCopy } from '@/i18n/pricing-terms'
import {
  getCscScholarshipCollection,
  getDirectVsAgenciesCollection,
  getEnglishTaughtMastersCollection,
  getTopStudyCitiesCollection,
} from '@/lib/collections/catalog-collections'
import * as freshness from '@/lib/data/freshness'
import * as dataLoad from '@/lib/data/load'
import { CITY_REALITY_CHECKS } from '@/lib/data/reality-checks'
import { buildCollectionJsonLd, serializeJsonLd } from '@/lib/seo/json-ld'

vi.mock('next/server', async (importOriginal) => {
  const actual = await importOriginal<typeof import('next/server')>()
  return {
    ...actual,
    connection: vi.fn(async () => undefined),
  }
})

const FORBIDDEN_BRANDING = /minimax|\bm4\b|M4/i
const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/
const TEST_TODAY = '2026-12-08'

function collectStrings(value: unknown): string[] {
  if (typeof value === 'string') return [value]
  if (Array.isArray(value)) return value.flatMap(collectStrings)
  if (value && typeof value === 'object') return Object.values(value).flatMap(collectStrings)
  return []
}

beforeEach(() => {
  vi.clearAllMocks()
  vi.mocked(connection).mockResolvedValue(undefined)
  vi.spyOn(freshness, 'getTodayDate').mockReturnValue(TEST_TODAY)
})

afterEach(() => {
  vi.restoreAllMocks()
  vi.useRealTimers()
})

describe('Phase 2 SEO/GEO catalog collection queries', () => {
  it('returns real catalog-backed English-taught Masters with strict tuition freshness, https official sources, and separated third-party leads', async () => {
    const result = await getEnglishTaughtMastersCollection('en', TEST_TODAY)

    expect(result.reviewedCount).toBeGreaterThan(0)
    expect(result.collectedCount).toBeGreaterThan(0)
    expect(result.totalCount).toBe(result.reviewedCount + result.collectedCount)
    expect(result.officialSourcesCount).toBeGreaterThan(0)
    expect(result.releaseDate).toMatch(ISO_DATE_RE)
    expect(result.reviewedItems).toHaveLength(result.reviewedCount)
    expect(result.collectedLeads.length).toBeGreaterThan(0)
    expect(result.collectedLeads.length).toBeLessThanOrEqual(15)

    for (const row of result.reviewedItems) {
      expect(row.verifiedAt).toMatch(ISO_DATE_RE)
      expect(row.programHref).toBe(`/en/programs/${row.slug}`)
      expect(row.universityHref).toBe(`/en/universities/${row.universitySlug}`)

      const officialLinks = [row.sourceUrl, row.programUrl, row.officialUniversityUrl].filter(
        (href): href is string => href !== null,
      )
      expect(officialLinks.length).toBeGreaterThan(0)
      for (const href of officialLinks) {
        expect(href).toMatch(/^https:\/\//)
      }

      if (row.applyUrl !== null) {
        expect(row.applyUrl).toMatch(/^https:\/\//)
        expect(['open', 'rolling']).toContain(row.applicationState)
      }

      if (row.tuitionKind === 'confirmed') {
        expect(row.tuitionDisplay).toBeTruthy()
      } else if (row.tuitionKind === 'reference') {
        expect(row.tuitionDisplay).toBeTruthy()
        expect(row.tuitionReferenceLabel).toBeTruthy()
      } else {
        expect(row.tuitionDisplay).toBeNull()
      }
    }

    const reviewedIds = new Set(result.reviewedItems.map((item) => item.id))
    for (const lead of result.collectedLeads) {
      expect(reviewedIds.has(lead.id)).toBe(false)
      expect(lead.provider.trim().length).toBeGreaterThan(0)
      expect(lead.programHref).toMatch(/^\/en\/programs\//)
      if (lead.sourceUrl !== null) {
        expect(lead.sourceUrl).toMatch(/^https:\/\//)
      }
    }
  }, 20_000)

  it('returns verified CSC and alternative scholarships with non-overlapping counts and separated applicationUrl vs officialSourceUrl', async () => {
    const result = await getCscScholarshipCollection('en', TEST_TODAY)

    expect(result.totalVerifiedScholarships).toBeGreaterThan(0)
    expect(result.cscCount).toBeGreaterThan(0)
    expect(
      result.cscCount
      + result.provincialAndCityCount
      + result.universityAwardCount
      + result.otherAwardCount,
    ).toBe(result.totalVerifiedScholarships)
    expect(result.alternativeTotalCount).toBe(result.totalVerifiedScholarships - result.cscCount)
    expect(result.releaseDate).toMatch(ISO_DATE_RE)
    expect(result.cscItems).toHaveLength(result.cscCount)
    expect(result.alternativeItems.length).toBeGreaterThan(0)

    const allRows = [...result.cscItems, ...result.alternativeItems]
    for (const row of result.cscItems) {
      expect(row.isCsc).toBe(true)
    }
    for (const row of result.alternativeItems) {
      expect(row.isCsc).toBe(false)
    }
    for (const row of allRows) {
      expect(row.verifiedAt).toMatch(ISO_DATE_RE)
      expect(row.scholarshipHref).toBe(`/en/scholarships/${row.slug}`)
      if (row.applicationUrl !== null) {
        expect(row.applicationUrl).toMatch(/^https:\/\//)
      }
      if (row.officialSourceUrl !== null) {
        expect(row.officialSourceUrl).toMatch(/^https:\/\//)
      }
    }

    expect(allRows.some((row) => row.officialSourceUrl !== null)).toBe(true)
    expect(allRows.some((row) => row.applicationUrl !== null)).toBe(true)
    expect(
      allRows.some(
        (row) => row.applicationUrl !== null && row.officialSourceUrl !== null && row.applicationUrl !== row.officialSourceUrl,
      ),
    ).toBe(true)
  }, 20_000)

  it('returns live direct-vs-agency catalog metrics, pricing parity, and https university portals', async () => {
    const result = await getDirectVsAgenciesCollection('en', TEST_TODAY)
    const pricing = getPricingPageCopy('en')

    expect(result.universitiesCount).toBeGreaterThan(0)
    expect(result.officialAdmissionsPortalsCount).toBeGreaterThan(0)
    expect(result.officialSourcesCount).toBeGreaterThan(0)
    expect(result.reviewedProgramsCount).toBeGreaterThan(0)
    expect(result.collectedThirdPartyCount).toBeGreaterThan(0)
    expect(result.scholarshipsCount).toBeGreaterThan(0)
    expect(result.releaseDate).toMatch(ISO_DATE_RE)

    expect(result.pricing.freePrice).toBe(pricing.freeTier.price)
    expect(result.pricing.tier1Price).toBe(pricing.paywall.tier1Price)
    expect(result.pricing.tier2Price).toBe(pricing.paywall.tier2Price)
    expect(result.comparisonRows.length).toBeGreaterThanOrEqual(5)
    expect(result.flagshipPortals.length).toBeGreaterThan(0)

    for (const portal of result.flagshipPortals) {
      expect(portal.verifiedAt).toMatch(ISO_DATE_RE)
      expect(portal.portalUrl).toMatch(/^https:\/\//)
      expect(portal.atlasHref).toBe(`/en/universities/${portal.slug}`)
      if (portal.officialSourceUrl !== null) {
        expect(portal.officialSourceUrl).toMatch(/^https:\/\//)
      }
    }
  }, 20_000)

  it('returns non-fabricated city living costs, reality checks, and null livingCost on additional hub cities', async () => {
    // Exercise the fallback even when all current cities have reviewed cost data.
    const catalog = await dataLoad.getCatalogData()
    const seed = dataLoad.getData()
    const hub = { ...seed.cities[0], id: 'city-no-cost-fixture', slug: 'no-cost-fixture' }
    const school = { ...seed.universities[0], id: 'school-no-cost-fixture', cityId: hub.id }
    vi.spyOn(dataLoad, 'getCatalogData').mockResolvedValueOnce({
      ...catalog, cities: [...catalog.cities, hub], universities: [...catalog.universities, school],
    })
    const result = await getTopStudyCitiesCollection('en')

    expect(result.realityCheckedCount).toBe(Object.keys(CITY_REALITY_CHECKS).length)
    expect(result.indexableCitiesCount).toBeGreaterThan(0)
    expect(result.totalCitiesCount).toBeGreaterThanOrEqual(result.indexableCitiesCount)
    expect(result.universitiesCount).toBeGreaterThan(0)
    expect(result.releaseDate).toMatch(ISO_DATE_RE)
    expect(result.realityCheckedCities).toHaveLength(result.realityCheckedCount)

    for (const city of result.realityCheckedCities) {
      const expectedCheck = CITY_REALITY_CHECKS[city.slug]
      expect(expectedCheck).toBeDefined()
      expect(city.monthlyLivingCostCny.min).toBe(expectedCheck.monthlyLivingCostCny.min)
      expect(city.monthlyLivingCostCny.max).toBe(expectedCheck.monthlyLivingCostCny.max)
      expect(city.monthlyLivingCostCny.min).toBeGreaterThan(0)
      expect(city.monthlyLivingCostCny.max).toBeGreaterThanOrEqual(city.monthlyLivingCostCny.min)
      expect(city.dormReality.rating).toBeGreaterThanOrEqual(1)
      expect(city.dormReality.rating).toBeLessThanOrEqual(5)
      expect(city.englishClassroomScore).toBeGreaterThanOrEqual(1)
      expect(city.englishClassroomScore).toBeLessThanOrEqual(5)
      expect(city.updatedAt).toMatch(ISO_DATE_RE)
      expect(city.verifiedAt).toMatch(ISO_DATE_RE)
      expect(city.cityHref).toBe(`/en/cities/${city.slug}`)
    }

    const bySlug = new Map(result.realityCheckedCities.map((c) => [c.slug, c]))
    expect(bySlug.get('beijing')?.isIndexable).toBe(true)
    expect(bySlug.get('beijing')?.universityCount).toBeGreaterThan(0)
    expect(bySlug.get('shanghai')?.isIndexable).toBe(true)
    expect(bySlug.get('shanghai')?.universityCount).toBeGreaterThan(0)
    expect(bySlug.get('hong-kong')?.isIndexable).toBe(false)
    expect(bySlug.get('xiamen')?.isIndexable).toBe(false)
    expect(bySlug.get('fuzhou')?.isIndexable).toBe(false)

    expect(result.realityCheckedCities.length).toBeGreaterThanOrEqual(65)
    for (let index = 0; index < result.additionalHubCities.length; index++) {
      const city = result.additionalHubCities[index]
      expect(city.livingCost).toBeNull()
      expect(city.universityCount).toBeGreaterThan(0)
      expect(city.verifiedAt).toMatch(ISO_DATE_RE)
      expect(city.cityHref).toBe(`/en/cities/${city.slug}`)
      if (index > 0) {
        expect(city.universityCount).toBeLessThanOrEqual(result.additionalHubCities[index - 1].universityCount)
      }
    }
  }, 20_000)
})

describe('Phase 2 SEO/GEO localization copy', () => {
  it('provides localized copy across all 6 LaunchLocales with zero forbidden branding', () => {
    const enHub = getCollectionsHubCopy('en')
    for (const locale of launchLocales) {
      const hubCopy = getCollectionsHubCopy(locale)
      for (const text of collectStrings(hubCopy)) {
        expect(text.trim().length).toBeGreaterThan(0)
        expect(text).not.toMatch(FORBIDDEN_BRANDING)
      }
      if (locale !== 'en') {
        expect(hubCopy.title).not.toBe(enHub.title)
        expect(hubCopy.description).not.toBe(enHub.description)
      }

      for (const slug of COLLECTION_SLUGS) {
        const enPage = getCollectionPageCopy(slug, 'en')
        const pageCopy = getCollectionPageCopy(slug, locale)
        expect(pageCopy.faqs.length).toBeGreaterThanOrEqual(4)
        expect(pageCopy.faqs.length).toBeLessThanOrEqual(6)
        for (const text of collectStrings(pageCopy)) {
          expect(text.trim().length).toBeGreaterThan(0)
          expect(text).not.toMatch(FORBIDDEN_BRANDING)
        }
        if (locale !== 'en') {
          expect(pageCopy.title).not.toBe(enPage.title)
          expect(pageCopy.metaDescription).not.toBe(enPage.metaDescription)
        }
      }
    }
  })
})

describe('Phase 2 sitemap, llms.txt, and SEO/GEO baseline docs', () => {
  it('includes all 15 collection URLs in sitemap() for en/zh/ru with hreflang alternates and excludes beta/preview locales', async () => {
    vi.useFakeTimers({ toFake: ['Date'] })
    vi.setSystemTime(new Date('2026-12-08T04:00:00Z'))

    const entries = await sitemap()
    const paths = entries.map((entry) => new URL(entry.url).pathname)

    const expectedCollectionPaths = [
      'collections',
      ...COLLECTION_SLUGS.map((slug) => `collections/${slug}`),
    ]

    let foundCount = 0
    for (const locale of indexedLocales) {
      for (const relPath of expectedCollectionPaths) {
        const fullPath = `/${locale}/${relPath}`
        expect(paths).toContain(fullPath)
        foundCount++

        const entry = entries.find((item) => new URL(item.url).pathname === fullPath)
        expect(Object.keys(entry?.alternates?.languages ?? {}).sort()).toEqual(['en', 'ru', 'zh'])
        for (const altLocale of indexedLocales) {
          const altUrl = entry?.alternates?.languages?.[altLocale]
          expect(typeof altUrl).toBe('string')
          expect(new URL(String(altUrl)).pathname).toBe(`/${altLocale}/${relPath}`)
        }
      }
    }
    expect(foundCount).toBe(24)

    for (const excludedLocale of ['de', 'fr', 'es', 'pt', 'ar']) {
      expect(
        paths.some((p) => p === `/${excludedLocale}` || p.startsWith(`/${excludedLocale}/`)),
      ).toBe(false)
    }
  }, 20_000)

  it('includes /en/collections and all 4 comparison URLs in llms.txt and llms-full.txt with zero forbidden branding', async () => {
    const llmsResp = await getLlmsTxt()
    expect(llmsResp.status).toBe(200)
    const llmsText = await llmsResp.text()

    const fullResp = await getLlmsFullTxt()
    expect(fullResp.status).toBe(200)
    const fullText = await fullResp.text()

    for (const text of [llmsText, fullText]) {
      expect(text).toContain('/en/collections')
      for (const slug of COLLECTION_SLUGS) {
        expect(text).toContain(`/en/collections/${slug}`)
      }
      expect(text).not.toMatch(FORBIDDEN_BRANDING)
    }
  }, 20_000)

  it('documents all 15 queries across 4 platforms in Day-0 baseline scorecard and webmaster status with zero forbidden branding', () => {
    const scorecardPath = path.resolve(process.cwd(), 'docs/seo-geo/day-0-baseline-scorecard.md')
    const webmasterPath = path.resolve(process.cwd(), 'docs/seo-geo/webmaster-indexing-status.md')

    expect(fs.existsSync(scorecardPath)).toBe(true)
    expect(fs.existsSync(webmasterPath)).toBe(true)

    const scorecard = fs.readFileSync(scorecardPath, 'utf8')
    const webmaster = fs.readFileSync(webmasterPath, 'utf8')

    expect(scorecard).not.toMatch(FORBIDDEN_BRANDING)
    expect(webmaster).not.toMatch(FORBIDDEN_BRANDING)

    for (let i = 1; i <= 15; i++) {
      const qId = `Q${String(i).padStart(2, '0')}`
      expect(scorecard).toContain(qId)
    }
    for (const platform of ['Perplexity', 'Google', 'ChatGPT Search', 'Claude']) {
      expect(scorecard).toContain(platform)
    }

    expect(webmaster).toContain('studyinchinaatlas.com')
    expect(webmaster).toContain('sitemap.xml')
    expect(webmaster).toContain('NEXT_PUBLIC_SITE_URL')
    expect(webmaster).toContain('Google Search Console')
    expect(webmaster).toContain('Bing Webmaster Tools')
    expect(webmaster).toContain('Yandex Webmaster')
  })
})

describe('Phase 2 collection JSON-LD builder and all 5 Next.js collection routes', () => {
  it('builds valid CollectionPage + BreadcrumbList + ItemList JSON-LD with FAQPage only when FAQs exist', () => {
    const hubJsonLd = buildCollectionJsonLd({
      locale: 'en',
      path: '/en/collections',
      name: 'Curated Collections',
      description: 'Hub description',
      dateModified: TEST_TODAY,
      breadcrumbs: [
        { name: 'Home', path: '/en' },
        { name: 'Collections', path: '/en/collections' },
      ],
      items: [
        { name: 'English Masters', path: '/en/collections/english-taught-masters' },
      ],
      faqs: [],
    })
    expect(hubJsonLd['@graph'].map((node) => node['@type'])).toEqual([
      'CollectionPage',
      'BreadcrumbList',
      'ItemList',
    ])
    expect(serializeJsonLd(hubJsonLd)).not.toMatch(FORBIDDEN_BRANDING)

    const leafJsonLd = buildCollectionJsonLd({
      locale: 'en',
      path: '/en/collections/english-taught-masters',
      name: 'English-Taught Masters',
      description: 'Comparison description',
      dateModified: TEST_TODAY,
      breadcrumbs: [
        { name: 'Home', path: '/en' },
        { name: 'Collections', path: '/en/collections' },
        { name: 'English-Taught Masters', path: '/en/collections/english-taught-masters' },
      ],
      items: [
        { name: 'Computer Science', path: '/en/programs/cs-master' },
      ],
      faqs: [
        { question: 'Do I need an agent?', answer: 'No.' },
      ],
    })
    expect(leafJsonLd['@graph'].map((node) => node['@type'])).toEqual([
      'CollectionPage',
      'BreadcrumbList',
      'ItemList',
      'FAQPage',
    ])
    expect(serializeJsonLd(leafJsonLd)).not.toMatch(FORBIDDEN_BRANDING)
  })

  const routeCases = [
    {
      name: 'hub',
      path: '/en/collections',
      isHub: true,
      dynamicExport: hubDynamic,
      generateMetadata: hubMetadata,
      Page: CollectionsHubPage,
    },
    {
      name: 'english-taught-masters',
      path: '/en/collections/english-taught-masters',
      isHub: false,
      dynamicExport: mastersDynamic,
      generateMetadata: mastersMetadata,
      Page: EnglishTaughtMastersPage,
    },
    {
      name: 'csc-scholarship-universities',
      path: '/en/collections/csc-scholarship-universities',
      isHub: false,
      dynamicExport: cscDynamic,
      generateMetadata: cscMetadata,
      Page: CscScholarshipUniversitiesPage,
    },
    {
      name: 'direct-application-vs-agencies',
      path: '/en/collections/direct-application-vs-agencies',
      isHub: false,
      dynamicExport: directDynamic,
      generateMetadata: directMetadata,
      Page: DirectVsAgenciesPage,
    },
    {
      name: 'top-study-cities',
      path: '/en/collections/top-study-cities',
      isHub: false,
      dynamicExport: citiesDynamic,
      generateMetadata: citiesMetadata,
      Page: TopStudyCitiesPage,
    },
    {
      name: 'csc-2027-deadlines',
      path: '/en/collections/csc-2027-deadlines',
      isHub: false,
      dynamicExport: csc2027Dynamic,
      generateMetadata: csc2027Metadata,
      Page: Csc2027DeadlinesPage,
    },
    {
      name: 'mbbs-in-china',
      path: '/en/collections/mbbs-in-china',
      isHub: false,
      dynamicExport: mbbsDynamic,
      generateMetadata: mbbsMetadata,
      Page: MbbsInChinaPage,
    },
    {
      name: 'pakistan-csc-mbbs-2027',
      path: '/en/collections/pakistan-csc-mbbs-2027',
      isHub: false,
      dynamicExport: pakistanDynamic,
      generateMetadata: pakistanMetadata,
      Page: PakistanCscMbbsPage,
    },
  ] as const

  it.each(routeCases)(
    'exports force-dynamic and pure generateMetadata without catalog/date loads on $name',
    async ({ path: expectedEnPath, dynamicExport, generateMetadata }) => {
      expect(dynamicExport).toBe('force-dynamic')

      const catalogSpy = vi.spyOn(dataLoad, 'getCatalogData')
      const todaySpy = vi.spyOn(freshness, 'getTodayDate')

      for (const locale of indexedLocales) {
        const meta = await generateMetadata({ params: Promise.resolve({ locale }) })
        const expectedPath = expectedEnPath.replace(/^\/en/, `/${locale}`)
        expect(meta.alternates?.canonical).toBe(expectedPath)
        expect(Object.keys(meta.alternates?.languages ?? {}).sort()).toEqual([
          'en',
          'ru',
          'x-default',
          'zh',
        ])
        expect(meta.robots).toBeUndefined()
        expect(JSON.stringify(meta)).not.toMatch(FORBIDDEN_BRANDING)
      }

      const betaMeta = await generateMetadata({ params: Promise.resolve({ locale: 'de' }) })
      expect(betaMeta.robots).toEqual({ index: false, follow: true })
      expect(catalogSpy).not.toHaveBeenCalled()
      expect(todaySpy).not.toHaveBeenCalled()
    },
  )

  it.each(routeCases)(
    'renders single-script JSON-LD, H1, match CTA, and zero forbidden branding on $name',
    async ({ isHub, Page }) => {
      const element = await Page({ params: Promise.resolve({ locale: 'en' }) })
      expect(connection).toHaveBeenCalled()

      const markup = renderToStaticMarkup(element)
      expect(markup).not.toMatch(FORBIDDEN_BRANDING)

      const doc = new DOMParser().parseFromString(markup, 'text/html')
      const scripts = doc.querySelectorAll('script[type="application/ld+json"]')
      expect(scripts).toHaveLength(1)

      const parsed = JSON.parse(scripts[0].textContent ?? '{}') as {
        '@context'?: string
        '@graph'?: Array<Record<string, unknown>>
      }
      expect(parsed['@context']).toBe('https://schema.org')
      const graphTypes = (parsed['@graph'] ?? []).map((node) => node['@type'])
      expect(graphTypes).toContain('CollectionPage')
      expect(graphTypes).toContain('BreadcrumbList')
      expect(graphTypes).toContain('ItemList')

      if (isHub) {
        expect(graphTypes).not.toContain('FAQPage')
      } else {
        expect(graphTypes).toContain('FAQPage')
        const faqNode = (parsed['@graph'] ?? []).find((node) => node['@type'] === 'FAQPage')
        expect(Array.isArray(faqNode?.mainEntity)).toBe(true)
        expect((faqNode?.mainEntity as unknown[]).length).toBeGreaterThanOrEqual(4)
        expect(doc.querySelectorAll('table').length).toBeGreaterThan(0)
        expect(doc.querySelectorAll('.guide-faq__list details').length).toBeGreaterThanOrEqual(4)
      }

      const h1 = doc.querySelector('h1')
      expect(h1?.textContent?.trim().length).toBeGreaterThan(0)
      expect(doc.querySelector('a[href^="/en/match"]')).not.toBeNull()
      expect(doc.querySelectorAll('time').length).toBeGreaterThan(0)
    },
    25_000,
  )

  it('keeps the hub "Verified scholarships" .stat-strip metric aligned with CSC and direct-vs-agencies collections', async () => {
    const [hubElement, cscCollection, directCollection] = await Promise.all([
      CollectionsHubPage({ params: Promise.resolve({ locale: 'en' }) }),
      getCscScholarshipCollection('en', TEST_TODAY),
      getDirectVsAgenciesCollection('en', TEST_TODAY),
    ])

    const doc = new DOMParser().parseFromString(renderToStaticMarkup(hubElement), 'text/html')
    const statCells = [...doc.querySelectorAll('.stat-strip .stat')]
    const scholarshipStat = statCells.find(
      (cell) => cell.querySelector('span')?.textContent?.trim() === 'Verified scholarships',
    )
    expect(scholarshipStat).toBeDefined()
    const renderedValue = Number(scholarshipStat?.querySelector('strong')?.textContent?.replace(/,/g, ''))

    expect(renderedValue).toBe(cscCollection.totalVerifiedScholarships)
    expect(renderedValue).toBe(directCollection.scholarshipsCount)
    expect(renderedValue).toBeGreaterThanOrEqual(43)
  }, 25_000)
})
