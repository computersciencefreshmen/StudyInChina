import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import MatchPage, { generateMetadata } from '@/app/[locale]/match/page'
import { publicMatchCounts } from '@/app/[locale]/match/public-match-counts'

const mocks = vi.hoisted(() => ({
  today: '2027-01-02',
  connection: vi.fn(),
  cache: vi.fn(),
  feed: vi.fn(),
  data: vi.fn(),
  catalog: vi.fn(),
  merge: vi.fn(),
  configured: vi.fn(),
}))
vi.mock('next/cache', () => ({ unstable_cache: mocks.cache }))
vi.mock('next/server', () => ({ connection: mocks.connection }))
vi.mock('@/components/features/StudentMatch', () => ({ StudentMatch: () => null }))
vi.mock('@/lib/student-account', () => ({ studentWorkspaceConfigured: mocks.configured }))
vi.mock('@/lib/billing/availability', () => ({
  evaluationConfigured: () => false,
  salesMode: () => 'live',
  evaluationOnSale: (_mode: string, count: number) => count > 0,
}))
vi.mock('@/lib/data/freshness', () => ({ getTodayDate: () => mocks.today }))
vi.mock('@/lib/data/load', () => ({ getUnifiedCatalogData: mocks.data }))
vi.mock('@/lib/program-feed', () => ({ getProgramFeedIndex: mocks.feed }))
vi.mock('@/lib/billing/evaluation-catalog', () => ({ getEvaluationCatalog: mocks.catalog }))
vi.mock('@/lib/unified-programs', () => ({ combineProgramRecords: mocks.merge, unifiedCatalogRevision: () => 'unified' }))

const live = { revision: 'a'.repeat(64), programs: Object.freeze([{ id: 'lead' }]) }
const counts = { activeCycles: 3, activePrograms: 2, activeUniversities: 2, fullCatalogTotal: 21, evaluatedTotal: 19 }
let deployment = 0

beforeEach(() => {
  vi.resetAllMocks()
  vi.stubEnv('VERCEL_ENV', 'production')
  vi.stubEnv('VERCEL_DEPLOYMENT_ID', 'dpl_test_' + ++deployment)
  vi.stubEnv('CATALOG_BACKEND', 'json')
  mocks.today = '2027-01-02'
  mocks.cache.mockImplementation(callback => callback)
  mocks.feed.mockResolvedValue(live)
  mocks.data.mockResolvedValue({ universities: [{ slug: 'campus', name: { en: 'Example University' } }] })
  mocks.catalog.mockResolvedValue({ byCycle: new Map([
    ['spring', { id: 'p1', universitySlug: 'a', university: 'Campus A' }],
    ['autumn', { id: 'p1', universitySlug: 'a', university: 'Campus A' }],
    ['second', { id: 'p2', university: 'Campus B' }],
  ]) })
  mocks.merge.mockImplementation((_data, programs) => ({ items: { length: programs.length ? 21 : 1 } }))
  mocks.configured.mockReturnValue(false)
})
afterEach(() => { vi.unstubAllEnvs() })

async function page(searchParams: Record<string, string | string[]> = {}) {
  const route = await MatchPage({ params: Promise.resolve({ locale: 'en' }), searchParams: Promise.resolve(searchParams) })
  const [script, match] = route.props.children
  return { props: match.props, schema: JSON.parse(script.props.dangerouslySetInnerHTML.__html) }
}

