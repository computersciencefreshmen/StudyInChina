import { getApplicationState, selectAdmissionCycle } from './admission'
import { selectDiscoveryData, type DiscoveryMeta, type DiscoveryRecord } from './discovery'
import type { FieldVerification } from './field-verification'
import { getTodayDate, isCurrentVerifiedRecord, isNeedsRefreshRecord } from './freshness'
import { isEligibleScholarship } from './scholarship-scope'
import type {
  AdmissionCycle,
  AuditMeta,
  City,
  ContentStatus,
  DataBundle,
  Program,
  ProgramLifecycleState,
  Scholarship,
  University,
} from './types'
import type { IdentityAcceptance } from './identity-acceptance'
import { createVerifiedProgramNameProjector } from './verified-program-name'
import { programWithdrawalReason } from '../program-publication-policy.mjs'
import {
  enrichAdmissionCycleMetadata,
  enrichProgramMetadata,
  enrichUniversityMetadata,
} from './program-metadata-enrichment'
import {
  SUPPLEMENTAL_OFFICIAL_CYCLES,
  SUPPLEMENTAL_OFFICIAL_PROGRAMS,
  SUPPLEMENTAL_OFFICIAL_SOURCES,
} from './supplemental-official-programs'
import { buildLive2027CscSupplementalCycles } from './cycle-2027-live-overrides'
import { currentProgramGuide } from './current-program-guide'

const EMPTY_IDENTITIES = Object.freeze([]) as unknown as IdentityAcceptance[]
const EMPTY_FIELD_EVIDENCE = Object.freeze([]) as unknown as FieldVerification[]

function deepFreezeSnapshot<T>(value: T): T {
  if (value && typeof value === 'object' && !Object.isFrozen(value)) {
    for (const child of Object.values(value)) deepFreezeSnapshot(child)
    Object.freeze(value)
  }
  return value
}

type UnifiedSnapshotCacheEntry = {
  today: string
  identities: IdentityAcceptance[]
  fieldEvidence: FieldVerification[]
  bundle: DataBundle
  activeBySlug: Map<string, Program>
  universitiesById: Map<string, University>
  citiesById: Map<string, City>
  archivedPrograms: Program[]
  archivedBySlug: Map<string, Program>
}

const unifiedSnapshotCache = new WeakMap<DataBundle, UnifiedSnapshotCacheEntry>()
const archivedProgramsCache = new WeakMap<DataBundle, { today: string; programs: Program[] }>()

/** Unreviewed records remain available to administrators, never to applicants. */
export function isPublicStatus(status: ContentStatus): boolean {
  return status === 'verified'
}

/** A confirmed deadline is inclusive in China's calendar. */
export function isUnexpiredApplicationDeadline(deadline: string | null, today: string): boolean {
  return deadline === null || deadline >= today
}

export function isPublicVerifiedRecord(record: AuditMeta, today: string): boolean {
  return isCurrentVerifiedRecord(record, today) && record.verifiedAt <= today
}

/**
 * One publication decision serves pages and the JSON API. Expired reviews are
 * quarantined without changing original facts, evidence, or review dates.
 */
export function selectPublishedData(data: DataBundle, today = getTodayDate(), identities: IdentityAcceptance[] = []): DataBundle {
  const officialSourceIds = new Set(data.sources.filter(source => source.official).map(source => source.id))
  const projectProgramName = createVerifiedProgramNameProjector(data.sources, identities, today)
  const publishable = (record: AuditMeta) => isPublicVerifiedRecord(record, today)
    && record.sourceIds.length > 0 && record.sourceIds.every(id => officialSourceIds.has(id))
  const cities = data.cities.filter(publishable)
  const cityIds = new Set(cities.map(item => item.id))
  const universities = data.universities.filter(item => publishable(item) && cityIds.has(item.cityId))
  const universityIds = new Set(universities.map(item => item.id))
  const programs = data.programs.filter(item => publishable(item)
    && item.verificationScope !== 'identity' && universityIds.has(item.universityId)).flatMap(item => {
      const projected = projectProgramName(item)
      return projected ? [projected] : []
    })
  const programIds = new Set(programs.map(item => item.id))
  const admissionCycles = data.admissionCycles.filter(item => publishable(item)
    && item.dateStatus !== 'previous-cycle-reference'
    && (item.dateStatus === 'rolling' || isUnexpiredApplicationDeadline(item.closesOn, today))
    && programIds.has(item.programId))
  const scholarships = data.scholarships.filter(item => publishable(item)
    && isUnexpiredApplicationDeadline(item.deadline, today)).map(item => ({
      ...item,
      universityIds: item.universityIds.filter(id => universityIds.has(id)),
      programIds: item.programIds.filter(id => programIds.has(id)),
    }))
  const sourceIds = new Set([
    ...cities.flatMap(item => item.sourceIds), ...universities.flatMap(item => item.sourceIds),
    ...programs.flatMap(item => item.sourceIds), ...admissionCycles.flatMap(item => item.sourceIds),
    ...scholarships.flatMap(item => item.sourceIds),
  ])
  return { sources: data.sources.filter(source => sourceIds.has(source.id)), cities,
    universities, programs, admissionCycles, scholarships }
}

