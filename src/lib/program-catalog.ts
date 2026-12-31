import { getApplicationState, selectAdmissionCycle } from '@/lib/data/admission'
import {
  hasCurrentDirectoryCycleDates,
  hasCurrentDirectoryField,
  hasCurrentDirectoryTuition,
  type DirectoryFieldRecord,
} from '@/lib/data/discovery-state'
import { classifyProgramField, normalizeProgramField, programSearchKeywords } from '@/lib/data/fields'
import { hasRankingFilters, matchesUniversityRankings, parseRankingFilters, rankingFilterKeys, type RankingFilters } from '@/lib/data/rankings'
import { programWithdrawalReason } from '@/lib/program-publication-policy.mjs'
import type {
  AdmissionCycle,
  DataBundle,
  DegreeLevel,
  LocalizedText,
  Program,
  University,
} from '@/lib/data/types'
import { currentDirectoryPage } from '@/lib/catalog/list-cursor'
import type { CatalogProgramListQuery, CatalogRepository } from '@/lib/catalog/types'

export const PROGRAM_CATALOG_PAGE_SIZE = 24

const DEGREE_LEVELS = new Set<DegreeLevel>([
  'bachelor',
  'master',
  'doctorate',
  'language',
  'foundation',
  'other',
])
const TEACHING_LANGUAGES = new Set(['Chinese', 'English', 'Bilingual'])
const APPLICATION_STATES = new Set(['open', 'upcoming', 'closed', 'rolling', 'dates-published', 'not-announced'])
const INTAKES = new Set(['spring', 'autumn', 'other'])
const TUITION_FILTERS = new Set([
  'known',
  'unknown',
  'under-20000',
  '20000-40000',
  'over-40000',
])
const SCHOLARSHIP_FILTERS = new Set(['linked'])
const SORT_ORDERS = new Set([
  'default',
  'name',
  'deadline',
  'tuition-asc',
  'tuition-desc',
])

export type ProgramCatalogSearchParams = Record<string, string | string[] | undefined>
export type ProgramCatalogFilters = RankingFilters & {
  query: string
  degree: string
  discipline: string
  language: string
  institution: string
  city: string
  intake: string
  tuition: string
  applicationState: string
  scholarship: string
  sort: string
  page: number
  partialPage?: number
  cursor: string
  cursorHistory: string[]
  nextCursor?: string
  paginationMode?: 'offset'
  revision?: string
}

export type ProgramCatalogOption = {
  value: string
  name: LocalizedText
}

export type ProgramCatalogItem = {
  program: Program
  university: University
  cycle: AdmissionCycle | undefined
  latestTuitionReference?: AdmissionCycle
}

export type ProgramCatalogResult = {
  items: ProgramCatalogItem[]
  filters: ProgramCatalogFilters
  total: number
  totalExact: boolean
  page: number
  pageCount: number
  pageSize: number
  universityOptions: ProgramCatalogOption[]
  cityOptions: ProgramCatalogOption[]
}

function first(value: string | string[] | undefined): string {
  return typeof value === 'string' ? value : ''
}

function bounded(value: string | string[] | undefined, maxLength = 160): string {
  return first(value).trim().slice(0, maxLength)
}

function cursorValue(value: string | string[] | undefined): string {
  const cursor = first(value).trim()
  return cursor.length <= 1_024 ? cursor : ''
}

function cursorHistory(value: string | string[] | undefined): string[] {
  const history = first(value).trim()
  if (!history || history.length > 8_192) return []
  const entries = history.split(',').slice(-50)
  return entries.every((entry) => entry === '~' || (entry.length > 0 && entry.length <= 1_024))
    ? entries
    : []
}

function allowed(value: string, values: ReadonlySet<string>): string {
  return values.has(value) ? value : ''
}

