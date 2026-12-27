import type {
  DataBundle,
  DegreeLevel,
  LocalizedText,
  Program,
  Scholarship,
  University,
} from '@/lib/data/types'
import { hasCurrentDirectoryField } from '@/lib/data/discovery-state'
import { selectUnifiedOfficialBundle } from '@/lib/data/publication'
import type { ScholarshipEnrichment } from '@/lib/data/scholarship-2027-enrichment'
import { getPublicScholarshipEnrichment } from '@/lib/data/scholarship-notices'
import { getMergedCatalogScholarships } from '@/lib/data/scholarship-expanded-catalog'
import { hasRankingFilters, matchesUniversityRankings, parseRankingFilters, rankingFilterKeys, type RankingFilters } from '@/lib/data/rankings'
import {
  currentDirectoryPage,
  decodeJsonListCursor,
  encodeJsonListCursor,
  readCatalogListCursorPageIndex,
  validatedCatalogCursorHistory,
} from '@/lib/catalog/list-cursor'
import type { CatalogRepository, CatalogScholarshipListQuery } from '@/lib/catalog/types'

export const SCHOLARSHIP_CATALOG_PAGE_SIZE = 24

const DEGREE_LEVELS = new Set<DegreeLevel>([
  'bachelor',
  'master',
  'doctorate',
  'language',
  'foundation',
  'other',
])
const FUNDING_FILTERS = new Set([
  'full-tuition',
  'partial-tuition',
  'stipend',
  'accommodation',
  'insurance',
])
const DEADLINE_FILTERS = new Set([
  'future',
  'next-30-days',
  'next-90-days',
  'announced',
  'not-announced',
  'closed',
])
const SORT_ORDERS = new Set([
  'default',
  'name',
  'deadline',
  'stipend-desc',
])

export type ScholarshipCatalogSearchParams = Record<string, string | string[] | undefined>
export type ScholarshipCatalogFilters = RankingFilters & {
  query: string
  institution: string
  degree: string
  funding: string
  deadline: string
  sort: string
  page: number
  cursor: string
  cursorHistory: string[]
  nextCursor?: string
}

export type ScholarshipCatalogOption = {
  value: string
  name: LocalizedText
}

export type ScholarshipCatalogCycle = {
  id: string
  scholarshipId: string
  academicYear: string | null
  opensOn: string | null
  closesOn: string | null
  deadline: string | null
  deadlineState: 'future' | 'closed' | 'not-announced'
  daysRemaining: number | null
  legacy: boolean
}

export type ScholarshipCatalogItem = {
  scholarship: Scholarship
  universities: University[]
  programs: Program[]
  currentCycle: ScholarshipCatalogCycle
}

