import { expect, it, vi } from 'vitest'
import { GET as readStats } from '@/app/api/minimax/catalogue/route'
import { GET as readPrograms } from '@/app/api/v1/programs/route'

vi.mock('@/lib/minimax/programme-receipts', () => ({ readProgrammeReceipts: async () => ({}) }))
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
    getCatalogData: async () => ({ ...directory, programs: [] }),
    getUnifiedCatalogData: async () => directory,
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
