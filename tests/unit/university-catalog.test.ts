import { describe, expect, it, vi } from 'vitest'
import type { CatalogRepository } from '@/lib/catalog/types'
import type { DataBundle } from '@/lib/data/types'
import { encodeJsonListCursor } from '@/lib/catalog/list-cursor'
import {
  parseUniversityCatalogFilters,
  queryUniversityCatalogRepository,
  queryUniversitiesByUnifiedProgramCount,
  UNIVERSITY_CATALOG_PAGE_SIZE,
  universityCatalogHref,
  withUnifiedUniversityProgramCounts,
  type UniversityCatalogResult,
} from '@/lib/university-catalog'

function repositoryWithPage(overrides: Record<string, unknown> = {}) {
  const listInstitutions = vi.fn().mockResolvedValue({
    items: [],
    nextCursor: 'cursor-next',
    total: 72,
    facets: { cities: [] },
    release: null,
    ...overrides,
  })
  return {
    listInstitutions,
    repository: { listInstitutions } as unknown as CatalogRepository,
  }
}

describe('repository-backed university catalogue', () => {
  it('overlays actual unified counts without changing filters, order, pagination or other coverage', () => {
    const filters = parseUniversityCatalogFilters({ q: 'science', city: 'beijing', sort: 'programs-desc' })
    const original = { items: [
      { institution: { id: 'university-a' }, programCount: 0, scholarshipCount: 7 },
      { institution: { id: 'university-b' }, programCount: 100, scholarshipCount: 2 },
    ], filters, total: 72, totalExact: true, page: 2, pageCount: 3, pageSize: 24, cityOptions: [] } as unknown as UniversityCatalogResult
    const overlaid = withUnifiedUniversityProgramCounts(original, new Map([['university-a', 12], ['university-b', 0]]))
    expect(overlaid.items.map(item => item.programCount)).toEqual([12, 0])
    expect(overlaid.items.map(item => item.institution.id)).toEqual(['university-a', 'university-b'])
    expect(overlaid.items.map(item => item.scholarshipCount)).toEqual([7, 2])
    expect(overlaid.filters).toBe(filters)
    expect({ ...overlaid, items: [] }).toEqual({ ...original, items: [] })
    expect(original.items.map(item => item.programCount)).toEqual([0, 100])
  })

  it('keeps genuinely missing coverage at zero instead of inventing a positive count', () => {
    const original = { items: [{ institution: { id: 'university-unknown' }, programCount: 88 }] } as unknown as UniversityCatalogResult
    expect(withUnifiedUniversityProgramCounts(original, new Map()).items[0].programCount).toBe(0)
  })
  it('normalizes safe URL filters into the shared taxonomy', () => {
    const filters = parseUniversityCatalogFilters({
      q: 'technology',
      city: 'beijing',
      region: 'north',
      discipline: 'engineering',
      sort: 'programs-desc',
      page: '2',
      cursor: 'cursor-current',
      cursorHistory: '~',
    })

    expect(filters).toMatchObject({
      query: 'technology',
      city: 'beijing',
      region: 'north',
      discipline: 'engineering-technology',
      sort: 'programs-desc',
      page: 2,
      cursor: 'cursor-current',
      cursorHistory: ['~'],
    })
  })

  it('rejects unsupported region, discipline and sort values', () => {
    const filters = parseUniversityCatalogFilters({
      region: 'somewhere',
      discipline: 'drop-table',
      sort: 'random',
    })

    expect(filters.region).toBe('')
    expect(filters.discipline).toBe('')
    expect(filters.sort).toBe('default')
  })

  it('normalizes FTS terms and clears queries the Worker would reject', () => {
    expect(parseUniversityCatalogFilters({ q: '  C++ / data-science  ' }).query)
      .toBe('C data science')
    expect(parseUniversityCatalogFilters({ q: '!!!' }).query).toBe('')
    expect(parseUniversityCatalogFilters({
      q: Array.from({ length: 21 }, (_, index) => `term${index}`).join(' '),
    }).query).toBe('')
  })

  it('serves a locally indexed cursor URL with one Repository request', async () => {
    const { repository, listInstitutions } = repositoryWithPage()
    const cursor = encodeJsonListCursor('institutions', 'test-fingerprint', 3)
    const filters = parseUniversityCatalogFilters({
      q: 'medicine',
      city: 'guangzhou',
      region: 'south',
      discipline: 'medicine-health',
      sort: 'scholarships-desc',
      page: '3',
      cursor,
      cursorHistory: '~,cursor-page-2',
    })

    const result = await queryUniversityCatalogRepository(repository, filters)

    expect(listInstitutions).toHaveBeenCalledTimes(1)
    expect(listInstitutions).toHaveBeenLastCalledWith(expect.objectContaining({
      view: 'directory',
      today: expect.stringMatching(/^\d{4}-\d{2}-\d{2}$/u),
      q: 'medicine',
      city: 'guangzhou',
      region: 'south',
      discipline: 'medicine-health',
      sort: 'scholarships-desc',
      cursor,
      limit: UNIVERSITY_CATALOG_PAGE_SIZE,
    }))
    expect(result.page).toBe(3)
    expect(result.filters.cursorHistory).toEqual(['~', 'cursor-page-2'])
  })

  it('does not replay earlier pages when a bare page number lacks its cursor', async () => {
    const { repository, listInstitutions } = repositoryWithPage()
    const result = await queryUniversityCatalogRepository(
      repository,
      parseUniversityCatalogFilters({ page: '9' }),
    )

    expect(listInstitutions).toHaveBeenCalledTimes(1)
    expect(listInstitutions).toHaveBeenCalledWith(expect.objectContaining({ limit: UNIVERSITY_CATALOG_PAGE_SIZE,
      view: 'directory', today: expect.stringMatching(/^\d{4}-\d{2}-\d{2}$/u) }))
    expect(result.page).toBe(1)
    expect(result.filters.cursorHistory).toEqual([])
  })

  it('preserves all filters and the cursor stack in next and previous links', () => {
    const filters = {
      ...parseUniversityCatalogFilters({
        q: 'normal',
        city: 'beijing',
        region: 'north',
        discipline: 'education',
        sort: 'name',
      }),
      page: 3,
      cursor: 'cursor-page-3',
      cursorHistory: ['~', 'cursor-page-2'],
      nextCursor: 'cursor-page-4',
    }
    const next = new URL(universityCatalogHref('en', filters, 4), 'https://example.test')
    const previous = new URL(universityCatalogHref('en', filters, 2), 'https://example.test')

    expect(Object.fromEntries(next.searchParams)).toEqual({
      q: 'normal',
      city: 'beijing',
      region: 'north',
      discipline: 'education',
      sort: 'name',
      cursor: 'cursor-page-4',
      cursorHistory: '~,cursor-page-2,cursor-page-3',
      page: '4',
    })
    expect(Object.fromEntries(previous.searchParams)).toEqual({
      q: 'normal',
      city: 'beijing',
      region: 'north',
      discipline: 'education',
      sort: 'name',
      cursor: 'cursor-page-2',
      cursorHistory: '~',
      page: '2',
    })
  })
})

