import 'server-only'
import { selectAdmissionCycle, selectLatestTuitionReference } from './data/admission'
import { getTodayDate } from './data/freshness'
import { rankingFilterKeys } from './data/rankings'
import * as dataLoad from './data/load'
import { isEligibleScholarship, scholarshipAppliesToProgram, scholarshipAppliesToUniversity } from './data/scholarship-scope'
import type { AdmissionCycle, DataBundle } from './data/types'
import { buildCollectedUniversityResolver } from './data/university-aliases'
import {
  computeScholarshipLinkage,
  matchesCollected,
  reviewedCyclePartialMatch,
} from './catalog/unified-program-filters'
import {
  isExcludedOfficialProgram,
  programSchoolName,
} from './catalog/unified-program-identity'
import { normalizeProgramIdentity, recoverCollectedDegree } from './catalog/unified-program-parsers'
import {
  combineProgramRecords,
  countUnifiedUniversityPrograms,
  projectionForProgram,
  unifiedCatalogRevision,
} from './catalog/unified-program-projection'
import { sortPartialCandidates, sortUnifiedMatches } from './catalog/unified-program-sorting'
import { loadExcludedCollectedIds } from './catalog/unified-program-state'
import type { ProgramProjection, UnifiedProgramItem, UnifiedProgramResult } from './catalog/unified-program-types'
import {
  PROGRAM_CATALOG_PAGE_SIZE,
  selectProgramCatalogItems,
  type ProgramCatalogFilters,
  type ProgramCatalogItem,
} from './program-catalog'
import { getProgramFeedIndex, getProgramFeedRecord } from './program-feed'
import { CatalogRepositoryError, ProgramFeedTransportError } from './catalog/types'
import { programWithdrawalReason } from './program-publication-policy.mjs'
import type { ThirdPartyProgram } from './third-party-programs'
import type { CollectedProgramItem } from './catalog/unified-program-types'

// Public API of the unified programme catalogue. Implementation lives in ./catalog/unified-program-*.
export type {
  CollectedProgramItem,
  CollectedSourceDeclaredMeta,
  ReviewedProgramItem,
  ScholarshipLinkage,
  UnifiedProgramItem,
  UnifiedProgramResult,
} from './catalog/unified-program-types'
export {
  collectedDegree,
  collectedLanguages,
  normalizeProgramIdentity,
  parseAnnualTuitionCny,
  parseCollectedApplicationState,
  parseCollectedDeadline,
  parseCollectedIntake,
  parseCollectedIntakes,
  recoverCollectedDegree,
} from './catalog/unified-program-parsers'
export { unifiedProgramSlug } from './catalog/unified-program-identity'
export {
  combineProgramRecords,
  countUnifiedUniversityPrograms,
  unifiedCatalogRevision,
} from './catalog/unified-program-projection'
export { loadExcludedCollectedIds } from './catalog/unified-program-state'

async function loadDefaultCatalogData(today: string): Promise<DataBundle> {
  let getUnified: typeof dataLoad.getUnifiedCatalogData | undefined
  try {
    getUnified = dataLoad.getUnifiedCatalogData
  } catch {
    getUnified = undefined
  }
  if (typeof getUnified === 'function') {
    return getUnified(today)
  }
  return dataLoad.getCatalogData()
}

export async function getUnifiedUniversityProgramCounts(today = getTodayDate(), catalogData?: DataBundle): Promise<Map<string, number>> {
  const [data, feed] = await Promise.all([catalogData ?? loadDefaultCatalogData(today), getProgramFeedIndex()])
  return countUnifiedUniversityPrograms(data, feed.programs, today, unifiedCatalogRevision(data, feed.revision, today))
}

export function queryUnifiedProgramData(
  data: DataBundle,
  captured: ThirdPartyProgram[],
  filters: ProgramCatalogFilters,
  today: string,
  revision: string,
  combined = combineProgramRecords(data, captured, today, revision),
): UnifiedProgramResult {
  return selectPage(prepareMatches(data, captured, filters, today, combined), filters, revision)
}

