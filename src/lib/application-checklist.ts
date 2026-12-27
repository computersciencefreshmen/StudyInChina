import type { MatchOpportunity } from './student-matching'

export const MATERIAL_CATEGORIES = [
  'passport',
  'diploma_transcript',
  'language_proof',
  'exam_score',
  'recommendation',
  'statement_plan',
  'photo',
  'non_criminal',
  'physical_exam',
  'financial_proof',
  'guardian_visa',
  'application_form_fee',
  'other',
] as const

export type MaterialCategory = typeof MATERIAL_CATEGORIES[number]

const categoryRules: Array<[Exclude<MaterialCategory, 'other'>, RegExp]> = [
  ['passport', /passport|护照/iu],
  ['diploma_transcript', /diploma|degree certificate|transcript|graduation certificate|pre-graduation|highest diploma|学历|学位证|毕业证|成绩单|在读证明|预毕业/iu],
  // Endings of "contact" and "exact" must never introduce an ACT requirement.
  ['exam_score', /\b(?:CSCA|GRE|GMAT|SAT|ACT)\b|entrance exam|统一考试|入学考试/iu],
  ['language_proof', /\bHSK\b|\bIELTS\b|\bTOEFL\b|Duolingo|(?:language|English|Chinese)[ -](?:proficiency|certificate|proof)|汉语(?:水平|培训|等级)|英语(?:水平|成绩)|语言(?:证明|成绩|证书)/iu],
  ['recommendation', /recommendation|reference letter|referee|推荐信|推荐人/iu],
  ['statement_plan', /study plan|research (?:plan|proposal)|personal statement|motivation letter|\bcv\b|resume|学习计划|研究计划|个人陈述|简历/iu],
  ['photo', /\bphoto\b|photograph|证件照|照片|免冠/iu],
  ['non_criminal', /non-?criminal|no criminal|police clearance|无犯罪/iu],
  ['physical_exam', /physical examination|medical|health form|health report|体检|体格检查/iu],
  ['financial_proof', /financial|bank statement|sponsor|guarantor|deposit|经济(?:证明|担保)|资金证明|存款|担保人/iu],
  ['guardian_visa', /guardian|under 18|visa|residence permit|jw202|监护|未满\s*18|签证|居留许可|在华/iu],
  ['application_form_fee', /application form|online (?:[\w-]+ ){0,3}application|application fee|报名费|申请费|申请表|报名系统|补充信息表/iu],
]

export function classifyMaterialCategories(text: string): MaterialCategory[] {
  const matched = categoryRules.filter(([, pattern]) => pattern.test(text)).map(([key]) => key)
  return matched.length ? matched : ['other']
}

export type CycleMaterialEvidence = {
  cycleId: string
  university: string
  programName: string
  clauses: string[]
  sourceUrl?: string
}

export type SharedMaterialItem = {
  category: Exclude<MaterialCategory, 'other'>
  cycles: CycleMaterialEvidence[]
}

export type MaterialDiffRow = {
  category: Exclude<MaterialCategory, 'other'>
  shared: boolean
  byCycle: Record<string, { required: boolean; clauses: string[]; sourceUrl?: string }>
}

export type ChecklistQuestionKind =
  | 'missing_materials'
  | 'missing_deadline'
  | 'missing_fee'
  | 'language_exemption'
  | 'expected_graduation'

export type ChecklistQuestion = {
  id: string
  kind: ChecklistQuestionKind
  cycleId: string
  university: string
  programName: string
  sourceUrl?: string
}

export type ApplicationChecklist = {
  evaluatedOn: string
  catalogVersion: string
  cycles: MatchOpportunity[]
  sharedMaterials: SharedMaterialItem[]
  uniqueByCycle: Array<{
    cycleId: string
    university: string
    programName: string
    items: string[]
    sourceUrl?: string
  }>
  diffMatrix: MaterialDiffRow[]
  questions: ChecklistQuestion[]
}

const exemptionCue = /exempt|waiv|native|first language|alternative|母语|免交|免试|免考|替代/iu
const expectedGradCue = /应届毕业生|预毕业证明|预计毕业证明|expected graduation|final-year/iu

