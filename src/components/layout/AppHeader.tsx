'use client'

import { Suspense, useCallback, useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname, useSearchParams } from 'next/navigation'
import { visibleCatalogPath } from '@/lib/catalog/public-routes'
import { SiteHeader } from '@/components/layout'
import { LanguageSwitcher, type LanguageOption } from '@/components/ui/LanguageSwitcher'
import { CraftBrandMark } from '@/components/ui/CraftBrandMark'
import { useFavorites } from '@/components/features/useFavorites'
import { cx } from '@/components/ui/cx'
import { isBetaLocale, localeNames, localizeNavigationHref, publicLocales, type LaunchLocale } from '@/i18n/config'
import { getMessages } from '@/i18n/messages'
import { hasCountryTranslation } from '@/lib/countries/locales'
import { matchNavCopy } from '@/i18n/cv-match-entry'
import { betaContentFallbackNotice } from '@/i18n/navigation-experience'
import { ThemePreference } from '@/components/ui/ThemePreference'
import { followedSiteUpdates, getSiteNotificationCopy } from '@/lib/site-notifications'
import { useSiteNotifications } from '@/components/features/useSiteNotifications'
import { HeaderAccountModal, HeaderAccountTrigger } from './HeaderAccountControl'

function ShortlistLink({ href, label, active }: { href: string; label: string; active: boolean }) {
  const { favorites, ready } = useFavorites()
  const count = ready ? favorites.length : 0

  return (
    <Link
      prefetch={false}
      className={cx('atlas-site-header__shortlist', active && 'is-active')}
      data-header-action="saved"
      href={href}
      title={count > 0 ? `${label} (${count})` : label}
      aria-label={count > 0 ? `${label} (${count})` : label}
      aria-current={active ? 'page' : undefined}
    >
      <span aria-hidden="true">☆</span>
      <span>{label}</span>
      {count > 0 ? <strong aria-label={`${count}`}>{count}</strong> : null}
    </Link>
  )
}

function MatchLink({ locale, active }: { locale: LaunchLocale; active: boolean }) {
  const nav = matchNavCopy(locale)
  return (
    <Link
      prefetch={false}
      className={cx('atlas-site-header__shortlist', active && 'is-active')}
      data-header-action="match"
      href={`/${locale}/match`}
      title={nav.navLabel}
      aria-label={nav.navLabel}
      aria-current={active ? 'page' : undefined}
    >
      <span aria-hidden="true">✦</span>
      <span>{nav.navPill}</span>
    </Link>
  )
}

function NotificationLink({ locale, active }: { locale: LaunchLocale; active: boolean }) {
  const { follows, events, readIds, now, ready } = useSiteNotifications()
  const navLabel = getSiteNotificationCopy(locale).nav
  const count = ready ? followedSiteUpdates(follows, events).filter(event => event.publishedAt >= now - 30 * 86_400_000 && !readIds.includes(event.eventId)).length : 0
  return <Link prefetch={false} className={cx('atlas-site-header__shortlist', active && 'is-active')} data-header-action="updates" href={`/${locale}/notifications`} title={count > 0 ? `${navLabel} (${count})` : navLabel} aria-label={count > 0 ? `${navLabel} (${count})` : navLabel} aria-current={active ? 'page' : undefined}>
    <span aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16" fill="none"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
    <span>{navLabel}</span>{count > 0 ? <strong aria-label={`${count}`}>{count}</strong> : null}
  </Link>
}

// Only language links depend on the query. Keep the rest of the header
// mounted when Next hydrates a prerendered page with the actual URL.
function QueryAwareLanguages({ options, compact, label }: {
  options: (params: URLSearchParams) => LanguageOption[]
  compact: boolean
  label: string
}) {
  const params = useSearchParams()
  return <LanguageSwitcher languages={options(params)} compact={compact} label={label} />
}

