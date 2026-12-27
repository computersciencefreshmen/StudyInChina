import { DatabaseSync } from 'node:sqlite'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { POST as assess } from '@/app/api/cv-program-fit/route'
import { POST as draft } from '@/app/api/playbook/drafts/route'
import { createDefaultEntitlement, createMemoryDurableLedger, getDurableLedger } from '@/lib/billing/ledger'
import * as ledgerModule from '@/lib/billing/ledger'
import type { EvaluationLease } from '@/lib/billing/evaluation-lease'

const mocks = vi.hoisted(() => ({ session: vi.fn(), generate: vi.fn() }))
vi.mock('@/lib/billing/evaluation-catalog', () => ({
  getEvaluationCatalog: async () => ({ byCycle: new Map([['cycle-one', {}], ['cycle-two', {}]]) }),
}))
vi.mock('@/lib/student-account', async importOriginal => ({
  ...await importOriginal<typeof import('@/lib/student-account')>(), loadStudentSession: mocks.session,
}))
vi.mock('@/lib/cv-minimax', () => ({
  evaluateProgramFit: mocks.generate, chatAboutProgramFit: mocks.generate, generatePlaybookDrafts: mocks.generate,
}))
vi.mock('@/lib/feedback', () => ({
  isAllowedFeedbackOrigin: () => true, readFeedbackJson: (request: Request) => request.json(),
  consumeFeedbackRateLimit: async () => ({ allowed: true }), hashClientIp: () => 'test', getClientIp: () => 'test',
}))

const subject = 'test-delivery'
const profile = { education: 'bachelor', language: 'English', budget: '', intake: '' }
const modelResult = { headline: 'Synthetic result' }
const session = { identity: 'session', subject, account: 'test' }
const defaultLedger = getDurableLedger
let ledger = createMemoryDurableLedger()
function submit(action: 'evaluate' | 'chat' | 'draft', cycleId = 'cycle-one') {
  const body = action === 'draft'
    ? { draftKind: 'study_plan' }
    : { consent: true, action, ...(action === 'chat' ? { message: 'Am I eligible?' } : {}) }
  return (action === 'draft' ? draft : assess)(new Request('https://atlas.example/api/test', {
    method: 'POST', headers: { 'content-type': 'application/json', 'x-forwarded-for': '198.51.100.211' },
    body: JSON.stringify({ cycleId, locale: 'en', profile, ...body }),
  }))
}

async function season() {
  return ledger.upsertEntitlement({
    ...createDefaultEntitlement(subject), tier: 'tier2_season', paidUntil: new Date(Date.now() + 86400000).toISOString(),
    playbookSlotsLimit: 5, evalCap: 20, deepEvalCount: 19,
    playbookCycleIds: ['a', 'b', 'c', 'd'], unlockedCycleIds: ['a', 'b', 'c', 'd'],
  })
}

beforeEach(() => {
  vi.stubEnv('UPSTASH_REDIS_REST_URL', '')
  vi.stubEnv('UPSTASH_REDIS_REST_TOKEN', '')
  vi.stubEnv('STUDENT_WORKSPACE_SECRET', 's'.repeat(40))
  vi.stubEnv('CV_MINIMAX_API_KEY', 'fixture')
  vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('Unexpected network')))
  mocks.session.mockReset().mockResolvedValue(session)
  mocks.generate.mockReset().mockResolvedValue(modelResult)
  ledger = createMemoryDurableLedger()
  vi.spyOn(ledgerModule, 'getDurableLedger').mockReturnValue(ledger)
})
afterEach(() => {
  vi.restoreAllMocks()
  vi.unstubAllEnvs()
  vi.unstubAllGlobals()
  vi.useRealTimers()
})

