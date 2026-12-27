import 'server-only'
import type { LaunchLocale } from '@/i18n/config'
import { getMessages } from '@/i18n/messages'
import { getApplicationState, isCurrentOfficialReferenceTuition, selectAdmissionCycle } from './data/admission'
import { officialReferenceTuitionCopy } from '@/i18n/tuition-reference'
import { admissionIntakeYear } from './data/cycle-scope'
import type { DiscoveryMeta } from './data/discovery'
import { formatProgramDuration } from './data/duration'
import { classifyProgramField } from './data/fields'
import { findReviewedProgramTranslation, formatCny, localize } from './data/format'
import { isCurrentVerifiedRecord, isNeedsRefreshRecord } from './data/freshness'
import { getUnifiedCatalogData } from './data/load'
import { resolveProgramLifecycle } from './data/publication'
import { hasDetailedPublicProgram } from './data/public-program-quality'
import { matchSourceUrl } from './data/ruc-global-bba'
import { currentUniversityRankings, effectiveUniversityRankings, latestUniversityRanking } from './data/rankings'
import type { AdmissionCycle, AuditMeta, DataBundle, Program, University, UniversityRanking } from './data/types'
import { languageConditionText } from './match-requirements'
import { getProgramFeedIndex } from './program-feed'
import { programWithdrawalReason } from './program-publication-policy.mjs'
import { parseEducationPrerequisite, type MatchOpportunity, type MatchSignal } from './student-matching'
import type { ThirdPartyProgram } from './third-party-programs'
import {
  combineProgramRecords,
  loadExcludedCollectedIds,
  parseAnnualTuitionCny,
  parseCollectedApplicationState,
  parseCollectedDeadline,
  parseCollectedIntake,
  recoverCollectedDegree,
} from './unified-programs'

const publicProjections = new WeakMap<DataBundle, Map<string, MatchOpportunity[]>>()
const expandedProjections = new WeakMap<DataBundle, Map<string, MatchOpportunity[]>>()

function isExcludedOfficialProgram(program: Program): boolean {
  return program.status === 'draft'
    || program.status === 'archived'
    || program.lifecycleState === 'archived'
    || program.lifecycleState === 'withdrawn'
    || Boolean(programWithdrawalReason({
      id: program.id,
      name: program.name.en || program.name.zh || '',
      schoolId: program.universityId,
      provider: 'official',
    }))
}

function extractUniversityMatchRankings(university: University, today: string) {
  const qsCurrent = latestUniversityRanking(university, 'qs', today)
  const currentBest = currentUniversityRankings(university, today).sort((a, b) => a.rankMin - b.rankMin)[0]
  if (qsCurrent && currentBest) {
    return { qsRank: qsCurrent.rankMin, bestRank: currentBest.rankMin, bestRankSystem: currentBest.system }
  }
  const allRankings = [...effectiveUniversityRankings(university)].sort((a, b) => b.year - a.year)
  const qsFallback = qsCurrent ?? allRankings.find(r => r.system === 'qs')
  const newestBySystem = new Map<UniversityRanking['system'], UniversityRanking>()
  for (const r of allRankings) {
    if (!newestBySystem.has(r.system)) newestBySystem.set(r.system, r)
  }
  const allBest = [...newestBySystem.values()].sort((a, b) => a.rankMin - b.rankMin)[0]
  const bestFallback = currentBest && allBest
    ? (allBest.rankMin < currentBest.rankMin ? allBest : currentBest)
    : (currentBest ?? allBest)
  return {
    qsRank: qsFallback?.rankMin,
    bestRank: bestFallback?.rankMin,
    bestRankSystem: bestFallback?.system,
  }
}

export function studentMatchCatalog(data: DataBundle, locale: LaunchLocale, today: string): MatchOpportunity[] {
  if (!Object.isFrozen(data)) return projectMatchCatalog(data, locale, today)
  let projections = publicProjections.get(data)
  if (!projections) {
    projections = new Map()
    publicProjections.set(data, projections)
  }
  const key = `${today}:${locale}`
  const existing = projections.get(key)
  if (existing) return existing
  const rows = projectMatchCatalog(data, locale, today)
  if (projections.size >= 6) projections.clear()
  projections.set(key, rows)
  return rows
}

