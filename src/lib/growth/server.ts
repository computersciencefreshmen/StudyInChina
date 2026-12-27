import 'server-only'

import { createHash } from 'node:crypto'
import { TursoSqlDriver } from '@/lib/billing/ledger'
import { applicationCases } from '@/lib/cases/catalog'
import { growthEventNames, type GrowthContext, type GrowthEvent, type LandingKind } from './schema'
import { entryPages } from './entries'

const DAY = 86_400_000
const growthSchema = `
CREATE TABLE IF NOT EXISTS growth_events (
  session_key TEXT NOT NULL,
  source TEXT NOT NULL,
  medium TEXT NOT NULL,
  campaign TEXT NOT NULL,
  locale TEXT NOT NULL,
  case_slug TEXT NOT NULL,
  event TEXT NOT NULL,
  recorded_at INTEGER NOT NULL,
  PRIMARY KEY (session_key, case_slug, event)
);
CREATE INDEX IF NOT EXISTS growth_events_time ON growth_events(recorded_at);
CREATE TABLE IF NOT EXISTS growth_entries (
  session_key TEXT PRIMARY KEY,
  landing TEXT NOT NULL,
  recorded_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS growth_entries_time ON growth_entries(recorded_at);
CREATE TABLE IF NOT EXISTS growth_checkouts (
  checkout_key TEXT PRIMARY KEY,
  session_key TEXT NOT NULL,
  source TEXT NOT NULL,
  medium TEXT NOT NULL,
  campaign TEXT NOT NULL,
  locale TEXT NOT NULL,
  case_slug TEXT NOT NULL,
  created_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS growth_checkouts_time ON growth_checkouts(created_at)
`

type Driver = Pick<TursoSqlDriver, 'exec' | 'batch'>
let remote: { url: string; token: string; driver: Driver } | undefined

// Local development only. Never silently report a serverless process's local
// counters as a production funnel. SQLite runs the same statements as Turso.
function localDriver(): Driver {
  const state = globalThis as typeof globalThis & { atlasGrowthDb?: Driver }
  if (state.atlasGrowthDb) return state.atlasGrowthDb
  const { DatabaseSync } = process.getBuiltinModule('node:sqlite')
  const db = new DatabaseSync(':memory:')
  db.exec(growthSchema)
  state.atlasGrowthDb = {
    async exec(sql, params = []) {
      const rows = db.prepare(sql).all(...params)
      return { rows: rows as Awaited<ReturnType<Driver['exec']>>['rows'], rowsAffected: 0 }
    },
    async batch(statements) {
      for (const { sql, params = [] } of statements) db.prepare(sql).run(...params)
    },
  }
  return state.atlasGrowthDb
}

function database() {
  const url = process.env.TURSO_DATABASE_URL?.trim()
  const token = process.env.TURSO_AUTH_TOKEN?.trim()
  if (url && token) {
    if (remote?.url !== url || remote.token !== token) {
      remote = { url, token, driver: new TursoSqlDriver(url, token, growthSchema) }
    }
    return remote.driver
  }
  if (process.env.NODE_ENV !== 'production' && !url && !token) return localDriver()
  throw new Error('growth_storage_unconfigured')
}

export function validCaseSlug(slug: string) {
  return !slug || applicationCases.some(item => item.slug === slug)
}

export function optedOut(headers: Headers) {
  return headers.get('dnt') === '1' || headers.get('sec-gpc') === '1'
}

function contextValues(input: GrowthContext) {
  return [
    createHash('sha256').update(input.sessionId.toLowerCase()).digest('hex'),
    input.source, input.medium, input.campaign, input.locale, input.caseSlug,
  ]
}

let nextCleanup = 0
async function write(sql: string, params: (string | number)[], now: number, landing?: LandingKind, entry?: GrowthEvent['entry']) {
  const db = database()
  const cleanup = now >= nextCleanup
  const statements = [{ sql, params }]
  if (landing) statements.push({
    sql: 'INSERT INTO growth_entries (session_key, landing, recorded_at) VALUES (?, ?, ?) ON CONFLICT DO NOTHING',
    // A fixed code keeps old category-only rows readable, with no URL storage
    // and no extra write per visit. Neither enum permits a slash.
    params: [params[0], entry ? landing + '/' + entry : landing, now],
  })
  if (cleanup) {
    statements.push(
      { sql: 'DELETE FROM growth_events WHERE recorded_at < ?', params: [now - 90 * DAY] },
      { sql: 'DELETE FROM growth_entries WHERE recorded_at < ?', params: [now - 90 * DAY] },
      { sql: 'DELETE FROM growth_checkouts WHERE created_at < ?', params: [now - DAY] },
    )
  }
  await db.batch(statements)
  if (cleanup) nextCleanup = now + 60 * 60 * 1000
}

const contextColumns = 'session_key, source, medium, campaign, locale, case_slug'

