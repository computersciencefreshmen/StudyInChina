import type { LaunchLocale } from '@/i18n/config'
import { getMessages } from '@/i18n/messages'
import { matchResultsCopy, type MatchSortMode } from '@/i18n/match-results'
import { degreeLabels, languageLabel } from '@/lib/data/labels'
import { isProgramField, programFieldLabel } from '@/lib/data/fields'
import type { ProgramCycleAdvisorState, ProgramFitQuickPromptId } from '@/lib/cv-insights-types'
import type { PlaybookCycleExport } from '@/lib/export/playbook-export'
import {
  selectDiversePreview,
  type MatchOpportunity,
  type MatchReason,
  type MatchReasonKey,
  type MatchVerifyTag,
  type MatchWhyTag,
} from '@/lib/student-matching'
import type { PlaybookSessionView } from '../PlaybookPanel'
import type { ProgramFitErrorCode } from '../ProgramFitAdvisor'

export type Match = {
  row: MatchOpportunity
  reasons: MatchReason[]
  whyTags?: MatchWhyTag[]
  verifyTags?: MatchVerifyTag[]
  isSoftFallback?: boolean
}
export type MatchResult = {
  matches: Match[]
  confirmedMatches?: Match[]
  needsVerification?: Match[]
  nearMatches: Match[]
  evaluatedOn: string
  catalogVersion?: string
  totals: { matching: number; confirmed?: number; needsVerification?: number; conflicts: number }
}

export type CycleLoadingState = {
  evaluating: boolean
  chatting: boolean
  evalError?: ProgramFitErrorCode
  chatError?: ProgramFitErrorCode
}

export type PendingQuotaAction =
  | { kind: 'evaluate'; cycleId: string }
  | { kind: 'chat'; cycleId: string; message: string; promptHint?: ProgramFitQuickPromptId }

export type StudentSessionResponse = PlaybookSessionView & {
  available?: boolean
  siteKey?: string
}

export function parseProgramFitErrorCode(status: number, rawCode?: unknown): ProgramFitErrorCode {
  if (status === 429) return 'rate_limited'
  if (status === 402 && typeof rawCode === 'string') {
    if (
      rawCode === 'otp_required'
      || rawCode === 'upgrade_required'
      || rawCode === 'playbook_slots_full'
      || rawCode === 'season_eval_cap_reached'
      || rawCode === 'clawback_suspended'
    ) {
      return rawCode
    }
    return 'upgrade_required'
  }
  return 'generic'
}

export function toPlaybookCycleExport(row: MatchOpportunity): PlaybookCycleExport {
  return {
    cycleId: row.cycleId,
    university: row.university,
    name: row.name,
    round: row.round,
    closesOn: row.deadline?.value ?? null,
    deadline: row.deadline,
    tuitionCny: row.budget?.value ?? null,
    budget: row.budget,
    applicationFeeCny: row.applicationFee?.value ?? null,
    applicationFee: row.applicationFee,
    officialUrl: row.officialUrl,
    applicationUrl: row.applicationUrl,
    verifiedAt: row.verifiedAt,
  }
}

export const stateIcon = { met: '✓', unknown: '?', conflict: '✕' } as const
export const sortKeys: readonly MatchSortMode[] = ['best', 'rank', 'deadline', 'tuition']

export function emptyAdvisorState(): ProgramCycleAdvisorState {
  return {
    evaluation: null,
    evaluationVersion: 0,
    evaluatedFactsSnapshot: [],
    messages: [],
    draft: '',
  }
}

export function sortMatches(items: Match[], mode: MatchSortMode): Match[] {
  if (mode === 'best') return items
  return [...items].sort((a, b) => {
    if (mode === 'rank') {
      return (a.row.bestRank ?? a.row.qsRank ?? 999_999) - (b.row.bestRank ?? b.row.qsRank ?? 999_999)
        || a.row.university.localeCompare(b.row.university)
    }
    if (mode === 'deadline') {
      return (a.row.deadline?.value ?? '9999-99-99').localeCompare(b.row.deadline?.value ?? '9999-99-99')
        || a.row.university.localeCompare(b.row.university)
    }
    return (a.row.budget?.value ?? 999_999_999) - (b.row.budget?.value ?? 999_999_999)
      || a.row.university.localeCompare(b.row.university)
  })
}

