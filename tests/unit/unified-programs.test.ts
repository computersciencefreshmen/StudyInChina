import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { describe, expect, it, vi } from 'vitest'
import * as programFilters from '@/lib/catalog/unified-program-filters'
import type { AdmissionCycle, DataBundle, Program, Scholarship, University } from '@/lib/data/types'
import type { ThirdPartyProgram } from '@/lib/third-party-programs'
import {
  collectedDegree,
  combineProgramRecords,
  countUnifiedUniversityPrograms,
  loadExcludedCollectedIds,
  parseCollectedApplicationState,
  parseCollectedDeadline,
  parseCollectedIntake,
  queryUnifiedProgramData,
  recoverCollectedDegree,
  unifiedProgramSlug,
} from '@/lib/unified-programs'
import { parseProgramCatalogFilters, programCatalogHref } from '@/lib/program-catalog'
import { publicUnifiedProgram } from '@/lib/unified-program-public'

const today = '2026-11-17'
const audit = { status: 'verified' as const, verifiedAt: '2026-11-16', reviewAfter: '2027-11-17', sourceIds: ['official-source'] }
const university: University = { ...audit, id: 'alpha', slug: 'alpha-university', name: { en: 'Alpha University' }, cityId: 'city', region: null, officialUrl: 'https://alpha.edu.cn', admissionsUrl: null, summary: null, featured: false }
const reviewed: Program = { ...audit, id: 'core-computing', slug: 'core-computing', universityId: university.id, name: { en: 'Computer Science' }, degreeLevel: 'bachelor', discipline: 'engineering', teachingLanguages: ['English'], durationMonths: 48, programUrl: 'https://alpha.edu.cn/computing', applyUrl: null, languageRequirements: [] }
const data: DataBundle = { universities: [university], programs: [reviewed], admissionCycles: [], scholarships: [], cities: [], sources: [] }
const scholarship: Scholarship = { ...audit, id: 'funding', slug: 'funding', name: { en: 'Program funding' }, providerType: 'university', universityIds: [university.id], programIds: [reviewed.id], coverage: { tuition: 'full', accommodation: 'none', insurance: false, stipendCnyPerMonth: null }, deadline: '2027-06-01', applicationUrl: 'https://alpha.edu.cn/funding', summary: null }
function captured(id: string, name: string, overrides: Partial<ThirdPartyProgram> = {}): ThirdPartyProgram {
  return { id, sourceId: id, schoolId: 'cucas-alpha', schoolName: 'Alpha University', provider: 'CUCAS', name, sourceUrl: `https://alpha.cucas.cn/${id}`, fetchedAt: '2026-11-17T00:00:00Z', status: 'extracted', official: false, admissionYear: null, fields: { degree: 'Bachelor', language: 'English', tuition: '4000 CNY / course' }, ...overrides }
}
const filters = (values: Record<string, string> = {}) => parseProgramCatalogFilters(values)

