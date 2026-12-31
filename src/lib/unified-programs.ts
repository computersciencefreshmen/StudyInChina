import 'server-only'
import { selectAdmissionCycle, selectLatestTuitionReference } from './data/admission'
import { getTodayDate } from './data/freshness'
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
  unifiedCatalogRevision,
} from './catalog/unified-program-projection'
import { comparePartialCandidates, sortUnifiedMatches } from './catalog/unified-program-sorting'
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
  const universityResolver = buildCollectedUniversityResolver(data.universities)
  const universitiesById = new Map(universityResolver.officialAndExternalUniversities.map((u) => [u.id, u]))
  const citiesById = new Map(data.cities.map((c) => [c.id, c]))

  const sourceSchool = captured.find(record => record.status === 'extracted' && record.schoolId === filters.institution)
  const sourceUniversity = sourceSchool ? universityResolver.resolve(sourceSchool.schoolName) : undefined
  const effectiveFilters = sourceSchool
    ? { ...filters, institution: sourceUniversity?.slug || normalizeProgramIdentity(sourceSchool.schoolName) }
    : filters

  const eligibleScholarships = data.scholarships.filter((scholarship) => isEligibleScholarship(scholarship, today))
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

  const reviewedMatches = new Map(selectProgramCatalogItems(reviewedData, effectiveFilters, today).map(item => [item.program.id, item]))
  const hasNarrowingFilter = Boolean(
    effectiveFilters.degree
    || effectiveFilters.tuition
    || effectiveFilters.intake
    || effectiveFilters.applicationState,
  )
  const coreReviewedMatches = hasNarrowingFilter
    ? new Map(
      selectProgramCatalogItems(
        reviewedData,
        { ...effectiveFilters, intake: '', tuition: '', applicationState: '' },
        today,
      ).map(item => [item.program.id, item]),
    )
    : new Map<string, ProgramCatalogItem>()
  const cyclesByProgram = new Map<string, AdmissionCycle[]>()
  if (hasNarrowingFilter) {
    for (const cycle of data.admissionCycles) {
      const list = cyclesByProgram.get(cycle.programId) || []
      list.push(cycle)
      cyclesByProgram.set(cycle.programId, list)
    }
  }

  let sourceConditionsUnknown = 0
  const partialCandidates: UnifiedProgramItem[] = []
  const queryTokens = normalizeProgramIdentity(effectiveFilters.query).split(' ').filter(Boolean)

  // Reviewed eligibility was checked in reviewedData. Only collected records
  // need linkage during filtering, and only for the linked-scholarship filter.
  const scholarshipFor = (item: UnifiedProgramItem) =>
    computeScholarshipLinkage(item, eligibleScholarships, citiesById, universitiesById)
  const matching: UnifiedProgramItem[] = []
  for (const item of combined.items) {
    if (!('collected' in item)) {
      const exact = reviewedMatches.get(item.program.id)
      if (exact) {
        matching.push({ ...item, ...exact })
        continue
      }
      if (hasNarrowingFilter && coreReviewedMatches.has(item.program.id)) {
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

    const linkage = effectiveFilters.scholarship ? scholarshipFor(item) : undefined
    const result = matchesCollected(item, effectiveFilters, citiesById, today, queryTokens, linkage)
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

  const stale = Boolean(filters.cursor) || Boolean(filters.revision && filters.revision !== revision)
  const partialPageSize = PROGRAM_CATALOG_PAGE_SIZE
  let partialItems: UnifiedProgramItem[] = []
  let partialTotal = 0
  let partialPageCount = 0
  let partialPage = 1
  if (hasNarrowingFilter && partialCandidates.length > 0) {
    partialCandidates.sort((a, b) => comparePartialCandidates(a, b, today))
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
  const options = new Map<string, { value: string; name: { en?: string; zh?: string } }>()
  const cityIds = new Set<string>()
  for (const item of combined.items) {
    const university = item.university
    const value = university?.slug || normalizeProgramIdentity(programSchoolName(item))
    options.set(value, { value, name: university?.name || { en: programSchoolName(item) } })
    if (university) cityIds.add(university.cityId)
    if ('collected' in item && item.collected.schoolId === filters.institution) options.set(filters.institution, { value: filters.institution, name: { en: item.collected.schoolName } })
  }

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
    if (effectiveFilters.scholarship && 'collected' in item) return item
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
    universityOptions: [...options.values()].sort((a, b) => (a.name.en || '').localeCompare(b.name.en || '')),
    cityOptions: data.cities.filter(city => cityIds.has(city.id)).map(city => ({ value: city.slug, name: city.name })),
  }
}

// A projection is replaced when the reviewed bundle, remote feed generation,
// exclusion list or admission day changes. Share only its bounded, public
// filter results. Never retain free text, opaque cursors or user-supplied IDs.
const publicPages = new WeakMap<ProgramProjection, Map<string, UnifiedProgramResult>>()
const MAX_PUBLIC_PAGES = 16

export async function queryUnifiedPrograms(filters: ProgramCatalogFilters, today: string, catalogData?: DataBundle) {
  const [data, feed] = await Promise.all([catalogData ?? loadDefaultCatalogData(today), getProgramFeedIndex()])
  const revision = unifiedCatalogRevision(data, feed.revision, today)
  const projection = combineProgramRecords(data, feed.programs, today, revision)
  const compute = () => queryUnifiedProgramData(data, feed.programs, filters, today, revision, projection)
  if (!Object.isFrozen(data) || filters.query || filters.institution || filters.city || filters.cursor
    || filters.cursorHistory.length || filters.nextCursor || (filters.revision && filters.revision !== revision)) {
    return compute()
  }
  const key = JSON.stringify(filters)
  const pages = publicPages.get(projection) ?? new Map<string, UnifiedProgramResult>()
  const hit = pages.get(key)
  if (hit) return structuredClone(hit)
  const result = compute()
  // Callers can modify their result without changing the cached page.
  if (pages.size >= MAX_PUBLIC_PAGES) pages.delete(pages.keys().next().value!)
  pages.set(key, structuredClone(result))
  publicPages.set(projection, pages)
  return result
}

export async function resolveUnifiedProgram(
  slug: string, today: string, catalogData?: DataBundle, options?: { allowSummary?: boolean },
) {
  const [data, feed] = await Promise.all([catalogData ?? loadDefaultCatalogData(today), getProgramFeedIndex()])
  const revision = unifiedCatalogRevision(data, feed.revision, today)
  const combined = combineProgramRecords(data, feed.programs, today, revision)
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
  if (!item) return undefined

  const universityResolver = buildCollectedUniversityResolver(data.universities)
  const universitiesById = new Map(universityResolver.officialAndExternalUniversities.map((u) => [u.id, u]))
  const citiesById = new Map(data.cities.map((c) => [c.id, c]))
  const eligibleScholarships = data.scholarships.filter((s) => isEligibleScholarship(s, today))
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
