import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { createElement, createRef } from 'react'

vi.mock('server-only', () => ({}))
vi.mock('next/navigation', () => ({
  usePathname: () => '/en/match',
  useSearchParams: () => new URLSearchParams(),
}))

import sources from '../../content/data/sources.json'
import cities from '../../content/data/cities.json'
import universities from '../../content/data/universities.json'
import programs from '../../content/data/programs.json'
import scholarships from '../../content/data/scholarships.json'
import admissionCycles from '../../content/data/admission-cycles.json'
import thirdPartyDetails from '../../content/third-party/details.json'
import { bundleSchema } from '@/lib/data/schema'
import type { AdmissionCycle, DataBundle, Program, University } from '@/lib/data/types'
import type { ThirdPartyProgram } from '@/lib/third-party-programs'
import { launchLocales } from '@/i18n/config'
import { getMessages } from '@/i18n/messages'
import { getContactChannelCopy } from '@/i18n/contact-channels'
import { getContactFallbackChannels } from '@/lib/feedback/channels'
import {
  MAX_INQUIRY_LOG_ENTRIES,
  clearLocalFeedbackInquiries,
  listLocalFeedbackInquiries,
  recordLocalFeedbackInquiry,
} from '@/lib/feedback/inquiry-log'
import { POST as feedbackPost } from '@/app/api/feedback/route'
import { ContactForm } from '@/components/features/ContactForm'
import { InlineOtpModal } from '@/components/features/InlineOtpModal'
import { AppHeader } from '@/components/layout/AppHeader'
import { headerAccountLabel } from '@/components/layout/HeaderAccountControl'
import { buildStudentMatches, type MatchOpportunity } from '@/lib/student-matching'
import { expandedStudentMatchCatalog } from '@/lib/student-matching-data'
import { MatchResults } from '@/components/features/MatchResults'
import { parseProgramCatalogFilters } from '@/lib/program-catalog'
import { parseAnnualTuitionCny, queryUnifiedProgramData, resolveUnifiedProgram } from '@/lib/unified-programs'
import { ProgramExplorerV2 } from '@/components/features/ProgramExplorerV2'

const TODAY = '2026-12-05'
const FORBIDDEN_BRANDING = /minimax|\bm4\b/i

if (typeof HTMLDialogElement !== 'undefined') {
  if (typeof HTMLDialogElement.prototype.showModal !== 'function') {
    HTMLDialogElement.prototype.showModal = function showModal() {
      this.setAttribute('open', '')
    }
  }
  if (typeof HTMLDialogElement.prototype.close !== 'function') {
    HTMLDialogElement.prototype.close = function close() {
      this.removeAttribute('open')
      this.dispatchEvent(new Event('close'))
    }
  }
}

function deepFreeze<T>(value: T): T {
  if (value && typeof value === 'object' && !Object.isFrozen(value)) {
    Object.freeze(value)
    for (const child of Object.values(value as Record<string, unknown>)) {
      deepFreeze(child)
    }
  }
  return value
}

afterEach(() => {
  cleanup()
  vi.unstubAllEnvs()
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
  clearLocalFeedbackInquiries()
})

