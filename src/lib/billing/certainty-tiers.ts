export const CERTAINTY_TIER_IDS = [
  'certainty_shortlist_report',
  'certainty_consult_1v1',
  'certainty_csc_review',
  'certainty_csc_coaching',
] as const

export type CertaintyTierId = (typeof CERTAINTY_TIER_IDS)[number]

export interface CertaintyTierDefinition {
  id: CertaintyTierId
  priceDisplay: string
  minUsd: number
  maxUsd: number
  deliveryWindow: string
  checkoutEnvVar:
    | 'PADDLE_LINK_CERTAINTY_SHORTLIST'
    | 'PADDLE_LINK_CERTAINTY_CONSULT'
    | 'PADDLE_LINK_CERTAINTY_CSC_REVIEW'
    | 'PADDLE_LINK_CERTAINTY_CSC_COACHING'
  featured?: boolean
}

export const CERTAINTY_TIERS: readonly CertaintyTierDefinition[] = [
  {
    id: 'certainty_shortlist_report',
    priceDisplay: '$49',
    minUsd: 49,
    maxUsd: 49,
    deliveryWindow: '48h',
    checkoutEnvVar: 'PADDLE_LINK_CERTAINTY_SHORTLIST',
  },
  {
    id: 'certainty_consult_1v1',
    priceDisplay: '$79',
    minUsd: 79,
    maxUsd: 79,
    deliveryWindow: '45 min',
    checkoutEnvVar: 'PADDLE_LINK_CERTAINTY_CONSULT',
  },
  {
    id: 'certainty_csc_review',
    priceDisplay: '$99',
    minUsd: 99,
    maxUsd: 99,
    deliveryWindow: '72h',
    checkoutEnvVar: 'PADDLE_LINK_CERTAINTY_CSC_REVIEW',
    featured: true,
  },
  {
    id: 'certainty_csc_coaching',
    priceDisplay: '$699–$999',
    minUsd: 699,
    maxUsd: 999,
    deliveryWindow: 'Multi-week',
    checkoutEnvVar: 'PADDLE_LINK_CERTAINTY_CSC_COACHING',
  },
] as const

const TIER_BY_ID = new Map<CertaintyTierId, CertaintyTierDefinition>(
  CERTAINTY_TIERS.map((tier) => [tier.id, tier]),
)

export function isCertaintyTierId(value: string): value is CertaintyTierId {
  return TIER_BY_ID.has(value as CertaintyTierId)
}

export function getCertaintyTier(id: CertaintyTierId): CertaintyTierDefinition {
  const tier = TIER_BY_ID.get(id)
  if (!tier) {
    throw new Error(`Unknown certainty tier: ${id}`)
  }
  return tier
}

export function resolveCertaintyCheckoutUrl(
  tierId: CertaintyTierId,
  env: Record<string, string | undefined> = process.env,
): string | null {
  const tier = getCertaintyTier(tierId)
  const raw = env[tier.checkoutEnvVar]?.trim()
  if (!raw) return null
  try {
    const parsed = new URL(raw)
    return parsed.protocol === 'https:' ? parsed.toString() : null
  } catch {
    return null
  }
}
