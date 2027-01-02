import type { ProgramCatalogFilters } from '../program-catalog'

// Operational counters only. No URLs, values, user identifiers, or arbitrary
// parameter names. Emit a small batch per 12 requests and stop per instance.
// Tails may be lost when instances retire. These are samples, not billing data.
function counter(event: string) {
  const counts = new Map<string, number>()
  let seen = 0
  return (bucket: string) => {
    if (process.env.VERCEL_ENV !== 'production' || process.env.NODE_ENV !== 'production' || seen >= 1200) return
    counts.set(bucket, (counts.get(bucket) ?? 0) + 1)
    if (++seen % 12) return
    console.info(event, JSON.stringify(Object.fromEntries(counts)))
    counts.clear()
  }
}

const route = counter('atlas-list-route-v1')
const render = counter('atlas-list-render-v1')

export function observeProgramRoute(
  mode: 'plain' | 'campaign' | 'variant' | 'reset' | 'retired' | 'sparse' | 'dynamic' | 'bypass' | 'midnight',
  headers: Headers,
) {
  const transport = headers.has('next-router-prefetch') || headers.get('purpose') === 'prefetch'
    ? 'prefetch' : headers.has('rsc') ? 'rsc' : 'html'
  route(mode + '.' + transport)
}

export function observeProgramRender(filters: ProgramCatalogFilters, revision: string) {
  const version = filters.cursor ? 'cursor' : !filters.revision ? 'none' : filters.revision === revision ? 'current' : 'stale'
  const position = filters.partialPage ? (filters.page > 1 ? 'both' : 'partial')
    : filters.page > 3 ? 'deep' : filters.page > 1 ? 'early' : 'first'
  const facets = [filters.degree, filters.discipline, filters.language, filters.tuition, filters.intake,
    filters.applicationState, filters.scholarship, filters.sort !== 'default', filters.qsRankMax, filters.theRankMax,
    filters.usNewsRankMax, filters.arwuRankMax].filter(Boolean).length
  const selection = filters.query ? 'search' : filters.institution ? 'school' : filters.city ? 'city'
    : facets > 1 ? 'many' : facets ? 'one' : 'all'
  render(version + '.' + position + '.' + selection)
}
