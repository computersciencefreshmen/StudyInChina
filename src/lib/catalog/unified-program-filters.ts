import { getApplicationState } from '../data/admission'
import { hasCurrentDirectoryCycleDates, hasCurrentDirectoryTuition } from '../data/discovery-state'
import { classifyProgramField } from '../data/fields'
import { findReviewedProgramTranslation } from '../data/format'
import { matchesUniversityRankings, rankingFilterKeys } from '../data/rankings'
import { scholarshipAppliesToProgram, scholarshipAppliesToUniversity } from '../data/scholarship-scope'
import type { AdmissionCycle, DataBundle, University } from '../data/types'
import type { ProgramCatalogFilters } from '../program-catalog'
import {
  matchesTuitionBand,
  normalizeProgramIdentity,
  parseAnnualTuitionCny,
  parseCollectedApplicationState,
  parseCollectedIntakes,
} from './unified-program-parsers'
import type {
  CollectedProgramItem,
  ReviewedProgramItem,
  ScholarshipLinkage,
  UnifiedProgramItem,
} from './unified-program-types'

export function computeScholarshipLinkage(
  item: UnifiedProgramItem,
  eligibleScholarships: DataBundle['scholarships'],
  citiesById: ReadonlyMap<string, DataBundle['cities'][number]>,
  universitiesById: ReadonlyMap<string, University>,
): ScholarshipLinkage | undefined {
  if ('collected' in item) {
    if (!item.university) return undefined
    const universityMatches = eligibleScholarships.filter((scholarship) =>
      scholarshipAppliesToUniversity(scholarship, item.university!, citiesById, universitiesById),
    )
    if (universityMatches.length === 0) return undefined
    return {
      kind: 'university_scope',
      scholarshipNames: [...new Set(universityMatches.map((s) => s.name.en || s.name.zh || s.slug))],
    }
  }

  const programMatches = eligibleScholarships.filter((scholarship) =>
    scholarshipAppliesToProgram(scholarship, item.program),
  )
  const universityMatches = eligibleScholarships.filter((scholarship) =>
    scholarshipAppliesToUniversity(scholarship, item.university, citiesById, universitiesById),
  )
  if (programMatches.length > 0) {
    return {
      kind: 'program',
      scholarshipNames: [...new Set([...programMatches, ...universityMatches].map((s) => s.name.en || s.name.zh || s.slug))],
    }
  }
  if (universityMatches.length > 0) {
    return {
      kind: 'university_scope',
      scholarshipNames: [...new Set(universityMatches.map((s) => s.name.en || s.name.zh || s.slug))],
    }
  }
  return undefined
}

// Each immutable public projection gets fresh items when its inputs change.
// Index the published text lazily. The index never contains a visitor's query.
const searchDocuments = new WeakMap<CollectedProgramItem, { city: DataBundle['cities'][number] | undefined; text: string }>()

function searchDocument(item: CollectedProgramItem, city: DataBundle['cities'][number] | undefined) {
  const cached = searchDocuments.get(item)
  if (cached && cached.city === city) return cached.text
  const { collected: record, university } = item
  const text = normalizeProgramIdentity([
    record.name, findReviewedProgramTranslation(record.name, 'en'), record.schoolName, record.fields.degree,
    record.fields.language, university?.name.en, university?.name.zh, city?.name.en, city?.name.zh,
  ].filter(Boolean).join(' '))
  if (Object.isFrozen(item)) searchDocuments.set(item, { city, text })
  return text
}

