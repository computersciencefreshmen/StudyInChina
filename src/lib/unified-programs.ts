import 'server-only'
import { createHash } from 'node:crypto'
import { readFileSync, statSync } from 'node:fs'
import path from 'node:path'
import { getApplicationState, selectAdmissionCycle, selectLatestTuitionReference } from './data/admission'
import { hasCurrentDirectoryCycleDates, hasCurrentDirectoryTuition } from './data/discovery-state'
import { classifyProgramField } from './data/fields'
import { findReviewedProgramTranslation } from './data/format'
import { getTodayDate, isCurrentVerifiedRecord, isNeedsRefreshRecord } from './data/freshness'
import * as dataLoad from './data/load'
import { matchesUniversityRankings, rankingFilterKeys } from './data/rankings'
import {
  isEligibleScholarship,
  scholarshipAppliesToProgram,
  scholarshipAppliesToUniversity,
} from './data/scholarship-scope'
import type { AdmissionCycle, DataBundle, DegreeLevel, Program, University } from './data/types'
import { buildCollectedUniversityResolver } from './data/university-aliases'
import {
  parseProgramCatalogFilters,
  PROGRAM_CATALOG_PAGE_SIZE,
  selectProgramCatalogItems,
  type ProgramCatalogFilters,
  type ProgramCatalogItem,
  type ProgramCatalogResult,
} from './program-catalog'
import { getProgramFeedIndex, getProgramFeedRecord } from './program-feed'
import { programWithdrawalReason } from './program-publication-policy.mjs'
import { publicThirdPartyProgram } from './third-party-public'
import type { ThirdPartyProgram } from './third-party-programs'

export type ScholarshipLinkage = {
  kind: 'program' | 'university_scope'
  scholarshipNames: string[]
}

export type CollectedSourceDeclaredMeta = {
  intake: 'spring' | 'autumn' | 'other' | null
  deadline: string | null
  applicationState: 'open' | 'closed' | 'not-announced'
  annualTuitionCny: number | null
  degreePendingVerification: boolean
}

export type CollectedProgramItem = {
  collected: ThirdPartyProgram
  university?: University
  degree?: DegreeLevel
  languages: string[]
  sources: ThirdPartyProgram[]
  sourceDeclared?: CollectedSourceDeclaredMeta
  scholarshipLinkage?: ScholarshipLinkage
}
export type ReviewedProgramItem = ProgramCatalogItem & {
  sources?: ThirdPartyProgram[]
  scholarshipLinkage?: ScholarshipLinkage
}
export type UnifiedProgramItem = ReviewedProgramItem | CollectedProgramItem
export type UnifiedProgramResult = Omit<ProgramCatalogResult, 'items'> & {
  items: UnifiedProgramItem[]
  partialItems: UnifiedProgramItem[]
  partialTotal: number
  partialPage: number
  partialPageCount: number
  partialPageSize: number
  revision: string
  sourceConditionsUnknown: number
}
type ProgramProjection = { items: UnifiedProgramItem[]; aliases: Map<string, string>; bySlug: Map<string, UnifiedProgramItem> }

let cachedExcludedCollected: { path: string; mtimeMs: number; ids: ReadonlySet<string> } | undefined

export function loadExcludedCollectedIds(
  stateFilePath = path.resolve(process.cwd(), 'content/maintenance/inspection-state.json'),
): ReadonlySet<string> {
  try {
    const stat = statSync(stateFilePath)
    if (
      cachedExcludedCollected
      && cachedExcludedCollected.path === stateFilePath
      && cachedExcludedCollected.mtimeMs === stat.mtimeMs
    ) {
      return cachedExcludedCollected.ids
    }
    const parsed = JSON.parse(readFileSync(stateFilePath, 'utf8')) as { excludedCollectedIds?: unknown }
    const ids = new Set(
      Array.isArray(parsed?.excludedCollectedIds)
        ? parsed.excludedCollectedIds.filter((id): id is string => typeof id === 'string' && id.trim().length > 0)
        : [],
    )
    cachedExcludedCollected = { path: stateFilePath, mtimeMs: stat.mtimeMs, ids }
    return ids
  } catch {
    return new Set()
  }
}

