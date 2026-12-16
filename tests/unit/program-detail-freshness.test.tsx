import { render, screen } from '@testing-library/react'
import { renderToStaticMarkup } from 'react-dom/server'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { notFound, permanentRedirect } from 'next/navigation'
import { connection, NextRequest } from 'next/server'
import { proxy } from '@/proxy'
import ProgramDetailPage, { dynamic as programRendering, generateMetadata as programMetadata } from '@/app/[locale]/programs/[slug]/page'
import UniversityDetailPage, { dynamic as universityRendering, generateMetadata as universityMetadata } from '@/app/[locale]/universities/[slug]/page'
import ScholarshipDetailPage, { dynamic as scholarshipRendering, generateMetadata as scholarshipMetadata } from '@/app/[locale]/scholarships/[slug]/page'
import { getCatalogData, getUnifiedCatalogData, getUnifiedProgramForDetail } from '@/lib/data/load'
import { selectUnifiedOfficialBundle, selectUnifiedProgramForDetail } from '@/lib/data/publication'
import * as freshness from '@/lib/data/freshness'
import type { DataBundle, Program, ProgramDetails } from '@/lib/data/types'

vi.mock('next/server', async (importOriginal) => {
  const actual = await importOriginal<typeof import('next/server')>()
  return { ...actual, connection: vi.fn(async () => undefined) }
})
vi.mock('next/navigation', () => ({
  notFound: vi.fn(() => { throw new Error('NEXT_NOT_FOUND') }),
  permanentRedirect: vi.fn((url: string) => { throw new Error(`NEXT_REDIRECT:${url}`) }),
}))
vi.mock('@/lib/data/load', () => ({
  getCatalogData: vi.fn(),
  getUnifiedCatalogData: vi.fn(),
  getUnifiedProgramForDetail: vi.fn(),
  getData: vi.fn(),
}))

const audit = { status: 'verified' as const, verifiedAt: '2026-08-01', reviewAfter: '2026-09-01', sourceIds: ['profile-source'] }
const details: ProgramDetails = {
  faculty: { en: 'Engineering' }, overview: { en: 'Official program overview.' }, qualification: { en: 'Master' },
  studyMode: 'full-time', languagePolicy: { en: 'English teaching.' }, curriculumHighlights: [], eligibility: [], applicationMaterials: [],
}
function bundle(complete: boolean): DataBundle {
  return {
    sources: [
      { id: 'profile-source', url: 'https://example.edu/program', title: 'Program profile evidence', publisher: 'Example University', kind: 'program', language: 'en', official: true, accessedAt: '2026-08-02' },
      { id: 'cycle-source', url: 'https://example.edu/admissions', title: 'Cycle deadline evidence', publisher: 'Example University', kind: 'admissions', language: 'en', official: true, accessedAt: '2026-08-09' },
    ],
    cities: [{ ...audit, id: 'city', slug: 'city', name: { en: 'Example City' }, province: null, region: null, coordinates: null, overview: null, climate: null, foodHighlights: [], sights: [] }],
    universities: [{ ...audit, id: 'university', slug: 'university', name: { en: 'Example University' }, cityId: 'city', region: null, officialUrl: 'https://example.edu', admissionsUrl: null, summary: null, featured: false }],
    programs: [{ ...audit, id: 'program', slug: 'program', universityId: 'university', name: { en: 'Engineering' }, degreeLevel: 'master', discipline: 'engineering', teachingLanguages: ['English'], durationMonths: complete ? 24 : null, programUrl: 'https://example.edu/program', applyUrl: 'https://example.edu/apply', languageRequirements: [], details: complete ? details : undefined }],
    admissionCycles: [{ ...audit, id: 'cycle', programId: 'program', academicYear: '2026-2027', intake: 'autumn', opensOn: '2026-08-01', closesOn: '2026-08-30', dateStatus: 'published', tuitionCny: 28000, tuitionPeriod: 'academic-year', tuitionStatus: 'reference', applicationFeeCny: 600, sourceIds: ['cycle-source'] }],
    scholarships: [{ ...audit, id: 'scholarship', slug: 'scholarship', name: { en: 'Merit scholarship' }, providerType: 'university', universityIds: ['university'], programIds: [], coverage: { tuition: 'full', accommodation: 'unknown', insurance: 'unknown', stipendCnyPerMonth: null }, deadline: '2026-08-30', applicationUrl: null, summary: null }],
  }
}

