import type { ProgramDetails } from './types'
import { PROGRAM_DETAIL_SHARD_1 } from './program-detail-shards/prog-detail-1'
import { PROGRAM_DETAIL_SHARD_2 } from './program-detail-shards/prog-detail-2'
import { PROGRAM_DETAIL_SHARD_3 } from './program-detail-shards/prog-detail-3'
import { PROGRAM_DETAIL_SHARD_4 } from './program-detail-shards/prog-detail-4'
import { PROGRAM_DETAIL_SHARD_5 } from './program-detail-shards/prog-detail-5'
import { PROGRAM_DETAIL_SHARD_6 } from './program-detail-shards/prog-detail-6'
import { PROGRAM_DETAIL_SHARD_7 } from './program-detail-shards/prog-detail-7'
import { PROGRAM_DETAIL_SHARD_8 } from './program-detail-shards/prog-detail-8'
import { PROGRAM_DETAIL_SHARD_9 } from './program-detail-shards/prog-detail-9'
import { PROGRAM_DETAIL_SHARD_10 } from './program-detail-shards/prog-detail-10'
import { PROGRAM_DETAIL_SHARD_11 } from './program-detail-shards/prog-detail-11'
import { PROGRAM_DETAIL_SHARD_12 } from './program-detail-shards/prog-detail-12'
import { PROGRAM_DETAIL_SHARD_13 } from './program-detail-shards/prog-detail-13'
import { PROGRAM_DETAIL_SHARD_14 } from './program-detail-shards/prog-detail-14'
import { PROGRAM_DETAIL_SHARD_15 } from './program-detail-shards/prog-detail-15'
import { PROGRAM_DETAIL_SHARD_16 } from './program-detail-shards/prog-detail-16'
import { PROGRAM_DETAIL_SHARD_17 } from './program-detail-shards/prog-detail-17'
import { PROGRAM_DETAIL_SHARD_18 } from './program-detail-shards/prog-detail-18'
import { PROGRAM_DETAIL_SHARD_19 } from './program-detail-shards/prog-detail-19'
import { PROGRAM_DETAIL_SHARD_20 } from './program-detail-shards/prog-detail-20'
import { PROGRAM_DETAIL_SHARD_21 } from './program-detail-shards/prog-detail-21'
import { PROGRAM_DETAIL_SHARD_22 } from './program-detail-shards/prog-detail-22'
import { PROGRAM_DETAIL_SHARD_23 } from './program-detail-shards/prog-detail-23'
import { PROGRAM_DETAIL_SHARD_24 } from './program-detail-shards/prog-detail-24'
import { PROGRAM_DETAIL_SHARD_25 } from './program-detail-shards/prog-detail-25'
import { PROGRAM_DETAIL_SHARD_26 } from './program-detail-shards/prog-detail-26'
import { PROGRAM_DETAIL_SHARD_27 } from './program-detail-shards/prog-detail-27'
import { PROGRAM_DETAIL_SHARD_28 } from './program-detail-shards/prog-detail-28'
import { PROGRAM_DETAIL_SHARD_29 } from './program-detail-shards/prog-detail-29'

/** Bilingual (EN/ZH) program detail enrichment for 2,465 programs (shards 1-29; 100% coverage of all 2,486 official programs). */
export const ENRICHED_PROGRAM_DETAILS: Record<string, ProgramDetails> = {
  ...PROGRAM_DETAIL_SHARD_1,
  ...PROGRAM_DETAIL_SHARD_2,
  ...PROGRAM_DETAIL_SHARD_3,
  ...PROGRAM_DETAIL_SHARD_4,
  ...PROGRAM_DETAIL_SHARD_5,
  ...PROGRAM_DETAIL_SHARD_6,
  ...PROGRAM_DETAIL_SHARD_7,
  ...PROGRAM_DETAIL_SHARD_8,
  ...PROGRAM_DETAIL_SHARD_9,
  ...PROGRAM_DETAIL_SHARD_10,
  ...PROGRAM_DETAIL_SHARD_11,
  ...PROGRAM_DETAIL_SHARD_12,
  ...PROGRAM_DETAIL_SHARD_13,
  ...PROGRAM_DETAIL_SHARD_14,
  ...PROGRAM_DETAIL_SHARD_15,
  ...PROGRAM_DETAIL_SHARD_16,
  ...PROGRAM_DETAIL_SHARD_17,
  ...PROGRAM_DETAIL_SHARD_18,
  ...PROGRAM_DETAIL_SHARD_19,
  ...PROGRAM_DETAIL_SHARD_20,
  ...PROGRAM_DETAIL_SHARD_21,
  ...PROGRAM_DETAIL_SHARD_22,
  ...PROGRAM_DETAIL_SHARD_23,
  ...PROGRAM_DETAIL_SHARD_24,
  ...PROGRAM_DETAIL_SHARD_25,
  ...PROGRAM_DETAIL_SHARD_26,
  ...PROGRAM_DETAIL_SHARD_27,
  ...PROGRAM_DETAIL_SHARD_28,
  ...PROGRAM_DETAIL_SHARD_29,
}

/**
 * Returns the details to display for a program. Existing verified
 * `program.details` always wins; enrichment only fills in when none exist.
 */
export function getProgramDetails(
  slug: string,
  existingDetails?: ProgramDetails | null,
): ProgramDetails | undefined {
  if (existingDetails) return existingDetails
  return Object.hasOwn(ENRICHED_PROGRAM_DETAILS, slug) ? ENRICHED_PROGRAM_DETAILS[slug] : undefined
}