// The feed replaces its array only after validating a complete new snapshot.
// Keep just the latest generation/day per immutable directory, never a global
// fallback. Mutable injected catalogues deliberately recompute on every call.
const projections = new WeakMap<DataBundle, {
  captured: ThirdPartyProgram[]; today: string; revision: string | undefined; excludedKey: string; value: ProgramProjection
}>()

const directoryHashes = new WeakMap<DataBundle, string>()
export function unifiedCatalogRevision(data: DataBundle, feedRevision: string, today: string) {
  let directory = Object.isFrozen(data) ? directoryHashes.get(data) : undefined
  if (!directory) {
    directory = createHash('sha256').update(JSON.stringify(data)).digest('hex')
    if (Object.isFrozen(data)) directoryHashes.set(data, directory)
  }
  return createHash('sha256').update(['program-publication-v2', directory, feedRevision, today].join('\n')).digest('hex')
}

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

export function normalizeProgramIdentity(value: string) {
  return value.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim()
}

const EXACT_COLLECTED_DEGREE: Readonly<Record<string, DegreeLevel>> = {
  bachelor: 'bachelor',
  bachelors: 'bachelor',
  bachelordegree: 'bachelor',
  bachelorsdegree: 'bachelor',
  bachelorprogram: 'bachelor',
  bachelorsprogram: 'bachelor',
  bachelordegreeprogram: 'bachelor',
  bachelorsdegreeprogram: 'bachelor',
  undergraduate: 'bachelor',
  undergraduateprogram: 'bachelor',
  undergraduatedegree: 'bachelor',
  bsc: 'bachelor',
  ba: 'bachelor',
  beng: 'bachelor',
  bba: 'bachelor',
  bcom: 'bachelor',
  bed: 'bachelor',
  mbbs: 'bachelor',
  bds: 'bachelor',
  '本科': 'bachelor',
  '本科学位': 'bachelor',
  '本科项目': 'bachelor',
  '学士': 'bachelor',
  '学士学位': 'bachelor',
  master: 'master',
  masters: 'master',
  masterdegree: 'master',
  mastersdegree: 'master',
  masterprogram: 'master',
  mastersprogram: 'master',
  masterdegreeprogram: 'master',
  mastersdegreeprogram: 'master',
  postgraduate: 'master',
  postgraduateprogram: 'master',
  msc: 'master',
  ma: 'master',
  mba: 'master',
  emba: 'master',
  mpa: 'master',
  mph: 'master',
  meng: 'master',
  llm: 'master',
  mfa: 'master',
  med: 'master',
  '硕士': 'master',
  '硕士学位': 'master',
  '硕士项目': 'master',
  '硕士研究生': 'master',
  doctor: 'doctorate',
  doctordegree: 'doctorate',
  doctorprogram: 'doctorate',
  doctorate: 'doctorate',
  doctoratedegree: 'doctorate',
  doctorateprogram: 'doctorate',
  doctoral: 'doctorate',
  doctoraldegree: 'doctorate',
  doctoralprogram: 'doctorate',
  phd: 'doctorate',
  phddegree: 'doctorate',
  phdprogram: 'doctorate',
  '博士': 'doctorate',
  '博士学位': 'doctorate',
  '博士项目': 'doctorate',
  '博士研究生': 'doctorate',
  language: 'language',
  languageprogram: 'language',
  chineselanguage: 'language',
  chineselanguageprogram: 'language',
  chineselanguagecourse: 'language',
  '汉语进修': 'language',
  '汉语课程': 'language',
  '中文进修': 'language',
  '语言进修': 'language',
  foundation: 'foundation',
  foundationprogram: 'foundation',
  preparatory: 'foundation',
  preparatorycourse: 'foundation',
  preparatoryprogram: 'foundation',
  '预科': 'foundation',
  nondegree: 'other',
  nondegreeprogram: 'other',
  nondegreecourse: 'other',
  associate: 'other',
  associatedegree: 'other',
  associateprogram: 'other',
  associatedegreeprogram: 'other',
  other: 'other',
  '专科': 'other',
  '大专': 'other',
  '高职': 'other',
  '非学历': 'other',
  '进修': 'other',
}