type LifecycleProgramInput = Pick<Program, 'id' | 'slug' | 'status' | 'lifecycleState' | 'universityId' | 'name'>
type LifecycleCycleInput = Pick<AdmissionCycle, 'programId' | 'status' | 'dateStatus' | 'opensOn' | 'closesOn'>

/**
 * Resolves the four-state soft-archival lifecycle for an official program:
 * `withdrawn` -> `archived` -> `cycle_closed` (including `paused`) -> `active`.
 */
export function resolveProgramLifecycle(
  program: LifecycleProgramInput,
  cycles: ReadonlyArray<LifecycleCycleInput>,
  today = getTodayDate(),
): ProgramLifecycleState {
  const name = program.name.en || program.name.zh || ''
  if (
    program.lifecycleState === 'withdrawn'
    || Boolean(programWithdrawalReason({
      id: program.id,
      name,
      schoolId: program.universityId,
      provider: 'official',
    }))
  ) {
    return 'withdrawn'
  }
  if (program.status === 'archived' || program.lifecycleState === 'archived') {
    return 'archived'
  }
  if (program.lifecycleState === 'cycle_closed' || program.lifecycleState === 'paused') {
    return 'cycle_closed'
  }
  const programCycles = cycles.filter(
    (cycle) => cycle.programId === program.id && cycle.status !== 'draft' && cycle.status !== 'archived',
  )
  if (
    programCycles.length > 0
    && programCycles.every((cycle) => {
      const state = getApplicationState(cycle as AdmissionCycle, today)
      return state === 'closed' || state === 'previous-cycle'
    })
  ) {
    return 'cycle_closed'
  }
  return 'active'
}

/**
 * Selects up to `limit` (default 3) active alternatives for an archived program
 * using 4-tier priority:
 * 1. Same university + discipline + degreeLevel
 * 2. Same university + degreeLevel
 * 3. Same university
 * 4. Same discipline + degreeLevel across other universities
 * Preferring active over cycle_closed and fresh `verified` over `needsRefresh`.
 */
export function selectArchivedAlternatives(
  program: Pick<Program, 'id' | 'universityId' | 'discipline' | 'degreeLevel'>,
  catalogPrograms: ReadonlyArray<Program>,
  cycles: ReadonlyArray<LifecycleCycleInput>,
  today = getTodayDate(),
  limit = 3,
): Program[] {
  const cyclesByProgram = new Map<string, LifecycleCycleInput[]>()
  for (const cycle of cycles) {
    const existing = cyclesByProgram.get(cycle.programId)
    if (existing) existing.push(cycle)
    else cyclesByProgram.set(cycle.programId, [cycle])
  }

  const ranked: Array<{
    candidate: Program
    tier: number
    lifecycleRank: number
    freshRank: number
    label: string
  }> = []

  for (const candidate of catalogPrograms) {
    if (candidate.id === program.id || candidate.status === 'draft' || candidate.status === 'archived') continue
    const lifecycle = resolveProgramLifecycle(candidate, cyclesByProgram.get(candidate.id) ?? [], today)
    if (lifecycle === 'archived' || lifecycle === 'withdrawn') continue

    const sameSchool = candidate.universityId === program.universityId
    const sameDiscipline = candidate.discipline === program.discipline
    const sameDegree = candidate.degreeLevel === program.degreeLevel

    let tier: number | null = null
    if (sameSchool && sameDiscipline && sameDegree) tier = 0
    else if (sameSchool && sameDegree) tier = 1
    else if (sameSchool) tier = 2
    else if (sameDiscipline && sameDegree) tier = 3
    if (tier === null) continue

    const isFresh = isCurrentVerifiedRecord(candidate, today) && !candidate.needsRefresh
    ranked.push({
      candidate,
      tier,
      lifecycleRank: lifecycle === 'active' ? 0 : 1,
      freshRank: isFresh ? 0 : 1,
      label: candidate.name.en || candidate.name.zh || candidate.slug,
    })
  }

  ranked.sort((left, right) => (
    left.tier - right.tier
    || left.lifecycleRank - right.lifecycleRank
    || left.freshRank - right.freshRank
    || left.label.localeCompare(right.label, 'en')
    || left.candidate.id.localeCompare(right.candidate.id)
  ))

  return ranked.slice(0, Math.max(0, limit)).map((entry) => entry.candidate)
}

