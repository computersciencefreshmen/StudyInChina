import fs from 'node:fs'
import path from 'node:path'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { act, render, screen, waitFor } from '@testing-library/react'
import { MobileAppShellBridge } from '@/components/layout/MobileAppShellBridge'
import { MobileBottomNav } from '@/components/layout/MobileBottomNav'
import { PaywallPricingDrawer } from '@/components/features/PaywallPricingDrawer'
import { RealityCheckCard } from '@/components/features/RealityCheckCard'
import { OfflineViewTools } from '@/components/features/OfflinePrograms'
import { HomeValuePartnerStrip, NativeCheckoutHide, NativeCompanionPricingNotice } from '@/components/features/NativeComplianceGuards'
import AccountDeletionPage from '@/app/[locale]/account-deletion/page'
import LocaleErrorPage from '@/app/[locale]/error'
import manifest from '@/app/manifest'
import { THEME_INIT_SCRIPT, getSiteThemeLabel, siteThemes, syncNativeTheme } from '@/lib/site-themes'
import { getSiteNotificationCopy } from '@/lib/site-notifications'
import { GET as compareGet } from '@/app/api/v1/programs/compare/route'
import {
  NATIVE_APP_UA_TOKEN,
  NATIVE_CHROME_UA_TOKEN,
  getNativePlatform,
  hasNativeBottomChrome,
  isNativeAppShell,
  shouldHideExternalWebCheckout,
} from '@/lib/mobile/native-bridge'

const pushMock = vi.fn()

