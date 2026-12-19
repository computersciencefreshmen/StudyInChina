import { describe, expect, it, vi } from 'vitest'

vi.mock('server-only', () => ({}))

import sources from '../../content/data/sources.json'
import cities from '../../content/data/cities.json'
import universities from '../../content/data/universities.json'
import programs from '../../content/data/programs.json'
import scholarships from '../../content/data/scholarships.json'
import admissionCycles from '../../content/data/admission-cycles.json'
import { bundleSchema } from '@/lib/data/schema'
import {
  buildStudentMatches,
  matchOpportunity,
  matchesTeachingLanguage,
  selectDiversePreview,
  type MatchOpportunity,
} from '@/lib/student-matching'
import { expandedStudentMatchCatalog, studentMatchCatalog } from '@/lib/student-matching-data'
import type { ThirdPartyProgram } from '@/lib/third-party-programs'

const TODAY = '2026-12-05'

describe('sprint 1 matching pool, Bilingual compatibility & ranking backfill', () => {
  it('treats Bilingual teaching language as compatible with both English and Chinese', () => {
    expect(matchesTeachingLanguage(['Bilingual'], 'English')).toBe(true)
    expect(matchesTeachingLanguage(['Bilingual'], 'Chinese')).toBe(true)
    expect(matchesTeachingLanguage(['Bilingual'], 'Russian')).toBe(false)
    expect(matchesTeachingLanguage(['Bilingual'], '')).toBe(false)

    expect(matchesTeachingLanguage(['English'], 'English')).toBe(true)
    expect(matchesTeachingLanguage(['English'], 'Chinese')).toBe(false)
    expect(matchesTeachingLanguage(['Chinese'], 'Chinese')).toBe(true)
    expect(matchesTeachingLanguage(['Chinese'], 'English')).toBe(false)
    expect(matchesTeachingLanguage(['English', 'Chinese'], 'English')).toBe(true)
    expect(matchesTeachingLanguage(['English', 'Chinese'], 'Chinese')).toBe(true)

    const url = 'https://admissions.example.edu/bilingual'
    const bilingualRow: MatchOpportunity = {
      id: 'bilingual-prog',
      slug: 'bilingual-prog',
      cycleId: 'bilingual-cycle',
      name: 'Intelligent Art and Design Innovation',
      university: 'Tsinghua University',
      year: '2027-2028',
      track: '',
      round: 'bilingual-track',
      education: { value: ["Applicants must hold a bachelor's degree or above."], url },
      language: { value: ['Bilingual'], url },
      languageConditions: { value: ['English or Chinese proficiency required per bilingual track'], url },
      degree: { value: 'master', url },
      budget: null,
      intake: { value: '2027-autumn', url },
    }
    expect(
      matchOpportunity({ education: 'bachelor', language: 'English', budget: '', intake: '', degree: 'master' }, bilingualRow)
        .find(r => r.key === 'language'),
    ).toEqual({ key: 'language', state: 'met', url })
    expect(
      matchOpportunity({ education: 'bachelor', language: 'Chinese', budget: '', intake: '', degree: 'master' }, bilingualRow)
        .find(r => r.key === 'language'),
    ).toEqual({ key: 'language', state: 'met', url })
  })

  it('includes Tsinghua SIGS and SJTU Design in studentMatchCatalog with zero false language conflicts', () => {
    const data = bundleSchema.parse({ sources, cities, universities, programs, scholarships, admissionCycles })
    const rows = studentMatchCatalog(data, 'en', TODAY)

    const tsinghuaSigs = rows.find(r => r.id === 'program-vm-tsinghua-sigs-iadi-master')
    const sjtuDesign = rows.find(r => r.id === 'program-vm-sjtu-design-international-master')

    expect(tsinghuaSigs).toBeDefined()
    expect(sjtuDesign).toBeDefined()
    expect(tsinghuaSigs?.language?.value).toEqual(['Bilingual'])
    expect(sjtuDesign?.language?.value).toEqual(['Bilingual'])
    expect(tsinghuaSigs?.qsRank).toBe(14)
    expect(tsinghuaSigs?.bestRank).toBe(11)
    expect(tsinghuaSigs?.bestRankSystem).toBe('the')
    expect(sjtuDesign?.qsRank).toBe(36)
    expect(sjtuDesign?.bestRank).toBe(27)
    expect(sjtuDesign?.bestRankSystem).toBe('arwu')

    for (const language of ['English', 'Chinese'] as const) {
      const result = buildStudentMatches(
        { education: 'bachelor', language, budget: '', intake: '', degree: 'master' },
        rows,
      )
      const confirmedIds = new Set(result.confirmedMatches.map(m => m.row.id))
      const nearConflictIds = new Set(result.nearMatches.map(m => m.row.id))
      expect(confirmedIds.has('program-vm-tsinghua-sigs-iadi-master')).toBe(true)
      expect(confirmedIds.has('program-vm-sjtu-design-international-master')).toBe(true)
      expect(nearConflictIds.has('program-vm-tsinghua-sigs-iadi-master')).toBe(false)
      expect(nearConflictIds.has('program-vm-sjtu-design-international-master')).toBe(false)
    }
  })

  it('exposes qsRank, bestRank, and bestRankSystem on >= 80% of Top-5 Master+English matches', () => {
    const data = bundleSchema.parse({ sources, cities, universities, programs, scholarships, admissionCycles })
    const rows = studentMatchCatalog(data, 'en', TODAY)
    const result = buildStudentMatches(
      { education: 'bachelor', language: 'English', budget: '', intake: '', degree: 'master' },
      rows,
    )

    const top5 = selectDiversePreview(result.confirmedMatches, 5, 2)
    expect(top5).toHaveLength(5)
    const withRank = top5.filter(m => m.row.qsRank !== undefined || m.row.bestRank !== undefined)
    expect(withRank.length / top5.length).toBeGreaterThanOrEqual(0.8)

    for (const item of rows) {
      if (item.bestRank !== undefined) {
        expect(['qs', 'the', 'usnews', 'arwu']).toContain(item.bestRankSystem)
      }
    }
  })

  it('places needsRefresh official items in needsVerification, excludes archived/withdrawn, and wires collected intake/applicationState/degree', () => {
    const data = bundleSchema.parse({ sources, cities, universities, programs, scholarships, admissionCycles })
    const archivedIds = new Set(data.programs.filter(p => p.status === 'archived').map(p => p.id))
    const baseRows = studentMatchCatalog(data, 'en', TODAY)
    expect(baseRows.some(r => archivedIds.has(r.id))).toBe(false)

    // Needs-refresh official item must go to needsVerification (never confirmedMatches)
    const sample = baseRows.find(r => r.language?.value.includes('English'))!
    const refreshResult = buildStudentMatches(
      { education: '', language: 'English', budget: '', intake: '', degree: sample.degree?.value ?? 'master' },
      [{ ...sample, verificationTier: 'partial_official', needsRefresh: true }],
    )
    expect(refreshResult.confirmedMatches).toHaveLength(0)
    expect(refreshResult.needsVerification.map(m => m.row.id)).toContain(sample.id)

    // Collected record with startDate, future deadline, and recoverable degree in name
    const feed: ThirdPartyProgram[] = [
      {
        id: 'cucas-match-test',
        sourceId: 'match-test',
        schoolId: 'cucas-tsinghua',
        schoolName: 'Tsinghua University',
        provider: 'CUCAS',
        name: 'Master of Computer Science',
        sourceUrl: 'https://tsinghua.cucas.cn/match-test',
        fetchedAt: '2026-12-05T00:00:00Z',
        status: 'extracted',
        official: false,
        admissionYear: null,
        fields: {
          language: 'English',
          startDate: 'Sep 1 , 2027',
          deadline: 'Jun 30 , 2027',
          tuition: '25000 CNY/year',
        },
      },
      {
        id: 'cucas-closed-test',
        sourceId: 'closed-test',
        schoolId: 'cucas-tsinghua',
        schoolName: 'Tsinghua University',
        provider: 'CUCAS',
        name: 'Master of Closed Studies',
        sourceUrl: 'https://tsinghua.cucas.cn/closed-test',
        fetchedAt: '2026-12-05T00:00:00Z',
        status: 'extracted',
        official: false,
        admissionYear: null,
        fields: {
          degree: 'Master',
          language: 'English',
          deadline: '2025-05-01',
        },
      },
    ]
    const expanded = expandedStudentMatchCatalog(data, feed, 'en', TODAY, 'match-rev')
    const openRow = expanded.find(r => r.id === 'cucas-match-test')
    const closedRow = expanded.find(r => r.id === 'cucas-closed-test')
    expect(openRow?.degree?.value).toBe('master')
    expect(openRow?.intake?.value).toBe('2027-autumn')
    expect(openRow?.applicationState).toBe('open')
    expect(openRow?.deadline?.value).toBe('2027-06-30')
    expect(closedRow?.applicationState).toBe('closed')
  })

  it('includes both partial_official and collected_third_party in needsVerification when >48 partial_official candidates match', () => {
    const url = 'https://admissions.example.edu/program'
    const partialRows: MatchOpportunity[] = Array.from({ length: 55 }, (_, i) => ({
      id: `partial-off-${i}`,
      slug: `partial-off-${i}`,
      cycleId: `official:partial-off-${i}`,
      name: `Partial Official Program ${i}`,
      university: `University P${i % 10}`,
      year: '',
      track: '',
      round: '',
      education: null,
      language: { value: ['English'], url },
      budget: null,
      intake: null,
      languageConditions: null,
      verificationTier: 'partial_official',
      needsRefresh: true,
    }))
    const collectedRows: MatchOpportunity[] = Array.from({ length: 20 }, (_, i) => ({
      id: `collected-tp-${i}`,
      slug: `collected-tp-${i}`,
      cycleId: `collected:collected-tp-${i}`,
      name: `Collected Program ${i}`,
      university: `University C${i % 10}`,
      year: '',
      track: 'English',
      round: '',
      education: null,
      language: { value: ['English'], url },
      budget: null,
      intake: null,
      languageConditions: null,
      verificationTier: 'collected_third_party',
    }))

    const res = buildStudentMatches(
      { education: '', language: 'English', budget: '', intake: '' },
      [...partialRows, ...collectedRows],
    )

    expect(res.totals.needsVerification).toBe(75)
    expect(res.needsVerification).toHaveLength(48)
    const partialInVerify = res.needsVerification.filter(m => m.row.verificationTier === 'partial_official')
    const collectedInVerify = res.needsVerification.filter(m => m.row.verificationTier === 'collected_third_party')
    expect(partialInVerify).toHaveLength(32)
    expect(collectedInVerify).toHaveLength(16)
    expect(res.needsVerification[0]?.row.verificationTier).toBe('partial_official')
  })

  it('returns 5 diversified elite matches for distinguished Bachelor->Master CS profile and preserves PKU/USTC rankings past reviewAfter', () => {
    const data = bundleSchema.parse({ sources, cities, universities, programs, scholarships, admissionCycles })
    const expanded = expandedStudentMatchCatalog(data, [], 'en', '2026-12-19', 's3-rank-check')

    const pkuRow = expanded.find(r => r.university === 'Peking University')
    const ustcRow = expanded.find(r => r.university === 'University of Science and Technology of China')
    expect(pkuRow?.qsRank).toBe(13)
    expect(pkuRow?.bestRank).toBe(13)
    expect(ustcRow?.bestRank).toBe(39)

    const result = buildStudentMatches(
      {
        education: 'bachelor',
        degree: 'master',
        field: 'computing-data',
        language: 'English',
        budget: '',
        intake: '',
        applicantTier: 'distinguished',
      },
      expanded,
    )
    expect(result.matches).toHaveLength(5)
    expect(new Set(result.matches.map(m => m.row.university)).size).toBe(5)
    expect((result.matches[0]?.row.bestRank ?? 999)).toBeLessThanOrEqual(100)
  })
})
