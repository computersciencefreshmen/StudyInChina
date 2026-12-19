import { findReviewedProgramTranslation } from '../data/format'
import type { DegreeLevel, Program } from '../data/types'
import { programWithdrawalReason } from '../program-publication-policy.mjs'
import type { ThirdPartyProgram } from '../third-party-programs'
import { collectedLanguages, normalizeProgramIdentity } from './unified-program-parsers'
import type { UnifiedProgramItem } from './unified-program-types'

function languageKey(languages: string[]) {
  return [...new Set(languages.flatMap(language => collectedLanguages(language)))].sort().join('|')
}
export function identity(school: string, name: string, degree: DegreeLevel | undefined, languages: string[]) {
  const schoolKey = normalizeProgramIdentity(school), nameKey = normalizeProgramIdentity(name), language = languageKey(languages)
  return schoolKey && nameKey && degree && language ? `${schoolKey}\0${nameKey}\0${degree}\0${language}` : undefined
}
const offeringDimensions = ['duration', 'tuition', 'startDate', 'deadline'] as const
function offeringValue(value: string | undefined) {
  const normalized = value?.normalize('NFKC').toLowerCase().replace(/\s+/g, ' ').trim()
  return normalized && !/^(unknown|not announced|not provided|not available|n\/a|tba)$/.test(normalized) ? normalized : undefined
}
export function sameKnownOffering(candidate: UnifiedProgramItem, record: ThirdPartyProgram) {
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

export function compatibleLanguages(officialLangs: readonly string[], collectedLangs: readonly string[]): boolean {
  const officialSet = normalizedLanguageSet(officialLangs)
  const collectedSet = normalizedLanguageSet(collectedLangs)
  if (officialSet.size === 0 || collectedSet.size === 0) return false
  for (const lang of collectedSet) {
    if (!officialSet.has(lang)) return false
  }
  return true
}

export function officialProgramNameKeys(program: Program): string[] {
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

export function collectedProgramNameKeys(record: ThirdPartyProgram): string[] {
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

export function isExcludedOfficialProgram(program: Program): boolean {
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
export function programTitle(item: UnifiedProgramItem) { return 'collected' in item ? item.collected.name : item.program.name.en || item.program.name.zh || '' }
export function programSchoolName(item: UnifiedProgramItem) { return 'collected' in item ? item.collected.schoolName : item.university.name.en || '' }
