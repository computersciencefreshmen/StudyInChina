import { getApplicationState, selectAdmissionCycle } from '@/lib/data/admission'
import { getTodayDate } from '@/lib/data/freshness'
import { classifyProgramField, isProgramField, programSearchKeywords } from '@/lib/data/fields'
import { scholarshipAppliesToProgram } from '@/lib/data/scholarship-scope'
import { hasCurrentDirectoryCycleDates, hasCurrentDirectoryField, hasCurrentDirectoryTuition } from '@/lib/data/discovery-state'
import { canonicalUniversitySlug } from '@/lib/data/slug-aliases'
import { currentUniversityRankings, effectiveUniversityRankings, hasRankingFilters, matchesUniversityRankings, type RankingFilters } from '@/lib/data/rankings'
import type {
  AdmissionCycle,
  AuditMeta,
  DataBundle,
  LocalizedText,
  Program,
  Scholarship,
  University,
} from '@/lib/data/types'
import { fieldMetaMap, officialSourcesFor } from './field-meta'
import { decodeCursor, encodeCursor, InvalidCursorError, paginateBySlug } from './cursor'
import type {
  AdmissionCycleRecord,
  ApiEnvelope,
  ApiMeta,
  InstitutionRecord,
  ProgramRecord,
  ProgramType,
  ReleaseInfo,
  ScholarshipCycleRecord,
  ScholarshipRecord,
} from './types'
import { AUTOMATED_COLLECTION_NOTICE } from './types'

export type ListOptions = { cursor?: string; limit?: number; view?: 'directory'; evaluatedForDate?: string }

export type InstitutionSort = 'default' | 'name' | 'programs-desc' | 'scholarships-desc'

export type InstitutionQuery = ListOptions & RankingFilters & {
  q?: string
  city?: string
  region?: string
  discipline?: string
  sort?: InstitutionSort
}

export type ProgramQuery = ListOptions & RankingFilters & {
  q?: string
  institution?: string
  city?: string
  type?: string
  degree?: string
  discipline?: string
  language?: string
  academicYear?: string
  intake?: string
  tuitionMin?: number
  tuitionMax?: number
  applicationState?: string
  scholarship?: string
}

export type ScholarshipQuery = ListOptions & RankingFilters & {
  q?: string
  provider?: string
  institution?: string
  program?: string
}

export class InvalidSearchQueryError extends Error {
  constructor() {
    super('Invalid search query.')
    this.name = 'InvalidSearchQueryError'
  }
}

function searchable(value: unknown): string {
  if (typeof value === 'string') return value
  if (Array.isArray(value)) return value.map(searchable).join(' ')
  if (value && typeof value === 'object') return Object.values(value).map(searchable).join(' ')
  return ''
}

function matchesQuery(values: unknown[], query?: string) {
  const normalized = query?.trim().toLocaleLowerCase()
  return !normalized || searchable(values).toLocaleLowerCase().includes(normalized)
}

function institutionSearchTerms(query?: string) {
  const normalized = query?.normalize('NFKC').trim()
  if (!normalized) return null
  const terms = normalized.match(/[\p{L}\p{N}]+/gu) ?? []
  if (terms.length === 0 || terms.length > 20) throw new InvalidSearchQueryError()
  return terms.map((term) => term.toLocaleLowerCase())
}

function matchesInstitutionName(name: LocalizedText, query?: string) {
  const terms = institutionSearchTerms(query)
  if (!terms) return true
  const tokens = searchable(name)
    .normalize('NFKC')
    .toLocaleLowerCase()
    .match(/[\p{L}\p{N}]+/gu) ?? []
  return terms.every((term) => tokens.some((token) => token.startsWith(term)))
}

function matchesIdentity(value: { id: string; slug: string }, expected?: string) {
  return !expected || value.id === expected || value.slug === expected
}

type InstitutionRow = Pick<InstitutionRecord, 'slug' | 'id' | 'programCount' | 'scholarshipCount'> & {
  university: University
}