vi.mock('next/navigation', () => ({
  usePathname: () => '/en/match',
  useRouter: () => ({ push: pushMock }),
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
    pushMock.mockClear()
    delete document.documentElement.dataset.nativeApp
    delete document.documentElement.dataset.nativePlatform
    delete document.documentElement.dataset.nativeChrome
    delete document.documentElement.dataset.theme
    delete window.Capacitor
    delete window.AtlasNativeTheme
    delete process.env.NEXT_PUBLIC_NATIVE_IAP_ENABLED
  })

  afterEach(() => {
    vi.useRealTimers()
    vi.restoreAllMocks()
    vi.unstubAllGlobals()
    if (origNavigatorDescriptor) {
      Object.defineProperty(window, 'navigator', origNavigatorDescriptor)
    }
    delete document.documentElement.dataset.nativeApp
    delete document.documentElement.dataset.nativePlatform
    delete document.documentElement.dataset.nativeChrome
    delete document.documentElement.dataset.theme
    delete window.Capacitor
    delete window.AtlasNativeTheme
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
    expect(screen.queryByTestId('anti-agency-banner')).not.toBeInTheDocument()
    expect(document.body.textContent).not.toContain('$29')
  })

  it('localizes paywall-native-signin-cta across all 6 locales inside native shell', async () => {
    setUserAgent(`Mozilla/5.0 ${NATIVE_APP_UA_TOKEN}/1.0 (Capacitor)`)
    const expectedLabels = [
      ['en', 'Sign in to sync account'],
      ['zh', '登录同步已购权益'],
      ['ru', 'Войти для синхронизации'],
      ['de', 'Anmelden zum Synchronisieren'],
      ['fr', 'Se connecter pour synchroniser'],
      ['es', 'Iniciar sesión para sincronizar'],
    ] as const

    for (const [locale, expected] of expectedLabels) {
      vi.mocked(globalThis.fetch).mockClear()
      const { unmount } = render(
        <PaywallPricingDrawer open locale={locale} onClose={() => {}} onRequireOtp={() => {}} />,
      )
      await waitFor(() => expect(globalThis.fetch).toHaveBeenCalled())
      expect(screen.getByTestId('paywall-native-signin-cta')).toHaveTextContent(expected)
      expect(screen.queryByTestId('anti-agency-banner')).not.toBeInTheDocument()
      unmount()
    }
  })

  it('suppresses pricing links, $29 RealityCheck CTA, /pricing checkout cards, and PWA prompt inside native shell', () => {
    const sampleSummary = {
      entityType: 'university' as const,
      slug: 'tsinghua-university',
      monthlyLivingCostCny: { min: 2500, max: 4200, breakdown: { en: 'Dorm + meals' } },
      dormReality: { rating: 4 as const, summary: { en: 'Single/double rooms' }, offCampusRisk: false },
      englishClassroomScore: 4 as const,
      headlineWatchOut: { en: 'Early deadlines' },
      tier2Insights: {
        dormBookingWindow: { en: 'June' },
        supervisorOutreachNorms: { en: 'Email early' },
        scholarshipRenewalTrap: { en: 'Annual GPA check' },
        adminBottlenecks: { en: 'Apostille' },
      },
      communitySourcesCount: 12,
      updatedAt: '2026-12-01',
    }
    const valueStrip = {
      title: 'Zero Commission',
      body: 'Start at $9.90',
      pricingCta: 'See $0 vs. $9.90 / $29 packs',
      partnersCta: 'For Universities',
    }

    // Web mode preserves pricing strip, $29 CTA, checkout block, and PWA prompt
    const webReality = render(<RealityCheckCard locale="en" summary={sampleSummary} />)
    expect(screen.getByTestId('reality-check-unlock-cta')).toHaveTextContent('$29')
    webReality.unmount()

    const webStrip = render(<HomeValuePartnerStrip locale="en" valueStrip={valueStrip} />)
    expect(screen.getByText(/See \$0 vs\. \$9\.90 \/ \$29 packs/)).toBeInTheDocument()
    webStrip.unmount()

    const webPwa = render(<OfflineViewTools locale="en" />)
    expect(screen.getByRole('button', { name: 'Add to Home Screen' })).toBeInTheDocument()
    webPwa.unmount()

    // Native mode hides pricing links, $29 CTA, checkout block, and PWA prompt
    setUserAgent(`Mozilla/5.0 ${NATIVE_APP_UA_TOKEN}/1.1 ${NATIVE_CHROME_UA_TOKEN} (Capacitor)`)

    const nativeReality = render(<RealityCheckCard locale="en" summary={sampleSummary} />)
    expect(screen.queryByTestId('reality-check-unlock-cta')).not.toBeInTheDocument()
    expect(screen.getByTestId('reality-check-tier2-locked').textContent).not.toContain('$29')
    nativeReality.unmount()

    const nativeStrip = render(<HomeValuePartnerStrip locale="en" valueStrip={valueStrip} />)
    expect(screen.queryByText(/See \$0 vs\. \$9\.90 \/ \$29 packs/)).not.toBeInTheDocument()
    expect(nativeStrip.container.querySelector('a[href$="/pricing"]')).toBeNull()
    expect(nativeStrip.container.textContent).not.toContain('$9.90')
    nativeStrip.unmount()

    const nativePricing = render(
      <>
        <NativeCompanionPricingNotice locale="en" />
        <NativeCheckoutHide>
          <span data-testid="paid-checkout-card">$29 Season Pass</span>
        </NativeCheckoutHide>
      </>,
    )
    expect(screen.getByTestId('pricing-native-companion')).toBeInTheDocument()
    expect(screen.queryByTestId('paid-checkout-card')).not.toBeInTheDocument()
    nativePricing.unmount()

    const nativePwa = render(<OfflineViewTools locale="en" />)
    expect(screen.queryByRole('button', { name: 'Add to Home Screen' })).not.toBeInTheDocument()
    nativePwa.unmount()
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

  it('mounts and unmounts MobileAppShellBridge cleanly with synchronous Capacitor JSExport listener handles', async () => {
    type AppEventName = 'backButton' | 'appUrlOpen'
    type AppPayload = { canGoBack?: boolean; url?: string }
    type AppCallback = (data: AppPayload) => void
    type CapacitorAppPlugin = NonNullable<NonNullable<NonNullable<Window['Capacitor']>['Plugins']>['App']>

    setUserAgent(
      `Mozilla/5.0 (Linux; Android 15) ${NATIVE_APP_UA_TOKEN}/1.1 ${NATIVE_CHROME_UA_TOKEN} (Capacitor)`,
    )

    const listeners: Partial<Record<AppEventName, AppCallback>> = {}
    const removeSpies: Array<ReturnType<typeof vi.fn<() => Promise<void>>>> = []
    const exitAppMock = vi.fn(() => undefined)
    const addListenerMock = vi.fn((eventName: AppEventName, cb: AppCallback) => {
      listeners[eventName] = cb
      const remove = vi.fn(() => Promise.resolve())
      removeSpies.push(remove)
      // Replicate Capacitor Android JSExport/native-bridge.js: synchronous { remove }, NO .then method
      return { remove }
    })

    window.Capacitor = {
      isNativePlatform: () => true,
      getPlatform: () => 'android',
      Plugins: {
        App: {
          addListener: addListenerMock,
          exitApp: exitAppMock,
        } as unknown as CapacitorAppPlugin,
      },
    }

    const { unmount } = render(<MobileAppShellBridge />)

    expect(document.documentElement.dataset.nativeApp).toBe('true')
    expect(document.documentElement.dataset.nativePlatform).toBe('android')
    expect(document.documentElement.dataset.nativeChrome).toBe('true')
    expect(addListenerMock).toHaveBeenCalledTimes(2)
    expect(listeners.backButton).toBeTypeOf('function')
    expect(listeners.appUrlOpen).toBeTypeOf('function')

    // Verify backButton callback safely handles both exitApp (returning undefined) and history.back()
    expect(() => listeners.backButton?.({ canGoBack: false })).not.toThrow()
    expect(exitAppMock).toHaveBeenCalledTimes(1)

    const historyBackSpy = vi.spyOn(window.history, 'back').mockImplementation(() => {})
    const originalHistoryLength = window.history.length
    if (originalHistoryLength <= 1) {
      window.history.pushState({}, '', '/en/programs')
    }
    expect(() => listeners.backButton?.({ canGoBack: true })).not.toThrow()
    expect(historyBackSpy).toHaveBeenCalledTimes(1)

    // Verify appUrlOpen callback navigates internal Atlas URLs and ignores external/malformed URLs
    expect(() =>
      listeners.appUrlOpen?.({ url: 'https://studyinchinaatlas.com/en/programs?degree=master#top' }),
    ).not.toThrow()
    expect(pushMock).toHaveBeenCalledWith('/en/programs?degree=master#top')

    pushMock.mockClear()
    expect(() => listeners.appUrlOpen?.({ url: 'https://evil.example.com/phish' })).not.toThrow()
    expect(() => listeners.appUrlOpen?.({ url: 'not-a-valid-url' })).not.toThrow()
    expect(() => listeners.appUrlOpen?.({ url: '' })).not.toThrow()
    expect(pushMock).not.toHaveBeenCalled()

    await act(async () => {
      await Promise.resolve()
    })

    expect(() => unmount()).not.toThrow()
    expect(removeSpies).toHaveLength(2)
    for (const removeSpy of removeSpies) {
      expect(removeSpy).toHaveBeenCalledTimes(1)
    }
  })

  it('handles async Promise addListener handles across unmount after and before resolution', async () => {
    type AppEventName = 'backButton' | 'appUrlOpen'
    type AppPayload = { canGoBack?: boolean; url?: string }
    type AppCallback = (data: AppPayload) => void
    type ListenerHandle = { remove: () => Promise<void> }
    type CapacitorAppPlugin = NonNullable<NonNullable<NonNullable<Window['Capacitor']>['Plugins']>['App']>

    setUserAgent(
      `Mozilla/5.0 (Linux; Android 15) ${NATIVE_APP_UA_TOKEN}/1.1 ${NATIVE_CHROME_UA_TOKEN} (Capacitor)`,
    )

    // Case 1: resolves before unmount
    const resolvedRemoveSpies: Array<ReturnType<typeof vi.fn<() => Promise<void>>>> = []
    const resolvedListeners: Partial<Record<AppEventName, AppCallback>> = {}
    window.Capacitor = {
      isNativePlatform: () => true,
      getPlatform: () => 'android',
      Plugins: {
        App: {
          addListener: vi.fn((eventName: AppEventName, cb: AppCallback) => {
            resolvedListeners[eventName] = cb
            const remove = vi.fn(() => Promise.resolve())
            resolvedRemoveSpies.push(remove)
            return Promise.resolve({ remove })
          }),
          exitApp: vi.fn(() => Promise.resolve()),
        } as unknown as CapacitorAppPlugin,
      },
    }

    const firstMount = render(<MobileAppShellBridge />)
    await act(async () => {
      await Promise.resolve()
    })

    expect(document.documentElement.dataset.nativeApp).toBe('true')
    expect(document.documentElement.dataset.nativeChrome).toBe('true')
    expect(() =>
      resolvedListeners.appUrlOpen?.({ url: 'https://www.studyinchinaatlas.com/zh/match' }),
    ).not.toThrow()
    expect(pushMock).toHaveBeenCalledWith('/zh/match')

    expect(() => firstMount.unmount()).not.toThrow()
    for (const removeSpy of resolvedRemoveSpies) {
      expect(removeSpy).toHaveBeenCalledTimes(1)
    }

    // Case 2: unmounts BEFORE addListener Promises resolve (must not throw or leak unhandled rejections)
    delete document.documentElement.dataset.nativeApp
    delete document.documentElement.dataset.nativeChrome

    const deferredResolvers: Array<(handle: ListenerHandle) => void> = []
    const lateRemoveSpies: Array<ReturnType<typeof vi.fn<() => void>>> = []

    window.Capacitor = {
      isNativePlatform: () => true,
      getPlatform: () => 'android',
      Plugins: {
        App: {
          addListener: vi.fn(
            () =>
              new Promise<ListenerHandle>((resolve) => {
                deferredResolvers.push(resolve)
              }),
          ),
          exitApp: vi.fn(() => Promise.resolve()),
        } as unknown as CapacitorAppPlugin,
      },
    }

    const secondMount = render(<MobileAppShellBridge />)
    expect(deferredResolvers).toHaveLength(2)
    expect(() => secondMount.unmount()).not.toThrow()

    await act(async () => {
      for (const resolve of deferredResolvers) {
        // Also verify synchronous non-Promise remove() return value does not throw on .catch
        const remove = vi.fn(() => undefined)
        lateRemoveSpies.push(remove)
        resolve({ remove } as unknown as ListenerHandle)
      }
      await Promise.resolve()
    })

    expect(lateRemoveSpies).toHaveLength(2)
    for (const removeSpy of lateRemoveSpies) {
      expect(removeSpy).toHaveBeenCalledTimes(1)
    }
  })

  it('sets pre-hydration nativeApp and nativeChrome dataset flags synchronously in THEME_INIT_SCRIPT only for native shell UAs', () => {
    const runThemeInitScript = () => {
      new Function(THEME_INIT_SCRIPT)()
    }

    // 1. Native Android shell with native bottom navigation chrome
    setUserAgent(
      `Mozilla/5.0 (Linux; Android 15) ${NATIVE_APP_UA_TOKEN}/1.1 ${NATIVE_CHROME_UA_TOKEN} (Capacitor)`,
    )
    window.localStorage.setItem('studycn-theme', 'jade')

    expect(() => runThemeInitScript()).not.toThrow()
    expect(document.documentElement.dataset.theme).toBe('jade')
    expect(document.documentElement.dataset.nativeApp).toBe('true')
    expect(document.documentElement.dataset.nativeChrome).toBe('true')

    // 2. Native shell without StudyInChinaAtlasNativeNav token (e.g. iOS or legacy shell)
    delete document.documentElement.dataset.nativeApp
    delete document.documentElement.dataset.nativeChrome
    setUserAgent(`Mozilla/5.0 (iPhone; CPU iPhone OS 18_0) ${NATIVE_APP_UA_TOKEN}/1.1 (Capacitor)`)

    expect(() => runThemeInitScript()).not.toThrow()
    expect(document.documentElement.dataset.nativeApp).toBe('true')
    expect(document.documentElement.dataset.nativeChrome).toBeUndefined()

    // 3. Normal desktop browser UA must NOT set nativeApp or nativeChrome
    delete document.documentElement.dataset.nativeApp
    delete document.documentElement.dataset.nativeChrome
    setUserAgent(
      'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
    )

    expect(() => runThemeInitScript()).not.toThrow()
    expect(document.documentElement.dataset.nativeApp).toBeUndefined()
    expect(document.documentElement.dataset.nativeChrome).toBeUndefined()
  })

  it('syncs native Android theme via window.AtlasNativeTheme?.setTheme?.(isNight) without failing on web', () => {
    // Web without AtlasNativeTheme must never throw
    expect(() => syncNativeTheme('night')).not.toThrow()

    const setThemeMock = vi.fn()
    window.AtlasNativeTheme = { setTheme: setThemeMock }
    setUserAgent(
      `Mozilla/5.0 (Linux; Android 15) ${NATIVE_APP_UA_TOKEN}/1.1 ${NATIVE_CHROME_UA_TOKEN} (Capacitor)`,
    )
    window.localStorage.setItem('studycn-theme', 'night')

    new Function(THEME_INIT_SCRIPT)()
    expect(setThemeMock).toHaveBeenCalledWith(true)

    setThemeMock.mockClear()
    const { unmount } = render(<MobileAppShellBridge />)
    expect(setThemeMock).toHaveBeenCalledWith(true)

    act(() => {
      document.documentElement.dataset.theme = 'craft'
      window.dispatchEvent(new Event('studycn-theme-changed'))
    })
    expect(setThemeMock).toHaveBeenLastCalledWith(false)

    act(() => {
      document.documentElement.dataset.theme = 'night'
      window.dispatchEvent(new Event('studycn-theme-changed'))
    })
    expect(setThemeMock).toHaveBeenLastCalledWith(true)
    unmount()
  })

  it('localizes notifications and theme names for de/fr/es and resolves Tsinghua unified program in compare API', async () => {
    expect(getSiteNotificationCopy('de').nav).toBe('Aktualisierungen')
    expect(getSiteNotificationCopy('fr').nav).toBe('Mises à jour')
    expect(getSiteNotificationCopy('es').nav).toBe('Actualizaciones')
    expect(getSiteNotificationCopy('de').fallback).toBe('')
    expect(getSiteNotificationCopy('fr').fallback).toBe('')
    expect(getSiteNotificationCopy('es').fallback).toBe('')

    const nightTheme = siteThemes.find((t) => t.id === 'night')!
    expect(getSiteThemeLabel(nightTheme, 'ru')).not.toBe(nightTheme.english)
    expect(getSiteThemeLabel(nightTheme, 'de')).not.toBe(nightTheme.english)
    expect(getSiteThemeLabel(nightTheme, 'fr')).not.toBe(nightTheme.english)
    expect(getSiteThemeLabel(nightTheme, 'es')).not.toBe(nightTheme.english)

    // This program was reviewed on Oct 13, with evidence expiring Nov 12.
    // Test its active unified fallback and its later withdrawal separately.
    vi.useFakeTimers({ toFake: ['Date'] })
    vi.setSystemTime(new Date('2026-10-28T04:00:00Z'))
    const response = await compareGet(
      new Request(
        'https://studyinchinaatlas.com/api/v1/programs/compare?view=all&ids=program-tsinghua-sigs-085600-03-master&locale=en',
      ),
    )
    expect(response.status).toBe(200)
    const body = (await response.json()) as {
      data: {
        items: Array<{ program: { id: string; name: { en?: string } } }>
        missingIds: string[]
      }
    }
    expect(body.data.missingIds).toEqual([])
    expect(body.data.items.some((item) => item.program.id === 'program-tsinghua-sigs-085600-03-master')).toBe(true)
    vi.setSystemTime(new Date('2026-12-27T04:00:00Z'))
    const expired = await compareGet(new Request(
      'https://studyinchinaatlas.com/api/v1/programs/compare?view=all&ids=program-tsinghua-sigs-085600-03-master&locale=en',
    ))
    expect((await expired.json()).data).toMatchObject({
      items: [], missingIds: ['program-tsinghua-sigs-085600-03-master'],
    })
  }, 20_000)
})
