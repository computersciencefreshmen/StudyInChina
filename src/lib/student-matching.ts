import type { ApplicationState } from './data/admission'

export type StudentProfile = {
  education: string
  language: string
  budget: string
  intake: string
  degree?: string
  field?: string
  inProgressLevel?: '' | 'secondary' | 'bachelor' | 'master' | 'doctorate'
  expectedGraduation?: string
  languageScores?: string[]
  focusKeywords?: string[]
}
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
  materials?: MatchSignal<string[]>
  applicationFee?: MatchSignal<number>
  tuitionPeriod?: string
  verifiedAt?: string
  qsRank?: number
  bestRank?: number
  bestRankSystem?: 'qs' | 'the' | 'usnews' | 'arwu'
  verificationTier?: 'verified' | 'partial_official' | 'collected_third_party'
  needsRefresh?: boolean
  evidenceLabel?: string
  sourceUrl?: string
}
export type MatchReasonKey = 'education' | 'language' | 'budget' | 'intake' | 'degree' | 'field' | 'languageProof'
export type MatchReason = { key: MatchReasonKey; state: 'met' | 'conflict' | 'unknown'; url?: string; detail?: string }

type EducationPrerequisite = {
  level: 'secondary' | 'bachelor' | 'master'
  orAbove: boolean
  acceptsExpectedGraduation: boolean
}

const substituteExperience = /\bor equivalent\b|equivalent\s+(?:academic|work|professional|working|relevant)?\s*(?:qualification|degree|diploma|experience)|work experience|同等学[历力]|同等工作经[验历]|相关工作经[验历]/iu
const languageExemptionClause = /\bno\s+(?:toefl|ielts|hsk)\b|exempt|waiv|native speaker|first language|taught in (?:english|chinese)|免交|免试|免考|母语/iu
const expectedGradCue = /应届毕业生.{0,30}(?:预毕业证明|预计毕业证明)|(?:预毕业证明|预计毕业证明).{0,25}入学前|final-year students?.{0,35}expected graduation|certificate of expected graduation|prospective graduate|pending certificate.{0,30}expected graduation/iu

