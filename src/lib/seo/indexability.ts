import { selectAdmissionCycle } from '@/lib/data/admission'
import { annualCycleIdentityKey, isCurrentAdmissionYear } from '@/lib/data/cycle-scope'
import { applicationRoute } from '@/lib/data/decision-evidence'
import type { DirectoryFieldRecord } from '@/lib/data/discovery-state'
import { getProgramCycleDisplayDetails } from '@/lib/data/program-details'
import { hasDetailedPublicProgram } from '@/lib/data/public-program-quality'
import { hasConfirmedProgramDuration } from '@/lib/data/duration'
import { isNeedsRefreshRecord } from '@/lib/data/freshness'
import { isPublicStatus, isPublicVerifiedRecord, resolveProgramLifecycle } from '@/lib/data/publication'
import type {
  AdmissionCycle,
  City,
  LocalizedText,
  Program,
  Scholarship,
  University,
} from '@/lib/data/types'

// The unified catalogue already restricts records to official sources. For a
// supplementary page, require the degree and the cycle to share that evidence.
function currentEvidence(record: DirectoryFieldRecord, today: string) {
  const meta = record.discovery
  return record.status === 'verified' && record.verifiedAt <= today && record.reviewAfter >= today
    && record.sourceIds.length > 0 && record.sourceIds.every(id => id.trim())
    && (!meta || (meta.currentFacts
      && Object.values(meta.fieldStates ?? {}).every(state => state === 'known' || state === 'not_applicable')
      && Object.values(meta.fieldMeta ?? {}).every(field => field.status === 'known' || field.status === 'not_applicable')))
}

function hasText(value?: LocalizedText) {
  return Boolean(value?.en?.trim() || value?.zh?.trim())
}

function indexableAdmissions(program: Program, cycles: AdmissionCycle[], today: string) {
  const facts = program.supplementaryDetails
  if (!facts || !hasText(facts.faculty) || ![facts.qualification, facts.overview, facts.languagePolicy].some(hasText)
    || !currentEvidence(program, today) || !hasText(program.name)
    || !applicationRoute(program.programUrl) || !/^https:\/\/[\w.-]+\.edu\.cn\//i.test(program.programUrl)
    || !['facts', 'complete'].includes(program.verificationScope ?? '')) return false

  // Retired rounds cannot establish eligibility. Every remaining round must
  // stand alone, including language, application route and application costs.
  const current = cycles.filter(c => c.programId === program.id && c.status !== 'draft' && c.status !== 'archived'
    && isCurrentAdmissionYear(c.academicYear, today) && (!c.closesOn || c.closesOn >= today))
  const scopes = new Set<string>()
  return current.length > 0 && current.every(c => {
    const key = annualCycleIdentityKey(c.programId, c.academicYear, c.intake, c)
    if (scopes.has(key)) return false
    scopes.add(key)
    const scoped = Boolean(c.teachingLanguage || c.applicationRound)
    const details = getProgramCycleDisplayDetails(program, c, today)
    const portal = scoped ? c.applyUrl : program.applyUrl
    const language = scoped ? c.languageRequirements : program.languageRequirements
    return currentEvidence(c, today) && c.sourceIds.some(id => program.sourceIds.includes(id))
      && c.factScope === 'complete' && c.evidenceBasis === 'cycle-specific'
      && c.dateStatus === 'published' && Boolean(c.closesOn && (!c.opensOn || c.opensOn <= c.closesOn))
      && c.tuitionPeriod === 'academic-year' && (c.tuitionStatus === 'confirmed' || c.tuitionStatus === 'reference')
      && c.tuitionCny !== null && Number.isFinite(c.tuitionCny) && c.tuitionCny > 0
      && c.applicationFeeCny !== null && Number.isFinite(c.applicationFeeCny) && c.applicationFeeCny >= 0
      && Boolean(portal?.startsWith('https://')) && applicationRoute(portal) && portal !== program.programUrl
      && hasDetailedPublicProgram(program, [c], today)
      && Boolean(language?.length && language.every(rule => rule.minimum?.trim()))
      && Boolean(details && details.eligibility.length && details.eligibility.every(hasText)
        && details.applicationMaterials.length >= 2 && details.applicationMaterials.every(hasText))
  })
}

/**
 * Public access and search-engine indexing are separate decisions.
 * Identity-only program records stay reachable for official-source discovery,
 * but are indexed only after the page has enough verified decision context.
 */
export function isIndexableProgram(
  program: Program,
  admissionCycles: AdmissionCycle[],
  today: string,
): boolean {
  const lifecycle = resolveProgramLifecycle(program, admissionCycles, today)
  if (lifecycle === 'archived' || lifecycle === 'withdrawn') return false
  if (program.needsRefresh || isNeedsRefreshRecord(program, today)) return false

  if (program.status !== 'verified' || program.verificationScope === 'identity'
    || !hasConfirmedProgramDuration(program) || !program.teachingLanguages.length) return false
  if (!program.details) return lifecycle === 'active' && indexableAdmissions(program, admissionCycles, today)

  const cycle = selectAdmissionCycle(admissionCycles, program.id, today)
  return (Boolean(cycle) || lifecycle === 'cycle_closed') && Boolean(program.applyUrl)
}

export function isIndexableScholarship(scholarship: Scholarship, today?: string): boolean {
  if (today && !isPublicVerifiedRecord(scholarship, today)) return false
  const hasFundingFact = scholarship.coverage.tuition !== 'unknown'
    || scholarship.coverage.accommodation !== 'unknown'
    || scholarship.coverage.insurance !== 'unknown'
    || scholarship.coverage.stipendCnyPerMonth !== null

  return scholarship.status === 'verified'
    && Boolean(scholarship.summary)
    && Boolean(scholarship.applicationUrl)
    && (Boolean(scholarship.deadline) || hasFundingFact)
}

export function isIndexableCity(city: City, universities: University[]): boolean {
  return isPublicStatus(city.status)
    && Boolean(city.overview)
    && Boolean(city.coordinates)
    && universities.some((university) => university.cityId === city.id)
}
