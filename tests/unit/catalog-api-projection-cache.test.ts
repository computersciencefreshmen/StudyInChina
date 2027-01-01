import { afterEach, describe, expect, it, vi } from 'vitest'
import * as catalog from '@/lib/catalog'
import * as fieldMeta from '@/lib/catalog-api/field-meta'
import { getCurrentCatalogRelease, getDeployedSchoolCoverage, resetCatalogApiRepositoryForTests } from '@/lib/catalog-api/runtime'
import { CatalogApiService, releaseFromBundle } from '@/lib/catalog-api/service'
import * as fieldStore from '@/lib/data/field-verification-store'
import { freezeSnapshot } from '@/lib/data/file-snapshot'
import * as identityStore from '@/lib/data/identity-acceptance-store'
import * as coverage from '@/lib/data/school-program-coverage'
import type { DataBundle } from '@/lib/data/types'

const today = '2026-11-20'
function fixture(): DataBundle {
  const audit = { verifiedAt: today, reviewAfter: '2026-12-01', status: 'verified' as const, sourceIds: ['s2', 's1'] }
  return {
    sources: ['s1', 's2'].map(id => ({ id, url: 'https://example.edu/' + id, title: id, publisher: 'Example',
      language: 'en', kind: 'university', official: true, accessedAt: today })),
    cities: ['a', 'b'].map(id => ({ ...audit, id, slug: id, name: { en: id }, province: null, region: null,
      coordinates: null, overview: null, climate: null, sights: [], foodHighlights: [] })),
    universities: ['a', 'b'].map(id => ({ ...audit, id, slug: id, name: { en: id }, cityId: id, region: null,
      officialUrl: 'https://example.edu', admissionsUrl: null, summary: null, featured: false })),
    programs: [{ ...audit, id: 'p', slug: 'p', name: { en: 'P' }, universityId: 'a', degreeLevel: 'bachelor',
      teachingLanguages: ['English'], discipline: 'science', durationMonths: 48,
      programUrl: 'https://example.edu/p', applyUrl: null, languageRequirements: [] }],
    admissionCycles: [],
    scholarships: [{ ...audit, id: 'award', slug: 'award', name: { en: 'Award' }, providerType: 'university',
      universityIds: ['b', 'b'], programIds: [], deadline: null, applicationUrl: null, summary: null,
      coverage: { tuition: 'full', accommodation: 'unknown', insurance: true, stipendCnyPerMonth: null } }],
  }
}

function mockRuntime() {
  vi.useFakeTimers({ toFake: ['Date'] })
  vi.setSystemTime(new Date(today + 'T15:59:59Z'))
  const repo = new catalog.JsonCatalogRepository()
  vi.spyOn(repo, 'getBundle').mockResolvedValue(freezeSnapshot(fixture()))
  vi.spyOn(catalog, 'createCatalogRepository').mockReturnValue(repo)
  vi.spyOn(fieldStore, 'readFieldVerifications').mockReturnValue(freezeSnapshot([]))
  return vi.spyOn(identityStore, 'readIdentityAcceptances').mockReturnValue(freezeSnapshot([]))
}

afterEach(() => {
  resetCatalogApiRepositoryForTests()
  vi.restoreAllMocks()
  vi.useRealTimers()
})

describe('public API projections', () => {
  it('keeps counts, sort keys and all city facets while projecting evidence for the page only', () => {
    const bundle = freezeSnapshot(fixture())
    const service = new CatalogApiService(bundle, releaseFromBundle(bundle, today), today)
    const metadata = vi.spyOn(fieldMeta, 'fieldMetaMap')
    const query = { sort: 'scholarships-desc' as const, limit: 1 }
    const first = service.listInstitutions(query)
    expect(first.data).toMatchObject([{ id: 'b', programCount: 0, scholarshipCount: 1 }])
    expect(first.meta.total).toBe(2)
    expect(first.meta.facets?.cities?.map(city => city.value)).toEqual(['a', 'b'])
    expect(metadata).toHaveBeenCalled()
    expect(metadata.mock.calls.every(([record]) => record === bundle.universities[1])).toBe(true)
    const second = service.listInstitutions({ ...query, cursor: first.meta.nextCursor! })
    expect(second.data).toMatchObject([{ id: 'a', programCount: 1, scholarshipCount: 0 }])
    expect(second.meta.nextCursor).toBeNull()
    expect(service.listInstitutions({ sort: 'programs-desc', limit: 1 }).data).toEqual(second.data)
  })

  it('keeps the source array order, isolates outgoing links and rechecks mutable sources', () => {
    const { sources, universities } = freezeSnapshot(fixture())
    const ids = universities[0].sourceIds
    const links = fieldMeta.officialSourcesFor(ids, sources)
    expect(links.map(link => link.title)).toEqual(['s1', 's2'])
    links[0].title = 'changed'
    expect(fieldMeta.officialSourcesFor(ids, sources)[0].title).toBe('s1')
    const replacement = fixture().sources
    Object.freeze(replacement)
    expect(fieldMeta.officialSourcesFor(ids, replacement)).toHaveLength(2)
    replacement[0].official = false
    expect(fieldMeta.officialSourcesFor(ids, replacement).map(link => link.title)).toEqual(['s2'])
  })

  it('shares a digest calculation, retries failures and invalidates it at China midnight', async () => {
    mockRuntime()
    const build = vi.spyOn(coverage, 'buildProgramCoverage').mockRejectedValueOnce(new Error('temporary'))
    const batch = () => Array.from({ length: 4 }, () => getDeployedSchoolCoverage())
    const failed = await Promise.allSettled(batch())
    expect(failed.every(item => item.status === 'rejected')).toBe(true)
    expect(build).toHaveBeenCalledTimes(1)
    const [first, second] = await Promise.all(batch())
    expect(first).toEqual(second)
    first.data.coverage.sha256 = 'changed'
    expect(await getDeployedSchoolCoverage()).toEqual(second)
    expect(build).toHaveBeenCalledTimes(2)
    vi.setSystemTime(new Date(today + 'T16:00:00Z'))
    const next = await getDeployedSchoolCoverage()
    expect(next.data.evaluatedForDate).toBe('2026-11-21')
    expect(next.data.directoryRevision).not.toBe(first.data.directoryRevision)
    expect(build).toHaveBeenCalledTimes(3)
  })

  it('shares no mutable release fields and still checks evidence before a hit', async () => {
    const read = mockRuntime()
    const first = await getCurrentCatalogRelease()
    first.data.schoolCoverageCounts!.cohort = 99
    expect((await getCurrentCatalogRelease()).data.schoolCoverageCounts?.cohort).toBe(2)
    read.mockImplementation(() => { throw new Error('invalid receipt') })
    await expect(getCurrentCatalogRelease()).rejects.toThrow('invalid receipt')
    await expect(getDeployedSchoolCoverage()).rejects.toThrow('invalid receipt')
  })
})
