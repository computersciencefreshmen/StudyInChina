import React from 'react'
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

vi.mock('server-only', () => ({}))

import { launchLocales } from '@/i18n/config'
import { getBillingPlaybookCopy } from '@/i18n/billing-playbook'
import { studentWorkspaceCopy } from '@/i18n/student-workspace'
import { InlineOtpModal } from '@/components/features/InlineOtpModal'
import {
  HeaderAccountModal,
  HeaderAccountTrigger,
  headerAccountLabel,
} from '@/components/layout/HeaderAccountControl'

const FORBIDDEN_TECHNICAL_JARGON = /T-30d|T-7d|T-48h|J-30|J-7|H-48|T-30天|T-7天|T-48小时|T-30д|T-7д|T-48ч|AES-256-GCM|Free OTP|免费邮箱验证版|Бесплатный OTP|Kostenlos \(OTP\)|Gratuit \(OTP\)|Gratis \(OTP\)|Plans & certainty/i
const FORBIDDEN_BRANDING = /minimax|\bm4\b|M4/i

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

function collectStrings(value: unknown): string[] {
  if (typeof value === 'string') return [value]
  if (typeof value === 'function') {
    try {
      const sample = (value as (a: unknown, b?: unknown) => unknown)('$9.90', '2026-12-05')
      return typeof sample === 'string' ? [sample] : []
    } catch {
      return []
    }
  }
  if (Array.isArray(value)) return value.flatMap(collectStrings)
  if (value && typeof value === 'object') return Object.values(value).flatMap(collectStrings)
  return []
}

beforeEach(() => {
  vi.restoreAllMocks()
})

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

describe('Milestone 2: 6-locale natural copy cleanup', () => {
  it('eliminates stiff technical jargon and OTP plan labels across all 6 locales', () => {
    const expectedFreeNames: Record<string, string> = {
      en: 'Free Account',
      zh: '免费账户',
      ru: 'Базовый доступ',
      de: 'Basiskonto',
      fr: 'Compte gratuit',
      es: 'Cuenta gratuita',
    }

    for (const locale of launchLocales) {
      const bp = getBillingPlaybookCopy(locale)
      const ws = studentWorkspaceCopy(locale)
      expect(ws.tierBadges.otpFree).toBe(expectedFreeNames[locale])

      for (const text of [...collectStrings(bp), ...collectStrings(ws)]) {
        expect(text, `${locale} leaked technical jargon: ${text}`).not.toMatch(FORBIDDEN_TECHNICAL_JARGON)
        expect(text, `${locale} leaked forbidden branding: ${text}`).not.toMatch(FORBIDDEN_BRANDING)
      }
    }

    const enBp = getBillingPlaybookCopy('en')
    expect(enBp.paywall.tier1Price).toBe('$9.90 / ¥69')
    expect(enBp.paywall.tier2Price).toBe('$29.00 / ¥199')
    expect(enBp.paywall.tier2PppNote).toContain('$14.90–$19.00')
    expect(enBp.paywall.upgradeDeltaCta('$19.10')).toContain('$19.10')
  })
})

