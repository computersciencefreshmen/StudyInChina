import fs from 'node:fs'
import path from 'node:path'
import { createElement } from 'react'
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { renderToStaticMarkup } from 'react-dom/server'
import { connection } from 'next/server'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { certaintyTiersCopyByLocale } from '@/i18n/certainty-tiers'
import { launchLocales } from '@/i18n/config'
import { partnersCopyByLocale } from '@/i18n/partners'
import { CERTAINTY_TIERS, resolveCertaintyCheckoutUrl } from '@/lib/billing/certainty-tiers'
import { createMemoryDurableLedger, type DurableLedger } from '@/lib/billing/ledger'
import { buildCscDeadlinesCsv, CSC_DEADLINES_CSV_HEADERS, csvEscape } from '@/lib/collections/csc-deadlines-csv'
import { CSC_2027_UNIVERSITY_DEADLINES } from '@/lib/collections/csc-2027-university-deadlines'
import { getCatalogData } from '@/lib/data/load'
import * as freshness from '@/lib/data/freshness'
import { decryptStudentEmail } from '@/lib/student-crypto'
import { CertaintyTiersSection } from '@/components/features/CertaintyTiersSection'
import Csc2027DeadlinesPage from '@/app/[locale]/collections/csc-2027-deadlines/page'
import PartnersPage from '@/app/[locale]/partners/page'
import PricingPage from '@/app/[locale]/pricing/page'
import { POST as certaintyInquiryPost } from '@/app/api/certainty/inquiry/route'
import { GET as cscCsvGet } from '@/app/api/collections/csc-2027-deadlines/csv/route'

const FORBIDDEN_BRANDING = /minimax|\bm4\b|M4/i

const hoisted = vi.hoisted(() => ({
  ledger: null as DurableLedger | null,
}))

vi.mock('next/server', async (importOriginal) => {
  const actual = await importOriginal<typeof import('next/server')>()
  return {
    ...actual,
    connection: vi.fn(async () => undefined),
  }
})

vi.mock('@/lib/billing/ledger', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/lib/billing/ledger')>()
  return {
    ...actual,
    getDurableLedger: () => {
      if (!hoisted.ledger) hoisted.ledger = actual.createMemoryDurableLedger()
      return hoisted.ledger
    },
  }
})

function collectStrings(value: unknown): string[] {
  if (typeof value === 'string') return [value]
  if (Array.isArray(value)) return value.flatMap(collectStrings)
  if (value && typeof value === 'object') return Object.values(value).flatMap(collectStrings)
  return []
}

function makeInquiryRequest(body: unknown, headers: Record<string, string> = {}) {
  return new Request('https://atlas.example/api/certainty/inquiry', {
    method: 'POST',
    headers: {
      origin: 'https://atlas.example',
      'content-type': 'application/json',
      'x-forwarded-for': '203.0.113.10',
      ...headers,
    },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  })
}

beforeEach(() => {
  vi.clearAllMocks()
  hoisted.ledger = createMemoryDurableLedger()
  vi.mocked(connection).mockResolvedValue(undefined)
  vi.spyOn(freshness, 'getTodayDate').mockReturnValue('2026-12-11')

  vi.stubEnv('NODE_ENV', 'test')
  vi.stubEnv('VERCEL_ENV', '')
  vi.stubEnv('NEXT_PUBLIC_SITE_URL', 'https://atlas.example')
  vi.stubEnv('STUDENT_WORKSPACE_SECRET', 's'.repeat(32))
  vi.stubEnv('RATE_LIMIT_SALT', '')
  vi.stubEnv('UPSTASH_REDIS_REST_URL', '')
  vi.stubEnv('UPSTASH_REDIS_REST_TOKEN', '')
  vi.stubEnv('RESEND_API_KEY', '')
  vi.stubEnv('RESEND_FROM', '')
  vi.stubEnv('CONTACT_RECIPIENT', '')
  vi.stubEnv('PADDLE_LINK_CERTAINTY_SHORTLIST', '')
  vi.stubEnv('PADDLE_LINK_CERTAINTY_CONSULT', '')
  vi.stubEnv('PADDLE_LINK_CERTAINTY_CSC_REVIEW', '')
  vi.stubEnv('PADDLE_LINK_CERTAINTY_CSC_COACHING', '')
})