const prereqPatterns: Array<{
  level: 'secondary' | 'bachelor' | 'master'
  pattern: RegExp
  orAbove: RegExp
}> = [
  {
    level: 'master',
    pattern: /(?:(?:hold|have|obtain|possess|with|require[ds]?|must have|at least)\s+(?:a\s+)?master'?s\s+degree|^master'?s\s+degree(?: is required)?$|须具有硕士学位|具有硕士(?:研究生)?(?:毕业|及以上)?(?:学历|学位)|硕士(?:学位|毕业)(?:及以上)?)/iu,
    orAbove: /(?:at least\s+(?:a\s+)?master|master'?s\s+degree\s+or\s+(?:above|higher)|硕士(?:毕业|学位)?及以上|硕士以上)/iu,
  },
  {
    level: 'bachelor',
    pattern: /(?:(?:hold|have|obtain|possess|with|require[ds]?|must have|at least)\s+(?:a\s+)?bachelor'?s\s+degree|^bachelor'?s\s+degree(?: is required)?$|\ba\s+bachelor'?s\s+degree\b|须具有学士学位|具有(?:大学)?(?:本科|学士)(?:毕业|及以上)?(?:学历|学位)|(?:本科毕业|学士学位)(?:及以上)?)/iu,
    orAbove: /(?:at least\s+(?:a\s+)?bachelor|bachelor'?s\s+degree\s+or\s+(?:above|higher)|(?:本科|学士)(?:毕业|学位)?及以上|(?:本科|学士)以上)/iu,
  },
  {
    level: 'secondary',
    pattern: /(?:(?:hold|have|obtain|possess|with|require[ds]?|must have|at least)\s+(?:a\s+)?high school diploma|^high school diploma(?: is required)?$|高中毕业(?:证书|及以上|或具有同等学历)?|高级中等教育(?:毕业|学历)|高中学历)/iu,
    orAbove: /(?:at least\s+(?:a\s+)?high school diploma|high school diploma\s+or\s+(?:above|higher)|高中毕业及以上|高中及以上|高中以上)/iu,
  },
]

/** Match explicit academic credentials across single- or multi-clause official eligibility rules. */
export function parseEducationPrerequisite(clauses: string[]): EducationPrerequisite | null {
  if (!clauses.length) return null
  if (clauses.some(clause => substituteExperience.test(clause))) return null
  const matched = new Map<'secondary' | 'bachelor' | 'master', boolean>()
  const acceptsExpectedGraduation = clauses.some(clause => expectedGradCue.test(clause))
  for (const raw of clauses) {
    const text = raw.trim().replace(/[.’。]/gu, c => c === '’' ? "'" : '')
    if (!text || languageExemptionClause.test(text)) continue
    for (const rule of prereqPatterns) {
      if (rule.pattern.test(text)) {
        const prev = matched.get(rule.level) ?? false
        matched.set(rule.level, prev || rule.orAbove.test(text))
      }
    }
  }
  if (matched.size !== 1) return null
  const [[level, orAbove]] = [...matched.entries()]
  return { level, orAbove, acceptsExpectedGraduation }
}

const chineseDigit: Record<string, number> = { 一: 1, 二: 2, 三: 3, 四: 4, 五: 5, 六: 6, 七: 7, 八: 8, 九: 9 }
const subscoreCue = /\beach component\b|\bsub-?scores?\b|\beach section\b|\bno (?:band|section|component) (?:below|less)\b|reading,\s*listening|单项|单科|各科/iu

type ParsedScore = { test: 'IELTS' | 'TOEFL' | 'HSK' | 'Duolingo'; value: number; hskLevel?: number }

function parseStudentScores(scores: readonly string[]): ParsedScore[] {
  const out: ParsedScore[] = []
  for (const raw of scores) {
    const text = raw.normalize('NFKC').trim()
    const ielts = /^IELTS\s+(\d(?:\.\d)?)$/iu.exec(text)
    if (ielts) { out.push({ test: 'IELTS', value: Number(ielts[1]) }); continue }
    const toefl = /^TOEFL\s+(\d{2,3})$/iu.exec(text)
    if (toefl) { out.push({ test: 'TOEFL', value: Number(toefl[1]) }); continue }
    const hsk = /^HSK\s+([1-9])(?:\s*\((\d{2,3})\))?$/iu.exec(text)
    if (hsk) { out.push({ test: 'HSK', hskLevel: Number(hsk[1]), value: hsk[2] ? Number(hsk[2]) : 0 }); continue }
    const det = /^Duolingo\s+(\d{2,3})$/iu.exec(text)
    if (det) { out.push({ test: 'Duolingo', value: Number(det[1]) }); continue }
  }
  return out
}

export function evaluateLanguageProof(studentScores: readonly string[], conditions: readonly string[]): 'met' | 'conflict' | 'unknown' {
  const scores = parseStudentScores(studentScores)
  if (!scores.length || !conditions.length) return 'unknown'
  const joined = conditions.join('\n').normalize('NFKC')
  const hasSubscore = subscoreCue.test(joined)
  const hasExemption = languageExemptionClause.test(joined)

  const reqs: Array<{ test: ParsedScore['test']; min: number; hskLevel?: number }> = []
  for (const m of joined.matchAll(/\bIELTS(?:\s+Academic)?[^\d\n]{0,24}(\d(?:\.\d)?)\b/giu)) {
    const min = Number(m[1])
    if (min >= 4 && min <= 9) reqs.push({ test: 'IELTS', min })
  }
  for (const m of joined.matchAll(/\bTOEFL(?:\s+iBT)?[^\d\n]{0,24}(\d{2,3})\b/giu)) {
    const min = Number(m[1])
    if (min >= 50 && min <= 120) reqs.push({ test: 'TOEFL', min })
  }
  for (const m of joined.matchAll(/\bHSK\s*(?:Level\s*)?([1-9一二三四五六])(?:\s*级)?(?:[^\d\n]{0,22}(\d{2,3})\s*(?:分|or above|及以上)?)?/giu)) {
    const hskLevel = chineseDigit[m[1]] ?? Number(m[1])
    const pts = m[2] ? Number(m[2]) : 0
    reqs.push({ test: 'HSK', hskLevel, min: pts >= 100 && pts <= 300 ? pts : 0 })
  }
  for (const m of joined.matchAll(/\b(?:Duolingo(?:\s+English\s+Test)?|DET)[^\d\n]{0,24}(\d{2,3})\b/giu)) {
    const min = Number(m[1])
    if (min >= 60 && min <= 160) reqs.push({ test: 'Duolingo', min })
  }
  if (!reqs.length) return 'unknown'

  let anyRelevant = false
  let anyMet = false
  let anyBelow = false
  for (const score of scores) {
    const matchingReqs = reqs.filter(req => req.test === score.test)
    if (!matchingReqs.length) continue
    anyRelevant = true
    const meetsAny = matchingReqs.some(req => {
      if (score.test === 'HSK') {
        if ((score.hskLevel ?? 0) > (req.hskLevel ?? 0)) return true
        if ((score.hskLevel ?? 0) < (req.hskLevel ?? 0)) return false
        return req.min === 0 || (score.value > 0 && score.value >= req.min)
      }
      return score.value >= req.min
    })
    if (meetsAny) anyMet = true
    else {
      const strictlyBelow = matchingReqs.every(req => {
        if (score.test === 'HSK') {
          if ((score.hskLevel ?? 0) < (req.hskLevel ?? 0)) return true
          return (score.hskLevel ?? 0) === (req.hskLevel ?? 0) && req.min > 0 && score.value > 0 && score.value < req.min
        }
        return score.value < req.min
      })
      if (strictlyBelow) anyBelow = true
    }
  }
  if (anyMet) return hasSubscore ? 'unknown' : 'met'
  if (anyRelevant && anyBelow && !hasExemption) return 'conflict'
  return 'unknown'
}

export function matchesTeachingLanguage(programLanguages: readonly string[], requestedLanguage: string): boolean {
  return programLanguages.includes(requestedLanguage)
    || ((requestedLanguage === 'English' || requestedLanguage === 'Chinese') && programLanguages.includes('Bilingual'))
}

export function matchOpportunity(profile: StudentProfile, row: MatchOpportunity): MatchReason[] {
  const reasons: MatchReason[] = []
  const add = (key: MatchReasonKey, matched: boolean | null, url?: string, detail?: string) => {
    reasons.push({ key, state: matched === null ? 'unknown' : matched ? 'met' : 'conflict', ...(url ? { url } : {}), ...(detail ? { detail } : {}) })
  }
  const prerequisite = row.education && parseEducationPrerequisite(row.education.value)
  const acceptsExpected = Boolean(row.education?.value.some(clause => expectedGradCue.test(clause)))
  if (profile.education) {
    const studentIdx = ['secondary', 'bachelor', 'master', 'doctorate'].indexOf(profile.education)
    const reqIdx = prerequisite ? ['secondary', 'bachelor', 'master'].indexOf(prerequisite.level) : -1
    let state: boolean | null = null
    if (prerequisite && reqIdx >= 0 && studentIdx >= 0) {
      if (studentIdx === reqIdx) state = true
      else if (studentIdx < reqIdx) {
        state = profile.inProgressLevel === prerequisite.level && prerequisite.acceptsExpectedGraduation ? null : false
      } else {
        state = prerequisite.orAbove ? true : null
      }
    }
    add('education', state, row.education?.url, acceptsExpected ? 'expected-graduation-accepted' : undefined)
  } else if (profile.inProgressLevel && (prerequisite?.acceptsExpectedGraduation || acceptsExpected)) {
    if (!prerequisite || profile.inProgressLevel === prerequisite.level) {
      add('education', null, row.education?.url, 'expected-graduation-accepted')
    }
  }
  if (profile.language) {
    add(
      'language',
      row.language ? matchesTeachingLanguage(row.language.value, profile.language) : null,
      row.language?.url,
    )
  }
  if (profile.budget) add('budget', !row.budget || !/^\d{1,9}$/.test(profile.budget) ? null : row.budget.value <= Number(profile.budget), row.budget?.url)
  if (profile.intake) add('intake', row.intake ? row.intake.value === profile.intake : null, row.intake?.url)
  if (profile.degree) add('degree', row.degree ? row.degree.value === profile.degree : null, row.degree?.url)
  if (profile.field) add('field', row.field ? row.field.value === profile.field : null, row.field?.url)
  if (profile.languageScores?.length && row.languageConditions?.value.length) {
    const langState = evaluateLanguageProof(profile.languageScores, row.languageConditions.value)
    add('languageProof', langState === 'met' ? true : langState === 'conflict' ? false : null, row.languageConditions.url)
  }
  return reasons
}

const MAX_GROUP_RESULTS = 24
const MAX_VERIFY_RESULTS = 48
const MAX_VERIFY_COLLECTED_RESERVED = 16
const MAX_NEAR_RESULTS = 10

export function opportunityCompleteness(row: MatchOpportunity) {
  let score = 0
  if (row.deadline?.value) score++
  if (row.budget?.value != null) score++
  if (row.materials?.value.length) score++
  if (row.languageConditions?.value.length) score++
  if (row.applicationFee?.value != null || row.applicationUrl) score++
  return score
}

function universityStandingBonus(rank?: number) {
  if (!rank || rank <= 0) return 0
  if (rank <= 100) return 6
  if (rank <= 300) return 4
  if (rank <= 600) return 3
  if (rank <= 1000) return 2
  return 1
}

export function focusKeywordScore(row: MatchOpportunity, focusKeywords?: readonly string[]) {
  if (!focusKeywords?.length) return 0
  const haystack = `${row.name} ${row.slug.replace(/-/gu, ' ')}`.toLowerCase()
  let hits = 0
  for (const raw of focusKeywords) {
    const keyword = raw.trim().toLowerCase()
    if (keyword.length < 2) continue
    if (haystack.includes(keyword)) hits += keyword.includes(' ') || keyword.length >= 6 ? 2 : 1
  }
  return hits
}

/** Interleaves ranked opportunities across distinct universities using multi-pass round-robin. */
export function diversifyTop<T extends { row: MatchOpportunity }>(items: T[]): T[] {
  if (items.length <= 2) return items
  const buckets = new Map<string, T[]>()
  for (const item of items) {
    const bucket = buckets.get(item.row.university)
    if (bucket) bucket.push(item)
    else buckets.set(item.row.university, [item])
  }
  const interleaved: T[] = []
  let round = 0
  while (interleaved.length < items.length) {
    let addedInRound = false
    for (const bucket of buckets.values()) {
      if (round < bucket.length) {
        interleaved.push(bucket[round]!)
        addedInRound = true
      }
    }
    if (!addedInRound) break
    round++
  }
  return interleaved
}

/** Selects up to `limit` items while capping any single university in collapsed previews. */
export function selectDiversePreview<T extends { row: MatchOpportunity }>(
  items: T[],
  limit = 5,
  maxPerUniversity = 2,
): T[] {
  const counts = new Map<string, number>()
  const picked: T[] = []
  for (const item of items) {
    if (picked.length >= limit) break
    const count = counts.get(item.row.university) ?? 0
    if (count >= maxPerUniversity) continue
    counts.set(item.row.university, count + 1)
    picked.push(item)
  }
  return picked
}

export function buildStudentMatches(profile: StudentProfile, rows: MatchOpportunity[]) {
  const isVerified = (row: MatchOpportunity) => (!row.verificationTier || row.verificationTier === 'verified') && !row.needsRefresh
  const tierOrder = (row: MatchOpportunity) => isVerified(row) ? 0 : row.verificationTier === 'partial_official' ? 1 : 2
  const readiness = (row: MatchOpportunity) => row.applicationState === 'open' || row.applicationState === 'rolling' ? 0
    : row.applicationState === 'upcoming' ? 1 : 2
  const ranked = rows.filter(row => row.applicationState !== 'closed' && row.applicationState !== 'previous-cycle')
    .map(row => {
      const reasons = matchOpportunity(profile, row)
      const met = reasons.filter(reason => reason.state === 'met').length
      const unknown = reasons.filter(reason => reason.state === 'unknown').length
      const conflicts = reasons.filter(reason => reason.state === 'conflict').length
      const focus = focusKeywordScore(row, profile.focusKeywords)
      const quality = opportunityCompleteness(row) * 2 + universityStandingBonus(row.bestRank ?? row.qsRank)
      return { row, reasons, met, unknown, conflicts, focus, quality }
    })
    .sort((a, b) => a.conflicts - b.conflicts
      || (a.unknown === 0 && isVerified(a.row) ? 0 : 1) - (b.unknown === 0 && isVerified(b.row) ? 0 : 1)
      || (isVerified(a.row) ? 0 : 1) - (isVerified(b.row) ? 0 : 1)
      || b.met - a.met
      || a.unknown - b.unknown
      || b.focus - a.focus
      || tierOrder(a.row) - tierOrder(b.row)
      || readiness(a.row) - readiness(b.row)
      || b.quality - a.quality
      || (a.row.bestRank ?? a.row.qsRank ?? 999_999) - (b.row.bestRank ?? b.row.qsRank ?? 999_999)
      || a.row.name.localeCompare(b.row.name) || a.row.cycleId.localeCompare(b.row.cycleId))
  const selected = new Set<string>()
  const rawConfirmed: Array<{ row: MatchOpportunity; reasons: MatchReason[] }> = []
  const verifyCandidates: typeof rawConfirmed = []
  const verifyOther: number[] = []
  const verifyPartialOfficial: number[] = []
  const verifyCollected: number[] = []
  const nearMatches: typeof rawConfirmed = []
  let confirmed = 0
  let needsVerificationCount = 0
  let conflicts = 0
  for (const result of ranked) {
    const { row, reasons } = result
    if ((!result.met && !result.conflicts) || selected.has(row.id)) continue
    selected.add(row.id)
    if (result.conflicts === 0) {
      if (result.unknown === 0 && isVerified(row)) {
        confirmed++
        if (rawConfirmed.length < MAX_GROUP_RESULTS) rawConfirmed.push({ row, reasons })
      } else {
        needsVerificationCount++
        const idx = verifyCandidates.length
        verifyCandidates.push({ row, reasons })
        if (row.verificationTier === 'partial_official') verifyPartialOfficial.push(idx)
        else if (row.verificationTier === 'collected_third_party') verifyCollected.push(idx)
        else verifyOther.push(idx)
      }
    } else {
      conflicts++
      if (nearMatches.length < MAX_NEAR_RESULTS) nearMatches.push({ row, reasons })
    }
  }
  const chosenVerifyIndices = new Set<number>()
  for (const idx of verifyOther) {
    if (chosenVerifyIndices.size >= MAX_VERIFY_RESULTS) break
    chosenVerifyIndices.add(idx)
  }
  const remainingVerifySlots = MAX_VERIFY_RESULTS - chosenVerifyIndices.size
  if (remainingVerifySlots > 0) {
    const collectedReserve = verifyPartialOfficial.length > 0 && verifyCollected.length > 0
      ? Math.min(MAX_VERIFY_COLLECTED_RESERVED, verifyCollected.length, remainingVerifySlots)
      : 0
    const partialTake = Math.min(verifyPartialOfficial.length, remainingVerifySlots - collectedReserve)
    const collectedTake = Math.min(verifyCollected.length, remainingVerifySlots - partialTake)
    for (let i = 0; i < partialTake; i++) chosenVerifyIndices.add(verifyPartialOfficial[i]!)
    for (let i = 0; i < collectedTake; i++) chosenVerifyIndices.add(verifyCollected[i]!)
  }
  const rawVerify = verifyCandidates.filter((_, idx) => chosenVerifyIndices.has(idx))
  const confirmedMatches = diversifyTop(rawConfirmed)
  const needsVerification = diversifyTop(rawVerify)
  const matches = [...confirmedMatches, ...needsVerification].slice(0, 5)
  const matching = confirmed + needsVerificationCount
  return {
    matches,
    confirmedMatches,
    needsVerification,
    nearMatches,
    totals: { matching, confirmed, needsVerification: needsVerificationCount, conflicts },
  }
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

type EducationLevel = typeof educationLevels[number][0]

export type CvAcademicSummary = {
  completedEducation?: EducationLevel
  inProgressEducation?: { level: EducationLevel; expectedYear?: number; expectedMonth?: number }
  ambiguousEducation: boolean
  language?: 'English' | 'Chinese'
  languageScores: string[]
}

const discontinued = /\b(?:withdrawn|withdraw|dropped out|dropout|not (?:completed|awarded|graduated|earned|received|obtained)|did(?: not|n't) (?:graduate|complete|earn|receive|obtain)|never (?:graduated|completed|earned|received|obtained)|no (?:degree|diploma)|applying|seeking|prerequisites?|requirements?|mentored|advised|supervised)\b|non obtenu|non diplômé|no graduad[oa]|sin titulación|nicht abgeschlossen|abgebrochen|не окончил|без диплома|肄业|退学|申请|拟攻读|导师/iu

function inspectEducationInCV(lines: string[], year: number, month?: number) {
  let section: 'education' | 'other' | undefined
  const completedLevels = new Set<EducationLevel>()
  const labelledLevels = new Set<EducationLevel>()
  const inProgressLevels = new Map<EducationLevel, { expectedYear?: number; expectedMonth?: number }>()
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
    const futureDate = years.some(value => value > year) || endMonthDifference > 0
    if (unfinished.test(body) || unfinished.test(detail) || futureDate) {
      if (!discontinued.test(body) && !discontinued.test(detail)) {
        const expectedYear = end && (end.year > year || endMonthDifference > 0)
          ? end.year
          : years.filter(value => value >= year).at(-1)
        const expectedMonth = end && expectedYear === end.year ? end.month : undefined
        const existing = inProgressLevels.get(level)
        if (!inProgressLevels.has(level) || (expectedYear && (!existing?.expectedYear || expectedYear > existing.expectedYear))) {
          inProgressLevels.set(level, { ...(expectedYear ? { expectedYear } : {}), ...(expectedMonth ? { expectedMonth } : {}) })
        }
      }
      continue
    }
    if (labelled) {
      labelledLevels.add(level)
      continue
    }
    // When only a month is stated, wait until that month has ended.
    const ended = end && (end.year < year || endMonthDifference < 0)
    const pastAward = awardDate.test(detail) && years.length > 0 && years.at(-1)! < year
    if (completed.test(detail) || datedCompletion.test(detail) || personalAward.test(body) || pastAward || (section === 'education' && ended)) completedLevels.add(level)
  }
  const ambiguousEducation = labelledLevels.size > 1
  const completedEducation: EducationLevel | undefined = ambiguousEducation
    ? undefined
    : labelledLevels.size === 1
      ? labelledLevels.values().next().value
      : educationLevels.find(([level]) => completedLevels.has(level))?.[0]
  const highestInProgress = educationLevels.find(([level]) => inProgressLevels.has(level))?.[0]
  const inProgressMeta = highestInProgress ? inProgressLevels.get(highestInProgress) : undefined
  const inProgressEducation = highestInProgress && highestInProgress !== completedEducation
    ? { level: highestInProgress, ...inProgressMeta }
    : undefined
  return { completedEducation, inProgressEducation, ambiguousEducation }
}

function extractLanguageScores(text: string): string[] {
  const scores: string[] = []
  const seen = new Set<string>()
  const push = (label: string) => {
    const key = label.toLowerCase()
    if (!seen.has(key) && scores.length < 4) { seen.add(key); scores.push(label) }
  }
  for (const match of text.matchAll(/(?:\bIELTS(?:\s+Academic)?|雅思)\s*[:：]?\s*(\d(?:\.\d)?)\b/giu)) {
    const score = Number(match[1])
    if (score >= 1 && score <= 9) push(`IELTS ${match[1]}`)
  }
  for (const match of text.matchAll(/(?:\bTOEFL(?:\s+iBT)?|托福)\s*[:：]?\s*(\d{2,3})\b/giu)) {
    const score = Number(match[1])
    if (score >= 30 && score <= 120) push(`TOEFL ${match[1]}`)
  }
  for (const match of text.matchAll(/\bHSK\s*(?:Level\s*)?([1-9])(?:\s*级)?(?:\s*[:：(（]?\s*(\d{2,3})\s*(?:分|[)）])?)?/giu)) {
    const pts = match[2] ? Number(match[2]) : 0
    push(pts >= 100 && pts <= 300 ? `HSK ${match[1]} (${pts})` : `HSK ${match[1]}`)
  }
  for (const match of text.matchAll(/\b(?:Duolingo(?:\s+English\s+Test)?|DET)\s*[:：]?\s*(\d{2,3})\b/giu)) {
    const score = Number(match[1])
    if (score >= 50 && score <= 160) push(`Duolingo ${match[1]}`)
  }
  return scores
}

/** Structured on-device academic summary separating completed vs in-progress degrees and verbatim language scores. */
export function cvAcademicSummary(text: string, asOf: Date | number = new Date()): CvAcademicSummary {
  const normalized = text.normalize('NFKC').replace(/[’‘]/gu, "'")
  const lines = normalized.split(/\r\n|[\r\n\f]/u).map(line => line.trim().replace(/^[•●▪◦·]\s*|^[-–—]\s+/u, ''))
  const edu = typeof asOf === 'number'
    ? inspectEducationInCV(lines, asOf)
    : inspectEducationInCV(lines, asOf.getUTCFullYear(), asOf.getUTCMonth() + 1)
  const languages = new Set<'English' | 'Chinese'>(lines.flatMap(line => {
    const value = /^(?:preferred (?:teaching language|language of instruction)|意向授课语言)\s*:\s*(english|chinese|英语|中文|汉语)[.!。]?$/iu.exec(line)?.[1].toLowerCase()
    return value ? [value === 'english' || value === '英语' ? 'English' : 'Chinese'] : []
  }))
  return {
    ...(edu.completedEducation ? { completedEducation: edu.completedEducation } : {}),
    ...(edu.inProgressEducation ? { inProgressEducation: edu.inProgressEducation } : {}),
    ambiguousEducation: edu.ambiguousEducation,
    ...(languages.size === 1 ? { language: languages.values().next().value } : {}),
    languageScores: extractLanguageScores(normalized),
  }
}

/** Only editable suggestions leave the parser. Exams and salary do not establish study preferences. */
export function cvSuggestions(text: string, asOf: Date | number = new Date()): Partial<StudentProfile> {
  const summary = cvAcademicSummary(text, asOf)
  const fields: Partial<StudentProfile> = {}
  if (summary.completedEducation) fields.education = summary.completedEducation
  if (summary.language) fields.language = summary.language
  return fields
}
