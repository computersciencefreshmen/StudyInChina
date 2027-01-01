import { renderToStaticMarkup } from 'react-dom/server'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { programDetailMetadata, renderProgramDetail } from '@/app/[locale]/programs/[slug]/_detail'
import type { DataBundle, RealityCheckSummary } from '@/lib/data/types'

const mocks = vi.hoisted(() => ({
  detail: vi.fn(), listing: vi.fn(), unlocked: vi.fn(), card: vi.fn(),
}))
vi.mock('@/lib/data/load', () => ({ getUnifiedProgramForDetail: mocks.detail }))
vi.mock('@/lib/unified-programs', () => ({ resolveUnifiedProgram: mocks.listing }))
vi.mock('@/app/[locale]/programs/[slug]/_entitlement', () => ({ checkServerTier2Unlocked: mocks.unlocked }))
vi.mock('@/components/features/RealityCheckCard', () => ({
  RealityCheckCard: ({ summary }: { summary: RealityCheckSummary }) => {
    mocks.card(summary)
    return null
  },
}))
vi.mock('@/lib/data/reality-checks', () => ({
  getUniversityRealityCheck: () => ({ slug: 'example', tier2Insights: { confidential: 'Paid content' } }),
  getCityRealityCheck: () => null,
}))
vi.mock('next/navigation', () => ({
  notFound: () => { throw new Error('NOT_FOUND') },
  permanentRedirect: (href: string) => { throw new Error('REDIRECT ' + href) },
}))

const day = '2027-01-01'
const audit = { status: 'verified' as const, verifiedAt: '2026-12-01', reviewAfter: '2027-06-01', sourceIds: [] }
const bundle: DataBundle = {
  programs: [{ ...audit, id: 'program', slug: 'program', name: { en: 'History' }, universityId: 'example',
    degreeLevel: 'master', discipline: 'other', teachingLanguages: ['English'], durationMonths: null,
    programUrl: 'https://example.edu/history', applyUrl: null, languageRequirements: [] }],
  universities: [{ ...audit, id: 'example', slug: 'example', name: { en: 'Example University' }, cityId: 'north',
    region: null, officialUrl: 'https://example.edu', admissionsUrl: null, summary: null, featured: false }],
  cities: [], sources: [], scholarships: [], admissionCycles: [],
}

beforeEach(() => vi.resetAllMocks())

describe('programme detail rendering', () => {
  it('removes paid data before rendering a public client card and never requests a session for a snapshot', async () => {
    mocks.detail.mockResolvedValue({ program: bundle.programs[0], university: bundle.universities[0],
      bundle, lifecycle: 'active', needsRefresh: false, alternatives: [] })
    mocks.unlocked.mockResolvedValue(true)
    const publicHtml = renderToStaticMarkup(await renderProgramDetail('en', 'program', day, true))
    expect(publicHtml).toContain('History')
    expect(mocks.unlocked).not.toHaveBeenCalled()
    expect(mocks.card.mock.lastCall?.[0]).toMatchObject({ slug: 'example' })
    expect(mocks.card.mock.lastCall?.[0]).not.toHaveProperty('tier2Insights')
    renderToStaticMarkup(await renderProgramDetail('en', 'program', day, false))
    expect(mocks.unlocked).toHaveBeenCalledOnce()
    expect(mocks.card.mock.lastCall?.[0]).toHaveProperty('tier2Insights')
    mocks.unlocked.mockResolvedValue(false)
    renderToStaticMarkup(await renderProgramDetail('en', 'program', day, false))
    expect(mocks.card.mock.lastCall?.[0]).not.toHaveProperty('tier2Insights')
  })

  it('keeps a collected fallback non-indexable, preserves its canonical URL and propagates other failures', async () => {
    mocks.listing.mockResolvedValue({
      revision: 'feed', canonical: 'cucas-20',
      item: { detailState: 'summary', collected: { name: 'History', schoolName: 'School', provider: 'CUCAS',
        fields: {}, id: 'cucas-20' }, sources: [], languages: [] },
    })
    const meta = await programDetailMetadata('en', 'cucas-10', day)
    expect(meta).toMatchObject({ robots: { index: false, follow: true }, alternates: { canonical: '/en/programs/cucas-20' } })
    expect(mocks.listing).toHaveBeenCalledWith('cucas-10', day, undefined, { allowSummary: true })
    await expect(renderProgramDetail('en', 'cucas-10', day, false)).rejects.toThrow('REDIRECT /en/programs/cucas-20')
    mocks.listing.mockRejectedValue(new Error('invalid record'))
    await expect(renderProgramDetail('en', 'cucas-20', day, false)).rejects.toThrow('invalid record')
    expect(mocks.unlocked).not.toHaveBeenCalled()
  })
})
