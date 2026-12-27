import { createHash } from 'node:crypto'
import type { DataBundle } from '../data/types'
import { buildCollectedUniversityResolver } from '../data/university-aliases'
import { isRucBbaListing, rucBba } from '../data/ruc-global-bba'
import { parseProgramCatalogFilters, selectProgramCatalogItems } from '../program-catalog'
import { programWithdrawalReason } from '../program-publication-policy.mjs'
import { publicThirdPartyProgram } from '../third-party-public'
import type { ThirdPartyProgram } from '../third-party-programs'
import {
  collectedProgramNameKeys,
  compatibleLanguages,
  identity,
  isExcludedOfficialProgram,
  officialProgramNameKeys,
  sameKnownOffering,
  unifiedProgramSlug,
} from './unified-program-identity'
import {
  collectedLanguages,
  parseAnnualTuitionCny,
  parseCollectedApplicationState,
  parseCollectedDeadline,
  parseCollectedIntake,
  recoverCollectedDegree,
} from './unified-program-parsers'
import { loadExcludedCollectedIds } from './unified-program-state'
import type {
  CollectedProgramItem,
  ProgramProjection,
  ProjectionCacheEntry,
  ReviewedProgramItem,
  UnifiedProgramItem,
} from './unified-program-types'

// The feed replaces its array only after validating a complete new snapshot.
// Keep just the latest generation/day per immutable directory, never a global
// fallback. Mutable injected catalogues deliberately recompute on every call.
const projections = new WeakMap<DataBundle, ProjectionCacheEntry>()

const directoryHashes = new WeakMap<DataBundle, string>()
export function unifiedCatalogRevision(data: DataBundle, feedRevision: string, today: string) {
  let directory = Object.isFrozen(data) ? directoryHashes.get(data) : undefined
  if (!directory) {
    directory = createHash('sha256').update(JSON.stringify(data)).digest('hex')
    if (Object.isFrozen(data)) directoryHashes.set(data, directory)
  }
  return createHash('sha256').update(['program-publication-v2', directory, feedRevision, today].join('\n')).digest('hex')
}

/** Only exact identities AND fully known equal offering dimensions combine sources. Unknowns retain distinct offerings. */
export function combineProgramRecords(data: DataBundle, captured: ThirdPartyProgram[], today: string, revision?: string): ProgramProjection {
  const excludedCollectedIds = loadExcludedCollectedIds()
  const excludedKey = excludedCollectedIds.size > 0 ? [...excludedCollectedIds].sort().join('\0') : ''
  const cacheable = data !== null && typeof data === 'object' && Object.isFrozen(data)
  const cached = cacheable ? projections.get(data) : undefined
  if (cached && cached.captured === captured && cached.today === today && cached.excludedKey === excludedKey
    && (revision === undefined || cached.revision === revision)) return cached.value

  const activeOfficialData: DataBundle = {
    ...data,
    programs: data.programs.filter((program) => !isExcludedOfficialProgram(program)),
  }
  const items: UnifiedProgramItem[] = selectProgramCatalogItems(activeOfficialData, parseProgramCatalogFilters({}), today).map(item => ({ ...item }))
  const keys = new Map<string, CollectedProgramItem[]>(), aliases = new Map<string, string>()
  const reviewedByIdentity = new Map<string, ReviewedProgramItem[]>()
  const universityResolver = buildCollectedUniversityResolver(data.universities)

  for (const item of items) {
    if ('collected' in item) continue
    for (const nameKey of officialProgramNameKeys(item.program)) {
      const reviewedKey = `${item.university.id}\0${nameKey}\0${item.program.degreeLevel}`
      const list = reviewedByIdentity.get(reviewedKey)
      if (list) list.push(item)
      else reviewedByIdentity.set(reviewedKey, [item])
    }
  }

  for (const record of [...captured].sort((a, b) => a.id.localeCompare(b.id))) {
    if (record.status !== 'extracted' || programWithdrawalReason(record) || excludedCollectedIds.has(record.id)) continue
    const degree = recoverCollectedDegree(record)
    const languages = collectedLanguages(record.fields.language)
    const university = universityResolver.resolve(record.schoolName)
    const publicRecord = publicThirdPartyProgram(record) as ThirdPartyProgram

    let matchedOfficial: ReviewedProgramItem | undefined
    if (university && degree && languages.length > 0) {
      if (university.id === rucBba.universityId && degree === 'bachelor' && isRucBbaListing(record)
        && languages.length === 1 && languages[0] === 'English') {
        const candidates = reviewedByIdentity.get([university.id, 'global bba program', degree].join('\0'))
        matchedOfficial = candidates?.find(candidate => candidate.program.id === rucBba.programId
          && candidate.program.sourceIds.includes('src-ruc-bba-overview-20261227')
          && compatibleLanguages(candidate.program.teachingLanguages, languages))
      }
      for (const nameKey of collectedProgramNameKeys(record)) {
        if (matchedOfficial) break
        const candidates = reviewedByIdentity.get(`${university.id}\0${nameKey}\0${degree}`)
        matchedOfficial = candidates?.find((candidate) =>
          compatibleLanguages(candidate.program.teachingLanguages, languages),
        )
      }
    }
    if (matchedOfficial) {
      matchedOfficial.sources = [...(matchedOfficial.sources || []), publicRecord]
      aliases.set(record.id, unifiedProgramSlug(matchedOfficial))
      continue
    }

    const key = identity(university?.id || record.schoolName, record.name, degree, languages)
    const existing = key ? keys.get(key)?.find(candidate => sameKnownOffering(candidate, record)) : undefined
    if (existing) {
      existing.sources = [...existing.sources, publicRecord]
      aliases.set(record.id, unifiedProgramSlug(existing))
      continue
    }

    const deadline = parseCollectedDeadline(publicRecord.fields.deadline)
    const item: CollectedProgramItem = {
      collected: publicRecord,
      degree,
      languages,
      university,
      sources: [publicRecord],
      sourceDeclared: {
        intake: parseCollectedIntake(publicRecord.fields.startDate),
        deadline,
        applicationState: parseCollectedApplicationState(publicRecord.fields.deadline, today),
        annualTuitionCny: parseAnnualTuitionCny(publicRecord.fields.tuition),
        degreePendingVerification: !degree,
      },
    }
    items.push(item)
    aliases.set(record.id, record.id)
    if (key) {
      const list = keys.get(key)
      if (list) list.push(item)
      else keys.set(key, [item])
    }
  }
  const bySlug = new Map<string, UnifiedProgramItem>()
  for (const item of items) {
    const slug = unifiedProgramSlug(item)
    if (!bySlug.has(slug)) bySlug.set(slug, item)
  }
  const value = { items, aliases, bySlug }
  if (cacheable) {
    // Consumers may filter/sort their own result arrays, but must not alter the
    // shared projection's membership or merged source lists.
    for (const item of items) {
      if (item.sources) Object.freeze(item.sources)
      if ('sourceDeclared' in item && item.sourceDeclared) Object.freeze(item.sourceDeclared)
      Object.freeze(item)
    }
    Object.freeze(items)
    projections.set(data, { captured, today, revision, excludedKey, value })
  }
  return value
}

/** Counts the same canonical offerings as university details and Programs filters. */
export function countUnifiedUniversityPrograms(data: DataBundle, captured: ThirdPartyProgram[], today: string, revision?: string): Map<string, number> {
  const counts = new Map(data.universities.map(university => [university.id, 0]))
  for (const item of combineProgramRecords(data, captured, today, revision).items) {
    if (item.university) counts.set(item.university.id, (counts.get(item.university.id) || 0) + 1)
  }
  return counts
}