describe('R1.1 contact fallback channels, backend resilience & ContactForm', () => {
  it('resolves configurable email and WhatsApp fallback channels without leaking private recipient', () => {
    const fallback = getContactFallbackChannels(
      { CONTACT_RECIPIENT: 'private-owner@internal.example' },
      'BSc Computer Science',
    )
    expect(fallback.email).toBe('support@studyinchinaatlas.com')
    expect(fallback.mailtoHref).toContain('mailto:support@studyinchinaatlas.com')
    expect(fallback.mailtoHref).toContain('BSc%20Computer%20Science')
    expect(fallback.whatsappUrl).toMatch(/^https:\/\/api\.whatsapp\.com\/send\?text=/)
    expect(fallback.whatsappConfiguredDirect).toBe(false)

    const withNumber = getContactFallbackChannels({
      NEXT_PUBLIC_CONTACT_EMAIL: 'admissions@atlas.example',
      NEXT_PUBLIC_WHATSAPP_NUMBER: '+86 138-0013-8000',
    })
    expect(withNumber.email).toBe('admissions@atlas.example')
    expect(withNumber.whatsappUrl).toMatch(/^https:\/\/wa\.me\/8613800138000\?text=/)
    expect(withNumber.whatsappConfiguredDirect).toBe(true)

    const withUrl = getContactFallbackChannels({
      NEXT_PUBLIC_WHATSAPP_URL: 'https://chat.whatsapp.com/InviteCode123',
      NEXT_PUBLIC_WHATSAPP_NUMBER: '1234567890',
    }, 'Master in AI')
    expect(withUrl.whatsappUrl).toContain('https://chat.whatsapp.com/InviteCode123?text=')
    expect(withUrl.whatsappConfiguredDirect).toBe(true)
  })

  it('provides localized contact channel copy across all 6 LaunchLocales without forbidden branding', () => {
    for (const locale of launchLocales) {
      const copy = getContactChannelCopy(locale)
      for (const value of Object.values(copy)) {
        expect(value.trim().length).toBeGreaterThan(0)
        expect(value).not.toMatch(FORBIDDEN_BRANDING)
      }
    }
  })

  it('caps the PII-minimized local inquiry ring buffer at 200 entries and hashes replyEmail', () => {
    clearLocalFeedbackInquiries()
    for (let i = 0; i < MAX_INQUIRY_LOG_ENTRIES + 15; i += 1) {
      recordLocalFeedbackInquiry({
        category: 'program-inquiry',
        message: `Question #${i}`,
        replyEmail: `applicant${i}@example.com`,
        pageUrl: 'https://study.example/en/contact?program=cs-101',
        recordId: 'cs-101',
        consent: true,
        turnstileToken: '',
        website: '',
      })
    }
    const entries = listLocalFeedbackInquiries()
    expect(entries).toHaveLength(MAX_INQUIRY_LOG_ENTRIES)
    expect(entries.at(-1)?.pagePath).toBe('/en/contact')
    expect(entries.at(-1)?.contactRef).toMatch(/^sha256:[a-f0-9]{16}$/)
    expect(JSON.stringify(entries)).not.toContain('applicant214@example.com')
  })

  it('accepts POST /api/feedback in next start mode (NODE_ENV=production, VERCEL_ENV!=production) without Upstash/Resend/Turnstile', async () => {
    vi.stubEnv('NODE_ENV', 'production')
    vi.stubEnv('VERCEL_ENV', '')
    vi.stubEnv('NEXT_PUBLIC_SITE_URL', 'http://127.0.0.1:3100')
    vi.stubEnv('UPSTASH_REDIS_REST_URL', '')
    vi.stubEnv('UPSTASH_REDIS_REST_TOKEN', '')
    vi.stubEnv('RATE_LIMIT_SALT', '')
    vi.stubEnv('TURNSTILE_SECRET_KEY', '')
    vi.stubEnv('RESEND_API_KEY', '')
    vi.stubEnv('RESEND_FROM', '')
    vi.stubEnv('CONTACT_RECIPIENT', '')

    const makeReq = (ip = '198.51.100.24') =>
      new Request('http://127.0.0.1:3100/api/feedback', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Origin: 'http://127.0.0.1:3100',
          'x-forwarded-for': ip,
        },
        body: JSON.stringify({
          category: 'program-inquiry',
          recordId: 'cucas-3284',
          replyEmail: 'student@example.com',
          message: 'Please confirm the autumn deadline.',
          pageUrl: 'http://127.0.0.1:3100/en/contact',
          consent: true,
          turnstileToken: '',
          website: '',
        }),
      })

    const res = await feedbackPost(makeReq('198.51.100.77'))
    expect(res.status).toBe(202)
    expect(res.headers.get('X-Atlas-Receipt')).toBe('simulation')
    await expect(res.json()).resolves.toEqual({ ok: true, delivered: false, stored: true })
    expect(listLocalFeedbackInquiries()).toHaveLength(1)
  })

  it('fails closed (502) in VERCEL_ENV=production when Upstash or Resend is unconfigured', async () => {
    vi.stubEnv('NODE_ENV', 'production')
    vi.stubEnv('VERCEL_ENV', 'production')
    vi.stubEnv('NEXT_PUBLIC_SITE_URL', 'https://studyinchina.vercel.app')
    vi.stubEnv('UPSTASH_REDIS_REST_URL', '')
    vi.stubEnv('RESEND_API_KEY', '')

    const req = new Request('https://studyinchina.vercel.app/api/feedback', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Origin: 'https://studyinchina.vercel.app',
      },
      body: JSON.stringify({
        category: 'other',
        message: 'Check availability',
        pageUrl: 'https://studyinchina.vercel.app/en/contact',
        consent: true,
        turnstileToken: '',
        website: '',
      }),
    })
    const res = await feedbackPost(req)
    expect(res.status).toBe(502)
  })

  it('renders enabled ContactForm with fallback email/WhatsApp links and submits without Turnstile siteKey', async () => {
    const fetchMock = vi.fn<typeof fetch>(async () =>
      new Response(JSON.stringify({ ok: true, delivered: false, stored: true }), {
        status: 202,
        headers: { 'Content-Type': 'application/json' },
      }),
    )
    vi.stubGlobal('fetch', fetchMock)

    const messages = getMessages('en')
    render(
      createElement(ContactForm, {
        messages,
        locale: 'en',
        program: { id: 'prog-1', name: 'MSc Data Science' },
        channels: getContactFallbackChannels({ NEXT_PUBLIC_WHATSAPP_NUMBER: '8613800138000' }, 'MSc Data Science'),
      }),
    )

    expect(screen.queryByText(messages.contact.configurationNote)).toBeNull()
    const submitBtn = screen.getByRole('button', { name: messages.contact.submit })
    expect(submitBtn).not.toBeDisabled()
    expect(screen.getByTestId('contact-fallback-email')).toHaveAttribute('href', expect.stringContaining('mailto:'))
    expect(screen.getByTestId('contact-fallback-whatsapp')).toHaveAttribute('href', expect.stringContaining('https://wa.me/8613800138000'))

    fireEvent.change(screen.getByLabelText(messages.contact.message), { target: { value: 'Is CSCA required?' } })
    fireEvent.change(screen.getByLabelText(messages.contact.email), { target: { value: 'applicant@example.com' } })
    fireEvent.click(screen.getByRole('checkbox'))
    fireEvent.click(submitBtn)

    await waitFor(() => {
      expect(screen.getByTestId('contact-form-status')).toBeInTheDocument()
    })
    expect(fetchMock).toHaveBeenCalledTimes(1)
  })
})

