import type { Scholarship } from './types'
import type { ScholarshipEnrichment } from './scholarship-2027-enrichment'
import {
  SHARD_ADDITIONS as SHARD_1_ADDITIONS,
  SHARD_ENRICHMENT as SHARD_1_ENRICHMENT,
} from './scholarship-shards/shard-1-csc'
import {
  SHARD_ADDITIONS as SHARD_2_ADDITIONS,
  SHARD_ENRICHMENT as SHARD_2_ENRICHMENT,
} from './scholarship-shards/shard-2-prov-city-a'
import {
  SHARD_ADDITIONS as SHARD_3_ADDITIONS,
  SHARD_ENRICHMENT as SHARD_3_ENRICHMENT,
} from './scholarship-shards/shard-3-prov-city-b'
import {
  SHARD_ADDITIONS as SHARD_4_ADDITIONS,
  SHARD_ENRICHMENT as SHARD_4_ENRICHMENT,
} from './scholarship-shards/shard-4-uni-a'
import {
  SHARD_ADDITIONS as SHARD_5_ADDITIONS,
  SHARD_ENRICHMENT as SHARD_5_ENRICHMENT,
} from './scholarship-shards/shard-5-uni-b'
import {
  SHARD_ADDITIONS as SHARD_6_ADDITIONS,
  SHARD_ENRICHMENT as SHARD_6_ENRICHMENT,
} from './scholarship-shards/shard-6-uni-c'
import {
  SHARD_ADDITIONS as SHARD_7_ADDITIONS,
  SHARD_ENRICHMENT as SHARD_7_ENRICHMENT,
} from './scholarship-shards/shard-7-other'
import {
  SHARD_ADDITIONS as SHARD_8_ADDITIONS,
  SHARD_ENRICHMENT as SHARD_8_ENRICHMENT,
} from './scholarship-shards/shard-8-gaps'
import {
  SHARD_ADDITIONS as SHARD_9_ADDITIONS,
  SHARD_ENRICHMENT as SHARD_9_ENRICHMENT,
} from './scholarship-shards/shard-9-gaps-a'
import {
  SHARD_ADDITIONS as SHARD_10_ADDITIONS,
  SHARD_ENRICHMENT as SHARD_10_ENRICHMENT,
} from './scholarship-shards/shard-10-gaps-b'
import {
  SHARD_ADDITIONS as SHARD_11_ADDITIONS,
  SHARD_ENRICHMENT as SHARD_11_ENRICHMENT,
} from './scholarship-shards/shard-11-provincial-2027'
import {
  SHARD_ADDITIONS as SHARD_12_ADDITIONS,
  SHARD_ENRICHMENT as SHARD_12_ENRICHMENT,
} from './scholarship-shards/shard-12-belt-road-cis-2027'
import {
  SHARD_ADDITIONS as SHARD_13_ADDITIONS,
  SHARD_ENRICHMENT as SHARD_13_ENRICHMENT,
} from './scholarship-shards/shard-13-regional-2027'
import {
  SHARD_ADDITIONS as SHARD_14_ADDITIONS,
  SHARD_ENRICHMENT as SHARD_14_ENRICHMENT,
} from './scholarship-shards/shard-14-stem-med-2027'
import {
  SHARD_ADDITIONS as SHARD_15_ADDITIONS,
  SHARD_ENRICHMENT as SHARD_15_ENRICHMENT,
} from './scholarship-shards/shard-15-arts-biz-2027'
import {
  SHARD_ADDITIONS as SHARD_16_ADDITIONS,
  SHARD_ENRICHMENT as SHARD_16_ENRICHMENT,
} from './scholarship-shards/shard-16-intl-2027'
import {
  SHARD_ADDITIONS as SHARD_17_ADDITIONS,
  SHARD_ENRICHMENT as SHARD_17_ENRICHMENT,
} from './scholarship-shards/shard-17-grad-research-2027'
import {
  SHARD_ADDITIONS as SHARD_18_ADDITIONS,
  SHARD_ENRICHMENT as SHARD_18_ENRICHMENT,
} from './scholarship-shards/shard-18-coastal-belt-2027'
import {
  SHARD_ADDITIONS as SHARD_19_ADDITIONS,
  SHARD_ENRICHMENT as SHARD_19_ENRICHMENT,
} from './scholarship-shards/shard-19-central-west-2027'
import {
  SHARD_ADDITIONS as SHARD_20_ADDITIONS,
  SHARD_ENRICHMENT as SHARD_20_ENRICHMENT,
} from './scholarship-shards/shard-20-flagship-csc-2027'
import {
  SHARD_ADDITIONS as SHARD_21_ADDITIONS,
  SHARD_ENRICHMENT as SHARD_21_ENRICHMENT,
} from './scholarship-shards/shard-21-silk-road-2027'
import {
  SHARD_ADDITIONS as SHARD_22_ADDITIONS,
  SHARD_ENRICHMENT as SHARD_22_ENRICHMENT,
} from './scholarship-shards/shard-22-joint-institutes-2027'
import {
  SHARD_ADDITIONS as SHARD_23_ADDITIONS,
  SHARD_ENRICHMENT as SHARD_23_ENRICHMENT,
} from './scholarship-shards/shard-23-municipal-city-2027'
import {
  SHARD_ADDITIONS as SHARD_24_ADDITIONS,
  SHARD_ENRICHMENT as SHARD_24_ENRICHMENT,
} from './scholarship-shards/shard-24-stem-medical-2027'
import {
  SHARD_ADDITIONS as SHARD_25_ADDITIONS,
  SHARD_ENRICHMENT as SHARD_25_ENRICHMENT,
} from './scholarship-shards/shard-25-clec-talent-2027'
import {
  SHARD_ADDITIONS as SHARD_26_ADDITIONS,
  SHARD_ENRICHMENT as SHARD_26_ENRICHMENT,
} from './scholarship-shards/shard-26-excellence-2027'
import {
  SHARD_ADDITIONS as SHARD_27_ADDITIONS,
  SHARD_ENRICHMENT as SHARD_27_ENRICHMENT,
} from './scholarship-shards/shard-27-zero-gap-2027'
import {
  SHARD_ADDITIONS as SHARD_28_ADDITIONS,
  SHARD_ENRICHMENT as SHARD_28_ENRICHMENT,
} from './scholarship-shards/shard-28-doctoral-merit-2027'
import {
  SHARD_ADDITIONS as SHARD_29_ADDITIONS,
  SHARD_ENRICHMENT as SHARD_29_ENRICHMENT,
} from './scholarship-shards/shard-29-masters-excellence-2027'

