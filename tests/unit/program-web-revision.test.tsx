import { renderToStaticMarkup } from 'react-dom/server'
import { afterEach, describe, expect, it, vi } from 'vitest'
import ProgramsPage from '@/app/[locale]/programs/page'
import { observeProgramRender } from '@/lib/catalog/program-observations'
import { isExpiredProgramWebRevision, programQueryRevision, programWebRevision } from '@/lib/catalog/program-web-revision'
import { getTodayDate } from '@/lib/data/freshness'
import { getUnifiedCatalogData } from '@/lib/data/load'
import type { DataBundle } from '@/lib/data/types'
import { parseProgramCatalogFilters } from '@/lib/program-catalog'
import { getProgramFeedIndex } from '@/lib/program-feed'
import type { ThirdPartyProgram } from '@/lib/third-party-programs'
import { queryUnifiedPrograms, unifiedCatalogRevision } from '@/lib/unified-programs'

vi.mock('@/lib/data/load', () => ({ getUnifiedCatalogData: vi.fn() }))
vi.mock('next/navigation', () => ({ useRouter: () => ({ push: vi.fn() }) }))
vi.mock('@/lib/program-feed', () => ({ getProgramFeedIndex: vi.fn() }))
vi.mock('@/lib/catalog/program-observations', () => ({ observeProgramRender: vi.fn() }))

const digest = 'a3'.repeat(32)
const before = getTodayDate(new Date('2026-12-31T15:59:59.999Z'))
const after = getTodayDate(new Date('2026-12-31T16:00:00.000Z'))

afterEach(() => {
  vi.useRealTimers()
  vi.resetAllMocks()
})

describe('programme web pagination revisions', () => {
  it('retires old links at Shanghai midnight without accepting the same suffix on a different day', () => {
    const token = programWebRevision(digest, before)
    expect(token).toBe(`2026-12-31.${digest}`)
    expect(programWebRevision('fixture', before)).toBe('fixture')
    for (const revision of [digest, token]) {
      expect(isExpiredProgramWebRevision(revision, before)).toBe(false)
      expect(programQueryRevision(revision, before)).toBe(digest)
      expect(isExpiredProgramWebRevision(revision, after)).toBe(true)
    }
    expect(programQueryRevision(digest, after)).toBe('expired')
    expect(programQueryRevision(token, after)).toBe(token)
    expect(programQueryRevision('expired', after)).toBe('expired')
    expect(programQueryRevision(programWebRevision(digest, after), after)).toBe(digest)
  })

  it('allows the proxy to identify only well-formed, strictly past dated links', () => {
    expect(isExpiredProgramWebRevision(`2024-02-29.${digest}`, after)).toBe(true)
    for (const value of [
      '', 'expired', 'old', digest.slice(1), digest.toUpperCase(), digest + ' ', ` ${before}.${digest}`,
      `2026-02-29.${digest}`, `2026-04-31.${digest}`, `2026-13-01.${digest}`, `0000-01-01.${digest}`,
      `2026-1-1.${digest}`, `${before}-${digest}`, `${before}.${digest.toUpperCase()}`, `${before}.${digest}0`,
      `2027-01-02.${digest}`,
    ]) {
      expect(isExpiredProgramWebRevision(value, after)).toBe(false)
      expect(programQueryRevision(value, after)).toBe(value)
    }
    expect(isExpiredProgramWebRevision(`${after}.${digest}`, after)).toBe(false)
  })

  it('compares the live feed even on rollback, resets both pagers and leaves API revisions bare', async () => {
    vi.useFakeTimers().setSystemTime(new Date('2026-12-31T16:01:00Z'))
    const data: DataBundle = { programs: [], universities: [], cities: [], admissionCycles: [], scholarships: [], sources: [] }
    const programs = Array.from({ length: 50 }, (_, i): ThirdPartyProgram => ({
      id: 'course-' + i, sourceId: 'course-' + i, provider: 'CUCAS', name: 'History ' + i,
      schoolId: 'school', schoolName: 'School', sourceUrl: 'https://example.org/' + i, status: 'extracted',
      official: false, admissionYear: null, fields: { language: 'English', degree: i < 25 ? 'Master' : undefined },
    }))
    vi.mocked(getUnifiedCatalogData).mockResolvedValue(data)
    const feed = (revision: string) => vi.mocked(getProgramFeedIndex).mockResolvedValue({
      revision, programs, generatedAt: '2026-12-31T16:00:00Z', summary: { schoolCount: 1, sourceCount: 1, capturedCount: 50 },
    })
    const current = unifiedCatalogRevision(data, 'a', after)
    const token = programWebRevision(current, after)
    const search = { degree: 'master', page: '2', partialPage: '2' }
    const render = async (revision: string) => {
      const root = document.createElement('div')
      root.innerHTML = renderToStaticMarkup(await ProgramsPage({
        params: Promise.resolve({ locale: 'en' }), searchParams: Promise.resolve({ ...search, revision }),
      }))
      return root
    }

    feed('a')
    const api = await queryUnifiedPrograms(parseProgramCatalogFilters({ ...search, revision: current }), after)
    expect(api).toMatchObject({ revision: current, filters: { revision: current }, page: 2, partialPage: 2 })
    for (const revision of [current, 'expired', `${before}.${current}`, ` ${token}`]) {
      const page = await render(revision)
      expect(page.querySelector('[data-catalog-reset]')).toBeTruthy()
      expect(page.querySelectorAll('[data-program-preview]')).toHaveLength(24)
      expect(page.querySelectorAll('[data-testid="partial-evidence-card"]')).toHaveLength(24)
      const next = page.querySelectorAll<HTMLAnchorElement>('a[rel~="next"]')
      expect(next).toHaveLength(3)
      for (const link of next) {
        expect(new URL(link.href).searchParams.has('revision')).toBe(false)
        expect(link.dataset.pageRevision).toBe(token)
      }
    }
    feed('b')
    expect((await render(token)).querySelector('[data-catalog-reset]')).toBeTruthy()
    feed('a')
    const restored = await render(token)
    expect(restored.querySelector('[data-catalog-reset]')).toBeNull()
    expect(restored.querySelectorAll('[data-program-preview]')).toHaveLength(1)
    expect(restored.querySelectorAll('[data-testid="partial-evidence-card"]')).toHaveLength(1)
    expect(observeProgramRender).toHaveBeenLastCalledWith(expect.objectContaining({ revision: current }), current)
  })
})
