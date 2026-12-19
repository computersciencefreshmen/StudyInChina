'use client'

import { useState, type ReactNode } from 'react'
import type { LaunchLocale } from '@/i18n/config'

const filterToggleLabels: Record<LaunchLocale, string> = {
  en: 'Filters',
  zh: '筛选',
  ru: 'Фильтры',
  de: 'Filter',
  fr: 'Filtres',
  es: 'Filtros',
}

export function filterDrawerLabel(locale: LaunchLocale): string {
  return filterToggleLabels[locale]
}

export type CollapsibleFilterDrawerProps = {
  drawerId: string
  locale: LaunchLocale
  activeFilterCount: number
  searchRow: ReactNode
  children: ReactNode
  searchRowClassName?: string
  toggleClassName?: string
  drawerClassName?: string
}

/**
 * Keeps the search row visible on one line on mobile while collapsing
 * secondary dropdown filters behind an accessible toggle until expanded.
 */
export function CollapsibleFilterDrawer({
  drawerId,
  locale,
  activeFilterCount,
  searchRow,
  children,
  searchRowClassName,
  toggleClassName,
  drawerClassName,
}: CollapsibleFilterDrawerProps) {
  const [open, setOpen] = useState(false)
  const label = filterDrawerLabel(locale)

  return (
    <>
      <div className={searchRowClassName}>
        {searchRow}
        <button
          type="button"
          className={toggleClassName}
          aria-expanded={open}
          aria-controls={drawerId}
          data-testid="mobile-filter-toggle"
          data-active-count={activeFilterCount}
          onClick={() => setOpen((current) => !current)}
        >
          <svg
            viewBox="0 0 16 16"
            width="15"
            height="15"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M2 4h12M4.5 8h7M6.5 12h3"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
            />
          </svg>
          <span>{activeFilterCount > 0 ? `${label} (${activeFilterCount})` : label}</span>
        </button>
      </div>
      <div
        id={drawerId}
        className={drawerClassName}
        data-open={open ? 'true' : 'false'}
        data-testid="collapsible-filter-drawer"
      >
        {children}
      </div>
    </>
  )
}
