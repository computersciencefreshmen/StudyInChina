'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { visibleCatalogPath } from '@/lib/catalog/public-routes'
import { useFavorites } from '@/components/features/useFavorites'
import type { LaunchLocale } from '@/i18n/config'
import { triggerHapticSelection } from '@/lib/mobile/native-bridge'

interface MobileTabLabels {
  navAriaLabel: string
  home: string
  programs: string
  match: string
  csc: string
  saved: string
}

const LABELS: Record<LaunchLocale, MobileTabLabels> = {
  en: {
    navAriaLabel: 'Mobile primary navigation',
    home: 'Home',
    programs: 'Programs',
    match: 'Match',
    csc: 'CSC',
    saved: 'Saved',
  },
  zh: {
    navAriaLabel: '移动端主导航',
    home: '首页',
    programs: '项目',
    match: '匹配',
    csc: '奖学金',
    saved: '收藏',
  },
  ru: {
    navAriaLabel: 'Нижняя навигация',
    home: 'Главная',
    programs: 'Программы',
    match: 'Подбор',
    csc: 'CSC',
    saved: 'Избранное',
  },
  de: {
    navAriaLabel: 'Mobile Navigation',
    home: 'Start',
    programs: 'Studiengänge',
    match: 'Match',
    csc: 'CSC',
    saved: 'Gespeichert',
  },
  fr: {
    navAriaLabel: 'Navigation mobile',
    home: 'Accueil',
    programs: 'Programmes',
    match: 'Compatibilité',
    csc: 'CSC',
    saved: 'Favoris',
  },
  es: {
    navAriaLabel: 'Navegación móvil',
    home: 'Inicio',
    programs: 'Programas',
    match: 'Compatibilidad',
    csc: 'CSC',
    saved: 'Guardados',
  },
}

export function MobileBottomNav({ locale }: { locale: LaunchLocale }) {
  const pathname = visibleCatalogPath(usePathname() || `/${locale}`)
  const { favorites, ready } = useFavorites()
  const t = LABELS[locale] ?? LABELS.en

  const tabs = [
    { id: 'home', href: `/${locale}`, label: t.home, icon: '⌂', badge: 0, exact: true },
    { id: 'programs', href: `/${locale}/programs`, label: t.programs, icon: '◫', badge: 0, exact: false },
    { id: 'match', href: `/${locale}/match`, label: t.match, icon: '✦', badge: 0, exact: false },
    { id: 'csc', href: `/${locale}/collections/csc-2027-deadlines`, label: t.csc, icon: '◎', badge: 0, exact: false },
    { id: 'saved', href: `/${locale}/favorites`, label: t.saved, icon: '★', badge: ready ? favorites.length : 0, exact: false },
  ]

  return (
    <nav className="atlas-mobile-bottom-nav" aria-label={t.navAriaLabel} data-testid="mobile-bottom-nav">
      {tabs.map((tab) => {
        const isActive = tab.exact
          ? pathname === tab.href || pathname === `${tab.href}/`
          : pathname === tab.href || pathname.startsWith(`${tab.href}/`)
        return (
          <Link
            prefetch={false}
            key={tab.id}
            href={tab.href}
            aria-current={isActive ? 'page' : undefined}
            className={`atlas-mobile-bottom-nav__item${isActive ? ' is-active' : ''}`}
            onClick={() => {
              void triggerHapticSelection()
            }}
          >
            <span className="atlas-mobile-bottom-nav__icon" aria-hidden="true">
              {tab.icon}
              {tab.badge > 0 ? (
                <span className="atlas-mobile-bottom-nav__badge" data-testid="mobile-nav-saved-badge">
                  {tab.badge > 99 ? '99+' : tab.badge}
                </span>
              ) : null}
            </span>
            <span className="atlas-mobile-bottom-nav__label">{tab.label}</span>
          </Link>
        )
      })}
    </nav>
  )
}