function institutionSortKey(record: InstitutionRow, sort: InstitutionSort = 'default') {
  if (sort === 'name') return record.slug
  if (sort === 'programs-desc') {
    return `${String(999_999_999_999_999 - record.programCount).padStart(15, '0')}:${record.slug}`
  }
  if (sort === 'scholarships-desc') {
    return `${String(999_999_999_999_999 - record.scholarshipCount).padStart(15, '0')}:${record.slug}`
  }
  return record.slug
}

function paginateInstitutions(
  records: InstitutionRow[],
  query: InstitutionQuery,
) {
  const limit = Math.min(Math.max(query.limit ?? 24, 1), 100)
  const key = (record: InstitutionRow) => institutionSortKey(record, query.sort)
  const sorted = [...records].sort((left, right) =>
    institutionSortKey(left, query.sort).localeCompare(institutionSortKey(right, query.sort))
    || left.id.localeCompare(right.id),
  )
  const cursor = query.cursor ? decodeCursor(query.cursor, 'institutions', query) : null
  const start = cursor
    ? sorted.findIndex((item) => key(item) === cursor.sortKey && item.id === cursor.id) + 1
    : 0
  if (cursor && start === 0) throw new InvalidCursorError()

  const items = sorted.slice(start, start + limit)
  const hasMore = start + items.length < sorted.length
  const last = items.at(-1)
  return {
    items,
    nextCursor: hasMore && last ? encodeCursor('institutions', query, key(last), last.id) : null,
  }
}

// Build lookups once for each list operation. Preserve the old find() order
// and avoid retaining a caller's search terms or a mutable injected bundle.
function byId<T extends { id: string }>(records: T[]) {
  const result = new Map<string, T>()
  for (const row of records) if (!result.has(row.id)) result.set(row.id, row)
  return result
}

function groupById<T>(records: T[], key: (row: T) => string) {
  const groups = new Map<string, T[]>()
  for (const row of records) {
    const id = key(row)
    const group = groups.get(id)
    if (group) group.push(row)
    else groups.set(id, [row])
  }
  return groups
}

function matchesProgramDiscipline(program: Program, expected?: string) {
  if (!expected) return true
  return isProgramField(expected)
    ? classifyProgramField(program) === expected
    : program.discipline === expected
}

function hasCurrentFacts(record: AuditMeta, today: string) {
  return record.status === 'verified' && record.reviewAfter >= today
}

function knownValue<T>(
  meta: Record<string, { status: string }>,
  field: string,
  value: T,
): T | null {
  return meta[field]?.status === 'known' ? value : null
}

function deriveProgramType(program: Program): ProgramType {
  if (program.degreeLevel === 'language') return 'language'
  if (program.degreeLevel === 'foundation') return 'foundation'
  if (program.degreeLevel === 'other') return 'other'
  return 'degree'
}

function scholarshipFallback(scholarship: Scholarship, sources: DataBundle['sources']) {
  const officialSource = officialSourcesFor(scholarship.sourceIds, sources)[0]
  return {
    url: scholarship.applicationUrl ?? officialSource?.url ?? '',
    title: officialSource?.title ?? 'Official scholarship source',
  }
}

export class CatalogApiService {
  constructor(
    private readonly bundle: DataBundle,
    private readonly release: ReleaseInfo,
    private readonly today = getTodayDate(),
  ) {}

  private envelope<T>(
    data: T,
    page?: {
      pageSize: number
      nextCursor: string | null
      total?: number
      facets?: ApiMeta['facets']
    },
  ): ApiEnvelope<T> {
    return {
      data,
      meta: {
        release: this.release,
        notice: AUTOMATED_COLLECTION_NOTICE,
        ...(page
          ? {
              pageSize: page.pageSize,
              nextCursor: page.nextCursor,
              ...(page.total === undefined ? {} : { total: page.total }),
              ...(page.facets === undefined ? {} : { facets: page.facets }),
            }
          : {}),
      },
    }
  }