// A long-tail detail visit is often the first ever request for that slug.
// Reuse the directory's lookup tables even across different programmes.
function buildLookups(data: DataBundle, today: string) {
  const universityResolver = buildCollectedUniversityResolver(data.universities)
  const universitiesById = new Map(universityResolver.officialAndExternalUniversities.map((u) => [u.id, u]))
  const citiesById = new Map(data.cities.map((c) => [c.id, c]))
  const eligibleScholarships = data.scholarships.filter((s) => isEligibleScholarship(s, today))
  return { universityResolver, universitiesById, citiesById, eligibleScholarships, today }
}

const directoryLookups = new WeakMap<DataBundle, ReturnType<typeof buildLookups>>()

function lookups(data: DataBundle, today: string) {
  if (!Object.isFrozen(data)) return buildLookups(data, today)
  const previous = directoryLookups.get(data)
  if (previous?.today === today) return previous
  const next = buildLookups(data, today)
  directoryLookups.set(data, next)
  return next
}

function prepareMatches(
  data: DataBundle, captured: ThirdPartyProgram[], filters: ProgramCatalogFilters,
  today: string, combined: ProgramProjection, shareMenus = false,
) {
  const { universityResolver, universitiesById, citiesById, eligibleScholarships } = lookups(data, today)

  const sourceSchool = filters.institution
    ? captured.find(record => record.status === 'extracted' && record.schoolId === filters.institution)
    : undefined
  const sourceUniversity = sourceSchool ? universityResolver.resolve(sourceSchool.schoolName) : undefined
  const effectiveFilters = sourceSchool
    ? { ...filters, institution: sourceUniversity?.slug || normalizeProgramIdentity(sourceSchool.schoolName) }
    : filters

  const activeOfficialData: DataBundle = {
    ...data,
    programs: data.programs.filter((program) => !isExcludedOfficialProgram(program)),
  }
  const reviewedData = effectiveFilters.scholarship
    ? {
      ...activeOfficialData,
      programs: activeOfficialData.programs.filter((program) => {
        const university = universitiesById.get(program.universityId)
        return eligibleScholarships.some((scholarship) =>
          scholarshipAppliesToProgram(scholarship, program)
          || (university ? scholarshipAppliesToUniversity(scholarship, university, citiesById, universitiesById) : false),
        )
      }),
    }
    : activeOfficialData

  // These maps only look up cycle facts by ID. Apply the requested sort once
  // after merging both sources. Degree alone never changes cycle selection.
  const reviewedFilters = { ...effectiveFilters, sort: 'default' }
  const reviewedMatches = new Map(selectProgramCatalogItems(reviewedData, reviewedFilters, today).map(item => [item.program.id, item]))
  const hasCycleFilter = Boolean(effectiveFilters.tuition || effectiveFilters.intake || effectiveFilters.applicationState)
  const hasNarrowingFilter = Boolean(effectiveFilters.degree || hasCycleFilter)
  const coreReviewedMatches = hasCycleFilter
    ? new Map(
      selectProgramCatalogItems(
        reviewedData,
        { ...reviewedFilters, intake: '', tuition: '', applicationState: '' },
        today,
      ).map(item => [item.program.id, item]),
    )
    : new Map<string, ProgramCatalogItem>()
  const cyclesByProgram = new Map<string, AdmissionCycle[]>()
  if (hasCycleFilter) {
    for (const cycle of data.admissionCycles) {
      const list = cyclesByProgram.get(cycle.programId) || []
      list.push(cycle)
      cyclesByProgram.set(cycle.programId, list)
    }
  }

  let sourceConditionsUnknown = 0
  const partialCandidates: UnifiedProgramItem[] = []
  const queryTokens = normalizeProgramIdentity(effectiveFilters.query).split(' ').filter(Boolean)
  const activeRankings = rankingFilterKeys.filter(key => Boolean(effectiveFilters[key]))

  // Reviewed eligibility was checked in reviewedData. Only collected records
  // need linkage during filtering, and only for the linked-scholarship filter.
  const scholarshipFor = (item: UnifiedProgramItem) =>
    computeScholarshipLinkage(item, eligibleScholarships, citiesById, universitiesById)
  // Collected programmes only have school-level scholarship evidence. One
  // lookup per distinct university suffices even if it has hundreds of rows.
  const fundingBySchool = new Map<string, ReturnType<typeof scholarshipFor>>()
  const matching: UnifiedProgramItem[] = []
  // The index is built once alongside the existing menu. Keep the original
  // order and reapply all predicates, including aliases and partial matches.
  const candidates = effectiveFilters.institution
    ? directory(combined, data).byInstitution.get(effectiveFilters.institution) ?? []
    : combined.items
  for (const item of candidates) {
    if (!('collected' in item)) {
      const exact = reviewedMatches.get(item.program.id)
      if (exact) {
        matching.push({ ...item, ...exact })
        continue
      }
      if (hasCycleFilter && coreReviewedMatches.has(item.program.id)) {
        const programCycles = cyclesByProgram.get(item.program.id) || []
        const trackCycles = programCycles.filter(c => !effectiveFilters.language || !c.teachingLanguage
          || (effectiveFilters.language !== 'Bilingual' && c.teachingLanguage === effectiveFilters.language))
        const refCycle = selectLatestTuitionReference(trackCycles, item.program.id)
        const candidates = trackCycles.length ? trackCycles : (programCycles.length === 0 ? [undefined] : [])
        const matchingCycle = candidates.find(candidate =>
          reviewedCyclePartialMatch(item.program, candidate, refCycle, effectiveFilters, today),
        )
        if (matchingCycle !== undefined || candidates.some(candidate => reviewedCyclePartialMatch(item.program, candidate, refCycle, effectiveFilters, today))) {
          const pickedCycle = matchingCycle ?? selectAdmissionCycle(trackCycles, item.program.id, today)
          partialCandidates.push({
            ...item,
            cycle: pickedCycle,
            ...(refCycle ? { latestTuitionReference: refCycle } : {}),
          })
        }
      }
      continue
    }

    let linkage
    if (effectiveFilters.scholarship && item.university) {
      const id = item.university.id
      if (!fundingBySchool.has(id)) fundingBySchool.set(id, scholarshipFor(item))
      linkage = fundingBySchool.get(id)
    }
    const result = matchesCollected(item, effectiveFilters, citiesById, today, queryTokens, linkage, activeRankings)
    if (result === 'unknown') {
      sourceConditionsUnknown++
      if (hasNarrowingFilter) {
        partialCandidates.push(linkage ? { ...item, scholarshipLinkage: linkage } : item)
      }
    } else if (result === true) {
      matching.push(linkage ? { ...item, scholarshipLinkage: linkage } : item)
    }
  }

  sortUnifiedMatches(matching, filters.sort, today)
  if (partialCandidates.length) sortPartialCandidates(partialCandidates, today)

  return {
    matching, partialCandidates, sourceConditionsUnknown, scholarshipFor,
    ...directoryOptions(combined, data, sourceSchool?.schoolId, shareMenus),
  }
}