describe('R1.2 AppHeader visible Sign-in / Account control with zero eager mount fetches', () => {
  beforeEach(() => {
    window.localStorage.clear()
  })

  it('renders Sign in button on desktop & mobile without calling /api/student/session on mount', () => {
    const fetchMock = vi.fn<typeof fetch>()
    vi.stubGlobal('fetch', fetchMock)

    render(createElement(AppHeader, { locale: 'en' }))
    const buttons = screen.getAllByTestId('header-account-button')
    expect(buttons).toHaveLength(2)
    expect(buttons[0]).toHaveTextContent('Sign in')
    expect(fetchMock).not.toHaveBeenCalled()

    for (const locale of launchLocales) {
      expect(headerAccountLabel(locale, false)).not.toMatch(FORBIDDEN_BRANDING)
      expect(headerAccountLabel(locale, true)).not.toMatch(FORBIDDEN_BRANDING)
      expect(headerAccountLabel(locale, false)).not.toBe(headerAccountLabel(locale, true))
    }
  })

  it('closes open mobile menu, lazily fetches session on click, and switches label on session event', async () => {
    const fetchMock = vi.fn<typeof fetch>(async () =>
      new Response(
        JSON.stringify({
          available: true,
          authenticated: true,
          tier: 'tier2_season',
          remainingFreeEvals: 14,
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } },
      ),
    )
    vi.stubGlobal('fetch', fetchMock)

    const { container } = render(createElement(AppHeader, { locale: 'en' }))
    const mobileDetails = container.querySelector('details.atlas-site-header__mobile-menu') as HTMLDetailsElement
    mobileDetails.open = true
    mobileDetails.setAttribute('open', '')

    fireEvent.click(screen.getAllByTestId('header-account-button')[1]!)
    expect(mobileDetails.open).toBe(false)

    await waitFor(() => {
      expect(fetchMock).toHaveBeenCalledWith('/api/student/session', { cache: 'no-store' })
      expect(screen.getByTestId('header-account-dialog')).toBeInTheDocument()
    })
    expect(screen.getByTestId('header-account-dialog')).toHaveTextContent('180-Day Season Pass')
    expect(screen.getByTestId('header-account-dialog')).toHaveTextContent('14')
    expect(screen.getAllByTestId('header-account-button')[0]).toHaveTextContent('Account')

    fireEvent(window, new CustomEvent('studycn:student-session-changed', { detail: { authenticated: false } }))
    await waitFor(() => {
      expect(screen.getAllByTestId('header-account-button')[0]).toHaveTextContent('Sign in')
    })
  })

  it('opens InlineOtpModal when unauthenticated and workspace is available, or local notice when unavailable', async () => {
    let available = true
    const fetchMock = vi.fn<typeof fetch>(async () =>
      new Response(JSON.stringify({ available, authenticated: false }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      }),
    )
    vi.stubGlobal('fetch', fetchMock)

    render(createElement(AppHeader, { locale: 'en' }))
    fireEvent.click(screen.getAllByTestId('header-account-button')[0]!)
    await waitFor(() => {
      expect(screen.getByTestId('inline-otp-modal')).toBeInTheDocument()
    })
    expect(fetchMock).toHaveBeenCalledTimes(1)
    fireEvent.click(screen.getByTestId('inline-otp-modal').querySelector('button[aria-label="Close"]')!)
    await waitFor(() => {
      expect(screen.queryByTestId('inline-otp-modal')).toBeNull()
    })

    available = false
    fireEvent.click(screen.getAllByTestId('header-account-button')[0]!)
    await waitFor(() => {
      expect(screen.getByTestId('header-account-dialog')).toHaveTextContent(/Local-device shortlist mode/i)
    })
    expect(fetchMock).toHaveBeenCalledTimes(2)
  })

  it('skips duplicate session probe in InlineOtpModal when skipSessionProbe is true', () => {
    const fetchMock = vi.fn<typeof fetch>()
    vi.stubGlobal('fetch', fetchMock)

    render(
      createElement(InlineOtpModal, {
        open: true,
        locale: 'en',
        skipSessionProbe: true,
        onClose: () => undefined,
        onAuthenticated: () => undefined,
      }),
    )

    expect(screen.getByTestId('inline-otp-modal')).toBeInTheDocument()
    expect(fetchMock).not.toHaveBeenCalled()
  })
})

