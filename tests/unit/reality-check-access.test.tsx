import { fireEvent, render, screen } from '@testing-library/react'
import { expect, it, vi } from 'vitest'
import { RealityCheckCard } from '@/components/features/RealityCheckCard'
import { publicRealityCheck } from '@/components/features/public-reality-check'
import type { RealityCheckSummary } from '@/lib/data/types'

const refresh = vi.hoisted(() => vi.fn())
vi.mock('next/navigation', () => ({ useRouter: () => ({ refresh }) }))
vi.mock('@/components/features/PaywallPricingDrawer', () => ({
  PaywallPricingDrawer: ({ onRequireOtp, onEntitlementChanged }: {
    onRequireOtp: () => void
    onEntitlementChanged: (ent: { tier: string; status: string }) => void
  }) => <>
    <button onClick={onRequireOtp}>Sign in</button>
    <button onClick={() => onEntitlementChanged({ tier: 'tier2_season', status: 'expired' })}>Expired</button>
    <button onClick={() => onEntitlementChanged({ tier: 'tier2_season', status: 'active' })}>Activated</button>
  </>,
}))
vi.mock('@/components/features/InlineOtpModal', () => ({
  InlineOtpModal: ({ onAuthenticated }: { onAuthenticated: () => void }) =>
    <button onClick={onAuthenticated}>Verified</button>,
}))

const summary: RealityCheckSummary = {
  entityType: 'city', slug: 'example',
  monthlyLivingCostCny: { min: 1000, max: 2000, breakdown: { en: 'Room and board' } },
  dormReality: { rating: 3, offCampusRisk: false, summary: { en: 'Shared rooms' } },
  englishClassroomScore: 4, headlineWatchOut: { en: 'Public note' },
  tier2Insights: {
    dormBookingWindow: { en: 'Private window' }, supervisorOutreachNorms: { en: 'Private contact' },
    scholarshipRenewalTrap: { en: 'Private renewal' }, adminBottlenecks: { en: 'Private advice' },
  },
  communitySourcesCount: 3, updatedAt: '2026-12-01',
}

it('sends only public fields and waits for server access after authentication or payment', () => {
  const limited = publicRealityCheck(summary)
  expect(limited).not.toHaveProperty('tier2Insights')
  expect(JSON.stringify(limited)).not.toContain('Private')
  const view = render(<RealityCheckCard locale="en" summary={limited} />)
  expect(screen.getByText('Public note')).toBeVisible()
  fireEvent.click(screen.getByTestId('reality-check-unlock-cta'))
  fireEvent.click(screen.getByText('Expired'))
  expect(refresh).not.toHaveBeenCalled()
  fireEvent.click(screen.getByText('Sign in'))
  fireEvent.click(screen.getByText('Verified'))
  expect(refresh).toHaveBeenCalledTimes(1)
  fireEvent.click(screen.getByText('Activated'))
  expect(refresh).toHaveBeenCalledTimes(2)
  expect(screen.getByTestId('reality-check-tier2-locked')).toBeVisible()
  view.rerender(<RealityCheckCard locale="en" summary={limited} isTier2Unlocked />)
  expect(screen.getByTestId('reality-check-tier2-locked')).toBeVisible()
  view.rerender(<RealityCheckCard locale="en" summary={summary} isTier2Unlocked />)
  expect(screen.getByText('Private window')).toBeVisible()
  view.rerender(<RealityCheckCard locale="en" summary={summary} />)
  expect(screen.queryByText('Private window')).toBeNull()
})
