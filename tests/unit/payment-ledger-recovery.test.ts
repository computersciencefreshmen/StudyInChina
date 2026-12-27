import { DatabaseSync } from 'node:sqlite'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { DURABLE_LEDGER_SCHEMA_SQL, getDurableLedger, TursoSqlDriver } from '@/lib/billing/ledger'
import type { NormalizedPaymentEvent } from '@/lib/billing/types'

const single: NormalizedPaymentEvent = {
  provider: 'paddle', eventType: 'checkout.completed', providerEventId: 'evt_single',
  providerOrderId: 'txn_single', subject: 'student', buyerEmail: '',
  sku: 'tier1_single_eval', currency: 'USD', grossAmountCents: 990, taxAmountCents: 0,
  cycleIds: ['single_cycle'],
}

let db: DatabaseSync | undefined
afterEach(() => {
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
  db?.close()
  db = undefined
})

function fixture(store: string) {
  let failInsert = false
  const failNextInsert = () => { failInsert = true }
  const inject = () => {
    if (!failInsert) return
    failInsert = false
    throw new Error('interrupted insert')
  }

  if (store === 'sql') {
    const sqlite = new DatabaseSync(':memory:')
    db = sqlite
    sqlite.exec(DURABLE_LEDGER_SCHEMA_SQL)
    vi.spyOn(TursoSqlDriver.prototype, 'exec').mockImplementation(async (sql, params = []) => {
      if (sql.includes('INSERT INTO orders')) inject()
      const stmt = sqlite.prepare(sql)
      if (sql.trimStart().startsWith('SELECT')) {
        const rows = stmt.all(...params) as Record<string, string | number | null>[]
        return { rowsAffected: 0, rows }
      }
      return { rowsAffected: Number(stmt.run(...params).changes), rows: [] }
    })
    const ledger = getDurableLedger({ NODE_ENV: 'test', TURSO_DATABASE_URL: 'https://db.invalid', TURSO_AUTH_TOKEN: 'synthetic' })
    return { ledger, failNextInsert }
  }

  const kv = new Map<string, string>()
  const sets = new Map<string, Set<string>>()
  vi.stubGlobal('fetch', async (_url: string, init: RequestInit) => {
    const [op, key, value, ...args] = JSON.parse(String(init.body)) as string[]
    const respond = (result: unknown) => Response.json({ result })
    if (op === 'GET') return respond(kv.get(key) ?? null)
    if (op === 'SET') {
      if (key.includes(':order:')) inject()
      if (args.includes('NX') && kv.has(key)) return respond(null)
      kv.set(key, value)
      return respond('OK')
    }
    if (op === 'SADD') {
      if (!sets.has(key)) sets.set(key, new Set())
      sets.get(key)!.add(value)
      return respond(1)
    }
    if (op === 'SMEMBERS') return respond([...(sets.get(key) ?? [])])
    if (op === 'EVAL') {
      const [source, subject, consumer, updatedAt] = args
      const order = JSON.parse(kv.get(source) ?? 'null')
      if (order?.subject !== subject || order.status !== 'paid'
        || (order.creditConsumedByOrderId && order.creditConsumedByOrderId !== consumer)) return respond('CONFLICT')
      kv.set(source, JSON.stringify({ ...order, creditConsumedByOrderId: consumer, updatedAt }))
      return respond(order.expiresAt)
    }
    throw new Error('unexpected command ' + op)
  })
  const ledger = getDurableLedger({ NODE_ENV: 'test', UPSTASH_REDIS_REST_URL: 'https://redis.invalid', UPSTASH_REDIS_REST_TOKEN: 'test' })
  return { ledger, failNextInsert }
}