export function expandedStudentMatchCatalog(
  data: DataBundle,
  feedPrograms: ThirdPartyProgram[],
  locale: LaunchLocale,
  today: string,
  feedRevision = 'default',
): MatchOpportunity[] {
  const cacheable = Object.isFrozen(data) && Array.isArray(feedPrograms)
  if (!cacheable) {
    return buildExpandedMatchCatalog(data, feedPrograms, locale, today)
  }
  let projections = expandedProjections.get(data)
  if (!projections) {
    projections = new Map()
    expandedProjections.set(data, projections)
  }
  const key = `${feedRevision}:${today}:${locale}`
  const existing = projections.get(key)
  if (existing) return existing
  const rows = buildExpandedMatchCatalog(data, feedPrograms, locale, today)
  if (projections.size >= 6) projections.clear()
  projections.set(key, rows)
  return rows
}

export async function getUnifiedStudentMatchCatalog(
  locale: LaunchLocale,
  today: string,
): Promise<MatchOpportunity[]> {
  const [data, feed] = await Promise.all([
    getUnifiedCatalogData(today),
    getProgramFeedIndex().catch(() => ({ programs: [] as ThirdPartyProgram[], revision: 'fallback' })),
  ])
  return expandedStudentMatchCatalog(data, feed.programs, locale, today, feed.revision)
}

function collectedMatchIntake(startDate?: string): { intake: string | null; year: string } {
  const season = parseCollectedIntake(startDate)
  const yearMatch = startDate?.match(/\b(20\d{2})\b/)
  const year = yearMatch?.[1] ?? ''
  if ((season === 'spring' || season === 'autumn') && year) {
    return { intake: `${year}-${season}`, year }
  }
  return { intake: null, year }
}

