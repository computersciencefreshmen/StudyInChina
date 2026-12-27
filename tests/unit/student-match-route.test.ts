import { afterEach, describe, expect, it, vi } from 'vitest'
import { POST } from '@/app/api/student-match/route'
import { studentMatchCatalog } from '@/lib/student-matching-data'
import type { MatchOpportunity } from '@/lib/student-matching'

vi.mock('@/lib/data/load', () => ({ getCatalogData: async () => ({
  universities: [{ slug: 'one' }, { slug: 'two' }, { slug: 'empty' }],
}) }))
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
  it('starts with confirmed matches even for an unscoped visitor and never presents a conflict as a match', async () => {
    vi.stubEnv('NEXT_PUBLIC_SITE_URL', origin)
    vi.mocked(studentMatchCatalog).mockReturnValue([
      { ...row, id: 'third-party', cycleId: 'listing', bestRank: 1, university: 'Ranked', verificationTier: 'collected_third_party' },
      { ...row, id: 'official', cycleId: 'current', verificationTier: 'verified' },
      { ...row, id: 'other-intake', cycleId: 'wrong-intake', intake: { value: '2027-spring', url: proof } },
    ])
    const result = await (await POST(request({ locale: 'en', profile }))).json()
    expect(result.matches.map((match: { row: MatchOpportunity }) => match.row.id)).toEqual(['official', 'third-party'])
    expect(result.totals).toMatchObject({ confirmed: 1, needsVerification: 1, conflicts: 1 })
    expect(result.nearMatches[0].row.id).toBe('other-intake')
  })

  it('scopes every result to the catalog university, including near misses, without matching by display name', async () => {
    vi.stubEnv('NEXT_PUBLIC_SITE_URL', origin)
    vi.mocked(studentMatchCatalog).mockReturnValue([
      { ...row, universitySlug: 'one' },
      { ...row, id: 'acct', name: 'Accountancy', universitySlug: 'two', cycleId: 'cross-school' },
      { ...row, id: 'mgmt', name: 'Management', cycleId: 'unresolved', verificationTier: 'collected_third_party' },
      { ...row, id: 'it', name: 'IT', universitySlug: 'two', cycleId: 'near-miss', budget: { value: 40000, url: proof } },
    ])
    const query = { locale: 'en', profile }
    const scoped = await POST(request({ ...query, school: 'one' }))
    expect(scoped.status).toBe(200)
    const data = await scoped.json()
    expect(data.totals).toEqual({ matching: 1, confirmed: 1, needsVerification: 0, conflicts: 0 })
    expect(data.matches[0].row.universitySlug).toBe('one')
    expect(JSON.stringify(data)).not.toMatch(/cross-school|near-miss|unresolved/)
    expect((await (await POST(request({ ...query, school: 'empty' }))).json()).matches).toEqual([])
    expect((await (await POST(request(query))).json()).totals.matching).toBe(3)
    for (const school of ['made-up', 'Example University', ['one'], '../one']) {
      expect((await POST(request({ ...query, school }))).status).toBe(400)
    }
  })

  it('narrows the full pool by preset title before ranking, counting and suggesting alternatives', async () => {
    vi.stubEnv('NEXT_PUBLIC_SITE_URL', origin)
    vi.mocked(studentMatchCatalog).mockReturnValue([
      row,
      { ...row, id: 'acct', cycleId: 'acct-27', name: 'Master of Accountancy' },
      { ...row, id: 'undergrad', cycleId: 'ug', name: 'Accounting', degree: { value: 'bachelor', url: proof } },
      { ...row, id: 'chinese', cycleId: 'zh', name: 'Accounting', language: { value: ['Chinese'], url: proof } },
      { ...row, id: 'other', cycleId: 'other-27', name: 'Marketing', budget: { value: 32000, url: proof } },
    ])
    const query = { locale: 'en', profile, programScope: 'accounting' }
    const result = await (await POST(request(query))).json()
    expect(result.totals).toMatchObject({ matching: 1, confirmed: 1, conflicts: 0 })
    expect(result.matches).toHaveLength(1)
    expect(result.matches[0].row.id).toBe('acct')
    expect(result.nearMatches).toEqual([])
    const empty = await (await POST(request({ ...query, programScope: 'mbbs' }))).json()
    expect(empty.matches).toEqual([])
    expect(empty.totals.matching).toBe(0)
    expect((await POST(request({ ...query, programScope: 'random input' }))).status).toBe(400)
  })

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
    expect(payload.totals).toEqual({ matching: 8, confirmed: 8, needsVerification: 0, conflicts: 0 })
    expect(payload.matches).toHaveLength(5)
    expect(payload.confirmedMatches).toHaveLength(8)
    expect(payload.needsVerification).toEqual([])
    expect(payload.nearMatches).toEqual([])
    expect(payload.matches.every(({ row: record }: { row: MatchOpportunity }) => record.track === 'English')).toBe(true)
    expect(payload.matches[0].row.languageConditions.url).toBe(proof)
  })

  it('places unknown teaching-language cycles into needsVerification rather than confirmedMatches when language is requested', async () => {
    vi.stubEnv('NEXT_PUBLIC_SITE_URL', origin)
    const unknownLang: MatchOpportunity = { ...row, id: 'unknown-lang', cycleId: 'cycle-unknown', track: '', language: null }
    vi.mocked(studentMatchCatalog).mockReturnValue([row, unknownLang])
    const response = await POST(request({ locale: 'zh', profile: { education: '', language: 'English', budget: '', intake: '', degree: 'master' } }))
    expect(response.status).toBe(200)
    const payload = await response.json()
    expect(payload.totals).toEqual({ matching: 2, confirmed: 1, needsVerification: 1, conflicts: 0 })
    expect(payload.confirmedMatches.map((m: { row: MatchOpportunity }) => m.row.id)).toEqual(['example-program'])
    expect(payload.needsVerification.map((m: { row: MatchOpportunity }) => m.row.id)).toEqual(['unknown-lang'])
    expect(payload.needsVerification[0].reasons).toContainEqual({ key: 'language', state: 'unknown' })
  })

  it('accepts structured language scores and expected graduation while rejecting arbitrary text', async () => {
    vi.stubEnv('NEXT_PUBLIC_SITE_URL', origin)
    vi.mocked(studentMatchCatalog).mockReturnValue([row])
    const ok = await POST(request({
      locale: 'en',
      profile: { ...profile, inProgressLevel: 'master', expectedGraduation: '2027-08', languageScores: ['IELTS 7.0', 'HSK 5 (210)'] },
    }))
    expect(ok.status).toBe(200)
    const payload = await ok.json()
    expect(payload.confirmedMatches[0].reasons).toContainEqual({ key: 'languageProof', state: 'met', url: proof })

    const bad = await POST(request({ locale: 'en', profile: { ...profile, languageScores: ['free text injection'] } }))
    expect(bad.status).toBe(400)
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

  it('accepts applicantTier and returns 5 diversified top-university matches ahead of rank 300+ rows', async () => {
    vi.stubEnv('NEXT_PUBLIC_SITE_URL', origin)
    const makeUni = (id: string, university: string, rank: number, tier: MatchOpportunity['verificationTier']): MatchOpportunity => ({
      ...row,
      id,
      slug: id,
      cycleId: `cycle-${id}`,
      university,
      qsRank: rank,
      bestRank: rank,
      verificationTier: tier,
      ...(tier === 'partial_official' ? { needsRefresh: true, education: null } : {}),
    })
    vi.mocked(studentMatchCatalog).mockReturnValue([
      makeUni('u350', 'Regional #350 University', 350, 'verified'),
      makeUni('pku', 'Peking University', 13, 'partial_official'),
      makeUni('thu', 'Tsinghua University', 14, 'partial_official'),
      makeUni('fdu', 'Fudan University', 26, 'verified'),
      makeUni('sjtu', 'Shanghai Jiao Tong University', 36, 'partial_official'),
      makeUni('zju', 'Zhejiang University', 47, 'partial_official'),
    ])
    const response = await POST(request({
      locale: 'en',
      profile: { ...profile, applicantTier: 'distinguished' },
    }))
    expect(response.status).toBe(200)
    const payload = await response.json()
    expect(payload.matches).toHaveLength(5)
    expect(new Set(payload.matches.map((m: { row: MatchOpportunity }) => m.row.university)).size).toBe(5)
    expect(payload.matches.every((m: { row: MatchOpportunity }) => (m.row.bestRank ?? 999) <= 50)).toBe(true)
  })
})