describe('one program catalogue', () => {
  it('recognizes the observed degree labels including associate, *program, embedded, and Chinese tokens', () => {
    expect(collectedDegree("Bachelor's Degree")).toBe('bachelor')
    expect(collectedDegree('Master’s Degree')).toBe('master')
    expect(collectedDegree('Doctor Degree')).toBe('doctorate')
    expect(collectedDegree('Associate Degree')).toBe('other')
    expect(collectedDegree('BachelorProgram')).toBe('bachelor')
    expect(collectedDegree('MasterProgram')).toBe('master')
    expect(collectedDegree('DoctoralProgram')).toBe('doctorate')
    expect(collectedDegree('PhDProgram')).toBe('doctorate')
    expect(collectedDegree('NonDegreeProgram')).toBe('other')
    expect(collectedDegree('Bachelor Degree of Engineering')).toBe('bachelor')
    expect(collectedDegree('本科')).toBe('bachelor')
    expect(collectedDegree('硕士')).toBe('master')
    expect(collectedDegree('博士')).toBe('doctorate')
    expect(collectedDegree('专科')).toBe('other')
    expect(collectedDegree('非学历')).toBe('other')
    expect(collectedDegree('预科')).toBe('foundation')
    const masters = captured('master-apostrophe', 'Environmental Engineering', { fields: { degree: 'Master’s Degree', language: 'English' } })
    const result = queryUnifiedProgramData(data, [masters], filters({ degree: 'master', language: 'English' }), today, 'master-degrees')
    expect(result.total).toBe(1)
  })
  it('returns the filtered annual cycle in cards and the public API without replacing the cached default cycle', () => {
    const spring: AdmissionCycle = { ...audit, id: 'spring', programId: reviewed.id, academicYear: '2027',
      intake: 'spring', teachingLanguage: 'English', applicationRound: 'General', dateStatus: 'published',
      opensOn: '2026-11-01', closesOn: '2027-02-01', tuitionCny: 10000, tuitionPeriod: 'academic-year',
      tuitionStatus: 'confirmed', applicationFeeCny: 800 }
    const autumn: AdmissionCycle = { ...spring, id: 'autumn', intake: 'autumn', opensOn: '2027-01-01',
      closesOn: '2027-05-31', tuitionCny: 30000 }
    const scoped = { ...data, admissionCycles: [spring, autumn] }
    const combined = combineProgramRecords(scoped, [], today)
    const selectedFilters: Record<string, string>[] = [{ intake: 'autumn' }, { applicationState: 'upcoming' }, { tuition: '20000-40000' }]
    for (const values of selectedFilters) {
      const result = queryUnifiedProgramData(scoped, [], filters({ language: 'English', ...values }), today, 'rev', combined)
      expect(result.items).toHaveLength(1)
      expect(result.items[0]).toMatchObject({ cycle: { id: 'autumn', tuitionCny: 30000 } })
      expect(publicUnifiedProgram(result.items[0]!)).toMatchObject({ cycle: { id: 'autumn', intake: 'autumn' } })
    }
    expect(combined.items[0]).toMatchObject({ cycle: { id: 'spring', tuitionCny: 10000 } })
    expect(queryUnifiedProgramData(scoped, [], filters({ intake: 'autumn', applicationState: 'open' }), today, 'rev', combined).total).toBe(0)
  })

  it('searches the bound bilingual school name, quarantines test identities, and counts unknown budget evidence separately', () => {
    const bilingual = { ...data, universities: [{ ...university, name: { en: 'Alpha University', zh: '阿尔法大学' } }] }
    const rows = [captured('cucas-1', 'History'), captured('sicas-27165', 'Renamed'), captured('sicas-2', 'TEST 21')]
    const zh = queryUnifiedProgramData(bilingual, rows, filters({ q: '阿尔法大学' }), today, 'rev')
    const en = queryUnifiedProgramData(bilingual, rows, filters({ q: 'Alpha University' }), today, 'rev')
    expect(zh.items.map(unifiedProgramSlug)).toEqual(en.items.map(unifiedProgramSlug))
    expect(zh.total).toBe(2)
    const budget = queryUnifiedProgramData(bilingual, rows, filters({ tuition: 'under-20000' }), today, 'rev')
    expect(budget.sourceConditionsUnknown).toBe(1)
  })
  it('counts canonical captured and reviewed offerings together without URL-only placeholders or duplicate source aliases', () => {
    const emptyUniversity = { ...university, id: 'empty', slug: 'empty-university', name: { en: 'Empty University' } }
    const scopedData = { ...data, universities: [university, emptyUniversity] }
    const fields = { degree: 'Bachelor', language: 'English', duration: '4 Years', tuition: 'CNY 20000', startDate: '2027-09-01', deadline: '2027-07-01' }
    const records = [captured('first', 'Medicine', { fields }), captured('duplicate', 'Medicine', { fields }),
      captured('link-only', 'Not captured', { status: 'link_only', fields: {} }),
      captured('unmatched', 'Another programme', { schoolName: 'Alpha Medical University' })]
    const counts = countUnifiedUniversityPrograms(scopedData, records, today)
    expect(counts.get(university.id)).toBe(2)
    expect(counts.get(emptyUniversity.id)).toBe(0)
    expect(counts.get(university.id)).toBe(queryUnifiedProgramData(scopedData, records, filters({ institution: university.slug }), today, 'snapshot-one').total)
  })

  it('binds unique English punctuation variants and Chinese names to the same university across counts and institution filters', () => {
    const xian = { ...university, id: 'xian', slug: 'xian-university', name: { en: "Xi'an University", zh: '西安大学' } }
    const scopedData = { ...data, universities: [xian], programs: [{ ...reviewed, universityId: xian.id }] }
    const records = [captured('xian-en', 'Medicine', { schoolId: 'source-xian', schoolName: 'Xian University' }),
      captured('xian-zh', 'Economics', { schoolId: 'source-xian-zh', schoolName: '西安大学' })]
    expect(countUnifiedUniversityPrograms(scopedData, records, today).get(xian.id)).toBe(3)
    for (const institution of [xian.id, xian.slug, 'source-xian', 'source-xian-zh']) {
      expect(queryUnifiedProgramData(scopedData, records, filters({ institution }), today, 'snapshot-one').total).toBe(3)
    }
    expect(combineProgramRecords(scopedData, records, today).items.every(item => item.university?.id === xian.id)).toBe(true)
  })

  it('does not assign an ambiguous compact school name to the first university or conflate Medical and general universities', () => {
    const first = { ...university, id: 'first', slug: 'first', name: { en: 'AB University', zh: '甲大学' } }
    const second = { ...university, id: 'second', slug: 'second', name: { en: 'A B University', zh: '乙大学' } }
    const scopedData = { ...data, universities: [first, second], programs: [] }
    const records = [captured('ambiguous', 'Medicine', { schoolName: 'A-B University' })]
    expect(combineProgramRecords(scopedData, records, today).items[0].university).toBeUndefined()
    expect([...countUnifiedUniversityPrograms(scopedData, records, today).values()]).toEqual([0, 0])
    for (const institution of [first.id, first.slug, second.id, second.slug]) {
      expect(queryUnifiedProgramData(scopedData, records, filters({ institution }), today, 'snapshot-one').total).toBe(0)
    }
    expect(countUnifiedUniversityPrograms(data, [captured('medical', 'Medicine', { schoolName: 'Alpha Medical University' })], today).get(university.id)).toBe(1)
  })

  it('deduplicates proven same offerings across unique known English and Chinese school names once', () => {
    const scopedData = { ...data, universities: [{ ...university, name: { ...university.name, zh: '阿尔法大学' } }] }
    const fields = { degree: 'Bachelor', language: 'English', duration: '4 Years', tuition: 'CNY 20000', startDate: '2027-09-01', deadline: '2027-07-01' }
    const records = [captured('same-en', 'Medicine', { fields }), captured('same-zh', 'Medicine', { schoolName: '阿尔法大学', fields })]
    expect(countUnifiedUniversityPrograms(scopedData, records, today).get(university.id)).toBe(2)
    expect(queryUnifiedProgramData(scopedData, records, filters({ institution: university.slug }), today, 'snapshot-one').total).toBe(2)
  })

  it('combines captured records before a single bounded pagination and visits every record once', () => {
    const records = Array.from({ length: 55 }, (_, i) => captured(`cucas-${i}`, `Program ${i}`))
    const first = queryUnifiedProgramData(data, records, filters(), today, 'snapshot-one')
    expect(first.total).toBe(records.length + data.programs.length)
    expect(first.pageSize).toBe(24)
    const pages = Array.from({ length: first.pageCount }, (_, i) => queryUnifiedProgramData(data, records, filters({ page: String(i + 1) }), today, 'snapshot-one'))
    const ids = pages.flatMap(page => page.items.map(unifiedProgramSlug))
    expect(ids).toHaveLength(first.total)
    expect(new Set(ids).size).toBe(first.total)
    expect(pages.every(page => page.items.length <= 24)).toBe(true)
  })

  it('merges matching collected offerings into reviewed official items while preserving official facts and distinct unmerged offerings', () => {
    const duplicate = captured('cucas-exact', 'Computer Science', { schoolName: 'ＡＬＰＨＡ -- University' })
    const distinct = captured('cucas-distinct', 'Data Science', { schoolName: 'ＡＬＰＨＡ -- University' })
    const combined = combineProgramRecords(data, [duplicate, distinct], today)
    expect(combined.items).toHaveLength(2)
    expect(combined.aliases.get(duplicate.id)).toBe(reviewed.slug)
    expect(combined.aliases.get(distinct.id)).toBe(distinct.id)
    const item = combined.items[0]
    expect('program' in item && item.program).toBe(reviewed)
    expect(item.sources?.[0]?.sourceUrl).toBe(duplicate.sourceUrl)
    expect(reviewed).not.toHaveProperty('tuition')
    expect(queryUnifiedProgramData(data, [duplicate, distinct], filters({ institution: duplicate.schoolId }), today, 'snapshot-one').items.map(unifiedProgramSlug)).toEqual([reviewed.slug, distinct.id])
  })

  it('combines two source references only when every offering dimension is explicitly known and identical', () => {
    const fields = { degree: 'Bachelor', language: 'English', duration: '4 Years', tuition: '20000 CNY / year', startDate: '2027-09-01', deadline: '2027-07-01' }
    const records = [captured('cucas-one', 'Medicine', { fields }), captured('cucas-two', 'Medicine', { fields })]
    const combined = combineProgramRecords(data, records, today)
    expect(combined.items).toHaveLength(2)
    expect(combined.aliases.get('cucas-two')).toBe('cucas-one')
    expect(combined.items[1].sources).toHaveLength(2)
  })

  it.each([
    ['XUT', 'cucas-72377', 'cucas-72378', 'Language Training', '1 Semester', 'RMB 5000', '1 Year', 'RMB 10000'],
    ['Shanghai Business', 'cucas-90007', 'cucas-90008', 'Chinese', '1 Semester', 'RMB 10300', '1 Year', 'RMB 20600'],
  ])('keeps the different %s course offerings and their original source details independently routable', (school, firstID, secondID, name, firstDuration, firstTuition, secondDuration, secondTuition) => {
    const records = [
      captured(firstID, name, { schoolName: school, fields: { degree: 'Non-Degree', language: 'Chinese', duration: firstDuration, tuition: firstTuition } }),
      captured(secondID, name, { schoolName: school, fields: { degree: 'Non-Degree', language: 'Chinese', duration: secondDuration, tuition: secondTuition } }),
    ]
    const combined = combineProgramRecords(data, records, today)
    expect(combined.items).toHaveLength(data.programs.length + records.length)
    expect(combined.aliases.get(firstID)).toBe(firstID)
    expect(combined.aliases.get(secondID)).toBe(secondID)
    const second = combined.items.find(item => unifiedProgramSlug(item) === secondID)
    expect(second).toMatchObject({ collected: { fields: { duration: secondDuration, tuition: secondTuition } } })
  })

  it('keeps an unannounced batch distinct even when known duration and fees happen to match', () => {
    const fields = { degree: 'Non-Degree', language: 'Chinese', duration: '1 Year', tuition: 'RMB 10000' }
    expect(combineProgramRecords(data, [captured('first-batch', 'Chinese', { fields }), captured('unknown-batch', 'Chinese', { fields })], today).items).toHaveLength(3)
  })

  it('does not treat matching month/day strings without a year as a known academic batch', () => {
    const fields = { degree: 'Non-Degree', language: 'Chinese', duration: '1 Year', tuition: 'RMB 10000', startDate: 'September 1', deadline: 'July 1' }
    expect(combineProgramRecords(data, [captured('first-year', 'Chinese', { fields }), captured('another-year', 'Chinese', { fields })], today).items).toHaveLength(3)
  })

  it('keeps different institutions, degrees and unknown language identities distinct and excludes URL-only discoveries', () => {
    const records = [captured('different-school', 'Computer Science', { schoolName: 'Alpha Medical University' }), captured('different-degree', 'Computer Science', { fields: { degree: 'Master', language: 'English' } }), captured('unknown-language', 'Computer Science', { fields: { degree: 'Bachelor' } }), captured('link-only', 'Unknown', { status: 'link_only', fields: {} })]
    expect(combineProgramRecords(data, records, today).items).toHaveLength(4)
  })

  it('applies common search/degree/language/institution filters without claiming current dates or annual fee units', () => {
    const records = [captured('cucas-business', 'Business Administration'), captured('cucas-masters', 'Advanced Business', { fields: { degree: 'Master', language: 'Chinese' } })]
    const result = queryUnifiedProgramData(data, records, filters({ q: 'Business', degree: 'bachelor', language: 'English', institution: university.slug }), today, 'snapshot-one')
    expect(result.items.map(unifiedProgramSlug)).toEqual(['cucas-business'])
    expect(queryUnifiedProgramData(data, records, filters({ applicationState: 'open' }), today, 'snapshot-one').items.some(item => 'collected' in item)).toBe(false)
    expect(queryUnifiedProgramData(data, records, filters({ tuition: 'under-20000' }), today, 'snapshot-one').items.some(item => 'collected' in item)).toBe(false)
    expect(result.items[0]).toMatchObject({ collected: { official: false, fields: { tuition: '4000 CNY / course' } } })
  })

  it('resolves funding only for the displayed exact and partial pages unless it determines eligibility', () => {
    const campus = { ...scholarship, id: 'campus', slug: 'campus', name: { en: 'Campus funding' }, programIds: [] }
    const catalog = { ...data, scholarships: [scholarship, campus] }
    const records = [
      ...Array.from({ length: 27 }, (_, i) => captured(`exact-${i}`, `Design ${i}`)),
      ...Array.from({ length: 26 }, (_, i) => captured(`partial-${i}`, `History ${i}`, { fields: { language: 'English' } })),
      captured('unfunded', 'Biology', { schoolName: 'Independent College' }),
    ]
    const combined = combineProgramRecords(catalog, records, today)
    const lookup = vi.spyOn(programFilters, 'computeScholarshipLinkage')
    try {
      const first = queryUnifiedProgramData(catalog, records, filters(), today, 'rev', combined)
      expect(lookup).toHaveBeenCalledTimes(first.items.length)
      expect(first.items[0]?.scholarshipLinkage).toEqual({ kind: 'program', scholarshipNames: ['Program funding', 'Campus funding'] })
      lookup.mockClear()
      const secondPage = { degree: 'bachelor', page: '2', partialPage: '2' }
      const second = queryUnifiedProgramData(catalog, records, filters(secondPage), today, 'rev', combined)
      expect(second).toMatchObject({ total: 29, partialTotal: 26, page: 2, partialPage: 2 })
      expect(lookup).toHaveBeenCalledTimes(5 + 2)
      expect(second.partialItems.map(item => item.scholarshipLinkage)).toEqual([
        { kind: 'university_scope', scholarshipNames: ['Campus funding'] },
        { kind: 'university_scope', scholarshipNames: ['Campus funding'] },
      ])
      const linked = queryUnifiedProgramData(catalog, records, filters({ ...secondPage, scholarship: 'linked' }), today, 'rev', combined)
      expect(linked).toMatchObject({ total: 28, partialTotal: 26, page: 2, partialPage: 2 })
      expect(linked.items).toHaveLength(4)
      expect(linked.items.every(item => item.scholarshipLinkage?.kind === 'university_scope')).toBe(true)
      expect(linked.partialItems).toEqual(second.partialItems)
      expect(combined.items.every(item => !item.scholarshipLinkage)).toBe(true)
    } finally {
      lookup.mockRestore()
    }
  })

  it('restricts program-scoped funding strictly and enables university-scoped scholarship linkage for collected items', () => {
    const records = [captured('collected-also-at-alpha', 'Medicine')]
    const linked = filters({ scholarship: 'linked' })
    expect(queryUnifiedProgramData(data, records, linked, today, 'snapshot-one').items).toEqual([])
    const scopedData = { ...data, programs: [reviewed, { ...reviewed, id: 'outside-scope', slug: 'outside-scope', name: { en: 'Another program' } }], scholarships: [scholarship] }
    expect(queryUnifiedProgramData(scopedData, records, linked, today, 'snapshot-one').items.map(unifiedProgramSlug)).toEqual([reviewed.slug])
    // Expired deadline or draft/archived scholarships are excluded
    expect(queryUnifiedProgramData({ ...scopedData, scholarships: [{ ...scholarship, deadline: '2026-01-01' }] }, records, linked, today, 'snapshot-one').items).toEqual([])
    expect(queryUnifiedProgramData({ ...scopedData, scholarships: [{ ...scholarship, status: 'draft' }] }, records, linked, today, 'snapshot-one').items).toEqual([])
    // Stale/expired-reviewAfter scholarships with future deadline remain eligible for university-scoped linkage
    const uniScholarship: Scholarship = { ...scholarship, id: 'uni-funding', slug: 'uni-funding', name: { en: 'Alpha University Scholarship' }, status: 'stale', reviewAfter: '2026-01-01', programIds: [], universityIds: [university.id] }
    const uniLinked = queryUnifiedProgramData({ ...scopedData, scholarships: [uniScholarship] }, records, linked, today, 'snapshot-one')
    const collectedItem = uniLinked.items.find((item) => 'collected' in item)
    expect(collectedItem).toBeDefined()
    expect(collectedItem?.scholarshipLinkage).toEqual({
      kind: 'university_scope',
      scholarshipNames: ['Alpha University Scholarship'],
    })
  })

  it('does not infer a city or ranking relationship for an unmatched collected school, except qsRankMax=unverified', () => {
    const records = [captured('unmatched-school', 'Medicine', { schoolName: 'Alpha Medical University' })]
    const scopedData: DataBundle = { ...data, cities: [{ ...audit, id: 'city', slug: 'alpha-city', name: { en: 'Alpha City' }, province: null, region: null, coordinates: null, overview: null, climate: null, foodHighlights: [], sights: [] }] }
    expect(queryUnifiedProgramData(scopedData, records, filters({ city: 'alpha-city' }), today, 'snapshot-one').items.map(unifiedProgramSlug)).toEqual([reviewed.slug])
    expect(queryUnifiedProgramData(scopedData, records, filters({ qsRankMax: '100' }), today, 'snapshot-one').items).toEqual([])
    expect(queryUnifiedProgramData(scopedData, records, filters({ qsRankMax: 'unverified' }), today, 'snapshot-one').items.map(unifiedProgramSlug)).toContain('unmatched-school')
  })

  it('parses collected intake, deadline, applicationState, runtime degree recovery, sorting, partial pagination, external universities, and excludes archived/withdrawn official records', () => {
    expect(parseCollectedIntake('Feb 18 , 2027')).toBe('spring')
    expect(parseCollectedIntake('Sep 1 , 2027')).toBe('autumn')
    expect(parseCollectedIntake('Jun 1 , 2027')).toBe('other')
    expect(parseCollectedIntake('TBA')).toBeNull()

    expect(parseCollectedDeadline('Jun 30 , 2027')).toBe('2027-06-30')
    expect(parseCollectedDeadline('2027-06-30')).toBe('2027-06-30')
    expect(parseCollectedDeadline('30 Jun 2027')).toBe('2027-06-30')
    expect(parseCollectedDeadline('Not announced')).toBeNull()

    expect(parseCollectedApplicationState('Jun 30 , 2027', today)).toBe('open')
    expect(parseCollectedApplicationState('2025-01-01', today)).toBe('closed')
    expect(parseCollectedApplicationState('TBA', today)).toBe('not-announced')

    expect(recoverCollectedDegree(captured('deg-1', 'Bachelor of Civil Engineering', { fields: {} }))).toBe('bachelor')
    expect(recoverCollectedDegree(captured('deg-2', 'Master of Business Administration (MBA)', { fields: {} }))).toBe('master')
    expect(recoverCollectedDegree(captured('deg-3', 'Ph.D. in Physics', { fields: {} }))).toBe('doctorate')
    expect(recoverCollectedDegree(captured('deg-4', 'Intensive Chinese Language Course', { fields: { duration: '1 Semester' } }))).toBe('language')
    expect(recoverCollectedDegree(captured('deg-prep', 'Preparatory Program for Bachelor of Engineering', { fields: {} }))).toBe('foundation')
    expect(recoverCollectedDegree(captured('deg-premed', 'Pre-Med Program', { fields: {} }))).toBe('foundation')
    expect(recoverCollectedDegree(captured('deg-bed-1', 'Hospital Bed Management', { fields: {} }))).toBeUndefined()
    expect(recoverCollectedDegree(captured('deg-bed-2', 'Chinese Language & Culture (Bed & Breakfast)', { fields: {} }))).toBeUndefined()
    expect(recoverCollectedDegree(captured('deg-premaster', 'Pre-Master Program', { fields: {} }))).toBe('foundation')
    expect(recoverCollectedDegree(captured('deg-found-bach', 'Foundation Program for Bachelor of Engineering', { fields: {} }))).toBe('foundation')
    expect(recoverCollectedDegree(captured('deg-bed-degree', 'B.Ed in Mathematics', { fields: {} }))).toBe('bachelor')
    expect(recoverCollectedDegree(captured('deg-msc-degree', 'MSc in Data Science', { fields: {} }))).toBe('master')
    expect(recoverCollectedDegree(captured('deg-5', 'Applied Mathematics', { fields: {} }))).toBeUndefined()

    // Safely reads excludedCollectedIds from inspection-state.json (and fails safely when missing)
    const tmpDir = mkdtempSync(path.join(os.tmpdir(), 'sic-excluded-'))
    try {
      const stateFile = path.join(tmpDir, 'inspection-state.json')
      expect(loadExcludedCollectedIds(stateFile).size).toBe(0)
      writeFileSync(stateFile, JSON.stringify({ schemaVersion: 1, excludedCollectedIds: ['sicas-99999'] }))
      expect(loadExcludedCollectedIds(stateFile).has('sicas-99999')).toBe(true)
    } finally {
      rmSync(tmpDir, { recursive: true, force: true })
    }

    const sortRecords = [
      captured('col-high', 'High Fee', { fields: { degree: 'Bachelor', language: 'English', tuition: '35000 CNY/year', deadline: 'Jul 15 , 2027', startDate: 'Sep 1 , 2027' } }),
      captured('col-low', 'Low Fee', { fields: { degree: 'Bachelor', language: 'English', tuition: '15000 CNY/year', deadline: 'Mar 15 , 2027', startDate: 'Feb 18 , 2027' } }),
      captured('col-past', 'Past Deadline', { fields: { degree: 'Bachelor', language: 'English', tuition: '12000 CNY/year', deadline: '2025-05-01' } }),
      captured('col-missing', 'Missing Fields', { fields: { degree: 'Bachelor', language: 'English' } }),
    ]
    const asc = queryUnifiedProgramData(data, sortRecords, filters({ sort: 'tuition-asc' }), today, 'sort-rev')
    expect(asc.items.map(unifiedProgramSlug)).toEqual(['col-past', 'col-low', 'col-high', reviewed.slug, 'col-missing'])

    const desc = queryUnifiedProgramData(data, sortRecords, filters({ sort: 'tuition-desc' }), today, 'sort-rev')
    expect(desc.items.map(unifiedProgramSlug)).toEqual(['col-high', 'col-low', 'col-past', reviewed.slug, 'col-missing'])

    const byDeadline = queryUnifiedProgramData(data, sortRecords, filters({ sort: 'deadline' }), today, 'sort-rev')
    expect(byDeadline.items.map(unifiedProgramSlug)).toEqual(['col-low', 'col-high', 'col-past', reviewed.slug, 'col-missing'])

    expect(queryUnifiedProgramData(data, sortRecords, filters({ intake: 'autumn' }), today, 'intake-rev').items.map(unifiedProgramSlug)).toEqual(['col-high'])
    expect(queryUnifiedProgramData(data, sortRecords, filters({ applicationState: 'open' }), today, 'open-rev').items.map(unifiedProgramSlug)).toEqual(['col-high', 'col-low'])
    expect(queryUnifiedProgramData(data, sortRecords, filters({ applicationState: 'dates-published' }), today, 'dp-rev').items.map(unifiedProgramSlug)).toEqual(['col-high', 'col-low'])

    // External university resolution + archived official program exclusion
    const archivedProgram: Program = { ...reviewed, id: 'arch-prog', slug: 'arch-prog', status: 'archived', name: { en: 'Archived Biology' } }
    const extRecord = captured('ext-qut', 'Archived Biology', { schoolName: 'Qingdao Technological University', fields: { degree: 'Bachelor', language: 'English' } })
    const archCollision = captured('arch-collision', 'Archived Biology', { fields: { degree: 'Bachelor', language: 'English' } })
    const archData: DataBundle = { ...data, programs: [reviewed, archivedProgram] }
    const archCombined = combineProgramRecords(archData, [extRecord, archCollision], today, 'arch-rev')
    expect(archCombined.items.some(item => 'program' in item && item.program.id === 'arch-prog')).toBe(false)
    expect(archCombined.aliases.get('arch-collision')).toBe('arch-collision')
    expect(archCombined.items.find(item => unifiedProgramSlug(item) === 'ext-qut')?.university?.id).toBe('ext-qingdao-technological-university')

    // Partial-evidence pagination (> 24 degree-unknown records when filtering by degree)
    const unknownDegreeRecords = Array.from({ length: 30 }, (_, i) =>
      captured(`unk-deg-${i}`, `Major ${String(i).padStart(2, '0')}`, { fields: { language: 'English' } }),
    )
    const partialP1 = queryUnifiedProgramData(data, unknownDegreeRecords, filters({ degree: 'master', language: 'English' }), today, 'p1')
    expect(partialP1.partialTotal).toBe(30)
    expect(partialP1.partialPage).toBe(1)
    expect(partialP1.partialPageCount).toBe(2)
    expect(partialP1.partialPageSize).toBe(24)
    expect(partialP1.partialItems).toHaveLength(24)

    const partialP2 = queryUnifiedProgramData(data, unknownDegreeRecords, filters({ degree: 'master', language: 'English', partialPage: '2' }), today, 'p1')
    expect(partialP2.partialPage).toBe(2)
    expect(partialP2.partialItems).toHaveLength(6)
    expect(partialP2.filters.partialPage).toBe(2)
  })

  it('resets old cursors or changed snapshot revisions and uses normal Programs links for both page directions', () => {
    const records = Array.from({ length: 55 }, (_, i) => captured(`cucas-${i}`, `Program ${i}`))
    expect(queryUnifiedProgramData(data, records, filters({ page: '2', cursor: 'old-core-cursor' }), today, 'snapshot-one').page).toBe(1)
    expect(queryUnifiedProgramData(data, records, filters({ page: '2', revision: 'snapshot-old' }), today, 'snapshot-one').page).toBe(1)
    const second = queryUnifiedProgramData(data, records, filters({ page: '2', revision: 'snapshot-one' }), today, 'snapshot-one')
    expect(second.page).toBe(2)
    const previous = new URL(programCatalogHref('en', second.filters, 1), 'https://example.test')
    expect(previous.pathname).toBe('/en/programs')
    expect(previous.searchParams.has('cursor')).toBe(false)
    expect(previous.searchParams.get('revision')).toBe('snapshot-one')
  })
})
