// Read the locally built site over loopback only. Never execute scripts, visit
// external links, follow a redirect or submit student forms.
import { parse, parseFragment, type DefaultTreeAdapterTypes as Tree } from 'parse5'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseArgs } from 'node:util'
import { indexedLocales as locales, isPublicLocale } from '../../src/i18n/config'
import { cvMatchEntry } from '../../src/i18n/cv-match-entry'
import { getTodayDate } from '../../src/lib/data/freshness'
import { handoffKey, journeyIssues, journeyPlan, reviewedEntries, type Issue, type Signals } from './discovery-journeys'

const canonical = 'https://studyinchinaatlas.com'
const allowedPath = new RegExp('^/(' + locales.join('|') + ')(?:/[a-zA-Z0-9_-]+)*$', 'u')
const optionalSchema = /^\/[^/]+\/(?:about|contact|terms|privacy|refund|account-deletion|disclaimer|data-policy|updates)$/u
const normal = (s: string) => s.normalize('NFC').trim().replace(/\s+/gu, ' ')
const hidden = new Set(['script', 'svg', 'style', 'noscript', 'template'])
function textOf(node: Tree.Node): string {
  if ('value' in node) return node.value
  return 'childNodes' in node ? node.childNodes.map(textOf).join('') : ''
}

function walk(root: Tree.ParentNode, visit: (element: Tree.Element, main: boolean, parentMain: boolean) => void, main = false) {
  for (const child of root.childNodes) {
    if (!('tagName' in child)) continue
    const inMain = (main || child.tagName === 'main') && !child.attrs.some(attr =>
      attr.name === 'hidden' || (attr.name === 'aria-hidden' && attr.value === 'true'))
    visit(child, inMain, main)
    if (!hidden.has(child.tagName)) walk(child, visit, inMain)
  }
}

export function discoveryPaths(xml: string) {
  const paths = new Set<string>()
  walk(parseFragment(xml), node => {
    if (node.tagName !== 'loc') return
    const raw = textOf(node).trim()
    const url = new URL(raw)
    if (raw !== canonical + url.pathname || !allowedPath.test(url.pathname) || paths.has(url.pathname)) {
      throw Error('Unexpected or repeated sitemap URL: ' + url.pathname)
    }
    paths.add(url.pathname)
  })
  if (!locales.every(lang => paths.has('/' + lang))) throw Error('Sitemap missing a public homepage')
  return paths
}

export function discoveryPage(path: string, html: string, robots = '') {
  const lang = path.split('/')[1]
  const entry = path === '/' + lang + '/match' && isPublicLocale(lang) ? cvMatchEntry(lang) : undefined
  let fileInput = false, uploadButton = false, manualButton = false
  const links = new Set<string>()
  const direct = new Set<string>()
  const signals: Signals = {
    matches: new Set(), caseMatches: [], official: new Set(), sources: new Set(), citations: new Set(), summary: false, input: false,
  }
  const alternates = new Map<string, string>()
  const titles: string[] = [], descriptions: string[] = [], headings: string[] = [], addresses: string[] = []
  const issues: string[] = []
  let schemas = 0
  let blocked = /\b(?:noindex|none)\b/i.test(robots)
  walk(parse(html), (node, main, parentMain) => {
    const attrs: Record<string, string> = Object.fromEntries(node.attrs.map(a => [a.name, a.value]))
    const tag = node.tagName
    if (main && attrs['data-program-detail-state'] === 'summary') signals.summary = true
    // The initial page hides its native file input and defers the manual
    // form. Require both visible actions and an enabled backing picker.
    if (entry && !('disabled' in attrs) && attrs['aria-disabled'] !== 'true') {
      if (parentMain && tag === 'input' && attrs.type === 'file') fileInput = true
      if (main && tag === 'button') {
        const label = normal(attrs['aria-label'] || textOf(node))
        uploadButton ||= label === normal(entry.upload)
        manualButton ||= label === normal(entry.manual)
      }
    }
    if (tag === 'html' && attrs.lang !== lang) issues.push('html-lang')
    if (tag === 'title') titles.push(normal(textOf(node)))
    if (tag === 'h1') headings.push(normal(textOf(node)))
    if (tag === 'meta') {
      if (attrs.name === 'description') descriptions.push(normal(attrs.content || ''))
      if (/^(robots|googlebot|bingbot)$/i.test(attrs.name)) blocked ||= /\b(?:noindex|none)\b/i.test(attrs.content)
    }
    if (tag === 'link' && attrs.rel === 'canonical') addresses.push(attrs.href)
    if (tag === 'link' && attrs.rel === 'alternate' && attrs.hreflang) {
      if (alternates.has(attrs.hreflang)) issues.push('duplicate-alternate')
      alternates.set(attrs.hreflang, attrs.href)
    }
    if (tag === 'script' && attrs.type === 'application/ld+json') {
      try {
        const obj = JSON.parse(textOf(node))
        const entries = Array.isArray(obj) ? obj : obj?.['@graph'] ?? [obj]
        if (!Array.isArray(entries) || !entries.length || entries.some(item => !item?.['@type'])) issues.push('untyped-schema')
        else {
          schemas++
          for (const item of entries) {
            if (item['@type'] !== 'Article' || item.inLanguage !== lang || item.url !== canonical + path) continue
            if (Array.isArray(item.citation)) for (const citation of item.citation) {
              signals.citations.add(URL.parse(citation?.url)?.href ?? 'invalid')
            }
          }
        }
      } catch { issues.push('invalid-jsonld') }
    }
    if (tag === 'a' && attrs.href) {
      const url = URL.parse(attrs.href, canonical + path)
      if (!url) { issues.push('invalid-link'); return }
      if (main && attrs['aria-disabled'] !== 'true' && normal(textOf(node))) {
        const event = attrs['data-growth-event']
        if (event === 'source_open') signals.sources.add(url.href)
        if (event === 'official_open') signals.official.add(url.href)
        const local = url.origin === canonical && !url.username && !url.password
        if (event === 'case_match_click') signals.caseMatches.push(local ? handoffKey(url) : 'invalid')
        if (local && url.pathname === '/' + lang + '/match') signals.matches.add(handoffKey(url))
      }
      if (url.origin !== canonical || !allowedPath.test(url.pathname)) return
      // Query variants may be noindex. Do not count them as clean paths into the index.
      links.add(url.pathname)
      if (!url.search && !/\bnofollow\b/i.test(attrs.rel)) direct.add(url.pathname)
    }
  })
  if (titles.length !== 1 || !titles[0]) issues.push('title')
  if (descriptions.length !== 1 || !descriptions[0]) issues.push('description')
  if (headings.length !== 1 || !headings[0]) issues.push('h1')
  if (addresses.length !== 1 || addresses[0] !== canonical + path) issues.push('canonical')
  if (blocked) issues.push('noindex')
  if (alternates.get(lang) !== canonical + path || !alternates.has('x-default')) issues.push('language-links')
  if (!schemas && !optionalSchema.test(path)) issues.push('missing-schema')
  signals.input = fileInput && uploadButton && manualButton
  if (signals.summary) issues.push('indexed-summary')
  return { path, title: titles[0], description: descriptions[0], links, direct, alternates, schemas, issues, signals }
}