export function parseProgramCatalogFilters(
  params: ProgramCatalogSearchParams,
): ProgramCatalogFilters {
  const requestedDiscipline = bounded(params.discipline)
  const requestedPage = Number.parseInt(first(params.page), 10)
  const requestedPartialPage = Number.parseInt(first(params.partialPage), 10)
  const applicationState = bounded(params.applicationState)
    || bounded(params.dateStatus)

  return {
    ...parseRankingFilters(params),
    query: bounded(params.q),
    degree: allowed(bounded(params.degree), DEGREE_LEVELS),
    discipline: requestedDiscipline
      ? normalizeProgramField(requestedDiscipline) ?? ''
      : '',
    language: allowed(bounded(params.language), TEACHING_LANGUAGES),
    institution: bounded(params.institution),
    city: bounded(params.city),
    intake: allowed(bounded(params.intake), INTAKES),
    tuition: allowed(bounded(params.tuition), TUITION_FILTERS),
    applicationState: allowed(applicationState, APPLICATION_STATES),
    scholarship: allowed(bounded(params.scholarship), SCHOLARSHIP_FILTERS),
    sort: allowed(bounded(params.sort), SORT_ORDERS) || 'default',
    cursor: cursorValue(params.cursor),
    cursorHistory: cursorHistory(params.cursorHistory),
    page: Number.isSafeInteger(requestedPage) && requestedPage > 0
      ? requestedPage
      : 1,
    ...(Number.isSafeInteger(requestedPartialPage) && requestedPartialPage > 1
      ? { partialPage: requestedPartialPage }
      : {}),
    ...(bounded(params.revision) ? { revision: bounded(params.revision) } : {}),
  }
}

function searchable(value: unknown): string {
  if (typeof value === 'string') return value
  if (Array.isArray(value)) return value.map(searchable).join(' ')
  if (value && typeof value === 'object') return Object.values(value).map(searchable).join(' ')
  return ''
}

// Index only immutable public facts. Neither the query nor the visitor's
// filter choices are retained. A replacement name invalidates the document.
const searchDocuments = new WeakMap<Program, {
  universityName: LocalizedText
  cityName: LocalizedText | undefined
  text: string
}>()
const programFields = new WeakMap<Program, ReturnType<typeof classifyProgramField>>()

function searchDocument(program: Program, universityName: LocalizedText, cityName?: LocalizedText): string {
  const cached = searchDocuments.get(program)
  if (cached && cached.universityName === universityName && cached.cityName === cityName) return cached.text
  const text = searchable([
    program.name,
    program.discipline,
    programSearchKeywords(program),
    program.teachingLanguages,
    universityName,
    cityName,
  ]).toLocaleLowerCase()
  if (Object.isFrozen(program) && Object.isFrozen(program.name) && Object.isFrozen(program.teachingLanguages)
    && Object.isFrozen(universityName) && Object.isFrozen(cityName)) {
    searchDocuments.set(program, { universityName, cityName, text })
  }
  return text
}

function programField(program: Program) {
  const cached = programFields.get(program)
  if (cached) return cached
  const field = classifyProgramField(program)
  if (Object.isFrozen(program) && Object.isFrozen(program.name)) programFields.set(program, field)
  return field
}

function matchesApplicationState(
  cycle: AdmissionCycle | undefined,
  expected: string,
  today: string,
): boolean {
  if (!expected) return true
  const state = getApplicationState(cycle, today)
  return expected === 'open'
    ? state === 'open' || state === 'rolling'
    : state === expected
}

function matchesTuition(cycle: AdmissionCycle | undefined, expected: string): boolean {
  if (!expected) return true
  const tuition = currentTuitionCny(cycle)
  if (expected === 'known') return tuition !== null && tuition !== undefined
  if (expected === 'unknown') return tuition === null || tuition === undefined
  if (tuition === null || tuition === undefined) return false
  if (expected === 'under-20000') return tuition <= 20_000
  if (expected === '20000-40000') return tuition > 20_000 && tuition <= 40_000
  return tuition > 40_000
}

function currentTuitionCny(cycle: AdmissionCycle | undefined): number | null | undefined {
  return cycle?.tuitionStatus === 'reference' ? undefined : cycle?.tuitionCny
}