  private institutionRecord(university: University, programs?: Program[], scholarshipCount?: number): InstitutionRecord {
    const city = this.bundle.cities.find((item) => item.id === university.cityId) ?? null
    const relatedPrograms = programs ?? this.bundle.programs.filter((item) => item.universityId === university.id)
    const disciplines = [...new Set(relatedPrograms
      .filter((item) => hasCurrentFacts(item, this.today))
      .map((item) => classifyProgramField(item)))].sort()
    const fallback = { url: university.admissionsUrl || university.officialUrl, title: 'Official university website' }
    const identityMeta = fieldMetaMap(university, this.bundle.sources, fallback, {
      id: university.id,
      slug: university.slug,
      name: university.name,
      cityId: university.cityId,
      region: university.region,
      officialUrl: university.officialUrl,
      admissionsUrl: university.admissionsUrl,
    }, this.today, {}, false)
    const dynamicMeta = fieldMetaMap(university, this.bundle.sources, fallback, {
      summary: university.summary,
    }, this.today)
    return {
      ...university,
      rankings: effectiveUniversityRankings(university).length ? currentUniversityRankings(university, this.today) : undefined,
      summary: knownValue(dynamicMeta, 'summary', university.summary),
      disciplines,
      city: city ? { id: city.id, slug: city.slug, name: city.name, province: city.province, region: city.region } : null,
      programCount: relatedPrograms.length,
      scholarshipCount: scholarshipCount ?? this.bundle.scholarships.filter(item => item.universityIds.includes(university.id)).length,
      officialSources: officialSourcesFor(university.sourceIds, this.bundle.sources),
      fieldMeta: { ...identityMeta, ...dynamicMeta },
    }
  }

  private programRecord(program: Program, university = this.bundle.universities.find(item => item.id === program.universityId),
    cycles = this.bundle.admissionCycles): ProgramRecord | null {
    if (!university) return null
    const scopedConditions = program.teachingLanguages.length > 1 || cycles.some(cycle => cycle.programId === program.id && (cycle.teachingLanguage || cycle.applicationRound))
    const fallback = { url: program.programUrl, title: 'Official program page' }
    const identityMeta = fieldMetaMap(program, this.bundle.sources, fallback, {
      id: program.id,
      slug: program.slug,
      universityId: program.universityId,
      name: program.name,
      programType: deriveProgramType(program),
      degreeLevel: program.degreeLevel,
      programUrl: program.programUrl,
    }, this.today, {}, false)
    const dynamicMeta = fieldMetaMap(program, this.bundle.sources, fallback, {
      discipline: program.discipline,
      teachingLanguages: program.teachingLanguages,
      durationMonths: program.durationMonths,
      durationMonthsMax: program.durationMonthsMax,
      durationText: program.durationText,
      applyUrl: program.applyUrl,
      languageRequirements: program.languageRequirements,
      details: program.details,
      supplementaryDetails: program.supplementaryDetails,
    }, this.today)
    const projectedSupplementary = 'discovery' in program ? program.supplementaryDetails
      : knownValue(dynamicMeta, 'supplementaryDetails', program.supplementaryDetails ?? null) ?? undefined
    const supplementary = projectedSupplementary ? { ...projectedSupplementary } : undefined
    if (scopedConditions && supplementary) { delete supplementary.eligibility; delete supplementary.applicationMaterials; delete supplementary.languagePolicy }
    return {
      ...program,
      discipline: knownValue(dynamicMeta, 'discipline', program.discipline),
      teachingLanguages: knownValue(dynamicMeta, 'teachingLanguages', program.teachingLanguages),
      durationMonths: knownValue(dynamicMeta, 'durationMonths', program.durationMonths),
      durationMonthsMax: knownValue(dynamicMeta, 'durationMonthsMax', program.durationMonthsMax ?? null),
      durationText: knownValue(dynamicMeta, 'durationText', program.durationText ?? null) ?? undefined,
      applyUrl: knownValue(dynamicMeta, 'applyUrl', program.applyUrl),
      languageRequirements: scopedConditions ? null : knownValue(dynamicMeta, 'languageRequirements', program.languageRequirements),
      details: scopedConditions ? null : knownValue(dynamicMeta, 'details', program.details ?? null),
      supplementaryDetails: scopedConditions ? supplementary : 'discovery' in program ? program.supplementaryDetails
        : knownValue(dynamicMeta, 'supplementaryDetails', program.supplementaryDetails ?? null) ?? undefined,
      programType: deriveProgramType(program),
      university: { id: university.id, slug: university.slug, name: university.name, rankings: effectiveUniversityRankings(university).length ? currentUniversityRankings(university, this.today) : undefined },
      officialSources: officialSourcesFor(program.sourceIds, this.bundle.sources),
      fieldMeta: { ...identityMeta, ...dynamicMeta },
    }
  }