const receipts = ['contact_submitted', 'plan_inquiry', 'program_inquiry', 'service_inquiry'] as const
type Receipt = typeof receipts[number]
export function recordGrowthEvent(event: GrowthEvent | (GrowthContext & { event: Receipt })) {
  const now = Date.now()
  return write(
    `INSERT INTO growth_events (${contextColumns}, event, recorded_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?) ON CONFLICT DO NOTHING`,
    [...contextValues(event), event.event, now], now, event.event === 'visit' ? event.landing : undefined,
    event.event === 'visit' ? event.entry : undefined,
  )
}

// Only a digest of the provider's random checkout reference is retained for
// the 24h handoff. No subject, order number or buyer details enter analytics.
export function linkGrowthCheckout(key: string, input: GrowthContext) {
  const now = Date.now()
  return write(
    `INSERT INTO growth_checkouts (checkout_key, ${contextColumns}, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?) ON CONFLICT DO NOTHING`,
    [key, ...contextValues(input), now], now,
  )
}

export function recordGrowthPurchase(key: string, event: 'purchase' | 'purchase_test') {
  const now = Date.now()
  return write(
    `INSERT INTO growth_events (${contextColumns}, event, recorded_at)
      SELECT ${contextColumns}, ?, ? FROM growth_checkouts
      WHERE checkout_key = ? AND created_at >= ? ON CONFLICT DO NOTHING`,
    [event, now, key, now - DAY], now,
  )
}

function emptyCounts(): Record<string, number> {
  return Object.fromEntries([...growthEventNames, ...receipts, 'case_activated', 'purchase', 'purchase_test'].map(name => [name, 0]))
}

type Breakdown = Pick<GrowthContext, 'source' | 'medium' | 'campaign' | 'caseSlug'> & { counts: Record<string, number> }

// Compute overlaps in the database. A repeated search, a later case, a lost
// visit beacon or a payment from the previous window must never inflate a rate.
// Neither raw paths nor per-visit identifiers leave the database in the report.
const funnelCounts = {
  visits: 'COUNT(*)',
  attempts: 'SUM(attempt)',
  successful: 'SUM(attempt * results)',
  results: 'SUM(results)',
  verified: 'SUM(results * verified)',
  verifiedShortlists: 'SUM(results * verified * shortlist)',
  verifiedChecks: 'SUM(results * verified * shortlist * checked_source)',
  verifiedInquiries: 'SUM(results * verified * inquiry)',
  noResults: 'SUM(attempt * empty_result * (1 - results))',
  matchErrors: 'SUM(attempt * failed * (1 - results))',
  prices: 'SUM(priced)',
  resultPrices: 'SUM(results * priced)',
  interest: 'SUM(interested)',
  priceInterest: 'SUM(priced * interested)',
  interestInquiries: 'SUM(interested * inquiry)',
  messages: 'SUM(submitted)',
  received: 'SUM(submitted * contacted)',
  lost: 'SUM(submitted * contact_error * (1 - contacted))',
  inquiries: 'SUM(inquiry)',
  priceInquiries: 'SUM(priced * inquiry)',
  contacts: 'SUM(contacted)',
  starts: 'SUM(started)',
  priceStarts: 'SUM(priced * started)',
  ready: 'SUM(started * ready)',
  converted: 'SUM(started * paid)',
  paid: 'SUM(paid)',
} as const
type FunnelCounts = Record<keyof typeof funnelCounts, number>
const columns = Object.entries(funnelCounts)
const blank = () => Object.fromEntries(columns.map(([name]) => [name, 0])) as FunnelCounts