beforeEach(() => {
  vi.clearAllMocks()
  vi.mocked(connection).mockResolvedValue(undefined)
  vi.spyOn(freshness, 'getTodayDate').mockReturnValue('2026-08-10')
  vi.mocked(getUnifiedCatalogData).mockImplementation(async (today = '2026-08-10') => {
    const raw = await getCatalogData()
    return selectUnifiedOfficialBundle(raw, today)
  })
  vi.mocked(getUnifiedProgramForDetail).mockImplementation(async (slug, today = '2026-08-10') => {
    const raw = await getCatalogData()
    return selectUnifiedProgramForDetail(raw, slug, today, selectUnifiedOfficialBundle(raw, today))
  })
})
afterEach(() => { vi.restoreAllMocks() })

it('keeps directory detail routes request-rendered after all current records leave the prebuild set', () => {
  expect([programRendering, universityRendering, scholarshipRendering]).toEqual(['force-dynamic', 'force-dynamic', 'force-dynamic'])
})

describe('program detail evidence and freshness', () => {
  it('renders an accepted award identity at request time when there are no current awards', async () => {
    expect(scholarshipRendering).toBe('force-dynamic')
    const data = bundle(false)
    data.scholarships[0] = {
      ...data.scholarships[0], status: 'stale', deadline: null, applicationUrl: null,
      coverage: { tuition: 'unknown', accommodation: 'unknown', insurance: 'unknown', stipendCnyPerMonth: null },
      summary: null,
    }
    vi.mocked(getCatalogData).mockResolvedValue(data)
    const { container } = render(await ScholarshipDetailPage({ params: Promise.resolve({ locale: 'en', slug: 'scholarship' }) }))
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Merit scholarship')
    expect(container.querySelector('[data-discovery-notice]')).toBeInTheDocument()
    expect(container).not.toHaveTextContent('Aug 30, 2026')
    expect((await scholarshipMetadata({ params: Promise.resolve({ locale: 'en', slug: 'scholarship' }) })).robots).toEqual({ index: false, follow: true })
  })

  it.each([false, true])('renders official weeks in the %s complete detail branch without an invented ISO duration', async complete => {
    const data = bundle(complete)
    data.programs[0].durationMonths = null
    data.programs[0].durationText = { en: '16 weeks' }
    vi.mocked(getCatalogData).mockResolvedValue(data)
    const { container } = render(await ProgramDetailPage({ params: Promise.resolve({ locale: 'en', slug: 'program' }) }))
    expect(screen.getAllByText('16 weeks').length).toBeGreaterThan(0)
    expect(container).not.toHaveTextContent('null months')
    const script = container.querySelector('script[type="application/ld+json"]')
    if (complete) {
      expect(script).not.toBeNull()
      expect(JSON.parse(script!.textContent ?? '{}')).not.toHaveProperty('timeToComplete')
    }
    expect(container.innerHTML).not.toContain('PnullM')
  })

  it.each([
    ['program', ProgramDetailPage],
    ['university', UniversityDetailPage],
  ] as const)('keeps source names inside JSON-LD when rendering the %s page as HTML', async (slug, renderPage) => {
    const data = bundle(true)
    const sourceName = '</ScRiPt><script id="injected-source-script">void 0</script><img id="injected-source-image" src=x>'
    data.programs[0].name.en = sourceName
    data.universities[0].name.en = sourceName
    vi.mocked(getCatalogData).mockResolvedValue(data)

    // Parse server HTML, where raw script text is handled differently from a React DOM update.
    const markup = renderToStaticMarkup(await renderPage({ params: Promise.resolve({ locale: 'en', slug }) }))
    const document = new DOMParser().parseFromString(markup, 'text/html')
    const scripts = document.querySelectorAll('script')
    expect(scripts).toHaveLength(1)
    expect(scripts[0].getAttribute('type')).toBe('application/ld+json')
    expect(document.querySelector('#injected-source-script, #injected-source-image')).toBeNull()
    expect(JSON.parse(scripts[0].textContent ?? '').name).toBe(sourceName)
  })

  it.each([
    ['program page', 'program', ProgramDetailPage],
    ['university page', 'university', UniversityDetailPage],
    ['scholarship page', 'scholarship', ScholarshipDetailPage],
    ['program metadata', 'program', programMetadata],
    ['university metadata', 'university', universityMetadata],
    ['scholarship metadata', 'scholarship', scholarshipMetadata],
  ] as const)('waits for a real request before loading date-sensitive data in %s', async (_name, slug, renderPage) => {
    vi.mocked(getCatalogData).mockResolvedValue(bundle(true))
    let releaseRequest!: () => void
    vi.mocked(connection).mockImplementationOnce(() => new Promise<void>((resolve) => { releaseRequest = resolve }))
    const pending = renderPage({ params: Promise.resolve({ locale: 'en', slug }) })
    await Promise.resolve()
    expect(getCatalogData).not.toHaveBeenCalled()
    releaseRequest()
    await pending
    expect(getCatalogData).toHaveBeenCalledOnce()
  })

  it.each([false, true])('keeps cycle sources and separates source checks from record verification (complete: %s)', async (complete) => {
    vi.mocked(getCatalogData).mockResolvedValue(bundle(complete))
    const { container } = render(await ProgramDetailPage({ params: Promise.resolve({ locale: 'en', slug: 'program' }) }))
    expect(screen.getByRole('link', { name: 'Read official evidence' })).toHaveAttribute('href', '#official-evidence')
    expect(container.querySelector('#official-evidence')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Official admissions guide/ })).toHaveAttribute('href', 'https://example.edu/admissions')
    expect(screen.getByRole('link', { name: /Official programme source/ })).toHaveAttribute('href', 'https://example.edu/program')
    expect(screen.queryByText(/28,000/)).not.toBeInTheDocument()
    const summary = screen.getByRole('heading', { name: 'Application snapshot' }).closest('section')!
    expect(summary).toHaveTextContent('Aug 1, 2026')
    expect(summary).not.toHaveTextContent('Aug 9, 2026')
    expect(screen.getByRole('region', { name: 'Evidence & freshness' })).toBeVisible()
  })

  it('renders archived programs with noindex, follow, archive banner, and 3 active alternatives', async () => {
    const data = bundle(true)
    const activeAlternatives: Program[] = [1, 2, 3].map((idx) => ({
      ...audit,
      id: `alt-${idx}`,
      slug: `alt-${idx}`,
      universityId: 'university',
      name: { en: `Active Alternative ${idx}` },
      degreeLevel: 'master',
      discipline: 'engineering',
      teachingLanguages: ['English'],
      durationMonths: 24,
      programUrl: `https://example.edu/alt-${idx}`,
      applyUrl: `https://example.edu/apply-${idx}`,
      languageRequirements: [],
      details,
    }))
    data.programs = [
      { ...data.programs[0], status: 'archived', lifecycleState: 'archived' },
      ...activeAlternatives,
    ]
    vi.mocked(getCatalogData).mockResolvedValue(data)

    const meta = await programMetadata({ params: Promise.resolve({ locale: 'en', slug: 'program' }) })
    expect(meta.robots).toEqual({ index: false, follow: true })

    const { container } = render(await ProgramDetailPage({ params: Promise.resolve({ locale: 'en', slug: 'program' }) }))
    expect(container.querySelector('[data-program-lifecycle="archived"]')).toBeVisible()
    expect(screen.getByRole('heading', { name: '3 active alternatives' })).toBeVisible()
    const altSection = screen.getByTestId('archived-alternatives')
    expect(altSection.querySelectorAll('a[href^="/en/programs/alt-"]')).toHaveLength(3)
    expect(screen.queryByRole('link', { name: /Apply on official site/ })).not.toBeInTheDocument()
  })

  it('redirects archived programs with replacementSlug via permanentRedirect', async () => {
    const data = bundle(true)
    data.programs[0] = {
      ...data.programs[0],
      status: 'archived',
      lifecycleState: 'archived',
      replacementSlug: 'new-program-slug',
    }
    vi.mocked(getCatalogData).mockResolvedValue(data)

    await expect(
      ProgramDetailPage({ params: Promise.resolve({ locale: 'en', slug: 'program' }) }),
    ).rejects.toThrow('NEXT_REDIRECT:/en/programs/new-program-slug')
    expect(permanentRedirect).toHaveBeenCalledWith('/en/programs/new-program-slug')
  })

  it('renders cycle_closed programs as indexable when complete with prior-cycle reference and Notify me alert', async () => {
    const data = bundle(true)
    data.programs[0] = { ...data.programs[0], lifecycleState: 'cycle_closed' }
    data.admissionCycles[0] = {
      ...data.admissionCycles[0],
      opensOn: '2026-01-01',
      closesOn: '2026-07-15',
      dateStatus: 'published',
      tuitionStatus: 'reference',
      tuitionCny: 28000,
    }
    vi.mocked(getCatalogData).mockResolvedValue(data)

    const meta = await programMetadata({ params: Promise.resolve({ locale: 'en', slug: 'program' }) })
    expect(meta.robots).toBeUndefined()

    const { container } = render(await ProgramDetailPage({ params: Promise.resolve({ locale: 'en', slug: 'program' }) }))
    expect(container.querySelector('[data-program-lifecycle="cycle_closed"]')).toBeVisible()
    expect(container.querySelector('[data-cycle-closed-alert="true"]')).toBeVisible()
    expect(screen.getByRole('heading', { name: 'Notify me when next cycle opens' })).toBeVisible()
    expect(screen.getByRole('button', { name: 'Notify me when next cycle opens' })).toBeVisible()
    expect(screen.getAllByText(/28,000/).length).toBeGreaterThan(0)
    expect(screen.queryByRole('link', { name: /Apply on official site/ })).not.toBeInTheDocument()
  })

  it('renders expired-review verified programs with Needs refresh banner, lastVerified date, and noindex, follow', async () => {
    const data = bundle(true)
    data.programs[0] = {
      ...data.programs[0],
      status: 'verified',
      verifiedAt: '2026-06-01',
      reviewAfter: '2026-07-01',
    }
    vi.mocked(getCatalogData).mockResolvedValue(data)

    const meta = await programMetadata({ params: Promise.resolve({ locale: 'en', slug: 'program' }) })
    expect(meta.robots).toEqual({ index: false, follow: true })

    const { container } = render(await ProgramDetailPage({ params: Promise.resolve({ locale: 'en', slug: 'program' }) }))
    const banner = container.querySelector('[data-program-lifecycle="needs-refresh"]')
    expect(banner).toBeVisible()
    expect(banner).toHaveTextContent('Needs refresh')
    expect(banner).toHaveTextContent('Jun 1, 2026')
    expect(screen.queryByRole('link', { name: /Apply on official site/ })).not.toBeInTheDocument()
  })

  it('blocks withdrawn programs with noindex, nofollow and notFound()', async () => {
    const data = bundle(true)
    vi.mocked(getCatalogData).mockResolvedValue(data)

    const meta = await programMetadata({ params: Promise.resolve({ locale: 'en', slug: 'sicas-27165' }) })
    expect(meta.robots).toEqual({ index: false, follow: false })

    await expect(
      ProgramDetailPage({ params: Promise.resolve({ locale: 'en', slug: 'sicas-27165' }) }),
    ).rejects.toThrow('NEXT_NOT_FOUND')
    expect(notFound).toHaveBeenCalled()
  })

  it('returns HTTP 410 from proxy for withdrawn program routes even with uppercase locale prefixes and trailing slashes', () => {
    const uppercaseWithSlash = proxy(new NextRequest('https://studyinchinaatlas.com/EN/programs/cucas-63486/'))
    expect(uppercaseWithSlash.status).toBe(410)

    const mixedCaseLocale = proxy(new NextRequest('https://studyinchinaatlas.com/Zh/programs/sicas-27165'))
    expect(mixedCaseLocale.status).toBe(410)

    const nonWithdrawnUppercase = proxy(new NextRequest('https://studyinchinaatlas.com/EN/programs/valid-program/'))
    expect(nonWithdrawnUppercase.status).toBe(307)
    expect(nonWithdrawnUppercase.headers.get('location')).toBe('https://studyinchinaatlas.com/en/EN/programs/valid-program/')
  })
})
