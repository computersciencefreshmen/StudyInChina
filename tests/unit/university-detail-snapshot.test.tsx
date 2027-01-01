import type { ComponentProps } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import UniversityDetailPage from '@/app/[locale]/universities/[slug]/page'
import { publicUniversityMetadata, renderPublicUniversity } from '@/app/[locale]/universities/[slug]/university-detail'
import type { DataBundle } from '@/lib/data/types'
import { siteUrl } from '@/lib/site'

const mocks = vi.hoisted(() => ({
  connection: vi.fn(async () => undefined),
  cookies: vi.fn(),
  session: vi.fn(),
  entitlement: vi.fn(),
  catalog: vi.fn(),
  cardProps: vi.fn(),
}))
vi.mock('next/server', () => ({ connection: mocks.connection }))
vi.mock('next/headers', () => ({ cookies: mocks.cookies }))
vi.mock('@/lib/student-account', () => ({ studentWorkspaceConfigured: () => true, loadStudentSession: mocks.session }))
vi.mock('@/lib/billing/entitlements', () => ({ getEntitlements: mocks.entitlement }))
vi.mock('@/lib/data/load', () => ({ getUnifiedCatalogData: mocks.catalog }))
vi.mock('@/lib/unified-programs', () => ({
  queryUnifiedPrograms: async (_filters: unknown, day: string) => ({ revision: 'catalog-' + day, items: [], total: 9 }),
}))
// Inspect the props sent to a client boundary, including fields hidden by its UI.
vi.mock('@/components/features/RealityCheckCard', async importOriginal => {
  const { RealityCheckCard } = await importOriginal<typeof import('@/components/features/RealityCheckCard')>()
  return {
    RealityCheckCard(props: ComponentProps<typeof RealityCheckCard>) {
      mocks.cardProps(props)
      return <RealityCheckCard {...props} />
    },
  }
})

const day = '2027-01-01'
const slug = 'tsinghua-university'
const props = { params: Promise.resolve({ locale: 'en', slug }) }
const audit = { verifiedAt: '2026-12-01', reviewAfter: '2027-05-01', status: 'verified' as const }

function fixture(school = slug): DataBundle {
  return {
    cities: [], scholarships: [],
    universities: [{
      ...audit, id: 'school', slug: school, name: { en: 'Example University' }, cityId: 'city', region: null,
      officialUrl: 'https://example.edu.cn/', admissionsUrl: null, summary: null, featured: false, sourceIds: ['school'],
    }],
    programs: Array.from({ length: 9 }, (_, i) => ({
      ...audit, id: 'p' + i, slug: 'track-' + i, universityId: 'school', sourceIds: ['p' + i],
      name: { en: 'Test track ' + i }, degreeLevel: 'master', discipline: 'engineering',
      teachingLanguages: ['English'], durationMonths: 24, languageRequirements: [],
      programUrl: 'https://example.edu.cn/program', applyUrl: 'https://example.edu.cn/apply',
      details: i < 7 ? undefined : {
        faculty: { en: 'Science' }, overview: { en: 'Science' }, qualification: { en: 'Master' },
        studyMode: 'full-time', languagePolicy: { en: 'English' }, curriculumHighlights: [], eligibility: [], applicationMaterials: [],
      },
    })),
    // The order of tied deadlines must follow the catalogue, not the programme list.
    admissionCycles: ['other-school', 'p8', 'p7'].map(programId => ({
      ...audit, id: 'cycle-' + programId, programId, sourceIds: [programId], academicYear: '2027', intake: 'autumn',
      opensOn: '2026-12-01', closesOn: day, dateStatus: 'published', tuitionCny: null, applicationFeeCny: null,
    })),
    sources: ['other-school', 'p8', 'school', 'p6', 'p7', 'p1', 'p0'].map(id => ({
      id, title: id, accessedAt: '2026-12-01', kind: 'program', publisher: 'Example University',
      url: 'https://example.edu.cn/' + id, language: 'en', official: true,
    })),
  }
}

function documentFor(body: Awaited<ReturnType<typeof UniversityDetailPage>>) {
  return new DOMParser().parseFromString(renderToStaticMarkup(body), 'text/html')
}

function clientSummary(body: Awaited<ReturnType<typeof UniversityDetailPage>>) {
  mocks.cardProps.mockClear()
  const page = documentFor(body)
  expect(mocks.cardProps).toHaveBeenCalledOnce()
  const card = mocks.cardProps.mock.calls[0][0]
  const unlocked = page.querySelector('[data-testid="reality-check-tier2-unlocked"]')
  if (card.isTier2Unlocked) {
    expect(unlocked?.textContent).toContain(card.summary.tier2Insights.dormBookingWindow.en)
  } else {
    expect(unlocked).toBeNull()
    expect(page.querySelector('[data-testid="reality-check-tier2-locked"]')).not.toBeNull()
  }
  return card
}