afterEach(() => {
  vi.unstubAllEnvs()
  vi.restoreAllMocks()
})

describe('R3.1 C-End Certainty Tiers, API & Compliance UI', () => {
  it('defines all 4 certainty tiers ($49 / $79 / $99 / $699–$999) and validates https checkout links only', () => {
    expect(CERTAINTY_TIERS.map((t) => [t.id, t.priceDisplay])).toEqual([
      ['certainty_shortlist_report', '$49'],
      ['certainty_consult_1v1', '$79'],
      ['certainty_csc_review', '$99'],
      ['certainty_csc_coaching', '$699–$999'],
    ])

    expect(
      resolveCertaintyCheckoutUrl('certainty_shortlist_report', {
        PADDLE_LINK_CERTAINTY_SHORTLIST: 'https://checkout.paddle.com/shortlist-49',
      }),
    ).toBe('https://checkout.paddle.com/shortlist-49')

    expect(
      resolveCertaintyCheckoutUrl('certainty_shortlist_report', {
        PADDLE_LINK_CERTAINTY_SHORTLIST: 'http://insecure.example/checkout',
      }),
    ).toBeNull()
  })

  it('localizes certainty-tiers copy across all 6 LaunchLocales with zero forbidden branding', () => {
    const enStrings = collectStrings(certaintyTiersCopyByLocale.en)

    for (const locale of launchLocales) {
      const copy = certaintyTiersCopyByLocale[locale]
      const strings = collectStrings(copy)
      expect(strings).toHaveLength(enStrings.length)
      for (const text of strings) {
        expect(text.trim().length).toBeGreaterThan(0)
        expect(text).not.toMatch(FORBIDDEN_BRANDING)
      }
      expect(copy.complianceOfficialFree).toContain('campuschina.org')
      expect(copy.complianceOfficialFree).toContain('$0')

      if (locale !== 'en') {
        expect(copy.title).not.toBe(certaintyTiersCopyByLocale.en.title)
        expect(copy.complianceNoGuarantee).not.toBe(certaintyTiersCopyByLocale.en.complianceNoGuarantee)
      }
    }
  })

  it('validates consentNoGuarantee, persists inquiry cleanly in next start mode (no workspace secret/Redis/Resend), and handles Paddle links & Resend', async () => {
    // Reject unauthorized origin
    const badOrigin = await certaintyInquiryPost(
      makeInquiryRequest(
        {
          tierId: 'certainty_shortlist_report',
          email: 'applicant@example.com',
          locale: 'en',
          consentNoGuarantee: true,
        },
        { origin: 'https://evil.example' },
      ),
    )
    expect(badOrigin.status).toBe(403)

    // Reject consentNoGuarantee: false or unknown keys
    const noConsent = await certaintyInquiryPost(
      makeInquiryRequest({
        tierId: 'certainty_shortlist_report',
        email: 'applicant@example.com',
        locale: 'en',
        consentNoGuarantee: false,
      }),
    )
    expect(noConsent.status).toBe(400)

    const unknownField = await certaintyInquiryPost(
      makeInquiryRequest({
        tierId: 'certainty_shortlist_report',
        email: 'applicant@example.com',
        locale: 'en',
        consentNoGuarantee: true,
        extraKey: 'nope',
      }),
    )
    expect(unknownField.status).toBe(400)

    // Honeypot returns 202 without persisting
    const honeypotResp = await certaintyInquiryPost(
      makeInquiryRequest({
        tierId: 'certainty_shortlist_report',
        email: 'bot@example.com',
        locale: 'en',
        consentNoGuarantee: true,
        website: 'https://spam.example',
      }),
    )
    expect(honeypotResp.status).toBe(202)
    expect(await hoisted.ledger!.listCertaintyInquiries()).toHaveLength(0)

    // Production next start mode (NODE_ENV='production', VERCEL_ENV='', no STUDENT_WORKSPACE_SECRET / Redis / Resend)
    vi.stubEnv('NODE_ENV', 'production')
    vi.stubEnv('VERCEL_ENV', '')
    vi.stubEnv('STUDENT_WORKSPACE_SECRET', '')
    vi.stubEnv('PADDLE_LINK_CERTAINTY_CSC_REVIEW', 'https://checkout.paddle.com/csc-review-99')

    const nextStartResp = await certaintyInquiryPost(
      makeInquiryRequest(
        {
          tierId: 'certainty_csc_review',
          email: 'Student@Example.COM',
          locale: 'zh',
          targetTrackOrPrograms: 'Tsinghua CS · Type B',
          notes: 'Need Study Plan audit before March',
          consentNoGuarantee: true,
        },
        { 'x-forwarded-for': '203.0.113.21' },
      ),
    )
    expect(nextStartResp.status).toBe(200)
    const nextStartJson = await nextStartResp.json()
    expect(nextStartJson).toMatchObject({
      ok: true,
      status: 'received',
      tierId: 'certainty_csc_review',
      checkoutUrl: 'https://checkout.paddle.com/csc-review-99',
    })
    expect(JSON.stringify(nextStartJson)).not.toMatch(FORBIDDEN_BRANDING)

    const saved = await hoisted.ledger!.listCertaintyInquiries()
    expect(saved).toHaveLength(1)
    expect(saved[0]).toMatchObject({
      tierId: 'certainty_csc_review',
      emailEnc: null,
      locale: 'zh',
      targetTrackOrPrograms: 'Tsinghua CS · Type B',
      notes: 'Need Study Plan audit before March',
      consentNoGuarantee: true,
    })

    // With STUDENT_WORKSPACE_SECRET + Resend configured
    vi.stubEnv('NODE_ENV', 'test')
    vi.stubEnv('STUDENT_WORKSPACE_SECRET', 's'.repeat(32))
    vi.stubEnv('RESEND_API_KEY', 're_test_123')
    vi.stubEnv('RESEND_FROM', 'Atlas <noreply@studyinchinaatlas.com>')
    vi.stubEnv('CONTACT_RECIPIENT', 'team@studyinchinaatlas.com')

    const resendFetch = vi.fn(async () => new Response(JSON.stringify({ id: 'email_1' }), { status: 200 }))
    vi.stubGlobal('fetch', resendFetch)

    const encryptedResp = await certaintyInquiryPost(
      makeInquiryRequest(
        {
          tierId: 'certainty_consult_1v1',
          email: 'consult@example.com',
          locale: 'en',
          consentNoGuarantee: true,
        },
        { 'x-forwarded-for': '203.0.113.22' },
      ),
    )
    expect(encryptedResp.status).toBe(200)
    expect(resendFetch).toHaveBeenCalledTimes(1)

    const updatedList = await hoisted.ledger!.listCertaintyInquiries()
    expect(updatedList[0]?.tierId).toBe('certainty_consult_1v1')
    expect(decryptStudentEmail(updatedList[0]?.emailEnc ?? '')).toBe('consult@example.com')

    // Strict 502 when VERCEL_ENV=production lacks Redis/salt
    vi.stubEnv('VERCEL_ENV', 'production')
    const prodNoRedis = await certaintyInquiryPost(
      makeInquiryRequest(
        {
          tierId: 'certainty_shortlist_report',
          email: 'prod@example.com',
          locale: 'en',
          consentNoGuarantee: true,
        },
        { 'x-forwarded-for': '203.0.113.23' },
      ),
    )
    expect(prodNoRedis.status).toBe(502)

    // Preserves Tier3WaitlistEntry intact
    const waitlistRes = await hoisted.ledger!.addTier3WaitlistEntry({
      sku: 'tier3_doc_polish',
      subject: 'subj_1',
      emailEnc: 'v1:test',
      locale: 'en',
      targetCycleIds: ['cycle-1'],
      consentNoGuarantee: true,
    })
    expect(waitlistRes.entry.sku).toBe('tier3_doc_polish')
  })

  it('renders CertaintyTiersSection with unchecked consent box gating submission and integrates into /pricing alongside existing cards', async () => {
    const fetchMock = vi.fn(async () =>
      Response.json({
        ok: true,
        status: 'received',
        inquiryId: 'cert_1',
        tierId: 'certainty_shortlist_report',
        checkoutUrl: null,
      }),
    )
    vi.stubGlobal('fetch', fetchMock)

    render(createElement(CertaintyTiersSection, { locale: 'en' }))

    const banner = screen.getByTestId('certainty-compliance-banner')
    expect(banner.textContent).toContain('No admission or scholarship guarantee.')
    expect(banner.textContent).toContain('campuschina.org')
    expect(banner.textContent).toContain('$0')

    const checkbox = screen.getByTestId('certainty-no-guarantee-checkbox') as HTMLInputElement
    const submitBtn = screen.getByTestId('certainty-submit-button') as HTMLButtonElement
    expect(checkbox.checked).toBe(false)
    expect(submitBtn.disabled).toBe(true)

    fireEvent.click(screen.getByTestId('certainty-tier-cta-certainty_shortlist_report'))
    const emailInput = screen.getByLabelText(/your email address/i) as HTMLInputElement
    fireEvent.change(emailInput, { target: { value: 'student@example.com' } })
    expect(submitBtn.disabled).toBe(true)

    fireEvent.click(checkbox)
    expect(checkbox.checked).toBe(true)
    expect(submitBtn.disabled).toBe(false)

    fireEvent.submit(screen.getByTestId('certainty-inquiry-form'))
    await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(1))
    expect(await screen.findByTestId('certainty-inquiry-success')).toBeInTheDocument()

    // Full /en/pricing page preserves self-serve SaaS cards + table and omits human consulting tiers
    const pricingMarkup = renderToStaticMarkup(
      await PricingPage({ params: Promise.resolve({ locale: 'en' }) }),
    )
    expect(pricingMarkup).toContain('$0')
    expect(pricingMarkup).toContain('$9.90')
    expect(pricingMarkup).toContain('$29')
    expect(pricingMarkup).toContain('support@studyinchinaatlas.com')
    expect(pricingMarkup).not.toContain('$49')
    expect(pricingMarkup).not.toContain('$79')
    expect(pricingMarkup).not.toContain('$99')
    expect(pricingMarkup).not.toContain('$699–$999')
    expect(pricingMarkup).not.toContain('data-testid="certainty-compliance-banner"')
    expect(pricingMarkup).not.toMatch(FORBIDDEN_BRANDING)
  }, 20_000)
})

