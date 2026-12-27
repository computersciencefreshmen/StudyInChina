import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import sitemap from '@/app/sitemap'
import { getTodayDate } from '@/lib/data/freshness'
import { getUnifiedCatalogData } from '@/lib/data/load'
import { getMergedCatalogScholarships } from '@/lib/data/scholarship-expanded-catalog'
import { applicationCases } from '@/lib/cases/catalog'
import { caseSitemapPaths } from '@/lib/cases/discovery'
import {
  isIndexableCity,
  isIndexableProgram,
  isIndexableScholarship,
} from '@/lib/seo/indexability'

beforeEach(() => {
  // Sitemap membership is evaluated against a fixed evidence snapshot day.
  vi.useFakeTimers({ toFake: ['Date'] })
  vi.setSystemTime(new Date('2026-10-28T04:00:00Z'))
})
afterEach(() => vi.useRealTimers())

describe('localized sitemap', () => {
  it('lists example details only between review and expiry, inclusive', () => {
    for (const item of applicationCases) {
      const hasPath = (day: string) => caseSitemapPaths(day).some(entry => entry.path === `cases/${item.slug}`)
      const shift = (date: string, days: number) => new Date(Date.parse(date) + days * 86_400_000).toISOString().slice(0, 10)
      expect(hasPath(shift(item.reviewed, -1))).toBe(false)
      expect(hasPath(item.reviewed)).toBe(true)
      expect(hasPath(item.validThrough)).toBe(true)
      expect(hasPath(shift(item.validThrough, 1))).toBe(false)
    }
  })

  it('indexes the three fully translated locales and excludes beta and preview locales', async () => {
    vi.setSystemTime(new Date('2026-12-27T04:00:00Z'))
    const entries = await sitemap()
    const paths = entries.map((entry) => new URL(entry.url).pathname)

    for (const locale of ['en', 'zh', 'ru']) {
      expect(paths).toContain(`/${locale}`)
      expect(paths).toContain(`/${locale}/match`)
      expect(paths).toContain(`/${locale}/pricing`)
      expect(paths).toContain(`/${locale}/terms`)
      expect(paths).toContain(`/${locale}/cases`)
      for (const item of applicationCases) {
        expect(paths).toContain(`/${locale}/cases/${item.slug}`)
      }
    }
    expect(paths.some((path) => ['de', 'fr', 'es'].some((locale) => path === `/${locale}` || path.startsWith(`/${locale}/`)))).toBe(false)
    expect(paths.some((path) => path === '/pt' || path.startsWith('/pt/'))).toBe(false)
    expect(paths.some((path) => path === '/ar' || path.startsWith('/ar/'))).toBe(false)
    expect(paths.some((path) => path.endsWith('/favorites'))).toBe(false)

    const englishPrograms = entries.find((entry) => new URL(entry.url).pathname === '/en/programs')
    expect(Object.keys(englishPrograms?.alternates?.languages || {}).sort()).toEqual(['en', 'ru', 'zh'])
  }, 15_000)

  it('keeps thin records accessible but excludes them from discovery feeds', async () => {
    const today = getTodayDate()
    const data = await getUnifiedCatalogData(today)
    const paths = (await sitemap()).map((entry) => new URL(entry.url).pathname)
    const detailCount = (segment: string) => paths.filter((path) => (
      new RegExp(`^/(en|zh|ru)/${segment}/[^/]+$`).test(path)
    )).length

    const indexablePrograms = data.programs.filter((program) => (
      isIndexableProgram(program, data.admissionCycles, today)
    )).length
    const indexableScholarships = getMergedCatalogScholarships(data.scholarships).filter(item => isIndexableScholarship(item, today)).length
    const indexableCities = data.cities.filter((city) => (
      isIndexableCity(city, data.universities)
    )).length

    expect(detailCount('programs')).toBe(indexablePrograms * 3)
    expect(detailCount('scholarships')).toBe(indexableScholarships * 3)
    expect(detailCount('cities')).toBe(indexableCities * 3)
    expect(indexablePrograms).toBeLessThan(data.programs.length)
  }, 15_000)
})