function buildExpandedMatchCatalog(
  data: DataBundle,
  feedPrograms: ThirdPartyProgram[],
  locale: LaunchLocale,
  today: string,
): MatchOpportunity[] {
  const months = getMessages(locale).common.months
  const verifiedRows: MatchOpportunity[] = studentMatchCatalog(data, locale, today).map(row => ({
    ...row,
    verificationTier: row.needsRefresh ? ('partial_official' as const) : (row.verificationTier ?? ('verified' as const)),
  }))
  const verifiedIds = new Set(verifiedRows.map(row => row.id))
  const combined = combineProgramRecords(data, feedPrograms, today)

  const cyclesByProgram = new Map<string, AdmissionCycle[]>()
  for (const cycle of data.admissionCycles) {
    if (cycle.status === 'draft' || cycle.status === 'archived') continue
    const list = cyclesByProgram.get(cycle.programId)
    if (list) list.push(cycle)
    else cyclesByProgram.set(cycle.programId, [cycle])
  }

  const partialOfficialRows: MatchOpportunity[] = []
  const collectedRows: MatchOpportunity[] = []
  const excludedCollectedIds = loadExcludedCollectedIds()

  for (const item of combined.items) {
    if (!('collected' in item)) {
      const p = item.program
      if (verifiedIds.has(p.id) || isExcludedOfficialProgram(p)) continue
      const programCycles = cyclesByProgram.get(p.id) ?? []
      const lifecycle = p.lifecycleState ?? resolveProgramLifecycle(p, programCycles, today)
      if (lifecycle !== 'active') continue

      const needsRefresh = Boolean(p.needsRefresh || isNeedsRefreshRecord(p, today))
      if (!needsRefresh) continue

      const validHttpsUrl = /^https:\/\//.test(p.programUrl)
      const cycle = item.cycle ?? selectAdmissionCycle(programCycles, p.id, today)
      const { qsRank, bestRank, bestRankSystem } = extractUniversityMatchRankings(item.university, today)
      const year = cycle ? admissionIntakeYear(cycle.academicYear, cycle.intake) : ''
      const appState = cycle ? getApplicationState(cycle, today) : 'not-announced'
      const durationText = (p.durationMonths || p.durationText) ? formatProgramDuration(p, locale, months) : ''

      partialOfficialRows.push({
        id: p.id,
        slug: p.slug,
        cycleId: cycle?.id ?? `official:${p.id}`,
        name: localize(p.name, locale),
        subjectName: p.name.en || p.name.zh,
        university: localize(item.university.name, locale),
        universitySlug: item.university.slug,
        ...(qsRank ? { qsRank } : {}),
        ...(bestRank ? { bestRank, ...(bestRankSystem ? { bestRankSystem } : {}) } : {}),
        year: cycle?.academicYear ?? '',
        track: cycle?.teachingLanguage ?? '',
        round: cycle?.applicationRound ?? '',
        officialUrl: p.programUrl,
        ...(cycle?.closesOn && validHttpsUrl ? { deadline: { value: cycle.closesOn, url: p.programUrl } } : {}),
        ...(durationText && validHttpsUrl ? { duration: { value: durationText, url: p.programUrl } } : {}),
        degree: validHttpsUrl ? { value: p.degreeLevel, url: p.programUrl } : null,
        language: p.teachingLanguages.length && validHttpsUrl ? { value: p.teachingLanguages, url: p.programUrl } : null,
        field: validHttpsUrl ? { value: classifyProgramField(p), url: p.programUrl } : null,
        budget: cycle && cycle.tuitionStatus === 'confirmed' && cycle.tuitionPeriod === 'academic-year' && cycle.tuitionCny !== null && validHttpsUrl
          ? { value: cycle.tuitionCny, url: p.programUrl }
          : null,
        education: null,
        intake: cycle && ['spring', 'autumn'].includes(cycle.intake) && year && validHttpsUrl
          ? { value: `${year}-${cycle.intake}`, url: p.programUrl }
          : null,
        languageConditions: null,
        applicationState: appState,
        verificationTier: 'partial_official',
        needsRefresh: true,
        verifiedAt: p.verifiedAt,
        sourceUrl: p.programUrl,
      })
      continue
    }

    const record = item.collected
    if (
      record.status !== 'extracted'
      || programWithdrawalReason(record)
      || excludedCollectedIds.has(record.id)
      || verifiedIds.has(record.id)
    ) {
      continue
    }
    const validHttpsUrl = /^https:\/\//.test(record.sourceUrl)
    const sourceUrl = record.sourceUrl
    const localizedName = findReviewedProgramTranslation(record.name, locale) || record.name
    const universityName = item.university ? localize(item.university.name, locale) : record.schoolName
    const { qsRank, bestRank, bestRankSystem } = item.university
      ? extractUniversityMatchRankings(item.university, today)
      : { qsRank: undefined, bestRank: undefined, bestRankSystem: undefined }
    const annualTuition = parseAnnualTuitionCny(record.fields.tuition)
    const degree = item.degree ?? recoverCollectedDegree(record)
    const fieldKey = classifyProgramField({
      name: { en: record.name },
      degreeLevel: degree || 'other',
      discipline: 'other',
    })
    const { intake, year } = collectedMatchIntake(record.fields.startDate)
    const parsedDeadline = parseCollectedDeadline(record.fields.deadline)
    const applicationState = parseCollectedApplicationState(record.fields.deadline, today)

    collectedRows.push({
      id: record.id,
      slug: record.id,
      cycleId: `collected:${record.id}`,
      name: localizedName,
      subjectName: record.name,
      university: universityName,
      universitySlug: item.university?.slug,
      ...(qsRank ? { qsRank } : {}),
      ...(bestRank ? { bestRank, ...(bestRankSystem ? { bestRankSystem } : {}) } : {}),
      year,
      track: item.languages.length === 1 ? item.languages[0]! : '',
      round: '',
      degree: degree && validHttpsUrl ? { value: degree, url: sourceUrl } : null,
      language: item.languages.length && validHttpsUrl ? { value: item.languages, url: sourceUrl } : null,
      field: validHttpsUrl ? { value: fieldKey, url: sourceUrl } : null,
      budget: annualTuition !== null && validHttpsUrl ? { value: annualTuition, url: sourceUrl } : null,
      education: null,
      intake: intake && validHttpsUrl ? { value: intake, url: sourceUrl } : null,
      languageConditions: null,
      applicationState,
      verificationTier: 'collected_third_party',
      evidenceLabel: record.provider,
      sourceUrl,
      ...(parsedDeadline && validHttpsUrl ? { deadline: { value: parsedDeadline, url: sourceUrl } } : {}),
      ...(record.fields.duration && validHttpsUrl ? { duration: { value: record.fields.duration, url: sourceUrl } } : {}),
    })
  }

  return [...verifiedRows, ...partialOfficialRows, ...collectedRows]
}