type DirectoryOptions = Pick<UnifiedProgramResult, 'universityOptions' | 'cityOptions'>
type SchoolOption = DirectoryOptions['universityOptions'][number]
type Choice = { option: SchoolOption; first: number; last: number }
const directories = new WeakMap<ProgramProjection, ReturnType<typeof buildDirectory>>()

// Derive the allowlist exclusively from published rows. A legacy school ID
// may add an option alongside a canonical slug, even when the labels tie.
function buildDirectory(combined: ProgramProjection, data: DataBundle) {
  const known = new Set<string>()
  const byInstitution = new Map<string, UnifiedProgramItem[]>()
  const schools = new Map<string, Choice>()
  const legacy = new Map<string, Choice>()
  const cityIds = new Set<string>()
  const normalizedNames = new Map<string, string>()
  let position = 0
  function remember(options: Map<string, Choice>, option: SchoolOption) {
    const first = options.get(option.value)?.first ?? position
    options.set(option.value, { option, first, last: position++ })
  }
  for (const item of combined.items) {
    const university = item.university
    const name = programSchoolName(item)
    let normalized = normalizedNames.get(name)
    if (normalized === undefined) {
      normalized = normalizeProgramIdentity(name)
      normalizedNames.set(name, normalized)
    }
    const value = university?.slug || normalized
    const identities = new Set([university?.slug, university?.id])
    if ('collected' in item) {
      identities.add(normalized)
      identities.add(item.collected.schoolId)
    }
    for (const key of identities) {
      if (!key) continue
      const list = byInstitution.get(key)
      if (list) list.push(item)
      else byInstitution.set(key, [item])
    }
    known.add(value)
    if (university) {
      known.add(university.id)
      cityIds.add(university.cityId)
    }
    remember(schools, { value, name: university?.name || { en: name } })
    for (const source of item.sources ?? []) known.add(source.schoolId)
    if ('collected' in item) {
      known.add(normalized)
      remember(legacy, { value: item.collected.schoolId, name: { en: item.collected.schoolName } })
    }
  }
  const options = {
    universityOptions: sortedOptions([...schools.values()]),
    cityOptions: data.cities.filter(city => cityIds.has(city.id)).map(city => ({ value: city.slug, name: city.name })),
  }
  return { known, schools, legacy, options, byInstitution }
}

