/* @vitest-environment jsdom */
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { renderToStaticMarkup } from 'react-dom/server'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

vi.mock('next/server', async (importOriginal) => {
  const actual = await importOriginal<typeof import('next/server')>()
  return {
    ...actual,
    connection: vi.fn(async () => undefined),
  }
})

const openPaddleMock = vi.hoisted(() => vi.fn())

vi.mock('@/lib/billing/paddle-client', () => ({
  openPaddleOverlayCheckout: openPaddleMock,
}))

import PricingPage from '@/app/[locale]/pricing/page'
import { PlanAvailability } from '@/components/features/PlanAvailability'
import {
  PricingCheckoutClient,
  type PricingUniversityOption,
} from '@/components/features/PricingCheckoutClient'
import { launchLocales } from '@/i18n/config'
import { planCopy } from '@/i18n/plan-interest'
import { getPricingCheckoutCopy, getPricingPageCopy } from '@/i18n/pricing-terms'
import { getUnifiedCatalogData } from '@/lib/data/load'
import * as freshness from '@/lib/data/freshness'
import { NATIVE_APP_UA_TOKEN } from '@/lib/mobile/native-bridge'

const SAMPLE_UNIVERSITIES: PricingUniversityOption[] = [
  {
    id: 'uni-tsinghua',
    slug: 'tsinghua-university',
    name: 'Tsinghua University',
    cityName: 'Beijing',
    verifiedCycles: [
      {
        cycleId: 'cycle-tsinghua-cs-2027',
        programName: 'Computer Science (Master)',
        degree: 'Master',
        language: 'English',
        deadline: '2027-02-28',
      },
      {
        cycleId: 'cycle-tsinghua-ai-2027',
        programName: 'Artificial Intelligence (Master)',
        degree: 'Master',
        language: 'English',
        deadline: '2027-03-15',
      },
    ],
  },
  {
    id: 'uni-peking',
    slug: 'peking-university',
    name: 'Peking University',
    cityName: 'Beijing',
    verifiedCycles: [
      {
        cycleId: 'cycle-pku-ir-2027',
        programName: 'International Relations (Master)',
        degree: 'Master',
        language: 'English',
        deadline: '2027-03-31',
      },
    ],
  },
  {
    id: 'uni-directory-only',
    slug: 'example-directory-college',
    name: 'Example Directory College',
    cityName: 'Chengdu',
    verifiedCycles: [],
  },
]

const origNavigatorDescriptor = Object.getOwnPropertyDescriptor(window, 'navigator')

function setUserAgent(ua: string) {
  Object.defineProperty(window, 'navigator', {
    configurable: true,
    value: {
      ...window.navigator,
      userAgent: ua,
    },
  })
}