export type ScholarshipCatalogResult = {
  items: ScholarshipCatalogItem[]
  filters: ScholarshipCatalogFilters
  total: number
  totalExact: boolean
  page: number
  pageCount: number
  pageSize: number
  universityOptions: ScholarshipCatalogOption[]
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

export function parseScholarshipCatalogFilters(
  params: ScholarshipCatalogSearchParams,
): ScholarshipCatalogFilters {
  const requestedPage = Number.parseInt(first(params.page), 10)

  return {
    ...parseRankingFilters(params),
    query: bounded(params.q),
    institution: bounded(params.institution),
    degree: allowed(bounded(params.degree), DEGREE_LEVELS),
    funding: allowed(bounded(params.funding), FUNDING_FILTERS),
    deadline: allowed(bounded(params.deadline), DEADLINE_FILTERS),
    sort: allowed(bounded(params.sort), SORT_ORDERS) || 'default',
    page: Number.isSafeInteger(requestedPage) && requestedPage > 0
      ? requestedPage
      : 1,
    cursor: cursorValue(params.cursor),
    cursorHistory: cursorHistory(params.cursorHistory),
  }
}

function searchable(value: unknown): string {
  if (typeof value === 'string') return value
  if (Array.isArray(value)) return value.map(searchable).join(' ')
  if (value && typeof value === 'object') return Object.values(value).map(searchable).join(' ')
  return ''
}

function includesQuery(values: unknown[], query: string): boolean {
  const normalized = query.trim().toLocaleLowerCase()
  return !normalized || searchable(values).toLocaleLowerCase().includes(normalized)
}

function utcDateValue(date: string): number | null {
  const value = Date.parse(`${date}T00:00:00.000Z`)
  return Number.isNaN(value) ? null : value
}

function addDays(date: string, days: number): string {
  const value = utcDateValue(date)
  if (value === null) return date
  return new Date(value + days * 86_400_000).toISOString().slice(0, 10)
}

/**
 * Compatibility cycle for the legacy scholarship shape. It deliberately does
 * not infer an opening date or academic year that the source data never stated.
 */
export function selectScholarshipCurrentCycle(
  scholarship: Scholarship,
  today: string,
): ScholarshipCatalogCycle {
  const deadline = scholarship.deadline
  const todayValue = utcDateValue(today)
  const deadlineValue = deadline ? utcDateValue(deadline) : null
  const daysRemaining = todayValue === null || deadlineValue === null
    ? null
    : Math.ceil((deadlineValue - todayValue) / 86_400_000)

  return {
    id: `legacy:${scholarship.id}`,
    scholarshipId: scholarship.id,
    academicYear: null,
    opensOn: null,
    closesOn: deadline,
    deadline,
    deadlineState: deadline === null
      ? 'not-announced'
      : deadline < today
        ? 'closed'
        : 'future',
    daysRemaining,
    legacy: true,
  }
}

const DEGREE_SCOPE_PATTERNS: Record<DegreeLevel, RegExp> = {
  bachelor: /\bbachelor|\bundergrad|\bug\b|本科|学士/i,
  master: /\bmaster|\bpostgrad|\bgraduate\b|\bmba\b|\bmtcsol\b|硕士|研究生/i,
  doctorate: /\bphd|\bdoctor|\bpostgrad|博士|研究生/i,
  language: /\blanguage\b|chinese study|chinese language|\biclt\b|\bclec\b|non-degree|汉语|中文研修|中文进修|语言|研修|进修/i,
  foundation: /\bfoundation\b|\bprep(?:aratory)?\b|预科/i,
  other: /\bscholar\b|\bvisiting\b|\bexchange\b|\bother\b|访问|交流|学者|其他/i,
}

function resolveCatalogScholarships(data: DataBundle): Scholarship[] {
  return data.scholarships.length >= 40 && data.universities.length >= 50
    ? getMergedCatalogScholarships(data.scholarships)
    : data.scholarships
}

type EffectiveCoverage = {
  tuition: Scholarship['coverage']['tuition'] | null
  accommodation: Scholarship['coverage']['accommodation'] | null
  insurance: Scholarship['coverage']['insurance'] | null
  stipendCnyPerMonth: number | null
}

function resolveEffectiveCoverage(
  scholarship: Scholarship,
  enrichment: ScholarshipEnrichment | null,
  today: string,
): EffectiveCoverage {
  const tuition = hasCurrentDirectoryField(scholarship, 'coverage.tuition', today)
    && scholarship.coverage.tuition !== 'unknown'
    ? scholarship.coverage.tuition
    : enrichment?.tuition && enrichment.tuition !== 'unknown'
      ? enrichment.tuition
      : hasCurrentDirectoryField(scholarship, 'coverage.tuition', today)
        ? scholarship.coverage.tuition
        : null

  const accommodation = hasCurrentDirectoryField(scholarship, 'coverage.accommodation', today)
    && scholarship.coverage.accommodation !== 'unknown'
    ? scholarship.coverage.accommodation
    : enrichment?.accommodation && enrichment.accommodation !== 'unknown'
      ? enrichment.accommodation
      : hasCurrentDirectoryField(scholarship, 'coverage.accommodation', today)
        ? scholarship.coverage.accommodation
        : null

  const insurance = hasCurrentDirectoryField(scholarship, 'coverage.insurance', today)
    && scholarship.coverage.insurance !== 'unknown'
    ? scholarship.coverage.insurance
    : enrichment?.insurance !== undefined
      ? enrichment.insurance
      : hasCurrentDirectoryField(scholarship, 'coverage.insurance', today)
        ? scholarship.coverage.insurance
        : null

  const stipendCnyPerMonth = hasCurrentDirectoryField(scholarship, 'coverage.stipendCnyPerMonth', today)
    && scholarship.coverage.stipendCnyPerMonth !== null
    ? scholarship.coverage.stipendCnyPerMonth
    : enrichment?.stipendCnyPerMonth !== undefined && enrichment.stipendCnyPerMonth !== null
      ? enrichment.stipendCnyPerMonth
      : null

  return { tuition, accommodation, insurance, stipendCnyPerMonth }
}

function matchesFunding(
  scholarship: Scholarship,
  enrichment: ScholarshipEnrichment | null,
  expected: string,
  today: string,
): boolean {
  if (!expected) return true
  const effective = resolveEffectiveCoverage(scholarship, enrichment, today)
  if (expected === 'full-tuition') return effective.tuition === 'full'
  if (expected === 'partial-tuition') return effective.tuition === 'partial'
  if (expected === 'stipend') return (effective.stipendCnyPerMonth || 0) > 0
  if (expected === 'accommodation') {
    return effective.accommodation === 'full' || effective.accommodation === 'partial'
  }
  return effective.insurance === true
}

function matchesDegreeScope(
  programs: Program[],
  enrichment: ScholarshipEnrichment | null,
  expected: string,
): boolean {
  if (!expected) return true
  if (programs.length > 0) {
    return programs.some((item) => item.degreeLevel === expected)
  }
  const scopeText = `${enrichment?.degreeScope?.en ?? ''} ${enrichment?.degreeScope?.zh ?? ''}`.trim()
  if (!scopeText) return false
  const pattern = DEGREE_SCOPE_PATTERNS[expected as DegreeLevel]
  return pattern ? pattern.test(scopeText) : false
}

function matchesDeadline(
  cycle: ScholarshipCatalogCycle,
  expected: string,
  today: string,
): boolean {
  if (!expected) return true
  if (expected === 'not-announced') return cycle.deadline === null
  if (expected === 'announced') return cycle.deadline !== null
  if (expected === 'closed') return cycle.deadlineState === 'closed'
  if (cycle.deadline === null || cycle.deadline < today) return false
  if (expected === 'future') return true
  const cutoff = addDays(today, expected === 'next-30-days' ? 30 : 90)
  return cycle.deadline <= cutoff
}

function localizedSortValue(value: LocalizedText): string {
  return value.en || value.zh || Object.values(value).find(Boolean) || ''
}

function deadlineSortKey(item: ScholarshipCatalogItem, today: string): string {
  const deadline = item.currentCycle.deadline
  if (deadline && deadline >= today) return `0:${deadline}`
  if (deadline) return `1:${deadline}`
  return '2:9999-12-31'
}

function effectiveStipendSortValue(scholarship: Scholarship, today: string): number {
  return scholarship.coverage.stipendCnyPerMonth
    ?? (scholarship.status === 'stale' ? null : getPublicScholarshipEnrichment(scholarship.slug, today)?.stipendCnyPerMonth)
    ?? -1
}

function defaultScholarshipRichnessScore(item: ScholarshipCatalogItem, today: string): number {
  const s = item.scholarship
  const enrichment = getPublicScholarshipEnrichment(s.slug, today)
  let score = 0
  if (s.status === 'verified') score += 100
  if (enrichment) {
    score += 45
    if (enrichment.deadline2027) score += 25
    if (enrichment.stipendCnyPerMonth !== null && enrichment.stipendCnyPerMonth !== undefined) score += 12
    if (enrichment.tuition && enrichment.tuition !== 'unknown') score += 8
    if (enrichment.accommodation === 'full' || enrichment.accommodation === 'partial') score += 4
    if (enrichment.insurance === true) score += 3
    if (enrichment.officialSourceUrl) score += 4
  }
  if (item.currentCycle.deadline && item.currentCycle.deadline >= today) score += 30
  else if (item.currentCycle.deadline) score += 15
  if (s.coverage.stipendCnyPerMonth !== null) score += 12
  if (s.coverage.tuition !== 'unknown') score += 10
  if (s.applicationUrl) score += 4
  if (s.providerType === 'csc') score += 6
  if (s.universityIds.length > 0) score += 2
  return score
}

function sortEntries(
  entries: ScholarshipCatalogItem[],
  sort: string,
  today: string,
): ScholarshipCatalogItem[] {
  if (sort === 'default') {
    return entries.sort(
      (left, right) => (
        defaultScholarshipRichnessScore(right, today) - defaultScholarshipRichnessScore(left, today)
        || left.scholarship.slug.localeCompare(right.scholarship.slug, 'en')
      ),
    )
  }
  return entries.sort((left, right) => {
    let order = 0
    if (sort === 'name') {
      order = localizedSortValue(left.scholarship.name)
        .localeCompare(localizedSortValue(right.scholarship.name), 'en')
    } else if (sort === 'deadline') {
      order = deadlineSortKey(left, today).localeCompare(deadlineSortKey(right, today))
    } else {
      order = effectiveStipendSortValue(right.scholarship, today)
        - effectiveStipendSortValue(left.scholarship, today)
    }
    return order || left.scholarship.slug.localeCompare(right.scholarship.slug, 'en')
  })
}

function catalogOptions(
  data: DataBundle,
  scholarships: readonly Scholarship[] = resolveCatalogScholarships(data),
): ScholarshipCatalogOption[] {
  const universityIds = new Set(scholarships.flatMap((item) => item.universityIds))
  const programIds = new Set(scholarships.flatMap((item) => item.programIds))
  for (const program of data.programs) {
    if (programIds.has(program.id)) universityIds.add(program.universityId)
  }
  return data.universities
    .filter((university) => universityIds.has(university.id))
    .map(({ slug, name }) => ({ value: slug, name }))
}

/**
 * Server-side scholarship query shaped to map directly to the future D1 list
 * endpoint. Only this bounded page is handed to the render component.
 */
export function queryScholarshipCatalog(
  data: DataBundle,
  filters: ScholarshipCatalogFilters,
  today: string,
  pageSize = SCHOLARSHIP_CATALOG_PAGE_SIZE,
): ScholarshipCatalogResult {
  const universitiesById = new Map(data.universities.map((item) => [item.id, item]))
  const programsById = new Map(data.programs.map((item) => [item.id, item]))
  const catalogScholarships = resolveCatalogScholarships(data)

  const matching = catalogScholarships.flatMap((scholarship): ScholarshipCatalogItem[] => {
    const enrichment = scholarship.status === 'stale' ? null : getPublicScholarshipEnrichment(scholarship.slug, today)
    const universities = scholarship.universityIds.flatMap((id) => {
      const university = universitiesById.get(id)
      return university ? [university] : []
    })
    const programs = scholarship.programIds.flatMap((id) => {
      const program = programsById.get(id)
      return program ? [program] : []
    })
    const rankingUniversities = [...new Map([
      ...universities,
      ...programs.flatMap((program) => {
        const university = universitiesById.get(program.universityId)
        return university ? [university] : []
      }),
    ].map((university) => [university.id, university])).values()]
    const effectiveDeadline = scholarship.deadline ?? enrichment?.deadline2027 ?? null
    const currentCycle = effectiveDeadline !== scholarship.deadline
      ? selectScholarshipCurrentCycle({ ...scholarship, deadline: effectiveDeadline }, today)
      : selectScholarshipCurrentCycle(scholarship, today)
    const hasKnownDeadline = hasCurrentDirectoryField(scholarship, 'deadline', today)
      || Boolean(enrichment)
    const deadlineFilterAuthorized = filters.deadline === 'not-announced'
      ? hasKnownDeadline
      : hasCurrentDirectoryField(scholarship, 'deadline', today) || Boolean(enrichment?.deadline2027)

    const matches = includesQuery([
      scholarship.name,
      scholarship.summary,
      scholarship.providerType,
      enrichment?.degreeScope,
      enrichment?.stipendRangeNote,
      enrichment?.nationalityScope,
      universities.map((item) => item.name),
      programs.map((item) => item.name),
    ], filters.query)
      && (!filters.institution || rankingUniversities.some((item) => (
        item.slug === filters.institution || item.id === filters.institution
      )))
      && matchesDegreeScope(programs, enrichment, filters.degree)
      && matchesFunding(scholarship, enrichment, filters.funding, today)
      && (!filters.deadline || (
        deadlineFilterAuthorized && matchesDeadline(currentCycle, filters.deadline, today)
      ))

    const matchesRankings = !hasRankingFilters(filters) || rankingUniversities.some((university) => (
      (!filters.institution || university.id === filters.institution || university.slug === filters.institution)
      && matchesUniversityRankings(university, filters, today)
    ))
    return matches && matchesRankings ? [{ scholarship, universities, programs, currentCycle }] : []
  })

  sortEntries(matching, filters.sort, today)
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
    universityOptions: catalogOptions(data, catalogScholarships),
  }
}

