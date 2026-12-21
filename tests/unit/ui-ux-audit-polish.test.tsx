import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import admissionCyclesJson from '../../content/data/admission-cycles.json'
import programsJson from '../../content/data/programs.json'
import scholarshipsJson from '../../content/data/scholarships.json'
import universitiesJson from '../../content/data/universities.json'
import { DecisionToolsSuite } from '@/components/features/DecisionToolsSuite'
import { ProgramExplorerV2 } from '@/components/features/ProgramExplorerV2'
import { ScholarshipExplorerV2 } from '@/components/features/ScholarshipExplorerV2'
import { StudentMatch } from '@/components/features/StudentMatch'
import { UniversityExplorerV2 } from '@/components/features/UniversityExplorerV2'
import { VerificationBadge, type VerificationStatus } from '@/components/ui/VerificationBadge'
import { launchLocales, type LaunchLocale } from '@/i18n/config'
import { cvSummaryCopy } from '@/i18n/cv-match-entry'
import { getMessages } from '@/i18n/messages'
import type { AdmissionCycle, Program, Scholarship, University } from '@/lib/data/types'
import { parseProgramCatalogFilters, type ProgramCatalogResult } from '@/lib/program-catalog'
import {
  parseScholarshipCatalogFilters,
  selectScholarshipCurrentCycle,
  type ScholarshipCatalogResult,
} from '@/lib/scholarship-catalog'
import { CURATED_DEFAULT_UNIVERSITIES } from '@/lib/tools/decision-helpers'
import { parseUniversityCatalogFilters, type UniversityCatalogResult } from '@/lib/university-catalog'

vi.mock('next/navigation', () => ({
  usePathname: () => '/en/match',
  useSearchParams: () => new URLSearchParams(),
}))

const programs = programsJson as Program[]
const scholarships = scholarshipsJson as Scholarship[]
const universities = universitiesJson as University[]
const admissionCycles = admissionCyclesJson as AdmissionCycle[]
const TEST_TODAY = '2026-12-21'

function universityResult(overrides: Partial<UniversityCatalogResult> = {}): UniversityCatalogResult {
  return {
    items: [],
    filters: parseUniversityCatalogFilters({}),
    total: 0,
    totalExact: true,
    page: 1,
    pageCount: 1,
    pageSize: 24,
    cityOptions: [{ value: 'beijing', name: { en: 'Beijing', zh: '北京' } }],
    ...overrides,
  }
}

afterEach(() => {
  cleanup()
  vi.unstubAllEnvs()
  vi.restoreAllMocks()
})

