import { expect, it } from 'vitest'
import { cvMatchEntry } from '@/i18n/cv-match-entry'
import { auditJourneys, checkUnlistedSummary, discoveryPage, discoveryPaths, discoveryReport } from '../../scripts/quality/audit-discovery'
import { journeyIssues, journeyPlan, type Entry } from '../../scripts/quality/discovery-journeys'

const site = 'https://studyinchinaatlas.com'
function sitemap(...paths: string[]) {
  return '<urlset>' + paths.map(path => '<url><loc>' + site + path + '</loc></url>').join('') + '</urlset>'
}
function html(path: string, content = '') {
  const lang = path.split('/')[1]
  return `<!doctype html><html lang="${lang}"><head>
    <title>${path}</title><meta name="description" content="Body of ${path}">
    <link rel="canonical" href="${site + path}">
    <link rel="alternate" hreflang="${lang}" href="${site + path}">
    <link rel="alternate" hreflang="x-default" href="${site + path}">
    <script type="application/ld+json">{"@type":"WebPage"}</script>
    </head><body><h1>Student help</h1>${content}</body></html>`
}

it('rejects repeated, offsite or private paths before making any requests', () => {
  const homes = ['/zh', '/ru', '/en']
  for (const extra of ['/en', '/api/private', '/en/cases?student=data', '/en/../../api/inbox', '//other.test/en']) {
    expect(() => discoveryPaths(sitemap(...homes, extra))).toThrow()
  }
  expect(() => discoveryPaths(sitemap(...homes).replace(site, 'https://elsewhere.example'))).toThrow()
  expect(() => discoveryPaths(sitemap('/en'))).toThrow()
})

it('checks same-language links from home and keeps an example parent for each unlisted path', () => {
  const paths = discoveryPaths(sitemap('/en', '/zh', '/ru', '/en/cases', '/en/cases/sample'))
  const markup = new Map([
    ['/en', '<a href="/en/cases">Index</a><a href="/en/references">References</a>'],
    ['/en/cases', '<a href="/en/cases/sample#budget">Example</a>'],
    ['/zh', '<a href="/en/cases/sample">English</a><a href="https://outside.example/zh/">Offsite</a>'],
  ])
  const result = () => discoveryReport([...paths].map(p => discoveryPage(p, html(p, markup.get(p)))), paths)
  expect(result().issues).toEqual([])
  expect(result().reach[0]).toMatchObject({ reachable: 3, maxDepth: 2 })
  expect([...result().additional]).toEqual([['/en/references', '/en']])
  markup.set('/en/cases', '<a href="/en/cases/sample?utm_source=test">Filtered</a><a rel="nofollow" href="/en/cases/sample">Nofollow</a>')
  expect(result().issues).toContainEqual({ path: '/en/cases/sample', issue: 'unreachable' })
})

it('detects an incomplete title, conflicting metadata and incorrect translation targets', () => {
  const path = '/en'
  const doc = html(path, '<svg><title>Icon</title></svg><h1>Second title</h1>')
    .replace('<title>/en', '<title> ')
    .replace('rel="canonical"', 'rel="removed"')
    .replace('hreflang="en"', 'hreflang="zh"')
    .replace('{"@type":"WebPage"}', '{')
  const page = discoveryPage(path, doc, 'Googlebot: noindex')
  expect(page.issues).toEqual(expect.arrayContaining(['title', 'h1', 'noindex', 'language-links', 'invalid-jsonld', 'canonical']))
  const result = discoveryReport([page], new Set([path]))
  expect(result.issues.some(v => v.issue === 'alternate-zh')).toBe(true)
})

it('detects repeated snippets and alternates with missing return links', () => {
  const a = discoveryPage('/en', html('/en', '<link rel="alternate" hreflang="zh" href="' + site + '/zh">'))
  const b = discoveryPage('/zh', html('/zh').replace('Body of /zh', 'Body of /en').replace('<title>/zh', '<title>/en'))
  const report = discoveryReport([a, b], new Set(['/en', '/zh']))
  expect(report.issues.map(v => v.issue)).toEqual(expect.arrayContaining(['duplicate-title', 'duplicate-description', 'alternate-zh']))
})

const source = 'https://admissions.university.edu.cn/notice'
const anchor = (href: string, event: string) => '<a href="' + href + '" data-growth-event="' + event + '">Follow</a>'
function handoffIssues(entry: Entry, content: string, header = '') {
  const page = discoveryPage(entry.path, html(entry.path, header + '<main>' + content + '</main>'))
  return journeyIssues(entry, page.signals, site)
}

it.each(['en', 'zh', 'ru'] as const)('checks both entry choices on the default %s Match page', locale => {
  const path = '/' + locale + '/match'
  const { upload, manual } = cvMatchEntry(locale)
  const input = '<input hidden type="file">'
  const picker = '<button><span>' + upload + '</span></button>'
  const edit = '<button aria-expanded="false">' + manual + '</button>'
  const ready = (body: string) => discoveryPage(path, html(path,
    picker + edit + '<main>' + body + '</main>')).signals.input
  expect(ready(input + picker + edit)).toBe(true)
  expect(ready(input + picker)).toBe(false)
  expect(ready(input + edit)).toBe(false)
  expect(ready(picker + edit)).toBe(false)
  expect(ready(input + picker + '<aside hidden>' + edit + '</aside>')).toBe(false)
  expect(ready(input + picker + edit.replace('<button', '<button disabled'))).toBe(false)
  expect(ready('<form><input type="search"></form>')).toBe(false)
})

