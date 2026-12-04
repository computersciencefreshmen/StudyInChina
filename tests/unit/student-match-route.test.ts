import { afterEach, describe, expect, it, vi } from 'vitest'
import { POST } from '@/app/api/student-match/route'
import { studentMatchCatalog } from '@/lib/student-matching-data'
import type { MatchOpportunity } from '@/lib/student-matching'

vi.mock('@/lib/data/load', () => ({ getCatalogData: async () => ({}) }))
vi.mock('@/lib/student-matching-data', () => ({ studentMatchCatalog: vi.fn(() => []) }))

const origin = 'https://studyinchina.vercel.app'
const proof = 'https://admissions.example.edu/2027'
const profile = { education: 'bachelor', language: 'English', budget: '20000', intake: '2027-autumn', degree: 'master' }
const row: MatchOpportunity = {
  id: 'example-program', slug: 'example-program', cycleId: 'example-en',
  name: 'International Business', university: 'Example University', year: '2027', track: 'English', round: '',
  education: { value: ["Bachelor's degree"], url: proof },
  language: { value: ['English'], url: proof }, languageConditions: { value: ['IELTS 6.0'], url: proof },
  degree: { value: 'master', url: proof }, intake: { value: '2027-autumn', url: proof },
  budget: { value: 19400, url: proof }, applicationState: 'open',
}

function request(payload: unknown, requestOrigin = origin) {
  return new Request(origin + '/api/student-match', {
    method: 'POST',
    headers: { origin: requestOrigin, 'content-type': 'application/json' },
    body: JSON.stringify(payload),
  })
}

afterEach(() => {
  vi.unstubAllEnvs()
  vi.resetAllMocks()
})

describe('mobile student match API', () => {
  it('returns a private bounded shortlist with same-track evidence and counts by distinct program', async () => {
    vi.stubEnv('VERCEL_ENV', 'production')
    vi.stubEnv('NEXT_PUBLIC_SITE_URL', '')
    vi.mocked(studentMatchCatalog).mockReturnValue([
      row, { ...row, cycleId: 'example-zh', track: 'Chinese', language: { value: ['Chinese'], url: proof } },
      ...Array.from({ length: 7 }, (_, index) => ({ ...row, id: `example-${index}`, cycleId: `cycle-${index}` })),
      { ...row, id: 'closed', applicationState: 'closed' },
    ])
    const response = await POST(request({ locale: 'en', profile }))
    expect(response.status).toBe(200)
    expect(response.headers.get('cache-control')).toBe('no-store')
    const payload = await response.json()
    expect(payload.totals).toEqual({ matching: 8, conflicts: 0 })
    expect(payload.matches).toHaveLength(5)
    expect(payload.nearMatches).toEqual([])
    expect(payload.matches.every(({ row: record }: { row: MatchOpportunity }) => record.track === 'English')).toBe(true)
    expect(payload.matches[0].row.languageConditions.url).toBe(proof)
  })

  it('keeps over-budget alternatives out of the shortlist without loosening the supplied limit', async () => {
    vi.stubEnv('NEXT_PUBLIC_SITE_URL', origin)
    vi.mocked(studentMatchCatalog).mockReturnValue([row])
    const response = await POST(request({ locale: 'en', profile: { ...profile, budget: '19000' } }))
    const payload = await response.json()
    expect(payload.matches).toEqual([])
    expect(payload.nearMatches[0].reasons).toContainEqual({ key: 'budget', state: 'conflict', url: proof })
  })

  it('rejects cross-site callers and disallows CV prose and unknown profile fields', async () => {
    vi.stubEnv('NEXT_PUBLIC_SITE_URL', origin)
    expect((await POST(request({ locale: 'en', profile }, 'https://other.example'))).status).toBe(403)
    expect((await POST(request({ locale: 'en', profile: { ...profile, cv: 'private document' } }))).status).toBe(400)
    expect((await POST(request({ locale: 'en', profile: { ...profile, budget: 'about 20000' } }))).status).toBe(400)
    expect(studentMatchCatalog).not.toHaveBeenCalled()
  })
})
