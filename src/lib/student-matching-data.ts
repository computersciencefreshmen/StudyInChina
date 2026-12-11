import 'server-only'
import type { LaunchLocale } from '@/i18n/config'
import { getMessages } from '@/i18n/messages'
import { findReviewedProgramTranslation, localize } from './data/format'
import { hasDetailedPublicProgram } from './data/public-program-quality'
import { admissionIntakeYear } from './data/cycle-scope'
import { classifyProgramField } from './data/fields'
import { formatProgramDuration } from './data/duration'
import { getApplicationState } from './data/admission'
import { currentUniversityRankings, latestUniversityRanking } from './data/rankings'
import type { AuditMeta, DataBundle } from './data/types'
import type { DiscoveryMeta } from './data/discovery'
import { isCurrentVerifiedRecord } from './data/freshness'
import type { MatchOpportunity, MatchSignal } from './student-matching'
import { languageConditionText } from './match-requirements'
import { programWithdrawalReason } from './program-publication-policy.mjs'
import type { ThirdPartyProgram } from './third-party-programs'
import { combineProgramRecords, parseAnnualTuitionCny } from './unified-programs'

const publicProjections = new WeakMap<DataBundle, Map<string, MatchOpportunity[]>>()
const expandedProjections = new WeakMap<DataBundle, Map<string, MatchOpportunity[]>>()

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

function buildExpandedMatchCatalog(
  data: DataBundle,
  feedPrograms: ThirdPartyProgram[],
  locale: LaunchLocale,
  today: string,
): MatchOpportunity[] {
  const verifiedRows: MatchOpportunity[] = studentMatchCatalog(data, locale, today).map(row => ({
    ...row,
    verificationTier: 'verified' as const,
  }))
  const verifiedIds = new Set(verifiedRows.map(row => row.id))
  const combined = combineProgramRecords(data, feedPrograms, today)
  const collectedRows: MatchOpportunity[] = []

  for (const item of combined.items) {
    if (!('collected' in item)) continue
    const record = item.collected
    if (record.status !== 'extracted' || programWithdrawalReason(record) || verifiedIds.has(record.id)) {
      continue
    }
    const validHttpsUrl = /^https:\/\//.test(record.sourceUrl)
    const sourceUrl = record.sourceUrl
    const localizedName = findReviewedProgramTranslation(record.name, locale) || record.name
    const universityName = item.university ? localize(item.university.name, locale) : record.schoolName
    const qsRank = item.university ? latestUniversityRanking(item.university, 'qs', today)?.rankMin : undefined
    const bestRankEntry = item.university
      ? currentUniversityRankings(item.university, today).sort((a, b) => a.rankMin - b.rankMin)[0]
      : undefined
    const bestRank = bestRankEntry?.rankMin
    const bestRankSystem = bestRankEntry?.system
    const annualTuition = parseAnnualTuitionCny(record.fields.tuition)
    const fieldKey = classifyProgramField({
      name: { en: record.name },
      degreeLevel: item.degree || 'other',
      discipline: 'other',
    })

    collectedRows.push({
      id: record.id,
      slug: record.id,
      cycleId: `collected:${record.id}`,
      name: localizedName,
      university: universityName,
      ...(qsRank ? { qsRank } : {}),
      ...(bestRank ? { bestRank, ...(bestRankSystem ? { bestRankSystem } : {}) } : {}),
      year: '',
      track: item.languages.length === 1 ? item.languages[0]! : '',
      round: '',
      degree: item.degree && validHttpsUrl ? { value: item.degree, url: sourceUrl } : null,
      language: item.languages.length && validHttpsUrl ? { value: item.languages, url: sourceUrl } : null,
      field: validHttpsUrl ? { value: fieldKey, url: sourceUrl } : null,
      budget: annualTuition !== null && validHttpsUrl ? { value: annualTuition, url: sourceUrl } : null,
      education: null,
      intake: null,
      languageConditions: null,
      applicationState: 'not-announced',
      verificationTier: 'collected_third_party',
      evidenceLabel: record.provider,
      sourceUrl,
      ...(record.fields.duration && validHttpsUrl ? { duration: { value: record.fields.duration, url: sourceUrl } } : {}),
    })
  }

  return [...verifiedRows, ...collectedRows]
}

