import { StrictMode } from 'react'
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import MatchPage from '@/app/[locale]/match/page'
import { applicationCases } from '@/lib/cases/catalog'
import { caseMatchHref } from '@/lib/cases/discovery'
import { schoolProgramSubject } from '@/lib/cases/program-intent'
import { admissionsCopy } from '@/i18n/university-admissions'
import { offerTuitionLimit, pendingTuitionLimit } from '@/lib/cases/tuition-handoff'
import * as freshness from '@/lib/data/freshness'
import { GrowthTracker } from '@/components/features/GrowthTracker'
import { InlineOtpModal } from '@/components/features/InlineOtpModal'
import { PaywallPricingDrawer } from '@/components/features/PaywallPricingDrawer'
import { StudentMatch } from '@/components/features/StudentMatch'
import { acquisitionLabels, trackGrowth } from '@/lib/growth/client'
import { growthEventSchema } from '@/lib/growth/schema'
import { publicMeasurement } from '@/lib/growth/privacy'

vi.mock('next/navigation', () => ({ usePathname: () => window.location.pathname }))
vi.mock('next/server', () => ({ connection: async () => undefined }))
vi.mock('@/lib/student-account', () => ({ studentWorkspaceConfigured: () => false }))
vi.mock('@/lib/data/load', () => ({ getUnifiedCatalogData: async () => { throw new Error('No catalog in this test') } }))
vi.mock('@/lib/student-matching-data', () => ({}))
vi.mock('@/lib/program-feed', () => ({}))
vi.mock('@/lib/unified-programs', () => ({}))

const request = vi.fn(async (url: string, init?: RequestInit) => {
  if (url === '/api/growth/events') return new Response(null, { status: 204 })
  if (url === '/api/student-match') {
    const { profile } = JSON.parse(String(init?.body))
    const matches = profile.language === 'English' ? [{
      row: {
        id: 'internal-program-id', name: 'Test program', cycleId: 'internal-cycle-id', slug: 'test',
        university: 'Test University', track: 'English', round: 'general', year: '2027',
      },
      reasons: [],
    }] : []
    return Response.json({
      matches, nearMatches: [], totals: { matching: matches.length, confirmed: matches.length, conflicts: 0 }, evaluatedOn: '2026-12-24',
    })
  }
  if (url === '/api/student/session' && init?.method === 'POST') {
    return Response.json({ state: JSON.parse(String(init.body)).code ? 'authenticated' : 'sent' })
  }
  if (url === '/api/billing/checkout') return new Response(null, { status: 401 })
  return Response.json({ authenticated: false })
})

const events = () => request.mock.calls.filter(([url]) => url === '/api/growth/events')
  .map(([, init]) => growthEventSchema.parse(JSON.parse(String(init?.body))))
const names = () => events().map(item => item.event)
function visit(path: string) {
  window.history.replaceState({}, '', path)
}

beforeEach(() => {
  request.mockClear()
  vi.stubGlobal('fetch', request)
  visit('/en')
})

afterEach(() => {
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
  window.sessionStorage.clear()
  visit('/')
})

