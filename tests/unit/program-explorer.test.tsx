import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import admissionCyclesJson from '../../content/data/admission-cycles.json'
import programsJson from '../../content/data/programs.json'
import universitiesJson from '../../content/data/universities.json'
import { CollectedProgramCard } from '@/components/features/CollectedProgram'
import { filterDrawerLabel } from '@/components/features/CollapsibleFilterDrawer'
import { ProgramExplorer } from '@/components/features/ProgramExplorer'
import { ProgramExplorerV2 } from '@/components/features/ProgramExplorerV2'
import { ProgramCard } from '@/components/features/RecordCards'
import { ScholarshipExplorerV2 } from '@/components/features/ScholarshipExplorerV2'
import type { LaunchLocale } from '@/i18n/config'
import { getMessages } from '@/i18n/messages'
import { classifyProgramField } from '@/lib/data/fields'
import { parseProgramCatalogFilters } from '@/lib/program-catalog'
import { parseScholarshipCatalogFilters, type ScholarshipCatalogResult } from '@/lib/scholarship-catalog'
import { filterPrograms } from '@/lib/search'
import type { AdmissionCycle, Program, University } from '@/lib/data/types'
import type { CollectedProgramItem, UnifiedProgramResult } from '@/lib/unified-programs'

const programs = programsJson as Program[]
const universities = universitiesJson as University[]
const admissionCycles = admissionCyclesJson as AdmissionCycle[]

