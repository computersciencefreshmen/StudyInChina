import { describe, expect, it } from 'vitest'
import robots from '@/app/robots'
import { GET as getLlmsFullTxt } from '@/app/llms-full.txt/route'
import { GET as getLlmsTxt } from '@/app/llms.txt/route'
import { launchLocales } from '@/i18n/config'
import {
  buildBreadcrumbJsonLd,
  buildHomeJsonLd,
  buildMatchToolJsonLd,
  buildPricingJsonLd,
  serializeJsonLd,
} from '@/lib/seo/json-ld'

const FORBIDDEN_BRANDING = /minimax|\bm4\b|M4/i

describe('SEO & GEO llms endpoints, robots, and JSON-LD builders', () => {
  it('serves clean markdown /llms.txt and /llms-full.txt with live catalog figures and zero vendor branding', async () => {
    const llmsResp = await getLlmsTxt()
    expect(llmsResp.status).toBe(200)
    expect(llmsResp.headers.get('content-type')).toContain('text/markdown')
    const llmsText = await llmsResp.text()
    expect(llmsText).toContain('# Study in China Atlas')
    expect(llmsText).toContain('/en/match')
    expect(llmsText).toContain('/en/pricing')
    expect(llmsText).toContain('/llms-full.txt')
    expect(llmsText).toContain('/sitemap.xml')
    expect(llmsText).not.toMatch(FORBIDDEN_BRANDING)

    const fullResp = await getLlmsFullTxt()
    expect(fullResp.status).toBe(200)
    expect(fullResp.headers.get('content-type')).toContain('text/markdown')
    const fullText = await fullResp.text()
    expect(fullText).toContain('Transparent Pricing & Plans')
    expect(fullText).toContain('$9.90')
    expect(fullText).toContain('$29.00')
    expect(fullText).toContain('## Featured & Verified Chinese Universities')
    expect(fullText).toContain('## Verified Scholarships')
    expect(fullText).not.toMatch(FORBIDDEN_BRANDING)
  }, 20_000)

  it('explicitly permits major search and AI answer engine crawlers in robots.txt while protecting private routes', () => {
    const config = robots()
    const rules = Array.isArray(config.rules) ? config.rules : [config.rules]
    const agents = rules.map(rule => rule.userAgent)

    for (const bot of ['*', 'Googlebot', 'Bingbot', 'Yandex', 'OAI-SearchBot', 'ChatGPT-User', 'PerplexityBot', 'Claude-SearchBot', 'ClaudeBot']) {
      expect(agents).toContain(bot)
    }

    for (const rule of rules) {
      expect(rule.allow).toBe('/')
      expect(rule.disallow).toEqual(['/api/', '/admin', '/themes'])
    }
    expect(config.sitemap).toMatch(/\/sitemap\.xml$/)
  })

  it('builds valid JSON-LD schemas for Home, Match, Pricing, and Breadcrumbs across all locales', () => {
    const breadcrumb = buildBreadcrumbJsonLd([
      { name: 'Home', path: '/en' },
      { name: 'Universities', path: '/en/universities' },
    ])
    expect(breadcrumb['@type']).toBe('BreadcrumbList')
    expect(breadcrumb.itemListElement).toHaveLength(2)

    for (const locale of launchLocales) {
      const home = buildHomeJsonLd(locale, {
        universities: 285,
        programs: 135,
        scholarships: 43,
        cities: 35,
        releaseDate: '2026-12-07',
      })
      const match = buildMatchToolJsonLd(locale)
      const pricing = buildPricingJsonLd(locale)

      const serialized = `${serializeJsonLd(home)}${serializeJsonLd(match)}${serializeJsonLd(pricing)}`
      expect(serialized).toContain('"@type":"WebSite"')
      expect(serialized).toContain('"@type":"Dataset"')
      expect(serialized).toContain('"@type":"WebApplication"')
      expect(serialized).toContain('"@type":"SoftwareApplication"')
      expect(serialized).toContain('"@type":"FAQPage"')
      expect(serialized).not.toMatch(FORBIDDEN_BRANDING)
    }
  })
})