function isOfficialNonDraftRecord(
  record: AuditMeta,
  officialSourceIds: ReadonlySet<string>,
  today: string,
): boolean {
  return record.status !== 'draft'
    && record.status !== 'archived'
    && record.verifiedAt <= today
    && record.sourceIds.length > 0
    && record.sourceIds.every((id) => officialSourceIds.has(id))
}

function readNestedPath(source: unknown, path: string): { found: boolean; value: unknown } {
  let cursor = source
  for (const part of path.split('.')) {
    if (!cursor || typeof cursor !== 'object' || !Object.hasOwn(cursor, part)) {
      return { found: false, value: undefined }
    }
    cursor = (cursor as Record<string, unknown>)[part]
  }
  return { found: true, value: cursor }
}

function writeNestedPath(root: Record<string, unknown>, path: string, value: unknown): void {
  const parts = path.split('.')
  let target = root
  for (let i = 0; i < parts.length - 1; i++) {
    const part = parts[i]!
    const existing = target[part]
    const next = existing && typeof existing === 'object' && !Array.isArray(existing)
      ? { ...(existing as Record<string, unknown>) }
      : {}
    target[part] = next
    target = next
  }
  target[parts.at(-1)!] = value
}

function applyVerifiedFieldValues<T extends Record<string, unknown>>(
  base: T,
  discoveryRecord: T & { discovery?: DiscoveryMeta },
): T {
  const meta = discoveryRecord.discovery
  if (!meta) return base
  const paths = new Set<string>([
    ...meta.currentFieldPaths,
    ...Object.keys(meta.fieldStates ?? {}),
  ])
  if (paths.size === 0) return base

  let cloned: Record<string, unknown> | undefined
  const ensureClone = () => {
    cloned ??= { ...base }
    return cloned
  }

  for (const rawPath of paths) {
    const fallbackPath = rawPath.startsWith('details.')
      && !Object.hasOwn(discoveryRecord, 'details')
      && Object.hasOwn(discoveryRecord, 'supplementaryDetails')
      ? rawPath.replace(/^details\./u, 'supplementaryDetails.')
      : rawPath
    const lookup = readNestedPath(discoveryRecord, fallbackPath)
    if (!lookup.found) continue

    const root = ensureClone()
    writeNestedPath(root, fallbackPath, lookup.value)
    if (fallbackPath !== rawPath && Object.hasOwn(base, 'details')) {
      writeNestedPath(root, rawPath, lookup.value)
    }
  }

  return (cloned as T | undefined) ?? base
}

function indexDiscoveryMetadata<T extends { id: string }>(
  items: ReadonlyArray<T>,
): Map<string, DiscoveryMeta> {
  const result = new Map<string, DiscoveryMeta>()
  for (const item of items) {
    const meta = (item as T & { discovery?: DiscoveryMeta }).discovery
    if (meta) result.set(item.id, meta)
  }
  return result
}

function computeArchivedOfficialPrograms(data: DataBundle, today: string): Program[] {
  const officialSourceIds = new Set(data.sources.filter((source) => source.official).map((source) => source.id))
  return data.programs.flatMap((program) => {
    if (
      program.status === 'draft'
      || program.verifiedAt > today
      || program.sourceIds.length === 0
      || !program.sourceIds.every((id) => officialSourceIds.has(id))
    ) {
      return []
    }
    const lifecycleState = resolveProgramLifecycle(program, [], today)
    if (lifecycleState !== 'archived') return []
    return [{
      ...program,
      lifecycleState: 'archived' as const,
      needsRefresh: true,
    }]
  })
}

