import { expect, it, vi } from 'vitest'
import { createJsonCatalogRepository } from '@/lib/catalog'
import { CatalogRepositoryError, type CatalogRepository } from '@/lib/catalog/types'
import { currentDirectoryPage, encodeJsonListCursor } from '@/lib/catalog/list-cursor'
import { parseUniversityCatalogFilters, queryUniversityCatalogRepository } from '@/lib/university-catalog'
import { parseScholarshipCatalogFilters, queryScholarshipCatalogRepository } from '@/lib/scholarship-catalog'
import { parseProgramCatalogFilters, queryProgramCatalogRepository } from '@/lib/program-catalog'

const oldPage = (resource: 'institutions' | 'programs' | 'scholarships') => ({
  cursor: encodeJsonListCursor(resource, 'older public snapshot', 2),
  cursorHistory: '~', page: '2', q: 'Normal',
})

it('keeps search fields, restarts only the web list and retains strict repository validation', async () => {
  const json = createJsonCatalogRepository()
  const filters = parseUniversityCatalogFilters({ ...oldPage('institutions'), sort: 'name' })
  const list = vi.spyOn(json, 'listInstitutions')
  const result = await queryUniversityCatalogRepository(json, filters)
  expect(list).toHaveBeenCalledTimes(2)
  expect(list.mock.calls[0][0]).toMatchObject({ q: 'Normal', sort: 'name', cursor: filters.cursor })
  expect(list.mock.calls[1][0]).toEqual({ ...list.mock.calls[0][0], cursor: undefined })
  expect(result.items.length).toBeGreaterThan(0)
  expect(result.filters).toMatchObject({ page: 1, cursor: '', cursorHistory: [], query: 'Normal', sort: 'name' })
  await expect(json.listInstitutions(list.mock.calls[0][0])).rejects.toMatchObject({ code: 'INVALID_LIST_CURSOR' })
})

it.each(['programs', 'scholarships'] as const)('retries a stale %s page without its previous cursor stack', async resource => {
  const list = vi.fn().mockRejectedValueOnce(new CatalogRepositoryError('INVALID_LIST_CURSOR', 'old'))
    .mockResolvedValueOnce({ items: [], nextCursor: 'new-token', total: null, facets: { cities: [], universities: [] } })
  const repository = { listPrograms: list, listScholarships: list } as unknown as CatalogRepository
  const query = oldPage(resource)
  const today = '2026-12-27'
  const result = resource === 'programs'
    ? await queryProgramCatalogRepository(repository, parseProgramCatalogFilters(query), today)
    : await queryScholarshipCatalogRepository(repository, parseScholarshipCatalogFilters(query), today)
  expect(list).toHaveBeenCalledTimes(2)
  expect(list.mock.calls[1][0]).toEqual({ ...list.mock.calls[0][0], cursor: undefined })
  expect(result.filters).toMatchObject({ query: 'Normal', cursor: '', cursorHistory: [], page: 1, nextCursor: 'new-token' })
})

it('propagates storage faults, and a first page failure never causes a retry loop', async () => {
  const cursor = oldPage('institutions').cursor
  const stale = new CatalogRepositoryError('INVALID_LIST_CURSOR', 'old')
  const outage = new CatalogRepositoryError('STORAGE_UNAVAILABLE', 'busy')
  const filters = { cursor, cursorHistory: ['~'] }
  const reader = vi.fn().mockRejectedValueOnce(outage)
  await expect(currentDirectoryPage('institutions', filters, reader)).rejects.toBe(outage)
  expect(reader).toHaveBeenCalledTimes(1)
  const empty = vi.fn().mockRejectedValue(stale)
  await expect(currentDirectoryPage('institutions', { ...filters, cursor: '' }, empty)).rejects.toBe(stale)
  expect(empty).toHaveBeenCalledTimes(1)
  const expired = vi.fn().mockRejectedValueOnce(stale).mockRejectedValueOnce(outage)
  await expect(currentDirectoryPage('institutions', filters, expired)).rejects.toBe(outage)
  expect(expired).toHaveBeenCalledTimes(2)
})