function localizedSortValue(value: LocalizedText): string {
  return value.en || value.zh || Object.values(value).find(Boolean) || ''
}

function compareNullableNumbers(
  left: number | null | undefined,
  right: number | null | undefined,
  direction: 'asc' | 'desc',
): number {
  const leftKnown = left !== null && left !== undefined
  const rightKnown = right !== null && right !== undefined
  if (leftKnown !== rightKnown) return leftKnown ? -1 : 1
  if (!leftKnown || !rightKnown || left === right) return 0
  return direction === 'asc' ? left - right : right - left
}

function sortEntries(
  entries: ProgramCatalogItem[],
  sort: string,
): ProgramCatalogItem[] {
  if (sort === 'default') return entries
  return entries.sort((left, right) => {
    if (sort === 'name') {
      return localizedSortValue(left.program.name)
        .localeCompare(localizedSortValue(right.program.name), 'en')
    }
    if (sort === 'deadline') {
      return (left.cycle?.closesOn || '9999-12-31')
        .localeCompare(right.cycle?.closesOn || '9999-12-31')
    }
    return compareNullableNumbers(
      currentTuitionCny(left.cycle),
      currentTuitionCny(right.cycle),
      sort === 'tuition-desc' ? 'desc' : 'asc',
    )
  })
}

function catalogOptions(data: DataBundle) {
  const universityIds = new Set(data.programs.map((program) => program.universityId))
  const universities = data.universities.filter((university) => universityIds.has(university.id))
  const cityIds = new Set(universities.map((university) => university.cityId))
  return {
    universityOptions: universities.map(({ slug, name }) => ({ value: slug, name })),
    cityOptions: data.cities
      .filter((city) => cityIds.has(city.id))
      .map(({ slug, name }) => ({ value: slug, name })),
  }
}

function allowsDirectoryField(program: Program, fieldPath: string, today: string): boolean {
  if (!('discovery' in program)) return true
  if ('needsRefresh' in program && program.needsRefresh === true) {
    const discovery = (program as DirectoryFieldRecord).discovery
    return discovery?.fieldStates?.[fieldPath] !== 'conflict'
  }
  return hasCurrentDirectoryField(program, fieldPath, today)
}

const cycleIndexes = new WeakMap<AdmissionCycle[], Map<string, AdmissionCycle[]>>()

function indexCycles(cycles: AdmissionCycle[]) {
  const cached = cycleIndexes.get(cycles)
  if (cached) return cached
  const index = new Map<string, AdmissionCycle[]>()
  for (const cycle of cycles) {
    const group = index.get(cycle.programId)
    if (group) group.push(cycle)
    else index.set(cycle.programId, [cycle])
  }
  if (Object.isFrozen(cycles) && cycles.every(Object.isFrozen)) cycleIndexes.set(cycles, index)
  return index
}

function matchesCycle(
  program: Program,
  cycle: AdmissionCycle | undefined,
  filters: ProgramCatalogFilters,
  today: string,
): boolean {
  // Separate language tracks cannot supply one bilingual intake's facts.
  if (filters.language && cycle?.teachingLanguage
    && (filters.language === 'Bilingual' || cycle.teachingLanguage !== filters.language)) return false
  if (filters.intake && cycle?.intake !== filters.intake) return false
  if (filters.applicationState && !((program.status === 'verified'
    || 'discovery' in program && hasCurrentDirectoryCycleDates(cycle, today))
    && matchesApplicationState(cycle, filters.applicationState, today))) return false
  if (filters.tuition && !((program.status === 'verified'
    || 'discovery' in program && hasCurrentDirectoryTuition(cycle, today))
    && matchesTuition(cycle, filters.tuition))) return false
  return true
}

/**
 * Server-side catalogue query used by the web page today and designed to map
 * directly to the D1 list endpoint later. Only the returned page is handed to
 * the explorer component; the full catalogue never crosses a client boundary.
 */
