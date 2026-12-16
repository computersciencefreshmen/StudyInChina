import { describe, expect, it } from 'vitest'
import admissionCycles from '../../content/data/admission-cycles.json'
import cities from '../../content/data/cities.json'
import programs from '../../content/data/programs.json'
import scholarships from '../../content/data/scholarships.json'
import sources from '../../content/data/sources.json'
import universities from '../../content/data/universities.json'
import type { AdmissionCycle, DataBundle } from '@/lib/data/types'
import {
  parseProgramCatalogFilters,
  programCatalogHref,
  queryProgramCatalog,
} from '@/lib/program-catalog'

const data = {
  admissionCycles,
  cities,
  programs,
  scholarships,
  sources,
  universities,
} as DataBundle

function tuitionFixture(): DataBundle {
  const fixturePrograms = data.programs.slice(0, 4).map((program, index) => ({
    ...program,
    id: `tuition-program-${index + 1}`,
    slug: `tuition-program-${index + 1}`,
    name: { en: `Tuition program ${index + 1}` },
    status: 'verified' as const,
  }))
  const cycleFacts = [
    { tuitionCny: 50_000, tuitionStatus: 'reference' as const },
    { tuitionCny: 30_000, tuitionStatus: 'confirmed' as const },
    { tuitionCny: null, tuitionStatus: null },
    { tuitionCny: 10_000, tuitionStatus: 'confirmed' as const },
  ]

  return {
    ...data,
    programs: fixturePrograms,
    admissionCycles: fixturePrograms.map((program, index) => ({
      id: `tuition-cycle-${index + 1}`,
      programId: program.id,
      academicYear: '2026-2027',
      intake: 'autumn' as const,
      opensOn: null,
      closesOn: null,
      dateStatus: 'not-announced' as const,
      tuitionPeriod: cycleFacts[index]!.tuitionCny === null
        ? null
        : 'academic-year' as const,
      applicationFeeCny: null,
      sourceIds: [],
      verifiedAt: '2026-08-25',
      reviewAfter: '2026-09-25',
      status: 'verified' as const,
      ...cycleFacts[index]!,
    })),
  }
}

