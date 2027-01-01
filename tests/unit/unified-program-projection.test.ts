import { beforeEach, describe, expect, it, vi } from 'vitest'
import type { DataBundle } from '@/lib/data/types'
import type { ThirdPartyProgram } from '@/lib/third-party-programs'
import { freezeSnapshot } from '@/lib/data/file-snapshot'
import { getCatalogData } from '@/lib/data/load'
import { getProgramFeedIndex, getProgramFeedRecord } from '@/lib/program-feed'
import { combineProgramRecords, programForConsultation, queryUnifiedPrograms, resolveUnifiedProgram } from '@/lib/unified-programs'
import { parseProgramCatalogFilters } from '@/lib/program-catalog'
import { projectionForProgram } from '@/lib/catalog/unified-program-projection'
import * as sorting from '@/lib/catalog/unified-program-sorting'
import * as format from '@/lib/data/format'
import { CatalogRepositoryError, ProgramFeedTransportError } from '@/lib/catalog/types'

vi.mock('@/lib/data/load', () => ({ getCatalogData: vi.fn() }))
vi.mock('@/lib/program-feed', () => ({ getProgramFeedIndex: vi.fn(), getProgramFeedRecord: vi.fn() }))

const today = '2026-11-23'
function directory(): DataBundle {
  return { programs: [], universities: [], cities: [], sources: [], scholarships: [], admissionCycles: [] }
}
function record(id = 'source-a'): ThirdPartyProgram {
  return { id, sourceId: id, schoolId: 'source-school', schoolName: 'Source University', provider: 'CUCAS',
    name: 'History', sourceUrl: `https://example.cucas.cn/${id}`, fetchedAt: '2026-11-23T00:00:00Z',
    status: 'extracted', official: false, admissionYear: null,
    fields: { degree: 'Bachelor', language: 'English', duration: '4 Years', tuition: 'CNY 20000', startDate: '2027-09-01', deadline: '2027-07-01' } }
}
beforeEach(() => vi.resetAllMocks())