  private cycleRecord(cycle: AdmissionCycle, program: Program): AdmissionCycleRecord {
    const fallback = { url: program.programUrl, title: 'Official admissions page' }
    const identityMeta = fieldMetaMap(cycle, this.bundle.sources, fallback, {
      id: cycle.id,
      programId: cycle.programId,
      academicYear: cycle.academicYear,
      intake: cycle.intake, ...(cycle.teachingLanguage ? { teachingLanguage: cycle.teachingLanguage } : {}), ...(cycle.applicationRound ? { applicationRound: cycle.applicationRound } : {}),
    }, this.today, {}, false)
    const dynamicMeta = fieldMetaMap(cycle, this.bundle.sources, fallback, {
      opensOn: cycle.opensOn,
      closesOn: cycle.closesOn,
      dateStatus: cycle.dateStatus,
      tuitionCny: cycle.tuitionCny,
      tuitionPeriod: cycle.tuitionPeriod,
      tuitionStatus: cycle.tuitionStatus,
      evidenceBasis: cycle.evidenceBasis,
      applicationFeeCny: cycle.applicationFeeCny, languageRequirements: cycle.languageRequirements, eligibility: cycle.eligibility, applicationMaterials: cycle.applicationMaterials, applyUrl: cycle.applyUrl,
      // Narratives can repeat deadlines and prices, so they share the freshness gate.
      notes: cycle.notes,
    }, this.today)
    const safeCycle = {
      ...cycle,
      opensOn: knownValue(dynamicMeta, 'opensOn', cycle.opensOn),
      closesOn: knownValue(dynamicMeta, 'closesOn', cycle.closesOn),
      dateStatus: knownValue(dynamicMeta, 'dateStatus', cycle.dateStatus),
      tuitionCny: knownValue(dynamicMeta, 'tuitionCny', cycle.tuitionCny),
      tuitionPeriod: knownValue(dynamicMeta, 'tuitionPeriod', cycle.tuitionPeriod ?? null),
      tuitionStatus: knownValue(dynamicMeta, 'tuitionStatus', cycle.tuitionStatus ?? null),
      evidenceBasis: knownValue(dynamicMeta, 'evidenceBasis', cycle.evidenceBasis ?? null),
      applicationFeeCny: knownValue(dynamicMeta, 'applicationFeeCny', cycle.applicationFeeCny),
      languageRequirements: knownValue(dynamicMeta, 'languageRequirements', cycle.languageRequirements ?? null),
      eligibility: knownValue(dynamicMeta, 'eligibility', cycle.eligibility ?? null),
      applicationMaterials: knownValue(dynamicMeta, 'applicationMaterials', cycle.applicationMaterials ?? null),
      applyUrl: knownValue(dynamicMeta, 'applyUrl', cycle.applyUrl ?? null),
      notes: knownValue(dynamicMeta, 'notes', cycle.notes ?? null),
    }
    return {
      ...safeCycle,
      applicationState: safeCycle.dateStatus === null
        ? 'not-announced'
        : getApplicationState({
          ...cycle,
          opensOn: safeCycle.opensOn,
          closesOn: safeCycle.closesOn,
          dateStatus: safeCycle.dateStatus,
        }, this.today),
      officialSources: officialSourcesFor(cycle.sourceIds, this.bundle.sources),
      fieldMeta: { ...identityMeta, ...dynamicMeta },
    }
  }