describe('UI/UX audit polish regression suite', () => {
  describe('UniversityExplorerV2 collapsible mobile filter drawer', () => {
    it('renders mobile-filter-toggle and collapsible-filter-drawer while keeping search form and #university-search intact', () => {
      const result = universityResult({
        filters: parseUniversityCatalogFilters({
          city: 'beijing',
          discipline: 'engineering-technology',
          q: 'tsinghua',
        }),
        total: 12,
      })

      const { container } = render(
        <UniversityExplorerV2
          result={result}
          locale="en"
          messages={getMessages('en')}
        />,
      )

      const form = container.querySelector('form[role="search"]')
      expect(form).not.toBeNull()

      const searchInput = container.querySelector('#university-search')
      expect(searchInput).not.toBeNull()
      expect(searchInput).toHaveValue('tsinghua')

      const toggle = screen.getByTestId('mobile-filter-toggle')
      const drawer = screen.getByTestId('collapsible-filter-drawer')
      expect(toggle).toHaveAttribute('type', 'button')
      expect(toggle).toHaveAttribute('aria-expanded', 'false')
      expect(toggle).toHaveTextContent('Filters (2)')
      expect(drawer).toHaveAttribute('data-open', 'false')

      expect(container.querySelector('form[method="get"] select[name="city"]')).toHaveValue('beijing')
      expect(container.querySelector('form[method="get"] select[name="discipline"]')).toHaveValue('engineering-technology')

      fireEvent.click(toggle)
      expect(toggle).toHaveAttribute('aria-expanded', 'true')
      expect(drawer).toHaveAttribute('data-open', 'true')

      fireEvent.click(toggle)
      expect(toggle).toHaveAttribute('aria-expanded', 'false')
      expect(drawer).toHaveAttribute('data-open', 'false')
    })

    it.each<LaunchLocale>(launchLocales)(
      'renders localized mobile-filter-toggle and collapsible-filter-drawer in %s',
      (locale) => {
        const result = universityResult({
          filters: parseUniversityCatalogFilters({ city: 'beijing' }),
          total: 3,
        })

        render(
          <UniversityExplorerV2
            result={result}
            locale={locale}
            messages={getMessages(locale)}
          />,
        )

        expect(screen.getByTestId('mobile-filter-toggle')).toBeInTheDocument()
        expect(screen.getByTestId('collapsible-filter-drawer')).toBeInTheDocument()
      },
    )
  })

  describe('VerificationBadge prefix deduplication', () => {
    it('deduplicates Verified prefix when verifiedDateLabel starts with statusLabel', () => {
      render(
        <VerificationBadge
          status="verified"
          verifiedAt="2026-07-16"
          locale="en"
          verifiedDateLabel="Verified on"
        />,
      )

      expect(screen.getByText('Verified on Jul 16, 2026')).toBeVisible()
      expect(screen.queryByText(/Verified\s*·\s*Verified on/)).toBeNull()
    })

    it('preserves Verified · Checked Sep 28, 2026 for default verifiedDateLabel', () => {
      render(
        <VerificationBadge
          status="verified"
          verifiedAt="2026-09-28"
          locale="en"
        />,
      )

      expect(screen.getByText('Verified · Checked Sep 28, 2026')).toBeVisible()
    })

    it('does not throw when an unexpected runtime status is passed', () => {
      expect(() =>
        render(
          <VerificationBadge
            status={'unknown-status' as VerificationStatus}
            verifiedAt="2026-09-28"
            locale="en"
          />,
        ),
      ).not.toThrow()

      expect(screen.getByText('Checked Sep 28, 2026')).toBeVisible()
    })
  })

  describe('DecisionToolsSuite 6-tool navigation and heading hierarchy', () => {
    it.each<LaunchLocale>(launchLocales)(
      'renders 6 quick-jump links including #professor-outreach-kit and #csca-prep-guide without h2->h4 skips in %s',
      (locale) => {
        const { container } = render(
          <DecisionToolsSuite
            locale={locale}
            universities={CURATED_DEFAULT_UNIVERSITIES}
          />,
        )

        const nav = container.querySelector('nav')
        expect(nav).not.toBeNull()

        const links = within(nav as HTMLElement).getAllByRole('link')
        expect(links).toHaveLength(6)

        const hrefs = links.map((link) => link.getAttribute('href'))
        expect(hrefs).toContain('#professor-outreach-kit')
        expect(hrefs).toContain('#csca-prep-guide')

        // No h2 -> h4 heading skips inside DecisionToolsSuite (.subBox uses h3)
        expect(container.querySelectorAll('[class*="subBox"] h4')).toHaveLength(0)
        expect(container.querySelectorAll('[class*="subBox"] h3').length).toBeGreaterThan(0)
        const levels = Array.from(container.querySelectorAll('h2, h3, h4, h5, h6')).map((el) => Number(el.tagName[1]))
        expect(levels[0]).toBe(2)
        for (let i = 1; i < levels.length; i += 1) {
          expect(levels[i]).toBeLessThanOrEqual(levels[i - 1]! + 1)
        }
      },
    )
  })

  describe('StudentMatch idle fileStatus & upfront paste button', () => {
    it.each<[string, Record<string, string> | undefined]>([
      ['without initialFilters', undefined],
      ['with initialFilters', { degree: 'master', language: 'English' }],
    ])('does not render empty .fileStatus before upload/read/notice while keeping paste button visible (%s)', (_case, initialFilters) => {
      const { container } = render(
        <StudentMatch
          locale="en"
          intakeOptions={['2027-spring', '2027-autumn']}
          initialFilters={initialFilters}
        />,
      )

      expect(container.querySelector('[class*="fileStatus"]')).toBeNull()

      const pasteButton = screen.getByRole('button', { name: cvSummaryCopy('en').pasteToggle })
      expect(pasteButton).toBeVisible()

      fireEvent.click(pasteButton)
      expect(screen.getByPlaceholderText(cvSummaryCopy('en').pastePlaceholder)).toBeVisible()
    })
  })

  describe('Catalog explorer heading hierarchy', () => {
    it('provides an h2 results landmark before h3 cards in ProgramExplorerV2 and ScholarshipExplorerV2', () => {
      const sampleProgram = programs[0]!
      const sampleUniversity = universities.find((u) => u.id === sampleProgram.universityId) ?? universities[0]!
      const sampleCycle = admissionCycles.find((c) => c.programId === sampleProgram.id)

      const progResult: ProgramCatalogResult = {
        items: [{ program: sampleProgram, university: sampleUniversity, cycle: sampleCycle, latestTuitionReference: undefined }],
        filters: parseProgramCatalogFilters({}),
        total: 1,
        totalExact: true,
        page: 1,
        pageCount: 1,
        pageSize: 24,
        universityOptions: [],
        cityOptions: [],
      }

      const { container: progContainer } = render(
        <ProgramExplorerV2
          result={progResult}
          locale="en"
          messages={getMessages('en')}
          today={TEST_TODAY}
        />,
      )

      const progHeadings = Array.from(progContainer.querySelectorAll('h2, h3')).map((el) => Number(el.tagName[1]))
      expect(progHeadings[0]).toBe(2)
      expect(progHeadings).toContain(3)

      const sampleScholarship = scholarships[0]!
      const schResult: ScholarshipCatalogResult = {
        items: [
          {
            scholarship: sampleScholarship,
            universities: [],
            programs: [],
            currentCycle: selectScholarshipCurrentCycle(sampleScholarship, TEST_TODAY),
          },
        ],
        filters: parseScholarshipCatalogFilters({}),
        total: 1,
        totalExact: true,
        page: 1,
        pageCount: 1,
        pageSize: 24,
        universityOptions: [],
      }

      const { container: schContainer } = render(
        <ScholarshipExplorerV2
          result={schResult}
          locale="en"
          messages={getMessages('en')}
          today={TEST_TODAY}
        />,
      )

      const schHeadings = Array.from(schContainer.querySelectorAll('h2, h3')).map((el) => Number(el.tagName[1]))
      expect(schHeadings[0]).toBe(2)
      expect(schHeadings).toContain(3)
    })
  })
})
