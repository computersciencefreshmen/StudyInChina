import { afterEach, expect, it, vi } from 'vitest'
import { parseProgramCatalogFilters } from '@/lib/program-catalog'
import { observeProgramRender, observeProgramRoute } from '@/lib/catalog/program-observations'

afterEach(() => {
  vi.unstubAllEnvs()
  vi.restoreAllMocks()
})

it('counts bounded categories and never logs header values, IDs or queries', () => {
  const info = vi.spyOn(console, 'info').mockImplementation(() => {})
  vi.stubEnv('NODE_ENV', 'production')
  vi.stubEnv('VERCEL_ENV', 'production')
  const headers = new Headers({ authorization: 'secret-header', rsc: '1' })
  const first = parseProgramCatalogFilters({ q: 'secret-text', revision: 'secret-version' })
  const next = parseProgramCatalogFilters({ institution: 'secret-school', page: '7', revision: 'active' })
  for (let i = 0; i < 12; i++) {
    observeProgramRoute('dynamic', headers)
    observeProgramRender(i < 3 ? first : next, 'active')
  }
  expect(info).toHaveBeenCalledTimes(2)
  expect(info).toHaveBeenCalledWith('atlas-list-route-v1', '{"dynamic.rsc":12}')
  expect(info).toHaveBeenCalledWith('atlas-list-render-v1', '{"stale.first.search":3,"current.deep.school":9}')
  expect(JSON.stringify(info.mock.calls)).not.toContain('secret')
})
