'use client'

import { Suspense, useEffect } from 'react'
import Link from 'next/link'
import { usePathname, useSearchParams } from 'next/navigation'
import { SiteHeader } from '@/components/layout'
import { CraftBrandMark } from '@/components/ui/CraftBrandMark'
import { useFavorites } from '@/components/features/useFavorites'
import { cx } from '@/components/ui/cx'
import { isBetaLocale, localeNames, localizeNavigationHref, publicLocales, type LaunchLocale } from '@/i18n/config'
import { getMessages } from '@/i18n/messages'
import { matchNavCopy } from '@/i18n/cv-match-entry'
import { betaContentFallbackNotice } from '@/i18n/navigation-experience'
import { ThemePreference } from '@/components/ui/ThemePreference'
import { followedSiteUpdates, getSiteNotificationCopy } from '@/lib/site-notifications'
import { useSiteNotifications } from '@/components/features/useSiteNotifications'

function ShortlistLink({ href, label, active }: { href: string; label: string; active: boolean }) {
  const { favorites, ready } = useFavorites()
  const count = ready ? favorites.length : 0

  return (
    <Link
      className={cx('atlas-site-header__shortlist', active && 'is-active')}
      href={href}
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
      className={cx('atlas-site-header__shortlist', active && 'is-active')}
      href={`/${locale}/match`}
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
  return <Link className={cx('atlas-site-header__shortlist', active && 'is-active')} href={`/${locale}/notifications`} aria-label={count > 0 ? `${navLabel} (${count})` : navLabel} aria-current={active ? 'page' : undefined}>
    <span aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16" fill="none"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
    <span>{navLabel}</span>{count > 0 ? <strong aria-label={`${count}`}>{count}</strong> : null}
  </Link>
}

function HeaderContent({
  locale,
  pathname,
  searchParams,
}: {
  locale: LaunchLocale
  pathname: string
  searchParams: URLSearchParams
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
  const routeSegment = pathname.split('/')[2]
  const showsCatalogData = ['universities', 'programs', 'scholarships', 'cities']
    .includes(routeSegment || '')

  return <>
    <SiteHeader
      locale={locale}
      homeHref={`/${locale}`}
      brandName={messages.brand}
      brandMark={<CraftBrandMark />}
      brandTagline={messages.shell.brandTagline}
      navLabel={messages.shell.navLabel}
      languageLabel={messages.common.language}
      mobileMenuLabel={messages.shell.mobileMenuLabel}
      skipLinkLabel={messages.shell.skipLinkLabel}
      navItems={nav.map(([segment, label]) => ({
        label,
        href: segment ? `/${locale}/${segment}` : `/${locale}`,
        active: segment ? pathname.startsWith(`/${locale}/${segment}`) : pathname === `/${locale}`,
      }))}
      languages={publicLocales.map((code) => ({
        code,
        label: localeNames[code],
        href: localizeNavigationHref(pathname, searchParams, code),
        active: code === locale,
      }))}
      actions={<><MatchLink locale={locale} active={pathname.startsWith(`/${locale}/match`)} /><NotificationLink locale={locale} active={pathname.startsWith(`/${locale}/notifications`)} /><ShortlistLink href={favoritesHref} label={messages.nav.favorites} active={favoritesActive} /><ThemePreference locale={locale} compact defaultTheme="craft" /></>}
    />
    {isBetaLocale(locale) && showsCatalogData ? (
      <div className="atlas-container" role="note">
        <p className="notice">{betaContentFallbackNotice(locale)}</p>
      </div>
    ) : null}
  </>
}

function QueryAwareHeader({ locale, pathname }: { locale: LaunchLocale; pathname: string }) {
  const searchParams = useSearchParams()
  return <HeaderContent locale={locale} pathname={pathname} searchParams={new URLSearchParams(searchParams.toString())} />
}

export function AppHeader({ locale }: { locale: LaunchLocale }) {
  const pathname = usePathname()
  useSiteNotifications(true)

  useEffect(() => {
    document.cookie = `studycn-locale=${locale}; Path=/; Max-Age=31536000; SameSite=Lax`
  }, [locale])

  useEffect(() => {
    document.querySelectorAll('details.atlas-site-header__mobile-menu[open]').forEach(el => {
      el.removeAttribute('open')
    })
  }, [pathname])

  return <Suspense fallback={<HeaderContent locale={locale} pathname={pathname} searchParams={new URLSearchParams()} />}>
    <QueryAwareHeader locale={locale} pathname={pathname} />
  </Suspense>
}