  private scholarshipRecord(scholarship: Scholarship): ScholarshipRecord {
    const fallback = scholarshipFallback(scholarship, this.bundle.sources)
    const identityMeta = fieldMetaMap(scholarship, this.bundle.sources, fallback, {
      id: scholarship.id,
      slug: scholarship.slug,
      name: scholarship.name,
      providerType: scholarship.providerType,
    }, this.today, {}, false)
    const normalizedCoverage = {
      tuition: scholarship.coverage.tuition === 'unknown' ? null : scholarship.coverage.tuition,
      accommodation: scholarship.coverage.accommodation === 'unknown'
        ? null
        : scholarship.coverage.accommodation,
      insurance: scholarship.coverage.insurance === 'unknown' ? null : scholarship.coverage.insurance,
      stipendCnyPerMonth: scholarship.coverage.stipendCnyPerMonth,
    }
    const dynamicMeta = fieldMetaMap(scholarship, this.bundle.sources, fallback, {
      universityIds: scholarship.universityIds,
      programIds: scholarship.programIds,
      'coverage.tuition': normalizedCoverage.tuition,
      'coverage.accommodation': normalizedCoverage.accommodation,
      'coverage.insurance': normalizedCoverage.insurance,
      'coverage.stipendCnyPerMonth': normalizedCoverage.stipendCnyPerMonth,
      deadline: scholarship.deadline,
      applicationUrl: scholarship.applicationUrl,
      summary: scholarship.summary,
      eligibility: scholarship.eligibility,
    }, this.today)
    return {
      ...scholarship,
      universityIds: knownValue(dynamicMeta, 'universityIds', scholarship.universityIds),
      programIds: knownValue(dynamicMeta, 'programIds', scholarship.programIds),
      coverage: {
        tuition: knownValue(dynamicMeta, 'coverage.tuition', normalizedCoverage.tuition),
        accommodation: knownValue(dynamicMeta, 'coverage.accommodation', normalizedCoverage.accommodation),
        insurance: knownValue(dynamicMeta, 'coverage.insurance', normalizedCoverage.insurance),
        stipendCnyPerMonth: knownValue(
          dynamicMeta,
          'coverage.stipendCnyPerMonth',
          normalizedCoverage.stipendCnyPerMonth,
        ),
      },
      deadline: knownValue(dynamicMeta, 'deadline', scholarship.deadline),
      applicationUrl: knownValue(dynamicMeta, 'applicationUrl', scholarship.applicationUrl),
      summary: knownValue(dynamicMeta, 'summary', scholarship.summary),
      eligibility: knownValue(dynamicMeta, 'eligibility', scholarship.eligibility ?? null) ?? undefined,
      officialSources: officialSourcesFor(scholarship.sourceIds, this.bundle.sources),
      fieldMeta: { ...identityMeta, ...dynamicMeta },
    }
  }

  listInstitutions(query: InstitutionQuery = {}): ApiEnvelope<InstitutionRecord[]> {
    const programs = groupById(this.bundle.programs, item => item.universityId)
    const scholarshipCounts = new Map<string, number>()
    for (const award of this.bundle.scholarships) {
      // An award counts once per school, even if its ID was repeated.
      for (const id of new Set(award.universityIds)) scholarshipCounts.set(id, (scholarshipCounts.get(id) ?? 0) + 1)
    }
    const citiesById = byId(this.bundle.cities)
    const filtered = this.bundle.universities.filter((university) => {
      const city = citiesById.get(university.cityId)
      return matchesInstitutionName(university.name, query.q)
        && matchesUniversityRankings(university, query, this.today)
        && (!query.city || Boolean(city && matchesIdentity(city, query.city)))
        && (!query.region || university.region === query.region)
        && (!query.discipline || programs.get(university.id)?.some((item) =>
          hasCurrentFacts(item, this.today)
          && matchesProgramDiscipline(item, query.discipline)
        ))
    }).map(university => ({
      university, id: university.id, slug: university.slug,
      programCount: programs.get(university.id)?.length ?? 0,
      scholarshipCount: scholarshipCounts.get(university.id) ?? 0,
    }))
    // Facets cover every match; only the requested page needs field evidence.
    const cityIds = new Set(filtered.map(item => item.university.cityId).filter(Boolean))
    const cities = this.bundle.cities
      .filter((city) => cityIds.has(city.id))
      .sort((left, right) => left.slug.localeCompare(right.slug) || left.id.localeCompare(right.id))
      .map((city) => ({ value: city.slug || city.id, name: city.name }))
    const page = paginateInstitutions(filtered, query)
    const items = page.items.map(({ university, scholarshipCount }) =>
      this.institutionRecord(university, programs.get(university.id) ?? [], scholarshipCount))
    return this.envelope(items, {
      pageSize: page.items.length,
      nextCursor: page.nextCursor,
      total: filtered.length,
      facets: { cities },
    })
  }