function HeaderContent({
  locale,
  pathname,
  signedIn,
  onOpenAccount,
}: {
  locale: LaunchLocale
  pathname: string
  signedIn: boolean
  onOpenAccount: () => void
}) {
  const messages = getMessages(locale)
  const nav = [
    ['', messages.nav.home],
    ['universities', messages.nav.universities],
    ['programs', messages.nav.programs],
    ['scholarships', messages.nav.scholarships],
    ['cities', messages.nav.cities],
    ['guides', messages.nav.guides],
  ] as const
  const favoritesHref = `/${locale}/favorites`
  const favoritesActive = pathname.startsWith(favoritesHref)
  const [, , routeSegment, slug] = pathname.split('/')
  const availableLanguages = publicLocales.filter(code => {
    if (routeSegment === 'countries' && slug) return hasCountryTranslation(slug, code)
    return routeSegment !== 'cases' || !isBetaLocale(code)
  })
  const showsCatalogData = ['universities', 'programs', 'scholarships', 'cities']
    .includes(routeSegment || '')
  const options = (params: URLSearchParams) => availableLanguages.map(code => ({
    code,
    label: localeNames[code],
    href: localizeNavigationHref(pathname, params, code),
    active: code === locale,
  }))

  return <>
    <SiteHeader
      locale={locale}
      homeHref={`/${locale}`}
      brandName={messages.brand}
      brandMark={<CraftBrandMark />}
      brandTagline={messages.shell.brandTagline}
      navLabel={messages.shell.navLabel}
      languageLabel={messages.shell.languageLabel}
      mobileMenuLabel={messages.shell.mobileMenuLabel}
      skipLinkLabel={messages.shell.skipLinkLabel}
      navItems={nav.map(([segment, label]) => ({
        label,
        href: segment ? `/${locale}/${segment}` : `/${locale}`,
        active: segment ? pathname.startsWith(`/${locale}/${segment}`) : pathname === `/${locale}`,
      }))}
      languages={(compact, label) => (
        <Suspense fallback={<LanguageSwitcher languages={options(new URLSearchParams())} compact={compact} label={label} />}>
          <QueryAwareLanguages options={options} compact={compact} label={label} />
        </Suspense>
      )}
      actions={
        <>
          <MatchLink locale={locale} active={pathname.startsWith(`/${locale}/match`)} />
          <NotificationLink locale={locale} active={pathname.startsWith(`/${locale}/notifications`)} />
          <ShortlistLink href={favoritesHref} label={messages.nav.favorites} active={favoritesActive} />
          <HeaderAccountTrigger locale={locale} signedIn={signedIn} onOpen={onOpenAccount} />
          <ThemePreference locale={locale} compact defaultTheme="craft" />
        </>
      }
    />
    {isBetaLocale(locale) && showsCatalogData ? (
      <div className="atlas-container" role="note">
        <p className="notice">{betaContentFallbackNotice(locale)}</p>
      </div>
    ) : null}
  </>
}

export function AppHeader({ locale }: { locale: LaunchLocale }) {
  const pathname = visibleCatalogPath(usePathname())
  const [signedIn, setSignedIn] = useState(false)
  const [accountModalOpen, setAccountModalOpen] = useState(false)
  useSiteNotifications(true)

  useEffect(() => {
    document.cookie = `studycn-locale=${locale}; Path=/; Max-Age=31536000; SameSite=Lax`
  }, [locale])

  useEffect(() => {
    document.querySelectorAll('details.atlas-site-header__mobile-menu[open]').forEach(el => {
      el.removeAttribute('open')
    })
  }, [pathname])

  useEffect(() => {
    const handleSessionChanged = (event: Event) => {
      const detail = (event as CustomEvent<{ authenticated?: boolean }>).detail
      if (detail && typeof detail.authenticated === 'boolean') {
        setSignedIn(detail.authenticated)
        return
      }
      if (typeof fetch !== 'function') return
      void fetch('/api/student/session', { cache: 'no-store' })
        .then(res => (res.ok ? res.json() : null))
        .then((data: { authenticated?: boolean } | null) => {
          if (data && typeof data.authenticated === 'boolean') {
            setSignedIn(data.authenticated)
          }
        })
        .catch(() => undefined)
    }

    window.addEventListener('studycn:student-session-changed', handleSessionChanged)
    return () => window.removeEventListener('studycn:student-session-changed', handleSessionChanged)
  }, [])

  const handleOpenAccount = useCallback(() => setAccountModalOpen(true), [])
  const handleCloseAccount = useCallback(() => setAccountModalOpen(false), [])
  const handleSessionChange = useCallback((authenticated: boolean) => setSignedIn(authenticated), [])

  return (
    <>
      <HeaderContent
        locale={locale}
        pathname={pathname}
        signedIn={signedIn}
        onOpenAccount={handleOpenAccount}
      />
      <HeaderAccountModal
        open={accountModalOpen}
        locale={locale}
        onClose={handleCloseAccount}
        onSessionChange={handleSessionChange}
      />
    </>
  )
}
