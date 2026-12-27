import { describe, expect, it } from 'vitest'
import admissionCycles from '../../content/data/admission-cycles.json'
import cities from '../../content/data/cities.json'
import programs from '../../content/data/programs.json'
import scholarships from '../../content/data/scholarships.json'
import sources from '../../content/data/sources.json'
import universities from '../../content/data/universities.json'
import { createJsonCatalogRepository } from '@/lib/catalog'
import { getPublicScholarshipEnrichment } from '@/lib/data/scholarship-notices'
import { selectUnifiedOfficialBundle } from '@/lib/data/publication'
import type { DataBundle, Scholarship } from '@/lib/data/types'
import {
  parseScholarshipCatalogFilters,
  queryScholarshipCatalog,
  queryScholarshipCatalogRepository,
  scholarshipCatalogHref,
  selectScholarshipCurrentCycle,
} from '@/lib/scholarship-catalog'

const data = {
  admissionCycles,
  cities,
  programs,
  scholarships,
  sources,
  universities,
} as DataBundle

describe('server-side scholarship catalogue', () => {
  it('returns only one 24-record page and a deterministic legacy current cycle', () => {
    const filters = parseScholarshipCatalogFilters({ page: '1' })
    const result = queryScholarshipCatalog(data, filters, '2026-08-05')

    expect(result.total).toBeGreaterThan(24)
    expect(result.items).toHaveLength(24)
    expect(result.items.every(({ currentCycle, scholarship }) => (
      currentCycle.id === `legacy:${scholarship.id}`
      && currentCycle.scholarshipId === scholarship.id
    ))).toBe(true)
  })

  it('caps internal page-size overrides at 100 records', () => {
    const filters = parseScholarshipCatalogFilters({})
    const result = queryScholarshipCatalog(data, filters, '2026-08-05', 1_000)

    expect(result.pageSize).toBe(100)
    expect(result.items).toHaveLength(100)
  })

  it('filters funding and linked degree levels using explicit structured facts', () => {
    const master = data.programs.find((program) => program.degreeLevel === 'master')!
    const fullTuition: Scholarship = {
      ...data.scholarships[0],
      id: 'test-full-tuition-master',
      slug: 'test-full-tuition-master',
      status: 'verified',
      verifiedAt: '2026-08-01',
      reviewAfter: '2026-09-01',
      deadline: null,
      universityIds: [],
      programIds: [master.id],
      coverage: { tuition: 'full', accommodation: 'unknown', insurance: 'unknown', stipendCnyPerMonth: null },
    }
    const fixture: DataBundle = {
      ...data,
      scholarships: [
        fullTuition,
        { ...fullTuition, id: 'test-partial-tuition', slug: 'test-partial-tuition', coverage: { ...fullTuition.coverage, tuition: 'partial' } },
        { ...fullTuition, id: 'test-stale-full-tuition', slug: 'test-stale-full-tuition', status: 'stale' },
      ],
    }
    const filters = parseScholarshipCatalogFilters({
      degree: 'master',
      funding: 'full-tuition',
    })
    const result = queryScholarshipCatalog(fixture, filters, '2026-08-05', 100)

    expect(result.items.map(({ scholarship }) => scholarship.id)).toEqual([fullTuition.id])
    expect(result.items.every(({ scholarship, programs: linkedPrograms }) => (
      scholarship.coverage.tuition === 'full'
      && linkedPrograms.some((program) => program.degreeLevel === 'master')
    ))).toBe(true)
  })

  it('does not infer missing scholarship cycle facts', () => {
    const scholarship = {
      ...data.scholarships[0],
      deadline: null,
    } as Scholarship
    const cycle = selectScholarshipCurrentCycle(scholarship, '2026-08-05')

    expect(cycle).toMatchObject({
      academicYear: null,
      opensOn: null,
      closesOn: null,
      deadlineState: 'not-announced',
      daysRemaining: null,
      legacy: true,
    })
  })

  it('keeps stale identities browseable without treating masked facts as not announced', () => {
    const staleScholarship = {
      ...data.scholarships[0],
      id: 'test-stale-identity',
      slug: 'test-stale-identity',
      status: 'stale' as const,
      deadline: null,
      coverage: {
        tuition: 'unknown' as const,
        accommodation: 'unknown' as const,
        insurance: 'unknown' as const,
        stipendCnyPerMonth: null,
      },
    }
    const fixture = { ...data, scholarships: [staleScholarship] }

    expect(queryScholarshipCatalog(fixture, parseScholarshipCatalogFilters({}), '2026-08-25').total).toBe(1)
    expect(queryScholarshipCatalog(fixture, parseScholarshipCatalogFilters({ deadline: 'not-announced' }), '2026-08-25').total).toBe(0)
    expect(queryScholarshipCatalog(fixture, parseScholarshipCatalogFilters({ funding: 'full-tuition' }), '2026-08-25').total).toBe(0)
  })

  it('preserves shareable filters while changing pages', () => {
    const filters = parseScholarshipCatalogFilters({
      q: 'government',
      institution: 'peking-university',
      degree: 'doctorate',
      funding: 'stipend',
      deadline: 'future',
      sort: 'deadline',
    })
    const href = scholarshipCatalogHref('en', filters, 2)

    expect(href).toContain('/en/scholarships?')
    expect(href).toContain('q=government')
    expect(href).toContain('institution=peking-university')
    expect(href).toContain('degree=doctorate')
    expect(href).toContain('funding=stipend')
    expect(href).toContain('deadline=future')
    expect(href).toContain('sort=deadline')
    expect(href).toContain('page=2')
  })

  it('uses cursor links for adjacent repository pages without replaying earlier pages', () => {
    const filters = {
      ...parseScholarshipCatalogFilters({
        q: 'government',
        page: '2',
        cursor: 'page-2-cursor',
        cursorHistory: '~',
      }),
      nextCursor: 'page-3-cursor',
    }

    const next = new URL(scholarshipCatalogHref('en', filters, 3), 'https://example.test')
    expect(next.searchParams.get('page')).toBe('3')
    expect(next.searchParams.get('cursor')).toBe('page-3-cursor')
    expect(next.searchParams.get('cursorHistory')).toBe('~,page-2-cursor')

    const previous = new URL(scholarshipCatalogHref('en', filters, 1), 'https://example.test')
    expect(previous.searchParams.get('page')).toBeNull()
    expect(previous.searchParams.get('cursor')).toBeNull()
    expect(previous.searchParams.get('cursorHistory')).toBeNull()
  })

  it('rejects unsupported filter values instead of passing them to queries', () => {
    const filters = parseScholarshipCatalogFilters({
      degree: 'invalid',
      funding: 'drop-table',
      deadline: 'someday',
      sort: 'random',
    })

    expect(filters.degree).toBe('')
    expect(filters.funding).toBe('')
    expect(filters.deadline).toBe('')
    expect(filters.sort).toBe('default')
  })

  it('keeps new notices out of historical results while retaining prior published dates', () => {
    const today = '2026-12-19'
    const unified = selectUnifiedOfficialBundle(data, today)
    const filters = parseScholarshipCatalogFilters({ deadline: 'future', sort: 'deadline' })
    const snapshot = queryScholarshipCatalog(unified, filters, today, 100)
    const slugs = snapshot.items.map(({ scholarship }) => scholarship.slug)
    expect(slugs).toContain('exp-csc-yes-china')
    expect(slugs).not.toContain('exp-uni-985a-xmu-csc-high-level-postgrad')
    expect(getPublicScholarshipEnrichment('schol-prov2027-shanghai-university-of-sport', today)).toBeNull()
  })

  it('merges expanded scholarships and filters/sorts across enriched degree, funding, and deadline fields', () => {
    const today = '2026-12-27'
    const unified = selectUnifiedOfficialBundle(data, today)

    const all = queryScholarshipCatalog(unified, parseScholarshipCatalogFilters({}), today, 100)
    expect(all.total).toBeGreaterThanOrEqual(490)
    expect(all.universityOptions.some((option) => option.value === 'hong-kong-polytechnic-university')).toBe(true)

    const doctorate = queryScholarshipCatalog(unified, parseScholarshipCatalogFilters({ degree: 'doctorate' }), today, 100)
    expect(doctorate.total).toBeGreaterThan(200)

    const language = queryScholarshipCatalog(unified, parseScholarshipCatalogFilters({ degree: 'language' }), today, 100)
    expect(language.total).toBeGreaterThan(50)

    const stipend = queryScholarshipCatalog(unified, parseScholarshipCatalogFilters({ funding: 'stipend', sort: 'stipend-desc' }), today, 100)
    expect(stipend.total).toBeGreaterThan(150)
    const stipends = stipend.items.map(({ scholarship }) => (
      scholarship.coverage.stipendCnyPerMonth ?? getPublicScholarshipEnrichment(scholarship.slug, today)?.stipendCnyPerMonth ?? 0
    ))
    for (let i = 1; i < stipends.length; i++) {
      expect(stipends[i]!).toBeLessThanOrEqual(stipends[i - 1]!)
    }

    const futureDeadlines = queryScholarshipCatalog(unified, parseScholarshipCatalogFilters({ deadline: 'future', sort: 'deadline' }), today, 100)
    expect(futureDeadlines.total).toBeGreaterThanOrEqual(5)
    expect(futureDeadlines.items.map(({ scholarship }) => scholarship.slug)).toContain('exp-uni-985a-xmu-csc-high-level-postgrad')
    expect(futureDeadlines.items.every(({ currentCycle }) => (
      currentCycle.deadline !== null && currentCycle.deadline >= today
    ))).toBe(true)
  })

  it('queries unified + expanded scholarships through the JSON repository with cursor pagination', async () => {
    const today = '2026-12-19'
    const repository = createJsonCatalogRepository()
    const page1 = await queryScholarshipCatalogRepository(repository, parseScholarshipCatalogFilters({}), today)
    expect(page1.total).toBeGreaterThanOrEqual(490)
    expect(page1.items).toHaveLength(24)
    expect(page1.filters.nextCursor).toBeTruthy()

    const page2 = await queryScholarshipCatalogRepository(
      repository,
      parseScholarshipCatalogFilters({
        page: '2',
        cursor: page1.filters.nextCursor,
        cursorHistory: '~',
      }),
      today,
    )
    expect(page2.page).toBe(2)
    expect(page2.items).toHaveLength(24)
    expect(page2.filters.cursorHistory).toEqual(['~'])
    const page1Slugs = new Set(page1.items.map(({ scholarship }) => scholarship.slug))
    expect(page2.items.some(({ scholarship }) => page1Slugs.has(scholarship.slug))).toBe(false)
  })
})