function projectMatchCatalog(data: DataBundle, locale: LaunchLocale, today: string): MatchOpportunity[] {
  const months = getMessages(locale).common.months
  const schools = new Map(data.universities.map(s => [s.id, s])), programs = new Map(data.programs.map(p => [p.id, p]))
  const sources = new Map(data.sources.filter(s => s.official && /^https:\/\//.test(s.url)).map(s => [s.id, s.url]))
  const evidence = <T>(record: AuditMeta & { discovery?: DiscoveryMeta }, field: string, value: T | null): MatchSignal<T> => {
    const meta = record.discovery, state = meta?.fieldStates?.[field]
    if (value == null || (state && state !== 'known') || (meta?.fieldMeta?.[field] && meta.fieldMeta[field].status !== 'known')) return null
    if (!(meta?.currentFacts ?? (isCurrentVerifiedRecord(record, today) && record.verifiedAt <= today)) && !meta?.currentFieldPaths.includes(field)) return null
    const url = meta?.fieldMeta?.[field]?.officialUrl || matchSourceUrl(record, field, sources)
    return url && /^https:\/\//.test(url) ? { value, url } : null
  }
  return data.admissionCycles.flatMap(cycle => {
    if (cycle.status === 'draft' || cycle.status === 'archived') return []
    const p = programs.get(cycle.programId), school = p && schools.get(p.universityId)
    if (!p || !school || isExcludedOfficialProgram(p) || p.lifecycleState === 'cycle_closed' || p.lifecycleState === 'paused'
      || !p.sourceIds.length || !cycle.sourceIds.length || [...p.sourceIds, ...cycle.sourceIds].some(id => !sources.has(id))
      || !hasDetailedPublicProgram(p, [cycle], today)) return []
    const needsRefresh = Boolean(p.needsRefresh || isNeedsRefreshRecord(p, today))
    const scoped = !!(cycle.applicationRound || cycle.teachingLanguage || p.teachingLanguages.length > 1 || cycle.eligibility || cycle.languageRequirements)
    const eligibility = cycle.eligibility || (!scoped && (p.details?.eligibility || p.supplementaryDetails?.eligibility)) || []
    const clauses = eligibility.map(t => localize(t, locale))
    const education = clauses.length ? cycle.eligibility ? evidence(cycle, 'eligibility', clauses)
      : evidence(p, p.details?.eligibility ? 'details.eligibility' : 'supplementaryDetails.eligibility', clauses) : null
    const materials = (cycle.applicationMaterials || (!scoped && (p.details?.applicationMaterials || p.supplementaryDetails?.applicationMaterials)) || []).map(t => localize(t, locale))
    const languageConditions = (cycle.languageRequirements || (!scoped && p.languageRequirements) || [])
      .map(r => languageConditionText(r.test, r.minimum)).filter(Boolean)
    const year = admissionIntakeYear(cycle.academicYear, cycle.intake)
    const state = getApplicationState(cycle, today)
    const durationField = p.durationText ? 'durationText' : 'durationMonths'
    const facultyName = p.details?.faculty ?? p.supplementaryDetails?.faculty
    const faculty = facultyName && evidence(p, p.details?.faculty ? 'details.faculty' : 'supplementaryDetails.faculty', localize(facultyName, locale))?.value
    const annual = evidence(cycle, 'tuitionPeriod', cycle.tuitionPeriod)?.value === 'academic-year'
    const feeStatus = evidence(cycle, 'tuitionStatus', cycle.tuitionStatus)?.value
    const reference = feeStatus === 'reference' && isCurrentOfficialReferenceTuition(cycle, today)
    const schedule = cycle.tuitionSchedule && evidence(cycle, 'tuitionSchedule', localize(cycle.tuitionSchedule, locale))
    const referenceRate = reference && annual && !cycle.tuitionSchedule && evidence(cycle, 'tuitionCny', cycle.tuitionCny)
    const tuitionNote = !needsRefresh && schedule && (feeStatus === 'confirmed' || reference)
      ? { ...schedule, value: reference ? officialReferenceTuitionCopy(locale).label + ' · ' + schedule.value : schedule.value }
      : !needsRefresh && referenceRate
        ? { url: referenceRate.url, value: officialReferenceTuitionCopy(locale).label + ' · ' + formatCny(referenceRate.value, locale, '') + ' / ' + getMessages(locale).programs.tuitionAcademicYear }
        : null
    const { qsRank, bestRank, bestRankSystem } = extractUniversityMatchRankings(school, today)
    return [{ id: p.id, slug: p.slug, cycleId: cycle.id, name: localize(p.name, locale), university: localize(school.name, locale),
      universitySlug: school.slug,
      subjectName: p.name.en || p.name.zh,
      ...(p.degreeLevel === 'doctorate' && faculty ? { faculty } : {}),
      ...(tuitionNote ? { tuitionNote } : {}),
      ...(qsRank ? { qsRank } : {}),
      ...(bestRank ? { bestRank, ...(bestRankSystem ? { bestRankSystem } : {}) } : {}),
      year: cycle.academicYear, track: cycle.teachingLanguage || '', round: cycle.applicationRound || '',
      officialUrl: cycle.sourceIds.map(id => sources.get(id)).find(Boolean),
      applicationUrl: state === 'open' || state === 'rolling'
        ? (evidence(cycle, 'applyUrl', cycle.applyUrl ?? null)
          ?? (!scoped ? evidence(p, 'applyUrl', p.applyUrl) : null))?.value : undefined,
      deadline: evidence(cycle, 'closesOn', cycle.closesOn) ?? undefined,
      duration: evidence(p, durationField, formatProgramDuration(p, locale, months)) ?? undefined,
      degree: p.programUrl ? { value: p.degreeLevel, url: p.programUrl } : null,
      field: p.programUrl ? { value: classifyProgramField(p), url: p.programUrl } : null,
      applicationState: state,
      ...(needsRefresh ? { verificationTier: 'partial_official' as const, needsRefresh: true } : { verificationTier: 'verified' as const }),
      languageConditions: languageConditions.length ? evidence(cycle.languageRequirements ? cycle : p, 'languageRequirements', languageConditions) : null,
      education,
      ...(education ? { educationRule: parseEducationPrerequisite(eligibility.map(t => t.en || t.zh || '')) } : {}),
      language: cycle.teachingLanguage ? evidence(cycle, 'teachingLanguage', [cycle.teachingLanguage]) : evidence(p, 'teachingLanguages', p.teachingLanguages),
      budget: !cycle.tuitionSchedule && annual && feeStatus === 'confirmed' ? evidence(cycle, 'tuitionCny', cycle.tuitionCny) : null,
      tuitionPeriod: cycle.tuitionPeriod ?? undefined,
      applicationFee: evidence(cycle, 'applicationFeeCny', cycle.applicationFeeCny) ?? undefined,
      materials: materials.length ? (cycle.applicationMaterials ? evidence(cycle, 'applicationMaterials', materials)
        : evidence(p, p.details?.applicationMaterials ? 'details.applicationMaterials' : 'supplementaryDetails.applicationMaterials', materials)) ?? undefined : undefined,
      verifiedAt: cycle.verifiedAt,
      intake: year && evidence(cycle, 'academicYear', cycle.academicYear) && ['spring', 'autumn'].includes(cycle.intake)
        ? evidence(cycle, 'intake', year + '-' + cycle.intake) : null }]
  })
}
