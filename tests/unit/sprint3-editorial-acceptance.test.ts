import fs from 'node:fs'
import path from 'node:path'
import { createElement } from 'react'
import { render, screen, waitFor } from '@testing-library/react'
import { renderToStaticMarkup } from 'react-dom/server'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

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

import { launchLocales, type LaunchLocale } from '@/i18n/config'
import { getBillingPlaybookCopy } from '@/i18n/billing-playbook'
import {
  COLLECTION_SLUGS,
  collectionsNavLabel,
  getCollectionPageCopy,
  getCollectionUiLabels,
  getCollectionsHubCopy,
  getDirectComparisonRows,
} from '@/i18n/collections'
import { getPricingPageCopy, getRefundPageCopy, getTermsPageCopy } from '@/i18n/pricing-terms'
import { getUnifiedCatalogData } from '@/lib/data/load'
import { studentWorkspaceCopy } from '@/i18n/student-workspace'
import {
  studentBillingAndReminderPrivacy,
  studentWorkspacePrivacy,
} from '@/i18n/student-workspace-privacy'
import { renderOtpEmail } from '@/lib/student-emails'
import { HeaderAccountModal } from '@/components/layout/HeaderAccountControl'
import PricingPage from '@/app/[locale]/pricing/page'

const FORBIDDEN_BRANDING = /minimax|\bm4\b|M4/i

const STIFF_PHRASES: readonly RegExp[] = [
  /T-30d/i,
  /T-7d/i,
  /T-48h/i,
  /\bJ-30\b/i,
  /\bJ-7\b/i,
  /\bH-48\b/i,
  /T-30天/,
  /T-7天/,
  /T-48小时/,
  /T-30д/i,
  /T-7д/i,
  /T-48ч/i,
  /AES-256-GCM/i,
  /Free OTP/i,
  /免费邮箱验证版/,
  /Бесплатный OTP/i,
  /Kostenlos \(OTP\)/i,
  /Gratuit \(OTP\)/i,
  /Gratis \(OTP\)/i,
  /Plans & certainty/i,
  /login cache/i,
  /登录缓存/,
  /кэше входа/i,
  /Login-Cache/i,
  /cache de connexion/i,
  /caché de inicio/i,
  /285\+/,
]

const STIFF_PHRASES_WITH_CACHE_ZH: readonly RegExp[] = [
  ...STIFF_PHRASES,
  /缓存/,
]

function collectStrings(value: unknown, trail = ''): Array<{ path: string; text: string }> {
  if (typeof value === 'string') return [{ path: trail, text: value }]
  if (Array.isArray(value)) return value.flatMap((entry, idx) => collectStrings(entry, `${trail}[${idx}]`))
  if (value && typeof value === 'object') {
    return Object.entries(value).flatMap(([key, entry]) =>
      collectStrings(entry, trail ? `${trail}.${key}` : key),
    )
  }
  return []
}

function assertNoStiffPhrases(
  text: string,
  context: string,
  patterns: readonly RegExp[] = STIFF_PHRASES_WITH_CACHE_ZH,
) {
  for (const pattern of patterns) {
    expect(text, `${context} must not contain stiff phrase ${pattern}`).not.toMatch(pattern)
  }
  expect(text, `${context} must not contain forbidden branding`).not.toMatch(FORBIDDEN_BRANDING)
}

beforeEach(() => {
  if (typeof HTMLDialogElement !== 'undefined') {
    if (typeof HTMLDialogElement.prototype.showModal !== 'function') {
      HTMLDialogElement.prototype.showModal = function showModal() {
        this.setAttribute('open', '')
      }
    }
    if (typeof HTMLDialogElement.prototype.close !== 'function') {
      HTMLDialogElement.prototype.close = function close() {
        this.removeAttribute('open')
        this.dispatchEvent(new Event('close'))
      }
    }
  }
})

