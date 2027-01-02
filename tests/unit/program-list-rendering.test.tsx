import { fireEvent, render, screen } from '@testing-library/react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it, vi } from 'vitest'
import { ProgramExplorerV2 } from '@/components/features/ProgramExplorerV2'
import { getMessages } from '@/i18n/messages'
import { FAVORITES_KEY } from '@/lib/favorites'
import { parseProgramCatalogFilters } from '@/lib/program-catalog'
import type { UnifiedProgramResult } from '@/lib/unified-programs'

vi.mock('@/lib/growth/client', () => ({ trackGrowth: vi.fn() }))
vi.mock('next/navigation', () => ({ useRouter: () => ({ push: vi.fn() }) }))

const revision = 'catalog-snapshot'
const result: UnifiedProgramResult = {
  filters: {
    ...parseProgramCatalogFilters({
      q: 'math', institution: 'second', city: 'beijing', page: '2', partialPage: '2', revision,
    }),
    paginationMode: 'offset',
  },
  items: [],
  total: 72, totalExact: true, page: 2, pageCount: 3, pageSize: 24,
  universityOptions: [
    { value: 'first', name: { en: 'First University', zh: '第一大学' } },
    { value: 'second', name: { en: 'Second University', zh: '第二大学' } },
  ],
  cityOptions: [{ value: 'beijing', name: { en: 'Beijing', zh: '北京' } }],
  partialItems: [{
    collected: {
      id: 'mathematics', name: 'Mathematics', schoolName: 'Second University', schoolId: 'second',
      provider: 'example', sourceId: 'math', status: 'extracted', sourceUrl: 'https://example.org/math',
      official: false, admissionYear: null, fields: { language: 'English' },
    },
    sources: [], languages: ['English'],
  }],
  partialTotal: 72, partialPage: 2, partialPageCount: 3, partialPageSize: 24, sourceConditionsUnknown: 72,
  revision,
}

describe('programme directory rendering', () => {
  it('renders localized native choices and a fresh GET search in the initial HTML', () => {
    const root = document.createElement('div')
    root.innerHTML = renderToStaticMarkup(
      <ProgramExplorerV2 result={result} locale="zh" messages={getMessages('zh')} today="2026-12-31" />,
    )
    const form = root.querySelector('form')!
    expect(form.getAttribute('action')).toBe('/zh/programs')
    expect(form.method).toBe('get')
    const values = new FormData(form)
    expect(values.get('institution')).toBe('second')
    expect(values.get('city')).toBe('beijing')
    expect(values.get('q')).toBe('math')
    for (const key of ['page', 'partialPage', 'revision', 'cursor', 'cursorHistory']) expect(values.has(key)).toBe(false)
    expect([...form.querySelectorAll('select[name="institution"] option')].map(option => option.textContent))
      .toEqual([getMessages('zh').common.all, '第一大学', '第二大学'])
    expect(form.querySelector('select[name="city"] option:checked')?.textContent).toBe('北京')
    expect(root.querySelector('a[href="/zh/programs/mathematics"]')).toBeTruthy()
    expect(root.querySelector('a[href="/zh/contact?program=mathematics"]')).toHaveAttribute('rel', 'nofollow')
  })

  it('retains public card links and favorites while suppressing invalid sources', () => {
    const item = result.partialItems[0]
    if (!('collected' in item)) throw new Error('Expected a collected listing')
    const row = {
      ...item,
      collected: { ...item.collected, id: 'math & data', sourceUrl: 'https://hidden@example.org/private' },
    }
    const messages = getMessages('en')
    const { container } = render(
      <ProgramExplorerV2 result={{ ...result, items: [row] }} locale="en" messages={messages} today="2026-12-31" />,
    )
    const card = container.querySelector('[data-source-status="source-collected"]')!
    expect(card.querySelector('a[href="/en/programs/math%20%26%20data"]')).toBeTruthy()
    expect(card.querySelector('a[href^="/en/match?"]')).toHaveAttribute('href', expect.stringContaining('language=English'))
    expect(card.querySelector('a[target="_blank"]')).toBeNull()
    const favorite = screen.getByRole('button', { name: `☆ ${messages.common.save}` })
    fireEvent.click(favorite)
    expect(favorite).toHaveAttribute('aria-pressed', 'true')
    expect(localStorage.getItem(FAVORITES_KEY)).toBe(JSON.stringify(['math & data']))
    fireEvent.click(favorite)
    expect(favorite).toHaveAttribute('aria-pressed', 'false')
    localStorage.removeItem(FAVORITES_KEY)
  })

  it('resets shortcuts and keeps both pagers stable with the snapshot reserved for in-app navigation', () => {
    const { container } = render(
      <ProgramExplorerV2 result={result} locale="en" messages={getMessages('en')} today="2026-12-31" />,
    )
    const changes = container.querySelectorAll<HTMLAnchorElement>('nav a[rel="nofollow"], a[aria-label^="Remove filter:"]')
    expect(changes).toHaveLength(10)
    for (const link of changes) {
      const params = new URL(link.href).searchParams
      for (const key of ['revision', 'page', 'partialPage']) expect(params.has(key)).toBe(false)
    }
    const pages = Array.from(container.querySelectorAll<HTMLAnchorElement>('a[rel="next"], a[rel="prev"]'), link => {
      expect(link.dataset.pageRevision).toBe(revision)
      return new URL(link.href).searchParams
    })
    expect(pages).toHaveLength(6)
    for (const params of pages) expect(params.has('revision')).toBe(false)
    expect(pages.map(params => [params.get('page'), params.get('partialPage')]))
      .toEqual([[null, '2'], ['3', '2'], [null, '2'], ['3', '2'], ['2', null], ['2', '3']])

    fireEvent.click(screen.getByTestId('mobile-filter-toggle'))
    const school = screen.getByRole('combobox', { name: getMessages('en').programs.university })
    expect(school).toHaveTextContent('Second University')
    fireEvent.click(school)
    fireEvent.click(screen.getByRole('option', { name: 'First University' }))
    expect(new FormData(container.querySelector('form')!).get('institution')).toBe('first')
  })
})