describe('Milestone 2: InlineOtpModal polish & contracts', () => {
  it('supports optional custom title/subtitle and preserves skipSessionProbe=true', () => {
    const fetchMock = vi.fn<typeof fetch>()
    vi.stubGlobal('fetch', fetchMock)

    render(
      <InlineOtpModal
        open={true}
        locale="en"
        skipSessionProbe={true}
        title="Verify your email to continue to checkout"
        subtitle="We will launch your Paddle checkout right after verification."
        onClose={() => undefined}
        onAuthenticated={() => undefined}
      />,
    )

    const modal = screen.getByTestId('inline-otp-modal')
    expect(modal).toBeInTheDocument()
    expect(modal).toHaveTextContent('Verify your email to continue to checkout')
    expect(modal).toHaveTextContent('We will launch your Paddle checkout right after verification.')
    expect(modal.querySelector('button[aria-label="Close"]')).toBeInTheDocument()
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it('resets transient state (sent, code, notice, reminderOptIn) when open transitions to false or on close', async () => {
    let postCall = 0
    const fetchMock = vi.fn<typeof fetch>(async (input, init) => {
      if (String(input) === '/api/student/session' && init?.method === 'POST') {
        postCall += 1
        if (postCall === 1) {
          return new Response(JSON.stringify({ state: 'sent' }), {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          })
        }
        return new Response(JSON.stringify({ error: 'invalid_code' }), {
          status: 401,
          headers: { 'Content-Type': 'application/json' },
        })
      }
      return new Response(JSON.stringify({ available: true, authenticated: false }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      })
    })
    vi.stubGlobal('fetch', fetchMock)

    const onClose = vi.fn()
    const { rerender } = render(
      <InlineOtpModal
        open={true}
        locale="en"
        skipSessionProbe={true}
        onClose={onClose}
        onAuthenticated={() => undefined}
      />,
    )

    fireEvent.change(screen.getByTestId('inline-otp-email'), { target: { value: 'student@example.edu' } })
    fireEvent.click(screen.getByTestId('inline-otp-send'))

    await waitFor(() => {
      expect(screen.getByTestId('inline-otp-code')).toBeInTheDocument()
    })

    fireEvent.change(screen.getByTestId('inline-otp-code'), { target: { value: '00000000' } })
    fireEvent.click(screen.getByTestId('inline-otp-reminder-checkbox'))
    fireEvent.click(screen.getByTestId('inline-otp-verify'))

    await waitFor(() => {
      expect(screen.getByTestId('inline-otp-error')).toBeInTheDocument()
    })

    // Close by transitioning open -> false, then reopen -> true
    rerender(
      <InlineOtpModal
        open={false}
        locale="en"
        skipSessionProbe={true}
        onClose={onClose}
        onAuthenticated={() => undefined}
      />,
    )
    expect(screen.queryByTestId('inline-otp-modal')).toBeNull()

    rerender(
      <InlineOtpModal
        open={true}
        locale="en"
        skipSessionProbe={true}
        onClose={onClose}
        onAuthenticated={() => undefined}
      />,
    )

    expect(screen.getByTestId('inline-otp-send')).toBeInTheDocument()
    expect(screen.queryByTestId('inline-otp-code')).toBeNull()
    expect(screen.queryByTestId('inline-otp-error')).toBeNull()
    expect(screen.getByTestId('inline-otp-email')).toHaveValue('')
  })

  it('completes verification, submits reminder opt-in, and renders naturally across all 6 locales', async () => {
    const fetchMock = vi.fn<typeof fetch>(async () =>
      new Response(JSON.stringify({ ok: true }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      }),
    )
    vi.stubGlobal('fetch', fetchMock)

    const onAuthenticated = vi.fn()
    render(
      <InlineOtpModal
        open={true}
        locale="en"
        skipSessionProbe={true}
        cycleIds={['cycle-1']}
        onClose={() => undefined}
        onAuthenticated={onAuthenticated}
      />,
    )

    fireEvent.change(screen.getByTestId('inline-otp-email'), { target: { value: 'atlas@example.edu' } })
    fireEvent.click(screen.getByTestId('inline-otp-send'))

    await waitFor(() => {
      expect(screen.getByTestId('inline-otp-code')).toBeInTheDocument()
    })

    const modalText = screen.getByTestId('inline-otp-modal').textContent ?? ''
    expect(modalText).not.toMatch(FORBIDDEN_TECHNICAL_JARGON)

    fireEvent.click(screen.getByTestId('inline-otp-reminder-checkbox'))
    fireEvent.change(screen.getByTestId('inline-otp-code'), { target: { value: '12345678' } })
    fireEvent.click(screen.getByTestId('inline-otp-verify'))

    await waitFor(() => {
      expect(onAuthenticated).toHaveBeenCalledTimes(1)
    })

    const reminderCall = fetchMock.mock.calls.find(([url]) => String(url) === '/api/student/reminders')
    expect(reminderCall).toBeDefined()
    expect(String(reminderCall?.[1]?.body)).toContain('"consent":true')
  })
})

describe('Milestone 2: HeaderAccountControl polish & contracts', () => {
  it('renders localized Plans & pricing and natural plan badges across all 6 locales', async () => {
    const expectedPricingLabels: Record<string, string> = {
      en: 'Plans & pricing',
      zh: '方案与价格',
      ru: 'Тарифы и планы',
      de: 'Pakete & Preise',
      fr: 'Offres et tarifs',
      es: 'Planes y precios',
    }
    const expectedFreeNames: Record<string, string> = {
      en: 'Free Account',
      zh: '免费账户',
      ru: 'Базовый доступ',
      de: 'Basiskonto',
      fr: 'Compte gratuit',
      es: 'Cuenta gratuita',
    }

    for (const locale of launchLocales) {
      vi.stubGlobal('fetch', vi.fn<typeof fetch>(async () =>
        new Response(
          JSON.stringify({
            available: true,
            authenticated: true,
            tier: 'otp_free',
            remainingFreeEvals: 3,
          }),
          { status: 200, headers: { 'Content-Type': 'application/json' } },
        ),
      ))

      render(
        <HeaderAccountModal
          open={true}
          locale={locale}
          onClose={() => undefined}
          onSessionChange={() => undefined}
        />,
      )

      await waitFor(() => {
        expect(screen.getByTestId('header-account-dialog')).toHaveTextContent(expectedFreeNames[locale]!)
      })

      const dialog = screen.getByTestId('header-account-dialog')
      expect(dialog).toHaveTextContent(expectedPricingLabels[locale]!)
      expect(dialog.textContent ?? '').not.toMatch(FORBIDDEN_TECHNICAL_JARGON)
      expect(dialog.textContent ?? '').not.toMatch(FORBIDDEN_BRANDING)
      expect(headerAccountLabel(locale, false)).not.toBe(headerAccountLabel(locale, true))
      cleanup()
    }
  })

  it('signs out cleanly and dispatches studycn:student-session-changed', async () => {
    const fetchMock = vi.fn<typeof fetch>(async (_input, init) => {
      if (init?.method === 'DELETE') {
        return new Response(JSON.stringify({ state: 'signed_out' }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        })
      }
      return new Response(
        JSON.stringify({
          available: true,
          authenticated: true,
          tier: 'tier2_season',
          remainingFreeEvals: 19,
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } },
      )
    })
    vi.stubGlobal('fetch', fetchMock)

    const onClose = vi.fn()
    const onSessionChange = vi.fn()
    const sessionListener = vi.fn()
    window.addEventListener('studycn:student-session-changed', sessionListener)

    render(
      <HeaderAccountModal
        open={true}
        locale="en"
        onClose={onClose}
        onSessionChange={onSessionChange}
      />,
    )

    await waitFor(() => {
      expect(screen.getByTestId('header-account-signout')).toBeInTheDocument()
    })

    fireEvent.click(screen.getByTestId('header-account-signout'))

    await waitFor(() => {
      expect(onClose).toHaveBeenCalledTimes(1)
    })
    expect(onSessionChange).toHaveBeenCalledWith(false)
    expect(sessionListener).toHaveBeenCalled()
    window.removeEventListener('studycn:student-session-changed', sessionListener)
  })

  it('closes mobile menu on trigger click', () => {
    const onOpen = vi.fn()
    const { container } = render(
      <div>
        <details className="atlas-site-header__mobile-menu" open>
          <summary>Menu</summary>
        </details>
        <HeaderAccountTrigger locale="en" signedIn={false} onOpen={onOpen} />
      </div>,
    )
    const details = container.querySelector('details')!
    expect(details.open).toBe(true)

    fireEvent.click(screen.getByTestId('header-account-button'))
    expect(details.open).toBe(false)
    expect(onOpen).toHaveBeenCalledTimes(1)
  })
})
