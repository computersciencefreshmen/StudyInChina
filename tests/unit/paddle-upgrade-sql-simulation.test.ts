/* @vitest-environment jsdom */
import { createHmac } from 'node:crypto'
import { DatabaseSync } from 'node:sqlite'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { POST as checkout } from '@/app/api/billing/checkout/route'
import { GET as entitlements } from '@/app/api/billing/entitlements/route'
import { POST as webhook } from '@/app/api/billing/webhook/paddle/route'
import { getDurableLedger } from '@/lib/billing/ledger'

const origin = 'https://atlas.example'
const subject = 'student_fixture'
const secret = 'only_used_for_local_signed_synthetic_events'
const tiers = { single: 'tier1_single_eval', upgrade: 'tier2_upgrade_from_t1' }
const dbUrl = 'https://fixture.invalid/v2/pipeline'
const redisUrl = 'https://cache.invalid'

vi.mock('@/lib/student-account', async load => ({
  ...await load<typeof import('@/lib/student-account')>(),
  loadStudentSession: async () => ({ subject, account: 'fixture' }),
}))

type Txn = {
  currency_code: string
  items: { price_id: string; quantity: number }[]
  custom_data: { sku: string; appliedCreditOrderId: string | null }
  discount_id?: string
}
type Cell = { type: string; value?: string }

let db: DatabaseSync
const redis = new Map<string, string>()
const txns = new Map<string, Txn>()
let discountCents = 0

// Exercise the real Turso driver and migrations without contacting a database.
// Execute its pipeline locally and return only the response fields it consumes.
function sqliteTransport(requests: { type: string; stmt: { sql: string; args: Cell[] } }[]) {
  return Response.json({
    results: requests.map(({ type, stmt }) => {
      if (type === 'close') return { type: 'ok', response: { type } }
      const sql = db.prepare(stmt.sql)
      const args = stmt.args.map(c => c.type === 'null' ? null : c.type === 'integer' ? Number(c.value) : c.value!)
      const cols = sql.columns().map(({ name }) => ({ name }))
      const rows = cols.length ? sql.all(...args).map(row => cols.map(({ name }) => {
        const value = row[name]
        return value === null ? { type: 'null' } : { type: typeof value === 'number' ? 'integer' : 'text', value: String(value) }
      })) : []
      const changed = cols.length ? 0 : Number(sql.run(...args).changes)
      return { type: 'ok', response: { type, result: { cols, rows, affected_row_count: changed } } }
    }),
  })
}

beforeEach(() => {
  db = new DatabaseSync(':memory:')
  redis.clear()
  txns.clear()
  discountCents = 0
  for (const [k, v] of Object.entries({
    NEXT_PUBLIC_SITE_URL: origin, VERCEL_ENV: 'preview', BILLING_PROVIDER: 'paddle',
    PADDLE_ENV: 'sandbox', PADDLE_API_KEY: 'pdl_sdbx_apikey_synthetic', NEXT_PUBLIC_PADDLE_CLIENT_TOKEN: 'test_fixture',
    PADDLE_PRICE_TIER1: 'pri_single', PADDLE_PRICE_TIER2: 'pri_season', PADDLE_WEBHOOK_SECRET: secret,
    TURSO_DATABASE_URL: 'libsql://fixture.invalid', TURSO_AUTH_TOKEN: 'synthetic',
    UPSTASH_REDIS_REST_URL: redisUrl, UPSTASH_REDIS_REST_TOKEN: 'synthetic',
  })) vi.stubEnv(k, v)
  vi.stubGlobal('fetch', vi.fn(async (url: string, init: RequestInit) => {
    const body = JSON.parse(String(init.body))
    if (url === dbUrl) return sqliteTransport(body.requests)
    if (url === redisUrl) {
      const [cmd, key, value] = body
      if (cmd === 'GET') return Response.json({ result: redis.get(key) ?? null })
      if (cmd === 'SET') {
        redis.set(key, value)
        return Response.json({ result: 'OK' })
      }
      if (cmd === 'DEL') return Response.json({ result: Number(redis.delete(key)) })
    }
    if (url === 'https://sandbox-api.paddle.com/pricing-preview') {
      expect(body).toMatchObject({ items: [{ price_id: 'pri_season', quantity: 1 }], currency_code: 'USD' })
      return Response.json({ data: { currency_code: 'USD', details: { line_items: [{ totals: { subtotal: '2900', total: '2900' } }] } } })
    }
    if (url === 'https://sandbox-api.paddle.com/discounts') {
      expect(body).toMatchObject({ amount: '990', type: 'flat', currency_code: 'USD', usage_limit: 1, restrict_to: ['pri_season'] })
      discountCents = Number(body.amount)
      return Response.json({ data: { id: 'dsc_fixture' } })
    }
    if (url === 'https://sandbox-api.paddle.com/transactions') {
      const id = 'txn_' + (txns.size + 1)
      txns.set(id, body)
      return Response.json({ data: { id, checkout: { url: origin + '/checkout?_ptxn=' + id } } })
    }
    throw new Error('Unexpected request in billing simulation')
  }))
})

afterEach(() => {
  vi.unstubAllEnvs()
  vi.unstubAllGlobals()
  db.close()
})