describe('acquisition and case attribution', () => {
  it('keeps query strings, detail slugs, private pages and opt-outs out of optional performance reporting', () => {
    const dirty = '/en/programs/test-name?email=test@example.org#token'
    expect(publicMeasurement({ url: dirty, route: dirty })).toEqual({
      url: window.location.origin + '/en/programs/detail', route: '/en/programs/detail',
    })
    for (const url of ['/en/favorites', '/en/notifications', '/admin/inbox', 'https://untrusted.example/en', '/fr/hidden']) {
      expect(publicMeasurement({ url })).toBeNull()
    }
    vi.stubGlobal('navigator', { globalPrivacyControl: true })
    expect(publicMeasurement({ url: '/ru/cases' })).toBeNull()
  })

  it('only admits known campaign labels and site hosts', () => {
    expect(acquisitionLabels('?utm_source=whatsapp', '').source).toBe('whatsapp')
    expect(acquisitionLabels('?utm_source=personal_site&utm_campaign=first_cohort_14d', '')).toEqual({
      source: 'personal_site', medium: 'referral', campaign: 'first_cohort_14d',
    })
    expect(acquisitionLabels('', 'https://t.me/shared').source).toBe('telegram')
    expect(acquisitionLabels('', 'https://gemini.google.com/app/private')).toEqual({
      source: 'gemini', medium: 'ai', campaign: '',
    })
    expect(acquisitionLabels('', 'https://www.google.co.uk/search?q=private').source).toBe('google')
    expect(acquisitionLabels('', 'https://notchatgpt.com/path').source).toBe('other')
    expect(acquisitionLabels('', window.location.origin + '/en/match').source).toBe('direct')
    expect(acquisitionLabels('?utm_source=REDDIT&utm_campaign=cases&utm_medium=organic_social', 'https://google.com/'))
      .toEqual({ source: 'reddit', medium: 'organic_social', campaign: 'cases' })
    expect(acquisitionLabels('?utm_source=abc@host.com&utm_medium=secret&utm_campaign=123456789', ''))
      .toEqual({ source: 'other', medium: 'other', campaign: 'other' })
  })

  it('associates only allowlisted entry pages and never transmits a raw path or search string', () => {
    visit('/en/universities/northwestern-polytechnical-university?email=private@example.net&utm_source=google')
    trackGrowth('visit', { locale: 'en' })
    visit('/en/pricing')
    trackGrowth('pricing_view', { locale: 'en' })
    expect(events()[0]).toMatchObject({ landing: 'university', entry: 'npu', source: 'google' })
    expect(events()[1]).not.toHaveProperty('entry')
    expect(JSON.stringify(request.mock.calls)).not.toMatch(/private@|northwestern-polytechnical/)
    expect(growthEventSchema.safeParse({ ...events()[0], entry: 'private@example.net' }).success).toBe(false)
    expect(growthEventSchema.safeParse({ ...events()[1], entry: 'match' }).success).toBe(false)
  })

  it('captures collection actions without copying the destination URL or claiming a download completed', () => {
    visit('/en/collections/csc-2027-deadlines')
    render(<><GrowthTracker locale="en" />
      <a href="#sample" onClick={event => event.preventDefault()} data-growth-event="collection_case_click">Read the example</a>
      <a href="#match" onClick={event => event.preventDefault()} data-growth-event="collection_match_click">Find matching options</a>
      <a href="/en/guide.csv?name=private.csv" onClick={event => event.preventDefault()} data-growth-event="csc_export_click" download="private.csv">Export</a>
    </>)
    for (const label of ['Read the example', 'Find matching options', 'Export']) fireEvent.click(screen.getByText(label))
    expect(names()).toEqual(['visit', 'collection_case_click', 'collection_match_click', 'csc_export_click'])
    expect(events()[0]).toMatchObject({ landing: 'collection', entry: 'csc_guide' })
    expect(JSON.stringify(events())).not.toContain('private.csv')
  })

  it('records only the landing category, retains the first entry and counts marked school links', () => {
    visit('/en/universities/private-name?utm_source=reddit&utm_campaign=cs_phd_2027&email=private')
    const view = render(<><GrowthTracker locale="en" />
      <a href="#school-matches" onClick={event => event.preventDefault()} data-growth-event="school_match_click"><span>Find a program</span></a>
      <a href="https://studyat.nwpu.edu.cn/" onClick={event => event.preventDefault()} data-growth-event="official_open">Check source</a></>)
    fireEvent.click(screen.getByText('Find a program'))
    fireEvent.click(screen.getByText('Check source'))
    visit('/en/match?university=private-name')
    view.rerender(<><GrowthTracker locale="en" /></>)
    expect(names()).toEqual(['visit', 'university_view', 'school_match_click', 'official_open', 'match_view'])
    expect(events().filter(item => item.landing)).toHaveLength(1)
    expect(events()[0]).toMatchObject({ landing: 'university', source: 'reddit', campaign: 'cs_phd_2027' })
    expect(events()[0]).not.toHaveProperty('entry')
    expect(JSON.stringify(events())).not.toMatch(/private|email/)
  })

  it('retains first touch across navigation and counts each event once per case', () => {
    visit('/en/cases/example?utm_source=chatgpt.com&utm_campaign=cases_2027&q=private')
    const view = render(<StrictMode>
      <GrowthTracker locale="en" />
      <article data-case-slug="example">
        <a href="#source" onClick={event => event.preventDefault()} data-growth-event="source_open"><span>Source</span></a>
        <a href="#match" onClick={event => event.preventDefault()} data-growth-event="case_match_click"><span>Try</span></a>
      </article>
    </StrictMode>)
    fireEvent.click(screen.getByText('Source'))
    fireEvent.click(screen.getByText('Try'))
    fireEvent.click(screen.getByText('Try'))
    visit('/en/match?utm_source=tiktok&caseSlug=private&checkout=success')
    view.rerender(<GrowthTracker locale="en" />)
    trackGrowth('match_start')
    visit('/en/cases/next')
    view.rerender(<><GrowthTracker locale="en" /><article data-case-slug="next" /></>)
    trackGrowth('match_start')
    expect(names()).toEqual(['visit', 'case_view', 'source_open', 'case_match_click', 'match_view', 'match_start', 'case_view', 'match_start'])
    const records = events()
    expect(records[0].caseSlug).toBe('example')
    expect(records[5].caseSlug).toBe('example')
    expect(records[7].caseSlug).toBe('next')
    expect(new Set(records.map(row => row.sessionId)).size).toBe(1)
    expect(records.every(row => row.source === 'chatgpt' && row.campaign === 'cases_2027')).toBe(true)
    for (const [, init] of request.mock.calls) {
      expect(init).toMatchObject({ credentials: 'omit', keepalive: true, referrerPolicy: 'origin' })
      expect(init?.body).not.toContain('private')
    }
    expect(JSON.stringify(window.sessionStorage)).not.toContain('private')
  })

  it('handles streamed articles without sending an arbitrary route or query as a case', async () => {
    visit('/en/cases/example?caseSlug=private')
    const view = render(<GrowthTracker locale="en" />)
    expect(names()).toEqual(['visit'])
    expect(events()[0].caseSlug).toBe('')
    view.rerender(<><GrowthTracker locale="en" /><article data-case-slug="example" /></>)
    await waitFor(() => expect(names()).toEqual(['visit', 'case_view']))
    expect(events()[1].caseSlug).toBe('example')
  })

  it('rotates the id after 30 minutes of inactivity and forgets the old case', () => {
    const clock = vi.spyOn(Date, 'now').mockReturnValue(1)
    const first = trackGrowth('case_view', { locale: 'zh', caseSlug: 'example' })
    clock.mockReturnValue(30 * 60_000 + 1)
    const next = trackGrowth('pricing_view')
    expect(first?.sessionId).not.toBe(next?.sessionId)
    expect(next?.caseSlug).toEqual('')
    expect(names()).toEqual(['visit', 'case_view', 'visit', 'pricing_view'])
  })

  it.each([{ globalPrivacyControl: true }, { doNotTrack: '1' }])('respects browser preferences %o', privacy => {
    vi.stubGlobal('navigator', privacy)
    expect(trackGrowth('visit', { locale: 'en' })).toBeUndefined()
    expect(trackGrowth('checkout_start')).toBeUndefined()
    expect(window.sessionStorage.length).toBe(0)
    expect(request).not.toHaveBeenCalled()
  })

  it('never interrupts a checkout when event delivery is offline', () => {
    request.mockRejectedValueOnce(new Error('offline')).mockRejectedValueOnce(new Error('offline'))
    const context = trackGrowth('visit', { locale: 'en' })
    expect(context?.sessionId).toBeTruthy()
    expect(trackGrowth('checkout_start')).toEqual(context)
  })

  it('fails closed if storage is blocked without blocking product code', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new Error('blocked') })
    expect(trackGrowth('visit', { locale: 'en' })).toBeUndefined()
    expect(request).not.toHaveBeenCalled()
  })
})

