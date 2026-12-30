import { randomUUID } from 'node:crypto'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { POST as contact } from '@/app/api/feedback/route'
import { POST as sendEvent } from '@/app/api/growth/events/route'
import { GET as adminGrowth } from '@/app/api/admin/growth/route'
import { DELETE as remove, GET as inbox } from '@/app/api/admin/inbox/route'
import { POST as checkout } from '@/app/api/billing/checkout/route'
import { ADMIN_COOKIE, createAdminSession } from '@/lib/admin/auth'
import { growthReport } from '@/lib/growth/server'
import { salesMode } from '@/lib/billing/availability'
import { hasPaidAccess, waitForPaidAccess } from '@/lib/billing/coverage'
import { createDefaultEntitlement } from '@/lib/billing/ledger'
import { openInquiry } from '@/lib/student-crypto'

const origin = 'https://atlas.example'
const contactUrl = origin + '/api/feedback'
const adminUrl = origin + '/api/admin/inbox'
const secret = 'j'.repeat(40)
const growth = { sessionId: randomUUID(), source: 'google', medium: 'organic', campaign: '', locale: 'en', caseSlug: '' }
const body = {
  category: 'plan-inquiry', recordId: 'season', message: 'Coverage of medicine?',
  replyEmail: 'private@example.org', consent: true, turnstileToken: 'captcha-test',
  pageUrl: origin + '/en/contact?private-name=hidden', sourceUrl: origin + '/en/pricing?q=private', growth,
}
const settings = {
  VERCEL_ENV: 'production', NEXT_PUBLIC_SITE_URL: origin,
  STUDENT_WORKSPACE_ENABLED: 'true', STUDENT_WORKSPACE_SECRET: secret, RATE_LIMIT_SALT: 's'.repeat(40),
  UPSTASH_REDIS_REST_URL: 'https://store.example', UPSTASH_REDIS_REST_TOKEN: 'fake-inbox',
  RESEND_API_KEY: 'fake-resend', RESEND_FROM: 'info@example.org', CONTACT_RECIPIENT: '',
  TURNSTILE_SECRET_KEY: 'challenge', NEXT_PUBLIC_TURNSTILE_SITE_KEY: 'sitekey',
  ADMIN_SESSION_SECRET: 'a'.repeat(40), ADMIN_ACCESS_TOKEN: 'b'.repeat(40),
  TURSO_AUTH_TOKEN: '', TURSO_DATABASE_URL: '', NEON_HTTP_URL: '',
  BILLING_PROVIDER: 'paddle', PADDLE_ENV: 'sandbox', PADDLE_API_KEY: 'pdl_sdbx_test', CV_MINIMAX_API_KEY: 'mock-evaluation',
  NEXT_PUBLIC_PADDLE_CLIENT_TOKEN: 'test_dummy', PADDLE_CLIENT_TOKEN: '', BILLING_MOCK_MODE: '',
  PADDLE_PRICE_TIER1: 'pri_one', PADDLE_PRICE_TIER2: 'pri_two', PADDLE_WEBHOOK_SECRET: 'test',
}
const records = new Map<string, string>()
const ids: string[] = []
const fetcher = vi.fn(async (url: string, init: RequestInit) => {
  if (url.endsWith('/pipeline')) return Response.json([{ result: 1 }, { result: 1 }, { result: 7200 }])
  if (url.startsWith('https://challenges.cloudflare.com/')) {
    return Response.json({ success: String(init.body).includes('captcha-test') })
  }
  if (url === 'https://api.resend.com/emails') return new Response(null, { status: 503 })
  if (url !== settings.UPSTASH_REDIS_REST_URL) throw new Error('Unexpected external call')
  const args = JSON.parse(String(init.body)) as string[]
  let result: unknown
  switch (args[0]) {
    case 'EVAL':
      if (args[1].includes('ZADD')) {
        records.set(args[4], args[9])
        ids.unshift(args[8])
        result = 1
      } else {
        ids.splice(ids.indexOf(args[5]), 1)
        result = Number(records.delete(args[4]))
      }
      break
    case 'ZREVRANGEBYSCORE': result = ids.slice(Number(args[5]), Number(args[5]) + Number(args[6])); break
    case 'MGET': result = args.slice(1).map(key => records.get(key) ?? null); break
    case 'GET': result = records.get(args[1]) ?? null; break
    default: throw new Error('Unexpected command')
  }
  return Response.json({ result })
})

function post(url: string, value: unknown, extra: Record<string, string> = {}, method = 'POST') {
  return new Request(url, { method, headers: { origin, 'content-type': 'application/json', ...extra }, body: JSON.stringify(value) })
}
function auth() { return { cookie: ADMIN_COOKIE + '=' + createAdminSession() } }
function get(query = '') { return inbox(new Request(adminUrl + query, { headers: auth() })) }