describe('R1.3 expanded match pool, verification separation & partial-evidence explorer', () => {
  it('expands student match pool beyond 135 programs with WeakMap caching and valid budget MatchSignal', () => {
    const data = deepFreeze(bundleSchema.parse({ sources, cities, universities, programs, scholarships, admissionCycles }))
    const feed = thirdPartyDetails.programs as unknown as ThirdPartyProgram[]

    const first = expandedStudentMatchCatalog(data, feed, 'en', TODAY, 'rev-1')
    const second = expandedStudentMatchCatalog(data, feed, 'en', TODAY, 'rev-1')
    expect(first).toBe(second)
    expect(first.length).toBeGreaterThan(500)
    expect(first.some(row => row.verificationTier === 'verified')).toBe(true)
    expect(first.some(row => row.verificationTier === 'collected_third_party')).toBe(true)

    const collectedWithBudget = first.find(row => row.verificationTier === 'collected_third_party' && row.budget !== null)
    expect(collectedWithBudget?.budget).toEqual({
      value: expect.any(Number),
      url: expect.stringMatching(/^https:\/\//),
    })

    const result = buildStudentMatches(
      { education: 'bachelor', language: 'English', budget: '30000', intake: '', degree: 'master' },
      first,
    )
    expect(result.confirmedMatches.every(m => !m.row.verificationTier || m.row.verificationTier === 'verified')).toBe(true)
    expect(result.needsVerification.some(m => m.row.verificationTier === 'collected_third_party')).toBe(true)
    expect(result.totals.needsVerification).toBeGreaterThan(10)
  })

  it('never places collected_third_party rows into confirmedMatches even when all provided signals match', () => {
    const url = 'https://cueb.cucas.cn/program/Test-1.html'
    const collectedRow: MatchOpportunity = {
      id: 'cucas-perfect',
      slug: 'cucas-perfect',
      cycleId: 'collected:cucas-perfect',
      name: 'International Economics',
      university: 'Capital University of Economics',
      year: '',
      track: 'English',
      round: '',
      education: null,
      language: { value: ['English'], url },
      budget: { value: 20000, url },
      intake: null,
      languageConditions: null,
      degree: { value: 'bachelor', url },
      applicationState: 'not-announced',
      verificationTier: 'collected_third_party',
      evidenceLabel: 'CUCAS',
      sourceUrl: url,
    }
    const result = buildStudentMatches(
      { education: '', language: 'English', budget: '25000', intake: '', degree: 'bachelor' },
      [collectedRow],
    )
    expect(result.confirmedMatches).toHaveLength(0)
    expect(result.needsVerification).toHaveLength(1)
    expect(result.needsVerification[0]?.row.id).toBe('cucas-perfect')
  })

  it('renders verification badges and disables AI deep evaluation for unverified rows in MatchResults', () => {
    const collectedUrl = 'https://cueb.cucas.cn/program/Test-1.html'
    const verifiedUrl = 'https://tsinghua.edu.cn/program/1'
    const verifiedRow: MatchOpportunity = {
      id: 'ver-1',
      slug: 'ver-1',
      cycleId: 'cycle-ver-1',
      name: 'Verified Master Program',
      university: 'Tsinghua University',
      year: '2027',
      track: 'English',
      round: '',
      education: { value: ["Bachelor's degree"], url: verifiedUrl },
      language: { value: ['English'], url: verifiedUrl },
      budget: { value: 30000, url: verifiedUrl },
      intake: { value: '2027-autumn', url: verifiedUrl },
      languageConditions: { value: ['IELTS 6.5'], url: verifiedUrl },
      degree: { value: 'master', url: verifiedUrl },
      applicationState: 'open',
      verificationTier: 'verified',
    }
    const collectedRow: MatchOpportunity = {
      id: 'col-1',
      slug: 'col-1',
      cycleId: 'collected:col-1',
      name: 'Collected Master Program',
      university: 'Partner Institute',
      year: '',
      track: 'English',
      round: '',
      education: null,
      language: { value: ['English'], url: collectedUrl },
      budget: { value: 18000, url: collectedUrl },
      intake: null,
      languageConditions: null,
      degree: { value: 'master', url: collectedUrl },
      applicationState: 'not-announced',
      verificationTier: 'collected_third_party',
      evidenceLabel: 'CUCAS',
      sourceUrl: collectedUrl,
    }

    render(
      createElement(MatchResults, {
        locale: 'en',
        confirmed: { education: 'bachelor', language: 'English', budget: '35000', intake: '', degree: 'master' },
        headingRef: createRef<HTMLHeadingElement>(),
        serviceRequestsEnabled: true,
        m4FitEnabled: true,
        sharedFacts: [],
        onAddFacts: () => [],
        onRemoveFact: () => undefined,
        onReviewFilters: () => undefined,
        onPickDegree: () => undefined,
        result: {
          matches: [{ row: verifiedRow, reasons: [{ key: 'language', state: 'met', url: verifiedUrl }] }],
          confirmedMatches: [{ row: verifiedRow, reasons: [{ key: 'language', state: 'met', url: verifiedUrl }] }],
          needsVerification: [{ row: collectedRow, reasons: [{ key: 'language', state: 'met', url: collectedUrl }] }],
          nearMatches: [],
          evaluatedOn: TODAY,
          totals: { matching: 2, confirmed: 1, needsVerification: 1, conflicts: 0 },
        },
      }),
    )

    const cards = screen.getAllByTestId('match-card')
    expect(cards[0]).toHaveAttribute('data-verification-tier', 'verified')
    expect(cards[1]).toHaveAttribute('data-verification-tier', 'collected_third_party')
    expect(cards[0]?.querySelector('[data-testid="card-ask-atlas"]')).not.toBeNull()
    expect(cards[1]?.querySelector('[data-testid="card-ask-atlas"]')).toBeNull()
    expect(cards[1]?.querySelector('[data-testid="card-view-unverified"]')).not.toBeNull()

    fireEvent.click(cards[1]!.querySelector('[data-testid="card-view-unverified"]')!)
    expect(screen.getByTestId('unverified-match-notice')).toBeInTheDocument()
    expect(screen.queryByTestId('advisor-evaluate-cta')).toBeNull()
  })

  it('parses explicit annual CNY tuition strings and rejects non-annual or non-CNY fees', () => {
    expect(parseAnnualTuitionCny('20000 CNY/year')).toBe(20000)
    expect(parseAnnualTuitionCny('¥18,000 / academic year')).toBe(18000)
    expect(parseAnnualTuitionCny('RMB 24000 per year')).toBe(24000)
    expect(parseAnnualTuitionCny('RMB 22,000 Per Year')).toBe(22000)
    expect(parseAnnualTuitionCny('4000 CNY / course')).toBeNull()
    expect(parseAnnualTuitionCny('10000 CNY / semester')).toBeNull()
    expect(parseAnnualTuitionCny('USD 4,000 / year')).toBeNull()
    expect(parseAnnualTuitionCny('')).toBeNull()
  })

  it('gates partialItems strictly behind tuition/intake/applicationState and preserves EmptyState + card contracts in ProgramExplorerV2', () => {
    const audit = { status: 'verified' as const, verifiedAt: '2026-11-16', reviewAfter: '2027-11-17', sourceIds: ['s1'] }
    const university: University = {
      ...audit,
      id: 'uni-1',
      slug: 'uni-1',
      name: { en: 'Alpha University' },
      cityId: 'city-1',
      region: null,
      officialUrl: 'https://alpha.edu.cn',
      admissionsUrl: null,
      summary: null,
      featured: false,
    }
    const reviewedPartial: Program = {
      ...audit,
      id: 'rev-partial',
      slug: 'rev-partial',
      universityId: 'uni-1',
      name: { en: 'AI Engineering' },
      degreeLevel: 'master',
      discipline: 'engineering',
      teachingLanguages: ['English'],
      durationMonths: 24,
      programUrl: 'https://alpha.edu.cn/ai',
      applyUrl: null,
      languageRequirements: [],
    }
    const refCycle: AdmissionCycle = {
      ...audit,
      id: 'cycle-ref',
      programId: 'rev-partial',
      academicYear: '2026-2027',
      intake: 'autumn',
      teachingLanguage: 'English',
      applicationRound: 'General',
      dateStatus: 'not-announced',
      opensOn: null,
      closesOn: null,
      tuitionCny: 18000,
      tuitionPeriod: 'academic-year',
      tuitionStatus: 'reference',
      applicationFeeCny: 800,
    }
    const testBundle: DataBundle = {
      universities: [university],
      programs: [reviewedPartial],
      admissionCycles: [refCycle],
      scholarships: [],
      cities: [],
      sources: [],
    }
    const capturedRows: ThirdPartyProgram[] = [
      {
        id: 'cucas-unknown-fee',
        sourceId: '1',
        schoolId: 'cucas-alpha',
        schoolName: 'Alpha University',
        provider: 'CUCAS',
        name: 'Applied Mathematics',
        sourceUrl: 'https://alpha.cucas.cn/1',
        fetchedAt: '2026-11-17T00:00:00Z',
        status: 'extracted',
        official: false,
        admissionYear: null,
        fields: { degree: 'Master', language: 'English', tuition: '4000 CNY / course' },
      },
      {
        id: 'cucas-over-budget',
        sourceId: '2',
        schoolId: 'cucas-alpha',
        schoolName: 'Alpha University',
        provider: 'CUCAS',
        name: 'Luxury Brand Management',
        sourceUrl: 'https://alpha.cucas.cn/2',
        fetchedAt: '2026-11-17T00:00:00Z',
        status: 'extracted',
        official: false,
        admissionYear: null,
        fields: { degree: 'Master', language: 'English', tuition: 'RMB 65,000 Per Year' },
      },
    ]

    // Unfiltered / non-narrowing queries MUST keep partialItems empty
    const unfiltered = queryUnifiedProgramData(testBundle, capturedRows, parseProgramCatalogFilters({}), TODAY, 'rev')
    expect(unfiltered.partialItems).toEqual([])
    expect(unfiltered.partialTotal).toBe(0)

    const scholarshipOnly = queryUnifiedProgramData(testBundle, capturedRows, parseProgramCatalogFilters({ scholarship: 'linked' }), TODAY, 'rev')
    expect(scholarshipOnly.partialItems).toEqual([])
    expect(scholarshipOnly.partialTotal).toBe(0)

    // Degree filter routes records lacking degree evidence into partialItems ("学位待核实" fallback) without mixing into primary items
    const unknownDegreeRow: ThirdPartyProgram = {
      id: 'cucas-no-degree',
      sourceId: '3',
      schoolId: 'cucas-alpha',
      schoolName: 'Alpha University',
      provider: 'CUCAS',
      name: 'Systems Engineering',
      sourceUrl: 'https://alpha.cucas.cn/3',
      fetchedAt: '2026-11-17T00:00:00Z',
      status: 'extracted',
      official: false,
      admissionYear: null,
      fields: { language: 'English' },
    }
    const degreeNarrowed = queryUnifiedProgramData(
      testBundle,
      [...capturedRows, unknownDegreeRow],
      parseProgramCatalogFilters({ degree: 'master', language: 'English' }),
      TODAY,
      'rev',
    )
    expect(degreeNarrowed.items.some((item) => 'collected' in item && item.collected.id === 'cucas-no-degree')).toBe(false)
    expect(degreeNarrowed.partialItems.some((item) => 'collected' in item && item.collected.id === 'cucas-no-degree')).toBe(true)

    // Narrowing tuition filter activates partialItems, excludes over-budget conflicts, and puts reviewed partial first
    const narrowed = queryUnifiedProgramData(
      testBundle,
      capturedRows,
      parseProgramCatalogFilters({ degree: 'master', language: 'English', tuition: 'under-20000' }),
      TODAY,
      'rev',
    )
    expect(narrowed.items).toHaveLength(0)
    expect(narrowed.partialTotal).toBe(2)
    expect(narrowed.partialItems).toHaveLength(2)
    expect('program' in narrowed.partialItems[0]!).toBe(true)
    expect('collected' in narrowed.partialItems[1]! && narrowed.partialItems[1]!.collected.id).toBe('cucas-unknown-fee')

    const { container } = render(
      createElement(ProgramExplorerV2, { result: narrowed, locale: 'en', messages: getMessages('en'), today: TODAY }),
    )
    expect(screen.getByText('No programs match these filters.')).toBeInTheDocument()
    const partialSection = screen.getByTestId('partial-evidence-results')
    expect(partialSection).toBeInTheDocument()
    expect(screen.getAllByTestId('partial-evidence-card')).toHaveLength(2)
    expect(partialSection.querySelectorAll('.record-card')).toHaveLength(0)
    expect(partialSection.querySelectorAll('[data-program-preview]')).toHaveLength(0)
    expect(container.querySelectorAll('.record-card')).toHaveLength(0)
  })

  it('resolves verified programs by program.id as well as slug in resolveUnifiedProgram', async () => {
    const data = bundleSchema.parse({ sources, cities, universities, programs, scholarships, admissionCycles })
    const resolvedById = await resolveUnifiedProgram(
      'program-beihang-university-computer-science-and-technology-bachelor',
      TODAY,
      data,
    )
    expect(resolvedById).toBeDefined()
    expect(resolvedById?.canonical).toBe('beihang-university-computer-science-and-technology-bachelor')
    expect('program' in resolvedById!.item && resolvedById!.item.program.id).toBe(
      'program-beihang-university-computer-science-and-technology-bachelor',
    )

    const resolvedBySlug = await resolveUnifiedProgram(
      'beihang-university-computer-science-and-technology-bachelor',
      TODAY,
      data,
    )
    expect(resolvedBySlug?.canonical).toBe('beihang-university-computer-science-and-technology-bachelor')
  })
})
