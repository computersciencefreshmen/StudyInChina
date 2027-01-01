import type { RealityCheckSummary } from '@/lib/data/types'

export type PublicRealityCheck = Omit<RealityCheckSummary, 'tier2Insights'>

// Strip paid text on the server, before crossing the client component boundary.
// Keep this explicit so newly added fields are private until reviewed.
export function publicRealityCheck(summary: RealityCheckSummary): PublicRealityCheck {
  const { entityType, slug, monthlyLivingCostCny, dormReality, englishClassroomScore,
    headlineWatchOut, communitySourcesCount, updatedAt } = summary
  return { entityType, slug, monthlyLivingCostCny, dormReality, englishClassroomScore,
    headlineWatchOut, communitySourcesCount, updatedAt }
}
