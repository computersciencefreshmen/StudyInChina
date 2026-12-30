import { createHmac, randomUUID } from 'node:crypto'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { POST as post } from '@/app/api/growth/events/route'
import { GET as report } from '@/app/api/admin/growth/route'
import { POST as checkout } from '@/app/api/billing/checkout/route'
import { POST as paddle } from '@/app/api/billing/webhook/paddle/route'
import { POST as creem } from '@/app/api/billing/webhook/creem/route'
import { ADMIN_COOKIE, createAdminSession } from '@/lib/admin/auth'
import { applicationCases } from '@/lib/cases/catalog'
import { growthReport, recordGrowthEvent } from '@/lib/growth/server'
import { trackCheckout } from '@/lib/growth/server-billing'
import { growthSnapshot } from '@/lib/growth/snapshot'

vi.mock('@/lib/student-account', () => ({
  loadStudentSession: async () => ({ subject: 'private-student-id' }),
}))

const origin = 'https://atlas.example'
const secret = 'w'.repeat(40)
const context = {
  sessionId: randomUUID(), source: 'chatgpt', medium: 'ai', campaign: 'cases_2027',
  locale: 'en', caseSlug: '',
} as const
const first = applicationCases[0].slug

function request(path: string, body: unknown, headers: Record<string, string> = {}) {
  return new Request(origin + path, {
    method: 'POST', headers: { origin, 'content-type': 'application/json', ...headers },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  })
}

function emit(data: object = {}, headers: Record<string, string> = {}) {
  return post(request('/api/growth/events', { ...context, event: 'visit', ...data }, headers))
}

function admin(days: string) {
  const cookie = `${ADMIN_COOKIE}=${createAdminSession()}`
  return report(new Request(`${origin}/api/admin/growth?days=${days}`, { headers: { cookie } }))
}

beforeEach(() => {
  for (const key of [
    'TURSO_DATABASE_URL', 'TURSO_AUTH_TOKEN', 'UPSTASH_REDIS_REST_URL', 'UPSTASH_REDIS_REST_TOKEN',
    'NEON_HTTP_URL', 'PADDLE_API_KEY', 'CREEM_API_KEY', 'PADDLE_ENV',
  ]) vi.stubEnv(key, '')
  vi.stubEnv('NEXT_PUBLIC_SITE_URL', origin)
  vi.stubEnv('ADMIN_ACCESS_TOKEN', 'a'.repeat(32))
  vi.stubEnv('ADMIN_SESSION_SECRET', secret)
  vi.stubGlobal('atlasGrowthDb', undefined)
})

afterEach(() => {
  vi.restoreAllMocks()
  vi.unstubAllEnvs()
  vi.unstubAllGlobals()
})

