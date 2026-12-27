import { indexedLocales, type IndexedLocale } from '../../src/i18n/config'
import { currentCases } from '../../src/lib/cases/discovery'
import { programMatchHref } from '../../src/lib/cases/program-intent'
import { classifyProgramField } from '../../src/lib/data/fields'
import { readFieldVerifications } from '../../src/lib/data/field-verification-store'
import { readIdentityAcceptances } from '../../src/lib/data/identity-acceptance-store'
import { selectUnifiedOfficialBundle } from '../../src/lib/data/publication'
import { readValidatedCatalogBundle } from '../../src/lib/data/raw-snapshot'
import { isIndexableProgram } from '../../src/lib/seo/indexability'

export type Entry = {
  path: string
  kind: 'cases' | 'universities' | 'programs'
  handoff: string
  sources: string[]
}

export type Issue = { path: string, issue: string, related?: string }

export type Signals = {
  matches: Set<string>
  caseMatches: string[]
  official: Set<string>
  sources: Set<string>
  citations: Set<string>
  summary: boolean
  input: boolean
}

// Reconstruct the expected URL set from the reviewed inputs, independently of
// the XML being tested. A missing language or a whole lost section must not
// turn into a successful zero-page scan. No external requests or D1 writes.
export function reviewedEntries(today: string, origin: string): Entry[] {
  const data = selectUnifiedOfficialBundle(readValidatedCatalogBundle(), today,
    readIdentityAcceptances(undefined, { strictProjection: true }), readFieldVerifications())
  const schools = new Map(data.universities.map(school => [school.id, school.slug]))
  const programs = data.programs.filter(p => isIndexableProgram(p, data.admissionCycles, today))
  const cases = currentCases(today)
  return indexedLocales.flatMap(locale => {
    const entries: Entry[] = []
    for (const item of cases) {
      const params = new URLSearchParams({ ...item.filters, case: item.slug })
      entries.push({ path: '/' + locale + '/cases/' + item.slug, kind: 'cases',
        handoff: '/' + locale + '/match?' + params + '#match-filters',
        sources: item.sources.map(s => s.url) })
    }
    for (const u of data.universities) {
      entries.push({ path: '/' + locale + '/universities/' + u.slug, kind: 'universities',
        handoff: '/' + locale + '/match?school=' + u.slug + '#match-filters',
        sources: [u.admissionsUrl || u.officialUrl] })
    }
    for (const p of programs) {
      const school = schools.get(p.universityId)
      if (!school) throw Error('Orphaned indexable program ' + p.slug)
      const handoff = programMatchHref(locale, { school, degree: p.degreeLevel, languages: p.teachingLanguages,
        field: classifyProgramField(p), name: p.name.en || p.name.zh || '', slug: p.slug })
      const url = new URL(handoff, origin)
      if (url.origin !== origin || url.searchParams.get('school') !== school || url.searchParams.get('degree') !== p.degreeLevel) {
        throw Error('Missing school or degree for indexable program ' + p.slug)
      }
      entries.push({ path: '/' + locale + '/programs/' + p.slug, kind: 'programs', handoff,
        sources: [p.programUrl] })
    }
    return entries
  })
}

const home = (locale: IndexedLocale) => '/' + locale + '/'

// All sitemap memberships are checked, even in sampled CI. The selected slugs
// are the same for each language and span the catalogue in lexical order.
export function journeyPlan(paths: Set<string>, entries: Entry[], sample?: number) {
  const expected = new Map(entries.map(e => [e.path, e]))
  const issues: Issue[] = []
  const selected = new Set<string>()
  const coverage = indexedLocales.map(locale => {
    const prefix = home(locale)
    const counts = { cases: 0, universities: 0, programs: 0 }
    for (const kind of ['cases', 'universities', 'programs'] as const) {
      const listing = prefix + kind
      const group = entries.filter(e => e.kind === kind && e.path.startsWith(prefix)).map(e => e.path).sort()
      counts[kind] = group.length
      if (!group.length) issues.push({ path: listing, issue: 'empty-journey-category' })
      if (!paths.has(listing)) issues.push({ path: listing, issue: 'missing-journey-index' })
      for (const path of group) if (!paths.has(path)) issues.push({ path, issue: 'missing-journey-entry' })
      if (sample && kind !== 'cases' && sample < group.length) {
        for (let i = 0; i < sample; i++) selected.add(group[Math.floor(i * group.length / sample)])
      } else {
        for (const path of group) selected.add(path)
      }
    }
    selected.add(prefix + 'cases')
    selected.add(prefix + 'match')
    if (!paths.has(prefix + 'match')) issues.push({ path: prefix + 'match', issue: 'missing-match' })
    return { locale, ...counts }
  })
  for (const path of paths) {
    if (/^\/[^/]+\/(?:cases|programs|universities)\/[^/]+$/.test(path) && !expected.has(path)) {
      issues.push({ path, issue: 'unexpected-journey-entry' })
    }
  }
  return { selected, issues, expected, coverage }
}

// Compare decoded search parameters, preserving duplicates, extra keys and
// the scroll target. Duplicate or private parameters cannot silently pass.
export function handoffKey(url: URL) {
  url.searchParams.sort()
  return url.pathname + url.search + url.hash
}

export function journeyIssues(entry: Entry, signal: Signals, origin: string) {
  const issues: string[] = []
  const url = new URL(entry.handoff, origin)
  const expected = handoffKey(url)
  const path = '/' + entry.path.split('/')[1] + '/match'
  if (!signal.matches.has(expected) || url.pathname !== path || url.hash !== '#match-filters') {
    issues.push('match-handoff')
  }
  const sources = entry.sources.map(source => URL.parse(source)).filter((source): source is URL =>
    Boolean(source && source.protocol === 'https:' && source.origin !== origin && !source.username && !source.password))
  if (entry.kind === 'cases') {
    if (!signal.caseMatches.length || signal.caseMatches.some(key => key !== expected)) issues.push('case-handoff')
    const reviewed = new Set(sources.map(source => source.href))
    const covers = (actual: Set<string>) => actual.size === reviewed.size && sources.every(source => actual.has(source.href))
    if (!reviewed.size || sources.length !== entry.sources.length || !covers(signal.sources)) issues.push('case-sources')
    if (!covers(signal.citations)) issues.push('case-citations')
  } else if (!sources.some(source => signal.official.has(source.href))) {
    issues.push('official-source')
  }
  return issues
}
