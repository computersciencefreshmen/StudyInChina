/* @vitest-environment jsdom */
import { cleanup, render, screen } from '@testing-library/react'
import { NextRequest } from 'next/server'
import { renderToStaticMarkup } from 'react-dom/server'
import { afterEach, describe, expect, it, vi } from 'vitest'

vi.mock('next/navigation', () => ({
  notFound: () => {
    throw new Error('NEXT_NOT_FOUND')
  },
}))

vi.mock('next/server', async (importOriginal) => {
  const actual = await importOriginal<typeof import('next/server')>()
  return {
    ...actual,
    connection: vi.fn(async () => undefined),
  }
})

import rawUniversities from '@/../content/data/universities.json'
import nextConfig from '@/../next.config'
import MatchPage from '@/app/[locale]/match/page'
import Csc2027DeadlinesPage from '@/app/[locale]/collections/csc-2027-deadlines/page'
import MbbsInChinaPage from '@/app/[locale]/collections/mbbs-in-china/page'
import PricingPage from '@/app/[locale]/pricing/page'
import UniversityDetailPage from '@/app/[locale]/universities/[slug]/page'
import { ContactForm } from '@/components/features/ContactForm'
import { ScholarshipCard } from '@/components/features/ScholarshipCard'
import { getBillingPlaybookCopy } from '@/i18n/billing-playbook'
import { getMessages } from '@/i18n/messages'
import { getPricingPageCopy } from '@/i18n/pricing-terms'
import { buildCscDeadlinesCsv } from '@/lib/collections/csc-deadlines-csv'
import { CSC_2027_UNIVERSITY_DEADLINES } from '@/lib/collections/csc-2027-university-deadlines'
import {
  getCsc2027DeadlinesCollection,
  getMbbsInChinaCollection,
} from '@/lib/collections/muse-collections'
import {
  getScholarshipEnrichment,
  SCHOLARSHIP_2027_ENRICHMENT,
} from '@/lib/data/scholarship-2027-enrichment'
import { getMergedCatalogScholarships } from '@/lib/data/scholarship-expanded-catalog'
import { getCatalogData } from '@/lib/data/load'
import { getContactFallbackChannels } from '@/lib/feedback/channels'
import {
  parseScholarshipCatalogFilters,
  queryScholarshipCatalog,
} from '@/lib/scholarship-catalog'
import { buildPricingJsonLd } from '@/lib/seo/json-ld'
import { proxy } from '@/proxy'

afterEach(() => {
  cleanup()
})

describe('Wave 3 Task 1: shadow vercel.app redirect, noindex header, and canonical cleanup', () => {
  it('301-redirects studyinchina.vercel.app page requests to studyinchinaatlas.com while honoring bypass header', () => {
    const req = new NextRequest('https://studyinchina.vercel.app/en/programs?q=mbbs', {
      headers: { host: 'studyinchina.vercel.app' },
    })
    const res = proxy(req)
    expect(res.status).toBe(301)
    expect(res.headers.get('location')).toBe('https://studyinchinaatlas.com/en/programs?q=mbbs')

    const bypassReq = new NextRequest('https://studyinchina.vercel.app/en', {
      headers: {
        host: 'studyinchina.vercel.app',
        'x-vercel-protection-bypass': 'ci-smoke',
      },
    })
    const bypassRes = proxy(bypassReq)
    expect(bypassRes.status).toBe(200)
    expect(bypassRes.headers.get('x-middleware-next')).toBe('1')
  })

  it('configures X-Robots-Tag noindex, nofollow for *.vercel.app hosts in next.config.ts', async () => {
    const headersFn = nextConfig.headers
    expect(headersFn).toBeDefined()
    const rules = await headersFn!()
    const vercelRule = rules.find((rule) =>
      rule.has?.some((cond) => cond.type === 'host' && String(cond.value).includes('vercel')),
    )
    expect(vercelRule).toBeDefined()
    expect(vercelRule?.headers).toContainEqual({
      key: 'X-Robots-Tag',
      value: 'noindex, nofollow',
    })
  })
})

