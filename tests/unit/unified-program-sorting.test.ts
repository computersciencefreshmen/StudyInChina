import { afterEach, describe, expect, it, vi } from 'vitest'
import { unifiedProgramSlug } from '@/lib/catalog/unified-program-identity'
import * as parsers from '@/lib/catalog/unified-program-parsers'
import { comparePartialCandidates, sortPartialCandidates, sortUnifiedMatches } from '@/lib/catalog/unified-program-sorting'
import type { CollectedProgramItem, ReviewedProgramItem, UnifiedProgramItem } from '@/lib/catalog/unified-program-types'

const today = '2026-12-31'
const audit = { status: 'verified' as const, verifiedAt: today, reviewAfter: '2027-01-31', sourceIds: ['official'] }

function reviewed(slug: string, name: string): ReviewedProgramItem {
  return {
    university: {
      ...audit, id: 'alpha', slug: 'alpha', name: { en: 'Alpha' }, cityId: 'city', region: null,
      officialUrl: 'https://alpha.edu.cn', admissionsUrl: null, summary: null, featured: false,
    },
    program: {
      ...audit, id: slug, slug, name: { en: name }, universityId: 'alpha', degreeLevel: 'master',
      discipline: 'engineering', teachingLanguages: ['English'], durationMonths: 24,
      programUrl: 'https://alpha.edu.cn/program', applyUrl: null, languageRequirements: [],
    },
    cycle: undefined,
  }
}

function collected(id: string, name: string, schoolName = 'Alpha', tuition?: string, deadline?: string): CollectedProgramItem {
  return {
    collected: {
      id, name, schoolName, schoolId: 'school', provider: 'example', sourceId: id, status: 'extracted',
      sourceUrl: 'https://example.org/program', official: false, admissionYear: null, fields: { tuition, deadline },
    },
    sources: [], languages: ['English'], degree: 'master',
  }
}

afterEach(() => { vi.restoreAllMocks() })

describe('public programme sort keys', () => {
  it('round-robins title-ordered schools inside each tier and normalizes each spelling only once', () => {
    const late = reviewed('late', 'A')
    late.program.needsRefresh = true
    const paused = reviewed('paused', 'A')
    paused.program.lifecycleState = 'paused'
    const rows = [
      collected('e', 'E'), collected('b', 'B', 'ＡＬＰＨＡ'), collected('d', 'D', 'Gamma'),
      collected('c', 'C', 'Beta'), collected('a', 'A'), collected('f', 'F'), collected('g', 'G', 'Beta'),
      paused, late, reviewed('fresh', 'Z'),
    ]
    const normalize = vi.spyOn(parsers, 'normalizeProgramIdentity')
    expect(sortUnifiedMatches(rows, 'default', today)).toBe(rows)
    expect(rows.map(unifiedProgramSlug)).toEqual(['fresh', 'late', 'paused', 'a', 'c', 'd', 'b', 'g', 'e', 'f'])
    expect(normalize).toHaveBeenCalledTimes(4)
  })

  it('preserves stable title and slug ties, and reevaluates verification at the day boundary', () => {
    const a = reviewed('a', 'Common')
    a.program.reviewAfter = today
    const b = reviewed('b', 'Common')
    const first = collected('c', 'Common')
    const second = collected('c', 'Common')
    const rows = [first, b, second, a]
    expect(sortUnifiedMatches(rows, 'name', today)).toEqual([a, b, first, second])
    expect(sortUnifiedMatches(rows, 'name', '2027-01-01')).toEqual([b, a, first, second])
    expect(rows[2]).toBe(first)
    expect(rows[3]).toBe(second)
  })

  it('parses tuition once per collected row, leaves references last and observes edited amounts', () => {
    const reference = reviewed('reference', 'A')
    reference.cycle = {
      ...audit, id: 'cycle', programId: 'reference', academicYear: '2027', intake: 'autumn',
      opensOn: null, closesOn: null, dateStatus: 'rolling', tuitionCny: 1000,
      tuitionStatus: 'reference', applicationFeeCny: null,
    }
    const low = collected('low', 'Low', 'Alpha', '10000 CNY / year')
    const high = collected('high', 'High', 'Alpha', '20000 CNY / year')
    const unknown = collected('unknown', 'Unknown', 'Alpha', '5000 CNY / semester')
    const rows = [unknown, reference, high, low]
    const parse = vi.spyOn(parsers, 'parseAnnualTuitionCny')
    expect(sortUnifiedMatches(rows, 'tuition-asc', today)).toEqual([low, high, reference, unknown])
    expect(parse).toHaveBeenCalledTimes(3)
    expect(sortUnifiedMatches(rows, 'tuition-desc', today)).toEqual([high, low, reference, unknown])
    low.collected.fields.tuition = '30000 CNY / year'
    expect(sortUnifiedMatches(rows, 'tuition-desc', today)).toEqual([low, high, reference, unknown])
  })

  it('ranks future deadlines ascending, past deadlines descending and undated records last', () => {
    const due = collected('due', 'Due', 'Alpha', undefined, 'Dec 31, 2026')
    const next = collected('next', 'Next', 'Alpha', undefined, '2027-01-01')
    const old = collected('old', 'Old', 'Alpha', undefined, '2026-09-01')
    const rolling = collected('rolling', 'Rolling', 'Alpha', undefined, 'Rolling')
    const rows = [old, next, rolling, due]
    const parse = vi.spyOn(parsers, 'parseCollectedDeadline')
    expect(sortUnifiedMatches(rows, 'deadline', today)).toEqual([due, next, old, rolling])
    expect(parse).toHaveBeenCalledTimes(4)
    expect(sortUnifiedMatches(rows, 'deadline', '2027-01-01')).toEqual([next, due, old, rolling])
  })

  it('matches pairwise partial ordering with one evidence calculation per collected candidate', () => {
    const rows: UnifiedProgramItem[] = Array.from({ length: 97 }, (_, i) => {
      const tuition = ['30000 CNY / year', 'N/A', '4000 CNY / course', undefined][i % 4]
      const row = collected(String(i), i % 2 ? 'History' : '金融', 'Alpha', tuition)
      if (i % 3 === 0) row.degree = undefined
      return row
    })
    rows.push(reviewed('official', 'Official'))
    const expected = rows.slice().sort((a, b) => comparePartialCandidates(a, b, today))
    const parse = vi.spyOn(parsers, 'parseAnnualTuitionCny')
    expect(sortPartialCandidates(rows, today)).toBe(rows)
    expect(parse).toHaveBeenCalledTimes(97)
    expect(rows).toEqual(expected)
  })
})
