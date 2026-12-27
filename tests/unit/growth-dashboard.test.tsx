import { fireEvent, render, screen, waitFor, within } from '@testing-library/react'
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

  it('explains landing-specific checks while keeping direct inquiries independent of matching', async () => {
    const sample = {
      visits: 30, attempts: 25, successful: 22, results: 22, verified: 6, verifiedShortlists: 5,
      verifiedChecks: 4, inquiries: 4, interest: 3, interestInquiries: 1, lost: 0,
    }
    const conversion = { all: sample, landing: [{ label: 'program', counts: sample }] }
    vi.stubGlobal('fetch', vi.fn(async () => Response.json({ ...report, conversion })))
    render(<GrowthDashboard titles={{}} />)
    const review = within(await screen.findByRole('region', { name: '首次落地类型诊断' }))
    expect(review.getByText('项目详情 · 30 次')).toBeVisible()
    expect(review.getByText(/16 次有结果但未记录已核验匹配/)).toBeVisible()
    expect(review.getByText(/选择咨询的 3 次中有 2 次未收到套餐留言/)).toBeVisible()
    fireEvent.change(screen.getByLabelText('查看转化阶段'), { target: { value: '价格与咨询' } })
    expect(review.getByText(/已核验且收藏或比较 5/)).toBeVisible()
  })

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

  it('shows same-session numerators, no invented rates for zero denominators, and first-touch filters', async () => {
    const sample = {
      visits: 7, attempts: 3, successful: 2, results: 2, verified: 1, noResults: 1, matchErrors: 0,
      verifiedShortlists: 1, verifiedChecks: 1, verifiedInquiries: 0,
      prices: 2, inquiries: 1, priceInquiries: 1, contacts: 1, starts: 0, priceStarts: 0,
      ready: 0, converted: 0, paid: 0,
    }
    const conversion = {
      all: sample, landing: [{ label: 'university', counts: sample }], medium: [{ label: 'ai', counts: sample }],
    }
    vi.stubGlobal('fetch', vi.fn(async () => Response.json({ ...report, conversion })))
    render(<GrowthDashboard titles={{}} />)
    await screen.findByRole('rowheader', { name: '院校详情' })
    expect(screen.getAllByText('66.7%')).toHaveLength(2)
    expect(screen.getAllByText('2 / 3')).toHaveLength(2)
    expect(screen.getByText(/全站有 1 次访问获得已核验匹配/)).toBeInTheDocument()
    const phase = screen.getByLabelText('查看转化阶段')
    expect(screen.getByRole('columnheader', { name: '收藏或比较 / 有已核验项目' })).toBeInTheDocument()
    fireEvent.change(phase, { target: { value: '价格与咨询' } })
    expect(screen.getByRole('columnheader', { name: '套餐咨询 / 访问' })).toBeInTheDocument()
    fireEvent.change(phase, { target: { value: '结账与付款' } })
    expect(screen.getByRole('columnheader', { name: '正式付款 / 访问' })).toBeInTheDocument()
    expect(screen.getAllByText('—').length).toBeGreaterThan(1)
    expect(screen.queryByText('套餐咨询 / 访问')).toBeNull()
    fireEvent.change(phase, { target: { value: '全部阶段' } })
    expect(screen.getByRole('columnheader', { name: '套餐咨询 / 访问' })).toBeInTheDocument()
    expect(screen.queryByText(/NaN|Infinity/)).toBeNull()
    fireEvent.change(screen.getByLabelText('转化率分组'), { target: { value: 'medium' } })
    expect(screen.getByRole('rowheader', { name: 'ai' })).toBeInTheDocument()
  })

  it('displays a login link instead of an empty report on authentication failure', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => new Response(null, { status: 401 })))
    render(<GrowthDashboard titles={{}} />)
    expect(await screen.findByRole('alert')).toHaveTextContent('登录管理员工作台')
    expect(screen.queryByRole('table')).toBeNull()
    expect(screen.queryByText('导出转化汇总 JSON')).toBeNull()
  })

  it('compares like-for-like entry cases and downloads aggregate metrics for the selected two weeks', async () => {
    const sample = { visits: 5, attempts: 3, results: 2, verified: 2, verifiedShortlists: 1, verifiedChecks: 0,
      prices: 0, inquiries: 0, paid: 0, replyEmail: 'private@example.com', purchase_test: 2 }
    const conversion = { all: sample, landing: [], source: [{ label: 'reddit', counts: sample }],
      firstCase: [{ label: 'reddit/en/organic_social/npu_phd', counts: sample }] }
    const body = { ...report, since: '2026-12-10T00:00:00Z', sessionId: 'private', conversion }
    const fetchReport = vi.fn(async () => Response.json(body))
    vi.stubGlobal('fetch', fetchReport)
    const create = vi.fn(() => 'blob:test')
    vi.stubGlobal('URL', class extends URL { static createObjectURL = create; static revokeObjectURL() {} })
    const urls: string[] = []
    const click = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(function (this: HTMLAnchorElement) {
      urls.push(this.download)
    })
    try {
      render(<GrowthDashboard titles={{}} />)
      await screen.findByText('导出转化汇总 JSON')
      fireEvent.change(screen.getByLabelText('统计区间'), { target: { value: '14' } })
      await screen.findByText('导出转化汇总 JSON')
      expect(fetchReport).toHaveBeenLastCalledWith('/api/admin/growth?days=14', expect.anything())
      fireEvent.change(screen.getByLabelText('转化率分组'), { target: { value: 'firstCase' } })
      fireEvent.change(screen.getByLabelText('查看转化阶段'), { target: { value: '获客效果' } })
      expect(screen.getByRole('rowheader', { name: /reddit · en · organic_social · npu-english/ })).toBeInTheDocument()
      expect(screen.getAllByText('40.0%')).toHaveLength(2)
      expect(screen.getAllByText('20.0%')).toHaveLength(2)
      fireEvent.click(screen.getByText('导出转化汇总 JSON'))
      expect(urls).toEqual(['atlas-growth-14d-2026-12-24.json'])
      expect(create).toHaveBeenCalledWith(expect.any(Blob))
    } finally {
      click.mockRestore()
    }
  })

  it('separates inquiry mode from live sales and exposes first-touch pages without personal data', async () => {
    const sample = { visits: 2, messages: 1, received: 1, inquiries: 1 }
    const conversion = { all: sample, landing: [], channelPage: [{ label: 'google/npu', counts: sample }] }
    const readiness = { sales: 'inquiry', delivery: { email: false, inbox: true, limiter: true, challenge: 'configured' } }
    vi.stubGlobal('fetch', vi.fn(async () => Response.json({ ...report, conversion, readiness })))
    render(<GrowthDashboard titles={{}} />)
    await screen.findByText('当前仅接受咨询')
    expect(screen.getByText(/目前没有邮件提醒/)).toBeInTheDocument()
    fireEvent.change(screen.getByLabelText('转化率分组'), { target: { value: 'channelPage' } })
    expect(screen.getByRole('rowheader', { name: /google · universities\/northwestern-polytechnical-university/ })).toBeInTheDocument()
    expect(screen.queryByText(/NaN|Infinity/)).toBeNull()
  })
})