  getInstitution(slug: string): ApiEnvelope<InstitutionRecord> | null {
    const canonicalSlug = canonicalUniversitySlug(slug)
    const university = this.bundle.universities.find((item) => item.slug === canonicalSlug)
    return university ? this.envelope(this.institutionRecord(university)) : null
  }

  listPrograms(query: ProgramQuery = {}): ApiEnvelope<ProgramRecord[]> {
    const universities = byId(this.bundle.universities)
    const cities = query.city ? byId(this.bundle.cities) : undefined
    const cyclesByProgram = groupById(this.bundle.admissionCycles, cycle => cycle.programId)
    const hasCycleFilters = Boolean(
      query.academicYear || query.intake || query.applicationState
      || query.tuitionMin !== undefined || query.tuitionMax !== undefined,
    )
    const scholarships = query.scholarship
      ? this.bundle.scholarships.filter(item => hasCurrentFacts(item, this.today)
        && (query.scholarship === 'linked' || matchesIdentity(item, query.scholarship)))
      : undefined
    const filtered = this.bundle.programs.filter((program) => {
      const university = universities.get(program.universityId)
      if (!university) return false
      const city = cities?.get(university.cityId)
      const matchesCycle = !hasCycleFilters || cyclesByProgram.get(program.id)?.some((cycle) => {
        if (!hasCurrentFacts(cycle, this.today) && !('discovery' in cycle)) return false
        const tuition = cycle.tuitionStatus === 'confirmed' && hasCurrentDirectoryTuition(cycle, this.today)
          ? cycle.tuitionCny
          : null
        return (!query.language || !cycle.teachingLanguage || cycle.teachingLanguage.toLowerCase() === query.language.toLowerCase())
          && (!query.academicYear || cycle.academicYear === query.academicYear)
          && (!query.intake || cycle.intake === query.intake)
          && (!query.applicationState || hasCurrentDirectoryCycleDates(cycle, this.today) && getApplicationState(cycle, this.today) === query.applicationState)
          && (query.tuitionMin === undefined || (tuition !== null && tuition >= query.tuitionMin))
          && (query.tuitionMax === undefined || (tuition !== null && tuition <= query.tuitionMax))
      })
      return matchesCycle && (!query.q || matchesQuery([program.name, university.name, programSearchKeywords(program),
        hasCurrentFacts(program, this.today) ? [program.discipline, program.teachingLanguages] : []], query.q))
        && matchesUniversityRankings(university, query, this.today)
        && (!query.institution || matchesIdentity(university, query.institution))
        && (!query.city || Boolean(city && matchesIdentity(city, query.city)))
        && (!query.type || deriveProgramType(program) === query.type)
        && (!query.degree || program.degreeLevel === query.degree)
        && (!query.discipline || (hasCurrentDirectoryField(program, 'discipline', this.today)
          && matchesProgramDiscipline(program, query.discipline)))
        && (!query.language || (hasCurrentDirectoryField(program, 'teachingLanguages', this.today)
          && program.teachingLanguages.some((item) => item.toLocaleLowerCase() === query.language?.toLocaleLowerCase())))
        && (!scholarships || scholarships.some(item => scholarshipAppliesToProgram(item, program)))
    })
    // Filtering above has already required the owning university. Projection
    // preserves id/slug, so cursor order is identical without projecting every
    // matching record's field metadata before taking this page.
    const page = paginateBySlug(filtered, 'programs', query)
    const items = page.items.map(item =>
      this.programRecord(item, universities.get(item.universityId), cyclesByProgram.get(item.id) ?? []))
      .filter((item): item is ProgramRecord => item !== null)
    return this.envelope(items, { pageSize: items.length, nextCursor: page.nextCursor })
  }