async function start(sku: string) {
  const r = await checkout(new Request(origin + '/api/billing/checkout', {
    method: 'POST', headers: { origin, 'content-type': 'application/json' },
    body: JSON.stringify({ sku, locale: 'en', currency: 'USD', ...(sku === tiers.single ? { targetCycleIds: ['cycle_one'] } : {}) }),
  }))
  return { http: r.status, ...await r.json() }
}

async function current() {
  const r = await entitlements(new Request(origin + '/api/billing/entitlements'))
  expect(r.status).toBe(200)
  const result = await r.json()
  expect(result.billing).toMatchObject({ sales: 'preview', env: 'sandbox', ledgerKind: 'turso' })
  return result.entitlement
}

async function notify(event_id: string, event_type: string, data: object) {
  const body = JSON.stringify({ event_id, event_type, data })
  const ts = Math.floor(Date.now() / 1000)
  const sig = createHmac('sha256', secret).update(ts + ':' + body).digest('hex')
  const r = await webhook(new Request(origin + '/api/billing/webhook/paddle', {
    method: 'POST', headers: { 'paddle-signature': 'ts=' + ts + ';h1=' + sig }, body,
  }))
  return { http: r.status, ...await r.json() }
}

// Echo the actual checkout metadata and the discount applied to the transaction.
function settle(id: string) {
  const txn = txns.get(id)!
  const amount = txn.items[0].price_id === 'pri_single' ? 990 : 2900 - (txn.discount_id === 'dsc_fixture' ? discountCents : 0)
  return notify('evt_' + id, 'transaction.completed', {
    ...txn, id, status: 'completed', items: txn.items.map(i => ({ price: { id: i.price_id }, quantity: i.quantity })),
    details: { totals: { grand_total: String(amount), tax: '0' } },
  })
}

function refund(id: string, status: 'pending_approval' | 'approved' | 'rejected', attempt = 1) {
  const adjustmentId = 'adj_' + id + '_' + attempt
  const eventType = status === 'pending_approval' ? 'adjustment.created' : 'adjustment.updated'
  return notify('evt_' + adjustmentId + '_' + status, eventType, {
    id: adjustmentId, transaction_id: id, action: 'refund', status, type: 'full',
    currency_code: 'USD', totals: { total: id === 'txn_1' ? '990' : '1910' },
  })
}

it.each(['upgrade', 'single'])('activates, upgrades and refunds %s first on the SQL ledger with warm entitlement cache', async first => {
  const ledger = getDurableLedger()
  expect((await current()).tier).toBe('otp_free')
  const single = await start(tiers.single)
  expect(single).toMatchObject({ http: 200, providerSessionId: 'txn_1', paddle: { env: 'sandbox' } })
  expect((await current()).tier).toBe('otp_free')
  const payment = await settle('txn_1')
  expect(payment).toMatchObject({ http: 200, status: 'paid' })
  expect(await current()).toMatchObject({ tier: 'tier1_single', unlockedCycleIds: ['cycle_one'] })

  const upgrade = await start(tiers.upgrade)
  expect(upgrade).toMatchObject({
    http: 200, providerSessionId: 'txn_2', instantUpgrade: false,
    quote: { unusedCreditCents: 990, deltaCents: 1910, effectiveTier2PriceCents: 2900, appliedCreditOrderId: payment.orderId },
  })
  expect(txns.get('txn_2')).toMatchObject({ discount_id: 'dsc_fixture', custom_data: { appliedCreditOrderId: payment.orderId } })
  expect((await current()).tier).toBe('tier1_single')
  const upgraded = await settle('txn_2')
  expect(upgraded).toMatchObject({ http: 200, status: 'paid' })
  expect(await settle('txn_2')).toMatchObject({ http: 200, duplicate: true })
  expect((await current()).tier).toBe('tier2_season')
  expect((await ledger.findOrderById(payment.orderId))?.creditConsumedByOrderId).toBe(upgraded.orderId)
  expect((await ledger.findOrderById(upgraded.orderId))?.grossAmountCents).toBe(1910)
  expect(await start(tiers.upgrade)).toMatchObject({ http: 409, error: 'credit_conflict' })
  expect(txns.size).toBe(2)

  const [id, next] = first === 'upgrade' ? ['txn_2', 'txn_1'] : ['txn_1', 'txn_2']
  expect(await refund(id, 'pending_approval')).toMatchObject({ http: 200, ignored: true })
  expect((await current()).tier).toBe('tier2_season')
  expect(await refund(id, 'rejected')).toMatchObject({ http: 200, ignored: true })
  expect((await current()).tier).toBe('tier2_season')
  expect(await refund(id, 'pending_approval', 2)).toMatchObject({ http: 200, ignored: true })
  expect(await refund(id, 'approved', 2)).toMatchObject({ http: 200, status: 'refunded' })
  expect(await refund(id, 'approved', 2)).toMatchObject({ http: 200, duplicate: true })
  expect(await current()).toMatchObject(first === 'upgrade'
    ? { tier: 'tier1_single', status: 'active' }
    : { tier: 'otp_free', status: 'suspended_clawback' })
  expect(await refund(next, 'pending_approval')).toMatchObject({ http: 200, ignored: true })
  expect(await refund(next, 'approved')).toMatchObject({ http: 200, status: 'refunded' })
  expect(await current()).toMatchObject({ tier: 'otp_free', status: 'active', paidUntil: null, unlockedCycleIds: [] })
  expect((await ledger.listOrdersBySubject(subject)).map(o => o.status)).toEqual(['refunded', 'refunded'])
})
