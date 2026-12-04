import type { ApplicationState } from './data/admission'

export type StudentProfile = { education: string; language: string; budget: string; intake: string; degree?: string; field?: string }
export type MatchSignal<T> = { value: T; url: string } | null
export type MatchOpportunity = {
  id: string; slug: string; cycleId: string; name: string; university: string; year: string; track: string; round: string
  education: MatchSignal<string[]>; language: MatchSignal<string[]>; budget: MatchSignal<number>; intake: MatchSignal<string>
  languageConditions: MatchSignal<string[]>
  degree?: MatchSignal<string>
  field?: MatchSignal<string>
  applicationState?: ApplicationState
  officialUrl?: string
  applicationUrl?: string
  deadline?: MatchSignal<string>
  duration?: MatchSignal<string>
}
export type MatchReason = { key: keyof StudentProfile; state: 'met' | 'conflict' | 'unknown'; url?: string }

/** Match only explicit academic credentials. A free-text exception or another requirement needs individual review. */
function requiredEducation(clauses: string[]): string | null {
  if (clauses.length !== 1) return null
  const text = clauses[0].trim().toLowerCase().replace(/[.’。]/g, c => c === '’' ? "'" : '')
  const patterns: Record<string, RegExp> = {
    secondary: /^(?:(?:applicants? must (?:hold|have) |a )?(?:a )?high school diploma(?: is required)?|高中毕业(?:证书)?|高中毕业生)$/,
    bachelor: /^(?:(?:applicants? must (?:hold|have) |a )?(?:a )?bachelor'?s degree(?: is required)?|须具有学士学位|学士学位)$/,
    master: /^(?:(?:applicants? must (?:hold|have) |a )?(?:a )?master'?s degree(?: is required)?|须具有硕士学位|硕士学位)$/,
  }
  return Object.entries(patterns).find(([, pattern]) => pattern.test(text))?.[0] ?? null
}

export function matchOpportunity(profile: StudentProfile, row: MatchOpportunity): MatchReason[] {
  const reasons: MatchReason[] = []
  const add = (key: keyof StudentProfile, matched: boolean | null) => {
    if (profile[key]) reasons.push({ key, state: matched === null ? 'unknown' : matched ? 'met' : 'conflict', url: row[key]?.url })
  }
  const prerequisite = row.education && requiredEducation(row.education.value)
  // A higher credential alone does not prove which specific prior credentials the applicant holds.
  add('education', !prerequisite ? null : prerequisite === profile.education ? true :
    ['secondary', 'bachelor', 'master', 'doctorate'].indexOf(profile.education) < ['secondary', 'bachelor', 'master'].indexOf(prerequisite) ? false : null)
  add('language', row.language ? row.language.value.includes(profile.language) : null)
  add('budget', !row.budget || !/^\d{1,9}$/.test(profile.budget) ? null : row.budget.value <= Number(profile.budget))
  add('intake', row.intake ? row.intake.value === profile.intake : null)
  add('degree', row.degree ? row.degree.value === profile.degree : null)
  add('field', row.field ? row.field.value === profile.field : null)
  return reasons
}

export function buildStudentMatches(profile: StudentProfile, rows: MatchOpportunity[]) {
  const readiness = (row: MatchOpportunity) => row.applicationState === 'open' || row.applicationState === 'rolling' ? 0
    : row.applicationState === 'upcoming' ? 1 : 2
  const ranked = rows.filter(row => row.applicationState !== 'closed' && row.applicationState !== 'previous-cycle')
    .map(row => {
      const reasons = matchOpportunity(profile, row)
      return { row, reasons, met: reasons.filter(reason => reason.state === 'met').length,
        conflicts: reasons.filter(reason => reason.state === 'conflict').length }
    })
    .sort((a, b) => a.conflicts - b.conflicts || b.met - a.met
      || readiness(a.row) - readiness(b.row)
      || a.row.name.localeCompare(b.row.name) || a.row.cycleId.localeCompare(b.row.cycleId))
  const selected = new Set<string>()
  const matches: Array<{ row: MatchOpportunity; reasons: MatchReason[] }> = []
  const nearMatches: typeof matches = []
  let matching = 0
  let conflicts = 0
  for (const result of ranked) {
    const { row, reasons } = result
    if ((!result.met && !result.conflicts) || selected.has(row.id)) continue
    selected.add(row.id)
    if (result.conflicts === 0) {
      matching++
      if (matches.length < 5) matches.push({ row, reasons })
    } else {
      conflicts++
      if (nearMatches.length < 5) nearMatches.push({ row, reasons })
    }
  }
  return { matches, nearMatches, totals: { matching, conflicts } }
}

export function shortlist(profile: StudentProfile, rows: MatchOpportunity[], includeConflicts = false) {
  const result = buildStudentMatches(profile, rows)
  return includeConflicts ? result.nearMatches : result.matches
}

const educationLevels = [
  ['doctorate', /(?<!\p{L})(?:ph\.?\s?d|doctorate|doctoral degree|doctor of philosophy|doctorat|doctorado|doktorgrad)(?!\p{L})|博士(?!后)/iu],
  ['master', /(?<!\p{L})(?:master(?:'s)?(?=\s*(?:$|(?:in|of|degree|en|de)\b|[|,;(]))|m\.?\s?(?:sc|eng|tech|com|ed|ba)|m\.\s?[as]\.?|ma\s+in|maestría|máster|masterabschluss|магистр(?:атура)?)(?!\p{L})|硕士/iu],
  ['bachelor', /(?<!\p{L})(?:bachelor(?:'s)?(?=\s*(?:$|(?:in|of|degree)\b|[|,;(]))|b\.?\s?(?:sc|eng|tech|com|ed|ba)|b\.\s?[as]\.?|ba\s+in|licence\s+(?:en|de|ès|professionnelle)|licenciatura|grado\s+en|bachelorabschluss|бакалавр(?:иат)?)(?!\p{L})|本科|学士/iu],
  ['secondary', /(?<!\p{L})(?:high school(?: diploma)?|baccalauréat|bachillerato|abitur)(?!\p{L})|高中/iu],
] as const

const educationHeading = /^(?:education(?:al background| and qualifications)?|academic (?:background|qualifications|history)|formation(?: académique)?|études|ausbildung|studium|formación(?: académica)?|educación|образование|教育(?:经历|背景)?|学习经历|学历背景)(?:\s*[:|]\s*|$)/iu
const otherHeading = /^(?:work(?: experience)?|(?:professional|research|teaching|employment|internship) experience|experience|employment(?: history)?|projects?|publications?|skills|languages?|references?|(?:career )?objectives?|awards?|certifications?|expérience(?: professionnelle)?|expériences professionnelles|compétences|langues|projets|berufserfahrung|kenntnisse|sprachen|projekte|experiencia(?: laboral| profesional)?|habilidades|idiomas|proyectos|опыт работы|навыки|языки|проекты|工作(?:经历|经验)|实习经历|项目经历|研究经历|获奖情况|技能|语言能力|自我评价|求职意向)(?:\s*[:|]\s*|$)/iu
const explicitEducation = /^(?:highest (?:completed )?(?:degree|qualification)|最高(?:学历|学位))\s*:\s*/iu
const degreeLabel = /^(?:degree|qualification|diplôme|título|abschluss|学位)\s*:\s*/iu
const personalAward = /^I (?:hold|(?:have )?(?:earned|obtained|graduated with))\s+(?:an?\s+)?/iu
const unfinished = /\b(?:expected|anticipated|pursuing|pursue|candidates?|students?|ongoing|present|currently|in progress|incomplete|withdrawn|withdraw|dropped out|dropout|pending|awaiting|not yet|not (?:completed|awarded|graduated|earned|received|obtained)|did(?: not|n't) (?:graduate|complete|earn|receive|obtain)|never (?:graduated|completed|earned|received|obtained)|no (?:degree|diploma)|to be (?:awarded|conferred|completed)|coursework completed|completed (?:all )?(?:coursework|credits)|applying|seeking|prerequisites?|requirements?|mentored|advised|supervised|first year of|master\s+1)\b|en cours|prév[ue]e?|non obtenu|non diplômé|en curso|previst[oa]|pendiente|incomplet[oa]|no graduad[oa]|sin titulación|voraussichtlich|nicht abgeschlossen|abgebrochen|обучаюсь|в процессе|не окончил|без диплома|预计|预期|在读|在学|至今|尚未|未(?:能|曾)?(?:取得|获得|毕业|完成)|肄业|退学|申请|拟攻读|导师/iu
const completed = /(?<!\p{L})(?:graduated|diplômée?|diplôme obtenu|graduad[oa]|titulad[oa]|título obtenido|abgeschlossen|verliehen|диплом получен|окончил[аи]?)(?!\p{L})|已毕业|毕业于|获(?:得)?(?:学士|硕士|博士)学位|毕业(?:$|[\s,(，。])/iu
// A bare award verb must be followed by its date or the end of the entry.
// In particular, "awarded a scholarship" does not complete the degree.
const datedCompletion = /\b(?:awarded|conferred|earned|obtained|completed)(?=\s*[-:|,;.)]?\s*$|\s+(?:(?:in|on)\s+)?(?:(?:jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|jun(?:e)?|jul(?:y)?|aug(?:ust)?|sep(?:t(?:ember)?)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)\.?\s+)?(?:19|20)\d{2}(?!\d))/iu
const awardDate = /(?:graduation(?: date)?|date of graduation|date d'obtention|fecha de graduación|abschlussdatum|дата окончания|毕业(?:时间|日期))\s*:?\s*/iu
const continuationLead = /^[|(\[\s–—-]*/u
const dateRange = /\b(?<startYear>(?:19|20)\d{2})(?:[./-]\d{1,2})?(?:年(?:\d{1,2}月)?)?\s*(?:[-–—~至]|to)\s*(?:(?<endMonthName>[\p{L}]{3,9})(?:\.\s*|\s+))?(?<endYear>(?:19|20)\d{2})(?!\d)(?:[./-](?<endMonthNumber>\d{1,2})(?!\d)|年(?:(?<endMonthChinese>\d{1,2})月)?)?/iu
const calendarMonths = [
  /^jan(?:uary)?$/iu, /^feb(?:ruary)?$/iu, /^mar(?:ch)?$/iu, /^apr(?:il)?$/iu, /^may$/iu, /^jun(?:e)?$/iu,
  /^jul(?:y)?$/iu, /^aug(?:ust)?$/iu, /^sep(?:t(?:ember)?)?$/iu, /^oct(?:ober)?$/iu, /^nov(?:ember)?$/iu, /^dec(?:ember)?$/iu,
]

function rangeEnd(detail: string) {
  const range = detail.match(dateRange)?.groups
  if (!range || Number(range.startYear) > Number(range.endYear)) return null
  const monthName = range.endMonthName
  const month = monthName ? calendarMonths.findIndex(pattern => pattern.test(monthName)) + 1
    : Number(range.endMonthNumber ?? range.endMonthChinese ?? 0)
  return { year: Number(range.endYear), month: month >= 1 && month <= 12 ? month : undefined }
}

function statusContinuation(line: string) {
  const text = line.replace(continuationLead, '').replace(/^(?:(?:degree )?status\s*:\s*|still\s+)/iu, '')
  if (educationLevels.some(([, pattern]) => pattern.test(text))) return ''
  const starts = (pattern: RegExp) => text.search(pattern) === 0
  return starts(unfinished) || starts(completed) || starts(datedCompletion) || starts(awardDate)
    || /^(?:[\p{L}.]{3,15}\s+)?(?:19|20)\d{2}(?!\d)/u.test(text) ? text : ''
}

function educationInCV(lines: string[], year: number, month?: number) {
  let section: 'education' | 'other' | undefined
  const completedLevels = new Set<string>()
  const labelledLevels = new Set<string>()
  for (const [i, raw] of lines.entries()) {
    if (educationHeading.test(raw)) section = 'education'
    if (otherHeading.test(raw)) section = 'other'
    const body = raw.replace(educationHeading, '')
    const labelled = explicitEducation.test(body)
    if (!body || (!labelled && section === 'other')) continue
    const entry = body.replace(explicitEducation, '').replace(degreeLabel, '').replace(personalAward, '')
    const found = educationLevels.filter(([, pattern]) => pattern.test(entry))
    if (found.length !== 1) continue
    const [level, pattern] = found[0]
    // Require a degree entry at the start of an unlabelled line, and a clear
    // completion status. A past attendance period alone is weaker evidence.
    if (!labelled && !section && entry.search(pattern) !== 0) continue
    const continuation = statusContinuation(lines[i + 1] ?? '')
    const detail = continuation ? entry + ' ' + continuation : entry
    const years = [...detail.matchAll(/(?<!\d)(?:19|20)\d{2}(?!\d)/gu)].map(match => Number(match[0]))
    const end = rangeEnd(detail)
    const endMonthDifference = end?.year === year && end.month !== undefined && month !== undefined ? end.month - month : 0
    if (unfinished.test(body) || unfinished.test(detail) || years.some(value => value > year)
      || endMonthDifference > 0) continue
    if (labelled) {
      labelledLevels.add(level)
      continue
    }
    // When only a month is stated, wait until that month has ended.
    const ended = end && (end.year < year || endMonthDifference < 0)
    const pastAward = awardDate.test(detail) && years.length > 0 && years.at(-1)! < year
    if (completed.test(detail) || datedCompletion.test(detail) || personalAward.test(body) || pastAward || (section === 'education' && ended)) completedLevels.add(level)
  }
  if (labelledLevels.size > 1) return undefined
  if (labelledLevels.size === 1) return labelledLevels.values().next().value
  return educationLevels.find(([level]) => completedLevels.has(level))?.[0]
}

/** Only editable suggestions leave the parser. Exams and salary do not establish study preferences. */
export function cvSuggestions(text: string, asOf: Date | number = new Date()): Partial<StudentProfile> {
  text = text.normalize('NFKC').replace(/[’‘]/gu, "'")
  const fields: Partial<StudentProfile> = {}
  const lines = text.split(/\r\n|[\r\n\f]/u).map(line => line.trim().replace(/^[•●▪◦·]\s*|^[-–—]\s+/u, ''))
  const education = typeof asOf === 'number' ? educationInCV(lines, asOf)
    : educationInCV(lines, asOf.getUTCFullYear(), asOf.getUTCMonth() + 1)
  if (education) fields.education = education
  const languages = new Set(lines.flatMap(line => {
    const value = /^(?:preferred (?:teaching language|language of instruction)|意向授课语言)\s*:\s*(english|chinese|英语|中文|汉语)[.!。]?$/iu.exec(line)?.[1].toLowerCase()
    return value ? [value === 'english' || value === '英语' ? 'English' : 'Chinese'] : []
  }))
  if (languages.size === 1) fields.language = languages.values().next().value
  return fields
}