function repositoryScholarshipQuery(
  filters: ScholarshipCatalogFilters,
  today: string,
  cursor: string | undefined,
): CatalogScholarshipListQuery {
  return {
    view: 'directory',
    ...Object.fromEntries(rankingFilterKeys.map((key) => [key, filters[key] || undefined])),
    q: filters.query || undefined,
    institution: filters.institution || undefined,
    degree: filters.degree || undefined,
    funding: filters.funding || undefined,
    deadline: filters.deadline || undefined,
    sort: filters.sort === 'default' ? undefined : filters.sort,
    cursor,
    limit: SCHOLARSHIP_CATALOG_PAGE_SIZE,
    today,
  }
}

function repositoryScholarshipResult(
  pageResult: Awaited<ReturnType<CatalogRepository['listScholarships']>>,
  filters: ScholarshipCatalogFilters,
  page: number,
  cursor: string | undefined,
  history: string[],
): ScholarshipCatalogResult {
  const lowerBound = (page - 1) * SCHOLARSHIP_CATALOG_PAGE_SIZE
    + pageResult.items.length
    + (pageResult.nextCursor ? 1 : 0)
  const total = pageResult.total ?? lowerBound
  return {
    items: pageResult.items,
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
    pageCount: pageResult.total === null
      ? page + (pageResult.nextCursor ? 1 : 0)
      : Math.ceil(pageResult.total / SCHOLARSHIP_CATALOG_PAGE_SIZE),
    pageSize: SCHOLARSHIP_CATALOG_PAGE_SIZE,
    universityOptions: pageResult.facets.universities,
  }
}

