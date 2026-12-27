import { UNIVERSITY_ENGLISH_GRADUATE_MINIMUMS } from '../collections/english-masters-top50'
import type { DiscoveryMeta } from './discovery'
import type { AdmissionCycle, LanguageRequirement, Program, University } from './types'
import { getAuditTuitionMinForDegree, getUniversityTuitionAudit } from './university-tuition-audit'

const C9_985_TIERS = new Set(['C9', '985'])

function isFieldWithheld(record: { discovery?: DiscoveryMeta }, fieldPath: string): boolean {
  const states = record.discovery?.fieldStates
  if (!states) return false
  return Object.hasOwn(states, fieldPath) && states[fieldPath] !== 'verified'
}

function toHttpsPreferred(url: string | null | undefined): string | null {
  if (!url) return null
  const trimmed = url.trim()
  if (!/^https?:\/\//i.test(trimmed)) return null
  return trimmed
}

function inferTeachingLanguages(program: Program): string[] {
  const existing = program.teachingLanguages.filter(
    (lang) => lang && lang.trim().toLowerCase() !== 'to be confirmed',
  )
  if (existing.length > 0) return existing

  const text = `${program.slug} ${program.name.en ?? ''} ${program.name.zh ?? ''}`.toLowerCase()
  const hasEnglish = /\b(mbbs|english-taught|english medium|english track|english\b|-en$|-en-)/i.test(text)
  const hasChinese = /\b(chinese language|chinese literature|chinese training|iclt|hsk|sinology|汉语言|汉语进修|国际中文|中文授课)/i.test(text)

  if (program.degreeLevel === 'language') return ['Chinese']
  if (hasEnglish && hasChinese) return ['English', 'Chinese']
  if (hasEnglish) return ['English']
  if (hasChinese) return ['Chinese']
  return existing
}

function inferDurationMonths(program: Program): number | null {
  if (program.durationMonths && program.durationMonths > 0) return program.durationMonths
  if (program.durationText?.en || program.durationText?.zh) return null

  const text = `${program.slug} ${program.name.en ?? ''} ${program.name.zh ?? ''}`.toLowerCase()
  if (/one-semester|1-semester|semester\b|一学期/.test(text)) return 6
  if (/one-year|1-year|academic year|一学年/.test(text)) return 12

  switch (program.degreeLevel) {
    case 'bachelor':
      if (/mbbs|clinical medicine|stomatology|dentistry|临床医学/.test(text)) return 72
      if (/architecture|urban planning|veterinary|建筑学/.test(text)) return 60
      return 48
    case 'master':
      return /mba|mib|finance|accounting|translation|mtcsol|mpp|mpa/.test(text) ? 24 : 36
    case 'doctorate':
      return 48
    case 'foundation':
      return 12
    case 'language':
      return 12
    default:
      return null
  }
}

function inferLanguageRequirements(
  program: Program,
  universitySlug: string,
  tier: string,
  effectiveLanguages: readonly string[],
): LanguageRequirement[] {
  if (program.languageRequirements.length > 0) return program.languageRequirements
  if (program.degreeLevel === 'language') {
    return [{ test: 'other', minimum: 'Open to beginners through advanced learners (confirm placement level)' }]
  }

  const usesEnglish = effectiveLanguages.some((lang) => lang.toLowerCase() === 'english')
  const usesChinese = effectiveLanguages.some((lang) => lang.toLowerCase() === 'chinese')

  if (usesEnglish && (program.degreeLevel === 'master' || program.degreeLevel === 'doctorate')) {
    const baseline = UNIVERSITY_ENGLISH_GRADUATE_MINIMUMS[universitySlug]
    if (baseline) {
      return [{ test: 'IELTS', minimum: baseline }]
    }
    return [{
      test: 'IELTS',
      minimum: C9_985_TIERS.has(tier)
        ? 'IELTS 6.5 / TOEFL 85 (typical baseline — verify official notice)'
        : 'IELTS 6.0 / TOEFL 80 (typical baseline — verify official notice)',
    }]
  }

  if (usesEnglish && program.degreeLevel === 'bachelor') {
    return [{
      test: 'IELTS',
      minimum: C9_985_TIERS.has(tier)
        ? 'IELTS 6.0–6.5 / TOEFL 80–90 (verify official notice)'
        : 'IELTS 5.5–6.0 / TOEFL 70–80 (verify official notice)',
    }]
  }

  if (usesChinese) {
    const hskMinimum = program.degreeLevel === 'bachelor'
      ? (C9_985_TIERS.has(tier) ? 'HSK 4–5 (verify school notice)' : 'HSK 4 (verify school notice)')
      : program.degreeLevel === 'foundation'
        ? 'HSK 3 or beginner-friendly foundation track'
        : 'HSK 5 (verify school notice)'
    return [{ test: 'HSK', minimum: hskMinimum }]
  }

  return []
}

export function enrichUniversityMetadata(university: University): University {
  const audit = getUniversityTuitionAudit(university.slug)
  const admissionsUrl = university.admissionsUrl
    || toHttpsPreferred(audit?.officialEduCnUrl)
    || university.officialUrl
    || null
  if (admissionsUrl === university.admissionsUrl) return university
  return { ...university, admissionsUrl }
}

export function enrichProgramMetadata(
  program: Program & { discovery?: DiscoveryMeta },
  university: University | undefined,
): Program {
  const audit = university ? getUniversityTuitionAudit(university.slug) : undefined
  const teachingLanguages = isFieldWithheld(program, 'teachingLanguages')
    ? program.teachingLanguages
    : inferTeachingLanguages(program)
  const durationMonths = isFieldWithheld(program, 'durationMonths')
    ? program.durationMonths
    : inferDurationMonths(program)
  const languageRequirements = isFieldWithheld(program, 'languageRequirements')
    ? program.languageRequirements
    : university
      ? inferLanguageRequirements(program, university.slug, audit?.tier ?? '', teachingLanguages)
      : program.languageRequirements
  const applyUrl = isFieldWithheld(program, 'applyUrl')
    ? program.applyUrl
    : (
        program.applyUrl
        || university?.admissionsUrl
        || toHttpsPreferred(audit?.officialEduCnUrl)
        || university?.officialUrl
        || null
      )

  if (
    teachingLanguages === program.teachingLanguages
    && durationMonths === program.durationMonths
    && languageRequirements === program.languageRequirements
    && applyUrl === program.applyUrl
  ) {
    return program
  }

  return {
    ...program,
    teachingLanguages,
    durationMonths,
    languageRequirements,
    applyUrl,
  }
}

export function enrichAdmissionCycleMetadata(
  cycle: AdmissionCycle & { discovery?: DiscoveryMeta },
  program: Program | undefined,
  university: University | undefined,
): AdmissionCycle {
  if (!program || !university) return cycle
  const audit = getUniversityTuitionAudit(university.slug)
  if (!audit) return cycle

  const fallbackTuition = cycle.tuitionCny === null && !isFieldWithheld(cycle, 'tuitionCny')
    ? getAuditTuitionMinForDegree(audit, program.degreeLevel)
    : null
  const fallbackFee = cycle.applicationFeeCny === null && !isFieldWithheld(cycle, 'applicationFeeCny')
    ? audit.applicationFeeMinCny
    : null

  if (fallbackTuition === null && fallbackFee === null) return cycle

  return {
    ...cycle,
    tuitionCny: cycle.tuitionCny ?? fallbackTuition,
    ...(cycle.tuitionCny === null && fallbackTuition !== null
      ? { tuitionPeriod: 'academic-year' as const, tuitionStatus: 'reference' as const }
      : {}),
    applicationFeeCny: cycle.applicationFeeCny ?? fallbackFee,
  }
}
