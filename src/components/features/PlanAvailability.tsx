'use client'

import { createContext, useContext, type ReactNode } from 'react'
import Link from 'next/link'
import type { LaunchLocale } from '@/i18n/config'
import { planCopy, type PlanId } from '@/i18n/plan-interest'
import { trackGrowth } from '@/lib/growth/client'

const InquiryContext = createContext(false)

export function PlanAvailability({ inquiryOnly, children }: { inquiryOnly: boolean; children: ReactNode }) {
  return <InquiryContext.Provider value={inquiryOnly}>{children}</InquiryContext.Provider>
}

export function useInquiryOnly() {
  return useContext(InquiryContext)
}

export function PlanInquiry({ locale, plan, onOpen }: { locale: LaunchLocale; plan: PlanId; onOpen?: () => void }) {
  return <Link
    className={`atlas-button atlas-button--${plan === 'single' ? 'secondary' : 'primary'} atlas-button--medium`}
    href={`/${locale}/contact?plan=${plan}#plan-inquiry`}
    prefetch={false}
    data-testid={'plan-inquiry-' + plan}
    onClick={() => {
      trackGrowth(plan === 'single' ? 'single_interest' : 'season_interest', { locale })
      onOpen?.()
    }}
  >{planCopy[locale][plan]} →</Link>
}