function projectMatchCatalog(data: DataBundle, locale: LaunchLocale, today: string): MatchOpportunity[] {
  const months = getMessages(locale).common.months
  const schools = new Map(data.universities.map(s => [s.id, s])), programs = new Map(data.programs.map(p => [p.id, p]))
  const sources = new Map(data.sources.filter(s => s.official && /^https:\/\//.test(s.url)).map(s => [s.id, s.url]))
  const evidence = <T>(record: AuditMeta & { discovery?: DiscoveryMeta }, field: string, value: T | null): MatchSignal<T> => {
    const meta = record.discovery, state = meta?.fieldStates?.[field]
    if (value == null || (state && state !== 'known') || (meta?.fieldMeta?.[field] && meta.fieldMeta[field].status !== 'known')) return null
    if (!(meta?.currentFacts ?? (isCurrentVerifiedRecord(record, today) && record.verifiedAt <= today)) && !meta?.currentFieldPaths.includes(field)) return null
    const url = meta?.fieldMeta?.[field]?.officialUrl || record.sourceIds.map(id => sources.get(id)).find(Boolean)
    return url && /^https:\/\//.test(url) ? { value, url } : null
  }
  return data.admissionCycles.flatMap(cycle => {
    const p = programs.get(cycle.programId), school = p && schools.get(p.universityId)
    if (!p || !school || !p.sourceIds.length || !cycle.sourceIds.length || [...p.sourceIds, ...cycle.sourceIds].some(id => !sources.has(id))
      || !hasDetailedPublicProgram(p, [cycle], today)) return []
    const scoped = !!(cycle.applicationRound || cycle.teachingLanguage || p.teachingLanguages.length > 1 || cycle.eligibility || cycle.languageRequirements)
    const clauses = (cycle.eligibility || (!scoped && (p.details?.eligibility || p.supplementaryDetails?.eligibility)) || []).map(t => localize(t, locale))
    const materials = (cycle.applicationMaterials || (!scoped && (p.details?.applicationMaterials || p.supplementaryDetails?.applicationMaterials)) || []).map(t => localize(t, locale))
    const languageConditions = (cycle.languageRequirements || (!scoped && p.languageRequirements) || [])
      .map(r => languageConditionText(r.test, r.minimum)).filter(Boolean)
    const year = admissionIntakeYear(cycle.academicYear, cycle.intake)
    const state = getApplicationState(cycle, today)
    const durationField = p.durationText ? 'durationText' : 'durationMonths'
    const qsRank = latestUniversityRanking(school, 'qs', today)?.rankMin
    const bestRankEntry = currentUniversityRankings(school, today)
      .sort((a, b) => a.rankMin - b.rankMin)[0]
    const bestRank = bestRankEntry?.rankMin
    const bestRankSystem = bestRankEntry?.system
    return [{ id: p.id, slug: p.slug, cycleId: cycle.id, name: localize(p.name, locale), university: localize(school.name, locale),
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
      languageConditions: languageConditions.length ? evidence(cycle.languageRequirements ? cycle : p, 'languageRequirements', languageConditions) : null,
      education: clauses.length ? cycle.eligibility ? evidence(cycle, 'eligibility', clauses)
        : evidence(p, p.details?.eligibility ? 'details.eligibility' : 'supplementaryDetails.eligibility', clauses) : null,
      language: cycle.teachingLanguage ? evidence(cycle, 'teachingLanguage', [cycle.teachingLanguage]) : evidence(p, 'teachingLanguages', p.teachingLanguages),
      budget: !cycle.tuitionSchedule && evidence(cycle, 'tuitionPeriod', cycle.tuitionPeriod)?.value === 'academic-year'
        && evidence(cycle, 'tuitionStatus', cycle.tuitionStatus)?.value === 'confirmed' ? evidence(cycle, 'tuitionCny', cycle.tuitionCny) : null,
      tuitionPeriod: cycle.tuitionPeriod ?? undefined,
      applicationFee: evidence(cycle, 'applicationFeeCny', cycle.applicationFeeCny) ?? undefined,
      materials: materials.length ? (cycle.applicationMaterials ? evidence(cycle, 'applicationMaterials', materials)
        : evidence(p, p.details?.applicationMaterials ? 'details.applicationMaterials' : 'supplementaryDetails.applicationMaterials', materials)) ?? undefined : undefined,
      verifiedAt: cycle.verifiedAt,
      intake: year && evidence(cycle, 'academicYear', cycle.academicYear) && ['spring', 'autumn'].includes(cycle.intake)
        ? evidence(cycle, 'intake', year + '-' + cycle.intake) : null }]
  })
}
