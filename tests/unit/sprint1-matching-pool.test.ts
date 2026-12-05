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
import { studentMatchCatalog } from '@/lib/student-matching-data'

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
})