describe('global unified university programme ordering', () => {
  const today = '2026-12-03'
  function fixture(): DataBundle {
    const audit = { status: 'verified' as const, verifiedAt: '2026-11-01', reviewAfter: '2027-01-01', sourceIds: [] }
    const universities = Array.from({ length: 31 }, (_, index) => ({ ...audit,
      id: `uni-${index}`, slug: `school-${String(index).padStart(2, '0')}`, name: { en: `School ${index}` },
      cityId: index % 2 ? 'south-city' : 'north-city', region: index % 2 ? 'south' as const : 'north' as const,
      officialUrl: 'https://example.edu', admissionsUrl: null, summary: { en: 'Current summary' }, featured: false,
      rankings: [{ system: 'qs' as const, year: 2027, rankMin: index + 1, rankMax: index + 1,
        rankLabel: String(index + 1), sourceUrl: 'https://example.edu/ranking', checkedAt: '2026-11-01', reviewAfter: '2027-01-01' }],
    }))
    return { sources: [], universities, admissionCycles: [], scholarships: [],
      cities: ['north', 'south'].map(region => ({ ...audit, id: `${region}-city`, slug: `${region}-city`,
        name: { en: `${region} city` }, region: region as 'north' | 'south', province: null, coordinates: null,
        overview: null, climate: null, foodHighlights: [], sights: [] })),
      programs: universities.map((university, index) => ({ ...audit, id: `program-${index}`, slug: `program-${index}`,
        universityId: university.id, name: { en: 'Mechanical Engineering' }, degreeLevel: 'master',
        discipline: 'engineering', teachingLanguages: ['English'], durationMonths: 24,
        programUrl: 'https://example.edu/program', applyUrl: null, languageRequirements: [] })),
    }
  }

  it('sorts all institutions by the displayed count before cutting pages and preserves opaque next/previous links', () => {
    const data = fixture(), counts = new Map(data.universities.map(item => [item.id, 1]))
    counts.set('uni-30', 1000) // Outside the old first page, despite its single official programme.
    const filters = parseUniversityCatalogFilters({ sort: 'programs-desc' })
    const first = queryUniversitiesByUnifiedProgramCount(data, filters, counts, today)
    expect(first.items[0]).toMatchObject({ institution: { id: 'uni-30' }, programCount: 1000 })
    expect(first.total).toBe(31)
    expect(first.items).toHaveLength(24)
    const nextUrl = new URL(universityCatalogHref('en', first.filters, 2), 'https://example.test')
    const second = queryUniversitiesByUnifiedProgramCount(data, parseUniversityCatalogFilters(Object.fromEntries(nextUrl.searchParams)), counts, today)
    expect(second.page).toBe(2)
    expect(second.items).toHaveLength(7)
    expect(second.filters.cursorHistory).toEqual(['~'])
    expect(new Set([...first.items, ...second.items].map(item => item.institution.id)).size).toBe(31)
    const previous = new URL(universityCatalogHref('en', second.filters, 1), 'https://example.test')
    expect(previous.searchParams.has('cursor')).toBe(false)
    expect(data.universities[0].id).toBe('uni-0')
  })

  it('retains school/field/ranking filters and fresh summary semantics', () => {
    const data = fixture()
    data.universities[30] = { ...data.universities[30], status: 'stale' }
    const filters = parseUniversityCatalogFilters({ sort: 'programs-desc', q: 'School 30', city: 'north-city',
      region: 'north', discipline: 'engineering', qsRankMax: '100' })
    const result = queryUniversitiesByUnifiedProgramCount(data, filters, new Map([['uni-30', 900]]), today)
    expect(result.items.map(item => item.institution.id)).toEqual(['uni-30'])
    expect(result.items[0].institution.summary).toBeNull()
    expect(result.items[0].disciplines).toEqual(['engineering-technology'])
    expect(result.cityOptions.map(item => item.value)).toEqual(['north-city'])
  })

  it('resets stale count/date/query generations and bare page numbers without replaying requests', () => {
    const data = fixture(), counts = new Map(data.universities.map(item => [item.id, 1]))
    const filters = parseUniversityCatalogFilters({ sort: 'programs-desc' })
    const first = queryUniversitiesByUnifiedProgramCount(data, filters, counts, today)
    const second = { ...filters, page: 2, cursor: first.filters.nextCursor!, cursorHistory: ['~'] }
    expect(queryUniversitiesByUnifiedProgramCount(data, second, counts, today).page).toBe(2)
    const changed = new Map(counts).set('uni-30', 99)
    expect(queryUniversitiesByUnifiedProgramCount(data, second, changed, today)).toMatchObject({ page: 1, filters: { cursor: '', cursorHistory: [] } })
    expect(queryUniversitiesByUnifiedProgramCount(data, second, counts, '2026-12-04').page).toBe(1)
    expect(queryUniversitiesByUnifiedProgramCount(data, { ...second, region: 'north' }, counts, today).page).toBe(1)
    expect(queryUniversitiesByUnifiedProgramCount(data, { ...filters, page: 9 }, counts, today).page).toBe(1)
    expect(queryUniversitiesByUnifiedProgramCount(data, { ...filters, cursor: 'invalid' }, counts, today).page).toBe(1)
  })

  it('reuses the one page data load for the existing unified-count fetch without requesting a repository page', async () => {
    const data = fixture(), counts = new Map([['uni-30', 900]])
    const getCatalogData = vi.fn().mockResolvedValue(data)
    const getUnifiedUniversityProgramCounts = vi.fn().mockResolvedValue(counts)
    const getCatalogRepository = vi.fn()
    vi.doMock('@/lib/data/load', () => ({ getCatalogData, getData: () => data, getAllData: () => data }))
    vi.doMock('@/lib/unified-programs', () => ({ getUnifiedUniversityProgramCounts }))
    vi.doMock('@/lib/catalog', () => ({ getCatalogRepository }))
    try {
      const { default: Page } = await import('@/app/[locale]/universities/page')
      await Page({ params: Promise.resolve({ locale: 'en' }), searchParams: Promise.resolve({ sort: 'programs-desc' }) })
      expect(getCatalogData).toHaveBeenCalledOnce()
      expect(getUnifiedUniversityProgramCounts).toHaveBeenCalledOnce()
      expect(getUnifiedUniversityProgramCounts).toHaveBeenCalledWith(expect.stringMatching(/^\d{4}-\d{2}-\d{2}$/u), data)
      expect(getCatalogRepository).not.toHaveBeenCalled()
    } finally {
      vi.doUnmock('@/lib/data/load')
      vi.doUnmock('@/lib/unified-programs')
      vi.doUnmock('@/lib/catalog')
    }
  })
})