export function buildApplicationChecklist(
  selectedCycles: readonly MatchOpportunity[],
  meta: { evaluatedOn: string; catalogVersion?: string },
): ApplicationChecklist {
  // Deduplicate by cycleId, cap at 4, sort earliest confirmed deadline first.
  const uniqueMap = new Map<string, MatchOpportunity>()
  for (const row of selectedCycles) {
    if (!uniqueMap.has(row.cycleId) && uniqueMap.size < 4) uniqueMap.set(row.cycleId, row)
  }
  const cycles = [...uniqueMap.values()].sort((a, b) => {
    const da = a.deadline?.value ?? '9999-99-99'
    const db = b.deadline?.value ?? '9999-99-99'
    return da.localeCompare(db) || a.university.localeCompare(b.university) || a.name.localeCompare(b.name)
  })

  // Map canonical categories -> per-cycle clauses
  const byCategory = new Map<Exclude<MaterialCategory, 'other'>, Map<string, string[]>>()
  const otherClauses = new Map<string, string[]>()

  for (const row of cycles) {
    const rawItems = row.materials?.value ?? []
    for (const raw of rawItems) {
      const clause = raw.trim()
      if (!clause) continue
      const cats = classifyMaterialCategories(clause)
      let placedInNamed = false
      for (const cat of cats) {
        if (cat === 'other') continue
        placedInNamed = true
        const map = byCategory.get(cat) ?? new Map<string, string[]>()
        map.set(row.cycleId, [...(map.get(row.cycleId) ?? []), clause])
        byCategory.set(cat, map)
      }
      if (!placedInNamed) {
        otherClauses.set(row.cycleId, [...(otherClauses.get(row.cycleId) ?? []), clause])
      }
    }
  }

  const sharedMaterials: SharedMaterialItem[] = []
  const diffMatrix: MaterialDiffRow[] = []
  const uniqueClausesByCycle = new Map<string, Set<string>>(cycles.map(c => [c.cycleId, new Set<string>()]))

  for (const cat of MATERIAL_CATEGORIES) {
    if (cat === 'other') continue
    const cycleMap = byCategory.get(cat)
    if (!cycleMap || cycleMap.size === 0) continue
    const shared = cycleMap.size >= 2
    const rowEntries: MaterialDiffRow['byCycle'] = {}
    const evidenceList: CycleMaterialEvidence[] = []
    for (const row of cycles) {
      const clauses = cycleMap.get(row.cycleId) ?? []
      const sourceUrl = row.materials?.url || row.officialUrl
      rowEntries[row.cycleId] = { required: clauses.length > 0, clauses, ...(sourceUrl ? { sourceUrl } : {}) }
      if (clauses.length > 0) {
        evidenceList.push({ cycleId: row.cycleId, university: row.university, programName: row.name, clauses, ...(sourceUrl ? { sourceUrl } : {}) })
      }
    }
    if (shared) {
      sharedMaterials.push({ category: cat, cycles: evidenceList })
    } else if (cycles.length >= 2) {
      // Unique named category for a single selected school
      for (const [cycleId, clauses] of cycleMap.entries()) {
        for (const clause of clauses) uniqueClausesByCycle.get(cycleId)?.add(clause)
      }
    } else {
      // Single-school preview: show every categorized material cleanly as shared/prepared
      sharedMaterials.push({ category: cat, cycles: evidenceList })
    }
    diffMatrix.push({ category: cat, shared, byCycle: rowEntries })
  }

  // Add uncategorized 'other' items into uniqueByCycle
  for (const [cycleId, clauses] of otherClauses.entries()) {
    for (const clause of clauses) uniqueClausesByCycle.get(cycleId)?.add(clause)
  }

  const uniqueByCycle = cycles.map(row => ({
    cycleId: row.cycleId,
    university: row.university,
    programName: row.name,
    items: [...(uniqueClausesByCycle.get(row.cycleId) ?? [])],
    ...(row.materials?.url || row.officialUrl ? { sourceUrl: row.materials?.url || row.officialUrl } : {}),
  })).filter(entry => entry.items.length > 0)

  const questions: ChecklistQuestion[] = []
  for (const row of cycles) {
    const sourceUrl = row.officialUrl
    if (!row.materials?.value.length) {
      questions.push({ id: `${row.cycleId}:materials`, kind: 'missing_materials', cycleId: row.cycleId, university: row.university, programName: row.name, sourceUrl })
    }
    if (!row.deadline?.value) {
      questions.push({ id: `${row.cycleId}:deadline`, kind: 'missing_deadline', cycleId: row.cycleId, university: row.university, programName: row.name, sourceUrl })
    }
    if (!row.applicationFee) {
      questions.push({ id: `${row.cycleId}:fee`, kind: 'missing_fee', cycleId: row.cycleId, university: row.university, programName: row.name, sourceUrl })
    }
    if (row.languageConditions?.value.some(text => exemptionCue.test(text))) {
      questions.push({ id: `${row.cycleId}:lang`, kind: 'language_exemption', cycleId: row.cycleId, university: row.university, programName: row.name, sourceUrl: row.languageConditions.url || sourceUrl })
    }
    if (row.education?.value.some(text => expectedGradCue.test(text))) {
      questions.push({ id: `${row.cycleId}:grad`, kind: 'expected_graduation', cycleId: row.cycleId, university: row.university, programName: row.name, sourceUrl: row.education.url || sourceUrl })
    }
  }

  return {
    evaluatedOn: meta.evaluatedOn,
    catalogVersion: meta.catalogVersion ?? meta.evaluatedOn,
    cycles,
    sharedMaterials,
    uniqueByCycle,
    diffMatrix,
    questions,
  }
}