export function matchesCollected(
  item: CollectedProgramItem,
  filters: ProgramCatalogFilters,
  citiesById: ReadonlyMap<string, DataBundle['cities'][number]>,
  today: string,
  queryTokens: string[],
  linkage: ScholarshipLinkage | undefined,
) {
  const record = item.collected, university = item.university
  const city = university ? citiesById.get(university.cityId) : undefined
  if (queryTokens.length) {
    const search = searchDocument(item, city)
    if (queryTokens.some(token => !search.includes(token))) return false
  }
  let unknown = Boolean(filters.degree && !item.degree || filters.language && !item.languages.length)
  if (filters.degree && item.degree && item.degree !== filters.degree) return false
  if (filters.language && item.languages.length && !(filters.language === 'Bilingual' ? item.languages.length > 1 : item.languages.includes(filters.language))) return false
  if (filters.discipline && classifyProgramField({ name: { en: record.name }, degreeLevel: item.degree || 'other', discipline: 'other' }) !== filters.discipline) return false
  if (filters.institution && ![record.schoolId, normalizeProgramIdentity(record.schoolName), university?.id, university?.slug].includes(filters.institution)) return false
  if (filters.city && ![city?.id, city?.slug].includes(filters.city)) return false

  const activeRankingKeys = rankingFilterKeys.filter((key) => Boolean(filters[key]))
  if (activeRankingKeys.length > 0) {
    if (!university) {
      if (activeRankingKeys.some((key) => filters[key] !== 'unverified')) return false
    } else if (!matchesUniversityRankings(university, filters, today)) {
      return false
    }
  }

  if (filters.scholarship) {
    if (!linkage) return false
  }

  if (filters.intake) {
    const intakes = parseCollectedIntakes(record.fields.startDate)
    if (intakes.length === 0) {
      unknown = true
    } else if (!intakes.includes(filters.intake as 'spring' | 'autumn' | 'other')) {
      return false
    }
  }

  if (filters.applicationState) {
    const state = parseCollectedApplicationState(record.fields.deadline, today)
    if (filters.applicationState === 'open' || filters.applicationState === 'dates-published') {
      if (state === 'closed') return false
      if (state === 'not-announced') unknown = true
    } else if (filters.applicationState === 'closed') {
      if (state === 'open') return false
      if (state === 'not-announced') unknown = true
    } else if (filters.applicationState === 'not-announced') {
      if (state !== 'not-announced') return false
    } else {
      if (state === 'closed') return false
      unknown = true
    }
  }

  const hasTuition = Boolean(record.fields.tuition?.trim()) && !/^(unknown|not provided|n\/a|not available)$/i.test(record.fields.tuition!.trim())
  if (filters.tuition === 'known' && !hasTuition || filters.tuition === 'unknown' && hasTuition) return false
  if (filters.tuition && !['known', 'unknown'].includes(filters.tuition)) {
    const annualTuition = parseAnnualTuitionCny(record.fields.tuition)
    if (annualTuition === null) {
      unknown = true
    } else if (!matchesTuitionBand(annualTuition, filters.tuition)) {
      return false
    }
  }
  return unknown ? 'unknown' : true
}

export function reviewedCyclePartialMatch(
  program: ReviewedProgramItem['program'],
  cycle: AdmissionCycle | undefined,
  referenceTuitionCycle: AdmissionCycle | undefined,
  filters: ProgramCatalogFilters,
  today: string,
): boolean {
  if (filters.intake) {
    if (cycle && cycle.intake !== filters.intake) return false
  }
  if (filters.applicationState) {
    const state = getApplicationState(cycle, today)
    const trustedDates = program.status === 'verified'
      || ('discovery' in program && hasCurrentDirectoryCycleDates(cycle, today))
    const matchesExact = trustedDates && (filters.applicationState === 'open'
      ? state === 'open' || state === 'rolling'
      : state === filters.applicationState)
    if (!matchesExact && state !== 'not-announced' && state !== 'previous-cycle' && trustedDates) {
      return false
    }
  }
  if (filters.tuition) {
    const tuitionTrusted = program.status === 'verified'
      || ('discovery' in program && hasCurrentDirectoryTuition(cycle, today))
    const effectiveCycle = cycle?.tuitionCny !== null && cycle?.tuitionCny !== undefined
      ? cycle
      : referenceTuitionCycle
    const amount = effectiveCycle?.tuitionCny
    if (filters.tuition === 'unknown') {
      if (amount !== null && amount !== undefined && effectiveCycle?.tuitionStatus !== 'reference') return false
    } else if (filters.tuition !== 'known') {
      if (amount !== null && amount !== undefined && !matchesTuitionBand(amount, filters.tuition)) {
        return false
      }
    } else if (amount === null || amount === undefined) {
      // Unknown tuition can still surface in partial results when tuition=known is active.
      return true
    } else if (tuitionTrusted && effectiveCycle?.tuitionStatus === 'confirmed') {
      return true
    }
  }
  return true
}