function sortedOptions(choices: Choice[]) {
  return choices.sort((a, b) => (a.option.name.en || '').localeCompare(b.option.name.en || '')
    || a.first - b.first).map(entry => entry.option)
}

function directory(combined: ProgramProjection, data: DataBundle) {
  if (!Object.isFrozen(data) || !Object.isFrozen(combined.items)) return buildDirectory(combined, data)
  let index = directories.get(combined)
  if (!index) {
    index = buildDirectory(combined, data)
    directories.set(combined, index)
  }
  return index
}

function directoryOptions(combined: ProgramProjection, data: DataBundle, sourceId: string | undefined, share: boolean): DirectoryOptions {
  const { schools, legacy, options } = directory(combined, data)
  let result = options
  const extra = sourceId && legacy.get(sourceId)
  if (extra) {
    // Preserve Map insertion order and last-write wins on a slug/ID collision.
    const existing = schools.get(extra.option.value)
    const choices = [...schools.values()].filter(choice => choice !== existing)
    choices.push(existing ? {
      option: existing.last > extra.last ? existing.option : extra.option,
      first: Math.min(existing.first, extra.first), last: Math.max(existing.last, extra.last),
    } : extra)
    result = { ...options, universityOptions: sortedOptions(choices) }
  }
  // Cached paths clone the complete page at the caller boundary.
  return share ? result : structuredClone(result)
}

type ProgramMatches = ReturnType<typeof prepareMatches>

function selectPage(matches: ProgramMatches, filters: ProgramCatalogFilters, revision: string): UnifiedProgramResult {
  const { matching, partialCandidates, sourceConditionsUnknown, scholarshipFor, universityOptions, cityOptions } = matches
  const stale = Boolean(filters.cursor) || Boolean(filters.revision && filters.revision !== revision)
  const partialPageSize = PROGRAM_CATALOG_PAGE_SIZE
  let partialItems: UnifiedProgramItem[] = []
  let partialTotal = 0
  let partialPageCount = 0
  let partialPage = 1
  if (partialCandidates.length > 0) {
    partialTotal = partialCandidates.length
    partialPageCount = Math.ceil(partialTotal / partialPageSize)
    const requestedPartialPage = filters.partialPage && filters.partialPage > 0 ? filters.partialPage : 1
    partialPage = Math.min(stale ? 1 : requestedPartialPage, partialPageCount)
    partialItems = partialCandidates.slice(
      (partialPage - 1) * partialPageSize,
      partialPage * partialPageSize,
    )
  }

  const pageCount = Math.ceil(matching.length / PROGRAM_CATALOG_PAGE_SIZE)
  const page = pageCount ? Math.min(stale ? 1 : filters.page, pageCount) : 1
  const nextFilters: ProgramCatalogFilters = {
    ...filters,
    page,
    cursor: '',
    cursorHistory: [],
    nextCursor: undefined,
    paginationMode: 'offset',
    revision,
  }
  if (partialPage > 1) nextFilters.partialPage = partialPage
  else delete nextFilters.partialPage

  // Sorting and pagination do not use funding. Enrich only the visible rows,
  // without mutating the shared projection or repeating the eligibility lookup.
  const withScholarship = (item: UnifiedProgramItem) => {
    if (filters.scholarship && 'collected' in item) return item
    const linkage = scholarshipFor(item)
    return linkage ? { ...item, scholarshipLinkage: linkage } : item
  }
  return {
    items: matching.slice((page - 1) * PROGRAM_CATALOG_PAGE_SIZE, page * PROGRAM_CATALOG_PAGE_SIZE).map(withScholarship),
    partialItems: partialItems.map(withScholarship),
    partialTotal,
    partialPage,
    partialPageCount,
    partialPageSize,
    total: matching.length,
    totalExact: true,
    page,
    pageCount,
    pageSize: PROGRAM_CATALOG_PAGE_SIZE,
    revision,
    sourceConditionsUnknown,
    filters: nextFilters,
    universityOptions,
    cityOptions,
  }
}

