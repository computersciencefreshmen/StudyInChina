/* @vitest-environment jsdom */
import React from 'react'
import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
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

import { InlineOtpModal } from '@/components/features/InlineOtpModal'
import {
  PricingCheckoutClient,
  type PricingUniversityOption,
} from '@/components/features/PricingCheckoutClient'
import { launchLocales, type LaunchLocale } from '@/i18n/config'
import { localize } from '@/lib/data/format'
import { getTodayDate } from '@/lib/data/freshness'
import { degreeLabels, languageLabel } from '@/lib/data/labels'
import { getAllData, getCatalogData } from '@/lib/data/load'
import type { DegreeLevel } from '@/lib/data/types'
import { renderOtpEmail } from '@/lib/student-emails'
import { studentMatchCatalog } from '@/lib/student-matching-data'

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
    ],
  },
  {
    id: 'uni-directory-only',
    slug: 'directory-only-college',
    name: 'Directory Only College',
    cityName: 'Chengdu',
    verifiedCycles: [],
  },
]

describe('Sprint 3 Gate 2 Challenger Regressions (OTP email, Tier 1 cycle integrity, modals & pricing checkout)', () => {
  beforeEach(() => {
    vi.clearAllMocks()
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
    vi.unstubAllGlobals()
  })

  it('escapes malicious HTML/locale payloads and maintains mobile-safe geometry in renderOtpEmail', () => {
    const payloads: Array<[string, string]> = [
      ['<script>alert(1)</script>', '12345678'],
      ['en" onload="alert(1)', '12345678'],
      ['zh', '99999999<img src=x onerror=alert(1)>'],
      ['ru', '  00001111 \n '],
    ]

    for (const [locale, code] of payloads) {
      const rendered = renderOtpEmail(locale as LaunchLocale, code)
      expect(rendered.html).not.toContain('<script>')
      expect(rendered.html).not.toContain('onload="alert(1)"')
      expect(rendered.html).not.toContain('<img src=x')
      expect(rendered.html.toLowerCase()).not.toContain('<svg')
      if (/^\s*\d{8}\s*$/.test(code)) {
        const clean = code.trim()
        expect(rendered.text).toContain(clean)
        expect(rendered.html).toContain(`>${clean}<`)
      }
    }

    for (const locale of launchLocales) {
      const rendered = renderOtpEmail(locale, '12345678')
      const fixedAttrWidths = [...rendered.html.matchAll(/\bwidth=["'](\d+)(?:px)?["']/gi)].map((m) => Number(m[1]))
      for (const w of fixedAttrWidths) {
        expect(w).toBeLessThanOrEqual(320)
      }
      const fixedCssWidths = [...rendered.html.matchAll(/(?<!max-)width\s*:\s*(\d+)px/gi)].map((m) => Number(m[1]))
      for (const w of fixedCssWidths) {
        expect(w).toBeLessThanOrEqual(320)
      }
    }
  })

  it('ensures every Tier 1 cycleId emitted by PricingPage join logic exists in studentMatchCatalog across all 6 locales', async () => {
    const [strictData, allData] = [await getCatalogData(), getAllData()]
    const today = getTodayDate()
    const strictProgramsById = new Map(strictData.programs.map((program) => [program.id, program]))

    for (const locale of launchLocales) {
      const matchRows = studentMatchCatalog(strictData, locale, today)
      const matchCycleIdSet = new Set(matchRows.map((r) => r.cycleId))
      const cityNameById = new Map(allData.cities.map((city) => [city.id, localize(city.name, locale)]))
      const degreeMap = degreeLabels(locale)
      const cyclesByUniversityId = new Map<string, Array<{ cycleId: string; programName: string; degree: string }>>()
      const seenCycleIdsByUni = new Map<string, Set<string>>()

      for (const row of matchRows) {
        const program = strictProgramsById.get(row.id)
        if (!program) continue
        let seen = seenCycleIdsByUni.get(program.universityId)
        if (!seen) {
          seen = new Set<string>()
          seenCycleIdsByUni.set(program.universityId, seen)
        }
        if (seen.has(row.cycleId)) continue
        seen.add(row.cycleId)
        const rawDegree = (row.degree?.value ?? program.degreeLevel) as DegreeLevel
        const localizedDegree = degreeMap[rawDegree] ?? rawDegree
        const list = cyclesByUniversityId.get(program.universityId) ?? []
        list.push({
          cycleId: row.cycleId,
          programName: row.name,
          degree: `${localizedDegree} ${languageLabel(row.track ?? program.teachingLanguages[0] ?? 'English', locale)}`.trim(),
        })
        cyclesByUniversityId.set(program.universityId, list)
      }

      const universities = allData.universities.map((uni) => ({
        id: uni.id,
        slug: uni.slug,
        name: localize(uni.name, locale),
        cityName: cityNameById.get(uni.cityId) ?? '',
        verifiedCycles: cyclesByUniversityId.get(uni.id) ?? [],
      }))

      expect(universities).toHaveLength(305)
      const seenGlobal = new Set<string>()
      for (const uni of universities) {
        expect(uni.name.trim().length).toBeGreaterThan(0)
        for (const cycle of uni.verifiedCycles) {
          expect(matchCycleIdSet.has(cycle.cycleId)).toBe(true)
          expect(seenGlobal.has(cycle.cycleId)).toBe(false)
          seenGlobal.add(cycle.cycleId)
        }
      }
    }
  })

  it('prevents stale in-flight send-code requests from corrupting a reopened InlineOtpModal', async () => {
    let resolveFirstSend!: (v: Response) => void
    let sendCount = 0

    vi.stubGlobal('fetch', vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
      if (String(input) === '/api/student/session' && init?.method === 'POST') {
        sendCount += 1
        if (sendCount === 1) {
          return new Promise<Response>((resolve) => {
            resolveFirstSend = resolve
          })
        }
        return new Response(JSON.stringify({ state: 'sent' }), { status: 200 })
      }
      return new Response(JSON.stringify({ available: true, authenticated: false }), { status: 200 })
    }))

    const { rerender } = render(
      <InlineOtpModal
        open={true}
        locale="en"
        skipSessionProbe={true}
        onClose={() => undefined}
        onAuthenticated={() => undefined}
      />,
    )

    fireEvent.change(screen.getByTestId('inline-otp-email'), { target: { value: 'first@example.edu' } })
    fireEvent.click(screen.getByTestId('inline-otp-send'))

    rerender(
      <InlineOtpModal
        open={false}
        locale="en"
        skipSessionProbe={true}
        onClose={() => undefined}
        onAuthenticated={() => undefined}
      />,
    )
    rerender(
      <InlineOtpModal
        open={true}
        locale="en"
        skipSessionProbe={true}
        onClose={() => undefined}
        onAuthenticated={() => undefined}
      />,
    )

    await act(async () => {
      resolveFirstSend(new Response(JSON.stringify({ state: 'sent' }), { status: 200 }))
    })

    expect(screen.getByTestId('inline-otp-send')).toBeInTheDocument()
    expect(screen.queryByTestId('inline-otp-code')).toBeNull()
  })

  it('does not trigger stale checkout on unrelated sign-in after 401 -> OTP backdrop cancel', async () => {
    const checkoutBodies: unknown[] = []
    vi.stubGlobal('fetch', vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = String(input)
      if (url === '/api/billing/entitlements') {
        return new Response(JSON.stringify({ authenticated: false, entitlement: null, upgradeQuote: null, slotsRemainingThisWeek: 5 }), { status: 200 })
      }
      if (url === '/api/student/session') {
        return new Response(JSON.stringify({ available: true, authenticated: false }), { status: 200 })
      }
      if (url === '/api/billing/checkout') {
        checkoutBodies.push(JSON.parse(String(init?.body ?? '{}')))
        return new Response(JSON.stringify({ error: 'unauthorized' }), { status: 401 })
      }
      return new Response('{}', { status: 404 })
    }))

    render(<PricingCheckoutClient locale="en" universities={SAMPLE_UNIVERSITIES} />)
    fireEvent.click(screen.getByTestId('pricing-tier2-cta'))
    const modal = await screen.findByTestId('inline-otp-modal')

    fireEvent.click(modal)
    await waitFor(() => expect(screen.queryByTestId('inline-otp-modal')).not.toBeInTheDocument())

    await act(async () => {
      window.dispatchEvent(new Event('studycn:student-session-changed'))
    })

    expect(checkoutBodies).toHaveLength(1)
  })

  it('REGRESSION BUG 1: guards against duplicate checkout requests on same-tick double-click before React re-renders disabled state', async () => {
    let checkoutCalls = 0
    let resolveCheckout!: (v: Response) => void

    vi.stubGlobal('fetch', vi.fn(async (input: RequestInfo | URL) => {
      const url = String(input)
      if (url === '/api/billing/entitlements') {
        return new Response(JSON.stringify({ authenticated: true, entitlement: null, upgradeQuote: null, slotsRemainingThisWeek: 5 }), { status: 200 })
      }
      if (url === '/api/billing/checkout') {
        checkoutCalls += 1
        return new Promise<Response>((resolve) => {
          resolveCheckout = resolve
        })
      }
      return new Response('{}', { status: 404 })
    }))

    render(<PricingCheckoutClient locale="en" universities={SAMPLE_UNIVERSITIES} />)
    const btn = screen.getByTestId('pricing-tier2-cta')

    await act(async () => {
      btn.click()
      btn.click()
    })

    if (resolveCheckout) {
      await act(async () => {
        resolveCheckout(new Response(JSON.stringify({
          provider: 'paddle',
          instantUpgrade: false,
          providerSessionId: 'txn_single',
          paddle: { env: 'sandbox', clientToken: 'tok' },
        }), { status: 200 }))
      })
    }

    expect(checkoutCalls).toBe(1)
  })

  it('REGRESSION BUG 2: does not charge tier1_single_eval after 401 -> OTP when authenticated account already owns active tier2_season', async () => {
    let authenticated = false
    const checkoutBodies: Array<{ sku?: string; targetCycleIds?: string[] }> = []

    vi.stubGlobal('fetch', vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = String(input)
      if (url === '/api/billing/entitlements') {
        return new Response(JSON.stringify({
          authenticated,
          entitlement: authenticated
            ? {
                subject: 'stu_t2',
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
          providerSessionId: 'txn_redundant_t1',
          paddle: { env: 'sandbox', clientToken: 'tok' },
        }), { status: 200 })
      }
      return new Response('{}', { status: 404 })
    }))

    render(<PricingCheckoutClient locale="en" universities={SAMPLE_UNIVERSITIES} />)
    fireEvent.click(screen.getByTestId('pricing-tier1-cta'))
    fireEvent.click(screen.getByTestId('pricing-tier1-confirm-checkout'))
    await screen.findByTestId('inline-otp-modal')

    fireEvent.change(screen.getByTestId('inline-otp-email'), { target: { value: 't2owner@example.com' } })
    fireEvent.click(screen.getByTestId('inline-otp-send'))
    fireEvent.change(await screen.findByTestId('inline-otp-code'), { target: { value: '12345678' } })
    fireEvent.click(screen.getByTestId('inline-otp-verify'))

    await waitFor(() => expect(screen.queryByTestId('inline-otp-modal')).not.toBeInTheDocument())
    expect(checkoutBodies).toHaveLength(1)
    expect(openPaddleMock).not.toHaveBeenCalled()
    expect(screen.getByTestId('pricing-tier2-active')).toBeInTheDocument()
    expect(screen.getByTestId('pricing-tier1-cta')).toBeDisabled()
  })

  it('REGRESSION BUG 3: syncs selectedUniversity to filteredUniversities when verifiedOnly or searchQuery hides the previous selection', async () => {
    vi.stubGlobal('fetch', vi.fn(async () =>
      new Response(JSON.stringify({ authenticated: true, entitlement: null, upgradeQuote: null, slotsRemainingThisWeek: 5 }), { status: 200 }),
    ))

    render(<PricingCheckoutClient locale="en" universities={SAMPLE_UNIVERSITIES} />)
    fireEvent.click(screen.getByTestId('pricing-tier1-cta'))

    // Select 0-cycle university, then toggle verifiedOnly -> 0-cycle university is filtered out
    fireEvent.click(screen.getByText('Directory Only College'))
    expect(screen.getByTestId('pricing-school-no-cycles-notice')).toBeInTheDocument()

    fireEvent.click(screen.getByTestId('pricing-school-verified-only'))
    expect(screen.queryByTestId('pricing-school-no-cycles-notice')).not.toBeInTheDocument()
    expect(screen.getByTestId('pricing-tier1-confirm-checkout')).toBeEnabled()
  })

  it('releases checkoutInFlightRef after 401 -> OTP -> auto-resume and Paddle overlay close/error', async () => {
    let authenticated = false
    let checkoutCount = 0
    let capturedOnClosed: (() => void) | undefined

    openPaddleMock
      .mockImplementationOnce(async (opts: { onClosed?: () => void }) => {
        capturedOnClosed = opts.onClosed
        return true
      })
      .mockRejectedValueOnce(new Error('paddle script crash'))
      .mockResolvedValueOnce(true)

    vi.stubGlobal('fetch', vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = String(input)
      if (url === '/api/billing/entitlements') {
        return new Response(JSON.stringify({ authenticated, entitlement: null, upgradeQuote: null, slotsRemainingThisWeek: 5 }), { status: 200 })
      }
      if (url === '/api/student/session') {
        const body = JSON.parse(String(init?.body ?? '{}')) as { code?: string }
        if (body.code) {
          authenticated = true
          return new Response(JSON.stringify({ state: 'authenticated' }), { status: 200 })
        }
        return new Response(JSON.stringify({ state: 'sent' }), { status: 200 })
      }
      if (url === '/api/billing/checkout') {
        checkoutCount += 1
        if (!authenticated) {
          return new Response(JSON.stringify({ error: 'unauthorized' }), { status: 401 })
        }
        return new Response(JSON.stringify({
          provider: 'paddle',
          instantUpgrade: false,
          providerSessionId: `txn_${checkoutCount}`,
          paddle: { env: 'sandbox', clientToken: 'tok' },
        }), { status: 200 })
      }
      return new Response('{}', { status: 404 })
    }))

    render(<PricingCheckoutClient locale="en" universities={SAMPLE_UNIVERSITIES} />)

    fireEvent.click(screen.getByTestId('pricing-tier2-cta'))
    await screen.findByTestId('inline-otp-modal')
    fireEvent.change(screen.getByTestId('inline-otp-email'), { target: { value: 'a@b.com' } })
    fireEvent.click(screen.getByTestId('inline-otp-send'))
    fireEvent.change(await screen.findByTestId('inline-otp-code'), { target: { value: '12345678' } })
    fireEvent.click(screen.getByTestId('inline-otp-verify'))

    await waitFor(() => expect(openPaddleMock).toHaveBeenCalledTimes(1))
    expect(checkoutCount).toBe(2)

    await act(async () => {
      capturedOnClosed?.()
    })
    fireEvent.click(screen.getByTestId('pricing-tier2-cta'))
    await screen.findByTestId('pricing-checkout-error')
    expect(checkoutCount).toBe(3)

    fireEvent.click(screen.getByTestId('pricing-tier2-cta'))
    await waitFor(() => expect(openPaddleMock).toHaveBeenCalledTimes(3))
    expect(checkoutCount).toBe(4)
  })

  it('recovers selectedUniversity and activeCycle when filteredUniversities becomes empty then non-empty again, and guards switch-season double-click', async () => {
    let checkoutCalls = 0
    let resolveCheckout!: (v: Response) => void

    vi.stubGlobal('fetch', vi.fn(async (input: RequestInfo | URL) => {
      const url = String(input)
      if (url === '/api/billing/entitlements') {
        return new Response(JSON.stringify({ authenticated: true, entitlement: null, upgradeQuote: null, slotsRemainingThisWeek: 5 }), { status: 200 })
      }
      if (url === '/api/billing/checkout') {
        checkoutCalls += 1
        return new Promise<Response>((resolve) => {
          resolveCheckout = resolve
        })
      }
      return new Response('{}', { status: 404 })
    }))

    render(<PricingCheckoutClient locale="en" universities={SAMPLE_UNIVERSITIES} />)
    await act(async () => {
      await Promise.resolve()
    })

    fireEvent.click(screen.getByTestId('pricing-tier1-cta'))
    fireEvent.click(screen.getByText('Directory Only College'))
    expect(screen.getByTestId('pricing-tier1-confirm-checkout')).toBeDisabled()

    fireEvent.change(screen.getByTestId('pricing-school-search'), { target: { value: 'nonexistent-xyz' } })
    expect(screen.getByTestId('pricing-tier1-confirm-checkout')).toBeDisabled()

    fireEvent.change(screen.getByTestId('pricing-school-search'), { target: { value: 'Tsinghua' } })
    expect(screen.getByTestId('pricing-tier1-confirm-checkout')).toBeEnabled()
    expect(screen.getByTestId('pricing-cycle-select')).toHaveValue('cycle-tsinghua-cs-2027')

    fireEvent.change(screen.getByTestId('pricing-school-search'), { target: { value: '' } })
    fireEvent.click(screen.getByText('Directory Only College'))
    const switchBtn = screen.getByTestId('pricing-school-switch-season')
    await act(async () => {
      switchBtn.click()
      switchBtn.click()
    })

    if (resolveCheckout) {
      await act(async () => {
        resolveCheckout(new Response(JSON.stringify({
          provider: 'paddle',
          instantUpgrade: false,
          providerSessionId: 'txn_switch',
          paddle: { env: 'sandbox', clientToken: 'tok' },
        }), { status: 200 }))
      })
    }

    expect(checkoutCalls).toBe(1)
  })

  it('InlineOtpModal handles mountedRef & resetTransientState across still-mounted and unmounted async onAuthenticated', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => new Response(JSON.stringify({ state: 'ok' }), { status: 200 })))

    let resolveAuth!: () => void
    const onAuthStayingMounted = vi.fn(() => new Promise<void>((resolve) => {
      resolveAuth = resolve
    }))

    const { rerender } = render(
      <InlineOtpModal
        open={true}
        locale="en"
        skipSessionProbe={true}
        onClose={() => undefined}
        onAuthenticated={onAuthStayingMounted}
      />,
    )

    fireEvent.change(screen.getByTestId('inline-otp-email'), { target: { value: 'u@example.com' } })
    fireEvent.click(screen.getByTestId('inline-otp-send'))
    fireEvent.change(await screen.findByTestId('inline-otp-code'), { target: { value: '12345678' } })
    fireEvent.click(screen.getByTestId('inline-otp-verify'))

    await waitFor(() => expect(onAuthStayingMounted).toHaveBeenCalledTimes(1))
    await act(async () => {
      resolveAuth()
    })

    expect(screen.getByTestId('inline-otp-send')).toBeInTheDocument()
    expect(screen.queryByTestId('inline-otp-code')).toBeNull()

    let resolveAuthUnmounted!: () => void
    const onAuthUnmount = vi.fn(() => new Promise<void>((resolve) => {
      resolveAuthUnmounted = resolve
    }))
    rerender(
      <InlineOtpModal
        open={true}
        locale="en"
        skipSessionProbe={true}
        onClose={() => undefined}
        onAuthenticated={onAuthUnmount}
      />,
    )
    fireEvent.change(screen.getByTestId('inline-otp-email'), { target: { value: 'u2@example.com' } })
    fireEvent.click(screen.getByTestId('inline-otp-send'))
    fireEvent.change(await screen.findByTestId('inline-otp-code'), { target: { value: '87654321' } })
    fireEvent.click(screen.getByTestId('inline-otp-verify'))
    await waitFor(() => expect(onAuthUnmount).toHaveBeenCalledTimes(1))

    rerender(
      <InlineOtpModal
        open={false}
        locale="en"
        skipSessionProbe={true}
        onClose={() => undefined}
        onAuthenticated={onAuthUnmount}
      />,
    )
    await act(async () => {
      resolveAuthUnmounted()
    })
    expect(screen.queryByTestId('inline-otp-modal')).toBeNull()
  })

  it('REGRESSION BUG 4: tier2_upgrade_from_t1 Paddle onCompleted polling must wait for tier2_season instead of breaking early on existing tier1_single', async () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-12-26T00:00:00.000Z'))
    let completedAtMs: number | null = null
    let entitlementsCalls = 0
    let capturedOnCompleted: (() => void) | undefined

    openPaddleMock.mockImplementation(async (opts: { onCompleted?: () => void }) => {
      capturedOnCompleted = opts.onCompleted
      return true
    })

    vi.stubGlobal('fetch', vi.fn(async (input: RequestInfo | URL) => {
      const url = String(input)
      if (url === '/api/billing/entitlements') {
        entitlementsCalls += 1
        const upgraded = completedAtMs !== null && (Date.now() - completedAtMs) >= 1000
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
        return new Response(JSON.stringify({
          provider: 'paddle',
          instantUpgrade: false,
          providerSessionId: 'txn_upgrade_t1_to_t2',
          paddle: { env: 'sandbox', clientToken: 'tok' },
        }), { status: 200 })
      }
      return new Response('{}', { status: 404 })
    }))

    try {
      render(<PricingCheckoutClient locale="en" universities={SAMPLE_UNIVERSITIES} />)
      await act(async () => {
        await Promise.resolve()
        await Promise.resolve()
      })
      expect(screen.getByTestId('pricing-upgrade-credit')).toBeInTheDocument()

      await act(async () => {
        fireEvent.click(screen.getByTestId('pricing-tier2-cta'))
        await Promise.resolve()
        await Promise.resolve()
      })
      expect(openPaddleMock).toHaveBeenCalledTimes(1)

      await act(async () => {
        completedAtMs = Date.now()
        capturedOnCompleted?.()
        await vi.advanceTimersByTimeAsync(1500)
        await Promise.resolve()
        await Promise.resolve()
      })

      expect(screen.getByTestId('pricing-checkout-success')).toBeInTheDocument()
      expect(screen.getByTestId('pricing-tier2-active')).toBeInTheDocument()
      expect(entitlementsCalls).toBeGreaterThanOrEqual(3)
    } finally {
      vi.useRealTimers()
    }
  })
})
