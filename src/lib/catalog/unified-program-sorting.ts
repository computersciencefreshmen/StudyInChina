import { isCurrentVerifiedRecord, isNeedsRefreshRecord } from '../data/freshness'
import {
  normalizeProgramIdentity,
  parseAnnualTuitionCny,
  parseCollectedDeadline,
} from './unified-program-parsers'
import { programSchoolName, programTitle, unifiedProgramSlug } from './unified-program-identity'
import type { UnifiedProgramItem } from './unified-program-types'

export function partialEvidencePriority(item: UnifiedProgramItem): number {
  if (!('collected' in item)) return 0
  const hasDegree = item.degree !== undefined ? 0 : 3
  if (parseAnnualTuitionCny(item.collected.fields.tuition) !== null) return 1 + hasDegree
  const rawTuition = item.collected.fields.tuition?.trim()
  if (rawTuition && !/^(unknown|not provided|n\/a|not available)$/i.test(rawTuition)) return 2 + hasDegree
  return 3 + hasDegree
}

/**
 * Verification tier sort rank:
 * 0: Fresh verified active official
 * 1: Needs-refresh active official
 * 2: Cycle-closed / paused official
 * 3: Source-collected third-party
 */
export function verificationTierRank(item: UnifiedProgramItem, today: string): number {
  if ('collected' in item) return 3
  if (item.program.lifecycleState === 'cycle_closed' || item.program.lifecycleState === 'paused') return 2
  if (item.program.needsRefresh || isNeedsRefreshRecord(item.program, today)) return 1
  if (isCurrentVerifiedRecord(item.program, today)) return 0
  return 1
}

function comparableAnnualTuitionCny(item: UnifiedProgramItem): number | null {
  if ('collected' in item) {
    return item.sourceDeclared?.annualTuitionCny ?? parseAnnualTuitionCny(item.collected.fields.tuition)
  }
  if (!item.cycle || item.cycle.tuitionStatus === 'reference') return null
  return item.cycle.tuitionCny ?? null
}

function comparableDeadline(item: UnifiedProgramItem): string | null {
  if ('collected' in item) {
    return item.sourceDeclared?.deadline ?? parseCollectedDeadline(item.collected.fields.deadline)
  }
  return item.cycle?.closesOn ?? null
}

function compareByTierTitleSlug(a: UnifiedProgramItem, b: UnifiedProgramItem, today: string): number {
  return verificationTierRank(a, today) - verificationTierRank(b, today)
    || programTitle(a).localeCompare(programTitle(b), 'en')
    || unifiedProgramSlug(a).localeCompare(unifiedProgramSlug(b))
}

export function sortUnifiedMatches(matching: UnifiedProgramItem[], sort: string, today: string): UnifiedProgramItem[] {
  if (sort === 'name') {
    return matching.sort((a, b) =>
      programTitle(a).localeCompare(programTitle(b), 'en')
      || compareByTierTitleSlug(a, b, today),
    )
  }

  if (sort === 'tuition-asc' || sort === 'tuition-desc') {
    const direction = sort === 'tuition-desc' ? -1 : 1
    return matching.sort((a, b) => {
      const aVal = comparableAnnualTuitionCny(a)
      const bVal = comparableAnnualTuitionCny(b)
      const aKnown = aVal !== null
      const bKnown = bVal !== null
      if (aKnown !== bKnown) return aKnown ? -1 : 1
      if (aKnown && bKnown && aVal !== bVal) return (aVal - bVal) * direction
      return compareByTierTitleSlug(a, b, today)
    })
  }

  if (sort === 'deadline') {
    const bucketOf = (deadline: string | null) => {
      if (!deadline) return 2
      return deadline >= today ? 0 : 1
    }
    return matching.sort((a, b) => {
      const aDate = comparableDeadline(a)
      const bDate = comparableDeadline(b)
      const aBucket = bucketOf(aDate)
      const bBucket = bucketOf(bDate)
      if (aBucket !== bBucket) return aBucket - bBucket
      if (aDate && bDate && aDate !== bDate) {
        return aBucket === 0 ? aDate.localeCompare(bDate) : bDate.localeCompare(aDate)
      }
      return compareByTierTitleSlug(a, b, today)
    })
  }

  // Default order: strictly prioritize verification tier (fresh verified ->
  // needsRefresh -> cycle_closed -> collected), interleaving institutions within
  // each tier so one large school cannot monopolize the first page.
  const ordered: UnifiedProgramItem[] = []
  for (const tier of [0, 1, 2, 3]) {
    const tierItems = matching
      .filter((item) => verificationTierRank(item, today) === tier)
      .sort((a, b) => programTitle(a).localeCompare(programTitle(b), 'en') || unifiedProgramSlug(a).localeCompare(unifiedProgramSlug(b)))
    if (tierItems.length === 0) continue
    const groups = new Map<string, UnifiedProgramItem[]>()
    for (const item of tierItems) {
      const key = normalizeProgramIdentity(programSchoolName(item))
      const group = groups.get(key)
      if (group) group.push(item)
      else groups.set(key, [item])
    }
    const values = [...groups.values()]
    let added = 0
    for (let offset = 0; added < tierItems.length; offset++) {
      for (const group of values) {
        if (group[offset]) {
          ordered.push(group[offset]!)
          added++
        }
      }
    }
  }
  matching.splice(0, matching.length, ...ordered)
  return matching
}

/** Orders partial-match candidates by evidence strength, verification tier, then title/slug. */
export function comparePartialCandidates(a: UnifiedProgramItem, b: UnifiedProgramItem, today: string): number {
  return partialEvidencePriority(a) - partialEvidencePriority(b)
    || verificationTierRank(a, today) - verificationTierRank(b, today)
    || programTitle(a).localeCompare(programTitle(b), 'en')
    || unifiedProgramSlug(a).localeCompare(unifiedProgramSlug(b))
}
