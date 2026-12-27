import type { ApplicationState } from './data/admission'

export type ApplicantTier = 'standard' | 'strong' | 'distinguished'

export type ApplicantProfileSignals = {
  applicantTier: ApplicantTier
  score: number
  indicators: string[]
  intendedDegree?: 'bachelor' | 'master' | 'doctorate'
}

export type MatchWhyTag =
  | 'rank-top50'
  | 'rank-top100'
  | 'rank-top200'
  | 'prestige-fit'
  | 'field-match'
  | 'degree-match'
  | 'language-match'
  | 'focus-match'
  | 'score-met'

export type MatchVerifyTag =
  | 'official-check'
  | 'third-party-source'
  | 'education-check'
  | 'language-check'
  | 'intake-check'
  | 'field-adjacent'
  | 'deadline-check'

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
  applicantTier?: ApplicantTier
}
export type MatchSignal<T> = { value: T; url: string } | null
export type MatchOpportunity = {
  universitySlug?: string
  id: string; slug: string; cycleId: string; name: string; university: string; year: string; track: string; round: string
  education: MatchSignal<string[]>; language: MatchSignal<string[]>; budget: MatchSignal<number>; intake: MatchSignal<string>
  // Derived once from the same evidence in a supported source language, independent of display locale.
  educationRule?: EducationPrerequisite | null
  subjectName?: string
  faculty?: string
  // Context only. Reference prices and stepped fees never count as a flat annual budget.
  tuitionNote?: MatchSignal<string>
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
export type StudentMatchEntry = {
  row: MatchOpportunity
  reasons: MatchReason[]
  whyTags?: MatchWhyTag[]
  verifyTags?: MatchVerifyTag[]
  isSoftFallback?: boolean
}

type EducationPrerequisite = {
  level: 'secondary' | 'bachelor' | 'master'
  orAbove: boolean
  acceptsExpectedGraduation: boolean
}

const substituteExperience = /\bor equivalent\b(?!\s+(?:Chinese|English|language)\s+proficiency)|equivalent\s+(?:academic|work|professional|working|relevant)?\s*(?:qualification|degree|diploma|experience)|work experience|同等学[历力]|同等工作经[验历]|相关工作经[验历]/iu
const languageExemptionClause = /\bno\s+(?:toefl|ielts|hsk)\b|exempt|waiv|native speaker|first language|taught in (?:english|chinese)|免交|免试|免考|母语/iu
const expectedGradCue = /应届(?:硕士|高中)?毕业生.{0,30}(?:预毕业证明|预计毕业证明|可申请)|(?:预毕业证明|预计毕业证明).{0,25}入学前|final-year students?.{0,35}expected graduation|certificate of expected graduation|prospective graduate|pending certificate.{0,30}expected graduation|graduating master['’]?s students? may apply|students in their final year of high school may apply|or be in their final year of high school/iu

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
const subscoreCue = /\b(?:each|every) (?:band|component|section|element)\b|\bsub-?scores?\b|\bno (?:band|section|component) (?:below|less)\b|reading,\s*listening|单项|单科|各科/iu

type ParsedScore = { test: 'IELTS' | 'TOEFL' | 'HSK' | 'Duolingo'; value: number; hskLevel?: number }

// A component minimum may belong to one of several alternative exams. If
// the condition doesn't clearly name a single exam, keep it unresolved.
function subscoreApplies(text: string, test: ParsedScore['test']) {
  return text.split(/\n|,\s*(?=(?:IELTS|TOEFL|HSK|Duolingo|DET)\b)/iu).some(clause => {
    if (!subscoreCue.test(clause)) return false
    const exams = new Set((clause.match(/\b(?:IELTS|TOEFL|HSK|Duolingo|DET)\b/giu) ?? [])
      .map(label => label.toUpperCase() === 'DET' ? 'DUOLINGO' : label.toUpperCase()))
    return exams.size !== 1 || exams.has(test.toUpperCase())
  })
}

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

  const reqs: Array<{ test: ParsedScore['test']; min: number; hskLevel?: number; exclusive?: boolean }> = []
  // "Above 6" and ">6" exclude 6. "6 or above", "≥6" and ">=6" include it.
  const exclusive = (match: RegExpMatchArray) => /(?:>|above\b|exceeds?\b|greater than\b|more than\b|高于|超过)\s*$/iu.test(match[0].slice(0, -match[1].length))
  for (const m of joined.matchAll(/\bIELTS(?:\s+Academic)?[^\d\n]{0,24}(\d(?:\.\d)?)\b/giu)) {
    const min = Number(m[1])
    if (min >= 4 && min <= 9) reqs.push({ test: 'IELTS', min, exclusive: exclusive(m) })
  }
  for (const m of joined.matchAll(/\bTOEFL(?:\s+iBT)?[^\d\n]{0,24}(\d{2,3})\b/giu)) {
    const min = Number(m[1])
    if (min >= 50 && min <= 120) reqs.push({ test: 'TOEFL', min, exclusive: exclusive(m) })
  }
  for (const m of joined.matchAll(/\bHSK\s*(?:Level\s*)?([1-9一二三四五六])(?:\s*级)?(?:[^\d\n]{0,22}(\d{2,3})\s*(?:分|or above|及以上)?)?/giu)) {
    const hskLevel = chineseDigit[m[1]] ?? Number(m[1])
    const pts = m[2] ? Number(m[2]) : 0
    reqs.push({ test: 'HSK', hskLevel, min: pts >= 100 && pts <= 300 ? pts : 0 })
  }
  for (const m of joined.matchAll(/\b(?:Duolingo(?:\s+English\s+Test)?|DET)[^\d\n]{0,24}(\d{2,3})\b/giu)) {
    const min = Number(m[1])
    if (min >= 60 && min <= 160) reqs.push({ test: 'Duolingo', min, exclusive: exclusive(m) })
  }
  if (!reqs.length) return 'unknown'

  let anyRelevant = false
  // The form has no test date. A score alone cannot establish which TOEFL
  // scale applies, but a clear alternative such as IELTS can still qualify.
  const datedToefl = /\bTOEFL\b[^\n]{0,130}\bbefore\b[^\n]{0,30}\b20\d{2}\b/iu.test(joined)
  let pendingEvidence = false
  let anyBelow = false
  for (const score of scores) {
    if (score.test === 'TOEFL' && datedToefl) {
      pendingEvidence = true
      continue
    }
    const matchingReqs = reqs.filter(req => req.test === score.test)
    if (!matchingReqs.length) continue
    anyRelevant = true
    const meetsAny = matchingReqs.some(req => {
      if (score.test === 'HSK') {
        if ((score.hskLevel ?? 0) > (req.hskLevel ?? 0)) return true
        if ((score.hskLevel ?? 0) < (req.hskLevel ?? 0)) return false
        return req.min === 0 || (score.value > 0 && score.value >= req.min)
      }
      return req.exclusive ? score.value > req.min : score.value >= req.min
    })
    if (meetsAny) {
      if (!hasSubscore || !subscoreApplies(joined, score.test)) return 'met'
      pendingEvidence = true
    } else {
      const strictlyBelow = matchingReqs.every(req => {
        if (score.test === 'HSK') {
          if ((score.hskLevel ?? 0) < (req.hskLevel ?? 0)) return true
          return (score.hskLevel ?? 0) === (req.hskLevel ?? 0) && req.min > 0 && score.value > 0 && score.value < req.min
        }
        return req.exclusive ? score.value <= req.min : score.value < req.min
      })
      if (strictlyBelow) anyBelow = true
    }
  }
  if (pendingEvidence) return 'unknown'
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
  const prerequisite = row.education && (row.educationRule === undefined ? parseEducationPrerequisite(row.education.value) : row.educationRule)
  const acceptsExpected = prerequisite?.acceptsExpectedGraduation ?? Boolean(row.education?.value.some(clause => expectedGradCue.test(clause)))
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

function reasonAlignmentScore(reasons: readonly MatchReason[]): number {
  const weights: Record<MatchReasonKey, number> = {
    field: 24,
    degree: 22,
    language: 20,
    education: 18,
    languageProof: 12,
    intake: 10,
    budget: 10,
  }
  let score = 0
  for (const reason of reasons) {
    if (reason.state === 'met') score += weights[reason.key]
  }
  return score
}

function universityPrestigeScore(rank?: number, applicantTier: ApplicantTier = 'standard'): number {
  if (!rank || rank <= 0) return 0
  const tierMultiplier = applicantTier === 'distinguished' ? 1.75 : applicantTier === 'strong' ? 1.35 : 1
  let base = 0
  if (rank <= 20) base = 56
  else if (rank <= 50) base = 48
  else if (rank <= 100) base = 38
  else if (rank <= 200) base = 26
  else if (rank <= 300) base = 14
  else if (rank <= 500) base = 7
  else if (rank <= 1000) base = 3
  const fine = rank <= 1000 ? (1000 - rank) * 0.01 : 0
  return base * tierMultiplier + fine
}

function buildMatchTags(
  row: MatchOpportunity,
  reasons: readonly MatchReason[],
  focus: number,
  applicantTier: ApplicantTier = 'standard',
  isSoftFallback = false,
): { whyTags: MatchWhyTag[]; verifyTags: MatchVerifyTag[] } {
  const whyTags: MatchWhyTag[] = []
  const verifyTags: MatchVerifyTag[] = []
  const rank = row.bestRank ?? row.qsRank
  if (rank && rank <= 50) whyTags.push('rank-top50')
  else if (rank && rank <= 100) whyTags.push('rank-top100')
  else if (rank && rank <= 200) whyTags.push('rank-top200')
  if (rank && rank <= 200 && applicantTier !== 'standard') whyTags.push('prestige-fit')
  if (focus > 0) whyTags.push('focus-match')
  for (const reason of reasons) {
    if (reason.state === 'met') {
      if (reason.key === 'field') whyTags.push('field-match')
      else if (reason.key === 'degree') whyTags.push('degree-match')
      else if (reason.key === 'language') whyTags.push('language-match')
      else if (reason.key === 'languageProof') whyTags.push('score-met')
    } else if (reason.state === 'unknown') {
      if (reason.key === 'education') verifyTags.push('education-check')
      else if (reason.key === 'language' || reason.key === 'languageProof') verifyTags.push('language-check')
      else if (reason.key === 'intake') verifyTags.push('intake-check')
    } else if (reason.state === 'conflict') {
      if (reason.key === 'intake') verifyTags.push('intake-check')
      else if (reason.key === 'field') verifyTags.push('field-adjacent')
    }
  }
  if (row.verificationTier === 'collected_third_party') verifyTags.push('third-party-source')
  else if (row.verificationTier === 'partial_official' || row.needsRefresh || isSoftFallback) {
    verifyTags.push('official-check')
  }
  return {
    whyTags: [...new Set(whyTags)].slice(0, 4),
    verifyTags: [...new Set(verifyTags)].slice(0, 3),
  }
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

export function buildStudentMatches(profile: StudentProfile, rows: MatchOpportunity[], options: {
  prioritizeEvidence?: boolean
  includeFallbacks?: boolean
  preferredSchools?: ReadonlySet<string>
} = {}) {
  const isVerified = (row: MatchOpportunity) => (!row.verificationTier || row.verificationTier === 'verified') && !row.needsRefresh
  const tierOrder = (row: MatchOpportunity) => isVerified(row) ? 0 : row.verificationTier === 'partial_official' ? 1 : 2
  const readiness = (row: MatchOpportunity) => row.applicationState === 'open' || row.applicationState === 'rolling' ? 0
    : row.applicationState === 'upcoming' ? 1 : 2
  const applicantTier = profile.applicantTier ?? 'standard'
  const inExample = (row: MatchOpportunity) => row.universitySlug && options.preferredSchools?.has(row.universitySlug) ? 1 : 0
  const ranked = rows.filter(row => row.applicationState !== 'closed' && row.applicationState !== 'previous-cycle')
    .map(row => {
      const reasons = matchOpportunity(profile, row)
      const met = reasons.filter(reason => reason.state === 'met').length
      const unknown = reasons.filter(reason => reason.state === 'unknown').length
      const conflicts = reasons.filter(reason => reason.state === 'conflict').length
      const focus = focusKeywordScore(row, profile.focusKeywords)
      const rank = row.bestRank ?? row.qsRank
      const prestige = universityPrestigeScore(rank, applicantTier)
      const alignment = reasonAlignmentScore(reasons)
      const tierBonus = isVerified(row) ? 10 : row.verificationTier === 'partial_official' ? 7 : 0
      const readinessBonus = readiness(row) === 0 ? 4 : readiness(row) === 1 ? 2 : 0
      const completenessBonus = opportunityCompleteness(row) * 0.8
      const compositeScore = alignment + focus * 14 + prestige + tierBonus + readinessBonus + completenessBonus - unknown * 2.5
      return { row, reasons, met, unknown, conflicts, focus, compositeScore, supported: !unknown && isVerified(row) }
    })
    .sort((a, b) => a.conflicts - b.conflicts
      // For the public matcher, evidence takes precedence over university rank.
      || (options.prioritizeEvidence && !a.conflicts ? Number(b.supported) - Number(a.supported) : 0)
      // Retain the original ordering of unverified leads, conflicts and explicit sorts.
      || (options.prioritizeEvidence && options.preferredSchools && a.supported && b.supported && !a.conflicts
        ? inExample(b.row) - inExample(a.row) : 0)
      || b.compositeScore - a.compositeScore
      || (a.row.bestRank ?? a.row.qsRank ?? 999_999) - (b.row.bestRank ?? b.row.qsRank ?? 999_999)
      || tierOrder(a.row) - tierOrder(b.row)
      || readiness(a.row) - readiness(b.row)
      || a.row.name.localeCompare(b.row.name) || a.row.cycleId.localeCompare(b.row.cycleId))
  const selected = new Set<string>()
  const rawConfirmed: StudentMatchEntry[] = []
  const nonConflictingScored: StudentMatchEntry[] = []
  const verifyCandidates: StudentMatchEntry[] = []
  const verifyOther: number[] = []
  const verifyPartialOfficial: number[] = []
  const verifyCollected: number[] = []
  const nearMatches: StudentMatchEntry[] = []
  let confirmed = 0
  let needsVerificationCount = 0
  let conflicts = 0
  for (const result of ranked) {
    const { row, reasons, focus } = result
    if ((!result.met && !result.conflicts) || selected.has(row.id)) continue
    selected.add(row.id)
    const tags = buildMatchTags(row, reasons, focus, applicantTier)
    const entry: StudentMatchEntry = { row, reasons, ...tags }
    if (result.conflicts === 0) {
      nonConflictingScored.push(entry)
      if (result.supported) {
        confirmed++
        if (rawConfirmed.length < MAX_GROUP_RESULTS) rawConfirmed.push(entry)
      } else {
        needsVerificationCount++
        const idx = verifyCandidates.length
        verifyCandidates.push(entry)
        if (row.verificationTier === 'partial_official') verifyPartialOfficial.push(idx)
        else if (row.verificationTier === 'collected_third_party') verifyCollected.push(idx)
        else verifyOther.push(idx)
      }
    } else {
      conflicts++
      if (nearMatches.length < MAX_NEAR_RESULTS) nearMatches.push(entry)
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

  // School diversity must not displace confirmed options with unverified leads.
  // Preserve the fallback for internal previews and keep an explicit user sort independent.
  const top5Candidates = options.prioritizeEvidence
    ? selectDiversePreview(rawConfirmed, 5, 2)
    : selectDiversePreview(nonConflictingScored, 5, 1)
  const pickedTopIds = new Set(top5Candidates.map(item => item.row.id))
  if (options.prioritizeEvidence && top5Candidates.length < 5) {
    const schools = new Set(top5Candidates.map(item => item.row.university))
    for (const item of nonConflictingScored) {
      if (top5Candidates.length >= 5) break
      if (schools.has(item.row.university)) continue
      top5Candidates.push(item)
      schools.add(item.row.university)
      pickedTopIds.add(item.row.id)
    }
  }
  if (top5Candidates.length < 5) {
    for (const item of nonConflictingScored) {
      if (top5Candidates.length >= 5) break
      if (pickedTopIds.has(item.row.id)) continue
      pickedTopIds.add(item.row.id)
      top5Candidates.push(item)
    }
  }
  if (options.includeFallbacks !== false && top5Candidates.length < 5) {
    const softZeroConflict = ranked
      .filter(result => result.conflicts === 0 && result.met === 0 && !pickedTopIds.has(result.row.id))
      .map(result => {
        const tags = buildMatchTags(result.row, result.reasons, result.focus, applicantTier, true)
        return { row: result.row, reasons: result.reasons, ...tags, isSoftFallback: true } satisfies StudentMatchEntry
      })
    for (const item of selectDiversePreview(softZeroConflict, 5 - top5Candidates.length, 1)) {
      if (top5Candidates.length >= 5) break
      pickedTopIds.add(item.row.id)
      top5Candidates.push(item)
    }
  }
  if (options.includeFallbacks !== false && top5Candidates.length < 5) {
    const softCloseMatches = ranked
      .filter(result => {
        if (result.conflicts !== 1 || result.met < 1 || pickedTopIds.has(result.row.id)) return false
        const conflictKey = result.reasons.find(reason => reason.state === 'conflict')?.key
        return conflictKey === 'intake' || conflictKey === 'field'
      })
      .map(result => {
        const tags = buildMatchTags(result.row, result.reasons, result.focus, applicantTier, true)
        return { row: result.row, reasons: result.reasons, ...tags, isSoftFallback: true } satisfies StudentMatchEntry
      })
    for (const item of selectDiversePreview(softCloseMatches, 5 - top5Candidates.length, 1)) {
      if (top5Candidates.length >= 5) break
      pickedTopIds.add(item.row.id)
      top5Candidates.push(item)
    }
  }
  const matches = top5Candidates.slice(0, 5)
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
  ['doctorate', /(?<!\p{L})(?:ph\.?\s?d|doctorate|doctoral degree|doctor of philosophy|doctorat|doctorado|doktorgrad)(?!\p{L})|博士(?:研究生)?(?!后)|博[一二三四](?=[\s,，。;；)）]|在读|学生|$)/iu],
  ['master', /(?<!\p{L})(?:master(?:'s)?(?=\s*(?:$|(?:in|of|degree|en|de|program)\b|[|,;(:–.-]))|m\.?\s?(?:sc|eng|tech|com|ed|ba)|m\.\s?[as]\.?|ma\s+in|ms\s+in|maestría|máster|masterabschluss|магистр(?:атура)?)(?!\p{L})|硕士(?:研究生)?|研[一二三](?=[\s,，。;；)）]|在读|学生|$)/iu],
  ['bachelor', /(?<!\p{L})(?:bachelor(?:'s)?(?=\s*(?:$|(?:in|of|degree|program)\b|[|,;(:–.-]))|b\.?\s?(?:sc|eng|tech|com|ed|ba)|b\.\s?[ase]\.?|b[as]\s+(?:in|of)\b|undergraduate|licence\s+(?:en|de|ès|professionnelle)|licenciatura|grado\s+en|bachelorabschluss|бакалавр(?:иат)?)(?!\p{L})|全日制本科|普通本科|统招本科|大学本科|本科学历|本科生?|学士(?:学位)?|大[一二三四](?=[\s,，。;；)）]|在读|学生|$)/iu],
  ['secondary', /(?<!\p{L})(?:high school(?: diploma)?|baccalauréat|bachillerato|abitur)(?!\p{L})|高中/iu],
] as const

const educationHeading = /^(?:education(?:al)?(?:\s+(?:background|history|qualifications|and qualifications))?(?:\s*[&/]\s*[^\n:：|]{1,24})?|academic\s+(?:background|qualifications|history)(?:\s*[&/]\s*[^\n:：|]{1,24})?|formation(?: académique)?|études|ausbildung|studium|formación(?: académica)?|educación|образование|教育(?:经历|背景|情况)?(?:[与和及][^:：\n]{1,18})?|学历(?:背景|信息|情况)?|学习经历)(?:\s*[:|]\s*|$)/iu
const otherHeading = /^(?:work(?: experience)?|(?:professional|research|teaching|employment|internship) experience|experience|employment(?: history)?|projects?|publications?|skills|languages?|references?|(?:career )?objectives?|awards?|certifications?|expérience(?: professionnelle)?|expériences professionnelles|compétences|langues|projets|berufserfahrung|kenntnisse|sprachen|projekte|experiencia(?: laboral| profesional)?|habilidades|idiomas|proyectos|опыт работы|навыки|языки|проекты|工作(?:经历|经验)|实习经历|项目经历|研究经历|获奖情况|技能|语言能力|自我评价|求职意向|申请意向|申请目标)(?:\s*[:|]\s*|$)/iu
const explicitEducation = /^(?:highest (?:completed )?(?:degree|qualification)|最高(?:学历|学位)|学历)\s*:\s*/iu
const degreeLabel = /^(?:degree|qualification|diplôme|título|abschluss|学位)\s*:\s*/iu
const personalAward = /^I (?:hold|(?:have )?(?:earned|obtained|graduated with))\s+(?:an?\s+)?/iu
const unfinished = /\b(?:expected|anticipated|pursuing|pursue|candidates?|students?|ongoing|present|currently|in progress|incomplete|withdrawn|withdraw|dropped out|dropout|pending|awaiting|not yet|not (?:completed|awarded|graduated|earned|received|obtained)|did(?: not|n't) (?:graduate|complete|earn|receive|obtain)|never (?:graduated|completed|earned|received|obtained)|no (?:degree|diploma)|to be (?:awarded|conferred|completed)|coursework completed|completed (?:all )?(?:coursework|credits)|applying|seeking|prerequisites?|requirements?|mentored|advised|supervised|first year of|master\s+1|graduating|final[- ]year)\b|en cours|prév[ue]e?|non obtenu|non diplômé|en curso|previst[oa]|pendiente|incomplet[oa]|no graduad[oa]|sin titulación|voraussichtlich|nicht abgeschlossen|abgebrochen|обучаюсь|в процессе|не окончил|без диплома|预计|预期|在读|在学|在读生|应届|大[一二三四]|研[一二三]|博[一二三四]|至今|尚未|未(?:能|曾)?(?:取得|获得|毕业|完成)|肄业|退学|申请|拟攻读|导师/iu
const completed = /(?<!\p{L})(?:graduated|diplômée?|diplôme obtenu|graduad[oa]|titulad[oa]|título obtenido|abgeschlossen|verliehen|диплом получен|окончил[аи]?)(?!\p{L})|已毕业|毕业于|获(?:得)?(?:学士|硕士|博士)学位|(?<!应届(?:本科)?)毕业(?:$|[\s,(，。;；])/iu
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

const discontinued = /\b(?:withdrawn|withdraw|dropped out|dropout|not (?:completed|awarded|graduated|earned|received|obtained)|did(?: not|n't) (?:graduate|complete|earn|receive|obtain)|never (?:graduated|completed|earned|received|obtained)|no (?:degree|diploma)|applying|seeking|prerequisites?|requirements?|mentored|advised|supervised)\b|non obtenu|non diplômé|no graduad[oa]|sin titulación|nicht abgeschlossen|abgebrochen|не окончил|без диплома|肄业|退学|申请|拟申请|拟攻读|意向学位|目标学位|报考|导师/iu
const explicitAlternativeDegree = /\b(?:mba|phd|ph\.?d|bachelor(?:'s)?|master(?:'s)?|doctorate|本科|硕士|博士)\s*(?:or|\/|或)\s*(?:mba|phd|ph\.?d|bachelor(?:'s)?|master(?:'s)?|doctorate|本科|硕士|博士)\b/iu
const intendedSplit = /(?:[,，(（]?\s*(?=(?:拟申请|申请|拟攻读|意向学位|目标学位|报考|applying\s+for|intended\s+degree|target\s+degree|seeking)))|[;；|]/iu
const institutionCue = /(?:大学|学院|\buniversity\b|\bcollege\b|\binstitute\b|\bschool of\b)/iu
const explicitFullTimeCredential = /(?:全日制(?:本科|学士|硕士|博士)|普通本科|统招本科|大学本科|本科学历)/iu

function inspectEducationInCV(lines: string[], year: number, month?: number) {
  let section: 'education' | 'other' | undefined
  const completedLevels = new Set<EducationLevel>()
  const labelledLevels = new Set<EducationLevel>()
  const inProgressLevels = new Map<EducationLevel, { expectedYear?: number; expectedMonth?: number }>()

  const evaluateSegment = (segment: string, bodyRaw: string, nextLine: string, labelled: boolean) => {
    const entry = segment.trim().replace(explicitEducation, '').replace(degreeLabel, '').replace(personalAward, '')
    if (!entry) return
    const found = educationLevels.filter(([, pattern]) => pattern.test(entry))
    if (found.length !== 1) return
    const [level, pattern] = found[0]
    const hasAcademicContext = section === 'education'
      || labelled
      || entry.search(pattern) === 0
      || institutionCue.test(entry)
      || explicitFullTimeCredential.test(entry)
      || completed.test(entry)
      || unfinished.test(entry)
    if (!hasAcademicContext) return
    const continuation = statusContinuation(nextLine)
    const detail = continuation ? entry + ' ' + continuation : entry
    const years = [...detail.matchAll(/(?<!\d)(?:19|20)\d{2}(?!\d)/gu)].map(match => Number(match[0]))
    const end = rangeEnd(detail)
    const endMonthDifference = end?.year === year && end.month !== undefined && month !== undefined ? end.month - month : 0
    const futureDate = years.some(value => value > year) || endMonthDifference > 0
    if (unfinished.test(segment) || unfinished.test(detail) || futureDate) {
      if (!discontinued.test(segment) && !discontinued.test(detail)) {
        const expectedYear = end && (end.year > year || endMonthDifference > 0)
          ? end.year
          : years.filter(value => value >= year).at(-1)
        const expectedMonth = end && expectedYear === end.year ? end.month : undefined
        const existing = inProgressLevels.get(level)
        if (!inProgressLevels.has(level) || (expectedYear && (!existing?.expectedYear || expectedYear > existing.expectedYear))) {
          inProgressLevels.set(level, { ...(expectedYear ? { expectedYear } : {}), ...(expectedMonth ? { expectedMonth } : {}) })
        }
      }
      return
    }
    if (labelled) {
      labelledLevels.add(level)
      return
    }
    // When only a month is stated, wait until that month has ended.
    const ended = end && (end.year < year || endMonthDifference < 0)
    const pastAward = awardDate.test(detail) && years.length > 0 && years.at(-1)! < year
    const undateCredential = years.length === 0
      && !discontinued.test(segment)
      && !discontinued.test(detail)
      && (institutionCue.test(entry) || explicitFullTimeCredential.test(entry))
    const chineseInstitutionEnded = Boolean(ended && institutionCue.test(entry) && /[\u4e00-\u9fff]/u.test(entry))
    if (completed.test(detail) || datedCompletion.test(detail) || personalAward.test(bodyRaw) || pastAward || (section === 'education' && ended) || chineseInstitutionEnded || undateCredential) {
      completedLevels.add(level)
    }
  }

  for (const [i, raw] of lines.entries()) {
    if (educationHeading.test(raw)) section = 'education'
    if (otherHeading.test(raw)) section = 'other'
    const body = raw.replace(educationHeading, '')
    const labelled = explicitEducation.test(body)
    if (!body || (!labelled && section === 'other')) continue
    const stripped = body.replace(explicitEducation, '').replace(degreeLabel, '').replace(personalAward, '')
    const found = educationLevels.filter(([, pattern]) => pattern.test(stripped))
    if (found.length === 0) continue
    if (found.length === 1) {
      evaluateSegment(stripped, body, lines[i + 1] ?? '', labelled)
      continue
    }
    if (explicitAlternativeDegree.test(stripped)) continue
    const segments = body.split(intendedSplit).map(s => s.trim()).filter(Boolean)
    if (segments.length <= 1) continue
    for (let idx = 0; idx < segments.length; idx++) {
      const seg = segments[idx]!
      const nextLine = idx === segments.length - 1 ? (lines[i + 1] ?? '') : ''
      evaluateSegment(seg, seg, nextLine, idx === 0 && labelled)
    }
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
    // An explicitly requested course differs from a past degree or a test score.
    const goal = /^(?:seeking|applying for|looking for)\s+(?:an?\s+)?(English|Chinese)[ -]taught\s+(?:master|bachelor|ph\.?d|doctorate|program|degree)\b/iu.exec(line)
    if (goal && !/\b(?:or|either|not|preferably)\b|(?:English.+Chinese|Chinese.+English)/iu.test(line)) {
      return [goal[1].toLowerCase() === 'english' ? 'English' : 'Chinese']
    }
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

const eliteInstitutionPattern = /(?<!\p{L})C9(?:\s*(?:联盟|高校|League))?(?!\p{L})|(?<!\d)(?:985|211)(?:工程|高校|大学|院校)?(?!\d)|双一流|Double\s+First[- ]Class|QS\s*(?:Top\s*)?(?:50|100|150|200)\b|清华大学|北京大学|复旦大学|上海交通大学|浙江大学|中国科学技术大学|南京大学|哈尔滨工业大学|西安交通大学|中国人民大学|北京师范大学|北京航空航天大学|同济大学|武汉大学|华中科技大学|中山大学|南开大学|天津大学|北京理工大学|东南大学|厦门大学|中国科学院大学|Tsinghua\s+University|Peking\s+University|Fudan\s+University|Shanghai\s+Jiao\s*Tong\s+University|Zhejiang\s+University|University\s+of\s+Science\s+and\s+Technology\s+of\s+China|Nanjing\s+University|Harbin\s+Institute\s+of\s+Technology|Xi['’]?an\s+Jiao\s*Tong\s+University/iu
const topTierSchoolCue = /(?<!\p{L})C9(?:\s*(?:联盟|高校|League))?(?!\p{L})|(?<!\d)985(?:工程|高校|大学|院校)?(?!\d)|QS\s*(?:Top\s*)?(?:50|100)\b|清华大学|北京大学|复旦大学|上海交通大学|浙江大学|中国科学技术大学|南京大学|哈尔滨工业大学|西安交通大学|中国人民大学|北京师范大学|北京航空航天大学|同济大学|武汉大学|华中科技大学|中山大学|南开大学|天津大学|北京理工大学|东南大学|厦门大学|中国科学院大学|Tsinghua|Peking\s+University|Fudan|Shanghai\s+Jiao\s*Tong|Zhejiang\s+University|USTC|Nanjing\s+University/iu
const intendedTargetCue = /(?:applying\s+(?:for|to)|intended\s+(?:degree|program)|target\s+(?:degree|school|university|program)|seeking\s+admission|拟申请|申请院校|申请目标|目标院校|报考)/iu

/** Extracts academic excellence signals (GPA, 985/C9/QS Top-200, honors, papers, top scores) & intended degree from bilingual CVs. */
export function extractApplicantProfileSignals(text: string): ApplicantProfileSignals {
  const normalized = text.normalize('NFKC').replace(/[’‘]/gu, "'")
  const lines = normalized.split(/\r\n|[\r\n\f]/u).map(line => line.trim()).filter(Boolean)
  const indicators: string[] = []
  let score = 0
  const addIndicator = (label: string, points: number) => {
    if (!indicators.includes(label)) indicators.push(label)
    score += points
  }

  // 1. GPA / Average score / Class rank
  let bestGpaScore = 0
  let bestGpaLabel = ''
  for (const m of normalized.matchAll(/(?:\bGPA|绩点|平均绩点)\s*[:：]?\s*(\d\.\d{1,2})(?:\s*\/\s*(\d(?:\.\d)?))?/giu)) {
    const val = Number(m[1])
    const scale = m[2] ? Number(m[2]) : 4.0
    if (scale === 4 || (scale >= 3.9 && scale <= 4.1)) {
      if (val >= 3.7 && val <= 4.0 && bestGpaScore < 3) { bestGpaScore = 3; bestGpaLabel = `GPA ${m[1]}/4.0` }
      else if (val >= 3.5 && val <= 4.0 && bestGpaScore < 2) { bestGpaScore = 2; bestGpaLabel = `GPA ${m[1]}/4.0` }
    } else if (scale === 5 && val >= 4.3 && val <= 5.0 && bestGpaScore < 3) {
      bestGpaScore = 3; bestGpaLabel = `GPA ${m[1]}/5.0`
    } else if (scale === 5 && val >= 4.0 && val <= 5.0 && bestGpaScore < 2) {
      bestGpaScore = 2; bestGpaLabel = `GPA ${m[1]}/5.0`
    }
  }
  if (!bestGpaLabel) {
    for (const m of normalized.matchAll(/(?:均分|平均分|加权平均分|weighted\s+average|average\s+score)\s*[:：]?\s*(\d{2}(?:\.\d{1,2})?)\s*(?:\/\s*100|%|分)?/giu)) {
      const val = Number(m[1])
      if (val >= 88 && val <= 100) { bestGpaScore = 3; bestGpaLabel = `${m[1]}/100` }
      else if (val >= 85 && val <= 100 && bestGpaScore < 2) { bestGpaScore = 2; bestGpaLabel = `${m[1]}/100` }
    }
  }
  if (bestGpaLabel) addIndicator(bestGpaLabel, bestGpaScore)

  const rankMatch = normalized.match(/(?:Top|前|年级前|专业前)\s*(\d{1,2})\s*%|(?:排名|rank)\s*[:：]?\s*([1-5])\s*\/\s*\d{2,4}|专业第[一1]|First[- ]Class\s+Honours|Summa\s+Cum\s+Laude/iu)
  if (rankMatch) {
    const pct = rankMatch[1] ? Number(rankMatch[1]) : undefined
    if (pct === undefined || pct <= 10) addIndicator(rankMatch[0].trim(), 3)
    else if (pct <= 15) addIndicator(rankMatch[0].trim(), 2)
  }

  // 2. Institution standing (ignore target-application lines so applying-to Tsinghua isn't counted as alma mater)
  const nonTargetText = lines.filter(line => !intendedTargetCue.test(line)).join('\n')
  if (topTierSchoolCue.test(nonTargetText)) {
    addIndicator('C9 / 985 / Top-100', 3)
  } else if (eliteInstitutionPattern.test(nonTargetText)) {
    addIndicator('211 / Double First-Class / Top-200', 2)
  }

  // 3. Scholarships & honors
  if (/国家奖学金|\bNational\s+Scholarship\b|特等奖学金|校长奖学金|ACM\/ICPC|ICPC\s+(?:Gold|Silver)|MCM\/ICM\s+(?:Outstanding|Finalist|Meritorious)/iu.test(normalized)) {
    addIndicator('National Scholarship / Top Honor', 3)
  } else if (/省政府奖学金|国家励志奖学金|一等奖学金|\bProvincial\s+Scholarship\b|\bFirst[- ]Class\s+Scholarship\b|\bDean'?s\s+List\b|优秀毕业生|\bOutstanding\s+Graduate\b/iu.test(normalized)) {
    addIndicator('Provincial / First-Class Honor', 2)
  }

  // 4. Require a publication signal on the same line. "Computer Science",
  // a society membership and a target venue are not publication evidence.
  const publications = lines.filter(line =>
    !/\b(?:no|not|without|submitted|submission|rejected|targeting|under review|planned|draft)\b|未发表|未录用|无论文|非一作|在投|拟投稿|审稿中/iu.test(line))
  const author = /第一作者|共同一作|一作论文|\b(?:co[- ]?)?first[- ]author\b/iu
  const venue = /\b(?:SCI|SSCI|CCF[-\s]?[AB]|CVPR|NeurIPS|ICML|ICLR|ACL|EMNLP|AAAI|KDD)\b/iu
  const published = /\b(?:published|accepted|proceedings|publication|publications)\b|发表|录用|收录/iu
  if (publications.some(line => author.test(line)
    || (published.test(line) && venue.test(line))
    || /\b(?:published in|accepted by|accepted at)\s+(?:Nature|Science)(?:$|[,. ])/iu.test(line))) {
    addIndicator('Publication / first authorship', 3)
  } else if (publications.some(line => /发表论文|发明专利|\b(?:granted patent|patent number)\b/iu.test(line)
    || (published.test(line) && /\b(?:EI|IEEE|ACM|CCF[-\s]?C)\b/iu.test(line)))) {
    addIndicator('Publication / patent', 2)
  }

  // 5. High language scores
  const langScores = extractLanguageScores(normalized)
  const hasHighLang = langScores.some(item => {
    const ielts = /^IELTS\s+(\d(?:\.\d)?)$/i.exec(item)
    if (ielts && Number(ielts[1]) >= 7.0) return true
    const toefl = /^TOEFL\s+(\d{2,3})$/i.exec(item)
    if (toefl && Number(toefl[1]) >= 95) return true
    const hsk = /^HSK\s+([1-9])/i.exec(item)
    if (hsk && Number(hsk[1]) >= 5) return true
    return false
  })
  if (hasHighLang) addIndicator('High Language Proficiency', 2)

  // 6. Intended target degree
  const intendedMatches = new Set<'bachelor' | 'master' | 'doctorate'>()
  for (const m of normalized.matchAll(/(?:applying\s+for|intended\s+degree|target\s+degree|seeking|pursuing|拟申请|申请|拟攻读|意向学位|目标学位|报考)[^\n]{0,36}?(doctorate|ph\.?\s?d|博士|master(?:'s)?|m\.?\s?sc|m\.?\s?eng|硕士|bachelor(?:'s)?|本科)/giu)) {
    const token = m[1]!.toLowerCase()
    if (/doc|ph|博/.test(token)) intendedMatches.add('doctorate')
    else if (/mas|m\.|硕/.test(token)) intendedMatches.add('master')
    else if (/bach|本/.test(token)) intendedMatches.add('bachelor')
  }
  const intendedDegree = intendedMatches.size === 1 ? intendedMatches.values().next().value : undefined

  const applicantTier: ApplicantTier = score >= 5 ? 'distinguished' : score >= 2 ? 'strong' : 'standard'
  return {
    applicantTier,
    score,
    indicators: indicators.slice(0, 6),
    ...(intendedDegree ? { intendedDegree } : {}),
  }
}
