export const NATIVE_APP_UA_TOKEN = 'StudyInChinaAtlasApp'
export const NATIVE_CHROME_UA_TOKEN = 'StudyInChinaAtlasNativeNav'

export type NativePlatform = 'web' | 'android' | 'ios'

interface CapacitorBridgePlugins {
  App?: {
    addListener?: (
      eventName: 'backButton' | 'appUrlOpen',
      cb: (data: { canGoBack?: boolean; url?: string }) => void,
    ) => Promise<{ remove: () => Promise<void> }>
    exitApp?: () => Promise<void>
  }
  Browser?: {
    open?: (options: { url: string; presentationStyle?: 'fullscreen' | 'popover' }) => Promise<void>
  }
  Haptics?: {
    selectionChanged?: () => Promise<void>
    impact?: (options: { style: 'LIGHT' | 'MEDIUM' | 'HEAVY' }) => Promise<void>
  }
  Share?: {
    share?: (options: { title?: string; text?: string; url?: string; dialogTitle?: string }) => Promise<void>
  }
  LocalNotifications?: {
    checkPermissions?: () => Promise<{ display: string }>
    requestPermissions?: () => Promise<{ display: string }>
    schedule?: (options: {
      notifications: Array<{
        id: number
        title: string
        body: string
        schedule: { at: Date }
        extra?: Record<string, string>
      }>
    }) => Promise<void>
  }
}

interface CapacitorRuntime {
  isNativePlatform?: () => boolean
  getPlatform?: () => string
  Plugins?: CapacitorBridgePlugins
}

declare global {
  interface Window {
    Capacitor?: CapacitorRuntime
    AtlasNativeTheme?: {
      setTheme?: (isNight: boolean) => void
    }
  }
}

export function isNativeAppShell(): boolean {
  if (typeof window === 'undefined') return false
  try {
    if (window.Capacitor?.isNativePlatform?.() === true) return true
    if (document.documentElement?.dataset.nativeApp === 'true') return true
    const ua = typeof navigator !== 'undefined' ? navigator.userAgent || '' : ''
    return ua.includes(NATIVE_APP_UA_TOKEN)
  } catch {
    return false
  }
}

export function hasNativeBottomChrome(): boolean {
  if (typeof window === 'undefined') return false
  try {
    if (document.documentElement?.dataset.nativeChrome === 'true') return true
    const ua = typeof navigator !== 'undefined' ? navigator.userAgent || '' : ''
    return ua.includes(NATIVE_CHROME_UA_TOKEN)
  } catch {
    return false
  }
}

export function getNativePlatform(): NativePlatform {
  if (!isNativeAppShell()) return 'web'
  const platform = window.Capacitor?.getPlatform?.()?.toLowerCase()
  if (platform === 'android' || platform === 'ios') return platform
  const ua = typeof navigator !== 'undefined' ? navigator.userAgent || '' : ''
  if (/android/i.test(ua)) return 'android'
  if (/iphone|ipad|ipod|ios/i.test(ua)) return 'ios'
  return 'web'
}

export function shouldHideExternalWebCheckout(): boolean {
  return isNativeAppShell() && process.env.NEXT_PUBLIC_NATIVE_IAP_ENABLED !== 'true'
}

export async function triggerHapticSelection(): Promise<void> {
  if (!isNativeAppShell()) return
  try {
    const haptics = window.Capacitor?.Plugins?.Haptics
    if (haptics?.selectionChanged) {
      await haptics.selectionChanged()
      return
    }
    if (haptics?.impact) {
      await haptics.impact({ style: 'LIGHT' })
      return
    }
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      navigator.vibrate(8)
    }
  } catch {
    // Non-fatal: haptic feedback is optional.
  }
}

export async function nativeShare(payload: { title: string; text?: string; url: string }): Promise<boolean> {
  try {
    const sharePlugin = window.Capacitor?.Plugins?.Share
    if (isNativeAppShell() && sharePlugin?.share) {
      await sharePlugin.share(payload)
      return true
    }
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      await navigator.share(payload)
      return true
    }
    return false
  } catch {
    return false
  }
}

export async function openExternalOfficialUrl(url: string): Promise<void> {
  try {
    const parsed = new URL(url, window.location.origin)
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return
    const browserPlugin = window.Capacitor?.Plugins?.Browser
    if (isNativeAppShell() && browserPlugin?.open) {
      await browserPlugin.open({ url: parsed.toString() })
      return
    }
    window.open(parsed.toString(), '_blank', 'noopener,noreferrer')
  } catch {
    // Ignore malformed URLs.
  }
}

export async function scheduleLocalDeadlineReminder(payload: {
  id: number
  title: string
  body: string
  atIso: string
  url?: string
}): Promise<boolean> {
  if (!isNativeAppShell()) return false
  try {
    const plugin = window.Capacitor?.Plugins?.LocalNotifications
    if (!plugin?.schedule) return false
    const status = await plugin.checkPermissions?.()
    if (status?.display !== 'granted') {
      const requested = await plugin.requestPermissions?.()
      if (requested?.display !== 'granted') return false
    }
    const at = new Date(payload.atIso)
    if (Number.isNaN(at.getTime()) || at.getTime() <= Date.now()) return false
    await plugin.schedule({
      notifications: [
        {
          id: Math.abs(Math.trunc(payload.id)) || 1,
          title: payload.title,
          body: payload.body,
          schedule: { at },
          ...(payload.url ? { extra: { url: payload.url } } : {}),
        },
      ],
    })
    return true
  } catch {
    return false
  }
}