describe('conversion signals', () => {
  it('offers the chosen ceiling to the matching case once without leaking it to growth or the URL', async () => {
    const item = applicationCases.find(c => c.budget?.kind === 'computing')!
    vi.spyOn(freshness, 'getTodayDate').mockReturnValue(item.reviewed)
    const from = '/en/cases/' + item.slug
    const link = new URL(caseMatchHref(item, 'en'), window.location.origin)
    offerTuitionLimit(from, 19432)
    expect(pendingTuitionLimit('/zh/cases/' + item.slug)).toBeUndefined()
    expect(pendingTuitionLimit('/en/cases/other')).toBeUndefined()
    const route = await MatchPage({
      params: Promise.resolve({ locale: 'en' }),
      searchParams: Promise.resolve(Object.fromEntries(link.searchParams)),
    })
    const view = render(<StrictMode>{route}</StrictMode>)
    const field = view.container.querySelector('input[inputmode="numeric"]')!
    expect(field).toHaveValue('19432')
    expect(pendingTuitionLimit(from)).toBeUndefined()
    fireEvent.change(field, { target: { value: '18042' } })
    expect(field).toHaveValue('18042')
    expect(request.mock.calls.some(([url]) => url === '/api/student-match')).toBe(false)
    trackGrowth('match_view', { locale: 'en', caseSlug: item.slug })
    expect(JSON.stringify(events()) + link.href).not.toMatch(/19432|18042|budget=/)
    view.unmount()
    const next = render(route)
    expect(next.container.querySelector('input[inputmode="numeric"]')).toHaveValue('')
  })

  it('expires abandoned transfers and ignores invalid limits', () => {
    vi.useFakeTimers()
    try {
      const from = '/en/cases/example'
      for (const value of [0, -1, 2.5, NaN, Infinity, 1e9]) {
        offerTuitionLimit(from, value)
        expect(pendingTuitionLimit(from)).toBeUndefined()
      }
      offerTuitionLimit(from, 25000)
      vi.advanceTimersByTime(30001)
      expect(pendingTuitionLimit(from)).toBeUndefined()
    } finally { vi.useRealTimers() }
  })

  it('applies every case URL to the real Match route and resets stale selections', async () => {
    const today = vi.spyOn(freshness, 'getTodayDate')
    const view = render(<></>)
    for (const item of applicationCases) {
      today.mockReturnValue(item.reviewed)
      const link = new URL(caseMatchHref(item, 'en'), window.location.origin)
      view.rerender(await MatchPage({
        params: Promise.resolve({ locale: 'en' }),
        searchParams: Promise.resolve(Object.fromEntries(link.searchParams)),
      }))
      expect(view.container.querySelector(link.hash)).toBeInTheDocument()
      const note = view.container.querySelector('#match-filters + aside')
      expect(note?.querySelector('a')).toHaveAttribute('href', '/en/cases/' + item.slug)
      expect(note).toHaveTextContent(item.title.en)
      expect(screen.getByRole('checkbox', { name: /Show verified matches at the schools/ })).toBeChecked()
      if (item.topic === 'tuition') expect(note).toHaveTextContent('only your annual tuition limit')
      expect(view.container.querySelector('input[inputmode="numeric"]')).toHaveValue('')
      const [degree, field, language] = view.container.querySelectorAll('select')
      expect([degree.value, field.value, language.value]).toEqual([
        item.filters.degree, item.filters.field ?? '', item.filters.language ?? '',
      ])
    }
    expect(request).not.toHaveBeenCalled()
  })

  it('can broaden MBBS to other universities without dropping the medical subject', async () => {
    const scroll = HTMLElement.prototype.scrollIntoView
    HTMLElement.prototype.scrollIntoView = vi.fn()
    try {
      const filters = { degree: 'bachelor', field: 'medicine-health', language: 'English' }
      const copy = admissionsCopy.en
      const school = { label: 'Sichuan University', slug: 'sichuan-university', href: '/en/universities/sichuan-university',
        back: copy.back, note: copy.note, copy }
      const subject = schoolProgramSubject({ ...filters, subject: 'mbbs', school: school.slug }, 'en', school.slug)
      const { container } = render(<StudentMatch locale="en" intakeOptions={[]} initialFilters={filters}
        school={school} guideSubject={subject} />)
      const sent = () => request.mock.calls.filter(([url]) => url === '/api/student-match')
        .map(([, init]) => JSON.parse(String(init?.body)))
      expect(screen.getByRole('checkbox', { name: /Only show programs at/ })).toBeChecked()
      expect(screen.getByRole('checkbox', { name: /Filter by program name/ })).toBeChecked()
      fireEvent.submit(container.querySelector('form')!)
      expect(await screen.findByTestId('subject-results')).toHaveTextContent('Sichuan University · Clinical medicine / MBBS')
      expect(sent()[0]).toMatchObject({ school: school.slug, programScope: 'mbbs' })
      expect(sent()[0]).not.toHaveProperty('preferredCase')
      fireEvent.click(screen.getByRole('button', { name: copy.broaden }))
      const broaden = await screen.findByRole('button', { name: 'Search the full field' })
      expect(sent()[1].programScope).toBe('mbbs')
      expect(sent()[1]).not.toHaveProperty('school')
      fireEvent.click(broaden)
      await waitFor(() => expect(sent()).toHaveLength(3))
      expect(sent()[2]).not.toHaveProperty('school')
      expect(sent()[2]).not.toHaveProperty('programScope')
      expect(sent()[2].profile.field).toBe('medicine-health')
      expect(await screen.findByTestId('match-evidence')).toBeVisible()
    } finally { HTMLElement.prototype.scrollIntoView = scroll }
  })

  it('prefills editable match filters and separates empty and successful searches', async () => {
    const scroll = HTMLElement.prototype.scrollIntoView
    HTMLElement.prototype.scrollIntoView = vi.fn()
    try {
      trackGrowth('case_view', { locale: 'en', caseSlug: 'example' })
      const { container } = render(<StudentMatch locale="en" intakeOptions={[]}
        initialFilters={{ degree: 'master', language: 'Chinese', field: 'computing-data' }} />)
      const [degree, field, language] = container.querySelectorAll('select')
      expect([degree.value, field.value, language.value]).toEqual(['master', 'computing-data', 'Chinese'])
      fireEvent.submit(container.querySelector('form')!)
    await waitFor(() => expect(names()).toEqual(['visit', 'case_view', 'match_start', 'match_complete', 'match_empty']))
      fireEvent.change(language, { target: { value: 'English' } })
      fireEvent.submit(container.querySelector('form')!)
      const title = await screen.findByRole('button', { name: 'Test program' })
      expect(names()).toContain('match_with_results')
      expect(names()).toContain('match_verified')
      fireEvent.click(screen.getByRole('button', { name: /☆/ }))
      fireEvent.click(title)
      await waitFor(() => expect(names()).toContain('program_view'))
      expect(names()).toContain('save')
      expect(events().every(row => row.caseSlug === 'example')).toBe(true)
      expect(JSON.stringify(events())).not.toMatch(/computing-data|internal-program-id|internal-cycle-id/)
    } finally {
      HTMLElement.prototype.scrollIntoView = scroll
    }
  })

  it('records a successful OTP verification separately from sending the code', async () => {
    trackGrowth('visit', { locale: 'en' })
    render(<InlineOtpModal open locale="en" skipSessionProbe onClose={vi.fn()} onAuthenticated={vi.fn()} />)
    fireEvent.change(screen.getByTestId('inline-otp-email'), { target: { value: 'private@example.org' } })
    fireEvent.click(screen.getByTestId('inline-otp-send'))
    const code = await screen.findByTestId('inline-otp-code')
    expect(names()).toEqual(['visit'])
    fireEvent.change(code, { target: { value: '12345678' } })
    fireEvent.click(screen.getByTestId('inline-otp-verify'))
    await waitFor(() => expect(names()).toEqual(['visit', 'sign_in']))
    expect(JSON.stringify(events())).not.toMatch(/private@example.org|12345678/)
  })

  it('passes only the growth context to checkout and never counts a browser-side payment', async () => {
    const context = trackGrowth('case_view', { locale: 'en', caseSlug: 'example' })
    const requireOtp = vi.fn()
    render(<PaywallPricingDrawer open locale="en" onClose={vi.fn()} onRequireOtp={requireOtp} />)
    fireEvent.click(screen.getByTestId('paywall-tier2-cta'))
    await waitFor(() => expect(requireOtp).toHaveBeenCalled())
    const checkout = request.mock.calls.find(([path]) => path === '/api/billing/checkout')
    expect(JSON.parse(String(checkout?.[1]?.body)).growth).toEqual(context)
    expect(names()).toEqual(['visit', 'case_view', 'pricing_view', 'checkout_start', 'checkout_auth'])
  })
})
