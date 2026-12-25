import 'server-only'

import { createHash } from 'node:crypto'
import { TursoSqlDriver } from '@/lib/billing/ledger'
import { applicationCases } from '@/lib/cases/catalog'
import { growthEventNames, type GrowthContext, type GrowthEvent } from './schema'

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
async function write(sql: string, params: (string | number)[], now: number) {
  const db = database()
  const cleanup = now >= nextCleanup
  const statements = [{ sql, params }]
  if (cleanup) {
    statements.push(
      { sql: 'DELETE FROM growth_events WHERE recorded_at < ?', params: [now - 90 * DAY] },
      { sql: 'DELETE FROM growth_checkouts WHERE created_at < ?', params: [now - DAY] },
    )
  }
  await db.batch(statements)
  if (cleanup) nextCleanup = now + 60 * 60 * 1000
}

const contextColumns = 'session_key, source, medium, campaign, locale, case_slug'

export function recordGrowthEvent(event: GrowthEvent) {
  const now = Date.now()
  return write(
    `INSERT INTO growth_events (${contextColumns}, event, recorded_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?) ON CONFLICT DO NOTHING`,
    [...contextValues(event), event.event, now], now,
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
  return Object.fromEntries([...growthEventNames, 'case_activated', 'purchase', 'purchase_test'].map(name => [name, 0]))
}

type Breakdown = Pick<GrowthContext, 'source' | 'medium' | 'campaign' | 'caseSlug'> & { counts: Record<string, number> }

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
    bySource: Array.from(sources, ([source, counts]) => ({ source, counts })),
    rows: Array.from(groups.values()),
  }
}
