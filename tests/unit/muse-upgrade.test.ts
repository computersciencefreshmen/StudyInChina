import { renderToStaticMarkup } from 'react-dom/server'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { connection } from 'next/server'

import sitemap from '@/app/sitemap'
import { GET as getLlmsTxt } from '@/app/llms.txt/route'
import { GET as getLlmsFullTxt } from '@/app/llms-full.txt/route'
import PartnersPage, { generateMetadata as partnersMetadata } from '@/app/[locale]/partners/page'
import { POST as postAlertSubscribe } from '@/app/api/alerts/subscribe/route'
import { POST as postPartnerInquiry } from '@/app/api/partners/inquiry/route'
import { launchLocales } from '@/i18n/config'
import { COLLECTION_SLUGS } from '@/i18n/collections'
import { getTodayDate } from '@/lib/data/freshness'
import { getCatalogData, getUnifiedCatalogData } from '@/lib/data/load'
import { getDeadlineUrgency } from '@/lib/data/deadline-urgency'
import { getProgramFeedIndex } from '@/lib/program-feed'
import { localizeScholarshipName } from '@/lib/scholarship-display-name'
import { combineProgramRecords, unifiedCatalogRevision } from '@/lib/unified-programs'

vi.mock('next/server', async (importOriginal) => {
  const actual = await importOriginal<typeof import('next/server')>()
  return {
    ...actual,
    connection: vi.fn(async () => undefined),
  }
})

const HAN_RE = /[\u4e00-\u9fff]/
const FORBIDDEN_BRANDING = /minimax|\bm4\b|M4/i

beforeEach(() => {
  vi.clearAllMocks()
  vi.mocked(connection).mockResolvedValue(undefined)
})

afterEach(() => {
  vi.restoreAllMocks()
})