/**
 * Unified official catalog projection:
 * - Excludes `draft`, `archived`, and `withdrawn` programs from the public catalog list
 * - Revives all `verified` (including expired `reviewAfter < today`) and `stale`
 *   official non-archived programs with official fields intact, marking
 *   `needsRefresh: reviewAfter < today || status === 'stale'` and `lifecycleState`
 * - Overlays `discovery` metadata (`currentFieldPaths`, `fieldMeta`, etc.) from
 *   `selectDiscoveryData` without stripping official fields on `needsRefresh` records
 * - Exposes all non-draft/non-archived official universities (`verified` + `stale`)
 * - Exposes eligible non-draft/non-archived scholarships (`deadline === null || deadline >= today`)
 * - Caches per frozen `(rawBundle, today, identities, fieldEvidence)` across requests
 */
export function selectUnifiedOfficialBundle(
  data: DataBundle,
  today = getTodayDate(),
  identities: IdentityAcceptance[] = EMPTY_IDENTITIES,
  fieldEvidence: FieldVerification[] = EMPTY_FIELD_EVIDENCE,
): DataBundle {
  const cacheable = Object.isFrozen(data) && Object.isFrozen(identities) && Object.isFrozen(fieldEvidence)
  if (cacheable) {
    const cached = unifiedSnapshotCache.get(data)
    if (cached && cached.today === today && cached.identities === identities && cached.fieldEvidence === fieldEvidence) {
      return cached.bundle
    }
  }

  const officialSourceIds = new Set(data.sources.filter((source) => source.official).map((source) => source.id))
  const discoveryBundle = selectDiscoveryData(data, today, identities, fieldEvidence)
  const cityDiscovery = indexDiscoveryMetadata<DiscoveryRecord<City>>(discoveryBundle.cities)
  const universityDiscovery = indexDiscoveryMetadata<DiscoveryRecord<University>>(discoveryBundle.universities)
  const programDiscoveryRecords = new Map<string, DiscoveryRecord<Program>>()
  for (const item of discoveryBundle.programs as DiscoveryRecord<Program>[]) {
    programDiscoveryRecords.set(item.id, item)
  }
  const cycleDiscoveryRecords = new Map<string, AdmissionCycle & { discovery?: DiscoveryMeta }>()
  for (const cycle of discoveryBundle.admissionCycles) {
    cycleDiscoveryRecords.set(cycle.id, cycle as AdmissionCycle & { discovery?: DiscoveryMeta })
  }
  const scholarshipDiscoveryRecords = new Map<string, DiscoveryRecord<Scholarship>>()
  for (const item of discoveryBundle.scholarships as DiscoveryRecord<Scholarship>[]) {
    scholarshipDiscoveryRecords.set(item.id, item)
  }

  const cities = data.cities
    .filter((item) => isOfficialNonDraftRecord(item, officialSourceIds, today))
    .map((item) => {
      const discovery = cityDiscovery.get(item.id)
      return discovery ? { ...item, discovery } : item
    })
  const cityIds = new Set(cities.map((item) => item.id))

  const universities = data.universities
    .filter((item) => isOfficialNonDraftRecord(item, officialSourceIds, today) && cityIds.has(item.cityId))
    .map((item) => {
      const discovery = universityDiscovery.get(item.id)
      const enriched = enrichUniversityMetadata(item)
      return discovery ? { ...enriched, discovery } : enriched
    })
  const universityIds = new Set(universities.map((item) => item.id))
  const universitiesById = new Map(universities.map((item) => [item.id, item]))

  const cyclesByProgram = new Map<string, AdmissionCycle[]>()
  for (const cycle of data.admissionCycles) {
    if (!isOfficialNonDraftRecord(cycle, officialSourceIds, today)) continue
    const list = cyclesByProgram.get(cycle.programId)
    if (list) list.push(cycle)
    else cyclesByProgram.set(cycle.programId, [cycle])
  }

  const programs: Program[] = []
  for (const program of data.programs) {
    if (!isOfficialNonDraftRecord(program, officialSourceIds, today)) continue
    if (!universityIds.has(program.universityId)) continue
    const lifecycleState = resolveProgramLifecycle(program, cyclesByProgram.get(program.id) ?? [], today)
    if (lifecycleState === 'archived' || lifecycleState === 'withdrawn') continue
    const discoveryProgram = programDiscoveryRecords.get(program.id)
    const mergedProgram = discoveryProgram
      ? applyVerifiedFieldValues(
          {
            ...program,
            name: discoveryProgram.name,
            programUrl: discoveryProgram.programUrl,
            discovery: discoveryProgram.discovery,
          } as Program & { discovery?: DiscoveryMeta },
          discoveryProgram as Program & { discovery?: DiscoveryMeta },
        )
      : program
    programs.push(enrichProgramMetadata({
      ...currentProgramGuide(mergedProgram, data.sources, today),
      lifecycleState,
      needsRefresh: isNeedsRefreshRecord(program, today),
    }, universitiesById.get(program.universityId)))
  }

  const seenProgramIds = new Set(programs.map((item) => item.id))
  const seenProgramSlugs = new Set(programs.map((item) => item.slug))
  const attachedSupplementalProgramIds = new Set<string>()
  for (const supp of SUPPLEMENTAL_OFFICIAL_PROGRAMS) {
    if (
      !universityIds.has(supp.universityId)
      || seenProgramIds.has(supp.id)
      || seenProgramSlugs.has(supp.slug)
      || programs.some((existing) => existing.universityId === supp.universityId)
    ) {
      continue
    }
    const enriched = enrichProgramMetadata({
      ...supp,
      lifecycleState: 'active' as const,
      needsRefresh: isNeedsRefreshRecord(supp, today),
    }, universitiesById.get(supp.universityId))
    programs.push(enriched)
    seenProgramIds.add(enriched.id)
    seenProgramSlugs.add(enriched.slug)
    attachedSupplementalProgramIds.add(enriched.id)
  }

  const programIds = seenProgramIds
  const programsById = new Map(programs.map((item) => [item.id, item]))
  const admissionCycles = data.admissionCycles
    .filter((item) => isOfficialNonDraftRecord(item, officialSourceIds, today) && programIds.has(item.programId))
    .map((item) => {
      const discoveryCycle = cycleDiscoveryRecords.get(item.id)
      const mergedCycle = discoveryCycle
        ? applyVerifiedFieldValues(
            {
              ...item,
              ...(discoveryCycle.discovery ? { discovery: discoveryCycle.discovery } : {}),
            } as AdmissionCycle & { discovery?: DiscoveryMeta },
            discoveryCycle,
          )
        : item
      const parentProgram = programsById.get(mergedCycle.programId)
      return enrichAdmissionCycleMetadata(
        mergedCycle,
        parentProgram,
        parentProgram ? universitiesById.get(parentProgram.universityId) : undefined,
      )
    })

  const seenCycleIds = new Set(admissionCycles.map((item) => item.id))
  for (const suppCycle of SUPPLEMENTAL_OFFICIAL_CYCLES) {
    if (!attachedSupplementalProgramIds.has(suppCycle.programId) || seenCycleIds.has(suppCycle.id)) continue
    const parentProgram = programsById.get(suppCycle.programId)
    admissionCycles.push(enrichAdmissionCycleMetadata(
      suppCycle,
      parentProgram,
      parentProgram ? universitiesById.get(parentProgram.universityId) : undefined,
    ))
    seenCycleIds.add(suppCycle.id)
  }

  const liveCsc = buildLive2027CscSupplementalCycles(programs, universities, admissionCycles, today)
  for (const liveCycle of liveCsc.cycles) {
    if (!programIds.has(liveCycle.programId) || seenCycleIds.has(liveCycle.id)) continue
    const parentProgram = programsById.get(liveCycle.programId)
    admissionCycles.push(enrichAdmissionCycleMetadata(
      liveCycle,
      parentProgram,
      parentProgram ? universitiesById.get(parentProgram.universityId) : undefined,
    ))
    seenCycleIds.add(liveCycle.id)
  }

  const scholarships = data.scholarships.flatMap((item) => {
    if (
      !isEligibleScholarship(item, today)
      || item.verifiedAt > today
      || item.sourceIds.length === 0
      || !item.sourceIds.every((id) => officialSourceIds.has(id))
    ) {
      return []
    }
    const filteredUniversityIds = item.universityIds.filter((id) => universityIds.has(id))
    const filteredProgramIds = item.programIds.filter((id) => programIds.has(id))
    if (item.programIds.length > 0 && filteredProgramIds.length === 0) return []
    if (item.universityIds.length > 0 && filteredUniversityIds.length === 0) return []
    const discoveryScholarship = scholarshipDiscoveryRecords.get(item.id)
    const baseScholarship = {
      ...item,
      universityIds: filteredUniversityIds,
      programIds: filteredProgramIds,
      ...(discoveryScholarship ? { discovery: discoveryScholarship.discovery } : {}),
    } as Scholarship & { discovery?: DiscoveryMeta }
    return [
      discoveryScholarship
        ? applyVerifiedFieldValues(baseScholarship, discoveryScholarship)
        : baseScholarship,
    ]
  })

  const sourceIds = new Set([
    ...cities.flatMap((item) => item.sourceIds),
    ...universities.flatMap((item) => item.sourceIds),
    ...programs.flatMap((item) => item.sourceIds),
    ...admissionCycles.flatMap((item) => item.sourceIds),
    ...scholarships.flatMap((item) => item.sourceIds),
  ])

  const sourceMap = new Map<string, DataBundle['sources'][number]>()
  for (const source of data.sources) {
    if (sourceIds.has(source.id)) sourceMap.set(source.id, source)
  }
  for (const suppSource of SUPPLEMENTAL_OFFICIAL_SOURCES) {
    if (sourceIds.has(suppSource.id) && !sourceMap.has(suppSource.id)) {
      sourceMap.set(suppSource.id, suppSource)
    }
  }
  for (const liveSource of liveCsc.sources) {
    if (sourceIds.has(liveSource.id) && !sourceMap.has(liveSource.id)) {
      sourceMap.set(liveSource.id, liveSource)
    }
  }

  const bundle: DataBundle = {
    sources: [...sourceMap.values()],
    cities,
    universities,
    programs,
    admissionCycles,
    scholarships,
  }

  if (cacheable) {
    deepFreezeSnapshot(bundle)
    const activeBySlug = new Map<string, Program>()
    for (const program of bundle.programs) {
      if (!activeBySlug.has(program.slug)) activeBySlug.set(program.slug, program)
      if (!activeBySlug.has(program.id)) activeBySlug.set(program.id, program)
    }
    const cachedUniversitiesById = new Map(bundle.universities.map((item) => [item.id, item]))
    const citiesById = new Map(bundle.cities.map((item) => [item.id, item]))
    const archivedPrograms = deepFreezeSnapshot(computeArchivedOfficialPrograms(data, today))
    const archivedBySlug = new Map<string, Program>()
    for (const program of archivedPrograms) {
      if (!archivedBySlug.has(program.slug)) archivedBySlug.set(program.slug, program)
      if (!archivedBySlug.has(program.id)) archivedBySlug.set(program.id, program)
    }
    unifiedSnapshotCache.set(data, {
      today,
      identities,
      fieldEvidence,
      bundle,
      activeBySlug,
      universitiesById: cachedUniversitiesById,
      citiesById,
      archivedPrograms,
      archivedBySlug,
    })
  }

  return bundle
}