describe('R3.2 Downloadable CSC 2027 Deadline CSV', () => {
  it('applies RFC 4180 quoting and neutralizes CSV formula injection prefixes', () => {
    expect(csvEscape('Simple Text')).toBe('Simple Text')
    expect(csvEscape('Hello, "World"')).toBe('"Hello, ""World"""')
    expect(csvEscape('Line1\nLine2')).toBe('"Line1\nLine2"')
    expect(csvEscape('=SUM(A1:A2)')).toBe("'=SUM(A1:A2)")
    expect(csvEscape('+cmd|calc')).toBe("'+cmd|calc")
    expect(csvEscape('-2+3')).toBe("'-2+3")
    expect(csvEscape('@SUM(1+1)')).toBe("'@SUM(1+1)")
    expect(csvEscape('\t=1+1')).toBe("'\t=1+1")
    expect(csvEscape('\r=1+1')).toBe('"\'\r=1+1"')
  })

  it('returns valid CSV from GET /api/collections/csc-2027-deadlines/csv with required headers and zero forbidden branding', async () => {
    const [resp, data] = await Promise.all([
      cscCsvGet(new Request('https://studyinchinaatlas.com/api/collections/csc-2027-deadlines/csv')),
      getCatalogData(),
    ])
    expect(resp.status).toBe(200)
    expect(resp.headers.get('content-type')).toBe('text/csv; charset=utf-8')
    expect(resp.headers.get('content-disposition')).toBe('attachment; filename="csc-2027-deadlines.csv"')
    expect(resp.headers.get('cache-control')).toContain('s-maxage=3600')

    const csv = await resp.text()
    expect(csv).not.toMatch(FORBIDDEN_BRANDING)

    const lines = csv.trimEnd().split('\r\n')
    expect(lines[0]).toBe(CSC_DEADLINES_CSV_HEADERS.join(','))

    const expectedCscOrDatedCount =
      CSC_2027_UNIVERSITY_DEADLINES.length
      + data.scholarships.filter(
        (s) => s.providerType === 'csc' || s.deadline !== null,
      ).length
    expect(lines.length - 1).toBe(expectedCscOrDatedCount)
    expect(lines.length - 1).toBeGreaterThanOrEqual(30)

    const directCsv = await buildCscDeadlinesCsv('2026-12-11')
    expect(directCsv).toBe(csv)
  }, 20_000)

  it('renders download anchor and Type A/B tool link on /en/collections/csc-2027-deadlines', async () => {
    const markup = renderToStaticMarkup(
      await Csc2027DeadlinesPage({ params: Promise.resolve({ locale: 'en' }) }),
    )
    const doc = new DOMParser().parseFromString(markup, 'text/html')

    const csvAnchor = doc.querySelector('a[data-testid="csc-csv-download"]')
    expect(csvAnchor).not.toBeNull()
    expect(csvAnchor?.getAttribute('href')).toBe('/api/collections/csc-2027-deadlines/csv')
    expect(csvAnchor?.getAttribute('download')).toBe('csc-2027-deadlines.csv')

    const toolsLink = doc.querySelector('a[href="/en/tools#agency-type-ab"]')
    expect(toolsLink).not.toBeNull()
    expect(markup).not.toMatch(FORBIDDEN_BRANDING)
  }, 20_000)
})