describe('public match coverage', () => {
  it('keeps only the five public numbers and refreshes on locale, feed, deployment or day changes', async () => {
    const read = () => publicMatchCounts('en', mocks.today, true)
    expect(await read()).toEqual(counts)
    expect(await read()).toEqual(counts)
    expect(mocks.catalog).toHaveBeenCalledOnce()
    expect(mocks.feed).toHaveBeenCalledTimes(2)
    expect(mocks.cache.mock.calls[0][1]).toEqual([
      'match-counts-v1', process.env.VERCEL_DEPLOYMENT_ID, mocks.today, live.revision, 'en',
    ])
    await publicMatchCounts('zh', mocks.today, true)
    mocks.feed.mockResolvedValue({ ...live, revision: 'b'.repeat(64) })
    await read()
    vi.stubEnv('VERCEL_DEPLOYMENT_ID', 'dpl_replacement')
    await read()
    mocks.today = '2027-01-03'
    await read()
    expect(mocks.catalog).toHaveBeenCalledTimes(5)
    expect(mocks.cache).toHaveBeenCalledTimes(5)
  })

  it('skips both heavy directories on a cold Data Cache hit, but resolves school and account per request', async () => {
    mocks.cache.mockReturnValue(async () => ({ ...counts }))
    const first = await page()
    expect(first.props.poolStats).toEqual(counts)
    expect(first.props.syncEnabled).toBe(false)
    expect(first.schema.offers).toHaveLength(3)
    expect(mocks.data).not.toHaveBeenCalled()
    expect(mocks.catalog).not.toHaveBeenCalled()
    expect(mocks.merge).not.toHaveBeenCalled()
    mocks.configured.mockReturnValue(true)
    const scoped = await page({ school: 'campus', degree: [' MASTER ', 'other'], language: ' chinese ', checkout: 'success' })
    expect(scoped.props.initialFilters).toEqual({ degree: 'master', language: 'Chinese' })
    expect(scoped.props.school.label).toBe('Example University')
    expect(scoped.props.syncEnabled).toBe(true)
    expect(mocks.data).toHaveBeenCalledOnce()
    const next = await page({ school: ['campus', 'other'], q: 'not-a-filter' })
    expect(next.props.school).toBeUndefined()
    expect(next.props.initialFilters).toBeUndefined()
    expect(mocks.cache).toHaveBeenCalledOnce()
    expect(mocks.connection).toHaveBeenCalledTimes(3)
    const metadata = await generateMetadata({ params: Promise.resolve({ locale: 'en' }) })
    expect(metadata.alternates?.canonical).toBe('/en/match')
  })

  it('keeps query strings out of Data Cache diagnostics even on a cold request', async () => {
    const scoped = await page({ degree: 'bachelor', field: 'medicine-health', language: 'English', subject: 'mbbs' })
    expect(scoped.props.guideSubject.key).toBe('mbbs')
    expect(scoped.props.poolStats).toEqual(counts)
    expect(mocks.cache).not.toHaveBeenCalled()
    const next = await page({ checkout: 'success' })
    expect(next.props.guideSubject).toBeUndefined()
    expect(next.props.initialFilters).toBeUndefined()
    expect(mocks.cache).not.toHaveBeenCalled()
    expect((await page()).props.poolStats).toEqual(counts)
    expect(mocks.cache).toHaveBeenCalledOnce()
    expect(mocks.catalog).toHaveBeenCalledOnce()
  })

  it('falls back to live data on cache failure or malformed counts, never selling absent coverage', async () => {
    mocks.cache.mockReturnValueOnce(async () => { throw new Error('cache unavailable') })
      .mockReturnValueOnce(async () => ({ ...counts, activeCycles: -1 }))
    expect((await page()).props.poolStats).toEqual(counts)
    mocks.catalog.mockResolvedValue({ byCycle: new Map() })
    const unavailable = await page()
    expect(unavailable.props.poolStats.activeCycles).toBe(0)
    expect(unavailable.schema.offers).toHaveLength(1)
    expect(mocks.catalog).toHaveBeenCalledTimes(2)
  })

  it('does not retain a missing-feed fallback or a failed eligibility check', async () => {
    mocks.feed.mockRejectedValueOnce(new Error('feed unavailable'))
    expect((await page()).props.poolStats).toEqual({ ...counts, fullCatalogTotal: 1, evaluatedTotal: 0 })
    mocks.catalog.mockRejectedValue(new Error('strict catalogue unavailable'))
    const unavailable = await page()
    expect(unavailable.props.poolStats).toBeUndefined()
    expect(unavailable.schema.offers).toHaveLength(1)
    mocks.catalog.mockResolvedValue({ byCycle: new Map() })
    expect((await page()).props.poolStats.fullCatalogTotal).toBe(21)
  })

  it('does not poison a publication with an official-only count if a merge fails', async () => {
    mocks.merge.mockImplementation((_data, programs) => {
      if (programs.length) throw new Error('unavailable publication')
      return { items: { length: 1 } }
    })
    expect((await page()).props.poolStats).toEqual({ ...counts, fullCatalogTotal: 1, evaluatedTotal: 0 })
    mocks.merge.mockReturnValue({ items: { length: 21 } })
    expect((await page()).props.poolStats).toEqual(counts)
  })

  it.each(['preview', 'remote', 'mutable', 'missing deployment'])('avoids shared results for %s data', async condition => {
    if (condition === 'preview') vi.stubEnv('VERCEL_ENV', 'preview')
    if (condition === 'remote') vi.stubEnv('CATALOG_BACKEND', 'd1')
    if (condition === 'mutable') mocks.feed.mockResolvedValue({ ...live, programs: [] })
    if (condition === 'missing deployment') vi.stubEnv('VERCEL_DEPLOYMENT_ID', undefined)
    await page()
    await page()
    expect(mocks.cache).not.toHaveBeenCalled()
    expect(mocks.catalog).toHaveBeenCalledTimes(2)
  })
})
