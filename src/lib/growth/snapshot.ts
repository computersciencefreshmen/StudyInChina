import { entryPages } from './entries'
import { growthMedia, growthSources } from './schema'
import type { growthReport } from './server'

type Report = Awaited<ReturnType<typeof growthReport>>
type Counts = Report['conversion']['all']
const metrics = [
  'visits', 'attempts', 'results', 'verified', 'verifiedShortlists', 'verifiedChecks', 'prices', 'inquiries', 'paid',
] as const
const sources: Set<string> = new Set(growthSources)
const media: Set<string> = new Set(growthMedia)
const cases = new Set(Object.keys(entryPages).filter(code =>
  entryPages[code as keyof typeof entryPages].startsWith('cases/')))

function caseKey(value: string) {
  const parts = value.split('/')
  const [source, locale, medium, code] = parts
  return parts.length === 4 && sources.has(source) && ['en', 'zh', 'ru'].includes(locale)
    && media.has(medium) && cases.has(code)
}

function row(key: string, totals: Counts) {
  const counts = Object.fromEntries(metrics.map(field => {
    if (!Number.isSafeInteger(totals[field]) || totals[field] < 0) throw Error('invalid_metric')
    return [field, totals[field]]
  }))
  return { key, counts }
}

// Project the requested counters only. Never stringify the server response:
// it contains readiness information and can gain more fields in the future.
export function growthSnapshot({ since, until, conversion }: Pick<Report, 'since' | 'until' | 'conversion'>) {
  const rows = [
    row('all', conversion.all),
    ...conversion.source.map(({ label, counts }) => {
      if (!sources.has(label)) throw Error('invalid_source')
      return row(label, counts)
    }),
    ...conversion.firstCase.map(({ label, counts }) => {
      if (!caseKey(label)) throw Error('invalid_segment')
      return row(label, counts)
    }),
  ]
  return {
    format: 'atlas-growth-v1', since: new Date(since).toISOString(), until: new Date(until).toISOString(), rows,
  }
}
