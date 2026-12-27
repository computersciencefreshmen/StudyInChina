'use client'

import { useSyncExternalStore } from 'react'
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { measurementDisabled, publicMeasurement } from '@/lib/growth/privacy'

const subscribe = () => () => {}
const disabledOnServer = () => true

export function PrivacyAnalytics() {
  const disabled = useSyncExternalStore(subscribe, measurementDisabled, disabledOnServer)
  if (disabled) return null
  return <>
    <Analytics beforeSend={publicMeasurement} />
    <SpeedInsights beforeSend={publicMeasurement} />
  </>
}
