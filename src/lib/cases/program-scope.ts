import type { MatchOpportunity } from '@/lib/student-matching'

// Only public, preset subjects. A title match does not verify eligibility or fees.
export const programScopes = ['mbbs', 'accounting', 'computing'] as const
export type ProgramScope = typeof programScopes[number]

const subjectPatterns = {
  mbbs: /\bm\.?b\.?b\.?s\b|临床医学|\bclinical medicine\b|лечебное дело/iu,
  accounting: /\baccount(?:ing|ancy)\b|会计|бухгалтер/iu,
  computing: /\b(?:computer science|computer technology|cyber(?:space)? security|cybersecurity)\b|计算机|网络空间安全|кибербезопасност|информатик|компьютерные технологии/iu,
} satisfies Record<ProgramScope, RegExp>

export function matchesProgramScope(row: Pick<MatchOpportunity, 'name' | 'slug' | 'subjectName'>, scope: ProgramScope) {
  return subjectPatterns[scope].test(row.subjectName || row.name) || subjectPatterns[scope].test(row.slug.replace(/-/g, ' '))
}
