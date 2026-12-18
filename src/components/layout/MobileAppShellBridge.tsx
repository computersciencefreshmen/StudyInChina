'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import {
  getNativePlatform,
  hasNativeBottomChrome,
  isNativeAppShell,
  openExternalOfficialUrl,
} from '@/lib/mobile/native-bridge'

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

    const appPlugin = window.Capacitor?.Plugins?.App
    let backHandle: { remove: () => Promise<void> } | undefined
    let urlHandle: { remove: () => Promise<void> } | undefined

    if (appPlugin?.addListener) {
      void appPlugin
        .addListener('backButton', ({ canGoBack }) => {
          if (canGoBack && window.history.length > 1) {
            window.history.back()
            return
          }
          void appPlugin.exitApp?.()
        })
        .then((handle) => {
          backHandle = handle
        })
        .catch(() => {})

      void appPlugin
        .addListener('appUrlOpen', ({ url }) => {
          if (!url) return
          try {
            const parsed = new URL(url)
            if (INTERNAL_HOSTS.has(parsed.hostname.toLowerCase())) {
              router.push(`${parsed.pathname}${parsed.search}${parsed.hash}`)
            }
          } catch {
            // Ignore malformed deep-link payloads.
          }
        })
        .then((handle) => {
          urlHandle = handle
        })
        .catch(() => {})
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
      document.removeEventListener('click', handleExternalClick)
      void backHandle?.remove().catch(() => {})
      void urlHandle?.remove().catch(() => {})
    }
  }, [router])

  return null
}
