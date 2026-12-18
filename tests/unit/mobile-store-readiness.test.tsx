import fs from 'node:fs'
import path from 'node:path'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import { MobileBottomNav } from '@/components/layout/MobileBottomNav'
import { PaywallPricingDrawer } from '@/components/features/PaywallPricingDrawer'
import AccountDeletionPage from '@/app/[locale]/account-deletion/page'
import LocaleErrorPage from '@/app/[locale]/error'
import manifest from '@/app/manifest'
import {
  NATIVE_APP_UA_TOKEN,
  NATIVE_CHROME_UA_TOKEN,
  getNativePlatform,
  hasNativeBottomChrome,
  isNativeAppShell,
  shouldHideExternalWebCheckout,
} from '@/lib/mobile/native-bridge'

vi.mock('next/navigation', () => ({
  usePathname: () => '/en/match',
  useRouter: () => ({ push: vi.fn() }),
  notFound: () => {
    throw new Error('NEXT_NOT_FOUND')
  },
}))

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

describe('Mobile store readiness & compliance', () => {
  beforeEach(() => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({
          authenticated: false,
          entitlement: null,
          upgradeQuote: null,
          slotsRemainingThisWeek: 5,
        }),
      }),
    )
    delete document.documentElement.dataset.nativeApp
    delete document.documentElement.dataset.nativeChrome
    delete window.Capacitor
    delete process.env.NEXT_PUBLIC_NATIVE_IAP_ENABLED
  })

  afterEach(() => {
    vi.unstubAllGlobals()
    if (origNavigatorDescriptor) {
      Object.defineProperty(window, 'navigator', origNavigatorDescriptor)
    }
    delete document.documentElement.dataset.nativeApp
    delete document.documentElement.dataset.nativeChrome
    delete window.Capacitor
    delete process.env.NEXT_PUBLIC_NATIVE_IAP_ENABLED
  })

  it('detects native shell and hides external web checkout unless native IAP is enabled', () => {
    expect(isNativeAppShell()).toBe(false)
    expect(getNativePlatform()).toBe('web')
    expect(shouldHideExternalWebCheckout()).toBe(false)

    setUserAgent(`Mozilla/5.0 (Linux; Android 15) ${NATIVE_APP_UA_TOKEN}/1.0 (Capacitor)`)
    expect(isNativeAppShell()).toBe(true)
    expect(getNativePlatform()).toBe('android')
    expect(shouldHideExternalWebCheckout()).toBe(true)

    process.env.NEXT_PUBLIC_NATIVE_IAP_ENABLED = 'true'
    expect(shouldHideExternalWebCheckout()).toBe(false)

    delete process.env.NEXT_PUBLIC_NATIVE_IAP_ENABLED
    window.Capacitor = {
      isNativePlatform: () => true,
      getPlatform: () => 'ios',
    }
    expect(getNativePlatform()).toBe('ios')
    expect(shouldHideExternalWebCheckout()).toBe(true)
  })

  it('renders 5-tab MobileBottomNav for English and Chinese locales', () => {
    const { unmount } = render(<MobileBottomNav locale="en" />)
    const nav = screen.getByTestId('mobile-bottom-nav')
    expect(nav.querySelectorAll('a')).toHaveLength(5)
    expect(nav).toHaveTextContent('Home')
    expect(nav).toHaveTextContent('Match')
    unmount()

    render(<MobileBottomNav locale="zh" />)
    expect(screen.getByTestId('mobile-bottom-nav')).toHaveTextContent('首页')
  })

  it('hides external payment CTAs in PaywallPricingDrawer when running inside native shell', async () => {
    const { unmount } = render(
      <PaywallPricingDrawer open locale="en" onClose={() => {}} />,
    )
    await waitFor(() => expect(globalThis.fetch).toHaveBeenCalled())
    expect(screen.getByTestId('paywall-tier1-card')).toBeInTheDocument()
    expect(screen.getByTestId('paywall-tier2-card')).toBeInTheDocument()
    expect(screen.queryByTestId('paywall-native-companion')).not.toBeInTheDocument()
    unmount()

    vi.mocked(globalThis.fetch).mockClear()
    setUserAgent(`Mozilla/5.0 ${NATIVE_APP_UA_TOKEN}/1.0 (Capacitor)`)
    render(
      <PaywallPricingDrawer open locale="en" onClose={() => {}} onRequireOtp={() => {}} />,
    )
    await waitFor(() => expect(globalThis.fetch).toHaveBeenCalled())
    expect(screen.getByTestId('paywall-native-companion')).toBeInTheDocument()
    expect(screen.queryByTestId('paywall-tier1-card')).not.toBeInTheDocument()
    expect(screen.queryByTestId('paywall-tier2-card')).not.toBeInTheDocument()
  })

  it('renders account deletion instructions for Play Store & App Store compliance', async () => {
    const el = await AccountDeletionPage({ params: Promise.resolve({ locale: 'en' }) })
    render(el)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/Account & Data Deletion/)
    expect(document.body.textContent).toContain('support@studyinchinaatlas.com')
  })

  it('exposes complete PWA manifest and valid deep-link well-known files', () => {
    const m = manifest()
    expect(m.start_url).toBe('/en')
    expect(m.display).toBe('standalone')
    expect(m.icons?.some((icon) => icon.purpose === 'maskable')).toBe(true)

    const root = process.cwd()
    const assetLinksRaw = fs.readFileSync(
      path.join(root, 'public', '.well-known', 'assetlinks.json'),
      'utf8',
    )
    const assetLinks = JSON.parse(assetLinksRaw) as Array<{
      target: { package_name: string; sha256_cert_fingerprints: string[] }
    }>
    expect(assetLinks[0]?.target.package_name).toBe('com.studyinchinaatlas.app')
    expect(assetLinks[0]?.target.sha256_cert_fingerprints[0]).toMatch(/^[A-F0-9]{2}(:[A-F0-9]{2}){31}$/)

    const aasaRaw = fs.readFileSync(
      path.join(root, 'public', '.well-known', 'apple-app-site-association'),
      'utf8',
    )
    const aasa = JSON.parse(aasaRaw) as { applinks: { details: Array<{ appIDs: string[] }> } }
    expect(aasa.applinks.details[0]?.appIDs[0]).toContain('com.studyinchinaatlas.app')
  })

  it('detects native Android bottom chrome token and renders branded error recovery', () => {
    expect(hasNativeBottomChrome()).toBe(false)
    setUserAgent(`Mozilla/5.0 ${NATIVE_APP_UA_TOKEN}/1.1 ${NATIVE_CHROME_UA_TOKEN} (Capacitor)`)
    expect(hasNativeBottomChrome()).toBe(true)

    const resetMock = vi.fn()
    render(<LocaleErrorPage error={new Error('Network glitch')} reset={resetMock} />)
    expect(screen.getByTestId('locale-error-recovery')).toBeInTheDocument()
    const retryBtn = screen.getByTestId('locale-error-retry')
    retryBtn.click()
    expect(resetMock).toHaveBeenCalledTimes(1)
  })
})
