import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { POST as checkout } from '@/app/api/billing/checkout/route'
import { POST as assess } from '@/app/api/cv-program-fit/route'
import { POST as draft } from '@/app/api/playbook/drafts/route'
import { getBillingPlaybookCopy } from '@/i18n/billing-playbook'
import { evaluationConfigured, evaluationOnSale, salesMode } from '@/lib/billing/availability'
import { getEvaluationCatalog } from '@/lib/billing/evaluation-catalog'
import { TIER2_EVAL_CAP, TIER2_PLAYBOOK_SLOTS_LIMIT } from '@/lib/billing/types'

const mocks = vi.hoisted(() => ({
  rows: vi.fn(),
  quota: vi.fn(),
  charge: vi.fn(),
  addSlot: vi.fn(),
  model: vi.fn(),
}))
vi.mock('@/lib/data/load', () => ({ getCatalogData: async () => ({ programs: [] }) }))
vi.mock('@/lib/student-matching-data', () => ({ studentMatchCatalog: mocks.rows }))
vi.mock('@/lib/student-account', () => ({
  studentWorkspaceConfigured: () => true,
  loadStudentSession: async () => ({ account: 'sample' }),
}))
vi.mock('@/lib/billing/ledger', () => ({ getDurableLedger: () => ({ kind: 'redis' }) }))
vi.mock('@/lib/billing/entitlements', () => ({
  getEntitlements: async () => ({
    tier: 'tier2_season', status: 'active', paidUntil: new Date(Date.now() + 86400000).toISOString(),
    playbookCycleIds: [], unlockedCycleIds: [],
  }),
  saveEntitlementAndRefreshCache: mocks.addSlot,
}))
vi.mock('@/lib/billing/provider', () => ({
  resolveActivePaymentProviderId: () => 'paddle', getPaymentProvider: mocks.charge,
}))
vi.mock('@/lib/cv-program-fit-quota', () => ({ deliverWithQuota: mocks.quota }))
vi.mock('@/lib/cv-minimax', () => ({
  chatAboutProgramFit: mocks.model, evaluateProgramFit: mocks.model, generatePlaybookDrafts: mocks.model,
}))
vi.mock('@/lib/feedback', () => ({
  isAllowedFeedbackOrigin: () => true, readFeedbackJson: (request: Request) => request.json(),
  consumeFeedbackRateLimit: async () => ({ allowed: true }), hashClientIp: () => 'test', getClientIp: () => 'test',
}))

const profile = { education: '', language: 'English', budget: '', intake: '' }
const row = { cycleId: 'cycle-test', applicationState: 'open', verificationTier: 'verified' }
function post(body: object) {
  return new Request('https://atlas.example/api/test', {
    method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ locale: 'en', ...body }),
  })
}

beforeEach(() => {
  vi.clearAllMocks()
  for (const [key, value] of Object.entries({
    VERCEL_ENV: 'production', BILLING_MOCK_MODE: '', BILLING_PROVIDER: 'paddle',
    PADDLE_ENV: 'production', PADDLE_API_KEY: 'pdl_live_apikey_placeholder',
    PADDLE_PRICE_TIER1: 'pri_one', PADDLE_PRICE_TIER2: 'pri_two', PADDLE_WEBHOOK_SECRET: 'placeholder',
    NEXT_PUBLIC_PADDLE_CLIENT_TOKEN: 'live_placeholder', CV_MINIMAX_API_KEY: 'mock-evaluation',
  })) vi.stubEnv(key, value)
})
afterEach(() => { vi.unstubAllEnvs() })

describe('one evaluation catalog for discovery, sales and delivery', () => {
  it('publishes offers only when the production delivery catalog is nonempty', () => {
    expect(evaluationOnSale('inquiry', 47)).toBe(false)
    expect(evaluationOnSale('live')).toBe(false)
    expect(evaluationOnSale('live', 0)).toBe(false)
    expect(evaluationOnSale('live', 1)).toBe(true)
    expect(evaluationOnSale('preview', 0)).toBe(true)
  })

  it('shows exact coverage even if an unconfigured evaluator prevents all new sales', async () => {
    const states = ['open', 'rolling', 'dates-published', 'upcoming']
    mocks.rows.mockReturnValue(states.map(state => ({ ...row, cycleId: state, applicationState: state })))
    vi.stubEnv('CV_MINIMAX_API_KEY', '  ')
    expect(evaluationConfigured()).toBe(false)
    expect(salesMode()).toBe('inquiry')
    expect([...(await getEvaluationCatalog('en', '2026-12-27')).byCycle.keys()]).toEqual(states)
    const res = await checkout(post({ sku: 'tier1_single_eval', targetCycleIds: ['open'] }))
    expect(res.status).toBe(503)
    expect(mocks.charge).not.toHaveBeenCalled()
  })

  it.each([
    { applicationState: 'closed' }, { applicationState: 'previous-cycle' },
    { applicationState: 'not-announced' }, { applicationState: undefined },
    { needsRefresh: true }, { verificationTier: 'partial_official' }, { verificationTier: 'collected_third_party' },
  ])('prevents selling or consuming an unsupported cycle %j', async change => {
    mocks.rows.mockReturnValue([{ ...row, ...change }, { ...row, cycleId: 'another' }])
    const { byCycle } = await getEvaluationCatalog('en', '2026-12-27')
    expect([...byCycle.keys()]).toEqual(['another'])
    const { cycleId } = row
    for (const sku of ['tier1_single_eval', 'tier2_season_pass', 'tier2_upgrade_from_t1']) {
      const res = await checkout(post({ sku, targetCycleIds: [cycleId] }))
      expect(res.status).toBe(409)
      expect(await res.json()).toEqual({ error: 'cycle_unavailable' })
    }
    expect((await assess(post({ cycleId, profile, consent: true }))).status).toBe(404)
    expect((await draft(post({ cycleId, profile, draftKind: 'study_plan' }))).status).toBe(404)
    for (const mock of [mocks.charge, mocks.quota, mocks.addSlot, mocks.model]) expect(mock).not.toHaveBeenCalled()
  })

  it('closes season sales when the catalog has no deliverable cycles', async () => {
    mocks.rows.mockReturnValue([])
    const res = await checkout(post({ sku: 'tier2_season_pass' }))
    expect(res.status).toBe(409)
    expect(await res.json()).toEqual({ error: 'cycle_unavailable' })
    expect(mocks.charge).not.toHaveBeenCalled()
  })

  it.each([
    ['en', 'admission cycles'], ['zh', '招生批次'], ['ru', 'наборов'],
    ['de', 'Bewerbungsrunden'], ['fr', 'sessions d’admission'], ['es', 'convocatorias'],
  ] as const)('explains the same per-cycle quota and assessment cap in %s', (locale, unit) => {
    const { paywall, quotaErrors } = getBillingPlaybookCopy(locale)
    expect(paywall.tier2Period).toContain(TIER2_PLAYBOOK_SLOTS_LIMIT + ' ' + (locale === 'zh' ? '个' : '') + unit)
    expect(quotaErrors.playbookSlotsFull).toContain(unit)
    expect(quotaErrors.playbookSlotsFull).toContain(String(TIER2_PLAYBOOK_SLOTS_LIMIT))
    expect(paywall.tier2Features.join(' ')).toContain(String(TIER2_EVAL_CAP))
    expect(quotaErrors.seasonEvalCapReached).toContain(String(TIER2_EVAL_CAP))
  })
})
