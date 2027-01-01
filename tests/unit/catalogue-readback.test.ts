import { expect, it, vi } from 'vitest'
import { GET as readStats } from '@/app/api/minimax/catalogue/route'
import { GET as readPrograms } from '@/app/api/v1/programs/route'
import { getCatalogData } from '@/lib/data/load'
import { readProgrammeReceipts } from '@/lib/minimax/programme-receipts'

vi.mock('@/lib/minimax/programme-receipts', () => ({ readProgrammeReceipts: vi.fn(async () => ({})) }))
vi.mock('@/lib/program-feed', () => ({
  getProgramFeedIndex: async () => ({ programs: [], revision: 'f'.repeat(64), summary: { capturedCount: 0 } }),
}))
vi.mock('@/lib/data/load', () => {
  const school = { id: 'alpha', slug: 'alpha-university', name: { en: 'Alpha University' }, cityId: 'city' }
  const program = {
    id: 'computing', slug: 'computing', universityId: school.id, name: { en: 'Computer Science' },
    degreeLevel: 'bachelor', discipline: 'engineering', teachingLanguages: ['English'], status: 'verified',
    durationMonths: 48, languageRequirements: [], sourceIds: ['official'],
  }
  const directory = {
    programs: [program], universities: [school], scholarships: [], admissionCycles: [], cities: [], sources: [],
  }
  return {
    getCatalogData: vi.fn(async () => ({ ...directory, programs: [] })),
    getUnifiedCatalogData: async () => directory,
  }
})

it('reuses only immutable admissions counts and refreshes receipts, changed snapshots and dates', async () => {
  const data = await getCatalogData()
  const programs = vi.fn(() => data.programs)
  const frozen = Object.freeze({ ...data, get programs() { return programs() } })
  vi.mocked(getCatalogData).mockResolvedValueOnce(frozen).mockResolvedValueOnce(frozen)
    .mockResolvedValueOnce(frozen).mockResolvedValueOnce(Object.freeze({ ...data, universities: [] }))
  vi.mocked(readProgrammeReceipts).mockClear()
  vi.useFakeTimers().setSystemTime(new Date('2027-01-01T15:58:00Z'))
  try {
    const first = await (await readStats()).json()
    first.bands[0] = -1
    expect((await (await readStats()).json()).bands).toEqual([1, 0, 0, 0])
    expect(programs).toHaveBeenCalledTimes(1)
    vi.setSystemTime(new Date('2027-01-01T16:00:00Z'))
    await readStats()
    expect(programs).toHaveBeenCalledTimes(2)
    expect((await (await readStats()).json()).bands).toEqual([0, 0, 0, 0])
    expect(readProgrammeReceipts).toHaveBeenCalledTimes(4)
  } finally {
    vi.useRealTimers()
  }
})

it('reports the public list revision and total without counting discovery-only rows as decision-ready', async () => {
  const response = await readPrograms(new Request('https://studyinchinaatlas.com/api/v1/programs?view=all'))
  expect(response.status).toBe(200)
  const { meta } = await response.json()
  expect(meta.total).toBe(1)
  const stats = await (await readStats()).json()
  expect(stats).toMatchObject({
    revision: meta.revision, publicPrograms: meta.total, decisionReadyMajors: 0, bands: [1, 0, 0, 0],
  })
})
