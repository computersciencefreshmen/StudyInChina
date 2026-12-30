import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { launchLocales } from '@/i18n/config'
import { getPricingPageCopy, getRefundPageCopy, getTermsPageCopy } from '@/i18n/pricing-terms'

describe('Paddle compliance pages (6-locale pricing, terms & refund)', () => {
  it('exposes complete Refund, Terms, and Pricing copy with Paddle MoR, 14-day refund window, and support email across all 6 locales', () => {
    for (const locale of launchLocales) {
      const pricing = getPricingPageCopy(locale)
      const terms = getTermsPageCopy(locale)
      const refund = getRefundPageCopy(locale)

      const pricingText = JSON.stringify(pricing)
      const termsText = JSON.stringify(terms)
      const refundText = JSON.stringify(refund)

      const merchant = pricing.billingFacts.find(fact => fact.body.includes('Paddle.com Market Limited'))
      expect(merchant?.body).toContain('Merchant of Record')
      for (const page of [terms, refund]) {
        expect(page.sections.flatMap(section => section.paragraphs ?? [])).toContain(merchant?.body)
      }

      expect(pricing.refundLabel.trim().length, `${locale} refundLabel`).toBeGreaterThan(0)
      expect(pricingText).toContain('Paddle.com')
      expect(pricingText).toContain('14')
      expect(pricingText).toContain('support@studyinchinaatlas.com')

      expect(termsText).toContain('Paddle.com')
      expect(termsText).toContain('14')
      expect(termsText).toContain('support@studyinchinaatlas.com')

      expect(refund.sections.length, `${locale} refund sections`).toBeGreaterThanOrEqual(4)
      expect(refundText).toContain('Paddle.com')
      expect(refundText).toContain('paddle.net')
      expect(refundText).toContain('14')
      expect(refundText).toContain('support@studyinchinaatlas.com')
      expect(refundText).toContain(`/${locale}/contact`)
    }
  })

  it('keeps pricing-terms.ts free of banned model identifiers, markdown backticks, and legacy consulting/essay-writing offers', () => {
    const source = readFileSync(resolve(process.cwd(), 'src/i18n/pricing-terms.ts'), 'utf8')
    expect(source).not.toMatch(/minimax/i)
    expect(source).not.toMatch(/\bm4\b/)
    expect(source).not.toContain('M4')
    expect(source).not.toContain('`')
    expect(source).not.toMatch(/\b1-on-1\b/i)
    expect(source).not.toMatch(/\bguaranteed admission\b/i)
    expect(source).not.toMatch(/\$49|\$999/)
  })

  it('keeps pricing page free of markdown backticks and links directly to /{locale}/refund', () => {
    const source = readFileSync(resolve(process.cwd(), 'src/app/[locale]/pricing/page.tsx'), 'utf8')
    expect(source).toContain('`/${locale}/refund`')
    expect(source).not.toContain('`.ics`')
  })

  it('includes refund route in sitemap.ts and footer layout.tsx', () => {
    const sitemap = readFileSync(resolve(process.cwd(), 'src/app/sitemap.ts'), 'utf8')
    const layout = readFileSync(resolve(process.cwd(), 'src/app/[locale]/layout.tsx'), 'utf8')
    expect(sitemap).toContain("'refund'")
    expect(layout).toContain('`/${locale}/refund`')
  })
})
