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
const schoolFilters: Params[] = [
  ...single.degree.map(degree => ({ degree })),
  ...single.language.map(language => ({ language })),
  { scholarship: 'linked' }, { tuition: 'under-20000' }, { applicationState: 'open' }, { applicationState: 'upcoming' },
]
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

export function programVariantParams(section: string): Readonly<Params> | undefined {
  const school = /^programs-(s|rs)(\d+)(?:-(\d+))?$/.exec(section)
  if (school) {
    const institution = schools[Number(school[2])]
    if (!institution) return
    if (school[3] !== undefined) {
      const extra = schoolFilters[Number(school[3])]
      if (!extra || school[1] !== 's') return
      return { institution, ...extra }
    }
    return school[1] === 'rs' ? { institution, revision: 'expired' } : { institution }
  }
  const reset = /^programs-[rf](\d+)(?:-(\d+))?$/.exec(section)
  if (!reset) return variants.get(section)
  const id = 'programs-v' + reset[1]
  const values = variants.get(id)
  if (!values || (values.page && values.page !== '1')) return
  const entry = reset[2] === undefined ? undefined : entryFilters[Number(reset[2])]
  if (reset[2] !== undefined && (!entry || !quickFilters.has(id))) return
  if (section.startsWith('programs-f')) return entry ? { ...values, ...entry } : undefined
  // An expired link has the same first-page results as a new search, with
  // its own reset notice. Neither the old digest nor either offset is used.
  return { ...values, ...entry, revision: 'expired' }
}

function entrySection(selected: URLSearchParams, expired: boolean) {
  const direct = keys.get(canonical(selected))
  if (direct) return expired ? direct.replace('programs-v', 'programs-r') : direct
  if (selected.has('page')) return
  // Starting from a degree or field landing page, the same quick controls
  // can be combined. Encode only a known entry index and known quick set.
  const index = entryFilters.findIndex(entry => 'degree' in entry
    ? entry.degree === selected.get('degree') : entry.discipline === selected.get('discipline'))
  if (index < 0) return
  selected.delete('degree' in entryFilters[index] ? 'degree' : 'discipline')
  const quick = keys.get(canonical(selected))
  if (quick && quickFilters.has(quick)) return quick.replace('programs-v', expired ? 'programs-r' : 'programs-f') + '-' + index
}

// A retired digest always resets BOTH pagers. Collapse its old URL before
// rendering. Keep all actual filters and attribution, and do not redirect
// a search containing user text, unknown controls, or an ambiguous offset.
export function expiredProgramDestination(params: URLSearchParams, today: string) {
  const revision = params.get('revision')
  if (!revision || !isExpiredProgramWebRevision(revision, today)) return
  const cleaned = new URLSearchParams()
  const seen = new Set<string>()
  let filtered = false
  for (const [key, value] of params) {
    if (seen.has(key)) return
    seen.add(key)
    if (key === 'revision') continue
    if (key === 'page' || key === 'partialPage') {
      if (!/^[1-9]\d{0,8}$/.test(value)) return
      continue
    }
    if (campaignParameters.has(key)) {
      if (value && !publicTags.get(key)?.has(value)) return
    } else {
      if (!formKeys.has(key) || (key === 'q' && value)) return
      if (!value || (key === 'sort' && value === 'default')) continue
      // Collected schools can use a normalized multilingual name, with
      // spaces, instead of a slug. This only preserves a filter on redirect.
      const valid = key === 'institution' ? /^[\p{L}\p{N}_.: -]{1,200}$/u : /^[a-zA-Z0-9_-]{1,200}$/
      if (!valid.test(value)) return
      filtered = true
    }
    cleaned.set(key, value)
  }
  // Parameterized results retain noindex even for an otherwise empty query.
  if (!filtered) cleaned.set('page', '1')
  cleaned.sort()
  return cleaned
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
  // Only a school and one finite preset, never arbitrary combinations.
  if (selected.has('institution')) {
    const schoolIndex = schools.indexOf(selected.get('institution')!)
    if (schoolIndex < 0) return
    if (selected.size === 2 && !reset) {
      const preset = schoolFilters.findIndex(row => Object.entries(row).every(([k,v]) => selected.get(k) === v))
      return preset < 0 ? undefined : 'programs-s' + schoolIndex + '-' + preset
    }
    if (selected.size !== 1) return
    return (reset ? 'programs-rs' : 'programs-s') + schoolIndex
  }
  return submitted ? entrySection(selected, Boolean(reset)) : 'programs'
}