export function selectProgramCatalogItems(
  data: DataBundle,
  filters: ProgramCatalogFilters,
  today: string,
): ProgramCatalogItem[] {
  const universitiesById = new Map(data.universities.map((item) => [item.id, item]))
  if (hasRankingFilters(filters)) {
    for (const [id, university] of universitiesById) {
      if (!matchesUniversityRankings(university, filters, today)) universitiesById.delete(id)
    }
  }
  const query = filters.query.trim().toLocaleLowerCase()
  const citiesById = filters.city || query ? new Map(data.cities.map((item) => [item.id, item])) : undefined
  const cyclesByProgram = indexCycles(data.admissionCycles)
  const filterCycles = filters.language || filters.intake || filters.applicationState || filters.tuition

  const matching: ProgramCatalogItem[] = []
  for (const program of data.programs) {
    if (program.status === 'archived' || program.lifecycleState === 'archived' || program.lifecycleState === 'withdrawn') continue
    if (filters.degree && program.degreeLevel !== filters.degree) continue
    const university = universitiesById.get(program.universityId)
    if (!university) continue
    if (filters.institution && university.slug !== filters.institution && university.id !== filters.institution) continue
    const city = citiesById?.get(university.cityId)
    if (filters.city && city?.slug !== filters.city && city?.id !== filters.city) continue
    if (filters.language) {
      if (!allowsDirectoryField(program, 'teachingLanguages', today)) continue
      const languages = program.teachingLanguages
      if (filters.language === 'Bilingual'
        ? !languages.includes('Chinese') || !languages.includes('English')
        : !languages.includes(filters.language)) continue
    }
    if (programWithdrawalReason({
      id: program.id,
      name: program.name.en || program.name.zh || '',
      schoolId: program.universityId,
      provider: 'official',
    })) continue
    if (filters.discipline && (!allowsDirectoryField(program, 'discipline', today)
      || programField(program) !== filters.discipline)) continue
    if (query && !searchDocument(program, university.name, city?.name).includes(query)) continue

    const cycles = cyclesByProgram.get(program.id)
    if (!cycles) {
      if (!filterCycles || matchesCycle(program, undefined, filters, today)) {
        matching.push({ program, university, cycle: undefined })
      }
      continue
    }
    const candidates = filterCycles ? cycles.filter(cycle => matchesCycle(program, cycle, filters, today)) : cycles
    if (!candidates.length) continue
    const cycle = candidates.length === 1 ? candidates[0] : selectAdmissionCycle(candidates, program.id, today)
    matching.push({ program, university, cycle })
  }

  return sortEntries(matching, filters.sort)
}

export function queryProgramCatalog(
  data: DataBundle,
  filters: ProgramCatalogFilters,
  today: string,
  pageSize = PROGRAM_CATALOG_PAGE_SIZE,
): ProgramCatalogResult {
  const matching = selectProgramCatalogItems(data, filters, today)
  const normalizedPageSize = Math.min(100, Math.max(1, pageSize))
  const pageCount = Math.ceil(matching.length / normalizedPageSize)
  const page = pageCount === 0 ? 1 : Math.min(filters.page, pageCount)
  const offset = (page - 1) * normalizedPageSize

  return {
    items: matching.slice(offset, offset + normalizedPageSize),
    filters: { ...filters, page },
    total: matching.length,
    totalExact: true,
    page,
    pageCount,
    pageSize: normalizedPageSize,
    ...catalogOptions(data),
  }
}

function repositoryProgramQuery(
  filters: ProgramCatalogFilters,
  today: string,
  cursor: string | undefined,
): CatalogProgramListQuery {
  return {
    view: 'directory',
    ...Object.fromEntries(rankingFilterKeys.map((key) => [key, filters[key] || undefined])),
    q: filters.query || undefined,
    degree: filters.degree || undefined,
    discipline: filters.discipline || undefined,
    language: filters.language || undefined,
    institution: filters.institution || undefined,
    city: filters.city || undefined,
    intake: filters.intake || undefined,
    tuition: filters.tuition || undefined,
    applicationState: filters.applicationState || undefined,
    scholarship: filters.scholarship || undefined,
    sort: filters.sort === 'default' ? undefined : filters.sort,
    cursor,
    limit: PROGRAM_CATALOG_PAGE_SIZE,
    today,
  }
}