describe('R3.3 B2B Outreach Pack & /partners Matrix', () => {
  it('authors complete docs/growth/b2b-outreach-pack.md with agency, university pilot, and SLA sections and zero forbidden branding', () => {
    const packPath = path.resolve(process.cwd(), 'docs/growth/b2b-outreach-pack.md')
    expect(fs.existsSync(packPath)).toBe(true)
    const content = fs.readFileSync(packPath, 'utf8')

    expect(content).not.toMatch(FORBIDDEN_BRANDING)

    for (const marker of [
      '$15–$40',
      '$50–$120',
      '$200–$400',
      '$5–$20',
      '$49–$199',
      '30',
      '¥29,800',
      '¥49,800',
      '¥79,800',
      '¥100,000',
      '$5,000–$20,000+/yr',
      'source_url',
      'verified_at',
      'changelog',
      '23,324+',
      '/api/collections/csc-2027-deadlines/csv',
      '/api/v1/programs',
      '/api/v1/scholarships',
    ]) {
      expect(content).toContain(marker)
    }
  })

  it('localizes partners b2bMatrix across all 6 locales and renders data-testid="b2b-packages-matrix" on /partners', async () => {
    for (const locale of launchLocales) {
      const copy = partnersCopyByLocale[locale]
      const strings = collectStrings(copy.b2bMatrix)
      expect(strings.length).toBeGreaterThan(5)
      for (const text of strings) {
        expect(text.trim().length).toBeGreaterThan(0)
        expect(text).not.toMatch(FORBIDDEN_BRANDING)
      }
      if (locale !== 'en') {
        expect(copy.b2bMatrix.title).not.toBe(partnersCopyByLocale.en.b2bMatrix.title)
      }
    }

    const markup = renderToStaticMarkup(
      await PartnersPage({ params: Promise.resolve({ locale: 'en' }) }),
    )
    const doc = new DOMParser().parseFromString(markup, 'text/html')

    const matrix = doc.querySelector('[data-testid="b2b-packages-matrix"]')
    expect(matrix).not.toBeNull()
    expect(matrix?.textContent).toContain('$49–$199')
    expect(matrix?.textContent).toContain('$5,000–$20,000+')
    expect(matrix?.textContent).not.toContain('$15–$40')
    expect(matrix?.textContent).not.toContain('$50–$120')
    expect(matrix?.textContent).not.toContain('$200–$400')
    expect(matrix?.textContent).not.toContain('Lead Package')
    expect(matrix?.querySelector('a[href="#partner-inquiry"]')).not.toBeNull()
    expect(matrix?.querySelector('a[href="/api/collections/csc-2027-deadlines/csv"]')).not.toBeNull()

    // Preserves PR #167 single JSON-LD and ¥29,800+ tiers
    expect(doc.querySelectorAll('script[type="application/ld+json"]')).toHaveLength(1)
    expect(markup).toContain('¥29,800')
    expect(markup).not.toMatch(FORBIDDEN_BRANDING)
  }, 20_000)
})
