import 'server-only'
import { cache } from 'react'
import type { LaunchLocale } from '@/i18n/config'
import { getCatalogData } from '@/lib/data/load'
import type { MatchOpportunity } from '@/lib/student-matching'
import { studentMatchCatalog } from '@/lib/student-matching-data'
import { supportsEvaluation } from './coverage'

// Discovery can include unverified leads. Only the strict catalog is eligible
// for a paid evaluation. Keep this independent of credentials so users can
// still check coverage when checkout is closed. React cache is request-scoped.
export const getEvaluationCatalog = cache(async (locale: LaunchLocale, today: string) => {
  const strictData = await getCatalogData()
  const byCycle = new Map<string, MatchOpportunity>()
  for (const row of studentMatchCatalog(strictData, locale, today)) {
    if (supportsEvaluation(row)) byCycle.set(row.cycleId, row)
  }
  return { strictData, byCycle }
})