function repositoryProgramResult(
  pageResult: Awaited<ReturnType<CatalogRepository['listPrograms']>>,
  filters: ProgramCatalogFilters,
  page: number,
  cursor: string | undefined,
  history: string[],
): ProgramCatalogResult {
  const lowerBound = (page - 1) * PROGRAM_CATALOG_PAGE_SIZE
    + pageResult.items.length
    + (pageResult.nextCursor ? 1 : 0)
  const total = pageResult.total ?? lowerBound
  const pageCount = pageResult.total === null
    ? page + (pageResult.nextCursor ? 1 : 0)
    : Math.ceil(pageResult.total / PROGRAM_CATALOG_PAGE_SIZE)

  return {
    items: pageResult.items.map(({ program, university, currentCycle, latestTuitionReference }) => ({
      program,
      university,
      cycle: currentCycle ?? undefined,
      latestTuitionReference: latestTuitionReference ?? undefined,
    })),
    filters: {
      ...filters,
      page,
      cursor: cursor ?? '',
      cursorHistory: history,
      nextCursor: pageResult.nextCursor ?? undefined,
    },
    total,
    totalExact: pageResult.total !== null,
    page,
    pageCount,
    pageSize: PROGRAM_CATALOG_PAGE_SIZE,
    universityOptions: pageResult.facets.universities,
    cityOptions: pageResult.facets.cities,
  }
}

/**
 * Repository-backed request path. Only a locally indexed opaque cursor can
 * select a later page. Bare page numbers and legacy cursors fail closed to
 * page one. Only an expired cursor can require a second bounded read.
 */
export async function queryProgramCatalogRepository(
  repository: CatalogRepository,
  filters: ProgramCatalogFilters,
  today: string,
): Promise<ProgramCatalogResult> {
  const { result, cursor, page, history } = await currentDirectoryPage(
    'programs', filters, token => repository.listPrograms(repositoryProgramQuery(filters, today, token)),
  )
  return repositoryProgramResult(result, filters, page, cursor, history)
}

export function programCatalogHref(
  locale: string,
  filters: ProgramCatalogFilters,
  page = filters.page,
  partialPage = filters.partialPage,
): string {
  const params = new URLSearchParams()
  let targetCursor = filters.cursor
  let targetHistory = [...filters.cursorHistory]
  if (filters.paginationMode === 'offset') {
    targetCursor = ''
    targetHistory = []
  } else if (page === filters.page + 1 && filters.nextCursor) {
    targetHistory.push(filters.cursor || '~')
    targetCursor = filters.nextCursor
  } else if (page === filters.page - 1) {
    const previous = targetHistory.pop()
    targetCursor = previous && previous !== '~' ? previous : ''
  } else if (page !== filters.page) {
    targetCursor = ''
    targetHistory = []
  }

  const values: Array<[string, string]> = [
    ...rankingFilterKeys.map((key): [string, string] => [key, filters[key] ?? '']),
    ['q', filters.query],
    ['degree', filters.degree],
    ['discipline', filters.discipline],
    ['language', filters.language],
    ['institution', filters.institution],
    ['city', filters.city],
    ['intake', filters.intake],
    ['tuition', filters.tuition],
    ['applicationState', filters.applicationState],
    ['scholarship', filters.scholarship],
    ['sort', filters.sort === 'default' ? '' : filters.sort],
  ]
  for (const [key, value] of values) if (value) params.set(key, value)
  if (targetCursor) params.set('cursor', targetCursor)
  if (targetHistory.length > 0) params.set('cursorHistory', targetHistory.join(','))
  if (filters.paginationMode === 'offset' && filters.revision) params.set('revision', filters.revision)
  if (page > 1) params.set('page', String(page))
  if (partialPage && partialPage > 1) params.set('partialPage', String(partialPage))
  const query = params.toString()
  return `/${locale}/programs${query ? `?${query}` : ''}`
}
