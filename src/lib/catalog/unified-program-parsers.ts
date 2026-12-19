import type { DegreeLevel } from '../data/types'
import type { ThirdPartyProgram } from '../third-party-programs'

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

export function matchesTuitionBand(amount: number, band: string): boolean {
  if (band === 'under-20000') return amount <= 20_000
  if (band === '20000-40000') return amount > 20_000 && amount <= 40_000
  if (band === 'over-40000') return amount > 40_000
  return false
}