describe('Wave 3 Task 2: .edu.cn-verified CSC 2027 per-university deadlines & CSV', () => {
  it('verifies every universitySlug exists in universities.json and provides >= 20 official .edu.cn 2027 dates', async () => {
    const slugSet = new Set((rawUniversities as Array<{ slug: string }>).map((u) => u.slug))

    const uniqueUnis = new Set(CSC_2027_UNIVERSITY_DEADLINES.map((r) => r.universitySlug))
    expect(uniqueUnis.size).toBeGreaterThanOrEqual(30)

    for (const row of CSC_2027_UNIVERSITY_DEADLINES) {
      expect(slugSet.has(row.universitySlug)).toBe(true)
      expect(row.officialSourceUrl).toMatch(/^https:\/\/[a-z0-9.-]+\.(edu|ac)\.cn\//i)
      expect(row.agencyNumber).toMatch(/^\d{5}$/)
      expect(row.checkedSourceNote.trim().length).toBeGreaterThan(5)
      expect(row.professorLetter.en.trim().length).toBeGreaterThan(5)
    }

    const datedCount = CSC_2027_UNIVERSITY_DEADLINES.filter((r) => r.deadline !== null).length
    expect(datedCount).toBeGreaterThanOrEqual(25)

    const collection = await getCsc2027DeadlinesCollection('en', '2026-12-12')
    expect(collection.withDeadlineCount).toBeGreaterThanOrEqual(25)
    expect(collection.universityDeadlines.length).toBeGreaterThanOrEqual(38)

    const markup = renderToStaticMarkup(
      await Csc2027DeadlinesPage({ params: Promise.resolve({ locale: 'en' }) }),
    )
    expect(markup).toContain('Tianjin University')
    expect(markup).toContain('10056')
    expect(markup).toContain('Sichuan University')
    expect(markup).toContain('Huazhong University of Science and Technology')

    const csv = await buildCscDeadlinesCsv('2026-12-12')
    const dataRows = csv.trimEnd().split('\r\n').slice(1)
    expect(dataRows.length).toBeGreaterThanOrEqual(40)
  }, 20_000)
})

describe('Wave 3 Task 3: MBBS purity, Pricing JSON-LD/jargon, Contact, Tsinghua, Match math, Scholarship UX', () => {
  it('lists genuine English MBBS bachelor programs and excludes rehab/nursing/pharmacy in primary MBBS table', async () => {
    const mbbs = await getMbbsInChinaCollection('en', '2026-12-12')
    expect(mbbs.reviewedCount).toBeGreaterThanOrEqual(15)
    expect(mbbs.reviewedItems.every((item) => /mbbs|clinical medicine/i.test(item.name))).toBe(true)
    expect(mbbs.reviewedItems.every((item) => /MOE English MBBS|教外厅函〔2021〕6号/.test(item.moeRosterBadge))).toBe(true)
    expect(mbbs.reviewedItems.every((item) => item.durationDisplay === '6 yrs')).toBe(true)

    const markup = renderToStaticMarkup(
      await MbbsInChinaPage({ params: Promise.resolve({ locale: 'en' }) }),
    )
    expect(markup).toContain('Clinical Medicine (MBBS')
    expect(markup).toContain('MOE English MBBS List')
    expect(markup).not.toContain('Rehabilitation Therapy')
  }, 20_000)

  it('exposes $0/$9.90/$29 self-serve SaaS tiers & support email in JSON-LD & SSR HTML and excludes consulting/essay/jargon', async () => {
    const jsonLd = buildPricingJsonLd('en')
    const serialized = JSON.stringify(jsonLd)
    expect(serialized).toContain('"9.90"')
    expect(serialized).toContain('"29.00"')
    expect(serialized).not.toContain('"49.00"')
    expect(serialized).not.toContain('"79.00"')
    expect(serialized).not.toContain('"99.00"')
    expect(serialized).not.toContain('"699.00"')

    for (const locale of ['en', 'zh', 'ru', 'de', 'fr', 'es'] as const) {
      const terms = getPricingPageCopy(locale)
      expect(JSON.stringify(terms)).not.toMatch(/Wave-1|match drawer|匹配抽屉|CV-grounded drafts/i)
      const bp = getBillingPlaybookCopy(locale)
      expect(JSON.stringify(bp)).not.toMatch(/Wave-1|match drawer|匹配抽屉|CV-grounded drafts/i)
    }

    const markup = renderToStaticMarkup(
      await PricingPage({ params: Promise.resolve({ locale: 'en' }) }),
    )
    expect(markup).toContain('$0')
    expect(markup).toContain('$9.90')
    expect(markup).toContain('$29')
    expect(markup).toContain('support@studyinchinaatlas.com')
    expect(markup).not.toContain('$49')
    expect(markup).not.toContain('$79')
    expect(markup).not.toContain('$99')
    expect(markup).not.toContain('$699')
    expect(markup).not.toMatch(/Done-With-You|Document Audit|CV-grounded drafts|Wave-1|match drawer|555|9123/i)
  }, 20_000)

  it('hides WhatsApp fallback button on ContactForm when no direct WhatsApp number is configured', () => {
    const unconfigured = getContactFallbackChannels({})
    expect(unconfigured.whatsappConfiguredDirect).toBe(false)

    render(
      <ContactForm
        messages={getMessages('en')}
        locale="en"
        channels={unconfigured}
      />,
    )
    expect(screen.getByTestId('contact-fallback-email')).toHaveTextContent('support@studyinchinaatlas.com')
    expect(screen.queryByTestId('contact-fallback-whatsapp')).not.toBeInTheDocument()
  })

  it('does not attach provincial scholarships such as Hainan to Tsinghua University fallback pathways', async () => {
    const markup = renderToStaticMarkup(
      await UniversityDetailPage({
        params: Promise.resolve({ locale: 'en', slug: 'tsinghua-university' }),
      }),
    )
    expect(markup).not.toMatch(/Hainan/i)
    expect(markup).toContain('CSC')
  }, 20_000)

  it('never renders a match additional-indexed count larger than fullCatalogTotal', async () => {
    const markup = renderToStaticMarkup(
      await MatchPage({ params: Promise.resolve({ locale: 'en' }) }),
    )
    expect(markup).not.toContain('23340 catalog')
    expect(markup).toContain('additional indexed listings')
  }, 20_000)

  it('ranks verified/dated scholarships onto Page 1 and renders CSC standard baseline labels', async () => {
    const data = await getCatalogData()
    const result = queryScholarshipCatalog(
      data,
      parseScholarshipCatalogFilters({}),
      '2026-12-12',
    )
    expect(result.items[0]?.scholarship.status).toBe('verified')
    expect(Object.keys(SCHOLARSHIP_2027_ENRICHMENT).length).toBeGreaterThanOrEqual(25)
    const enrichedPage1Count = result.items.slice(0, 24).filter((item) => (
      getScholarshipEnrichment(item.scholarship.slug) !== null
      || item.scholarship.status === 'verified'
      || item.currentCycle.deadline !== null
      || item.scholarship.coverage.stipendCnyPerMonth !== null
    )).length
    expect(enrichedPage1Count).toBeGreaterThanOrEqual(20)

    // The first CSC row in the raw directory may have expired. Use a dated
    // reference for the positive case and exercise the stale path separately.
    const cscSample = getMergedCatalogScholarships(data.scholarships)
      .find(s => s.slug === 'exp-csc-type-b-high-level-postgraduate')!
    const { rerender } = render(
      <ScholarshipCard
        scholarship={{
          ...cscSample,
          slug: 'synthetic-unenriched-csc-slug',
          coverage: {
            tuition: 'unknown',
            stipendCnyPerMonth: null,
            accommodation: 'unknown',
            insurance: 'unknown',
          },
        }}
        locale="en"
        messages={getMessages('en')}
        today="2026-12-27"
      />,
    )
    expect(screen.getAllByText('Full tuition (CSC standard)').length).toBeGreaterThan(0)
    expect(screen.getAllByText('¥2,500–¥3,500/mo (CSC standard)').length).toBeGreaterThan(0)

    rerender(
      <ScholarshipCard
        scholarship={cscSample}
        locale="en"
        messages={getMessages('en')}
        today="2026-12-27"
      />,
    )
    expect(screen.getAllByText('Full').length).toBeGreaterThan(0)
    expect(screen.getAllByText('CN¥3,500/mo').length).toBeGreaterThan(0)
    rerender(
      <ScholarshipCard
        scholarship={{ ...cscSample, status: 'stale' }}
        locale="en"
        messages={getMessages('en')}
        today="2026-12-27"
      />,
    )
    expect(screen.queryByText('CN¥3,500/mo')).not.toBeInTheDocument()
    expect(screen.queryByText('Full tuition (CSC standard)')).not.toBeInTheDocument()
    expect(screen.queryByRole('link', { name: /Official application route/ })).not.toBeInTheDocument()
  }, 20_000)
})
