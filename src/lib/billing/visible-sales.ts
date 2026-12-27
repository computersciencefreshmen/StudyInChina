import 'server-only'

import { cache } from 'react'
import type { LaunchLocale } from '@/i18n/config'
import { getTodayDate } from '@/lib/data/freshness'
import { evaluationOnSale, salesMode } from './availability'

// Public offers, assistant feeds and the admin panel should describe what can
// actually be delivered. Reading a feed must never open or depend on checkout.
export const visibleSalesMode = cache(async (locale: LaunchLocale = 'en', today = getTodayDate()) => {
  const mode = salesMode()
  if (mode !== 'live') return mode
  try {
    const { getEvaluationCatalog } = await import('./evaluation-catalog')
    const { byCycle } = await getEvaluationCatalog(locale, today)
    if (evaluationOnSale(mode, byCycle.size)) return mode
  } catch {
    // Keep the public directory and existing entitlements usable during outages.
  }
  return 'inquiry' as const
})
