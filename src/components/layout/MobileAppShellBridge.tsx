'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import {
  getNativePlatform,
  hasNativeBottomChrome,
  isNativeAppShell,
  openExternalOfficialUrl,
} from '@/lib/mobile/native-bridge'
import { syncNativeTheme } from '@/lib/site-themes'

const INTERNAL_HOSTS = new Set(['studyinchinaatlas.com', 'www.studyinchinaatlas.com'])

export function MobileAppShellBridge() {
  const router = useRouter()

  useEffect(() => {
    if (!isNativeAppShell()) return

    const root = document.documentElement
    root.dataset.nativeApp = 'true'
    root.dataset.nativePlatform = getNativePlatform()
    if (hasNativeBottomChrome()) {
      root.dataset.nativeChrome = 'true'
    }
    syncNativeTheme(root.dataset.theme)

    const onThemeChanged = () => {
      syncNativeTheme(document.documentElement.dataset.theme)
    }
    const onThemeStorage = (event: StorageEvent) => {
      if (event.key === 'studycn-theme') {
        syncNativeTheme(event.newValue ?? document.documentElement.dataset.theme)
      }
    }
    window.addEventListener('studycn-theme-changed', onThemeChanged)
    window.addEventListener('storage', onThemeStorage)
    const themeObserver = typeof MutationObserver !== 'undefined'
      ? new MutationObserver(() => syncNativeTheme(document.documentElement.dataset.theme))
      : null
    themeObserver?.observe(root, { attributes: true, attributeFilter: ['data-theme'] })

    const appPlugin = window.Capacitor?.Plugins?.App
    type ListenerHandle = { remove?: () => unknown }
    type MaybeListenerHandle = Promise<ListenerHandle> | ListenerHandle | undefined

    let isMounted = true
    let backHandle: ListenerHandle | undefined
    let urlHandle: ListenerHandle | undefined

    const removeHandleSafely = (handle: ListenerHandle | undefined) => {
      if (!handle?.remove) return
      try {
        void Promise.resolve(handle.remove()).catch(() => {})
      } catch {
        // Non-fatal: bridge cleanup must never throw.
      }
    }

    const registerListener = (
      register: () => MaybeListenerHandle,
      assign: (handle: ListenerHandle) => void,
    ) => {
      try {
        const maybeHandle = register()
        if (!maybeHandle) return
        void Promise.resolve(maybeHandle)
          .then((handle) => {
            if (!handle) return
            if (!isMounted) {
              removeHandleSafely(handle)
              return
            }
            assign(handle)
          })
          .catch(() => {})
      } catch {
        // Non-fatal: bridge listener registration must never crash layout hydration.
      }
    }

    if (appPlugin?.addListener) {
      const addListener = appPlugin.addListener.bind(appPlugin)

      registerListener(
        () =>
          addListener('backButton', ({ canGoBack }) => {
            if (canGoBack && window.history.length > 1) {
              window.history.back()
              return
            }
            try {
              void Promise.resolve(appPlugin.exitApp?.()).catch(() => {})
            } catch {
              // Non-fatal: exitApp bridge call must never throw.
            }
          }),
        (handle) => {
          backHandle = handle
        },
      )

      registerListener(
        () =>
          addListener('appUrlOpen', ({ url }) => {
            if (!url) return
            try {
              const parsed = new URL(url)
              if (INTERNAL_HOSTS.has(parsed.hostname.toLowerCase())) {
                router.push(`${parsed.pathname}${parsed.search}${parsed.hash}`)
              }
            } catch {
              // Ignore malformed deep-link payloads.
            }
          }),
        (handle) => {
          urlHandle = handle
        },
      )
    }

    const handleExternalClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      const target = event.target instanceof Element ? event.target.closest('a[href]') : null
      if (!(target instanceof HTMLAnchorElement)) return
      const href = target.getAttribute('href')
      if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:')) return

      let parsed: URL
      try {
        parsed = new URL(href, window.location.origin)
      } catch {
        return
      }
      if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return
      const isSameOrigin = parsed.origin === window.location.origin
      const isAtlasDomain = INTERNAL_HOSTS.has(parsed.hostname.toLowerCase())
      if (isSameOrigin || isAtlasDomain) return

      event.preventDefault()
      void openExternalOfficialUrl(parsed.toString())
    }

    document.addEventListener('click', handleExternalClick)
    return () => {
      isMounted = false
      window.removeEventListener('studycn-theme-changed', onThemeChanged)
      window.removeEventListener('storage', onThemeStorage)
      themeObserver?.disconnect()
      document.removeEventListener('click', handleExternalClick)
      removeHandleSafely(backHandle)
      removeHandleSafely(urlHandle)
    }
  }, [router])

  return null
}