  getProgram(slug: string): ApiEnvelope<ProgramRecord> | null {
    const program = this.bundle.programs.find((item) => item.slug === slug)
    if (!program) return null
    const record = this.programRecord(program)
    return record ? this.envelope(record) : null
  }

  getProgramCycles(slug: string): ApiEnvelope<AdmissionCycleRecord[]> | null {
    const program = this.bundle.programs.find((item) => item.slug === slug)
    if (!program) return null
    const cycles = this.bundle.admissionCycles
      .filter((item) => item.programId === program.id)
      .map((item) => this.cycleRecord(item, program))
      .sort((left, right) => right.academicYear.localeCompare(left.academicYear) || left.intake.localeCompare(right.intake))
    return this.envelope(cycles)
  }

  comparePrograms(ids: string[]): ApiEnvelope<{
    items: Array<{
      program: ProgramRecord
      currentCycle: AdmissionCycleRecord | null
      linkedScholarshipCount: number
    }>
    missingIds: string[]
  }> {
    const uniqueIds = [...new Set(ids)]
    const programsById = new Map(this.bundle.programs.map((program) => [program.id, program]))
    const currentCycles = this.bundle.admissionCycles.filter(
      (cycle) => hasCurrentFacts(cycle, this.today) || 'discovery' in cycle,
    )
    const items = uniqueIds.flatMap((id) => {
      const program = programsById.get(id)
      if (!program) return []
      const record = this.programRecord(program)
      if (!record) return []
      const currentCycle = selectAdmissionCycle(currentCycles, program.id, this.today)
      const linkedScholarshipCount = this.bundle.scholarships.filter((scholarship) => (
        hasCurrentFacts(scholarship, this.today)
        && scholarshipAppliesToProgram(scholarship, program)
      )).length
      return [{
        program: record,
        currentCycle: currentCycle ? this.cycleRecord(currentCycle, program) : null,
        linkedScholarshipCount,
      }]
    })
    const returnedIds = new Set(items.map((item) => item.program.id))
    return this.envelope({
      items,
      missingIds: uniqueIds.filter((id) => !returnedIds.has(id)),
    })
  }

  listScholarships(query: ScholarshipQuery = {}): ApiEnvelope<ScholarshipRecord[]> {
    const hasRanks = hasRankingFilters(query)
    const filtered = this.bundle.scholarships.filter((scholarship) => {
      const factsAreCurrent = hasCurrentFacts(scholarship, this.today)
      const institutions = factsAreCurrent || query.view === 'directory'
        ? this.bundle.universities.filter((item) => scholarship.universityIds.includes(item.id))
        : []
      const programs = factsAreCurrent
        ? this.bundle.programs.filter((item) => scholarship.programIds.includes(item.id))
        : []
      const linkedUniversities = [...new Map([
        ...institutions,
        ...programs.flatMap((program) => this.bundle.universities.filter((university) => university.id === program.universityId)),
      ].map((university) => [university.id, university])).values()]
      // Rankings discover a scholarship identity by recorded affiliation. They
      // do not establish that an expired award still applies to that school or
      // program; eligibility filters and response facts retain their freshness
      // gates below and in scholarshipRecord.
      const rankingPrograms = factsAreCurrent || !hasRanks
        ? programs
        : this.bundle.programs.filter((program) => scholarship.programIds.includes(program.id))
      const affiliatedUniversities = factsAreCurrent || !hasRanks
        ? linkedUniversities
        : this.bundle.universities.filter((university) => (
          scholarship.universityIds.includes(university.id)
          || rankingPrograms.some((program) => program.universityId === university.id)
        ))
      // A selected program must use its own school rather than another school
      // attached to the same multi-institution award.
      const rankingUniversities = query.program
        ? affiliatedUniversities.filter((university) => rankingPrograms.some((program) => (
          matchesIdentity(program, query.program!) && program.universityId === university.id
        )))
        : affiliatedUniversities
      return matchesQuery([
        scholarship.name,
        factsAreCurrent ? scholarship.summary : null,
        institutions.map((item) => item.name),
      ], query.q)
        && (!query.provider || scholarship.providerType === query.provider)
        && (!query.institution || linkedUniversities.some((item) => matchesIdentity(item, query.institution)))
        && (!query.program || programs.some((item) => matchesIdentity(item, query.program)))
        && (!hasRanks || rankingUniversities.some((university) => (
          (!query.institution || matchesIdentity(university, query.institution))
          && matchesUniversityRankings(university, query, this.today)
        )))
    })
    const page = paginateBySlug(filtered, 'scholarships', query)
    const items = page.items.map(item => this.scholarshipRecord(item))
    return this.envelope(items, { pageSize: items.length, nextCursor: page.nextCursor })
  }