export function useFormatters(locale: LaunchLocale) {
  const m = getMessages(locale), degree = degreeLabels(locale), r = matchResultsCopy(locale)
  const amount = new Intl.NumberFormat(locale, { style: 'currency', currency: 'CNY', minimumFractionDigits: 0, maximumFractionDigits: 0 })
  const intake = (value: string) => value.slice(0, 4) + ' · ' + (value.endsWith('spring') ? m.programs.springIntake : m.programs.autumnIntake)
  const tags = (row: MatchOpportunity) => {
    const items: Array<{ text: string; rank?: boolean }> = []
    if (row.qsRank) items.push({ text: r.qsTag(row.qsRank), rank: true })
    if (row.bestRank && (!row.qsRank || row.bestRank < row.qsRank)) {
      items.push({ text: r.bestRankTag(row.bestRank, row.bestRankSystem), rank: true })
    }
    if (row.degree?.value) items.push({ text: degree[row.degree.value as keyof typeof degree] })
    const langTag = row.track ? r.taught(languageLabel(row.track, locale))
      : row.language?.value.length === 1 ? r.taught(languageLabel(row.language.value[0], locale)) : ''
    if (langTag) items.push({ text: langTag })
    const intakeTag = row.intake ? intake(row.intake.value) : row.year
    if (intakeTag) items.push({ text: intakeTag })
    return items.filter(item => Boolean(item.text))
  }
  function reasonValue(row: MatchOpportunity, key: MatchReasonKey) {
    if (key === 'budget') return row.budget ? amount.format(row.budget.value) + ' ' + r.perYear : null
    if (key === 'education' || key === 'languageProof') return null
    const value = row[key]?.value
    if (value == null) return null
    if (key === 'field' && typeof value === 'string' && isProgramField(value)) return programFieldLabel(value, locale)
    if (key === 'degree') return degree[value as keyof typeof degree]
    if (key === 'intake' && typeof value === 'string') return intake(value)
    if (key === 'language' && Array.isArray(value)) return value.map(item => languageLabel(item, locale)).join(' · ')
    return Array.isArray(value) ? value.join(' · ') : String(value)
  }
  return { m, r, amount, tags, reasonValue }
}

export function statusTone(row: MatchOpportunity) {
  return row.applicationState === 'open' || row.applicationState === 'rolling' ? 'jade' : 'neutral'
}

export function useStatusLabels(locale: LaunchLocale) {
  const m = getMessages(locale)
  return {
    open: m.common.openNow, upcoming: m.programs.upcoming, closed: m.programs.applicationsClosed,
    rolling: m.programs.rolling, 'dates-published': m.programs.datePublished,
    'not-announced': m.programs.notAnnounced, 'previous-cycle': m.programs.previousCycle,
  }
}

export function humanRound(round: string) {
  if (!round) return ''
  return /^[a-z0-9-]+$/u.test(round) ? round.replace(/-/gu, ' ').replace(/^\w/u, c => c.toUpperCase()) : round
}

export function curateTopFive(
  result: MatchResult,
  sortMode: MatchSortMode,
  confirmedList: Match[],
  verifyList: Match[],
): Match[] {
  if (sortMode === 'best') {
    if (result.matches.length > 0) return result.matches.slice(0, 5)
    return selectDiversePreview([...confirmedList, ...verifyList], 5, 1)
  }
  const mergedByCycle = new Map<string, Match>()
  for (const item of [...confirmedList, ...verifyList, ...result.matches]) {
    if (!mergedByCycle.has(item.row.cycleId)) mergedByCycle.set(item.row.cycleId, item)
  }
  const sortedPool = sortMatches([...mergedByCycle.values()], sortMode)
  const diverse = selectDiversePreview(sortedPool, 5, 1)
  if (diverse.length < 5) {
    const seen = new Set(diverse.map(item => item.row.cycleId))
    for (const item of sortedPool) {
      if (diverse.length >= 5) break
      if (!seen.has(item.row.cycleId)) {
        seen.add(item.row.cycleId)
        diverse.push(item)
      }
    }
  }
  return diverse
}

export function previewMatches(items: Match[], expanded: boolean): Match[] {
  if (expanded) return items
  const schools = new Set(items.map(item => item.row.university))
  return schools.size > 1 ? selectDiversePreview(items, 5, 2) : items.slice(0, 5)
}