describe('server-side program catalogue', () => {
  it('matches both actual languages without joining separate monolingual admission tracks', () => {
    const fixture = tuitionFixture()
    fixture.programs = fixture.programs.map((program, index) => ({ ...program,
      teachingLanguages: index === 2 ? ['English'] : ['Chinese', 'English'] }))
    fixture.admissionCycles = fixture.admissionCycles.flatMap<AdmissionCycle>((cycle, index) => index === 1 ? [
      { ...cycle, id: `${cycle.id}-cn`, teachingLanguage: 'Chinese' as const,
        opensOn: '2026-10-01', closesOn: '2027-05-31', dateStatus: 'published' as const },
      { ...cycle, id: `${cycle.id}-en`, teachingLanguage: 'English' as const,
        opensOn: '2027-01-01', closesOn: '2027-05-31', dateStatus: 'published' as const },
    ] : [{ ...cycle, opensOn: null, closesOn: '2027-05-31', dateStatus: 'published' as const }])
    const ids = (params: Record<string, string>) => queryProgramCatalog(fixture,
      parseProgramCatalogFilters(params), '2026-12-02').items.map(item => item.program.id)

    expect(ids({ language: 'Bilingual' })).toEqual(['tuition-program-1', 'tuition-program-4'])
    expect(ids({ language: 'Bilingual', applicationState: 'dates-published' }))
      .toEqual(['tuition-program-1', 'tuition-program-4'])
    expect(ids({ language: 'Chinese', applicationState: 'open' })).toEqual(['tuition-program-2'])
    expect(ids({ language: 'English', applicationState: 'open' })).toEqual([])
    expect(ids({ language: 'English', applicationState: 'upcoming' })).toEqual(['tuition-program-2'])
    const unconfirmed = { ...fixture, programs: [{ ...fixture.programs[0]!,
      discovery: { currentFacts: false, currentFieldPaths: [] } }] }
    expect(queryProgramCatalog(unconfirmed, parseProgramCatalogFilters({ language: 'Bilingual' }), '2026-12-02').total).toBe(0)
  })

  it('returns the same annual track that satisfies all selected cycle filters', () => {
    const fixture = tuitionFixture()
    const program = { ...fixture.programs[0]!, teachingLanguages: ['English'] }
    const base = { ...fixture.admissionCycles[0]!, teachingLanguage: 'English' as const,
      applicationRound: 'General', dateStatus: 'published' as const, tuitionStatus: 'confirmed' as const }
    const spring: AdmissionCycle = { ...base, id: 'spring', intake: 'spring', opensOn: '2026-10-01',
      closesOn: '2027-02-01', tuitionCny: 10000 }
    const autumn: AdmissionCycle = { ...base, id: 'autumn', intake: 'autumn', opensOn: '2027-01-01',
      closesOn: '2027-05-31', tuitionCny: 30000 }
    fixture.programs = [program]
    fixture.admissionCycles = [spring, autumn]
    for (const params of [{ intake: 'autumn' }, { applicationState: 'upcoming' }, { tuition: '20000-40000' }]) {
      const result = queryProgramCatalog(fixture, parseProgramCatalogFilters({ language: 'English', ...params }), '2026-12-02')
      expect(result.items.map(item => item.cycle?.id)).toEqual(['autumn'])
    }
    expect(queryProgramCatalog(fixture, parseProgramCatalogFilters({ language: 'English',
      intake: 'autumn', applicationState: 'open' }), '2026-12-02').total).toBe(0)
  })

  it('exposes distinct published-date and rolling filters while open continues to include rolling', () => {
    const fixture = tuitionFixture()
    fixture.admissionCycles = fixture.admissionCycles.map((cycle, index) => ({ ...cycle,
      opensOn: index === 0 ? '2026-10-01' : null,
      closesOn: index < 2 ? '2027-05-31' : null,
      dateStatus: index < 2 ? 'published' : index === 2 ? 'rolling' : 'not-announced',
    }))
    const ids = (state: string) => queryProgramCatalog(fixture,
      parseProgramCatalogFilters({ applicationState: state }), '2026-12-02').items.map(item => item.program.id)

    expect(ids('dates-published')).toEqual(['tuition-program-2'])
    expect(ids('rolling')).toEqual(['tuition-program-3'])
    expect(ids('open')).toEqual(['tuition-program-1', 'tuition-program-3'])
    expect(ids('not-announced')).toEqual(['tuition-program-4'])
    expect(programCatalogHref('en', parseProgramCatalogFilters({ applicationState: 'dates-published' })))
      .toContain('applicationState=dates-published')
  })

  it('normalizes filters and returns only the requested 24-record page', () => {
    const filters = parseProgramCatalogFilters({ discipline: 'engineering', page: '1' })
    const result = queryProgramCatalog(data, filters, '2026-08-05')

    expect(filters.discipline).toBe('engineering-technology')
    expect(result.total).toBeGreaterThan(24)
    expect(result.items).toHaveLength(24)
    expect(result.items.every(({ program }) => program.id && program.universityId)).toBe(true)
  })

  it('preserves shareable filters while changing pages', () => {
    const filters = parseProgramCatalogFilters({
      q: 'Chinese',
      degree: 'master',
      city: 'beijing',
      scholarship: 'linked',
      sort: 'deadline',
    })
    const href = programCatalogHref('en', filters, 2)

    expect(href).toContain('/en/programs?')
    expect(href).toContain('q=Chinese')
    expect(href).toContain('degree=master')
    expect(href).toContain('city=beijing')
    expect(href).toContain('scholarship=linked')
    expect(href).toContain('sort=deadline')
    expect(href).toContain('page=2')
  })

  it('keeps stale identities browseable without classifying them as current unknown facts', () => {
    const staleProgram = {
      ...data.programs[0],
      status: 'stale' as const,
      teachingLanguages: [],
      durationMonths: null,
      applyUrl: null,
      languageRequirements: [],
    }
    const fixture = { ...data, programs: [staleProgram], admissionCycles: [] }

    expect(queryProgramCatalog(
      fixture,
      parseProgramCatalogFilters({}),
      '2026-08-25',
    ).total).toBe(1)
    expect(queryProgramCatalog(
      fixture,
      parseProgramCatalogFilters({ applicationState: 'not-announced' }),
      '2026-08-25',
    ).total).toBe(0)
    expect(queryProgramCatalog(
      fixture,
      parseProgramCatalogFilters({ tuition: 'unknown' }),
      '2026-08-25',
    ).total).toBe(0)
  })

  it('treats reference tuition as unknown rather than as a current known or ranged fee', () => {
    const fixture = tuitionFixture()

    expect(queryProgramCatalog(
      fixture,
      parseProgramCatalogFilters({ tuition: 'known' }),
      '2026-08-25',
    ).items.map(({ program }) => program.id)).toEqual([
      'tuition-program-2',
      'tuition-program-4',
    ])
    expect(queryProgramCatalog(
      fixture,
      parseProgramCatalogFilters({ tuition: 'unknown' }),
      '2026-08-25',
    ).items.map(({ program }) => program.id)).toEqual([
      'tuition-program-1',
      'tuition-program-3',
    ])
    expect(queryProgramCatalog(
      fixture,
      parseProgramCatalogFilters({ tuition: 'under-20000' }),
      '2026-08-25',
    ).items.map(({ program }) => program.id)).toEqual(['tuition-program-4'])
    expect(queryProgramCatalog(
      fixture,
      parseProgramCatalogFilters({ tuition: '20000-40000' }),
      '2026-08-25',
    ).items.map(({ program }) => program.id)).toEqual(['tuition-program-2'])
    expect(queryProgramCatalog(
      fixture,
      parseProgramCatalogFilters({ tuition: 'over-40000' }),
      '2026-08-25',
    ).total).toBe(0)
  })

  it('sorts only confirmed current tuition and keeps reference and unknown fees stably last', () => {
    const fixture = tuitionFixture()

    expect(queryProgramCatalog(
      fixture,
      parseProgramCatalogFilters({ sort: 'tuition-asc' }),
      '2026-08-25',
    ).items.map(({ program }) => program.id)).toEqual([
      'tuition-program-4',
      'tuition-program-2',
      'tuition-program-1',
      'tuition-program-3',
    ])
    expect(queryProgramCatalog(
      fixture,
      parseProgramCatalogFilters({ sort: 'tuition-desc' }),
      '2026-08-25',
    ).items.map(({ program }) => program.id)).toEqual([
      'tuition-program-2',
      'tuition-program-4',
      'tuition-program-1',
      'tuition-program-3',
    ])
  })

  it('rejects unsupported filter values instead of passing them to queries', () => {
    const filters = parseProgramCatalogFilters({ degree: 'invalid', scholarship: 'anything', sort: 'drop-table' })

    expect(filters.degree).toBe('')
    expect(filters.scholarship).toBe('')
    expect(filters.sort).toBe('default')
  })

  it('omits partialPage from href when <= 1 and preserves it when > 1', () => {
    const first = parseProgramCatalogFilters({ degree: 'master', partialPage: '1' })
    expect(first.partialPage).toBeUndefined()
    expect(programCatalogHref('en', first)).not.toContain('partialPage')

    const second = parseProgramCatalogFilters({ degree: 'master', partialPage: '2' })
    expect(second.partialPage).toBe(2)
    expect(programCatalogHref('en', second)).toContain('partialPage=2')
    expect(programCatalogHref('en', second, 1, 1)).not.toContain('partialPage')
  })

  it('evaluates language and discipline on revived needsRefresh records with discovery metadata unless conflicted', () => {
    const fixture = tuitionFixture()
    const baseProgram = {
      ...fixture.programs[0]!,
      name: { en: 'Applied Physics' },
      discipline: 'science' as const,
      teachingLanguages: ['English'],
      status: 'stale' as const,
      needsRefresh: true,
    }
    const revivedDiscovery = {
      ...baseProgram,
      id: 'revived-discovery-ok',
      slug: 'revived-discovery-ok',
      discovery: {
        identityAcceptedAt: '2026-08-01',
        currentFacts: false,
        currentFieldPaths: [],
      },
    }
    const conflictedLang = {
      ...baseProgram,
      id: 'revived-conflict-lang',
      slug: 'revived-conflict-lang',
      discovery: {
        identityAcceptedAt: '2026-08-01',
        currentFacts: false,
        currentFieldPaths: [],
        fieldStates: { teachingLanguages: 'conflict' },
      },
    }
    const conflictedDisc = {
      ...baseProgram,
      id: 'revived-conflict-disc',
      slug: 'revived-conflict-disc',
      discovery: {
        identityAcceptedAt: '2026-08-01',
        currentFacts: false,
        currentFieldPaths: [],
        fieldStates: { discipline: 'conflict' },
      },
    }
    const strictDiscoveryOnly = {
      ...baseProgram,
      id: 'strict-discovery-unconfirmed',
      slug: 'strict-discovery-unconfirmed',
      needsRefresh: undefined,
      discovery: {
        identityAcceptedAt: '2026-08-01',
        currentFacts: false,
        currentFieldPaths: [],
      },
    }
    delete (strictDiscoveryOnly as { needsRefresh?: boolean }).needsRefresh

    const scoped: DataBundle = {
      ...fixture,
      programs: [revivedDiscovery, conflictedLang, conflictedDisc, strictDiscoveryOnly],
      admissionCycles: [],
    }

    const byLang = queryProgramCatalog(scoped, parseProgramCatalogFilters({ language: 'English' }), '2026-12-02')
    expect(byLang.items.map((item) => item.program.id)).toEqual([
      'revived-discovery-ok',
      'revived-conflict-disc',
    ])

    const byDiscipline = queryProgramCatalog(scoped, parseProgramCatalogFilters({ discipline: 'science' }), '2026-12-02')
    expect(byDiscipline.items.map((item) => item.program.id)).toEqual([
      'revived-discovery-ok',
      'revived-conflict-lang',
    ])
  })
})
