'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import type { LaunchLocale } from '@/i18n/config'
import { trackGrowth } from '@/lib/growth/client'

export function GrowthTracker({ locale }: { locale: LaunchLocale }) {
  const pathname = usePathname()

  useEffect(() => {
    const [, lang, section, item, extra] = pathname.split('/')
    if (lang !== locale) return
    if (section !== 'cases' || !item || extra) {
      if (section === 'cases' && !item) trackGrowth('cases_view', { locale })
      else if (section === 'pricing' && !item) trackGrowth('pricing_view', { locale })
      else if (section === 'contact' && !item) trackGrowth('contact_view', { locale })
      else if (section === 'match' && !item) trackGrowth('match_view', { locale })
      else if (section === 'universities' && item && !extra) trackGrowth('university_view', { locale })
      else if (section === 'scholarships' && item && !extra) trackGrowth('scholarship_view', { locale })
      else if (section === 'programs' && item && !extra) trackGrowth('program_view', { locale })
      else trackGrowth('visit', { locale })
      function follow(event: MouseEvent) {
        if (!(event.target instanceof Element)) return
        const name = event.target.closest<HTMLAnchorElement>('a[data-growth-event]')?.dataset.growthEvent
        if (name === 'school_match_click' || name === 'official_open') trackGrowth(name)
        else if (section === 'collections' && (name === 'collection_case_click' || name === 'collection_match_click'
          || (name === 'csc_export_click' && item === 'csc-2027-deadlines'))) trackGrowth(name)
      }
      document.addEventListener('click', follow, true)
      return () => document.removeEventListener('click', follow, true)
    }

    // The article may arrive after the layout when Next streams the page.
    // Use only its published identifier, never a query parameter or a 404 path.
    const article = () => Array.from(document.querySelectorAll<HTMLElement>('article[data-case-slug]'))
      .find(node => node.dataset.caseSlug === item)
    function viewCase() {
      const caseSlug = article()?.dataset.caseSlug
      if (!caseSlug) return false
      trackGrowth('case_view', { locale, caseSlug })
      return true
    }

    let observer: MutationObserver | undefined
    if (!viewCase()) {
      trackGrowth('visit', { locale })
      observer = new MutationObserver(() => { if (viewCase()) observer?.disconnect() })
      observer.observe(document.body, { childList: true, subtree: true })
    }

    function handleLink(event: MouseEvent) {
      if (!(event.target instanceof Element)) return
      const link = event.target.closest<HTMLAnchorElement>('a[data-growth-event]')
      const name = link?.dataset.growthEvent
      if (!link || (name !== 'case_match_click' && name !== 'source_open')) return
      const caseSlug = article()?.dataset.caseSlug
      if (caseSlug) trackGrowth(name, { locale, caseSlug })
    }
    document.addEventListener('click', handleLink, true)
    return () => {
      document.removeEventListener('click', handleLink, true)
      observer?.disconnect()
    }
  }, [locale, pathname])

  return null
}