export function collectedDegree(value = ''): DegreeLevel | undefined {
  const normalized = value.normalize('NFKC').trim()
  if (!normalized) return undefined
  const key = normalizeProgramIdentity(normalized).replaceAll(' ', '')
  if (!key) return undefined
  if (EXACT_COLLECTED_DEGREE[key]) return EXACT_COLLECTED_DEGREE[key]

  if (/\bnon[-\s]?degree\b|nondegree|非学历/iu.test(normalized)) return 'other'
  if (/\bassociate\b|associatedegree|associateprogram|专科|大专|高职/iu.test(normalized)) return 'other'
  if (/\bfoundation\b|\bpreparatory\b|预科/iu.test(normalized)) return 'foundation'

  const bachelorHit = /\bbachelor(?:'?s)?\b|bachelordegree|bachelorprogram|\bundergraduate\b|\b(?:mbbs|bds|bsc|beng|bba|bcom)\b|本科|学士/iu.test(normalized)
  const masterHit = /\bmaster(?:'?s)?\b|masterdegree|masterprogram|\bpostgraduate\b|\b(?:msc|mba|emba|mpa|mph|meng|llm|mfa)\b|硕士/iu.test(normalized)
  const doctorateHit = /\bdoctor(?:ate|al)?\b|doctordegree|doctoralprogram|doctorateprogram|\bph\.?\s*d\b|phddegree|phdprogram|博士/iu.test(normalized)

  const hits = [
    bachelorHit ? 'bachelor' : null,
    masterHit ? 'master' : null,
    doctorateHit ? 'doctorate' : null,
  ].filter((item): item is DegreeLevel => item !== null)
  if (hits.length === 1) return hits[0]
  if (hits.length > 1) return undefined

  if (/\bchinese\s+language\b|汉语进修|中文进修|语言进修/iu.test(normalized)) return 'language'
  return undefined
}

function parseDurationYears(duration?: string): number | null {
  if (!duration) return null
  const text = duration.normalize('NFKC').trim()
  if (!text) return null
  const yearMatches = [...text.matchAll(/(\d+(?:\.\d+)?)\s*(?:years?|yrs?|年|学年)/giu)]
  if (yearMatches.length === 1) {
    const val = Number(yearMatches[0]![1])
    if (Number.isFinite(val) && val > 0) return val
  }
  const monthMatches = [...text.matchAll(/(\d+(?:\.\d+)?)\s*(?:months?|个月)/giu)]
  if (monthMatches.length === 1 && yearMatches.length === 0) {
    const val = Number(monthMatches[0]![1])
    if (Number.isFinite(val) && val > 0) return val / 12
  }
  const weekMatches = [...text.matchAll(/(\d+(?:\.\d+)?)\s*(?:weeks?|周)/giu)]
  if (weekMatches.length === 1 && yearMatches.length === 0 && monthMatches.length === 0) {
    const val = Number(weekMatches[0]![1])
    if (Number.isFinite(val) && val > 0) return val / 52
  }
  return null
}

/**
 * Runtime degree recovery inspecting `fields.degree`, `record.name`, and
 * `basicFields` (`fields.duration`). Never fabricates degrees when evidence is
 * missing or ambiguous.
 */
export function recoverCollectedDegree(record: Pick<ThirdPartyProgram, 'name' | 'fields'>): DegreeLevel | undefined {
  const explicit = collectedDegree(record.fields.degree)
  if (explicit) return explicit

  const name = (record.name || '').normalize('NFKC').trim()
  if (!name) return undefined

  if (/\bnon[-\s]?degree\b|非学历/iu.test(name)) return 'other'
  if (/\bassociate(?:'?s)?\s+(?:degree|program)\b|专科|大专|高职/iu.test(name)) return 'other'
  if (/\b(?:foundation|preparatory|pre[-\s]?university|pre[-\s]?med(?:ical)?|pre[-\s]?master|bridging)\b|预科/iu.test(name)) return 'foundation'

  const bachelorHit = /\b(?:mbbs|bds|b\.\s*(?:sc|eng|ed|ba|com|arch)|bachelor(?:'?s)?(?:\s+(?:of|in|degree|program))?|undergraduate(?:\s+(?:degree|program))?)\b|本科(?:生|学历|学位|项目)?|学士(?:学位)?/iu.test(name)
    || /\b(?:BSc|BEng|BEd|BBA|BCom|BArch|BA)\b/u.test(name)
  const masterHit = /\b(?:mba|emba|mpa|mph|mpp|mfa|llm|m\.\s*(?:sc|eng|ed|phil|arch|des)|master(?:'?s)?(?:\s+(?:of|in|degree|program))?)\b|硕士(?:研究生|学位|项目)?/iu.test(name)
    || /\b(?:MSc|MEng|MEd|MPhil|MArch|MDes)\b/u.test(name)
  const doctorateHit = /\b(?:ph\.?\s*d|doctorate|doctoral(?:\s+(?:degree|program))?|doctor\s+of\s+(?:philosophy|medicine|engineering|science|arts|law|education|business))\b|博士(?:研究生|学位|项目)?/iu.test(name)

  const degreeHits = [
    bachelorHit ? 'bachelor' : null,
    masterHit ? 'master' : null,
    doctorateHit ? 'doctorate' : null,
  ].filter((item): item is DegreeLevel => item !== null)
  if (degreeHits.length === 1) return degreeHits[0]
  if (degreeHits.length > 1) return undefined

  const durationYears = parseDurationYears(record.fields.duration)
  if (
    /\b(?:chinese\s+language\s+(?:course|training|program|study)|intensive\s+chinese|short[-\s]?term\s+chinese|summer\s+(?:camp|school|program)|winter\s+camp|hsk\s+(?:course|training|prep))\b|汉语(?:进修|短期|速成|培训)|中文(?:进修|短期)|语言进修/iu.test(name)
    && (durationYears === null || durationYears < 3)
  ) {
    return 'language'
  }

  return undefined
}

const MONTH_NAME_MAP: Readonly<Record<string, number>> = {
  jan: 1, january: 1,
  feb: 2, february: 2,
  mar: 3, march: 3,
  apr: 4, april: 4,
  may: 5,
  jun: 6, june: 6,
  jul: 7, july: 7,
  aug: 8, august: 8,
  sep: 9, sept: 9, september: 9,
  oct: 10, october: 10,
  nov: 11, november: 11,
  dec: 12, december: 12,
}

function monthToIntake(month: number): 'spring' | 'autumn' | 'other' {
  if (month >= 2 && month <= 4) return 'spring'
  if (month >= 8 && month <= 10) return 'autumn'
  return 'other'
}

function isValidCalendarDate(year: number, month: number, day: number): boolean {
  if (year < 1990 || year > 2100 || month < 1 || month > 12 || day < 1 || day > 31) return false
  const date = new Date(Date.UTC(year, month - 1, day))
  return date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day
}

function formatIsoDate(year: number, month: number, day: number): string | null {
  if (!isValidCalendarDate(year, month, day)) return null
  return `${String(year).padStart(4, '0')}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`
}

export function parseCollectedIntakes(startDate?: string): Array<'spring' | 'autumn' | 'other'> {
  if (!startDate) return []
  const text = startDate.normalize('NFKC').replace(/\s+/g, ' ').trim()
  if (!text || /^(?:unknown|not\s+announced|not\s+provided|not\s+available|n\/a|tba|rolling)$/iu.test(text)) {
    return []
  }

  const hits: Array<{ index: number; intake: 'spring' | 'autumn' | 'other' }> = []
  const monthPattern = /\b(jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|jun(?:e)?|jul(?:y)?|aug(?:ust)?|sep(?:t(?:ember)?)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)\b\.?/giu
  for (const match of text.matchAll(monthPattern)) {
    const month = MONTH_NAME_MAP[match[1]!.toLowerCase()]
    if (month) hits.push({ index: match.index ?? 0, intake: monthToIntake(month) })
  }
  const isoPattern = /\b(?:19|20)\d{2}[-/.](\d{1,2})(?:[-/.]\d{1,2})?\b/gu
  for (const match of text.matchAll(isoPattern)) {
    const month = Number(match[1])
    if (month >= 1 && month <= 12) hits.push({ index: match.index ?? 0, intake: monthToIntake(month) })
  }
  const zhMonthPattern = /(?:(?:19|20)\d{2}\s*年\s*)?(\d{1,2})\s*月/gu
  for (const match of text.matchAll(zhMonthPattern)) {
    const month = Number(match[1])
    if (month >= 1 && month <= 12) hits.push({ index: match.index ?? 0, intake: monthToIntake(month) })
  }

  if (hits.length === 0) {
    if (/\bspring\b|春季/iu.test(text)) hits.push({ index: 0, intake: 'spring' })
    if (/\b(?:autumn|fall)\b|秋季/iu.test(text)) hits.push({ index: 1, intake: 'autumn' })
  }

  hits.sort((a, b) => a.index - b.index)
  const unique: Array<'spring' | 'autumn' | 'other'> = []
  for (const hit of hits) {
    if (!unique.includes(hit.intake)) unique.push(hit.intake)
  }
  return unique
}

export function parseCollectedIntake(startDate?: string): 'spring' | 'autumn' | 'other' | null {
  return parseCollectedIntakes(startDate)[0] ?? null
}

export function parseCollectedDeadline(deadline?: string): string | null {
  if (!deadline) return null
  const text = deadline.normalize('NFKC').replace(/\s+/g, ' ').trim()
  if (!text || /^(?:unknown|not\s+announced|not\s+provided|not\s+available|n\/a|tba|rolling)$/iu.test(text)) {
    return null
  }

  const candidates: string[] = []

  // ISO / slash / dot: 2027-06-30, 2027/06/30, 2027.06.30
  for (const match of text.matchAll(/\b((?:19|20)\d{2})[-/.](\d{1,2})[-/.](\d{1,2})\b/gu)) {
    const iso = formatIsoDate(Number(match[1]), Number(match[2]), Number(match[3]))
    if (iso) candidates.push(iso)
  }

  // Month DD , YYYY (e.g., "Jun 30 , 2027", "June 30, 2027")
  for (const match of text.matchAll(/\b(jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|jun(?:e)?|jul(?:y)?|aug(?:ust)?|sep(?:t(?:ember)?)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)\.?\s+(\d{1,2})(?:st|nd|rd|th)?\s*,?\s*((?:19|20)\d{2})\b/giu)) {
    const month = MONTH_NAME_MAP[match[1]!.toLowerCase()]
    const iso = month ? formatIsoDate(Number(match[3]), month, Number(match[2])) : null
    if (iso) candidates.push(iso)
  }

  // DD Month YYYY (e.g., "30 Jun 2027")
  for (const match of text.matchAll(/\b(\d{1,2})(?:st|nd|rd|th)?\s+(jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|jun(?:e)?|jul(?:y)?|aug(?:ust)?|sep(?:t(?:ember)?)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)\.?\s*,?\s*((?:19|20)\d{2})\b/giu)) {
    const month = MONTH_NAME_MAP[match[2]!.toLowerCase()]
    const iso = month ? formatIsoDate(Number(match[3]), month, Number(match[1])) : null
    if (iso) candidates.push(iso)
  }

  // Chinese date: 2027年6月30日
  for (const match of text.matchAll(/((?:19|20)\d{2})\s*年\s*(\d{1,2})\s*月\s*(\d{1,2})\s*日/gu)) {
    const iso = formatIsoDate(Number(match[1]), Number(match[2]), Number(match[3]))
    if (iso) candidates.push(iso)
  }

  if (candidates.length === 0) return null
  return candidates.sort().at(-1) ?? null
}

export function parseCollectedApplicationState(
  deadline: string | undefined,
  today: string,
): 'open' | 'closed' | 'not-announced' {
  const parsed = parseCollectedDeadline(deadline)
  if (!parsed) return 'not-announced'
  return parsed >= today ? 'open' : 'closed'
}

export function collectedLanguages(value = ''): string[] {
  const key = normalizeProgramIdentity(value)
  if (['english', 'english taught', 'english medium'].includes(key)) return ['English']
  if (['chinese', 'mandarin', 'chinese taught', 'chinese medium'].includes(key)) return ['Chinese']
  if (['bilingual', 'chinese english', 'english chinese', 'chinese and english', 'english and chinese'].includes(key)) return ['Chinese', 'English']
  return []
}
function languageKey(languages: string[]) {
  return [...new Set(languages.flatMap(language => collectedLanguages(language)))].sort().join('|')
}
function identity(school: string, name: string, degree: DegreeLevel | undefined, languages: string[]) {
  const schoolKey = normalizeProgramIdentity(school), nameKey = normalizeProgramIdentity(name), language = languageKey(languages)
  return schoolKey && nameKey && degree && language ? `${schoolKey}\0${nameKey}\0${degree}\0${language}` : undefined
}
const offeringDimensions = ['duration', 'tuition', 'startDate', 'deadline'] as const
function offeringValue(value: string | undefined) {
  const normalized = value?.normalize('NFKC').toLowerCase().replace(/\s+/g, ' ').trim()
  return normalized && !/^(unknown|not announced|not provided|not available|n\/a|tba)$/.test(normalized) ? normalized : undefined
}
function sameKnownOffering(candidate: UnifiedProgramItem, record: ThirdPartyProgram) {
  // The reviewed schema does not supply a course start date and source fee wording
  // on the same scope. Missing dimensions cannot prove that two offerings coincide.
  if (!('collected' in candidate)) return false
  return offeringDimensions.every(key => {
    const left = offeringValue(candidate.collected.fields[key]), right = offeringValue(record.fields[key])
    if (!left || !right || left !== right) return false
    return key !== 'startDate' && key !== 'deadline' || /\b(?:19|20)\d{2}\b/.test(left)
  })
}

function normalizedLanguageSet(languages: readonly string[]): Set<string> {
  const out = new Set<string>()
  for (const lang of languages) {
    const normalized = lang.normalize('NFKC').trim().toLowerCase()
    if (normalized === 'bilingual') {
      out.add('chinese')
      out.add('english')
    } else if (normalized) {
      out.add(normalized)
    }
  }
  return out
}

function compatibleLanguages(officialLangs: readonly string[], collectedLangs: readonly string[]): boolean {
  const officialSet = normalizedLanguageSet(officialLangs)
  const collectedSet = normalizedLanguageSet(collectedLangs)
  if (officialSet.size === 0 || collectedSet.size === 0) return false
  for (const lang of collectedSet) {
    if (!officialSet.has(lang)) return false
  }
  return true
}

function officialProgramNameKeys(program: Program): string[] {
  const candidates: Array<string | undefined> = [
    program.name.en,
    program.name.zh,
    ...Object.values(program.name),
    program.name.zh ? findReviewedProgramTranslation(program.name.zh, 'en') : undefined,
    program.name.en ? findReviewedProgramTranslation(program.name.en, 'zh') : undefined,
  ]
  const keys = new Set<string>()
  for (const raw of candidates) {
    if (!raw) continue
    const key = normalizeProgramIdentity(raw)
    if (key) keys.add(key)
  }
  return [...keys]
}

function collectedProgramNameKeys(record: ThirdPartyProgram): string[] {
  const candidates: Array<string | undefined> = [
    record.name,
    findReviewedProgramTranslation(record.name, 'en'),
    findReviewedProgramTranslation(record.name, 'zh'),
  ]
  const keys = new Set<string>()
  for (const raw of candidates) {
    if (!raw) continue
    const key = normalizeProgramIdentity(raw)
    if (key) keys.add(key)
  }
  return [...keys]
}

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

export function unifiedProgramSlug(item: UnifiedProgramItem) { return 'collected' in item ? item.collected.id : item.program.slug }
function title(item: UnifiedProgramItem) { return 'collected' in item ? item.collected.name : item.program.name.en || item.program.name.zh || '' }
function schoolName(item: UnifiedProgramItem) { return 'collected' in item ? item.collected.schoolName : item.university.name.en || '' }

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
      for (const nameKey of collectedProgramNameKeys(record)) {
        const candidates = reviewedByIdentity.get(`${university.id}\0${nameKey}\0${degree}`)
        matchedOfficial = candidates?.find((candidate) =>
          compatibleLanguages(candidate.program.teachingLanguages, languages),
        )
        if (matchedOfficial) break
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

export async function getUnifiedUniversityProgramCounts(today = getTodayDate(), catalogData?: DataBundle): Promise<Map<string, number>> {
  const [data, feed] = await Promise.all([catalogData ?? loadDefaultCatalogData(today), getProgramFeedIndex()])
  return countUnifiedUniversityPrograms(data, feed.programs, today, unifiedCatalogRevision(data, feed.revision, today))
}

const NON_ANNUAL_TUITION_UNIT = /\b(?:course|semester|term|month|week|day|hour|credit|total|program(?:me)?)\b|每学期|每月|每学分|全程/i
const ANNUAL_TUITION_UNIT = /(?:\b(?:per\s+(?:academic\s+)?year|academic\s+year|year|yr)\b|\/\s*(?:academic\s+)?year\b|\/\s*yr\b|p\.?\s*a\.?|每年|每学年)/i
const TUITION_RANGE_PATTERN = /\d[\d,]*(?:\.\d+)?\s*(?:-|–|~|\bto\b)\s*\d[\d,]*/i
const ANNUAL_CNY_PATTERNS = [
  /(?:RMB|CNY|¥|￥)\s*([0-9][0-9,]*(?:\.[0-9]+)?)/i,
  /([0-9][0-9,]*(?:\.[0-9]+)?)\s*(?:RMB|CNY|元)/i,
]

export function parseAnnualTuitionCny(raw?: string): number | null {
  if (!raw) return null
  const text = raw.normalize('NFKC').trim()
  if (!text) return null
  if (!ANNUAL_TUITION_UNIT.test(text) || NON_ANNUAL_TUITION_UNIT.test(text)) return null
  if (TUITION_RANGE_PATTERN.test(text)) return null
  for (const pattern of ANNUAL_CNY_PATTERNS) {
    const match = pattern.exec(text)
    if (!match?.[1]) continue
    const parsed = Number(match[1].replaceAll(',', ''))
    if (Number.isFinite(parsed) && parsed > 0 && parsed <= 1_000_000) {
      return Math.round(parsed)
    }
  }
  return null
}

function matchesTuitionBand(amount: number, band: string): boolean {
  if (band === 'under-20000') return amount <= 20_000
  if (band === '20000-40000') return amount > 20_000 && amount <= 40_000
  if (band === 'over-40000') return amount > 40_000
  return false
}

function computeScholarshipLinkage(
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

function matchesCollected(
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
    const search = normalizeProgramIdentity([record.name, findReviewedProgramTranslation(record.name, 'en'), record.schoolName, record.fields.degree, record.fields.language,
      university?.name.en, university?.name.zh, city?.name.en, city?.name.zh].filter(Boolean).join(' '))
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

function reviewedCyclePartialMatch(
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

function partialEvidencePriority(item: UnifiedProgramItem): number {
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
function verificationTierRank(item: UnifiedProgramItem, today: string): number {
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
    || title(a).localeCompare(title(b), 'en')
    || unifiedProgramSlug(a).localeCompare(unifiedProgramSlug(b))
}

function sortUnifiedMatches(matching: UnifiedProgramItem[], sort: string, today: string): UnifiedProgramItem[] {
  if (sort === 'name') {
    return matching.sort((a, b) =>
      title(a).localeCompare(title(b), 'en')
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
      .sort((a, b) => title(a).localeCompare(title(b), 'en') || unifiedProgramSlug(a).localeCompare(unifiedProgramSlug(b)))
    if (tierItems.length === 0) continue
    const groups = new Map<string, UnifiedProgramItem[]>()
    for (const item of tierItems) {
      const key = normalizeProgramIdentity(schoolName(item))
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

  const matching: UnifiedProgramItem[] = []
  for (const item of combined.items) {
    const linkage = computeScholarshipLinkage(item, eligibleScholarships, citiesById, universitiesById)
    if (!('collected' in item)) {
      const exact = reviewedMatches.get(item.program.id)
      if (exact) {
        matching.push({
          ...item,
          ...exact,
          ...(linkage ? { scholarshipLinkage: linkage } : {}),
        })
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
            ...(linkage ? { scholarshipLinkage: linkage } : {}),
          })
        }
      }
      continue
    }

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
    partialCandidates.sort((a, b) =>
      partialEvidencePriority(a) - partialEvidencePriority(b)
      || verificationTierRank(a, today) - verificationTierRank(b, today)
      || title(a).localeCompare(title(b), 'en')
      || unifiedProgramSlug(a).localeCompare(unifiedProgramSlug(b)),
    )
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
    const value = university?.slug || normalizeProgramIdentity(schoolName(item))
    options.set(value, { value, name: university?.name || { en: schoolName(item) } })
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

  return {
    items: matching.slice((page - 1) * PROGRAM_CATALOG_PAGE_SIZE, page * PROGRAM_CATALOG_PAGE_SIZE),
    partialItems,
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

export async function queryUnifiedPrograms(filters: ProgramCatalogFilters, today: string, catalogData?: DataBundle) {
  const [data, feed] = await Promise.all([catalogData ?? loadDefaultCatalogData(today), getProgramFeedIndex()])
  return queryUnifiedProgramData(data, feed.programs, filters, today, unifiedCatalogRevision(data, feed.revision, today))
}

export async function resolveUnifiedProgram(slug: string, today: string, catalogData?: DataBundle) {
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
    const record = await getProgramFeedRecord(item.collected.id)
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