describe('Muse comprehensive UX, SEO/GEO, and commercialization upgrades', () => {
  it('translates all scholarships without leaking Chinese characters into /en display titles', async () => {
    const data = await getCatalogData()
    for (const scholarship of data.scholarships) {
      const enTitle = localizeScholarshipName(scholarship, 'en')
      expect(enTitle.trim().length).toBeGreaterThan(0)
      expect(enTitle).not.toMatch(HAN_RE)
      const zhTitle = localizeScholarshipName(scholarship, 'zh')
      expect(zhTitle.trim().length).toBeGreaterThan(0)
    }
  }, 20_000)

  it('computes accurate deadline urgency badges across urgent, soon, future, closed, and unknown states', () => {
    expect(getDeadlineUrgency('2026-12-20', '2026-12-11', 'en')).toMatchObject({
      state: 'urgent',
      daysRemaining: 9,
      tone: 'vermilion',
    })
    expect(getDeadlineUrgency('2027-01-15', '2026-12-11', 'en')).toMatchObject({
      state: 'soon',
      daysRemaining: 35,
      tone: 'gold',
    })
    expect(getDeadlineUrgency('2027-03-31', '2026-12-11', 'zh')).toMatchObject({
      state: 'future',
      tone: 'jade',
    })
    expect(getDeadlineUrgency('2026-11-30', '2026-12-11', 'en')).toMatchObject({
      state: 'closed',
      tone: 'neutral',
    })
    expect(getDeadlineUrgency(null, '2026-12-11', 'en')).toMatchObject({
      state: 'unknown',
      daysRemaining: null,
      tone: 'neutral',
    })
  })

  it('aligns /llms.txt and /llms-full.txt program totals with unified catalog projection and includes new routes', async () => {
    const [data, feed] = await Promise.all([getUnifiedCatalogData(), getProgramFeedIndex()])
    const today = getTodayDate()
    const revision = unifiedCatalogRevision(data, feed.revision, today)
    const projection = combineProgramRecords(data, feed.programs, today, revision)
    const activeVerified = data.programs.filter(program => !program.needsRefresh).length
    const needsRefresh = data.programs.filter(program => program.needsRefresh).length
    const collectedLeads = Math.max(0, projection.items.length - data.programs.length)

    const llmsText = await (await getLlmsTxt()).text()
    const fullText = await (await getLlmsFullTxt()).text()

    for (const doc of [llmsText, fullText]) {
      expect(doc).toContain(`${projection.items.length} total catalog programs`)
      expect(doc).toContain(`${activeVerified} official-source program records within review + ${needsRefresh} official-source records awaiting review + ${collectedLeads} source-collected listings`)
      expect(doc).not.toMatch(/fully indexed|total indexed programs/i)
      expect(doc).toContain('/en/partners')
      expect(doc).toContain('/en/collections/csc-2027-deadlines')
      expect(doc).toContain('/en/collections/mbbs-in-china')
      expect(doc).toContain('/en/collections/pakistan-csc-mbbs-2027')
      expect(doc).not.toMatch(FORBIDDEN_BRANDING)
    }

    const scholarshipSection = fullText.split('## Verified Scholarships')[1]?.split('## Application Guides')[0] ?? ''
    expect(scholarshipSection).not.toMatch(HAN_RE)
  }, 20_000)

  it('validates and stores free deadline alert subscriptions cleanly', async () => {
    const badOrigin = new Request('http://localhost/api/alerts/subscribe', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', origin: 'https://evil.example' },
      body: JSON.stringify({ email: 'student@example.com', consent: true }),
    })
    expect((await postAlertSubscribe(badOrigin)).status).toBe(403)

    const honeypotReq = new Request('http://localhost/api/alerts/subscribe', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', origin: 'http://localhost' },
      body: JSON.stringify({
        email: 'bot@example.com',
        locale: 'en',
        targetType: 'csc-2027',
        targetId: 'csc-2027-deadlines',
        targetLabel: 'CSC 2027',
        consent: true,
        website: 'http://spam.example',
      }),
    })
    expect((await postAlertSubscribe(honeypotReq)).status).toBe(202)

    const validReq = new Request('http://localhost/api/alerts/subscribe', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', origin: 'http://localhost' },
      body: JSON.stringify({
        email: 'Applicant@Example.COM',
        locale: 'en',
        targetType: 'csc-2027',
        targetId: 'csc-2027-deadlines',
        targetLabel: 'CSC 2027 Deadlines',
        track: 'csc-postgrad',
        country: 'Pakistan',
        consent: true,
      }),
    })
    const res = await postAlertSubscribe(validReq)
    expect(res.status).toBe(200)
    const body = await res.json()
    expect(body).toMatchObject({ ok: true, subscribed: true, trackedCount: 3 })
  })

  it('validates partner inquiries and rejects unauthorized origins or invalid messages', async () => {
    const badOrigin = new Request('http://localhost/api/partners/inquiry', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', origin: 'https://evil.example' },
      body: '{}',
    })
    expect((await postPartnerInquiry(badOrigin)).status).toBe(403)

    const badPayload = new Request('http://localhost/api/partners/inquiry', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', origin: 'http://localhost' },
      body: JSON.stringify({ orgType: 'university', organizationName: 'X', consent: true }),
    })
    expect((await postPartnerInquiry(badPayload)).status).toBe(400)

    const validReq = new Request('http://localhost/api/partners/inquiry', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', origin: 'http://localhost' },
      body: JSON.stringify({
        orgType: 'university',
        organizationName: 'Test University International College',
        contactName: 'Dr. Zhang',
        email: 'iso@example.edu.cn',
        countryOrProvince: 'Jiangsu',
        tierInterest: 'tier2-49800',
        message: 'Interested in verified bilingual program pages for 2027 Europe outreach.',
        locale: 'en',
        consent: true,
      }),
    })
    const res = await postPartnerInquiry(validReq)
    expect(res.status).toBe(202)
  })

  it('renders /partners across locales with single JSON-LD and ¥29,800/49,800/79,800 tiers, and exposes all new routes in sitemap', async () => {
    for (const locale of launchLocales) {
      const meta = await partnersMetadata({ params: Promise.resolve({ locale }) })
      expect(meta.alternates?.canonical).toBe(`/${locale}/partners`)
    }

    const html = renderToStaticMarkup(await PartnersPage({ params: Promise.resolve({ locale: 'en' }) }))
    expect(html).toContain('¥29,800')
    expect(html).toContain('¥49,800')
    expect(html).toContain('¥79,800')
    expect(html).not.toMatch(FORBIDDEN_BRANDING)

    const doc = new DOMParser().parseFromString(html, 'text/html')
    expect(doc.querySelectorAll('script[type="application/ld+json"]')).toHaveLength(1)
    expect(doc.querySelector('h1')?.textContent?.trim().length).toBeGreaterThan(0)

    const sitemapEntries = await sitemap()
    const paths = sitemapEntries.map((entry) => new URL(entry.url).pathname)
    expect(paths).toContain('/en/partners')
    expect(paths).toContain('/zh/partners')
    expect(paths).toContain('/ru/partners')
    for (const slug of COLLECTION_SLUGS) {
      expect(paths).toContain(`/en/collections/${slug}`)
    }
  }, 20_000)
})