  getScholarshipCycles(slug: string): ApiEnvelope<ScholarshipCycleRecord[]> | null {
    const scholarship = this.bundle.scholarships.find((item) => item.slug === slug)
    if (!scholarship) return null
    const fallback = scholarshipFallback(scholarship, this.bundle.sources)
    const identityMeta = fieldMetaMap(scholarship, this.bundle.sources, fallback, {
      id: `legacy:${scholarship.id}`,
      scholarshipId: scholarship.id,
      legacy: true,
    }, this.today, {}, false)
    const dynamicMeta = fieldMetaMap(scholarship, this.bundle.sources, fallback, {
      academicYear: null,
      intake: null,
      opensOn: null,
      closesOn: scholarship.deadline,
      deadline: scholarship.deadline,
    }, this.today, {
      academicYear: 'source_unavailable',
      intake: 'source_unavailable',
      opensOn: 'officially_not_announced',
    })
    const record: ScholarshipCycleRecord = {
      id: `legacy:${scholarship.id}`,
      scholarshipId: scholarship.id,
      academicYear: knownValue(
        dynamicMeta,
        'academicYear',
        null,
      ),
      intake: null,
      opensOn: null,
      closesOn: knownValue(dynamicMeta, 'closesOn', scholarship.deadline),
      deadline: knownValue(dynamicMeta, 'deadline', scholarship.deadline),
      legacy: true,
      officialSources: officialSourcesFor(scholarship.sourceIds, this.bundle.sources),
      fieldMeta: { ...identityMeta, ...dynamicMeta },
    }
    return this.envelope([record])
  }

  getCurrentRelease(): ApiEnvelope<ReleaseInfo> {
    return this.envelope(this.release)
  }
}

type ReleaseFromBundleOptions = {
  rawBundle?: DataBundle
  dataCheckedThrough?: string
  evaluatedForDate?: string
  activatedAt?: string
  catalogBackend?: ReleaseInfo['catalogBackend']
  deploymentSha?: string | null
}

function releaseRecordCounts(bundle: DataBundle): ReleaseInfo['recordCounts'] {
  return {
    sources: bundle.sources.length,
    cities: bundle.cities.length,
    universities: bundle.universities.length,
    programs: bundle.programs.length,
    admissionCycles: bundle.admissionCycles.length,
    scholarships: bundle.scholarships.length,
  }
}

export function releaseFromBundle(
  bundle: DataBundle,
  dataDate: string,
  options: ReleaseFromBundleOptions = {},
): ReleaseInfo {
  const generatedAt = `${dataDate}T00:00:00.000Z`
  const publicCounts = releaseRecordCounts(bundle)
  return {
    id: `json:${dataDate}`,
    dataDate,
    generatedAt,
    recordCounts: publicCounts,
    rawCounts: releaseRecordCounts(options.rawBundle ?? bundle),
    publicCounts,
    dataCheckedThrough: options.dataCheckedThrough ?? dataDate,
    evaluatedForDate: options.evaluatedForDate ?? getTodayDate(),
    activatedAt: options.activatedAt ?? generatedAt,
    catalogBackend: options.catalogBackend ?? 'json',
    deploymentSha: options.deploymentSha ?? null,
  }
}

export function localizeForSearch(value: LocalizedText): string {
  return Object.values(value).join(' ')
}
