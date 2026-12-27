import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import CasePage from '@/app/[locale]/cases/[slug]/page'
import { indexedLocales } from '@/i18n/config'
import { applicationCases } from '@/lib/cases/catalog'

const medicine = 'mbbs-tuition-xian-zhejiang-2027'
const accounting = 'jiangsu-accounting-first-year-cost'

async function show(slug: string, locale = 'en') {
  const { container } = render(await CasePage({ params: Promise.resolve({ locale, slug }), searchParams: Promise.resolve({}) }))
  return container
}

function figures() {
  return [...document.querySelectorAll('#case-budget dd')].map(item => item.textContent)
}

describe('case budget estimates', () => {
  it('compares annual computer science tuition without including one-off fees or leaking the amount', async () => {
    const page = await show('computer-science-bachelor-tuition-cjlu-npu-2027')
    expect(figures()).toEqual(['2,000', '5,000', '20,000'])
    const action = () => screen.queryByRole('link', { name: /Use this tuition limit/i })
    expect(action()).toHaveTextContent('20,000 CNY')
    expect(action()!.getAttribute('href')).not.toMatch(/budget=|20000/)
    fireEvent.change(screen.getByRole('textbox'), { target: { value: '25000' } })
    expect(figures()).toEqual(['7,000', '0', '25,000'])
    expect(page.querySelector('#case-budget')).toHaveTextContent('Exact budget')
    fireEvent.change(screen.getByRole('textbox'), { target: { value: '0' } })
    expect(action()).toBeNull()
    fireEvent.change(screen.getByRole('textbox'), { target: { value: 'invalid' } })
    expect(action()).toBeNull()
  })

  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['Date'] })
    vi.setSystemTime(new Date('2026-12-27T00:00:00Z'))
  })
  afterEach(() => { vi.useRealTimers() })

  it('limits the medical estimate to Xi’an tuition and housing, with evidence for each amount', async () => {
    const page = await show(medicine)
    expect(figures()).toEqual(['68,000', '3,000', '57,000'])
    expect(screen.getByText('Shortfall')).toBeVisible()
    expect(screen.getByText('Zhejiang tuition 68,000')).toHaveAttribute('href', '#cost-fact-3')
    expect(screen.getByText(/Housing costs extra/)).toBeVisible()
    fireEvent.change(screen.getByRole('combobox'), { target: { value: 'high' } })
    expect(figures()).toEqual(['79,000', '14,000', '46,000'])
    expect(screen.getByText('Housing 19,000')).toHaveAttribute('href', '#cost-fact-2')
    fireEvent.change(screen.getByRole('textbox'), { target: { value: '80,000' } })
    expect(figures()).toEqual(['79,000', '1,000', '61,000'])
    expect(screen.getByText('Left over')).toBeVisible()
    fireEvent.click(screen.getByRole('button', { name: 'Reset' }))
    expect(figures()).toEqual(['68,000', '3,000', '57,000'])
    expect(screen.getByRole('combobox')).toHaveValue('low')
    expect(page.querySelector('#case-total-budget')).toHaveValue('65000')
  })

  it('applies a confirmed discount only to the Jiangsu bill and keeps the Match URL free of budget data', async () => {
    const page = await show(accounting, 'zh')
    const match = page.querySelector('[data-growth-event="case_match_click"]')!
    const url = match.getAttribute('href')
    expect(url).not.toMatch(/budget|30000|10325/)
    expect(figures()).toEqual(['41,675', '11,675', '10,325'])
    const box = screen.getByRole('checkbox')
    expect(box).not.toBeChecked()
    fireEvent.click(box)
    expect(figures()).toEqual(['21,675', '8,325', '10,325'])
    expect(screen.getByText('减免 20,000')).toHaveAttribute('href', '#cost-fact-4')
    fireEvent.change(screen.getByRole('textbox'), { target: { value: '21 675' } })
    expect(figures()).toEqual(['21,675', '0', '2,000'])
    expect(screen.getByText('收支相抵')).toBeVisible()
    expect(match).toHaveAttribute('href', url)
    fireEvent.click(screen.getByRole('button', { name: '重置' }))
    expect(box).not.toBeChecked()
    expect(figures()).toEqual(['41,675', '11,675', '10,325'])
  })

  it('does not retain stale results or suggest negative tuition on invalid or small amounts', async () => {
    await show(accounting)
    const input = screen.getByRole('textbox')
    for (const value of ['', '-1', '1,23', '0.5', '1e4', '1000000000']) {
      fireEvent.change(input, { target: { value } })
      expect(input).toHaveAttribute('aria-invalid', 'true')
      expect(figures()).toEqual([])
    }
    fireEvent.change(input, { target: { value: '1000' } })
    expect(figures()).toEqual(['41,675', '40,675', '0'])
  })

  it.each(indexedLocales)('links estimates to the correct source rows in %s', async locale => {
    for (const entry of applicationCases.filter(item => item.budget)) {
      const page = await show(entry.slug, locale)
      const links = page.querySelectorAll('#case-budget a')
      expect(links.length).toBeGreaterThanOrEqual(3)
      for (const link of links) {
        const row = page.querySelector(link.getAttribute('href')!)
        expect(row?.querySelector('a')).toHaveAttribute('data-growth-event', 'source_open')
      }
      expect(page.querySelector('#case-budget [data-growth-event]')).toBeNull()
      cleanup()
    }
  })

  it('omits the planner on unrelated and past examples', async () => {
    const language = applicationCases.find(item => item.topic === 'language')!
    expect((await show(language.slug)).querySelector('#case-budget')).toBeNull()
    vi.setSystemTime(new Date('2028-01-05T00:00:00Z'))
    expect((await show(medicine)).querySelector('#case-budget')).toBeNull()
  })
})
