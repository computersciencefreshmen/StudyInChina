import fs from 'node:fs'
import path from 'node:path'
import { renderToStaticMarkup } from 'react-dom/server'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

vi.mock('next/navigation', () => ({
  notFound: vi.fn(() => {
    throw new Error('NEXT_NOT_FOUND')
  }),
}))

vi.mock('next/server', async () => {
  const actual = await vi.importActual<typeof import('next/server')>('next/server')
  return {
    ...actual,
    connection: vi.fn(async () => undefined),
  }
})

import { GET as getLlms } from '@/app/llms.txt/route'
import sitemap from '@/app/sitemap'
import EnglishTaughtMastersCollectionPage from '@/app/[locale]/collections/english-taught-masters/page'
import GuideDetail, { generateMetadata as guideMetadata } from '@/app/[locale]/guides/[slug]/page'
import { getBillingPlaybookCopy } from '@/i18n/billing-playbook'
import { getTermsPageCopy } from '@/i18n/pricing-terms'
import { launchLocales } from '@/i18n/config'
import { getEnglishTaughtMastersCollection } from '@/lib/collections/catalog-collections'
import * as freshness from '@/lib/data/freshness'
import { getGuideEnhancement } from '@/lib/guide-experience'
import { getGuide } from '@/lib/guides'
import { siteUrl } from '@/lib/site'

const TEST_TODAY = '2026-12-12'
const FORBIDDEN_BRANDING = /minimax|\bm4\b|M4/i

describe('Wave 3 Batch 4: Top 50 English Masters, i18n QA & Long-Tail Guides', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    vi.spyOn(freshness, 'getTodayDate').mockReturnValue(TEST_TODAY)
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('builds English-taught Masters spotlight (up to Top 50) across diverse universities with language thresholds and renders spotlight table', async () => {
    const col = await getEnglishTaughtMastersCollection('en', TEST_TODAY)
    expect(col.top50Items).toHaveLength(Math.min(50, col.reviewedCount))
    expect(col.top50Items.length).toBeGreaterThanOrEqual(25)

    const distinctUnis = new Set(col.top50Items.map((row) => row.universitySlug))
    const allReviewedUnis = new Set(col.reviewedItems.map((row) => row.universitySlug))
    expect(distinctUnis.size).toBe(allReviewedUnis.size)
    expect(distinctUnis.size).toBeGreaterThanOrEqual(8)

    const withLangThreshold = col.top50Items.filter((row) => row.languageThresholdDisplay !== null)
    expect(withLangThreshold.length).toBeGreaterThanOrEqual(18)

    const element = await EnglishTaughtMastersCollectionPage({
      params: Promise.resolve({ locale: 'en' }),
    })
    const markup = renderToStaticMarkup(element)
    expect(markup).not.toMatch(FORBIDDEN_BRANDING)
    expect(markup).toContain('top-50-english-masters-spotlight')
    expect(markup).toContain('IELTS')
  }, 25_000)

  it('removes remaining Wave-1/Welle-1/Vague-1/Oleada-1 jargon and fixes DE/FR pricing terms across all locales', () => {
    for (const locale of launchLocales) {
      const bp = JSON.stringify(getBillingPlaybookCopy(locale))
      const terms = JSON.stringify(getTermsPageCopy(locale))
      expect(bp, `billing-playbook (${locale})`).not.toMatch(/Wave-?1|Welle-?1|Волн|Vague 1|Oleada 1/i)
      expect(terms, `pricing-terms (${locale})`).not.toMatch(/Wave-?1|Welle-?1|Волн|Vague 1|Oleada 1/i)
      expect(bp).not.toMatch(FORBIDDEN_BRANDING)
      expect(terms).not.toMatch(FORBIDDEN_BRANDING)
    }

    const deTerms = JSON.stringify(getTermsPageCopy('de'))
    expect(deTerms).toContain('Einzelhochschul-Paket')
    expect(deTerms).toContain('180-Tage-Saisonpass')
    expect(deTerms).not.toContain('Single-School Pack')
    expect(deTerms).not.toContain('180-Day Season Pass')

    const frTerms = JSON.stringify(getTermsPageCopy('fr'))
    expect(frTerms).toContain('Pass Saison 180 jours')
  })

  it.each([
    {
      slug: 'professor-outreach-email-templates',
      markers: {
        en: ['Computer Science & AI', 'Economics & Finance', 'Architecture & Urban Design'],
        zh: ['计算机与人工智能', '经济学与金融学', '建筑学与城乡规划设计'],
        ru: ['Computer Science & AI', 'Экономика и финансы', 'Архитектура и урбанистика'],
      },
    },
    {
      slug: 'csca-2027-exam-preparation-guide',
      markers: {
        en: ['CSCA', 'Engineering, Computer Science & Technology', '90-day preparation'],
        zh: ['CSCA', '工科与计算机大类', '90 天备考'],
        ru: ['CSCA', 'Инженерия и IT', '90-дневный план'],
      },
    },
  ] as const)(
    'renders guide $slug cleanly across en/zh/ru with Article + FAQPage JSON-LD',
    async ({ slug, markers }) => {
      expect(getGuide(slug)).toBeDefined()
      expect(getGuideEnhancement(slug)?.faq).toHaveLength(5)

      for (const locale of ['en', 'zh', 'ru'] as const) {
        const meta = await guideMetadata({ params: Promise.resolve({ locale, slug }) })
        expect(meta.title).toBeTruthy()
        expect(JSON.stringify(meta)).not.toMatch(FORBIDDEN_BRANDING)

        const element = await GuideDetail({ params: Promise.resolve({ locale, slug }) })
        const markup = renderToStaticMarkup(element)
        expect(markup).not.toMatch(FORBIDDEN_BRANDING)

        const doc = new DOMParser().parseFromString(markup, 'text/html')
        const decodedText = doc.body.textContent ?? ''
        for (const marker of markers[locale]) {
          expect(decodedText).toContain(marker)
        }

        const scripts = doc.querySelectorAll('script[type="application/ld+json"]')
        expect(scripts).toHaveLength(2)
        const types = [...scripts].map((s) => JSON.parse(s.textContent ?? '{}')['@type'])
        expect(types).toEqual(['Article', 'FAQPage'])
      }
    },
  )

  it('wires both new guides into sitemap, llms.txt, and submit-indexnow', async () => {
    const entries = await sitemap()
    const urls = entries.map((e) => e.url)
    for (const locale of ['en', 'zh', 'ru'] as const) {
      expect(urls).toContain(new URL(`/${locale}/guides/professor-outreach-email-templates`, siteUrl).toString())
      expect(urls).toContain(new URL(`/${locale}/guides/csca-2027-exam-preparation-guide`, siteUrl).toString())
    }

    const llmsBody = await (await getLlms()).text()
    expect(llmsBody).toContain('/en/guides/professor-outreach-email-templates')
    expect(llmsBody).toContain('/en/guides/csca-2027-exam-preparation-guide')

    const indexNow = fs.readFileSync(
      path.resolve(process.cwd(), 'scripts/submit-indexnow.mjs'),
      'utf8',
    )
    expect(indexNow).toContain("'/en/guides/professor-outreach-email-templates'")
    expect(indexNow).toContain("'/ru/guides/professor-outreach-email-templates'")
    expect(indexNow).toContain("'/en/guides/csca-2027-exam-preparation-guide'")
    expect(indexNow).toContain("'/ru/guides/csca-2027-exam-preparation-guide'")
  }, 20_000)
})