describe('bounded unified programme projection', () => {
  it('uses one school on cold detail visits and switches to the complete projection after a list read', () => {
    const data = freezeSnapshot(directory())
    const rows = [
      record('first'),
      { ...record('alias'), schoolName: 'SOURCE-UNIVERSITY' },
      { ...record('second'), schoolName: 'University B', schoolId: 'b' },
    ]
    const group = projectionForProgram(data, rows, today, 'v1', 'first')!
    expect(group.items).toHaveLength(1)
    expect(group.aliases.get('first')).toBe('alias')
    expect(group.items[0].sources).toHaveLength(2)
    expect(projectionForProgram(data, rows, today, 'v1', 'alias')).toBe(group)
    expect(projectionForProgram(data, rows, today, 'v1', 'absent')).toBeUndefined()
    expect(projectionForProgram(data, rows, '2026-11-24', 'v2', 'first')).not.toBe(group)
    const other = projectionForProgram(data, rows, today, 'v1', 'second')!
    const full = combineProgramRecords(data, rows, today, 'v1')
    expect(full.items).toHaveLength(2)
    expect(full.bySlug.get('alias')).toEqual(group.items[0])
    expect(full.bySlug.get('second')).toEqual(other.items[0])
    expect(projectionForProgram(data, rows, today, 'v1', 'alias')).toBe(full)
    expect(projectionForProgram(data, [rows[2]], today, 'v3', 'alias')).toBeUndefined()
  })

  it('shares published search text across different queries until the source generation changes', async () => {
    const data = freezeSnapshot(directory())
    const feed = { programs: [record()], revision: 'a', generatedAt: '2026-11-23T00:00:00Z',
      summary: { capturedCount: 1, schoolCount: 1, sourceCount: 1 } }
    const index = vi.mocked(getProgramFeedIndex).mockResolvedValue(feed)
    const translation = vi.spyOn(format, 'findReviewedProgramTranslation')
    const search = (q: string) => queryUnifiedPrograms(parseProgramCatalogFilters({ q }), today, data)
    try {
      expect((await search('HISTORY')).total).toBe(1)
      const firstReads = translation.mock.calls.length
      expect(firstReads).toBeGreaterThan(0)
      expect((await search('biology')).total).toBe(0)
      expect((await search('source university')).total).toBe(1)
      expect(translation).toHaveBeenCalledTimes(firstReads)
      index.mockResolvedValue({ ...feed, revision: 'b', programs: [{ ...record(), name: 'Biology' }] })
      expect((await search('history')).total).toBe(0)
      expect((await search('biology')).total).toBe(1)
      expect(translation.mock.calls.length).toBeGreaterThan(firstReads)
    } finally { translation.mockRestore() }
  })

  it('reuses public pages by projection, isolates callers and drops pages on same-day feed updates', async () => {
    const data = freezeSnapshot(directory())
    const feed = { programs: [record()], revision: 'a', generatedAt: '2026-11-23T00:00:00Z',
      summary: { capturedCount: 1, schoolCount: 1, sourceCount: 1 } }
    const index = vi.mocked(getProgramFeedIndex).mockResolvedValue(feed)
    const sort = vi.spyOn(sorting, 'sortUnifiedMatches')
    const query = (params = {}, day = today) => queryUnifiedPrograms(parseProgramCatalogFilters(params), day, data)
    try {
      const first = await query()
      first.items.length = 0
      expect((await query()).items).toHaveLength(1)
      expect(sort).toHaveBeenCalledTimes(1)
      expect((await query({ degree: 'master' })).total).toBe(0)
      expect(sort).toHaveBeenCalledTimes(2)
      index.mockResolvedValue({ ...feed, revision: 'b', programs: [] })
      const changed = await query()
      expect(changed.total).toBe(0)
      expect(changed.revision).not.toBe(first.revision)
      expect((await query({}, '2026-11-24')).revision).not.toBe(changed.revision)
      expect(sort).toHaveBeenCalledTimes(4)
    } finally { sort.mockRestore() }
  })

  it('skips arbitrary inputs, shares order across pages and bounds the retained filter sets', async () => {
    const data = freezeSnapshot(directory())
    vi.mocked(getProgramFeedIndex).mockResolvedValue({ programs: [record()], revision: 'a', generatedAt: '2026-11-23T00:00:00Z',
      summary: { capturedCount: 1, schoolCount: 1, sourceCount: 1 } })
    const sort = vi.spyOn(sorting, 'sortUnifiedMatches')
    const query = (params: Record<string, string>) => queryUnifiedPrograms(parseProgramCatalogFilters(params), today, data)
    try {
      for (const key of ['q', 'institution', 'city']) {
        sort.mockClear()
        await query({ [key]: 'untrusted' })
        await query({ [key]: 'untrusted' })
        expect(sort).toHaveBeenCalledTimes(2)
      }
      sort.mockClear()
      const first = await query({})
      for (const key of ['cursor', 'cursorHistory', 'revision']) {
        const result = await query({ [key]: 'untrusted' })
        expect(result).toEqual(first)
        expect(JSON.stringify(result)).not.toContain('untrusted')
      }
      for (let i = 1; i <= 17; i++) await query({ page: String(i), partialPage: String(i), revision: first.revision })
      expect(sort).toHaveBeenCalledTimes(1)
      const degrees = ['master', 'bachelor', 'doctorate', 'language']
      const orders = ['default', 'name', 'tuition-asc', 'deadline']
      for (const language of ['', 'English', 'Chinese', 'Bilingual']) {
        for (const degree of degrees) {
          for (const sort of orders) await query({ degree, sort, language })
        }
        if (!language) {
          await query({ page: '2', revision: 'outdated' })
          expect(sort).toHaveBeenCalledTimes(17)
        }
      }
      expect(sort).toHaveBeenCalledTimes(65)
      await query({ page: '1' }) // accessed again after the first 16
      expect(sort).toHaveBeenCalledTimes(65)
      await query({ degree: 'master' }) // least recently used
      expect(sort).toHaveBeenCalledTimes(66)
    } finally { sort.mockRestore() }
  })

  it('keeps only reset slices across stale links and invalidates them with the public projection', async () => {
    const data = freezeSnapshot(directory())
    const programs = Array.from({ length: 58 }, (_, i) => ({
      ...record(`program-${i}`), name: `Course ${i}`, ...(i >= 30 ? { fields: { language: 'English' } } : {}),
    }))
    const feed = { programs, revision: 'a', generatedAt: '2026-11-23T00:00:00Z',
      summary: { capturedCount: programs.length, schoolCount: 1, sourceCount: 1 } }
    const index = vi.mocked(getProgramFeedIndex).mockResolvedValue(feed)
    const sort = vi.spyOn(sorting, 'sortUnifiedMatches')
    const query = (params = {}) => queryUnifiedPrograms(parseProgramCatalogFilters({ degree: 'bachelor', ...params }), today, data)
    try {
      const first = await query({ revision: 'old', page: '2', partialPage: '2' })
      expect(first).toMatchObject({ page: 1, partialPage: 1, total: 30, partialTotal: 28 })
      const expected = structuredClone(first)
      first.items.length = first.partialItems.length = first.universityOptions.length = 0
      expect(await query({ revision: 'older', page: '42', cursorHistory: 'old' })).toEqual(expected)
      expect(sort).toHaveBeenCalledTimes(1)
      expect((await query({ revision: first.revision, page: '2', partialPage: '2' })).items).toHaveLength(6)
      expect(await query()).toEqual(expected)
      expect(sort).toHaveBeenCalledTimes(2)
      index.mockResolvedValue({ ...feed, programs: [], revision: 'b' })
      expect((await query({ revision: 'old' })).total).toBe(0)
      expect(sort).toHaveBeenCalledTimes(3)
    } finally { sort.mockRestore() }
  })

  it('shares known school filters and preserves legacy menu options on reset and live pages', async () => {
    const data = freezeSnapshot({ ...directory(), universities: [{
      id: 'verified-school', slug: 'verified-slug', name: { en: 'Source University' }, cityId: 'city',
      region: null, officialUrl: 'https://example.edu', admissionsUrl: null, summary: null, featured: false,
      status: 'verified' as const, verifiedAt: today, reviewAfter: '2027-11-23', sourceIds: ['official'],
    }] })
    const programs = Array.from({ length: 26 }, (_, i) => ({ ...record('course-' + i), name: 'History ' + i }))
    const feed = { programs, revision: 'a', generatedAt: '2026-11-23T00:00:00Z',
      summary: { capturedCount: programs.length, schoolCount: 1, sourceCount: 1 } }
    const index = vi.mocked(getProgramFeedIndex).mockResolvedValue(feed)
    const sort = vi.spyOn(sorting, 'sortUnifiedMatches')
    const query = (institution: string, extra = {}) => queryUnifiedPrograms(
      parseProgramCatalogFilters({ institution, ...extra }), today, data)
    try {
      for (const institution of ['source-school', 'verified-school', 'verified-slug', 'source university']) {
        sort.mockClear()
        const first = await query(institution, { revision: 'old', page: '3' })
        expect(first).toMatchObject({ page: 1, total: 26, filters: { institution } })
        expect(first.universityOptions.map(o => o.value)).toEqual(
          institution === 'source-school' ? ['verified-slug', 'source-school'] : ['verified-slug'])
        const expected = structuredClone(first)
        first.universityOptions[0].name.en = 'corrupted'
        first.items.length = 0
        expect(await query(institution, { revision: 'older', page: '88' })).toEqual(expected)
        expect(sort).toHaveBeenCalledTimes(1)
        expect((await query(institution, { page: '2', revision: first.revision })).items).toHaveLength(2)
        expect(await query(institution)).toEqual(expected)
        expect(sort).toHaveBeenCalledTimes(2)
      }
      for (const extra of [{ q: 'history' }, { city: 'city' }]) {
        sort.mockClear()
        await query('source-school', extra)
        await query('source-school', extra)
        expect(sort).toHaveBeenCalledTimes(2)
      }
      // The new projection no longer publishes this school, so its ID is no
      // longer eligible for either the reset-page or live filter cache.
      index.mockResolvedValue({ ...feed, revision: 'b', programs: [] })
      sort.mockClear()
      for (const revision of ['old', 'old', '', '']) {
        expect((await query('source-school', { revision })).universityOptions).toEqual([])
      }
      expect(sort).toHaveBeenCalledTimes(4)
    } finally { sort.mockRestore() }
  })

  it('slices exact and partial matches independently and isolates visible rows across requests', async () => {
    const data = freezeSnapshot(directory())
    const programs = Array.from({ length: 58 }, (_, i) => ({
      ...record(`program-${i}`), name: `Course ${i}`, ...(i >= 30 ? { fields: { language: 'English' } } : {}),
    }))
    vi.mocked(getProgramFeedIndex).mockResolvedValue({ programs, revision: 'a', generatedAt: '2026-11-23T00:00:00Z',
      summary: { capturedCount: programs.length, schoolCount: 1, sourceCount: 1 } })
    const query = (params = {}) => queryUnifiedPrograms(parseProgramCatalogFilters({ degree: 'bachelor', ...params }), today, data)
    const first = await query()
    expect(first).toMatchObject({ total: 30, partialTotal: 28, page: 1, partialPage: 1 })
    const next = await query({ page: '2', partialPage: '2', revision: first.revision })
    expect(next.items).toHaveLength(6)
    expect(next.partialItems).toHaveLength(4)
    expect(next.filters).toMatchObject({ page: 2, partialPage: 2 })
    expect(next.items.some(item => first.items.some(other => JSON.stringify(item) === JSON.stringify(other)))).toBe(false)
    const partialOnly = await query({ partialPage: '2' })
    expect(partialOnly.items).toEqual(first.items)
    expect(partialOnly.partialItems).toEqual(next.partialItems)
    next.universityOptions.length = 0
    next.items.length = 0
    const again = await query({ page: '99999' })
    expect(again.items).toHaveLength(6)
    expect(again.universityOptions).toEqual(first.universityOptions)
    expect(again.partialItems).toEqual(first.partialItems)
    const stale = await query({ page: '2', partialPage: '2', revision: 'old' })
    expect(stale).toEqual(first)
    expect(await query({ page: '2', partialPage: '2', cursor: 'old' })).toEqual(first)
    expect((await query({ institution: 'source-school' })).universityOptions.map(o => o.value)).toContain('source-school')
    expect((await query({ q: 'course' })).universityOptions).toEqual(first.universityOptions)
  })

  it('keeps the last label when a legacy ID collides with another published school option', async () => {
    const data = freezeSnapshot(directory())
    const programs = [
      { ...record('course-b'), schoolId: 'alias' },
      { ...record('course-c'), schoolId: 'other', schoolName: 'Alias' },
    ]
    const feed = { programs, revision: 'a', generatedAt: '2026-11-23T00:00:00Z',
      summary: { capturedCount: 2, schoolCount: 2, sourceCount: 2 } }
    const index = vi.mocked(getProgramFeedIndex).mockResolvedValue(feed)
    const labels = async (institution = '') => {
      const filters = parseProgramCatalogFilters({ institution, revision: 'old' })
      const page = await queryUnifiedPrograms(filters, today, data)
      return page.universityOptions.map(option => [option.value, option.name.en])
    }
    const canonical = [['alias', 'Alias'], ['source university', 'Source University']]
    expect(await labels('alias')).toEqual(canonical)
    index.mockResolvedValue({ ...feed, revision: 'b', programs: [
      programs[0], { ...programs[1], id: 'course-a' },
    ] })
    expect(await labels('alias')).toEqual([['alias', 'Source University'], ['source university', 'Source University']])
    expect(await labels()).toEqual(canonical)
  })

  it('reuses only the same immutable directory, feed array, revision and day', () => {
    const data = freezeSnapshot(directory()), rows = [record()]
    const first = combineProgramRecords(data, rows, today, 'revision-a')
    expect(combineProgramRecords(data, rows, today, 'revision-a')).toBe(first)
    expect(Object.isFrozen(first.items)).toBe(true)
    expect(combineProgramRecords(data, rows, '2026-11-24', 'revision-a')).not.toBe(first)
    const changedRevision = combineProgramRecords(data, rows, today, 'revision-b')
    expect(changedRevision).not.toBe(first)
    const replacedFeed = combineProgramRecords(data, [record('source-new')], today, 'revision-b')
    expect([...replacedFeed.aliases.keys()]).toEqual(['source-new'])
    expect(combineProgramRecords(freezeSnapshot(directory()), rows, today, 'revision-a')).not.toBe(first)
    expect(() => combineProgramRecords(null as unknown as DataBundle, rows, today, 'revision-a')).toThrow()
  })

  it('never caches mutable injected data or shares one directory object with another', () => {
    const data = directory(), rows = [record()]
    const first = combineProgramRecords(data, rows, today, 'same-revision')
    rows[0].name = 'Updated source title'
    const second = combineProgramRecords(data, rows, today, 'same-revision')
    expect(second).not.toBe(first)
    expect('collected' in second.items[0] && second.items[0].collected.name).toBe('Updated source title')
    const other = freezeSnapshot(directory())
    expect(combineProgramRecords(other, [], today, 'same-revision').items).toEqual([])
    expect(combineProgramRecords(data, rows, today, 'same-revision').items).toHaveLength(1)
  })

  it('keeps the original first-match slug lookup when identities collide', () => {
    const result = combineProgramRecords(freezeSnapshot(directory()), [record(), { ...record(), name: 'Another offering' }], today, 'collision')
    expect(result.items).toHaveLength(2)
    expect(result.bySlug.get('source-a')).toBe(result.items[0])
  })

  it('keeps published navigation during a transport outage but never trusts invalid, stale or missing details', async () => {
    const data = freezeSnapshot(directory()), rows = [record(), record('source-b')]
    const feed = { programs: rows, revision: 'active', generatedAt: '2026-11-23T00:00:00Z',
      summary: { capturedCount: 2, schoolCount: 1, sourceCount: 1 } }
    const index = vi.mocked(getProgramFeedIndex).mockResolvedValue(feed)
    const failure = new CatalogRepositoryError('PROGRAM_DETAIL_UNAVAILABLE', 'network',
      { cause: new ProgramFeedTransportError('transport') })
    const detail = vi.mocked(getProgramFeedRecord).mockRejectedValue(failure)
    const page = () => resolveUnifiedProgram('source-b', today, data, { allowSummary: true })
    await expect(resolveUnifiedProgram('source-b', today, data)).rejects.toThrow('network')
    const summary = await page()
    expect(summary?.canonical).toBe('source-a')
    expect(summary?.item).toMatchObject({ detailState: 'summary', collected: { name: 'History' } })
    if (!summary || !('collected' in summary.item)) throw Error('missing public summary')
    expect(summary.item.collected.fields).toEqual({ degree: 'Bachelor', language: 'English' })
    expect(summary.item.sources).toEqual([summary.item.collected])
    expect(summary.item.sourceDeclared).toBeUndefined()
    expect(summary.item.scholarshipLinkage).toBeUndefined()
    index.mockResolvedValueOnce(feed).mockResolvedValueOnce({ ...feed, revision: 'changed' })
    await expect(page()).rejects.toThrow('network')
    detail.mockRejectedValueOnce(new CatalogRepositoryError('PROGRAM_DETAIL_UNAVAILABLE', 'integrity'))
    await expect(page()).rejects.toThrow('integrity')
    detail.mockResolvedValueOnce(undefined)
    expect(await page()).toBeUndefined()
    detail.mockResolvedValueOnce(rows[0])
    expect((await page())?.item).not.toHaveProperty('detailState')
  })

  it('keeps alias detail resolution while rejecting unavailable new inputs instead of using cached results', async () => {
    const data = freezeSnapshot(directory()), rows = [record(), record('source-b')]
    vi.mocked(getCatalogData).mockResolvedValue(data)
    vi.mocked(getProgramFeedIndex).mockResolvedValue({ programs: rows, revision: 'feed-a', generatedAt: '2026-11-23T00:00:00Z',
      summary: { capturedCount: 2, schoolCount: 1, sourceCount: 1 } })
    vi.mocked(getProgramFeedRecord).mockResolvedValue(rows[0])
    const list = await queryUnifiedPrograms(parseProgramCatalogFilters({}), today)
    expect(list.total).toBe(1)
    vi.mocked(getProgramFeedRecord).mockClear()
    expect(await programForConsultation('source-b', today)).toMatchObject({ collected: { id: 'source-a' } })
    expect(await programForConsultation('unknown', today)).toBeUndefined()
    expect(getProgramFeedRecord).not.toHaveBeenCalled()
    const detail = await resolveUnifiedProgram('source-b', today)
    expect(detail?.canonical).toBe('source-a')
    expect(detail?.revision).toBe(list.revision)
    expect(getProgramFeedRecord).toHaveBeenCalledWith('source-a')
    vi.mocked(getProgramFeedIndex).mockRejectedValue(new Error('feed unavailable'))
    await expect(queryUnifiedPrograms(parseProgramCatalogFilters({}), today)).rejects.toThrow('feed unavailable')
    await expect(resolveUnifiedProgram('source-b', today)).rejects.toThrow('feed unavailable')
    vi.mocked(getCatalogData).mockRejectedValue(new Error('directory unavailable'))
    await expect(queryUnifiedPrograms(parseProgramCatalogFilters({}), today)).rejects.toThrow()
  })
})