describe('commit customer quota only on successful generation', () => {
  it.each(['evaluate', 'chat', 'draft'] as const)('returns the last season slot on failed %s and charges only the retry', async action => {
    const original = await season()
    mocks.generate.mockRejectedValueOnce(new Error('cv_provider_timeout'))
    const failed = await submit(action)
    expect(failed.status).toBe(503)
    expect(failed.headers.get(action === 'draft' ? 'X-Draft-Error' : 'X-Fit-Error')).toBe('cv_provider_timeout')
    expect(await ledger.getEntitlement(subject)).toEqual(original)
    expect((await submit(action, 'cycle-two')).status).toBe(200)
    expect(await ledger.getEntitlement(subject)).toMatchObject({
      deepEvalCount: action === 'evaluate' ? 20 : 19,
      chatTurnsByCycle: action === 'chat' ? { 'cycle-two': 1 } : {},
      playbookCycleIds: ['a', 'b', 'c', 'd', 'cycle-two'],
    })
    expect((await submit(action)).status).toBe(402)
    expect(mocks.generate).toHaveBeenCalledTimes(2)
  })

  it('leaves the anonymous evaluation and cookie available on a malformed provider response', async () => {
    mocks.session.mockResolvedValue(null)
    mocks.generate.mockRejectedValueOnce(new Error('cv_provider_json_invalid'))
    const failed = await submit('evaluate')
    expect(failed.status).toBe(503)
    expect(failed.headers.has('set-cookie')).toBe(false)
    const next = await submit('evaluate', 'cycle-two')
    expect(next.status).toBe(200)
    expect(next.headers.has('set-cookie')).toBe(true)
    expect((await submit('evaluate', 'cycle-two')).status).toBe(402)
    expect(mocks.generate).toHaveBeenCalledTimes(2)
  })

  it('keeps free chat turns and lifetime slots after failure', async () => {
    mocks.generate.mockRejectedValueOnce(new Error('cv_provider_network_error'))
    expect((await submit('chat')).status).toBe(503)
    expect(await ledger.getEntitlement(subject)).toBeNull()
    expect((await submit('chat')).status).toBe(200)
    expect(await ledger.getEntitlement(subject)).toMatchObject({ evalCycleIds: ['cycle-one'], chatTurnsByCycle: { 'cycle-one': 1 } })
  })

  it('serializes drafts and assessments competing for the last season slot', async () => {
    await season()
    const responses = await Promise.all([submit('evaluate'), submit('draft', 'cycle-two')])
    expect(responses.map(res => res.status).sort()).toEqual([200, 402])
    expect(mocks.generate).toHaveBeenCalledTimes(1)
    expect((await ledger.getEntitlement(subject))?.playbookCycleIds).toHaveLength(5)
  })

  it('refuses a concurrent model request while the first generation is still pending', async () => {
    await season()
    let release!: () => void
    const ready = new Promise<void>(resolve => {
      mocks.generate.mockImplementationOnce(() => new Promise<void>(finish => {
        release = finish
        resolve()
      }))
    })
    const first = submit('evaluate')
    await ready
    const second = await submit('draft')
    release()
    expect(second.status).toBe(429)
    expect(second.headers.get('Retry-After')).toBe('5')
    expect((await first).status).toBe(200)
    expect(mocks.generate).toHaveBeenCalledTimes(1)
    expect((await ledger.getEntitlement(subject))?.deepEvalCount).toBe(20)
  })

  it('does not restore revoked rights while a draft was in flight', async () => {
    const original = await season()
    mocks.generate.mockImplementationOnce(async () => {
      await ledger.upsertEntitlement({ ...original, status: 'suspended_clawback' })
      return modelResult
    })
    expect((await submit('draft')).status).toBe(429)
    expect(await ledger.getEntitlement(subject)).toMatchObject({ status: 'suspended_clawback', playbookCycleIds: original.playbookCycleIds })
    expect((await submit('draft')).status).toBe(402)
    expect(mocks.generate).toHaveBeenCalledTimes(1)
  })

  it('does not use an expired lease or write under a changed session', async () => {
    vi.useFakeTimers()
    const original = await season()
    mocks.generate.mockImplementationOnce(async () => {
      vi.advanceTimersByTime(76000)
      return modelResult
    })
    expect((await submit('evaluate')).status).toBe(429)
    mocks.session.mockResolvedValueOnce(session).mockResolvedValueOnce(null)
    expect((await submit('evaluate')).status).toBe(401)
    expect(await ledger.getEntitlement(subject)).toEqual(original)
  })

  it('fails closed if Upstash is busy or unreachable and never starts the model', async () => {
    vi.stubEnv('UPSTASH_REDIS_REST_URL', 'https://storage.example.test')
    vi.stubEnv('UPSTASH_REDIS_REST_TOKEN', 'test')
    vi.mocked(fetch).mockResolvedValueOnce(Response.json({ result: 0 }))
    expect((await submit('evaluate')).status).toBe(429)
    expect((await submit('evaluate')).status).toBe(503)
    expect(mocks.generate).not.toHaveBeenCalled()
  })

  it('uses the same owner token on verification and release without writing after losing the lock', async () => {
    vi.stubEnv('UPSTASH_REDIS_REST_URL', 'https://storage.example.test')
    vi.stubEnv('UPSTASH_REDIS_REST_TOKEN', 'test')
    vi.mocked(fetch).mockResolvedValueOnce(Response.json({ result: 1 }))
      .mockResolvedValueOnce(Response.json({ result: 0 })).mockResolvedValueOnce(Response.json({ result: 1 }))
    expect((await submit('evaluate')).status).toBe(429)
    const commands = vi.mocked(fetch).mock.calls.map(([, init]) => JSON.parse(String(init?.body)) as string[])
    expect(commands).toHaveLength(3)
    expect(commands[0][4]).toBeTruthy()
    for (const cmd of commands) expect(cmd.slice(3, 5)).toEqual(commands[0].slice(3, 5))
    expect(commands[2][1]).toContain("redis.call('GET', key) == ARGV[1]")
    expect(await ledger.getEntitlement(subject)).toBeNull()
  })

  it('executes first-use inserts, stale-write rejection and deletion protection on in-memory SQLite', async () => {
    const db = new DatabaseSync(':memory:')
    try {
      const sql = defaultLedger({ NODE_ENV: 'test', TURSO_DATABASE_URL: 'libsql://fixture.test', TURSO_AUTH_TOKEN: 'test' })
      vi.mocked(fetch).mockImplementation(async (_, init) => {
        type Arg = { type: string; value?: string }
        const { requests } = JSON.parse(String(init?.body)) as { requests: { stmt?: { sql: string; args: Arg[] } }[] }
        const results = requests.map(({ stmt }) => {
          if (!stmt) return { type: 'close' }
          const args = stmt.args.map(a => a.type === 'integer' ? Number(a.value) : a.value ?? null)
          const { changes } = db.prepare(stmt.sql).run(...args)
          return { type: 'ok', response: { result: { affected_row_count: changes } } }
        })
        return Response.json({ results })
      })
      const lease: EvaluationLease = { expiresAt: Date.now() + 75000, keys: ['key'], token: 'fixture', distributed: true }
      const original = { ...createDefaultEntitlement(subject), evalCycleIds: ['cycle-one'] }
      const next = { ...original, evalCycleIds: ['cycle-one', 'cycle-two'] }
      expect(await sql.commitEvaluationQuota(null, original, lease)).toBe(true)
      expect(await sql.commitEvaluationQuota(null, original, lease)).toBe(false)
      expect(await sql.commitEvaluationQuota(original, next, lease)).toBe(true)
      expect(await sql.commitEvaluationQuota(original, next, lease)).toBe(false)
      expect(await sql.commitEvaluationQuota(next, original, { ...lease, expiresAt: 0 })).toBe(false)
      db.exec('DELETE FROM entitlements')
      expect(await sql.commitEvaluationQuota(next, original, lease)).toBe(false)
    } finally {
      db.close()
    }
  })
})