function jsonScholarshipQueryFingerprint(
  filters: ScholarshipCatalogFilters,
  today: string,
): string {
  return JSON.stringify([
    'unified-scholarships-v1',
    today,
    ...rankingFilterKeys.map((key) => [key, filters[key] ?? '']),
    ['q', filters.query],
    ['institution', filters.institution],
    ['degree', filters.degree],
    ['funding', filters.funding],
    ['deadline', filters.deadline],
    ['sort', filters.sort],
  ])
}

export async function queryScholarshipCatalogRepository(
  repository: CatalogRepository,
  filters: ScholarshipCatalogFilters,
  today: string,
): Promise<ScholarshipCatalogResult> {
  if (repository.mode === 'json' && typeof repository.getBundle === 'function') {
    const fingerprint = jsonScholarshipQueryFingerprint(filters, today)
    let cursor = filters.cursor || undefined
    let cursorPageIndex = cursor
      ? readCatalogListCursorPageIndex(cursor, 'scholarships')
      : null
    if (cursor && cursorPageIndex !== null) {
      try {
        cursorPageIndex = decodeJsonListCursor(cursor, 'scholarships', fingerprint)
      } catch {
        cursor = undefined
        cursorPageIndex = null
      }
    } else {
      cursor = undefined
    }
    const page = cursor && cursorPageIndex !== null ? cursorPageIndex : 1
    const rawBundle = await repository.getBundle()
    const unifiedBundle = selectUnifiedOfficialBundle(rawBundle, today)
    let result = queryScholarshipCatalog(unifiedBundle, { ...filters, page }, today)
    if (result.page !== page) {
      cursor = undefined
      result = queryScholarshipCatalog(unifiedBundle, { ...filters, page: 1 }, today)
    }
    const history = cursor ? validatedCatalogCursorHistory(cursor, filters.cursorHistory, cursorPageIndex) : []
    const nextCursor = result.page < result.pageCount
      ? encodeJsonListCursor('scholarships', fingerprint, result.page + 1)
      : undefined
    return {
      ...result,
      filters: {
        ...result.filters,
        cursor: cursor ?? '',
        cursorHistory: history,
        nextCursor,
      },
    }
  }

  const { result, cursor, page, history } = await currentDirectoryPage(
    'scholarships', filters, token => repository.listScholarships(repositoryScholarshipQuery(filters, today, token)),
  )
  return repositoryScholarshipResult(result, filters, page, cursor, history)
}

export function scholarshipCatalogHref(
  locale: string,
  filters: ScholarshipCatalogFilters,
  page = filters.page,
): string {
  const params = new URLSearchParams()
  let targetCursor = filters.cursor
  let targetHistory = [...filters.cursorHistory]
  if (page === filters.page + 1 && filters.nextCursor) {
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
    ['institution', filters.institution],
    ['degree', filters.degree],
    ['funding', filters.funding],
    ['deadline', filters.deadline],
    ['sort', filters.sort === 'default' ? '' : filters.sort],
  ]
  for (const [key, value] of values) if (value) params.set(key, value)
  if (targetCursor) params.set('cursor', targetCursor)
  if (targetHistory.length > 0) params.set('cursorHistory', targetHistory.join(','))
  if (page > 1) params.set('page', String(page))
  const query = params.toString()
  return `/${locale}/scholarships${query ? `?${query}` : ''}`
}