describe('first-party growth events', () => {
  it('bounds credentials, schema, origin, consent signals and payload size', async () => {
    expect((await emit({}, { origin: 'https://other.example' })).status).toBe(403)
    expect((await emit({}, { 'sec-fetch-site': 'cross-site' })).status).toBe(403)
    expect((await emit({}, { 'content-type': 'text/plain' })).status).toBe(400)
    for (const input of [
      { event: 'purchase' }, { event: 'purchase_test' }, { event: 'case_activated' }, { email: 'me@example.com' },
      { sessionId: 'not-a-session' }, { caseSlug: 'unknown-case' }, { campaign: 'unsafe' },
      { landing: '/en/contact?private' }, { event: 'pricing_view', landing: 'pricing' },
      { event: 'plan_inquiry' }, { event: 'contact_submitted' }, { event: 'program_inquiry' }, { event: 'service_inquiry' },
    ]) expect((await emit(input)).status).toBe(400)
    const oversize = ' '.repeat(4096) + JSON.stringify({ ...context, event: 'visit' })
    expect((await post(request('/api/growth/events', oversize))).status).toBe(400)
    expect((await emit({}, { 'sec-gpc': '1' })).status).toBe(204)
    expect((await emit({}, { dnt: '1' })).status).toBe(204)
    expect((await growthReport(30)).rows).toEqual([])
  })

  it('limits each sender before allowing an unbounded stream of writes', async () => {
    const headers = { 'x-vercel-forwarded-for': '192.0.2.200' }
    for (let i = 0; i < 180; i++) expect((await emit({}, headers)).status).toBe(204)
    const limited = await emit({}, headers)
    expect(limited.status).toBe(429)
    expect(Number(limited.headers.get('retry-after'))).toBeGreaterThan(0)
  })

  it('protects aggregate-only reports and deduplicates across cases and reloads', async () => {
    expect((await report(new Request(origin + '/api/admin/growth'))).status).toBe(401)
    for (const days of ['0', '-1', '1.2', '91']) expect((await admin(days)).status).toBe(400)
    const second = applicationCases[1].slug
    await emit()
    await emit()
    for (const slug of [first, first, second]) await emit({ event: 'case_view', caseSlug: slug })
    await emit({ event: 'match_complete', caseSlug: second })
    await emit({ sessionId: randomUUID(), source: 'google', medium: 'organic' })
    const result = await admin('30')
    expect(result.headers.get('cache-control')).toContain('no-store')
    expect(result.status).toBe(200)
    const data: Awaited<ReturnType<typeof growthReport>> = await result.json()
    expect(JSON.stringify(data)).not.toMatch(/sessionId|session_key|[0-9a-f]{64}/)
    expect(data.totals).toMatchObject({ visit: 2, case_view: 1, match_complete: 1, purchase: 0 })
    expect(data.bySource.find(row => row.source === 'chatgpt')?.counts).toMatchObject({ visit: 1, case_view: 1 })
    expect(data.rows.find(row => row.caseSlug === first)).toMatchObject({
      source: 'chatgpt', campaign: 'cases_2027', medium: 'ai', counts: { case_view: 1, match_complete: 0 },
    })
    expect(data.rows.find(row => row.caseSlug === second)?.counts.match_complete).toBe(1)
  })

  it('attributes outcomes to first entry and intersects steps within a visit, including retries', async () => {
    const second = randomUUID()
    const orphan = randomUUID()
    await emit({ landing: 'university', entry: 'npu' })
    await emit({ landing: 'case', caseSlug: first, source: 'partner', locale: 'zh' })
    for (const event of ['match_start', 'match_failed', 'match_empty', 'match_with_results', 'match_verified',
      'save', 'compare', 'official_open', 'source_open',
      'pricing_view', 'single_interest', 'season_interest', 'contact_start', 'contact_failed', 'checkout_start', 'checkout_ready']) {
      await emit({ event, caseSlug: first })
    }
    await emit({ event: 'match_with_results', caseSlug: applicationCases[1].slug })
    await emit({ sessionId: second, locale: 'ru', source: 'bing', medium: 'organic', campaign: '' })
    for (const event of ['match_start', 'match_empty', 'compare', 'source_open']) await emit({ sessionId: second, event })
    for (const sessionId of [context.sessionId, second]) {
      for (const event of ['contact_submitted', 'plan_inquiry'] as const) {
        await recordGrowthEvent({ ...context, sessionId, event })
      }
    }
    for (const event of ['match_start', 'match_with_results', 'pricing_view', 'match_verified', 'save', 'official_open']) await emit({ sessionId: orphan, event })
    const report = await growthReport(30)
    expect(report.conversion.all).toEqual({
      visits: 2, attempts: 2, successful: 1, results: 1, verified: 1, noResults: 1, matchErrors: 0,
      verifiedShortlists: 1, verifiedChecks: 1, verifiedInquiries: 1,
      resultPrices: 1, priceInterest: 1, interest: 1, interestInquiries: 1, messages: 1, received: 1, lost: 0,
      prices: 1, inquiries: 2, priceInquiries: 1, contacts: 2, starts: 1, priceStarts: 1, ready: 1,
      converted: 0, paid: 0,
    })
    expect(report.conversion.landing).toHaveLength(2)
    expect(report.conversion.channelPage.find(row => row.label === 'chatgpt/npu')?.counts)
      .toMatchObject({ visits: 1, messages: 1, received: 1, lost: 0, verifiedShortlists: 1, verifiedChecks: 1, verifiedInquiries: 1 })
    expect(report.conversion.page.find(row => row.label === 'other')?.counts).toMatchObject({ visits: 1, results: 0 })
    expect(report.conversion.landing.find(row => row.label === 'university')?.counts)
      .toMatchObject({ visits: 1, successful: 1, noResults: 0 })
    expect(report.conversion.landing.find(row => row.label === 'unknown')?.counts)
      .toMatchObject({ visits: 1, noResults: 1, priceInquiries: 0, verifiedShortlists: 0, verifiedChecks: 0, verifiedInquiries: 0 })
    expect(report.conversion.source.find(row => row.label === 'bing')?.counts.results).toEqual(0)
    expect(report.conversion.medium.find(row => row.label === 'ai')?.counts.verified).toEqual(1)
    expect(report.conversion.campaign.find(row => row.label === 'cases_2027')?.counts.visits).toEqual(1)
    expect(report.conversion.locale.find(row => row.label === 'ru')?.counts.noResults).toEqual(1)
    expect(JSON.stringify(report)).not.toMatch(/sessionId|session_key|[0-9a-f]{64}/)
  })

  it('compares the first case by acquisition source, medium and original language, including visits that never match', async () => {
    for (const [locale, medium, entry] of [
      ['en', 'organic_social', 'npu_phd'], ['en', 'organic_social', 'mbbs'],
      ['zh', 'organic_social', 'mbbs'], ['en', 'paid_social', 'mbbs'], ['en', 'organic_social', 'mbbs'],
    ]) {
      const sessionId = randomUUID()
      await emit({ sessionId, source: 'reddit', locale, medium, entry, landing: 'case' })
      if (entry === 'npu_phd') continue
      await emit({ sessionId, event: 'match_with_results', source: 'google', locale: 'ru', caseSlug: first })
      await emit({ sessionId, event: 'match_verified', caseSlug: applicationCases[1].slug })
    }
    await emit({ sessionId: randomUUID(), landing: 'directory', entry: 'case_library' })
    await emit({ sessionId: randomUUID(), landing: 'case', entry: 'npu' })
    await emit({ sessionId: randomUUID(), landing: 'case' })
    const report = await growthReport(14)
    const data = report.conversion
    expect(data.all.visits).toBe(8)
    expect(data.firstCase).toHaveLength(4)
    expect(data.firstCase[0]).toMatchObject({
      label: 'reddit/en/organic_social/mbbs', counts: { visits: 2, results: 2, verified: 2 },
    })
    expect(data.firstCase.find(r => r.label === 'reddit/en/organic_social/npu_phd')?.counts)
      .toMatchObject({ visits: 1, results: 0, verified: 0 })
    expect(data.firstCase.map(r => r.label)).toContain('reddit/en/paid_social/mbbs')
    expect(data.firstCase.map(r => r.label)).toContain('reddit/zh/organic_social/mbbs')
    const snapshot = growthSnapshot(report)
    expect(snapshot.format).toBe('atlas-growth-v1')
    expect(snapshot.rows).toHaveLength(1 + data.source.length + 4)
    expect(snapshot.rows[0]).toMatchObject({ key: 'all', counts: { visits: 8, verified: 4 } })
    expect(snapshot.rows.find(r => r.key === 'reddit/en/organic_social/mbbs')?.counts.verified).toBe(2)
    expect(JSON.stringify(snapshot)).not.toMatch(/session|caseSlug|ready|campaign|medium|checkout|[0-9a-f]{64}/i)
    const unsafe = structuredClone(report)
    unsafe.conversion.firstCase[0].label = 'reddit/en/organic_social/private@example.com'
    expect(() => growthSnapshot(unsafe)).toThrow(/invalid_segment/)
    unsafe.conversion.firstCase = []
    unsafe.conversion.all.paid = -1
    expect(() => growthSnapshot(unsafe)).toThrow(/invalid_metric/)
  })

  it('counts case activation only for the same session, case and time window', async () => {
    const second = applicationCases[1].slug
    const clock = vi.spyOn(Date, 'now').mockReturnValue(Date.now())
    expect(await (await admin('30')).json()).toMatchObject({
      totals: { case_activated: 0 }, rows: [], bySource: [],
    })
    await emit({ event: 'case_view', caseSlug: first })
    await emit({ event: 'case_match_click', caseSlug: first })
    await emit({ event: 'case_match_click', caseSlug: first })
    await emit({ event: 'match_with_results', caseSlug: second })
    await emit({ event: 'match_with_results', caseSlug: first, sessionId: randomUUID() })
    expect((await growthReport(30)).totals.case_activated).toBe(0)

    clock.mockReturnValue(Date.now() + 2 * 86_400_000)
    await emit({ event: 'match_with_results', caseSlug: first })
    await emit({ event: 'case_view', caseSlug: second })
    await emit({ event: 'case_match_click', caseSlug: second })
    expect((await growthReport(1)).totals.case_activated).toBe(0)
    const result = await growthReport(30)
    expect(result.rows.map(row => row.counts.case_activated)).toEqual([1, 1])
    expect(result.bySource[0].counts.case_activated).toBe(1)
    expect(result.totals.case_activated).toBe(1)
  })

  it('uses the independent Turso schema and transmits no raw identifiers', async () => {
    vi.stubEnv('TURSO_DATABASE_URL', 'libsql://growth.example')
    vi.stubEnv('TURSO_AUTH_TOKEN', 'fixture-token')
    const calls: string[] = []
    vi.stubGlobal('fetch', async (url: string, init: RequestInit) => {
      expect(url).toBe('https://growth.example/v2/pipeline')
      calls.push(String(init.body))
      return Response.json({ results: [{ type: 'ok' }] })
    })
    expect((await emit({}, { 'x-vercel-forwarded-for': '192.0.2.11' })).status).toBe(204)
    const sql = calls.join(' ')
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS growth_events')
    expect(sql).toContain('INSERT INTO growth_events')
    expect(sql).not.toContain('CREATE TABLE IF NOT EXISTS orders')
    expect(sql).not.toContain(context.sessionId)
    expect(sql).not.toContain('192.0.2.11')
  })

  it('applies the rolling window and prunes expired events on subsequent traffic', async () => {
    const start = Date.now()
    const clock = vi.spyOn(Date, 'now').mockReturnValue(start)
    await emit()
    clock.mockReturnValue(start + 2 * 86_400_000)
    expect((await growthReport(1)).totals.visit).toBe(0)
    expect((await growthReport(30)).totals.visit).toBe(1)
    clock.mockReturnValue(start + 91 * 86_400_000)
    await emit({ sessionId: randomUUID() })
    expect((await growthReport(90)).totals.visit).toBe(1)
    clock.mockReturnValue(start)
    expect((await growthReport(30)).totals.visit).toBe(0)
  })

  it('does not falsely report success without durable storage in production', async () => {
    vi.stubEnv('NODE_ENV', 'production')
    expect((await emit()).status).toBe(503)
    expect((await admin('30')).status).toBe(503)
  })
})

