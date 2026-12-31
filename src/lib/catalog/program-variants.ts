import { PROGRAM_FIELD_KEYS } from '../data/program-field-keys'
import { campaignParameters } from './campaign-parameters'
import { isExpiredProgramWebRevision } from './program-web-revision'
import { growthCampaigns, growthMedia, growthSources } from '../growth/labels'

// Next can include the initial browser URL in its router bootstrap even when
// the rewrite target has no search string. Share only public campaign codes.
const publicTags = new Map<string, ReadonlySet<string>>([
  ['utm_source', new Set([...growthSources, 'twitter'])],
  ['utm_medium', new Set(growthMedia)],
  ['utm_campaign', new Set(growthCampaigns)],
])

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
const quickFilters = new Set<string>()
const schools = (process.env.ATLAS_PUBLIC_PROGRAM_SCHOOLS ?? '').split(',').filter(Boolean)
const entryFilters = [
  ...single.degree.map(degree => ({ degree })),
  ...single.discipline.map(discipline => ({ discipline })),
]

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
        const selection = Object.fromEntries(filters.filter(([, value]) => value))
        register(selection)
        quickFilters.add(keys.get(canonical(new URLSearchParams(selection)))!)
      }
    }
  }
}

export function programVariantParams(section: string) {
  const school = /^programs-(s|rs)(\d+)$/.exec(section)
  if (school) {
    const institution = schools[Number(school[2])]
    if (!institution) return
    return school[1] === 'rs' ? { institution, revision: 'expired' } : { institution }
  }
  const reset = /^programs-r(\d+)(?:-(\d+))?$/.exec(section)
  if (!reset) return variants.get(section)
  const id = 'programs-v' + reset[1]
  const values = variants.get(id)
  if (!values || (values.page && values.page !== '1')) return
  const entry = reset[2] === undefined ? undefined : entryFilters[Number(reset[2])]
  if (reset[2] !== undefined && (!entry || !quickFilters.has(id))) return
  // An expired link has the same first-page results as a new search, with
  // its own reset notice. Neither the old digest nor either offset is used.
  return { ...values, ...entry, revision: 'expired' }
}

function resetSection(selected: URLSearchParams) {
  const direct = keys.get(canonical(selected))
  if (direct) return direct.replace('programs-v', 'programs-r')
  // Starting from a degree or field landing page, the same quick controls
  // can be combined. Encode only a known entry index and known quick set.
  const index = entryFilters.findIndex(entry => 'degree' in entry
    ? entry.degree === selected.get('degree') : entry.discipline === selected.get('discipline'))
  if (index < 0) return
  selected.delete('degree' in entryFilters[index] ? 'degree' : 'discipline')
  const quick = keys.get(canonical(selected))
  if (quick && quickFilters.has(quick)) return quick.replace('programs-v', 'programs-r') + '-' + index
}

export function programSection(params: URLSearchParams, today?: string): string | undefined {
  const selected = new URLSearchParams()
  const seen = new Set<string>()
  const revision = params.get('revision')
  const reset = today && revision && isExpiredProgramWebRevision(revision, today)
  let submitted = false
  for (const [key, value] of params) {
    if (seen.has(key)) return
    seen.add(key)
    if (key === '_rsc') continue
    if (campaignParameters.has(key)) {
      if (value && !publicTags.get(key)?.has(value)) return
      continue
    }
    submitted = true
    if (reset && key === 'revision') continue
    if (reset && (key === 'page' || key === 'partialPage')) {
      if (!/^[1-9]\d{0,8}$/.test(value)) return
      continue
    }
    if (key === 'page') {
      if (!['1', '2', '3'].includes(value)) return
      if (value !== '1') selected.set(key, value)
      continue
    }
    // Reject active or ambiguous revisions, cursors, partial pages, unknown fields,
    // and all non-empty user text. No client string becomes an ISR key.
    if (!formKeys.has(key)) return
    if (!value || (key === 'sort' && value === 'default')) continue
    if (!Object.hasOwn(single, key) && key !== 'institution') return
    selected.set(key, value)
  }
  // Bound this to single-school landing pages. Never multiply the full
  // institution list by degrees, quick filters or pagination.
  if (selected.has('institution')) {
    if (selected.size !== 1) return
    const schoolIndex = schools.indexOf(selected.get('institution')!)
    if (schoolIndex < 0) return
    return (reset ? 'programs-rs' : 'programs-s') + schoolIndex
  }
  if (reset) return resetSection(selected)
  return submitted ? keys.get(canonical(selected)) : 'programs'
}