it('checks case handoffs, visible evidence, and citations against the same reviewed record', () => {
  const entry: Entry = { kind: 'cases', path: '/zh/cases/example', sources: [source],
    handoff: '/zh/match?case=example&degree=master#match-filters' }
  const link = anchor('/zh/match?degree=master&amp;case=example#match-filters', 'case_match_click')
  const article = (url: string) => '<script type="application/ld+json">' + JSON.stringify({
    '@type': 'Article', inLanguage: 'zh', url: site + entry.path, citation: [{ url }],
  }) + '</script>'
  const evidence = anchor(source, 'source_open') + article(source)
  expect(handoffIssues(entry, link + evidence)).toEqual([])
  expect(handoffIssues(entry, link + evidence + link.replace('master', 'bachelor'))).toContain('case-handoff')
  expect(handoffIssues(entry, link + article(source), anchor(source, 'source_open'))).toContain('case-sources')
  expect(handoffIssues(entry, link + anchor(source, 'source_open') + article(source + '/other'))).toContain('case-citations')
  for (const bad of ['/en/match?degree=master&case=example#match-filters', '/zh/match?case=example&degree=master',
    '/zh/match?case=example&degree=master&case=example#match-filters', '/zh/match?degree=master&case=wrong#match-filters',
    '/zh/match?degree=master&case=example&budget=10000#match-filters', 'https://other.example' + entry.handoff]) {
    expect(handoffIssues(entry, anchor(bad, 'case_match_click') + evidence)).toContain('match-handoff')
  }
})

it('requires actionable programme and university links inside the main page', () => {
  const evidence = anchor(source, 'official_open')
  for (const kind of ['programs', 'universities'] as const) {
    const entry: Entry = { path: '/ru/' + kind + '/one', kind, sources: [source],
      handoff: '/ru/match?school=one' + (kind === 'programs' ? '&degree=doctorate&subject=computing' : '') + '#match-filters' }
    const button = anchor(entry.handoff, '')
    expect(handoffIssues(entry, evidence + button)).toEqual([])
    expect(handoffIssues(entry, evidence + button.replace('school=one', 'school=two'))).toContain('match-handoff')
    expect(handoffIssues(entry, evidence, button)).toContain('match-handoff')
    expect(handoffIssues(entry, evidence + '<aside hidden>' + button + '</aside>')).toContain('match-handoff')
    expect(handoffIssues(entry, button + anchor(source + '/alternate', 'official_open'))).toContain('official-source')
  }
  const page = discoveryPage('/en/programs/example', html('/en/programs/example',
    '<main><article data-program-detail-state="summary"></article></main>'))
  expect(page.issues).toContain('indexed-summary')
})

it('accepts a temporary summary only outside the sitemap with noindex', () => {
  const path = '/zh/programs/example'
  const doc = html(path, '<main><section data-program-detail-state="summary">Later</section></main>')
  expect(checkUnlistedSummary(path, doc, 'noindex, follow')).toBe(true)
  expect(checkUnlistedSummary(path, doc.replace('</head>', '<meta name="robots" content="noindex"></head>'))).toBe(true)
  expect(() => checkUnlistedSummary(path, doc)).toThrow('indexable-summary')
  expect(checkUnlistedSummary(path, html(path))).toBe(false)
})

it('samples shared slugs deterministically and checks catalogue completeness outside the sample', () => {
  const entries: Entry[] = [], paths = new Set<string>()
  for (const lang of ['en', 'zh', 'ru']) {
    paths.add('/' + lang + '/match')
    for (const kind of ['cases', 'programs', 'universities'] as const) {
      paths.add('/' + lang + '/' + kind)
      for (const slug of ['a', 'b', 'c', 'd']) {
        const path = '/' + lang + '/' + kind + '/' + slug
        entries.push({ path, kind, handoff: '/' + lang + '/match?school=example#match-filters', sources: [source] })
        paths.add(path)
      }
    }
  }
  const plan = journeyPlan(paths, entries, 2)
  expect(plan.issues).toEqual([])
  expect(plan.selected.size).toBe(3 * (2 + 4 + 2 + 2))
  expect(plan.selected).toEqual(journeyPlan(paths, entries.slice().reverse(), 2).selected)
  expect(journeyPlan(paths, [], 2).issues.map(i => i.issue)).toContain('empty-journey-category')
  paths.delete('/ru/programs/d')
  paths.delete('/zh/match')
  paths.add('/en/cases/expired')
  const narrowed = journeyPlan(paths, entries, 2)
  expect(narrowed.selected.has('/ru/programs/d')).toBe(false)
  expect(narrowed.issues.map(i => i.issue)).toEqual(expect.arrayContaining(['missing-journey-entry', 'missing-match', 'unexpected-journey-entry']))
  const pages = [discoveryPage('/en/cases', html('/en/cases')), discoveryPage('/zh/match', html('/zh/match'))]
  expect(auditJourneys(pages, plan).map(i => i.issue)).toEqual(expect.arrayContaining([
    'missing-journey-page', 'missing-match-input', 'missing-case-link', 'journey-alternate',
  ]))
})