beforeEach(() => {
  vi.resetAllMocks()
  mocks.catalog.mockResolvedValue(fixture())
  mocks.cookies.mockResolvedValue({ getAll: () => [
    { name: 'studyin-student-session', value: 'session-token' },
    { name: 'unrelated', value: 'unrelated-token' },
  ] })
  mocks.session.mockResolvedValue({ subject: 'student' })
  mocks.entitlement.mockResolvedValue({ tier: 'tier2_season', status: 'active' })
})

describe('university detail snapshots', () => {
  it('never reads a session for public renders or shares unlocked content between visitors', async () => {
    const publicBefore = clientSummary(await renderPublicUniversity('en', slug, day))
    expect(publicBefore.isTier2Unlocked).toBe(false)
    expect(publicBefore.summary).not.toHaveProperty('tier2Insights')
    expect(mocks.connection).not.toHaveBeenCalled()
    expect(mocks.cookies).not.toHaveBeenCalled()
    expect(mocks.session).not.toHaveBeenCalled()

    const paid = clientSummary(await UniversityDetailPage(props))
    expect(paid.isTier2Unlocked).toBe(true)
    expect(paid.summary.tier2Insights.dormBookingWindow.en).toBeTruthy()
    expect(mocks.session.mock.calls[0][0].headers.get('cookie')).toBe('studyin-student-session=session-token')
    expect(mocks.entitlement).toHaveBeenCalledWith('student')
    expect(clientSummary(await renderPublicUniversity('en', slug, day))).toEqual(publicBefore)
    expect(mocks.cookies).toHaveBeenCalledOnce()
    mocks.cookies.mockResolvedValue({ getAll: () => [] })
    expect(clientSummary(await UniversityDetailPage(props))).toEqual(publicBefore)
    expect(mocks.session).toHaveBeenCalledOnce()
  })

  it('keeps paid text out of expired, lower-tier and failed entitlement responses', async () => {
    mocks.entitlement.mockResolvedValueOnce({ tier: 'tier2_season', status: 'expired' })
      .mockResolvedValueOnce({ tier: 'tier1_single', status: 'active' })
      .mockRejectedValueOnce(new Error('unavailable'))
    for (let i = 0; i < 3; i++) {
      const card = clientSummary(await UniversityDetailPage(props))
      expect(card.isTier2Unlocked).toBe(false)
      expect(card.summary).not.toHaveProperty('tier2Insights')
    }
  })

  it('preserves canonical links, admission and source ordering, and evaluates each day independently', async () => {
    const canonical = 'beijing-language-and-culture-university'
    const alias = 'beijing-language-university'
    mocks.catalog.mockResolvedValue(fixture(canonical))
    const metadata = await publicUniversityMetadata('en', alias, day)
    const page = documentFor(await renderPublicUniversity('en', alias, day))
    expect(metadata.alternates?.canonical).toBe('/en/universities/' + canonical)
    expect(metadata.description).toContain('Test track 8')
    expect(page.querySelector('#admissions-now')?.parentElement?.textContent).toContain('Test track 8')
    const script = page.querySelector('script[type="application/ld+json"]')!
    const json = JSON.parse(script.textContent!)
    expect(json['@type']).toBe('CollegeOrUniversity')
    expect(json.url).toBe(new URL('/en/universities/' + canonical, siteUrl).toString())
    expect(json.mainEntityOfPage.breadcrumb.itemListElement.at(-1).item).toBe(json.url)
    expect(script.getAttribute('data-program-revision')).toBe('catalog-' + day)
    expect(script.getAttribute('data-public-program-count')).toBe('9')
    expect([...page.querySelectorAll('.source-list a')].map(link => link.getAttribute('href')!.split('/').at(-1)))
      .toEqual(['p8', 'school', 'p7', 'p1', 'p0'])
    const tomorrow = '2027-01-02'
    const next = documentFor(await renderPublicUniversity('en', alias, tomorrow))
    expect(next.querySelector('#admissions-now')?.parentElement?.textContent).not.toContain('Test track 8')
    expect((await publicUniversityMetadata('en', alias, tomorrow)).description).not.toContain('Test track 8')
    expect(next.querySelector('[data-program-revision]')?.getAttribute('data-program-revision')).toBe('catalog-' + tomorrow)
  })
})
