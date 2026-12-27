import { applicationCases } from './catalog'
import type { ProgramScope } from './program-scope'

// A soft preference can order fully supported options only. It never filters
// the pool or creates a new reason for eligibility.
export function caseSchoolPriority(
  slug: string | undefined,
  today: string,
  profile: { degree?: string; language?: string; field?: string },
  scope?: ProgramScope,
): ReadonlySet<string> | undefined {
  if (!slug) return
  const example = applicationCases.find(item => item.slug === slug)
  if (!example || today < example.reviewed || today > example.validThrough || example.programScope !== scope) return
  const filters = example.filters
  if (filters.degree !== profile.degree || (filters.language ?? '') !== (profile.language ?? '')
    || (filters.field ?? '') !== (profile.field ?? '')) return
  return new Set(example.schools)
}