async function conversionReport(since: number, until: number) {
  const cohorts = await database().exec(`
    WITH windowed AS (
      SELECT * FROM growth_events WHERE recorded_at BETWEEN ? AND ?
    ), entries AS (
      SELECT session_key, source, medium, campaign, locale,
        ROW_NUMBER() OVER (PARTITION BY session_key ORDER BY recorded_at, case_slug) AS seq
      FROM windowed WHERE event = 'visit'
    ), signals AS (
      SELECT session_key,
        MAX(event = 'match_start') AS attempt,
        MAX(event = 'match_with_results') AS results,
        MAX(event = 'match_verified') AS verified,
        MAX(event IN ('save', 'compare')) AS shortlist,
        MAX(event IN ('official_open', 'source_open')) AS checked_source,
        MAX(event = 'match_empty') AS empty_result,
        MAX(event = 'match_failed') AS failed,
        MAX(event = 'pricing_view') AS priced,
        MAX(event IN ('single_interest', 'season_interest')) AS interested,
        MAX(event = 'contact_start') AS submitted,
        MAX(event = 'contact_failed') AS contact_error,
        MAX(event = 'plan_inquiry') AS inquiry,
        MAX(event = 'contact_submitted') AS contacted,
        MAX(event = 'checkout_start') AS started,
        MAX(event = 'checkout_ready') AS ready,
        MAX(event = 'purchase') AS paid
      FROM windowed GROUP BY session_key
    )
    SELECT source, medium, campaign, locale, COALESCE(landing, 'unknown') AS entry_kind,
      ${columns.map(([name, expression]) => `${expression} AS "${name}"`).join(', ')}
    FROM entries JOIN signals USING (session_key)
    LEFT JOIN growth_entries USING (session_key)
    WHERE seq = 1 GROUP BY source, medium, campaign, locale, entry_kind
  `, [since, until])
  const all = blank()
  const groups = {
    landing: new Map<string, FunnelCounts>(),
    page: new Map<string, FunnelCounts>(),
    channelPage: new Map<string, FunnelCounts>(),
    firstCase: new Map<string, FunnelCounts>(),
    source: new Map<string, FunnelCounts>(),
    medium: new Map<string, FunnelCounts>(),
    campaign: new Map<string, FunnelCounts>(),
    locale: new Map<string, FunnelCounts>(),
  }
  for (const row of cohorts.rows) {
    const buckets = [all]
    const [kind, code] = String(row.entry_kind).split('/')
    const page = code && Object.hasOwn(entryPages, code) ? code : 'other'
    for (const [key, group] of Object.entries(groups)) {
      // Only include visits that began on a known case. A visit that later
      // reads three articles must not enter three different test groups.
      if (key === 'firstCase' && (kind !== 'case' || !Object.hasOwn(entryPages, page)
        || !entryPages[page as keyof typeof entryPages].startsWith('cases/'))) continue
      const label = key === 'landing' ? kind : key === 'page' ? page
        : key === 'channelPage' ? row.source + '/' + page
          : key === 'firstCase' ? [row.source, row.locale, row.medium, page].join('/') : String(row[key] || '—')
      const values = group.get(label) ?? blank()
      group.set(label, values)
      buckets.push(values)
    }
    for (const values of buckets) {
      for (const key of Object.keys(funnelCounts) as Array<keyof FunnelCounts>) values[key] += Number(row[key])
    }
  }
  const sorted = (group: Map<string, FunnelCounts>) =>
    Array.from(group, ([label, counts]) => ({ label, counts })).sort((a, b) => b.counts.visits - a.counts.visits)
  return { all, landing: sorted(groups.landing), page: sorted(groups.page), channelPage: sorted(groups.channelPage),
    source: sorted(groups.source), medium: sorted(groups.medium), firstCase: sorted(groups.firstCase),
    campaign: sorted(groups.campaign), locale: sorted(groups.locale) }
}

export async function growthReport(days: number) {
  const until = Date.now()
  const since = until - days * DAY
  // A session can visit multiple cases. Count distinct sessions independently
  // at each level instead of summing the case rows. The primary key ensures
  // the three rows for activation are three distinct steps on the same case.
  const result = await database().exec(`
    WITH windowed AS (
      SELECT session_key, event, source, medium, campaign, case_slug
      FROM growth_events WHERE recorded_at BETWEEN ? AND ?
    ), recent AS (
      SELECT * FROM windowed
      UNION ALL
      SELECT session_key, 'case_activated', source, medium, campaign, case_slug
      FROM windowed WHERE case_slug <> ''
        AND event IN ('case_view', 'case_match_click', 'match_with_results')
      GROUP BY session_key, source, medium, campaign, case_slug
      HAVING COUNT(*) = 3
    )
    SELECT event, source, medium, campaign, case_slug, COUNT(DISTINCT session_key) AS n
      FROM recent GROUP BY source, medium, campaign, case_slug, event
    UNION ALL
    SELECT event, source, NULL, NULL, NULL, COUNT(DISTINCT session_key)
      FROM recent GROUP BY source, event
    UNION ALL
    SELECT event, NULL, NULL, NULL, NULL, COUNT(DISTINCT session_key)
      FROM recent GROUP BY event
  `, [since, until])
  const totals = emptyCounts()
  const sources = new Map<string, Record<string, number>>()
  const groups = new Map<string, Breakdown>()
  for (const row of result.rows) {
    const event = String(row.event)
    if (!Object.hasOwn(totals, event)) continue
    if (row.source === null) {
      totals[event] = Number(row.n)
      continue
    }
    const source = String(row.source) as GrowthContext['source']
    if (row.case_slug === null) {
      const counts = sources.get(source) ?? emptyCounts()
      counts[event] = Number(row.n)
      sources.set(source, counts)
      continue
    }
    const medium = String(row.medium) as GrowthContext['medium']
    const campaign = String(row.campaign) as GrowthContext['campaign']
    const caseSlug = String(row.case_slug)
    const key = JSON.stringify([source, medium, campaign, caseSlug])
    const group = groups.get(key) ?? { source, medium, campaign, caseSlug, counts: emptyCounts() }
    group.counts[event] = Number(row.n)
    groups.set(key, group)
  }
  return {
    days, since: new Date(since).toISOString(), until: new Date(until).toISOString(), totals,
    conversion: await conversionReport(since, until),
    bySource: Array.from(sources, ([source, counts]) => ({ source, counts })),
    rows: Array.from(groups.values()),
  }
}