beforeEach(() => {
  for (const [key, value] of Object.entries(settings)) vi.stubEnv(key, value)
  records.clear()
  ids.length = 0
  fetcher.mockClear()
  vi.stubGlobal('fetch', fetcher)
  vi.stubGlobal('atlasGrowthDb', undefined)
})
afterEach(() => {
  vi.unstubAllGlobals()
  vi.unstubAllEnvs()
  vi.restoreAllMocks()
})

describe('commercial availability', () => {
  it('blocks sandbox checkout on the public deployment even on a direct POST, without an external call', async () => {
    expect(salesMode()).toBe('inquiry')
    const response = await checkout(post(origin + '/api/billing/checkout', { sku: 'tier2_season_pass', locale: 'en' }))
    expect(response.status).toBe(503)
    expect(await response.json()).toEqual({ error: 'checkout_not_open' })
    expect(fetcher).not.toHaveBeenCalled()
    vi.stubEnv('VERCEL_ENV', 'preview')
    expect(salesMode()).toBe('preview')
  })

  it.each([
    { PADDLE_ENV: 'production', PADDLE_API_KEY: 'pdl_live_apikey_fixture', NEXT_PUBLIC_PADDLE_CLIENT_TOKEN: 'live_fixture' },
    { PADDLE_ENV: 'live' },
    { PADDLE_ENV: '' },
    { PADDLE_API_KEY: 'pdl_live_apikey_fixture' },
    { NEXT_PUBLIC_PADDLE_CLIENT_TOKEN: 'live_fixture' },
    { NEXT_PUBLIC_PADDLE_CLIENT_TOKEN: '', PADDLE_CLIENT_TOKEN: 'live_fixture' },
    { BILLING_PROVIDER: 'creem', CREEM_ENV: 'production', CREEM_API_KEY: 'creem_live_fixture' },
    { BILLING_PROVIDER: 'creem', CREEM_ENV: '', CREEM_API_KEY: 'creem_live_fixture' },
    { BILLING_PROVIDER: 'creem', CREEM_ENV: 'test', CREEM_API_KEY: 'creem_live_fixture' },
    { BILLING_PROVIDER: 'creem', CREEM_ENV: 'production', CREEM_API_KEY: 'creem_test_fixture' },
  ])('closes preview checkout before any external call with unsafe merchant settings (#%#)', async overrides => {
    vi.stubEnv('VERCEL_ENV', 'preview')
    for (const [key, value] of Object.entries(overrides)) vi.stubEnv(key, value)
    expect(salesMode()).toBe('inquiry')
    const response = await checkout(post(origin + '/api/billing/checkout', { sku: 'tier2_season_pass', locale: 'en' }))
    expect(response.status).toBe(503)
    expect(await response.json()).toEqual({ error: 'checkout_not_open' })
    expect(fetcher).not.toHaveBeenCalled()
  })

  it('allows isolated test merchants and credential-free fixtures outside production', () => {
    vi.stubEnv('VERCEL_ENV', 'development')
    vi.stubEnv('PADDLE_ENV', '')
    vi.stubEnv('PADDLE_API_KEY', '')
    vi.stubEnv('NEXT_PUBLIC_PADDLE_CLIENT_TOKEN', '')
    expect(salesMode()).toBe('preview')
    vi.stubEnv('BILLING_PROVIDER', 'creem')
    vi.stubEnv('CREEM_API_KEY', 'creem_test_fixture')
    vi.stubEnv('CREEM_ENV', 'test')
    expect(salesMode()).toBe('preview')
    vi.stubEnv('CREEM_ENV', 'production')
    expect(salesMode()).toBe('inquiry')
  })

  it('needs an explicit live environment for Creem and an unambiguous provider', () => {
    for (const [key, value] of Object.entries({
      BILLING_PROVIDER: 'creem', CREEM_API_KEY: 'creem_placeholder', CREEM_PRODUCT_TIER1: 'product_a',
      CREEM_PRODUCT_TIER2: 'product_b', CREEM_WEBHOOK_SECRET: 'placeholder', CREEM_ENV: '',
    })) vi.stubEnv(key, value)
    expect(salesMode()).toBe('inquiry')
    vi.stubEnv('CREEM_ENV', 'production')
    expect(salesMode()).toBe('live')
    vi.stubEnv('CV_MINIMAX_API_KEY', ' ')
    expect(salesMode()).toBe('inquiry')
    vi.stubEnv('CV_MINIMAX_API_KEY', settings.CV_MINIMAX_API_KEY)
    vi.stubEnv('BILLING_PROVIDER', '')
    expect(salesMode()).toBe('inquiry')
    vi.stubEnv('BILLING_PROVIDER', 'creem')
    vi.stubEnv('CREEM_API_KEY', 'creem_test_dummy')
    expect(salesMode()).toBe('inquiry')
  })

  it('does not treat a free trial, a different purchase or a suspended pass as a settled checkout', async () => {
    const single = {
      ...createDefaultEntitlement('example'), tier: 'tier1_single' as const,
      paidUntil: '2027-06-15T00:00:00Z', evalCycleIds: ['free'], unlockedCycleIds: ['one'],
    }
    expect(hasPaidAccess(single, 'tier1_single_eval', 'free')).toBe(false)
    expect(hasPaidAccess(single, 'tier1_single_eval', 'one')).toBe(true)
    expect(hasPaidAccess(single, 'tier1_single_eval')).toBe(false)
    expect(hasPaidAccess(single, 'tier2_upgrade_from_t1')).toBe(false)
    const season = { ...single, tier: 'tier2_season' as const }
    expect(hasPaidAccess({ ...season, status: 'suspended_clawback' }, 'tier2_season_pass')).toBe(false)
    expect(hasPaidAccess(season, 'tier3_doc_polish')).toBe(false)
    const read = vi.fn().mockResolvedValueOnce({ entitlement: single }).mockResolvedValueOnce({ entitlement: season })
    vi.useFakeTimers()
    try {
      const access = waitForPaidAccess(read, 'tier2_upgrade_from_t1')
      await vi.advanceTimersByTimeAsync(1200)
      await expect(access).resolves.toEqual({ entitlement: season })
      expect(read).toHaveBeenCalledTimes(2)
      const missing = waitForPaidAccess(vi.fn().mockResolvedValue({ entitlement: single }), 'tier2_upgrade_from_t1')
      await vi.advanceTimersByTimeAsync(5000)
      await expect(missing).resolves.toBeNull()
    } finally {
      vi.useRealTimers()
    }
  })

  it('requires coherent provider, student account and durable storage before showing live prices', () => {
    vi.stubEnv('PADDLE_ENV', 'production')
    expect(salesMode()).toBe('inquiry')
    vi.stubEnv('NEXT_PUBLIC_PADDLE_CLIENT_TOKEN', 'live_dummy')
    expect(salesMode()).toBe('inquiry')
    vi.stubEnv('PADDLE_API_KEY', 'pdl_live_dummy')
    expect(salesMode()).toBe('inquiry')
    vi.stubEnv('PADDLE_API_KEY', 'pdl_live_apikey_placeholder')
    expect(salesMode()).toBe('live')
    for (const key of ['PADDLE_ENV', 'PADDLE_WEBHOOK_SECRET', 'STUDENT_WORKSPACE_ENABLED', 'UPSTASH_REDIS_REST_URL', 'PADDLE_PRICE_TIER2', 'CV_MINIMAX_API_KEY'] as const) {
      const previous = process.env[key]
      vi.stubEnv(key, '')
      expect(salesMode(), key).toBe('inquiry')
      vi.stubEnv(key, previous)
    }
    vi.stubEnv('BILLING_MOCK_MODE', 'true')
    expect(salesMode()).toBe('inquiry')
  })
})