describe('payment attribution', () => {
  function start(growth: unknown) {
    return checkout(request('/api/billing/checkout', { sku: 'tier2_season_pass', locale: 'en', growth }))
  }

  function completed(transaction: string, total = '2900', invalid = false) {
    const ts = Math.floor(Date.now() / 1000)
    const body = JSON.stringify({
      event_id: 'evt_' + randomUUID(), event_type: 'transaction.completed',
      data: { id: transaction, currency_code: 'USD', custom_data: { subject: 'private-student-id', sku: 'tier2_season_pass' },
        items: [{ price: { id: 'price-fixture' }, quantity: 1 }],
        details: { totals: { grand_total: total } } },
    })
    const signature = createHmac('sha256', invalid ? 'bad' : secret).update(`${ts}:${body}`).digest('hex')
    return paddle(request('/api/billing/webhook/paddle', body, { 'paddle-signature': `ts=${ts};h1=${signature}` }))
  }

  beforeEach(() => {
    vi.stubEnv('BILLING_PROVIDER', 'paddle')
    vi.stubEnv('PADDLE_ENV', 'sandbox')
    vi.stubEnv('PADDLE_API_KEY', 'test-fixture')
    vi.stubEnv('PADDLE_WEBHOOK_SECRET', secret)
    vi.stubEnv('PADDLE_PRICE_TIER2', 'price-fixture')
  })

  it('counts positive, verified live sessions once and isolates sandbox checkouts', async () => {
    const id = 'txn_' + randomUUID()
    const sandboxId = 'txn_' + randomUUID()
    const provider = vi.fn(async () => Response.json({ data: { id: sandboxId } }))
    vi.stubGlobal('fetch', provider)
    expect((await start({ ...context, caseSlug: first })).status).toBe(200)
    expect(JSON.stringify(provider.mock.calls)).not.toContain(context.sessionId)
    // A production notification cannot claim a checkout linked in sandbox.
    vi.stubEnv('VERCEL_ENV', 'production')
    vi.stubEnv('PADDLE_ENV', 'production')
    vi.stubEnv('PADDLE_API_KEY', 'pdl_live_apikey_placeholder')
    expect((await completed(sandboxId)).status).toBe(200)
    trackCheckout(new Headers(), { ...context, caseSlug: first }, 'paddle', id)
    expect((await completed(id, '2900', true)).status).toBe(401)
    expect((await growthReport(30)).totals.purchase).toBe(0)
    expect((await completed(id)).status).toBe(200)
    expect((await completed(id)).status).toBe(200)
    const data = await growthReport(30)
    expect(data.totals).toMatchObject({ purchase: 1, purchase_test: 0 })
    expect(data.rows[0]).toMatchObject({ caseSlug: first, source: 'chatgpt', counts: { purchase: 1 } })
    expect(JSON.stringify(data)).not.toContain('private-student-id')
    expect(JSON.stringify(data)).not.toContain(id)
  })

  it('uses the Creem checkout ID, not its separate transaction or order ID', async () => {
    const id = 'ch_' + randomUUID()
    vi.stubEnv('BILLING_PROVIDER', 'creem')
    vi.stubEnv('CREEM_API_KEY', 'creem_test_fixture')
    vi.stubEnv('CREEM_PRODUCT_TIER2', 'prod_fixture')
    vi.stubEnv('CREEM_WEBHOOK_SECRET', secret)
    vi.stubGlobal('fetch', async () => Response.json({ id, checkout_url: 'https://example.com/checkout' }))
    expect((await start(context)).status).toBe(200)
    const body = JSON.stringify({
      id: 'evt_' + id, eventType: 'checkout.completed',
      object: { id, product: { id: 'prod_fixture' }, transaction: { id: 'transaction_' + id }, order: { amount_paid: 2900, currency: 'USD' },
        metadata: { subject: 'private-student-id', sku: 'tier2_season_pass' } },
    })
    const signature = createHmac('sha256', secret).update(body).digest('hex')
    const callback = () => creem(request('/api/billing/webhook/creem', body, { 'creem-signature': signature }))
    expect((await callback()).status).toBe(200)
    expect(await (await callback()).json()).toMatchObject({ duplicate: true })
    expect((await growthReport(30)).totals).toMatchObject({ purchase: 0, purchase_test: 1 })
  })

  it('never books a preview Paddle transaction as revenue when its environment is unspecified', async () => {
    const id = 'txn_' + randomUUID()
    vi.stubEnv('VERCEL_ENV', 'preview')
    vi.stubEnv('PADDLE_ENV', '')
    const provider = vi.fn(async () => Response.json({ data: { id } }))
    vi.stubGlobal('fetch', provider)
    // Pending notifications for existing orders can arrive after a configuration change.
    trackCheckout(new Headers(), context, 'paddle', id)
    expect((await start(context)).status).toBe(503)
    expect(provider).not.toHaveBeenCalled()
    expect((await completed(id)).status).toBe(200)
    expect((await growthReport(30)).totals).toMatchObject({ purchase: 0, purchase_test: 1 })
  })

  it('ignores malformed, expired or zero-value attributions without breaking billing', async () => {
    let id = 'txn_' + randomUUID()
    vi.stubGlobal('fetch', async () => Response.json({ data: { id } }))
    expect((await start({ ...context, email: 'someone@example.com' })).status).toBe(200)
    expect((await completed(id)).status).toBe(200)
    id = 'txn_' + randomUUID()
    await start(context)
    expect((await completed(id, '0')).status).toBe(200)
    id = 'txn_' + randomUUID()
    await start(context)
    vi.spyOn(Date, 'now').mockReturnValue(Date.now() + 2 * 86_400_000)
    expect((await completed(id)).status).toBe(200)
    expect((await growthReport(30)).totals.purchase).toBe(0)
  })
})