describe('ProgramExplorer', () => {
  it('normalizes a legacy discipline deep link into the complete field taxonomy', () => {
    const engineeringPrograms = programs
      .filter((program) => classifyProgramField(program) === 'engineering-technology')
      .slice(0, 8)
    const comparisonPrograms = programs
      .filter((program) => classifyProgramField(program) !== 'engineering-technology')
      .slice(0, 2)
    const samplePrograms = [...engineeringPrograms, ...comparisonPrograms]

    render(
      <ProgramExplorer
        programs={samplePrograms}
        universities={universities}
        cycles={admissionCycles}
        locale="en"
        messages={getMessages('en')}
        initialDiscipline="engineering"
      />,
    )

    expect(screen.getByLabelText('Field')).toHaveValue('engineering-technology')
    expect(screen.getByText(`${engineeringPrograms.length} programs`)).toBeVisible()
  })

  it('surfaces verified Chinese degree programs in the Chinese language and culture field', () => {
    const baseFilters = { query: '', discipline: 'chinese-language', language: '', dateStatus: '', tuition: '' }
    const masters = filterPrograms(programs, universities, admissionCycles, {
      ...baseFilters,
      degree: 'master',
    })
    const bachelors = filterPrograms(programs, universities, admissionCycles, {
      ...baseFilters,
      degree: 'bachelor',
    })
    const nonDegreeLanguage = programs.find((program) => program.degreeLevel === 'language')

    expect(masters.map((program) => program.id)).toContain('program-changan-university-international-chinese-education-master')
    expect(bachelors.map((program) => program.id)).toContain('program-nankai-university-chinese-language-and-literature-bachelor')
    expect(masters.every((program) => program.degreeLevel === 'master')).toBe(true)
    expect(bachelors.every((program) => program.degreeLevel === 'bachelor')).toBe(true)
    expect(nonDegreeLanguage).toBeDefined()
    expect(masters.map((program) => program.id)).not.toContain(nonDegreeLanguage?.id)
  })

  it.each([
    'MTCSOL',
    '国际中文教育',
    'Международное преподавание китайского языка',
  ])('indexes Chinese-program titles and aliases across languages: %s', (query) => {
    const matches = filterPrograms(programs, universities, admissionCycles, {
      query,
      degree: 'master',
      discipline: 'chinese-language',
      language: '',
      dateStatus: '',
      tuition: '',
    })

    expect(matches.length).toBeGreaterThan(0)
    expect(matches.every((program) => program.degreeLevel === 'master')).toBe(true)
  })

  it('paginates partialItems with partialPage and renders 学位待核实, 来源声明·待官网核验, and 所属高校有适用奖学金 badges', () => {
    const collectedItem: CollectedProgramItem = {
      collected: {
        id: 'sicas-partial-1',
        sourceId: 'sicas',
        schoolId: 'sicas-1',
        schoolName: 'Sample University',
        provider: 'SICAS',
        name: 'Applied Robotics',
        sourceUrl: 'https://www.sicas.com.cn/sample',
        fetchedAt: '2026-12-10T00:00:00Z',
        status: 'extracted',
        official: false,
        admissionYear: null,
        fields: {
          language: 'English',
          startDate: 'Sep 2027',
          deadline: 'Jun 30, 2027',
        },
      },
      university: universities[0],
      languages: ['English'],
      sources: [],
      sourceDeclared: {
        intake: 'autumn',
        deadline: '2027-06-30',
        applicationState: 'open',
        annualTuitionCny: null,
        degreePendingVerification: true,
      },
      scholarshipLinkage: {
        kind: 'university_scope',
        scholarshipNames: ['Example University Scholarship'],
      },
    }

    const result: UnifiedProgramResult = {
      items: [],
      partialItems: [collectedItem],
      partialTotal: 30,
      partialPage: 1,
      partialPageCount: 2,
      partialPageSize: 24,
      revision: 'rev-1',
      sourceConditionsUnknown: 30,
      filters: parseProgramCatalogFilters({ degree: 'master', language: 'English', page: '1' }),
      total: 0,
      totalExact: true,
      page: 1,
      pageCount: 0,
      pageSize: 24,
      universityOptions: [],
      cityOptions: [],
    }

    render(
      <ProgramExplorerV2
        result={result}
        locale="zh"
        messages={getMessages('zh')}
        today="2026-12-14"
      />,
    )

    const partialSection = screen.getByTestId('partial-evidence-results')
    expect(partialSection).toHaveTextContent('学位待核实')
    expect(partialSection).toHaveTextContent('所属高校有适用奖学金，请核实具体专业资格')
    expect(partialSection).toHaveTextContent('来源声明·待官网核验')

    const partialNext = partialSection.querySelector('a[rel="next"]')
    expect(partialNext).toHaveAttribute('href', expect.stringContaining('partialPage=2'))
    expect(partialNext).toHaveAttribute('href', expect.stringContaining('degree=master'))
    expect(partialNext).toHaveAttribute('href', expect.stringContaining('language=English'))

    render(
      <CollectedProgramCard
        item={collectedItem}
        locale="zh"
        messages={getMessages('zh')}
      />,
    )
    expect(screen.getAllByText('所属高校有适用奖学金，请核实具体专业资格').length).toBeGreaterThanOrEqual(2)
    expect(screen.getAllByText('来源声明·待官网核验').length).toBeGreaterThanOrEqual(2)
  })

  it('renders Needs refresh and lastVerified date on expired-review official ProgramCard', () => {
    const expiredProgram: Program = {
      ...programs[0]!,
      status: 'verified',
      verifiedAt: '2026-06-01',
      reviewAfter: '2026-07-01',
      needsRefresh: true,
    }
    const { container } = render(
      <ProgramCard
        program={expiredProgram}
        university={universities[0]}
        locale="en"
        messages={getMessages('en')}
        today="2026-12-14"
      />,
    )

    expect(container.querySelector('[data-needs-refresh="true"]')).toHaveTextContent('Needs refresh')
    expect(container.querySelector('[data-last-verified="2026-06-01"]')).toHaveTextContent('Jun 1, 2026')
  })

  it('renders compact mobile filter drawer collapsed by default with active filter count in ProgramExplorerV2', () => {
    const baseResult: UnifiedProgramResult = {
      items: [],
      partialItems: [],
      partialTotal: 0,
      partialPage: 1,
      partialPageCount: 0,
      partialPageSize: 24,
      revision: 'rev-1',
      sourceConditionsUnknown: 0,
      filters: parseProgramCatalogFilters({
        q: 'robotics',
        degree: 'master',
        language: 'English',
        qsRankMax: '100',
      }),
      total: 12,
      totalExact: true,
      page: 1,
      pageCount: 1,
      pageSize: 24,
      universityOptions: [],
      cityOptions: [],
    }

    const { container, rerender } = render(
      <ProgramExplorerV2
        result={baseResult}
        locale="en"
        messages={getMessages('en')}
        today="2026-12-14"
      />,
    )

    const toggle = screen.getByTestId('mobile-filter-toggle')
    const drawer = screen.getByTestId('collapsible-filter-drawer')
    expect(toggle).toHaveAttribute('type', 'button')
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    expect(toggle).toHaveAttribute('aria-controls', 'program-filters-drawer')
    expect(toggle).toHaveTextContent('Filters (3)')
    expect(drawer).toHaveAttribute('id', 'program-filters-drawer')
    expect(drawer).toHaveAttribute('data-open', 'false')

    // All GET form controls remain in the form even while collapsed on mobile.
    expect(container.querySelector('form[method="get"] select[name="degree"]')).toHaveValue('master')
    expect(container.querySelector('form[method="get"] select[name="language"]')).toHaveValue('English')
    expect(container.querySelector('form[method="get"] select[name="qsRankMax"]')).toHaveValue('100')

    fireEvent.click(toggle)
    expect(toggle).toHaveAttribute('aria-expanded', 'true')
    expect(drawer).toHaveAttribute('data-open', 'true')

    fireEvent.click(toggle)
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    expect(drawer).toHaveAttribute('data-open', 'false')

    // Only query active (no dropdown filters) shows plain Filters label without count.
    rerender(
      <ProgramExplorerV2
        result={{
          ...baseResult,
          filters: parseProgramCatalogFilters({ q: 'robotics' }),
        }}
        locale="en"
        messages={getMessages('en')}
        today="2026-12-14"
      />,
    )
    expect(screen.getByTestId('mobile-filter-toggle')).toHaveTextContent(/^Filters$/)
  })

  it('renders compact mobile filter drawer collapsed by default with active filter count in ScholarshipExplorerV2', () => {
    const result: ScholarshipCatalogResult = {
      items: [],
      filters: parseScholarshipCatalogFilters({ funding: 'full-tuition', institution: 'tsinghua' }),
      total: 8,
      totalExact: true,
      page: 1,
      pageCount: 1,
      pageSize: 24,
      universityOptions: [{ value: 'tsinghua', name: { en: 'Tsinghua University', zh: '清华大学' } }],
    }

    const { container } = render(
      <ScholarshipExplorerV2
        result={result}
        locale="en"
        messages={getMessages('en')}
        today="2026-12-14"
      />,
    )

    const toggle = screen.getByTestId('mobile-filter-toggle')
    const drawer = screen.getByTestId('collapsible-filter-drawer')
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    expect(toggle).toHaveAttribute('aria-controls', 'scholarship-filters-drawer')
    expect(toggle).toHaveTextContent('Filters (2)')
    expect(drawer).toHaveAttribute('id', 'scholarship-filters-drawer')
    expect(drawer).toHaveAttribute('data-open', 'false')
    expect(container.querySelector('form[method="get"] select[name="funding"]')).toHaveValue('full-tuition')
    expect(container.querySelector('form[method="get"] select[name="institution"]')).toHaveValue('tsinghua')

    fireEvent.click(toggle)
    expect(toggle).toHaveAttribute('aria-expanded', 'true')
    expect(drawer).toHaveAttribute('data-open', 'true')
  })

  it.each<LaunchLocale>(['en', 'zh', 'ru', 'de', 'fr', 'es'])(
    'localizes mobile filter toggle label in %s',
    (locale) => {
      const result: UnifiedProgramResult = {
        items: [],
        partialItems: [],
        partialTotal: 0,
        partialPage: 1,
        partialPageCount: 0,
        partialPageSize: 24,
        revision: 'rev-1',
        sourceConditionsUnknown: 0,
        filters: parseProgramCatalogFilters({ degree: 'master' }),
        total: 1,
        totalExact: true,
        page: 1,
        pageCount: 1,
        pageSize: 24,
        universityOptions: [],
        cityOptions: [],
      }

      render(
        <ProgramExplorerV2
          result={result}
          locale={locale}
          messages={getMessages(locale)}
          today="2026-12-14"
        />,
      )

      expect(screen.getByTestId('mobile-filter-toggle')).toHaveTextContent(`${filterDrawerLabel(locale)} (1)`)
    },
  )
})