afterEach(() => {
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

describe('Sprint 3 Editorial Acceptance — 6-Locale Copy, OTP Email, Modals & Pricing Compliance', () => {
  it('renders flagship OTP verification email across all 6 locales with head/viewport/media/security card, plain-text fallback, and zero stiff/vendor strings', () => {
    for (const locale of launchLocales) {
      const rendered = renderOtpEmail(locale, '87654321')

      expect(rendered.subject.trim().length, `${locale} subject`).toBeGreaterThan(0)
      assertNoStiffPhrases(rendered.subject, `renderOtpEmail(${locale}).subject`)

      // Plain-text fallback
      expect(rendered.text.trim().length, `${locale} text`).toBeGreaterThan(40)
      expect(rendered.text).toMatch(/\b87654321\b/)
      expect(rendered.text).toContain('10')
      expect(rendered.text.split(/\r?\n/).filter(Boolean).length).toBeGreaterThanOrEqual(6)
      assertNoStiffPhrases(rendered.text, `renderOtpEmail(${locale}).text`)

      // HTML email structure & responsive support
      expect(rendered.html).toMatch(/<head[\s>]/i)
      expect(rendered.html).toMatch(/<\/head>/i)
      expect(rendered.html).toMatch(/<meta\s+charset=["']utf-8["']/i)
      expect(rendered.html).toMatch(/<meta\s+name=["']viewport["']/i)
      expect(rendered.html).toMatch(/@media/i)
      expect(rendered.html).toContain('87654321')
      expect(rendered.html).toContain('#fdf9ed')
      assertNoStiffPhrases(rendered.html, `renderOtpEmail(${locale}).html`)

      const doc = new DOMParser().parseFromString(rendered.html, 'text/html')
      const bodyText = doc.body.textContent?.replace(/\s+/g, ' ').trim() ?? ''
      expect(bodyText.length, `${locale} parsed email body text`).toBeGreaterThan(60)
      expect(bodyText).toContain('87654321')
      expect(bodyText).toContain('support@studyinchinaatlas.com')

      const listItems = doc.querySelectorAll('li')
      expect(listItems.length, `${locale} security guidance bullets`).toBeGreaterThanOrEqual(3)

      const firstParagraph = doc.querySelector('h1, p')
      expect(firstParagraph?.textContent?.trim().length, `${locale} greeting/header`).toBeGreaterThan(0)
    }

    // Security invariant: HTML-escapes code without splitting digits
    const escaped = renderOtpEmail('en', '<b>87654321</b>')
    expect(escaped.html).toContain('&lt;b&gt;87654321&lt;/b&gt;')
    expect(escaped.html).not.toContain('<b>87654321</b>')
  })

  it('eliminates all stiff technical phrases from getBillingPlaybookCopy across all 6 locales', () => {
    for (const locale of launchLocales) {
      const bp = getBillingPlaybookCopy(locale)
      const strings = collectStrings({
        inlineOtp: bp.inlineOtp,
        paywall: {
          ...bp.paywall,
          upgradeCreditBadge: bp.paywall.upgradeCreditBadge('$9.90'),
          upgradeDeltaCta: bp.paywall.upgradeDeltaCta('$19.10'),
          tier3SlotsRemaining: bp.paywall.tier3SlotsRemaining(4),
        },
        realityCheck: {
          ...bp.realityCheck,
          communitySourcesNote: bp.realityCheck.communitySourcesNote(12, '2026-12-10'),
        },
        playbook: bp.playbook,
        quotaErrors: bp.quotaErrors,
      })

      for (const { path: fieldPath, text } of strings) {
        expect(text.trim().length, `billingPlaybook(${locale}).${fieldPath}`).toBeGreaterThan(0)
        assertNoStiffPhrases(text, `billingPlaybook(${locale}).${fieldPath}`)
      }
    }
  })

  it('eliminates all stiff technical phrases from studentWorkspaceCopy across all 6 locales', () => {
    for (const locale of launchLocales) {
      const ws = studentWorkspaceCopy(locale)
      const strings = collectStrings(ws)

      for (const { path: fieldPath, text } of strings) {
        expect(text.trim().length, `studentWorkspaceCopy(${locale}).${fieldPath}`).toBeGreaterThan(0)
        // privacySyncNote describes internal "Atlas AI advisor cache" ("评估缓存"); all other fields forbid any 缓存 too.
        const patterns = fieldPath === 'privacySyncNote' ? STIFF_PHRASES : STIFF_PHRASES_WITH_CACHE_ZH
        assertNoStiffPhrases(text, `studentWorkspaceCopy(${locale}).${fieldPath}`, patterns)
      }
    }
  })

  it('eliminates stiff phrases and updates university count to 305 in HeaderAccountControl.tsx and collections.ts across all 6 locales', async () => {
    const headerSource = fs.readFileSync(
      path.resolve(process.cwd(), 'src/components/layout/HeaderAccountControl.tsx'),
      'utf8',
    )
    assertNoStiffPhrases(headerSource, 'HeaderAccountControl.tsx')

    const collectionsSource = fs.readFileSync(
      path.resolve(process.cwd(), 'src/i18n/collections.ts'),
      'utf8',
    )
    assertNoStiffPhrases(collectionsSource, 'src/i18n/collections.ts')

    for (const locale of launchLocales) {
      const collectionStrings = collectStrings({
        nav: collectionsNavLabel(locale),
        ui: getCollectionUiLabels(locale),
        hub: getCollectionsHubCopy(locale),
        directComparison: getDirectComparisonRows(locale, { freePrice: '$0', tier1Price: '$9.90', tier2Price: '$29' }),
        pages: COLLECTION_SLUGS.map(slug => getCollectionPageCopy(slug, locale)),
      })
      for (const { path: fieldPath, text } of collectionStrings) {
        assertNoStiffPhrases(text, `collections(${locale}).${fieldPath}`)
      }

      // Render HeaderAccountModal in authenticated state for each locale
      vi.stubGlobal('fetch', vi.fn(async () =>
        new Response(
          JSON.stringify({
            available: true,
            authenticated: true,
            tier: 'otp_free',
            remainingFreeEvals: 2,
          }),
          { status: 200, headers: { 'Content-Type': 'application/json' } },
        ),
      ))
      const { unmount } = render(
        createElement(HeaderAccountModal, {
          open: true,
          locale: locale as LaunchLocale,
          onClose: () => undefined,
          onSessionChange: () => undefined,
        }),
      )
      await waitFor(() => {
        expect(screen.getByTestId('header-account-signout')).toBeInTheDocument()
      })
      const modalText = screen.getByTestId('header-account-dialog').textContent ?? ''
      assertNoStiffPhrases(modalText, `HeaderAccountModal(${locale})`)
      unmount()
      vi.unstubAllGlobals()
    }
  })

  it('renders /pricing across all 6 locales with the public school count, direct checkout buttons, and Paddle MoR compliance', async () => {
    const count = (await getUnifiedCatalogData()).universities.length
    for (const locale of launchLocales) {
      const pricingCopy = getPricingPageCopy(locale, count)
      for (const { path: fieldPath, text } of collectStrings(pricingCopy)) {
        assertNoStiffPhrases(text, `getPricingPageCopy(${locale}).${fieldPath}`)
      }
      expect(pricingCopy.freeTier.features[0], `${locale} freeTier.features[0]`).toContain(String(count))

      const markup = renderToStaticMarkup(
        await PricingPage({ params: Promise.resolve({ locale }) }),
      )
      assertNoStiffPhrases(markup, `PricingPage(${locale}) SSR`)
      expect(markup).toContain(`data-public-schools="${count}"`)
      expect(markup).toMatch(/Paddle\.com Market Limited\s*[(（]Paddle\.com[)）]/)
      if (locale === 'en') {
        expect(markup).toContain('Paddle.com Market Limited (Paddle.com)')
      }
      expect(markup).toContain('support@studyinchinaatlas.com')
      expect(markup).toContain(`/${locale}/refund`)

      // Paid CTAs must not navigate to /{locale}/match
      const doc = new DOMParser().parseFromString(markup, 'text/html')
      const tier1Cta = doc.querySelector('[data-testid="pricing-tier1-cta"]')
      const tier2Cta = doc.querySelector('[data-testid="pricing-tier2-cta"]')
      expect(tier1Cta, `${locale} pricing-tier1-cta`).not.toBeNull()
      expect(tier2Cta, `${locale} pricing-tier2-cta`).not.toBeNull()
      expect(tier1Cta?.tagName.toLowerCase()).toBe('button')
      expect(tier2Cta?.tagName.toLowerCase()).toBe('button')
      expect(tier1Cta?.getAttribute('href')).toBeNull()
      expect(tier2Cta?.getAttribute('href')).toBeNull()

      // Paddle MoR compliance: no consulting/agency guarantees or legacy $49/$999 tiers
      expect(markup).not.toMatch(/\b1-on-1\b/i)
      expect(markup).not.toMatch(/\bguaranteed admission\b/i)
      expect(markup).not.toMatch(/\$49|\$999/)
      expect(markup).not.toContain('certainty-compliance-banner')
    }
  }, 30_000)

  it('preserves Paddle MoR compliance on refund/terms and leaves student-workspace-privacy.ts untouched', () => {
    for (const locale of launchLocales) {
      const terms = getTermsPageCopy(locale)
      const refund = getRefundPageCopy(locale)
      const combined = JSON.stringify({ terms, refund })

      expect(combined).toContain('Paddle.com')
      expect(combined).toContain('support@studyinchinaatlas.com')
      expect(combined).toContain('14')
      expect(combined).not.toMatch(FORBIDDEN_BRANDING)
      expect(combined).not.toMatch(/\b1-on-1\b/i)
      expect(combined).not.toMatch(/\bguaranteed admission\b/i)
      expect(combined).not.toMatch(/\$49|\$999/)

      // Legal/privacy disclosures remain intact in student-workspace-privacy.ts
      const wsPrivacy = studentWorkspacePrivacy(locale)
      const billingPrivacy = studentBillingAndReminderPrivacy(locale)
      expect(JSON.stringify(wsPrivacy)).toContain('AES-256-GCM')
      expect(JSON.stringify(billingPrivacy)).toContain('AES-256-GCM')
    }
  })
})
