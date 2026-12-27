import type { MatchOpportunity } from '@/lib/student-matching'
import type { ProductSku, StudentEntitlementState } from './types'

// Evaluations must use the same strict projection as /api/cv-program-fit.
// A catalog entry without a current, supported cycle cannot be sold.
export function supportsEvaluation(row: MatchOpportunity) {
  return Boolean(row.cycleId?.trim()) && !row.needsRefresh && (!row.verificationTier || row.verificationTier === 'verified')
    && (row.applicationState === 'open' || row.applicationState === 'rolling'
      || row.applicationState === 'upcoming' || row.applicationState === 'dates-published')
}

// The entitlements endpoint already normalizes expired passes. A free trial
// records evalCycleIds too. Only unlockedCycleIds prove single-cycle access.
export function hasPaidAccess(
  entitlement: Pick<StudentEntitlementState, 'status' | 'tier' | 'unlockedCycleIds' | 'paidUntil'> | null | undefined,
  sku: ProductSku,
  targetCycleId?: string,
) {
  if (entitlement?.status !== 'active' || !entitlement.paidUntil) return false
  if (sku === 'tier3_doc_polish' || sku === 'tier3_1v1_diagnosis') return false
  if (entitlement.tier === 'tier2_season') return true
  return sku === 'tier1_single_eval' && entitlement.tier === 'tier1_single'
    && Boolean(targetCycleId && entitlement.unlockedCycleIds?.includes(targetCycleId))
}

export async function waitForPaidAccess<T extends { entitlement: StudentEntitlementState | null }>(
  read: () => Promise<T | null>, sku: ProductSku, targetCycleId?: string,
) {
  for (let attempt = 0; attempt < 5; attempt += 1) {
    if (attempt > 0) await new Promise(resolve => setTimeout(resolve, 1200))
    const result = await read()
    if (result && hasPaidAccess(result.entitlement, sku, targetCycleId)) return result
  }
  return null
}
