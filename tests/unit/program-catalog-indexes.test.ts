import { afterEach, describe, expect, it, vi } from 'vitest'
import * as fields from '@/lib/data/fields'
import { freezeSnapshot } from '@/lib/data/file-snapshot'
import type { DataBundle } from '@/lib/data/types'
import { parseProgramCatalogFilters, selectProgramCatalogItems } from '@/lib/program-catalog'

function directory(): DataBundle {
  const audit = { status: 'verified' as const, verifiedAt: '2026-12-01', reviewAfter: '2027-06-01', sourceIds: [] }
  return {
    programs: [{ ...audit, id: 'biology', slug: 'biology', universityId: 'alpha', name: { en: 'Biology' },
      degreeLevel: 'master', discipline: 'other', teachingLanguages: ['English'], durationMonths: 24,
      programUrl: 'https://example.org/biology', applyUrl: null, languageRequirements: [] }],
    universities: [{ ...audit, id: 'alpha', slug: 'alpha', name: { en: 'Alpha University' }, cityId: 'north',
      region: null, officialUrl: 'https://example.org', admissionsUrl: null, summary: null, featured: false }],
    cities: [{ ...audit, id: 'north', slug: 'north', name: { en: 'North City' }, province: null,
      region: null, coordinates: null, overview: null, climate: null, foodHighlights: [], sights: [] }],
    admissionCycles: [{ ...audit, id: 'fall', programId: 'biology', academicYear: '2027-2028', intake: 'autumn',
      opensOn: '2026-12-15', closesOn: '2027-01-15', dateStatus: 'published', tuitionCny: null, applicationFeeCny: null }],
    scholarships: [], sources: [],
  }
}

const select = (data: DataBundle, params: Record<string, string>, day = '2026-12-31') =>
  selectProgramCatalogItems(data, parseProgramCatalogFilters(params), day)

afterEach(() => vi.restoreAllMocks())

describe('official catalogue indexes', () => {
  it('skips unused keyword work and reuses public text across different searches', () => {
    const data = freezeSnapshot(directory())
    const keywords = vi.spyOn(fields, 'programSearchKeywords')
    expect(select(data, {})).toHaveLength(1)
    expect(select(data, { q: 'biology', city: 'south' })).toHaveLength(0)
    expect(select(data, { q: 'biology', degree: 'bachelor' })).toHaveLength(0)
    expect(keywords).not.toHaveBeenCalled()
    expect(select(data, { q: 'BIOLOGY' })).toHaveLength(1)
    expect(select(data, { q: 'alpha university' })).toHaveLength(1)
    expect(select(data, { q: 'history' })).toHaveLength(0)
    expect(keywords).toHaveBeenCalledTimes(1)
  })

  it('rechecks replacement institution and city names even when a program is reused', () => {
    const data = freezeSnapshot(directory())
    expect(select(data, { q: 'north city' })).toHaveLength(1)
    const moved = freezeSnapshot({ ...data, cities: [{ ...data.cities[0]!, name: { en: 'East City' } }] })
    expect(select(moved, { q: 'north city' })).toHaveLength(0)
    expect(select(moved, { q: 'east city' })).toHaveLength(1)
    const renamed = freezeSnapshot({ ...moved, universities: [{ ...moved.universities[0]!, name: { en: 'Beta' } }] })
    expect(select(renamed, { q: 'alpha' })).toHaveLength(0)
    expect(select(renamed, { q: 'beta' })).toHaveLength(1)
  })

  it('never stores an application state in the cycle index', () => {
    const data = freezeSnapshot(directory())
    expect(select(data, { applicationState: 'open' })).toHaveLength(1)
    expect(select(data, { applicationState: 'open' }, '2027-01-16')).toHaveLength(0)
    expect(select(data, { applicationState: 'closed' }, '2027-01-16')).toHaveLength(1)
  })

  it('reads changes to mutable nested records even inside shallowly frozen containers', () => {
    const data = directory()
    Object.freeze(data.programs[0])
    Object.freeze(data.admissionCycles)
    expect(select(data, { q: 'biology', intake: 'autumn' })).toHaveLength(1)
    data.programs[0]!.name.en = 'Physics'
    data.admissionCycles[0]!.programId = 'other'
    expect(select(data, { q: 'biology' })).toHaveLength(0)
    expect(select(data, { q: 'physics' })).toHaveLength(1)
    expect(select(data, { intake: 'autumn' })).toHaveLength(0)
  })
})
