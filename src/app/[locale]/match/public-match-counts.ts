import 'server-only'
import { unstable_cache } from 'next/cache'
import type { LaunchLocale } from '@/i18n/config'
import type { PoolBannerCounts } from '@/i18n/match-results'
import { getTodayDate } from '@/lib/data/freshness'
import { getProgramFeedIndex, type ProgramFeedIndex } from '@/lib/program-feed'

type Counts = Required<PoolBannerCounts>

// One generation per supported locale. No request, promise, catalogue row,
// session or search context is retained here.
const latest = new Map<LaunchLocale, { generation: string; counts: Counts; persisted: boolean }>()

// Defer the directory module on plain visits. Keep the loader, never its
// promise or a caller's school selection.
let directoryLoader: typeof import('@/lib/data/load').getUnifiedCatalogData | undefined
export async function matchDirectory(today: string) {
  directoryLoader ??= (await import('@/lib/data/load')).getUnifiedCatalogData
  return directoryLoader(today)
}

async function calculate(locale: LaunchLocale, today: string, feed?: ProgramFeedIndex, allowFallback = false): Promise<Counts> {
  // Keep the large publication and evaluation modules off the cache-hit path.
  const [data, { getEvaluationCatalog }, { combineProgramRecords, unifiedCatalogRevision }] =
    await Promise.all([matchDirectory(today), import('@/lib/billing/evaluation-catalog'), import('@/lib/unified-programs')])
  const { byCycle } = await getEvaluationCatalog(locale, today)
  const programs = new Set<string>()
  const universities = new Set<string>()
  for (const row of byCycle.values()) {
    programs.add(row.id)
    universities.add(row.universitySlug ?? row.university)
  }
  let fullCatalogTotal: number
  try {
    const revision = feed && unifiedCatalogRevision(data, feed.revision, today)
    fullCatalogTotal = combineProgramRecords(data, feed?.programs ?? [], today, revision).items.length
  } catch (error) {
    if (!feed || !allowFallback) throw error
    fullCatalogTotal = combineProgramRecords(data, [], today).items.length
  }
  return {
    activeCycles: byCycle.size,
    activePrograms: programs.size,
    activeUniversities: universities.size,
    fullCatalogTotal,
    evaluatedTotal: Math.max(0, fullCatalogTotal - programs.size),
  }
}

function validCounts(value: Counts) {
  const { activeCycles, activePrograms, activeUniversities, fullCatalogTotal, evaluatedTotal } = value
  return Object.keys(value).length === 5
    && [activeCycles, activePrograms, activeUniversities, fullCatalogTotal, evaluatedTotal]
      .every(count => Number.isSafeInteger(count) && count >= 0)
    && activeCycles >= activePrograms && activePrograms >= activeUniversities
    && evaluatedTotal === Math.max(0, fullCatalogTotal - activePrograms)
}

/** Public coverage only. A stored count never authorizes a checkout or an evaluation. */
export async function publicMatchCounts(locale: LaunchLocale, today: string, allowDataCache: boolean): Promise<Counts> {
  let feed: ProgramFeedIndex
  try {
    feed = await getProgramFeedIndex()
  } catch {
    return calculate(locale, today)
  }

  // A production JSON deployment pins the reviewed directory and exclusions.
  // Remote backends and mutable/fallback feeds must always consult their source.
  const deployment = process.env.VERCEL_DEPLOYMENT_ID
  if (deployment && process.env.VERCEL_ENV === 'production' && (process.env.CATALOG_BACKEND || 'json') === 'json'
    && Object.isFrozen(feed.programs) && /^[a-f0-9]{64}$/.test(feed.revision)) {
    const parts = ['match-counts-v1', deployment, today, feed.revision, locale]
    const generation = JSON.stringify(parts)
    const entry = latest.get(locale)
    const current = entry?.generation === generation ? entry.counts : undefined
    if (current && (!allowDataCache || entry?.persisted)) return current
    try {
      const compute = async () => {
        const counts = current ?? await calculate(locale, today, feed)
        // The strict catalogue resolves its own Shanghai day. Never publish a
        // result under yesterday's key if a cold start crosses midnight.
        if (getTodayDate() !== today) throw new Error('match_counts_day_changed')
        return counts
      }
      const counts = allowDataCache
        ? await unstable_cache(compute, parts, { revalidate: 86_400 })()
        : await compute()
      if (validCounts(counts)) {
        latest.set(locale, { generation, counts: Object.freeze(counts), persisted: allowDataCache })
        return counts
      }
    } catch {
      // A cache outage must leave matching available. Do not retain a fallback
      // count under a healthy publication's key.
    }
    if (current) return current
  }

  return calculate(locale, today, feed, true)
}
