import { PROGRAM_FIELD_KEYS } from '../data/program-field-keys'
import { campaignParameters } from './campaign-parameters'

// An explicit finite catalogue, not a hash of arbitrary URL input. Both proxy
// and renderer derive the same internal ID from this deployment's table.
type Params = Record<string, string>
const single = {
  degree: ['bachelor', 'master', 'doctorate', 'language', 'foundation', 'other'],
  discipline: PROGRAM_FIELD_KEYS,
  language: ['English', 'Chinese', 'Bilingual'],
  tuition: ['known', 'unknown', 'under-20000', '20000-40000', 'over-40000'],
  intake: ['spring', 'autumn', 'other'],
  applicationState: ['open', 'upcoming', 'closed', 'rolling', 'dates-published', 'not-announced'],
  scholarship: ['linked'],
  sort: ['name', 'deadline', 'tuition-asc', 'tuition-desc'],
}
const formKeys = new Set([...Object.keys(single), 'q', 'institution', 'city',
  'qsRankMax', 'theRankMax', 'usNewsRankMax', 'arwuRankMax'])
const keys = new Map<string, string>()
const variants = new Map<string, Readonly<Params>>()

function canonical(params: URLSearchParams) {
  params.sort()
  return params.toString()
}

function register(filters: Params) {
  for (const page of ['1', '2', '3']) {
    const values = page === '1' ? filters : { ...filters, page }
    const key = canonical(new URLSearchParams(values))
    if (keys.has(key)) continue
    const section = 'programs-v' + keys.size
    keys.set(key, section)
    // Even an empty submitted form is noindex. Keep it distinct from /programs.
    variants.set(section, Object.freeze(key ? values : { page: '1' }))
  }
}

register({})
for (const [field, options] of Object.entries(single)) {
  for (const option of options) register({ [field]: option })
}
register({ degree: 'master', language: 'English' })
register({ degree: 'bachelor', language: 'English', discipline: 'medicine-health' })
register({ applicationState: 'open', sort: 'deadline' })
// Only combinations offered directly by the list's quick-filter controls.
for (const language of ['', 'English', 'Chinese']) {
  for (const applicationState of ['', 'open', 'upcoming']) {
    for (const tuition of ['', 'under-20000']) {
      for (const scholarship of ['', 'linked']) {
        const filters = Object.entries({ language, applicationState, tuition, scholarship })
        register(Object.fromEntries(filters.filter(([, value]) => value)))
      }
    }
  }
}

export function programVariantParams(section: string) {
  return variants.get(section)
}

export function programSection(params: URLSearchParams): string | undefined {
  const selected = new URLSearchParams()
  const seen = new Set<string>()
  let submitted = false
  for (const [key, value] of params) {
    if (seen.has(key)) return
    seen.add(key)
    if (key === '_rsc' || campaignParameters.has(key)) continue
    submitted = true
    if (key === 'page') {
      if (!['1', '2', '3'].includes(value)) return
      if (value !== '1') selected.set(key, value)
      continue
    }
    // Reject cursor/revision (even if empty), partial pages, unknown fields,
    // and all non-empty user text or IDs. No client string becomes an ISR key.
    if (!formKeys.has(key)) return
    if (!value || (key === 'sort' && value === 'default')) continue
    if (!Object.hasOwn(single, key)) return
    selected.set(key, value)
  }
  return submitted ? keys.get(canonical(selected)) : 'programs'
}
