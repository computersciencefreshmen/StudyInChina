import { isPublicLocale } from '@/i18n/config'

// The signal must be checked before loading optional scripts and again when an
// event is sent. Account, payment and application logic never depend on this.
export function measurementDisabled() {
  if (typeof window === 'undefined') return true
  try {
    const privacy = navigator as Navigator & { globalPrivacyControl?: boolean }
    return Boolean(privacy.globalPrivacyControl || privacy.doNotTrack === '1' || privacy.doNotTrack === 'yes'
      || (window as Window & { doNotTrack?: string }).doNotTrack === '1')
  } catch {
    return true
  }
}

const publicPages = new Set([
  'cases', 'cities', 'collections', 'countries', 'double-first-class', 'guides', 'match', 'pricing',
  'programs', 'scholarships', 'tools', 'universities', 'partners', 'updates', 'about', 'contact',
  'privacy', 'data-policy', 'refund', 'terms', 'disclaimer', 'visual-media',
])

export function publicMeasurement<T extends { url: string; route?: string }>(event: T): T | null {
  if (measurementDisabled()) return null
  try {
    const url = new URL(event.url, window.location.origin)
    const [, locale, section, detail] = url.pathname.split('/')
    if (url.origin !== window.location.origin || !isPublicLocale(locale) || (section && !publicPages.has(section))) return null
    // Discard arbitrary segments, user queries, form fragments and provider
    // return tokens. The host and category suffice for performance monitoring.
    const route = '/' + locale + (section ? '/' + section : '') + (detail ? '/detail' : '')
    return { ...event, url: url.origin + route, ...(event.route !== undefined ? { route } : {}) }
  } catch {
    return null
  }
}
