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

// Only keep keys for one sort. Admission dates, mutable test records and the
// selected cycle can all change before the next call.
type SortRow = { item: UnifiedProgramItem; tier: number; title: string; slug: string }

function sortRow<T>(item: UnifiedProgramItem, today: string, key: T) {
  return { item, tier: verificationTierRank(item, today), title: programTitle(item), slug: unifiedProgramSlug(item), key }
}

function compareTitleSlug(a: SortRow, b: SortRow) {
  return a.title.localeCompare(b.title, 'en') || a.slug.localeCompare(b.slug)
}

function compareByTierTitleSlug(a: SortRow, b: SortRow) {
  return a.tier - b.tier || compareTitleSlug(a, b)
}

function writeSorted(items: UnifiedProgramItem[], rows: SortRow[]) {
  for (let i = 0; i < rows.length; i++) items[i] = rows[i].item
  return items
}

export function sortUnifiedMatches(matching: UnifiedProgramItem[], sort: string, today: string): UnifiedProgramItem[] {
  if (matching.length < 2) return matching
  if (sort === 'name') {
    const rows = matching.map(item => sortRow(item, today, null))
    return writeSorted(matching, rows.sort((a, b) =>
      a.title.localeCompare(b.title, 'en') || a.tier - b.tier || a.slug.localeCompare(b.slug),
    ))
  }

  if (sort === 'tuition-asc' || sort === 'tuition-desc') {
    const direction = sort === 'tuition-desc' ? -1 : 1
    const rows = matching.map(item => sortRow(item, today, comparableAnnualTuitionCny(item)))
    return writeSorted(matching, rows.sort((a, b) => {
      if (a.key === b.key) return compareByTierTitleSlug(a, b)
      if (a.key === null) return 1
      if (b.key === null) return -1
      return (a.key - b.key) * direction
    }))
  }

  if (sort === 'deadline') {
    const rows = matching.map(item => {
      const date = comparableDeadline(item)
      const bucket = !date ? 2 : date >= today ? 0 : 1
      return sortRow(item, today, { date, bucket })
    })
    return writeSorted(matching, rows.sort((a, b) => {
      if (a.key.bucket !== b.key.bucket) return a.key.bucket - b.key.bucket
      if (a.key.date && b.key.date && a.key.date !== b.key.date) {
        return a.key.bucket === 0 ? a.key.date.localeCompare(b.key.date) : b.key.date.localeCompare(a.key.date)
      }
      return compareByTierTitleSlug(a, b)
    }))
  }

  // Preserve school order by first appearance in each title-sorted tier.
  const tiers: SortRow[][] = [[], [], [], []]
  for (const item of matching) {
    const row = sortRow(item, today, null)
    tiers[row.tier].push(row)
  }
  const schoolKeys = new Map<string, string>()
  let next = 0
  for (const tier of tiers) {
    if (!tier.length) continue
    tier.sort(compareTitleSlug)
    const groups = new Map<string, UnifiedProgramItem[]>()
    for (const { item } of tier) {
      const school = programSchoolName(item)
      let key = schoolKeys.get(school)
      if (key === undefined) {
        key = normalizeProgramIdentity(school)
        schoolKeys.set(school, key)
      }
      const group = groups.get(key)
      if (group) group.push(item)
      else groups.set(key, [item])
    }
    // Remove exhausted groups each round. Even with one very large school,
    // each programme is visited just once when interleaving.
    const active = [...groups.values()]
    for (let offset = 0; active.length; offset++) {
      let remaining = 0
      for (const group of active) {
        matching[next++] = group[offset]
        if (offset + 1 < group.length) active[remaining++] = group
      }
      active.length = remaining
    }
  }
  return matching
}

/** Orders partial-match candidates by evidence strength, verification tier, then title/slug. */
export function comparePartialCandidates(a: UnifiedProgramItem, b: UnifiedProgramItem, today: string): number {
  return partialEvidencePriority(a) - partialEvidencePriority(b)
    || verificationTierRank(a, today) - verificationTierRank(b, today)
    || programTitle(a).localeCompare(programTitle(b), 'en')
    || unifiedProgramSlug(a).localeCompare(unifiedProgramSlug(b))
}

export function sortPartialCandidates(items: UnifiedProgramItem[], today: string): UnifiedProgramItem[] {
  if (items.length < 2) return items
  const rows = items.map(item => sortRow(item, today, partialEvidencePriority(item)))
  return writeSorted(items, rows.sort((a, b) => a.key - b.key || compareByTierTitleSlug(a, b)))
}