type Page = ReturnType<typeof discoveryPage>

// A temporarily incomplete directory page is useful to visitors, but it
// must stay out of the index until the full evidence is available again.
export function checkUnlistedSummary(path: string, html: string, robots = '') {
  if (!/\sdata-program-detail-state=["']summary["']/.test(html)) return false
  const page = discoveryPage(path, html, robots)
  if (!page.signals.summary) return false
  if (!page.issues.includes('noindex')) throw Error('indexable-summary')
  return true
}

export function auditJourneys(pages: Page[], plan: ReturnType<typeof journeyPlan>) {
  const byPath = new Map(pages.map(row => [row.path, row]))
  const issues = [...plan.issues]
  for (const path of plan.selected) {
    const page = byPath.get(path)
    if (!page) { issues.push({ path, issue: 'missing-journey-page' }); continue }
    for (const locale of locales) {
      const other = path.replace(/^\/[^/]+/, '/' + locale)
      if (page.alternates.get(locale) !== canonical + other) issues.push({ path, issue: 'journey-alternate', related: other })
    }
    const entry = plan.expected.get(path)
    if (entry) {
      for (const issue of journeyIssues(entry, page.signals, canonical)) issues.push({ path, issue })
    } else if (path.endsWith('/match') && !page.signals.input) {
      issues.push({ path, issue: 'missing-match-input' })
    } else if (path.endsWith('/cases')) {
      for (const item of plan.expected.keys()) {
        if (item.startsWith(path + '/') && !page.direct.has(item)) issues.push({ path, issue: 'missing-case-link', related: item })
      }
    }
  }
  return issues
}

export function discoveryReport(pages: Page[], paths: Set<string>, checkReachability = true) {
  const byPath = new Map(pages.map(row => [row.path, row]))
  const issues: Issue[] = []
  const additional = new Map<string, string>()
  const unique = { title: new Map<string, string>(), description: new Map<string, string>() }
  for (const row of pages) {
    const { path } = row
    for (const issue of row.issues) issues.push({ path, issue })
    for (const field of ['title', 'description'] as const) {
      if (!row[field]) continue
      const first = unique[field].get(row[field])
      if (first) issues.push({ path, issue: 'duplicate-' + field, related: first })
      else unique[field].set(row[field], path)
    }
    for (const [lang, url] of row.alternates) {
      const target = url?.startsWith(canonical + '/') ? url.slice(canonical.length) : ''
      const other = byPath.get(target)
      if (!other || (lang !== 'x-default' && target.split('/')[1] !== lang)
        || other.alternates.get(path.split('/')[1]) !== canonical + path) {
        issues.push({ path, issue: 'alternate-' + lang, related: target })
      }
    }
    for (const next of row.links) if (!paths.has(next) && !additional.has(next)) additional.set(next, path)
  }
  // A partial set does not contain all paths from home. Its metadata and
  // language links can still be audited within each complete translation set.
  if (!checkReachability) return { issues, reach: [], additional }
  // Breadth-first search gives the shortest number of ordinary links from each homepage.
  const depth = new Map<string, number>()
  const reach = locales.map(lang => {
    const home = '/' + lang
    const queue: string[] = []
    if (byPath.has(home)) { queue.push(home); depth.set(home, 0) }
    for (const path of queue) {
      for (const next of byPath.get(path)!.direct) {
        if (!next.startsWith(home + '/') || !byPath.has(next) || depth.has(next)) continue
        depth.set(next, depth.get(path)! + 1)
        queue.push(next)
      }
    }
    return { lang, reachable: queue.length, maxDepth: depth.get(queue.at(-1)!) ?? null }
  })
  for (const path of paths) {
    if (!byPath.has(path)) issues.push({ path, issue: 'missing-page' })
    else if (!depth.has(path)) issues.push({ path, issue: 'unreachable' })
  }
  return { issues, reach, additional }
}

async function main() {
  const { values: { port, links, sample, 'journeys-only': journeysOnly } } = parseArgs({ options: {
    port: { type: 'string' }, links: { type: 'boolean', default: false },
    'journeys-only': { type: 'boolean', default: false }, sample: { type: 'string' },
  } })
  if (!port || !/^\d{4,5}$/u.test(port) || Number(port) < 1024 || Number(port) > 65535) {
    throw Error('Supply a local Next.js port with --port 3196 [--links | --journeys-only [--sample=12]]')
  }
  if (journeysOnly && links) throw Error('Use --links only for full scans')
  if (sample !== undefined && (!journeysOnly || !/^[1-9]\d*$/u.test(sample) || !Number.isSafeInteger(Number(sample)))) {
    throw Error('--sample requires --journeys-only and a positive integer')
  }
  const request = async (path: string) => {
    if (path !== '/sitemap.xml' && !allowedPath.test(path)) throw Error('Non-public path')
    const res = await fetch('http://127.0.0.1:' + port + path, {
      redirect: 'manual', signal: AbortSignal.timeout(30000), headers: { 'user-agent': 'AtlasDiscoveryAudit/1.0' },
    })
    if (res.status !== 200) { await res.body?.cancel(); throw Error('HTTP ' + res.status) }
    return res
  }
  const today = getTodayDate()
  const paths = discoveryPaths(await (await request('/sitemap.xml')).text())
  const plan = journeyPlan(paths, reviewedEntries(today, canonical), sample ? Number(sample) : undefined)
  const pages: Page[] = []
  const errors: Issue[] = []
  async function run(items: string[], action: (path: string) => Promise<void>) {
    let index = 0
    const worker = async () => {
      while (index < items.length) {
        const path = items[index++]
        try {
          await action(path)
        } catch (error) {
          errors.push({ path, issue: error instanceof Error ? error.message : 'request' })
        }
      }
    }
    await Promise.all([worker(), worker(), worker()])
  }
  await run(journeysOnly ? [...plan.selected].filter(path => paths.has(path)) : [...paths], async path => {
    const res = await request(path)
    pages.push(discoveryPage(path, await res.text(), res.headers.get('x-robots-tag') ?? ''))
  })
  const { issues, reach, additional } = discoveryReport(pages, paths, !journeysOnly)
  issues.push(...auditJourneys(pages, plan))
  let summaryDetails = 0
  if (links) await run([...additional.keys()], async path => {
    const res = await request(path)
    // Non-indexed directory entries may fall back to the verified index if
    // detail storage is unavailable. Report degraded coverage separately.
    if (path.includes('/programs/')) {
      if (checkUnlistedSummary(path, await res.text(), res.headers.get('x-robots-tag') ?? '')) summaryDetails++
    } else await res.arrayBuffer()
  })
  for (const error of errors) issues.push({ ...error, related: additional.get(error.path) })
  const examples = issues.toSorted((a, b) => a.path.localeCompare(b.path)).slice(0, 40)
  const counts = issues.reduce<Record<string, number>>((totals, { issue }) => {
    totals[issue] = (totals[issue] ?? 0) + 1
    return totals
  }, Object.create(null))
  console.log(JSON.stringify({ ok: !issues.length, sitemap: paths.size, fetched: pages.length, reach: journeysOnly ? undefined : reach,
    journeys: { only: journeysOnly, sample: sample ? Number(sample) : null, date: today,
      available: plan.coverage, selected: plan.selected.size, fetched: pages.filter(p => plan.selected.has(p.path)).length },
    withSchema: pages.filter(row => row.schemas).length, extraLinks: journeysOnly ? undefined : additional.size,
    checkedExtraLinks: links ? additional.size : 0, summaryDetails: links ? summaryDetails : undefined, counts, examples }))
  if (issues.length) process.exitCode = 1
}

if (process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1])) {
  main().catch(error => { console.error(error.message); process.exitCode = 2 })
}
