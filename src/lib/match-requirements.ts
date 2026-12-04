/**
 * Groups official admission clauses for display. The clauses stay verbatim;
 * grouping only orders them under short headings so students can scan them.
 * The first matching group wins, so the order below is the display priority.
 */
export const REQUIREMENT_GROUPS = ['education', 'exam', 'language', 'identity', 'finance', 'process', 'personal', 'other'] as const
export type RequirementGroup = typeof REQUIREMENT_GROUPS[number]

const patterns: Array<[Exclude<RequirementGroup, 'other'>, RegExp]> = [
  ['exam', /\bCSCA\b|\bGRE\b|\bGMAT\b|entrance exam|admission test|test papers?|入学考试|统一考试|笔试/iu],
  ['language', /\bHSK\b|\bTOEFL\b|\bIELTS\b|Duolingo|\bPTE\b|proficiency|托福|雅思|多邻国|汉语(?:水平|证明|成绩)?|中文水平|英语(?:水平|成绩|证明)|语言(?:水平|成绩|证明)/iu],
  ['education', /diploma|degree|graduat|transcript|qualification|bachelor|master'?s|high school|学历|学位|毕业|成绩单|本科|硕士|高中/iu],
  ['identity', /passport|citizen|nationality|household registration|visa|residence permit|护照|国籍|公民|户籍|签证|居留/iu],
  ['finance', /\bRMB\b|\bCNY\b|financial|bank|sponsor|funds?|deposit|经济(?:证明|担保)|担保人|存款|资金|人民币/iu],
  ['process', /interview|shortlist|selection|offer|pre-admi|面试|遴选|预录取|录取通知/iu],
  ['personal', /health|\bage[ds]?\b|under 18|guardian|criminal|character|健康|年龄|周岁|未满\s*18|监护|犯罪|品行/iu],
]

export function requirementGroup(clause: string): RequirementGroup {
  return patterns.find(([, pattern]) => pattern.test(clause))?.[0] ?? 'other'
}

export function groupRequirements(clauses: readonly string[]) {
  const groups = new Map<RequirementGroup, string[]>()
  for (const raw of clauses) {
    const clause = raw.trim()
    if (!clause) continue
    const key = requirementGroup(clause)
    groups.set(key, [...groups.get(key) ?? [], clause])
  }
  return REQUIREMENT_GROUPS.flatMap(key => groups.has(key) ? [{ key, clauses: groups.get(key)! }] : [])
}

/** Language evidence is stored as `${test} ${minimum}`. Drop the placeholder or repeated test name. */
export function languageConditionText(test: string | null | undefined, minimum: string | null | undefined) {
  const name = (test ?? '').trim(), detail = (minimum ?? '').trim()
  if (!name || /^other$/iu.test(name) || detail.toLowerCase().startsWith(name.toLowerCase())) return detail || (/^other$/iu.test(name) ? '' : name)
  return [name, detail].filter(Boolean).join(' ')
}
