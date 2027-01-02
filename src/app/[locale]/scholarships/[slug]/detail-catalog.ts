import { getMergedCatalogScholarships } from '@/lib/data/scholarship-expanded-catalog'
import type { DataBundle, Source } from '@/lib/data/types'
import { scholarshipComparisons } from '@/lib/scholarship-discovery'

function buildCatalog(data: DataBundle, today: string) {
  // The merge already deduplicates both IDs and slugs, keeping base records
  // ahead of bundled additions. Never add an arbitrary request key to the map.
  const catalog = Object.freeze(getMergedCatalogScholarships(data.scholarships))
  const bySlug = new Map(catalog.map(item => [item.slug, item]))
  return {
    today,
    find: (slug: string) => bySlug.get(slug),
    related: scholarshipComparisons(catalog, today),
  }
}

const catalogs = new WeakMap<DataBundle, ReturnType<typeof buildCatalog>>()

// The normal loader validates the publication receipts before returning the
// bundle. A new generation or Shanghai day cannot inherit an old comparison.
export function scholarshipDetailCatalog(data: DataBundle, today: string) {
  if (!Object.isFrozen(data) || !Object.isFrozen(data.scholarships)) return buildCatalog(data, today)
  const cached = catalogs.get(data)
  if (cached?.today === today) return cached
  const next = buildCatalog(data, today)
  if (data.scholarships.every(Object.isFrozen)) catalogs.set(data, next)
  return next
}

type OrderedSource = { source: Source; position: number }
const indexes = new WeakMap<Source[], Map<string, OrderedSource[]>>()

export function scholarshipSources(sources: Source[], ids: string[]) {
  if (!ids.length) return []
  if (!Object.isFrozen(sources)) return sources.filter(source => ids.includes(source.id))
  let index = indexes.get(sources)
  if (!index) {
    if (!sources.every(Object.isFrozen)) return sources.filter(source => ids.includes(source.id))
    index = new Map()
    for (const [position, source] of sources.entries()) {
      const row = { source, position }
      const previous = index.get(source.id)
      if (previous) previous.push(row)
      else index.set(source.id, [row])
    }
    indexes.set(sources, index)
  }
  // Preserve filter() order, including the primary official citation, even
  // when an award lists IDs out of order or repeats an ID.
  return [...new Set(ids)].flatMap(id => index.get(id) ?? [])
    .sort((a, b) => a.position - b.position).map(row => row.source)
}