describe('private contact delivery and attribution', () => {
  it('credits a received inquiry to the original case after a simulated submission, without leaking a draft', async () => {
    const first = { ...growth, campaign: 'mbbs_2027', caseSlug: 'mbbs-tuition-xian-zhejiang-2027' }
    const eventUrl = origin + '/api/growth/events'
    for (const event of ['visit', 'case_view', 'source_open', 'case_match_click', 'match_start', 'match_with_results',
      'match_verified', 'save', 'compare', 'pricing_view', 'season_interest', 'contact_start']) {
      const entry = event === 'visit' ? { landing: 'case', entry: 'mbbs' } : {}
      expect((await sendEvent(post(eventUrl, { ...first, event, ...entry }))).status).toBe(204)
    }
    const draft = { ...body, growth: first }
    vi.stubEnv('VERCEL_ENV', 'preview')
    const preview = await contact(post(contactUrl, draft))
    expect(preview.headers.get('X-Atlas-Receipt')).toBe('simulation')
    expect((await growthReport(1)).conversion.all).toMatchObject({ received: 0, verifiedInquiries: 0 })
    vi.stubEnv('VERCEL_ENV', 'production')
    const delivered = await contact(post(contactUrl, draft))
    expect(delivered.headers.get('X-Atlas-Receipt')).toBeNull()
    expect((await delivered.json()).stored).toBe(true)
    const result = await adminGrowth(new Request(origin + '/api/admin/growth?days=1', { headers: auth() }))
    expect(result.status).toBe(200)
    const report: Awaited<ReturnType<typeof growthReport>> = await result.json()
    expect(report.totals).toMatchObject({ case_activated: 1, purchase: 0 })
    expect(report.conversion.channelPage.find(row => row.label === 'google/mbbs')?.counts).toMatchObject({
      visits: 1, verified: 1, verifiedShortlists: 1, verifiedChecks: 1, verifiedInquiries: 1, received: 1, inquiries: 1, paid: 0,
    })
    expect(JSON.stringify(report)).not.toMatch(/private-name|private@example|Coverage of medicine|sessionId|captcha-test/)
  })

  it('requires consent, a supported plan, email, real challenge and an unpopulated honeypot', async () => {
    for (const patch of [{ recordId: 'custom' }, { replyEmail: '' }, { consent: false }]) {
      expect((await contact(post(contactUrl, { ...body, ...patch }))).status).toBe(400)
    }
    for (const turnstileToken of ['', 'incorrect']) {
      expect((await contact(post(contactUrl, { ...body, turnstileToken }))).status).toBe(403)
    }
    expect((await contact(post(contactUrl, { ...body, website: 'bot' }))).status).toBe(202)
    expect(records.size).toBe(0)
    expect((await growthReport(1)).totals.contact_submitted).toBe(0)
  })

  it('acknowledges only encrypted expiring records, keeps details private and lets an authenticated admin remove them', async () => {
    const response = await contact(post(contactUrl, body))
    expect(response.status).toBe(202)
    expect(await response.json()).toEqual({ ok: true, stored: true, delivered: false })
    const command = JSON.parse(String(fetcher.mock.calls.find(([url]) => url === settings.UPSTASH_REDIS_REST_URL)?.[1].body))
    expect(command[1]).toContain("'EX', ARGV[2]")
    expect(command[6]).toBe(String(30 * 86400))
    expect(JSON.stringify(command)).not.toMatch(/private|Coverage|captcha-test|hidden|google/)
    const decrypted = openInquiry(command[9], secret)
    expect(decrypted).not.toMatch(/hidden|captcha-test|google|sessionId|growth|utm_/)
    expect(JSON.parse(decrypted!)).toMatchObject({ page: '/en/contact', source: origin + '/en/pricing', consent: true })
    expect((await inbox(new Request(adminUrl))).status).toBe(401)
    expect((await get('?id=invalid')).status).toBe(400)
    expect((await get('?offset=-1')).status).toBe(400)
    const summary = await get()
    expect(summary.headers.get('cache-control')).toContain('no-store')
    const page = await summary.json()
    expect(page.items).toHaveLength(1)
    expect(page.items[0]).toMatchObject({ category: 'plan-inquiry', canReply: true, plan: 'season' })
    expect(JSON.stringify(page)).not.toMatch(/private|Coverage|replyEmail/)
    const id = page.items[0].id
    expect(await (await get('?id=' + id)).json()).toMatchObject({ replyEmail: body.replyEmail, message: body.message })
    expect((await remove(post(adminUrl, { id }, {}, 'DELETE'))).status).toBe(401)
    expect((await remove(post(adminUrl, { id }, { ...auth(), origin: 'https://other.example' }, 'DELETE'))).status).toBe(403)
    expect((await remove(post(adminUrl, { id }, auth(), 'DELETE'))).status).toBe(204)
    expect((await get('?id=' + id)).status).toBe(404)
    expect(records.size).toBe(0)
    expect((await growthReport(1)).totals).toMatchObject({ contact_submitted: 1, plan_inquiry: 1 })
  })

  it('does not claim receipt or count a lead when delivery and storage both fail', async () => {
    vi.stubEnv('CONTACT_RECIPIENT', 'test@example.org')
    vi.stubEnv('STUDENT_WORKSPACE_SECRET', '')
    expect((await contact(post(contactUrl, body))).status).toBe(502)
    const email = fetcher.mock.calls.find(([url]) => url === 'https://api.resend.com/emails')
    expect(email).toBeDefined()
    expect(String(email?.[1].body)).not.toMatch(/sessionId|google|captcha-test/)
    expect((await growthReport(1)).totals.plan_inquiry).toBe(0)
  })

  it('separates messages from attributed sessions and respects opt out on a failed email fallback', async () => {
    vi.stubEnv('CONTACT_RECIPIENT', 'test@example.org')
    expect((await contact(post(contactUrl, body, { 'sec-gpc': '1' }))).status).toBe(202)
    expect((await growthReport(1)).totals.contact_submitted).toBe(0)
    for (let i = 0; i < 2; i++) expect((await contact(post(contactUrl, body))).status).toBe(202)
    expect(records.size).toBe(3)
    expect((await growthReport(1)).totals).toMatchObject({ contact_submitted: 1, plan_inquiry: 1 })
  })
})
