import type { LocalizedText } from './types'
import { CITY_SHARD_SUMMARIES as CITY_SHARD_1_SUMMARIES } from './city-shards/city-shard-1'
import { CITY_SHARD_SUMMARIES as CITY_SHARD_2_SUMMARIES } from './city-shards/city-shard-2'
import { CITY_SHARD_SUMMARIES as CITY_SHARD_3_SUMMARIES } from './city-shards/city-shard-3'

const MIN_BASE_SUMMARY_CHARS = 60

/** Six-locale editorial summaries for every city (Wave B shards 1-3). */
export const CITY_SUMMARIES: Record<string, LocalizedText> = {
  ...CITY_SHARD_1_SUMMARIES,
  ...CITY_SHARD_2_SUMMARIES,
  ...CITY_SHARD_3_SUMMARIES,
}

/**
 * Returns the city summary to display. A base summary (>= 60 chars in English)
 * wins for the locales it carries; enrichment fills the remaining locales or
 * replaces a missing/short base entirely.
 */
export function getCitySummary(slug: string, fallback?: LocalizedText | null): LocalizedText | null {
  const enriched = Object.hasOwn(CITY_SUMMARIES, slug) ? CITY_SUMMARIES[slug] : undefined
  const usable = (fallback?.en?.trim().length ?? 0) >= MIN_BASE_SUMMARY_CHARS
  if (!usable) return enriched ?? fallback ?? null
  if (!enriched) return fallback ?? null
  const merged: LocalizedText = { ...enriched }
  for (const [locale, value] of Object.entries(fallback ?? {}) as Array<[keyof LocalizedText, string | undefined]>) {
    if (value?.trim()) merged[locale] = value
  }
  return merged
}