function dedupeScholarships(items: readonly Scholarship[]): Scholarship[] {
  const seenIds = new Set<string>()
  const seenSlugs = new Set<string>()
  const deduped: Scholarship[] = []

  for (const item of items) {
    if (seenIds.has(item.id) || seenSlugs.has(item.slug)) continue
    seenIds.add(item.id)
    seenSlugs.add(item.slug)
    deduped.push(item)
  }

  return deduped
}

/**
 * Aggregated 2027 enrichment records across all 26 verified scholarship shards.
 */
export const SHARD_SCHOLARSHIP_ENRICHMENT: Record<string, ScholarshipEnrichment> = {
  ...SHARD_1_ENRICHMENT,
  ...SHARD_2_ENRICHMENT,
  ...SHARD_3_ENRICHMENT,
  ...SHARD_4_ENRICHMENT,
  ...SHARD_5_ENRICHMENT,
  ...SHARD_6_ENRICHMENT,
  ...SHARD_7_ENRICHMENT,
  ...SHARD_8_ENRICHMENT,
  ...SHARD_9_ENRICHMENT,
  ...SHARD_10_ENRICHMENT,
  ...SHARD_11_ENRICHMENT,
  ...SHARD_12_ENRICHMENT,
  ...SHARD_13_ENRICHMENT,
  ...SHARD_14_ENRICHMENT,
  ...SHARD_15_ENRICHMENT,
  ...SHARD_16_ENRICHMENT,
  ...SHARD_17_ENRICHMENT,
  ...SHARD_18_ENRICHMENT,
  ...SHARD_19_ENRICHMENT,
  ...SHARD_20_ENRICHMENT,
  ...SHARD_21_ENRICHMENT,
  ...SHARD_22_ENRICHMENT,
  ...SHARD_23_ENRICHMENT,
  ...SHARD_24_ENRICHMENT,
  ...SHARD_25_ENRICHMENT,
  ...SHARD_26_ENRICHMENT,
  ...SHARD_27_ENRICHMENT,
  ...SHARD_28_ENRICHMENT,
  ...SHARD_29_ENRICHMENT,
}

/**
 * Flagship official scholarships added across all 26 shards, strictly deduplicated
 * by both `id` and `slug`.
 */
export const EXPANDED_SCHOLARSHIPS: Scholarship[] = dedupeScholarships([
  ...SHARD_1_ADDITIONS,
  ...SHARD_2_ADDITIONS,
  ...SHARD_3_ADDITIONS,
  ...SHARD_4_ADDITIONS,
  ...SHARD_5_ADDITIONS,
  ...SHARD_6_ADDITIONS,
  ...SHARD_7_ADDITIONS,
  ...SHARD_8_ADDITIONS,
  ...SHARD_9_ADDITIONS,
  ...SHARD_10_ADDITIONS,
  ...SHARD_11_ADDITIONS,
  ...SHARD_12_ADDITIONS,
  ...SHARD_13_ADDITIONS,
  ...SHARD_14_ADDITIONS,
  ...SHARD_15_ADDITIONS,
  ...SHARD_16_ADDITIONS,
  ...SHARD_17_ADDITIONS,
  ...SHARD_18_ADDITIONS,
  ...SHARD_19_ADDITIONS,
  ...SHARD_20_ADDITIONS,
  ...SHARD_21_ADDITIONS,
  ...SHARD_22_ADDITIONS,
  ...SHARD_23_ADDITIONS,
  ...SHARD_24_ADDITIONS,
  ...SHARD_25_ADDITIONS,
  ...SHARD_26_ADDITIONS,
  ...SHARD_27_ADDITIONS,
  ...SHARD_28_ADDITIONS,
  ...SHARD_29_ADDITIONS,
])

const EXPANDED_SCHOLARSHIPS_BY_SLUG = new Map<string, Scholarship>(
  EXPANDED_SCHOLARSHIPS.map((item) => [item.slug, item]),
)

export function getExpandedScholarshipBySlug(slug: string): Scholarship | undefined {
  return EXPANDED_SCHOLARSHIPS_BY_SLUG.get(slug)
}

/**
 * Returns `base` followed by non-colliding expanded scholarship additions,
 * deduplicated strictly by both `id` and `slug`.
 */
export function getMergedCatalogScholarships(base: readonly Scholarship[]): Scholarship[] {
  return dedupeScholarships([...base, ...EXPANDED_SCHOLARSHIPS])
}
