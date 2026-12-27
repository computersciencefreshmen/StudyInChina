import { beforeEach, describe, expect, it, vi } from 'vitest'
import { visibleSalesMode } from '@/lib/billing/visible-sales'

const policy = vi.hoisted(() => ({ mode: vi.fn(), load: vi.fn() }))
vi.mock('@/lib/billing/availability', async original => ({
  ...await original<typeof import('@/lib/billing/availability')>(), salesMode: policy.mode,
}))
vi.mock('@/lib/billing/evaluation-catalog', () => ({ getEvaluationCatalog: policy.load }))

describe('delivery and public sales visibility', () => {
  beforeEach(() => vi.resetAllMocks())
  it('shows real offers only when at least one concrete cycle can be delivered', async () => {
    policy.mode.mockReturnValue('live')
    policy.load.mockResolvedValueOnce({ byCycle: new Map() }).mockRejectedValueOnce(new Error('offline'))
      .mockResolvedValueOnce({ byCycle: new Map([['valid', {}]]) })
    expect(await visibleSalesMode()).toBe('inquiry')
    expect(await visibleSalesMode()).toBe('inquiry')
    expect(await visibleSalesMode('zh', '2026-12-27')).toBe('live')
    expect(policy.load).toHaveBeenLastCalledWith('zh', '2026-12-27')
  })
  it('does not change an inquiry-only or test deployment into a real offer', async () => {
    policy.mode.mockReturnValueOnce('preview').mockReturnValueOnce('inquiry')
    expect(await visibleSalesMode()).toBe('preview')
    expect(await visibleSalesMode()).toBe('inquiry')
    expect(policy.load).not.toHaveBeenCalled()
  })
})