describe.each(['sql', 'upstash'])('recover incomplete %s writes', store => {
  it('never interprets a refund rejection as a chargeback, even on direct ledger access', async () => {
    const { ledger } = fixture(store)
    await ledger.createOrUpdateOrderFromEvent(single)
    await expect(ledger.createOrUpdateOrderFromEvent({ ...single, eventType: 'refund.rejected' }))
      .rejects.toThrow('not_a_payment_reversal')
    expect((await ledger.findOrderByProviderOrderId(single.providerOrderId))?.status).toBe('paid')
  })

  it.each(['single', 'upgrade'])('recomputes only active dependencies after refunding %s first', async first => {
    const { ledger } = fixture(store)
    const initial = await ledger.createOrUpdateOrderFromEvent(single)
    const upgrade: NormalizedPaymentEvent = {
      ...single, providerOrderId: 'txn_b', sku: 'tier2_upgrade_from_t1',
      appliedCreditOrderId: initial.order.id, grossAmountCents: 1910, cycleIds: ['cycle_b'],
    }
    await ledger.createOrUpdateOrderFromEvent(upgrade)
    const refund = (source: NormalizedPaymentEvent) =>
      ledger.createOrUpdateOrderFromEvent({ ...source, eventType: 'payment.refunded' })
    const firstRefund = await refund(first === 'single' ? single : upgrade)
    const independent = await ledger.createOrUpdateOrderFromEvent({
      ...single, providerOrderId: 'txn_c', cycleIds: ['cycle_c'],
    })
    if (first === 'single') {
      expect(firstRefund.entitlement?.status).toBe('suspended_clawback')
      expect(independent.entitlement).toMatchObject({
        status: 'suspended_clawback', tier: 'otp_free', unlockedCycleIds: [], paidUntil: null,
      })
    }
    const after = await refund(first === 'single' ? upgrade : single)
    expect(after.entitlement).toMatchObject({ tier: 'tier1_single', status: 'active', unlockedCycleIds: ['cycle_c'] })
  })

  it('rebuilds only missing access and preserves later upgrades, quotas and suspension', async () => {
    const { ledger } = fixture(store)
    const write = vi.spyOn(ledger, 'upsertEntitlement').mockRejectedValueOnce(new Error('interrupted access'))
    await expect(ledger.createOrUpdateOrderFromEvent(single)).rejects.toThrow('interrupted access')
    expect((await ledger.findOrderByProviderOrderId(single.providerOrderId))?.status).toBe('paid')
    expect(await ledger.getEntitlement(single.subject)).toBeNull()
    const recovered = await ledger.createOrUpdateOrderFromEvent({ ...single, cycleIds: ['changed_replay'] })
    expect(recovered.entitlement).toMatchObject({ tier: 'tier1_single', unlockedCycleIds: ['single_cycle'] })
    const upgrade: NormalizedPaymentEvent = {
      ...single, providerEventId: 'evt_season', providerOrderId: 'txn_season', sku: 'tier2_upgrade_from_t1',
      appliedCreditOrderId: recovered.order.id, grossAmountCents: 1910, cycleIds: ['season_cycle'],
    }
    write.mockRejectedValueOnce(new Error('interrupted upgrade'))
    await expect(ledger.createOrUpdateOrderFromEvent(upgrade)).rejects.toThrow('interrupted upgrade')
    const paid = await ledger.createOrUpdateOrderFromEvent(upgrade)
    expect(paid.entitlement?.tier).toBe('tier2_season')
    const active = await ledger.upsertEntitlement({ ...paid.entitlement!, deepEvalCount: 3 })
    expect((await ledger.createOrUpdateOrderFromEvent(single)).entitlement).toEqual(active)
    const suspended = await ledger.upsertEntitlement({ ...active, status: 'suspended_clawback' })
    expect((await ledger.createOrUpdateOrderFromEvent(upgrade)).entitlement).toEqual(suspended)
  })

  it('resumes the original transaction after a committed credit claim and rejects another buyer of that credit', async () => {
    const { ledger, failNextInsert } = fixture(store)
    const initial = await ledger.createOrUpdateOrderFromEvent(single)
    const upgrade: NormalizedPaymentEvent = {
      ...single, providerEventId: 'evt_upgrade', providerOrderId: 'txn_upgrade', sku: 'tier2_upgrade_from_t1',
      appliedCreditOrderId: initial.order.id, grossAmountCents: 1910,
    }
    failNextInsert()
    await expect(ledger.createOrUpdateOrderFromEvent(upgrade)).rejects.toThrow('interrupted insert')
    const claimed = (await ledger.findOrderById(initial.order.id))?.creditConsumedByOrderId
    expect(claimed).toBeTruthy()
    const retried = await ledger.createOrUpdateOrderFromEvent({ ...upgrade, providerEventId: 'evt_redelivery' })
    expect(retried.order).toMatchObject({ id: claimed, status: 'paid' })
    expect(retried.entitlement?.tier).toBe('tier2_season')
    const another = await ledger.createOrUpdateOrderFromEvent({ ...upgrade, providerOrderId: 'txn_another' })
    expect(another.creditConflictRefundRequired).toBe(true)
  })
})