describe('Milestone 3: Pricing copy, 305 universities & direct Paddle checkout', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    vi.spyOn(freshness, 'getTodayDate').mockReturnValue('2026-12-11')
    openPaddleMock.mockResolvedValue(true)
    if (typeof HTMLDialogElement !== 'undefined') {
      HTMLDialogElement.prototype.showModal = function showModal(this: HTMLDialogElement) {
        this.setAttribute('open', '')
      }
      HTMLDialogElement.prototype.close = function close(this: HTMLDialogElement) {
        this.removeAttribute('open')
        this.dispatchEvent(new Event('close'))
      }
    }
  })

  afterEach(() => {
    cleanup()
    vi.restoreAllMocks()
    vi.unstubAllEnvs()
    vi.unstubAllGlobals()
    if (origNavigatorDescriptor) {
      Object.defineProperty(window, 'navigator', origNavigatorDescriptor)
    }
  })

  it('localizes 305 universities and checkout UI copy across all 6 locales with zero backticks or forbidden jargon', () => {
    const rawPricingTerms = readFileSync(resolve(process.cwd(), 'src/i18n/pricing-terms.ts'), 'utf8')
    expect(rawPricingTerms).not.toContain('`')
    expect(rawPricingTerms).not.toContain('285+')

    const enKeys = Object.keys(getPricingCheckoutCopy('en')).sort()
    for (const locale of launchLocales) {
      const pageCopy = getPricingPageCopy(locale, 305)
      const checkoutCopy = getPricingCheckoutCopy(locale, 305)

      expect(pageCopy.freeTier.features[0]).toContain('305')
      expect(pageCopy.freeTier.features[0]).not.toContain('285+')

      expect(Object.keys(checkoutCopy).sort()).toEqual(enKeys)
      for (const [key, val] of Object.entries(checkoutCopy)) {
        expect(typeof val, `${locale}.${key}`).toBe('string')
        expect(val.trim().length, `${locale}.${key}`).toBeGreaterThan(0)
        expect(val).not.toMatch(/minimax|\bm4\b|M4|T-30d|T-7d|T-48h|AES-256-GCM|Free OTP|login cache/i)
      }
      if (locale !== 'en') {
        expect(checkoutCopy.selectorTitle).not.toBe(getPricingCheckoutCopy('en').selectorTitle)
        expect(checkoutCopy.otpCheckoutTitle).not.toBe(getPricingCheckoutCopy('en').otpCheckoutTitle)
      }
    }
  })

  it('renders PricingPage via renderToStaticMarkup without next/navigation mocks and outputs button CTAs instead of /match links for paid tiers', async () => {
    const markup = renderToStaticMarkup(
      await PricingPage({ params: Promise.resolve({ locale: 'en' }) }),
    )
    const doc = new DOMParser().parseFromString(markup, 'text/html')

    const { universities } = await getUnifiedCatalogData()
    expect(markup).toContain(`${universities.length} Chinese universities`)
    expect(doc.querySelector('[data-testid="pricing-coverage"]')?.getAttribute('data-public-schools')).toBe(String(universities.length))
    expect(markup).not.toContain('285+')
    expect(markup).toContain('$0')
    expect(markup).toContain('$9.90')
    expect(markup).toContain('$29.00')
    expect(markup).toContain('support@studyinchinaatlas.com')
    expect(doc.body.textContent).toContain(getPricingPageCopy('en').billingFactsTitle)
    expect(doc.body.textContent).not.toContain(getPricingPageCopy('en').billingPreviewTitle)
    expect(doc.querySelector('a[href="/en/refund"]')).not.toBeNull()
    expect(doc.querySelector('a[href="/en/match"]')).not.toBeNull()

    const tier1Cta = doc.querySelector('[data-testid="pricing-tier1-cta"]')
    const tier2Cta = doc.querySelector('[data-testid="pricing-tier2-cta"]')
    expect(tier1Cta?.tagName).toBe('BUTTON')
    expect(tier2Cta?.tagName).toBe('BUTTON')
  }, 20_000)

  it.each(launchLocales)('publishes %s prices and billing terms without offering paid checkout in production sandbox', async (locale) => {
    vi.stubEnv('VERCEL_ENV', 'production')
    vi.stubEnv('BILLING_PROVIDER', 'paddle')
    vi.stubEnv('PADDLE_ENV', 'sandbox')
    const markup = renderToStaticMarkup(await PricingPage({ params: Promise.resolve({ locale }) }))
    const doc = new DOMParser().parseFromString(markup, 'text/html')
    const schema = JSON.parse(doc.querySelector('script[type="application/ld+json"]')?.textContent ?? '{}')
    expect(schema['@graph'][0].offers).toEqual([expect.objectContaining({ price: '0' })])
    doc.querySelectorAll('script, style').forEach(node => node.remove())

    const text = doc.body.textContent
    const { freeTier, paywall, billingPreviewTitle, billingFacts } = getPricingPageCopy(locale)
    expect(text).toContain(planCopy[locale].notice)
    expect(text).toContain(billingPreviewTitle)
    for (const price of [freeTier.price, paywall.tier1Price, paywall.tier2Price]) expect(text).toContain(price)
    expect(text).toContain('Paddle.com Market Limited')
    expect(text).toContain('Merchant of Record')
    expect(text).toMatch(/14[- ]?(days?|天|дн|Tage|jours|días)/i)
    for (const fact of billingFacts) expect(text).toContain(fact.body)
    expect(doc.querySelector('a[href="mailto:support@studyinchinaatlas.com"]')).not.toBeNull()
    for (const path of ['terms', 'privacy', 'refund', 'contact']) {
      expect(doc.querySelector(`a[href="/${locale}/${path}"]`)).not.toBeNull()
    }
    for (const plan of ['single', 'season']) {
      expect(doc.querySelector(`a[href="/${locale}/contact?plan=${plan}#plan-inquiry"]`)).not.toBeNull()
    }
    expect(doc.querySelector('[data-testid="pricing-tier1-cta"]')?.textContent).toContain(planCopy[locale].choose)
    expect(doc.querySelector('[data-testid="pricing-tier2-cta"], [data-testid="pricing-checkout-link"]')).toBeNull()
  }, 20_000)

  it('keeps coverage browsing read-only even when the client receives a more permissive sales mode', async () => {
    const fetcher = vi.fn(async () => Response.json({ billing: { sales: 'live' } }))
    vi.stubGlobal('fetch', fetcher)
    await act(async () => {
      render(<PlanAvailability inquiryOnly>
        <PricingCheckoutClient locale="en" universities={SAMPLE_UNIVERSITIES} />
      </PlanAvailability>)
    })
    fireEvent.click(screen.getByTestId('pricing-tier1-cta'))
    fireEvent.click(screen.getByText('Peking University'))
    const selector = screen.getByTestId('pricing-school-selector')
    expect(selector).toHaveTextContent(planCopy.en.notice)
    expect(selector.querySelector('a[href="/en/contact?plan=single#plan-inquiry"]')).not.toBeNull()
    expect(screen.queryByTestId('pricing-tier1-confirm-checkout')).not.toBeInTheDocument()
    expect(screen.queryByTestId('pricing-tier2-cta')).not.toBeInTheDocument()
    expect(fetcher).not.toHaveBeenCalledWith('/api/billing/checkout', expect.anything())
    expect(openPaddleMock).not.toHaveBeenCalled()
  })

  it('initiates direct tier2_season_pass Paddle overlay without successUrl, polls entitlements, and shows pricing-checkout-success', async () => {
    let paid = false
    let entitlementsCalls = 0
    const checkoutPayloads: unknown[] = []
    const sessionEvents: string[] = []
    const onSessionChanged = () => sessionEvents.push('changed')
    window.addEventListener('studycn:student-session-changed', onSessionChanged)

    let capturedOnCompleted: (() => void) | undefined
    openPaddleMock.mockImplementation(async (opts: { onCompleted?: () => void; successUrl?: string }) => {
      capturedOnCompleted = opts.onCompleted
      return true
    })

    vi.stubGlobal('fetch', vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = String(input)
      if (url === '/api/billing/entitlements') {
        entitlementsCalls += 1
        return new Response(JSON.stringify({
          authenticated: true,
          subject: 'stu_1',
          entitlement: paid
            ? {
                subject: 'stu_1',
                tier: 'tier2_season',
                status: 'active',
                evalCycleIds: [],
                chatTurnsByCycle: {},
                unlockedCycleIds: [],
                playbookCycleIds: [],
                playbookSlotsLimit: 5,
                deepEvalCount: 0,
                evalCap: 20,
                paidUntil: '2027-06-15T00:00:00.000Z',
                reminderOptIn: false,
                updatedAt: '2026-12-26T00:00:00.000Z',
              }
            : null,
          upgradeQuote: null,
          slotsRemainingThisWeek: 5,
        }), { status: 200 })
      }
      if (url === '/api/billing/checkout') {
        checkoutPayloads.push(JSON.parse(String(init?.body ?? '{}')))
        return new Response(JSON.stringify({
          provider: 'paddle',
          instantUpgrade: false,
          providerSessionId: 'txn_sandbox_tier2',
          successUrl: 'https://atlas.example/en/match?checkout=success',
          paddle: { env: 'sandbox', clientToken: 'test_client_token' },
        }), { status: 200 })
      }
      return new Response('{}', { status: 404 })
    }))

    render(<PricingCheckoutClient locale="en" universities={SAMPLE_UNIVERSITIES} />)
    await waitFor(() => expect(entitlementsCalls).toBeGreaterThanOrEqual(1))

    fireEvent.click(screen.getByTestId('pricing-tier2-cta'))
    await waitFor(() => expect(openPaddleMock).toHaveBeenCalledTimes(1))

    expect(checkoutPayloads).toEqual([{ sku: 'tier2_season_pass', locale: 'en' }])
    const paddleArgs = openPaddleMock.mock.calls[0]?.[0] as Record<string, unknown>
    expect(paddleArgs.transactionId).toBe('txn_sandbox_tier2')
    expect(paddleArgs.env).toBe('sandbox')
    expect(paddleArgs.successUrl).toBeUndefined()

    paid = true
    await act(async () => {
      capturedOnCompleted?.()
    })

    expect(await screen.findByTestId('pricing-checkout-success')).toBeInTheDocument()
    expect(screen.getByTestId('pricing-tier2-active')).toBeInTheDocument()
    expect(screen.getByTestId('pricing-tier1-cta')).toBeDisabled()
    expect(sessionEvents).toEqual(['changed'])
    window.removeEventListener('studycn:student-session-changed', onSessionChanged)
  })

  it('uses tier2_upgrade_from_t1 when active Tier 1 upgrade credit exists and handles instantUpgrade', async () => {
    const checkoutPayloads: unknown[] = []
    let upgraded = false

    vi.stubGlobal('fetch', vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = String(input)
      if (url === '/api/billing/entitlements') {
        return new Response(JSON.stringify({
          authenticated: true,
          subject: 'stu_t1',
          entitlement: {
            subject: 'stu_t1',
            tier: upgraded ? 'tier2_season' : 'tier1_single',
            status: 'active',
            evalCycleIds: ['cycle-tsinghua-cs-2027'],
            chatTurnsByCycle: {},
            unlockedCycleIds: ['cycle-tsinghua-cs-2027'],
            playbookCycleIds: [],
            playbookSlotsLimit: upgraded ? 5 : 1,
            deepEvalCount: 0,
            evalCap: upgraded ? 20 : 1,
            paidUntil: '2027-06-15T00:00:00.000Z',
            reminderOptIn: false,
            updatedAt: '2026-12-26T00:00:00.000Z',
          },
          upgradeQuote: upgraded
            ? null
            : {
                eligible: true,
                appliedCreditOrderId: 'ord_t1',
                sourceCurrency: 'USD',
                targetCurrency: 'USD',
                sourceNetPaidCents: 990,
                unusedCreditCents: 990,
                effectiveTier2PriceCents: 2900,
                deltaCents: 1910,
                existingTier1ExpiresAt: '2027-06-15T00:00:00.000Z',
              },
          slotsRemainingThisWeek: 5,
        }), { status: 200 })
      }
      if (url === '/api/billing/checkout') {
        checkoutPayloads.push(JSON.parse(String(init?.body ?? '{}')))
        upgraded = true
        return new Response(JSON.stringify({
          instantUpgrade: true,
          providerSessionId: 'instant_ord_123',
        }), { status: 200 })
      }
      return new Response('{}', { status: 404 })
    }))

    render(<PricingCheckoutClient locale="en" universities={SAMPLE_UNIVERSITIES} />)
    expect(await screen.findByTestId('pricing-upgrade-credit')).toHaveTextContent('$9.90')
    expect(screen.getByTestId('pricing-tier2-cta')).toHaveTextContent('$19.10')

    fireEvent.click(screen.getByTestId('pricing-tier2-cta'))
    expect(await screen.findByTestId('pricing-checkout-success')).toBeInTheDocument()
    expect(checkoutPayloads).toEqual([{ sku: 'tier2_upgrade_from_t1', locale: 'en' }])
  })

  it('opens 1-school selector, handles 0-cycle universities safely, closes dialog on 401 -> OTP -> auto-resumes tier1_single_eval checkout', async () => {
    let authenticated = false
    const checkoutBodies: Array<{ sku?: string; targetCycleIds?: string[] }> = []

    vi.stubGlobal('fetch', vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = String(input)
      if (url === '/api/billing/entitlements') {
        return new Response(JSON.stringify({
          authenticated,
          entitlement: null,
          upgradeQuote: null,
          slotsRemainingThisWeek: 5,
        }), { status: 200 })
      }
      if (url === '/api/student/session') {
        if ((init?.method ?? 'GET') === 'GET') {
          return new Response(JSON.stringify({ available: true, authenticated }), { status: 200 })
        }
        const body = JSON.parse(String(init?.body ?? '{}')) as { code?: string }
        if (body.code) {
          authenticated = true
          return new Response(JSON.stringify({ state: 'authenticated' }), { status: 200 })
        }
        return new Response(JSON.stringify({ state: 'sent' }), { status: 200 })
      }
      if (url === '/api/billing/checkout') {
        const body = JSON.parse(String(init?.body ?? '{}')) as { sku?: string; targetCycleIds?: string[] }
        checkoutBodies.push(body)
        if (!authenticated) {
          return new Response(JSON.stringify({ error: 'unauthorized' }), { status: 401 })
        }
        return new Response(JSON.stringify({
          provider: 'paddle',
          instantUpgrade: false,
          providerSessionId: 'txn_sandbox_tier1',
          paddle: { env: 'sandbox', clientToken: 'test_client_token' },
        }), { status: 200 })
      }
      return new Response('{}', { status: 404 })
    }))

    render(<PricingCheckoutClient locale="en" universities={SAMPLE_UNIVERSITIES} />)

    fireEvent.click(screen.getByTestId('pricing-tier1-cta'))
    expect(screen.getByTestId('pricing-school-selector')).toBeInTheDocument()

    // Search for a 0-cycle directory-only university -> checkout disabled + recovery notice shown
    const searchInput = screen.getByTestId('pricing-school-search')
    fireEvent.change(searchInput, { target: { value: 'Example Directory' } })
    fireEvent.click(screen.getByText('Example Directory College'))
    expect(screen.getByTestId('pricing-school-no-cycles-notice')).toBeInTheDocument()
    expect(screen.getByTestId('pricing-tier1-confirm-checkout')).toBeDisabled()
    expect(screen.getByRole('link', { name: /Open free university profile/i })).toHaveAttribute(
      'href',
      '/en/universities/example-directory-college',
    )

    // Click 1-click filter-to-active action -> switches to active-cycle universities
    fireEvent.click(screen.getByTestId('pricing-school-filter-active'))
    expect(screen.getByTestId('pricing-school-verified-only')).toBeChecked()
    expect(screen.queryByText('Example Directory College')).not.toBeInTheDocument()

    // Select Peking University & its real verified cycle
    fireEvent.click(screen.getByText('Peking University'))
    expect(screen.getByTestId('pricing-tier1-confirm-checkout')).toBeEnabled()

    // Confirm checkout while unauthenticated -> receives 401 -> closes selector FIRST -> opens OTP modal
    fireEvent.click(screen.getByTestId('pricing-tier1-confirm-checkout'))
    const otpModal = await screen.findByTestId('inline-otp-modal')
    expect(otpModal).toBeInTheDocument()
    expect(screen.queryByTestId('pricing-school-selector')).not.toBeInTheDocument()

    // Complete OTP flow -> immediately auto-resumes tier1_single_eval with Peking University's cycleId
    fireEvent.change(screen.getByTestId('inline-otp-email'), { target: { value: 'student@example.com' } })
    fireEvent.click(screen.getByTestId('inline-otp-send'))
    const codeInput = await screen.findByTestId('inline-otp-code')
    fireEvent.change(codeInput, { target: { value: '12345678' } })
    fireEvent.click(screen.getByTestId('inline-otp-verify'))

    await waitFor(() => expect(openPaddleMock).toHaveBeenCalledTimes(1))
    expect(checkoutBodies).toEqual([
      { sku: 'tier1_single_eval', locale: 'en', targetCycleIds: ['cycle-pku-ir-2027'] },
      { sku: 'tier1_single_eval', locale: 'en', targetCycleIds: ['cycle-pku-ir-2027'] },
    ])
    expect(screen.queryByTestId('inline-otp-modal')).not.toBeInTheDocument()
  })

  it('clears pendingCheckout when OTP modal is cancelled and renders fallback pricing-checkout-link when checkoutUrl is returned', async () => {
    let authenticated = false
    const checkoutBodies: unknown[] = []

    vi.stubGlobal('fetch', vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = String(input)
      if (url === '/api/billing/entitlements') {
        return new Response(JSON.stringify({
          authenticated,
          entitlement: null,
          upgradeQuote: null,
          slotsRemainingThisWeek: 5,
        }), { status: 200 })
      }
      if (url === '/api/student/session') {
        if ((init?.method ?? 'GET') === 'GET') {
          return new Response(JSON.stringify({ available: true, authenticated }), { status: 200 })
        }
        const body = JSON.parse(String(init?.body ?? '{}')) as { code?: string }
        if (body.code) {
          authenticated = true
          return new Response(JSON.stringify({ state: 'authenticated' }), { status: 200 })
        }
        return new Response(JSON.stringify({ state: 'sent' }), { status: 200 })
      }
      if (url === '/api/billing/checkout') {
        checkoutBodies.push(JSON.parse(String(init?.body ?? '{}')))
        if (!authenticated) {
          return new Response(JSON.stringify({ error: 'unauthorized' }), { status: 401 })
        }
        return new Response(JSON.stringify({
          provider: 'paddle',
          instantUpgrade: false,
          providerSessionId: 'mock_txn_123',
          checkoutUrl: 'https://sandbox-checkout.paddle.com/txn/mock_txn_123',
        }), { status: 200 })
      }
      return new Response('{}', { status: 404 })
    }))
    const windowOpenSpy = vi.spyOn(window, 'open').mockImplementation(() => null)

    render(<PricingCheckoutClient locale="en" universities={SAMPLE_UNIVERSITIES} />)

    // Trigger Tier 2 while unauthenticated -> 401 -> opens OTP modal -> cancel OTP
    fireEvent.click(screen.getByTestId('pricing-tier2-cta'))
    const otpModal = await screen.findByTestId('inline-otp-modal')
    fireEvent.click(otpModal.querySelector('button[aria-label="Close"]')!)
    await waitFor(() => expect(screen.queryByTestId('inline-otp-modal')).not.toBeInTheDocument())
    expect(checkoutBodies).toHaveLength(1)

    // Authenticate fresh on a new Tier 2 checkout -> renders fallback pricing-checkout-link
    fireEvent.click(screen.getByTestId('pricing-tier2-cta'))
    await screen.findByTestId('inline-otp-modal')
    fireEvent.change(screen.getByTestId('inline-otp-email'), { target: { value: 'student@example.com' } })
    fireEvent.click(screen.getByTestId('inline-otp-send'))
    fireEvent.change(await screen.findByTestId('inline-otp-code'), { target: { value: '12345678' } })
    fireEvent.click(screen.getByTestId('inline-otp-verify'))

    const fallbackLink = await screen.findByTestId('pricing-checkout-link')
    expect(fallbackLink).toHaveAttribute('href', 'https://sandbox-checkout.paddle.com/txn/mock_txn_123')
    expect(windowOpenSpy).toHaveBeenCalledWith(
      'https://sandbox-checkout.paddle.com/txn/mock_txn_123',
      '_blank',
      'noopener,noreferrer',
    )
    expect(checkoutBodies).toHaveLength(3)
  })

  it('fails open when /api/billing/entitlements returns 503 and hides paid cards inside native mobile shell', async () => {
    vi.stubGlobal('fetch', vi.fn(async (input: RequestInfo | URL) => {
      if (String(input) === '/api/billing/entitlements') {
        return new Response(JSON.stringify({ error: 'unavailable' }), { status: 503 })
      }
      return new Response('{}', { status: 404 })
    }))

    const { unmount } = render(<PricingCheckoutClient locale="en" universities={SAMPLE_UNIVERSITIES} />)
    await waitFor(() => expect(globalThis.fetch).toHaveBeenCalled())
    expect(screen.getByTestId('pricing-tier1-cta')).toBeEnabled()
    expect(screen.getByTestId('pricing-tier2-cta')).toBeEnabled()
    unmount()

    setUserAgent(`Mozilla/5.0 ${NATIVE_APP_UA_TOKEN}/1.0 (Capacitor)`)
    render(<PricingCheckoutClient locale="en" universities={SAMPLE_UNIVERSITIES} />)
    expect(screen.getByTestId('pricing-native-companion')).toBeInTheDocument()
    expect(screen.queryByTestId('pricing-tier1-cta')).not.toBeInTheDocument()
    expect(screen.queryByTestId('pricing-tier2-cta')).not.toBeInTheDocument()
    expect(screen.queryByTestId('pricing-anti-agency-banner')).not.toBeInTheDocument()
  })
})
