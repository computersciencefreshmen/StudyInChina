import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { GrowthDashboard } from '@/app/admin/growth/GrowthDashboard'

const counts = { visit: 8, case_view: 4, case_activated: 1, purchase: 0, purchase_test: 1 }
const report = {
  totals: counts,
  since: '2026-12-01', until: '2026-12-24',
  bySource: [{ source: 'chatgpt', counts }],
  rows: [{ source: 'chatgpt', medium: 'ai', campaign: 'cases_2027', caseSlug: 'example', counts }],
}

describe('growth dashboard', () => {
  afterEach(() => { vi.unstubAllGlobals() })

  it('uses distinct case viewers as the denominator and keeps tests out of live payments', async () => {
    const fetchReport = vi.fn(async () => Response.json(report))
    vi.stubGlobal('fetch', fetchReport)
    render(<GrowthDashboard titles={{ example: '申请示例' }} />)
    await screen.findByText('chatgpt')
    expect(screen.getAllByText('25.0%')).toHaveLength(2)
    expect(screen.getByText('正式付款', { selector: 'dt' }).nextElementSibling).toHaveTextContent('0')
    expect(screen.getByText('测试付款', { selector: 'dt' }).nextElementSibling).toHaveTextContent('1')
    fireEvent.click(screen.getByText('按案例与活动'))
    expect(screen.getByRole('link', { name: '申请示例' })).toHaveAttribute('href', '/zh/cases/example')
    fireEvent.change(screen.getByLabelText('统计区间'), { target: { value: '7' } })
    await waitFor(() => expect(fetchReport).toHaveBeenLastCalledWith('/api/admin/growth?days=7', expect.objectContaining({ cache: 'no-store' })))
    await screen.findByText(/cases_2027/)
  })

  it('displays a login link instead of an empty report on authentication failure', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => new Response(null, { status: 401 })))
    render(<GrowthDashboard titles={{}} />)
    expect(await screen.findByRole('alert')).toHaveTextContent('登录管理员工作台')
    expect(screen.queryByRole('table')).toBeNull()
  })
})
