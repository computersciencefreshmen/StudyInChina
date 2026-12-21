import type { ProgramDetails } from './types'
import { PROGRAM_DETAIL_SHARD_1 } from './program-detail-shards/prog-detail-1'
import { PROGRAM_DETAIL_SHARD_2 } from './program-detail-shards/prog-detail-2'
import { PROGRAM_DETAIL_SHARD_3 } from './program-detail-shards/prog-detail-3'
import { PROGRAM_DETAIL_SHARD_4 } from './program-detail-shards/prog-detail-4'
import { PROGRAM_DETAIL_SHARD_5 } from './program-detail-shards/prog-detail-5'
import { PROGRAM_DETAIL_SHARD_6 } from './program-detail-shards/prog-detail-6'
import { PROGRAM_DETAIL_SHARD_7 } from './program-detail-shards/prog-detail-7'

/** Bilingual (EN/ZH) program detail enrichment for 520 programs (shards 1-7). */
export const ENRICHED_PROGRAM_DETAILS: Record<string, ProgramDetails> = {
  ...PROGRAM_DETAIL_SHARD_1,
  ...PROGRAM_DETAIL_SHARD_2,
  ...PROGRAM_DETAIL_SHARD_3,
  ...PROGRAM_DETAIL_SHARD_4,
  ...PROGRAM_DETAIL_SHARD_5,
  ...PROGRAM_DETAIL_SHARD_6,
  ...PROGRAM_DETAIL_SHARD_7,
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