// A projection is replaced when the reviewed bundle, remote feed generation,
// exclusion list or admission day changes. Share only its bounded, public
// filter results. Never retain free text, opaque cursors or unknown schools.
const publicMatches = new WeakMap<ProgramProjection, Map<string, ProgramMatches>>()
// Typical quick-filter combinations exceed 16, but most match only a small
// fraction of the directory. Bound both the number of lists and the total
// rows (including partial matches) to roughly 16 full 25k-record catalogues.
const MAX_PUBLIC_FILTERS = 64
const MAX_PUBLIC_ROWS = 400_000

// Expired bookmarks can request thousands of pairs of offsets. They only
// display the first page of each result set. Keep those slices separately
// so expired traffic cannot evict active visitors' ordered lists.
const resetPages = new WeakMap<ProgramProjection, Map<string, UnifiedProgramResult>>()
const MAX_RESET_PAGES = 96

function matchCount(matches: ProgramMatches) {
  return matches.matching.length + matches.partialCandidates.length
}

export async function queryUnifiedPrograms(
  filters: ProgramCatalogFilters, today: string, catalogData?: DataBundle,
  consumer: 'copy' | 'render' = 'copy',
) {
  const [data, feed] = await Promise.all([catalogData ?? loadDefaultCatalogData(today), getProgramFeedIndex()])
  const revision = unifiedCatalogRevision(data, feed.revision, today)
  const projection = combineProgramRecords(data, feed.programs, today, revision)
  // The server page only reads these options, and builds new localized
  // tuples. Keep the normal defensive copy for API and application callers.
  const deliver = (page: UnifiedProgramResult) => consumer === 'render'
    ? { ...page, filters: { ...page.filters } } : structuredClone(page)
  if (!Object.isFrozen(data) || filters.query || filters.city
    || (filters.institution && !directory(projection, data).known.has(filters.institution))) {
    return queryUnifiedProgramData(data, feed.programs, filters, today, revision, projection)
  }
  // Pagination only slices the two ordered result sets. Walking pages 1–1000
  // must not sort the same directory a thousand times or grow the cache.
  // Old bookmarked revisions and cursors still reset pagination in selectPage.
  // Strip them before preparing or retaining any data, including closure state.
  const criteria = { ...filters, page: 1, partialPage: undefined, revision: undefined,
    cursor: '', cursorHistory: [], nextCursor: undefined, paginationMode: undefined }
  const key = JSON.stringify(criteria)
  const sets = publicMatches.get(projection) ?? new Map<string, ProgramMatches>()
  let matches = sets.get(key)
  if (!matches && !filters.cursor && filters.revision && filters.revision !== revision) {
    const pages = resetPages.get(projection) ?? new Map<string, UnifiedProgramResult>()
    let first = pages.get(key)
    if (first) {
      pages.delete(key)
    } else {
      const prepared = prepareMatches(data, feed.programs, criteria, today, projection, true)
      first = selectPage(prepared, criteria, revision)
      if (pages.size >= MAX_RESET_PAGES) pages.delete(pages.keys().next().value!)
    }
    pages.set(key, first)
    resetPages.set(projection, pages)
    return deliver(first)
  }
  if (matches) {
    sets.delete(key)
  } else {
    matches = prepareMatches(data, feed.programs, criteria, today, projection, true)
    let rows = matchCount(matches)
    if (rows > MAX_PUBLIC_ROWS) return deliver(selectPage(matches, filters, revision))
    for (const retained of sets.values()) rows += matchCount(retained)
    for (const [oldest, retained] of sets) {
      if (sets.size < MAX_PUBLIC_FILTERS && rows <= MAX_PUBLIC_ROWS) break
      sets.delete(oldest)
      rows -= matchCount(retained)
    }
  }
  sets.set(key, matches)
  publicMatches.set(projection, sets)
  // Never give a caller mutable access to the shared results. Copy only the
  // requested page and its metadata, never the full ordered set.
  return deliver(selectPage(matches, filters, revision))
}

