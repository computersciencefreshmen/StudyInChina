import type { ProgramDetails } from './types'
import { PROGRAM_DETAIL_SHARD_1 } from './program-detail-shards/prog-detail-1'
import { PROGRAM_DETAIL_SHARD_2 } from './program-detail-shards/prog-detail-2'

/** Bilingual (EN/ZH) program detail enrichment for 120 programs (Wave C shards 1-2). */
export const ENRICHED_PROGRAM_DETAILS: Record<string, ProgramDetails> = {
  ...PROGRAM_DETAIL_SHARD_1,
  ...PROGRAM_DETAIL_SHARD_2,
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