/**
 * Returns official `archived` programs separately for detail route resolution
 * without leaking them into catalog search, filters, AI match, or sitemap.
 */
export function selectArchivedOfficialPrograms(data: DataBundle, today = getTodayDate()): Program[] {
  const cacheable = Object.isFrozen(data)
  if (cacheable) {
    const cachedUnified = unifiedSnapshotCache.get(data)
    if (cachedUnified && cachedUnified.today === today) return cachedUnified.archivedPrograms
    const cachedArchived = archivedProgramsCache.get(data)
    if (cachedArchived && cachedArchived.today === today) return cachedArchived.programs
  }
  const programs = computeArchivedOfficialPrograms(data, today)
  if (cacheable) {
    deepFreezeSnapshot(programs)
    archivedProgramsCache.set(data, { today, programs })
  }
  return programs
}

export type UnifiedProgramDetailResult = {
  program: Program
  university: University
  city: City | undefined
  lifecycle: ProgramLifecycleState
  needsRefresh: boolean
  alternatives: Array<{
    program: Program
    university: University
    cycle: AdmissionCycle | undefined
  }>
  bundle: DataBundle
}

export function selectUnifiedProgramForDetail(
  rawBundle: DataBundle,
  slug: string,
  today = getTodayDate(),
  unifiedBundle?: DataBundle,
  identities: IdentityAcceptance[] = EMPTY_IDENTITIES,
  fieldEvidence: FieldVerification[] = EMPTY_FIELD_EVIDENCE,
): UnifiedProgramDetailResult | undefined {
  const resolvedUnified = unifiedBundle ?? selectUnifiedOfficialBundle(rawBundle, today, identities, fieldEvidence)
  const cached = Object.isFrozen(rawBundle) ? unifiedSnapshotCache.get(rawBundle) : undefined

  if (cached && cached.today === today && cached.bundle === resolvedUnified) {
    const activeProgram = cached.activeBySlug.get(slug)
    if (activeProgram) {
      const university = cached.universitiesById.get(activeProgram.universityId)
      if (!university) return undefined
      const city = cached.citiesById.get(university.cityId)
      const lifecycle = activeProgram.lifecycleState ?? resolveProgramLifecycle(activeProgram, resolvedUnified.admissionCycles, today)
      return {
        program: activeProgram,
        university,
        city,
        lifecycle,
        needsRefresh: activeProgram.needsRefresh ?? isNeedsRefreshRecord(activeProgram, today),
        alternatives: [],
        bundle: resolvedUnified,
      }
    }

    const archivedProgram = cached.archivedBySlug.get(slug)
    if (!archivedProgram) return undefined
    const university = cached.universitiesById.get(archivedProgram.universityId)
      ?? rawBundle.universities.find(
        (item) => item.id === archivedProgram.universityId && item.status !== 'draft',
      )
    if (!university) return undefined
    const city = cached.citiesById.get(university.cityId)
      ?? rawBundle.cities.find((item) => item.id === university.cityId && item.status !== 'draft')
    const alternativePrograms = selectArchivedAlternatives(
      archivedProgram,
      resolvedUnified.programs,
      resolvedUnified.admissionCycles,
      today,
      3,
    )
    const alternatives = alternativePrograms.flatMap((candidate) => {
      const candidateUniversity = cached.universitiesById.get(candidate.universityId)
      if (!candidateUniversity) return []
      return [{
        program: candidate,
        university: candidateUniversity,
        cycle: selectAdmissionCycle(resolvedUnified.admissionCycles, candidate.id, today),
      }]
    })
    return {
      program: archivedProgram,
      university,
      city,
      lifecycle: 'archived',
      needsRefresh: true,
      alternatives,
      bundle: resolvedUnified,
    }
  }

  const activeProgram = resolvedUnified.programs.find((item) => item.slug === slug || item.id === slug)
  if (activeProgram) {
    const university = resolvedUnified.universities.find((item) => item.id === activeProgram.universityId)
    if (!university) return undefined
    const city = resolvedUnified.cities.find((item) => item.id === university.cityId)
    const lifecycle = activeProgram.lifecycleState ?? resolveProgramLifecycle(activeProgram, resolvedUnified.admissionCycles, today)
    return {
      program: activeProgram,
      university,
      city,
      lifecycle,
      needsRefresh: activeProgram.needsRefresh ?? isNeedsRefreshRecord(activeProgram, today),
      alternatives: [],
      bundle: resolvedUnified,
    }
  }

  const archivedProgram = selectArchivedOfficialPrograms(rawBundle, today).find(
    (item) => item.slug === slug || item.id === slug,
  )
  if (!archivedProgram) return undefined

  const university = resolvedUnified.universities.find((item) => item.id === archivedProgram.universityId)
    ?? rawBundle.universities.find(
      (item) => item.id === archivedProgram.universityId && item.status !== 'draft',
    )
  if (!university) return undefined

  const city = resolvedUnified.cities.find((item) => item.id === university.cityId)
    ?? rawBundle.cities.find((item) => item.id === university.cityId && item.status !== 'draft')
  const universityMap = new Map(resolvedUnified.universities.map((item) => [item.id, item]))
  const alternativePrograms = selectArchivedAlternatives(
    archivedProgram,
    resolvedUnified.programs,
    resolvedUnified.admissionCycles,
    today,
    3,
  )
  const alternatives = alternativePrograms.flatMap((candidate) => {
    const candidateUniversity = universityMap.get(candidate.universityId)
    if (!candidateUniversity) return []
    return [{
      program: candidate,
      university: candidateUniversity,
      cycle: selectAdmissionCycle(resolvedUnified.admissionCycles, candidate.id, today),
    }]
  })

  return {
    program: archivedProgram,
    university,
    city,
    lifecycle: 'archived',
    needsRefresh: true,
    alternatives,
    bundle: resolvedUnified,
  }
}