async function findPublishedProgram(slug: string, today: string, catalogData?: DataBundle) {
  const [data, feed] = await Promise.all([catalogData ?? loadDefaultCatalogData(today), getProgramFeedIndex()])
  const revision = unifiedCatalogRevision(data, feed.revision, today)
  const combined = projectionForProgram(data, feed.programs, today, revision, slug)
  if (!combined) return undefined
  let canonical = combined.aliases.get(slug) || slug
  let item = combined.bySlug.get(canonical)
  if (!item) {
    item = combined.items.find(candidate =>
      'program' in candidate ? candidate.program.id === slug : candidate.collected.id === slug,
    )
    if (item) {
      canonical = 'program' in item ? item.program.slug : item.collected.id
    }
  }
  return item && { data, feed, revision, canonical, item }
}

// A consultation needs only the identity and title (including translation
// context) already present in the public index. Never fetch a full document
// or attach scholarships just to prefill a contact form.
export async function programForConsultation(slug: string, today: string) {
  const entry = await findPublishedProgram(slug, today)
  if (!entry) return undefined
  const { item } = entry
  return 'collected' in item
    ? { collected: structuredClone(item.collected) }
    : { program: item.program, university: item.university }
}

export async function resolveUnifiedProgram(
  slug: string, today: string, catalogData?: DataBundle, options?: { allowSummary?: boolean },
) {
  const entry = await findPublishedProgram(slug, today, catalogData)
  if (!entry) return undefined
  const { data, feed, revision, canonical, item } = entry
  const { universitiesById, citiesById, eligibleScholarships } = lookups(data, today)
  const linkage = computeScholarshipLinkage(item, eligibleScholarships, citiesById, universitiesById)

  if ('collected' in item) {
    const excludedCollectedIds = loadExcludedCollectedIds()
    const original = item.collected
    let record: ThirdPartyProgram | undefined
    try {
      record = await getProgramFeedRecord(original.id)
    } catch (error) {
      // The public page can use the published index for navigation. APIs, paid
      // evaluations and comparisons still require complete details.
      if (!options?.allowSummary || !(error instanceof CatalogRepositoryError)
        || error.code !== 'PROGRAM_DETAIL_UNAVAILABLE' || !(error.cause instanceof ProgramFeedTransportError)
        || (await getProgramFeedIndex()).revision !== feed.revision) throw error
      if (original.status !== 'extracted' || programWithdrawalReason(original) || excludedCollectedIds.has(original.id)) return undefined
      const { degree, language } = original.fields
      const summary: ThirdPartyProgram = {
        ...original, fields: { degree, language }, fieldSources: undefined,
      }
      const summaryItem: CollectedProgramItem = {
        collected: summary, sources: [summary], university: item.university, degree: item.degree,
        languages: item.languages, detailState: 'summary',
      }
      return { canonical, revision, item: summaryItem }
    }
    if (!record || record.status !== 'extracted' || programWithdrawalReason(record) || excludedCollectedIds.has(record.id)) return undefined
    const degree = item.degree ?? recoverCollectedDegree(record)
    return {
      item: {
        ...item,
        degree,
        collected: record,
        ...(linkage ? { scholarshipLinkage: linkage } : {}),
      },
      canonical,
      revision,
    }
  }
  return {
    item: linkage ? { ...item, scholarshipLinkage: linkage } : item,
    canonical,
    revision,
  }
}
