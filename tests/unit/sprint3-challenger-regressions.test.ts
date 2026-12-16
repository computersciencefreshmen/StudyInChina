import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import os from 'node:os'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { gunzipSync } from 'node:zlib'
import { NextRequest } from 'next/server'
import { afterEach, describe, expect, it, vi } from 'vitest'

vi.mock('server-only', () => ({}))

import { fieldRecordScopeSha256, fieldValueSha256, type FieldVerification } from '@/lib/data/field-verification'
import { identityFingerprint, type IdentityAcceptance } from '@/lib/data/identity-acceptance'
import { isEligibleScholarship, scholarshipAppliesToProgram, scholarshipAppliesToUniversity } from '@/lib/data/scholarship-scope'
import {
  resolveProgramLifecycle,
  selectArchivedAlternatives,
  selectUnifiedOfficialBundle,
  selectUnifiedProgramForDetail,
} from '@/lib/data/publication'
import type { AdmissionCycle, City, DataBundle, Program, Scholarship, Source, University } from '@/lib/data/types'
import { parseProgramCatalogFilters, programCatalogHref, selectProgramCatalogItems } from '@/lib/program-catalog'
import { resolveProgramRouteLifecycle } from '@/lib/program-lifecycle-redirects'
import { isWithdrawnProgramSlugOrId, programWithdrawalReason } from '@/lib/program-publication-policy.mjs'
import { isIndexableProgram } from '@/lib/seo/indexability'
import { expandedStudentMatchCatalog } from '@/lib/student-matching-data'
import type { ThirdPartyProgram } from '@/lib/third-party-programs'
import {
  collectedDegree,
  combineProgramRecords,
  parseAnnualTuitionCny,
  parseCollectedApplicationState,
  parseCollectedDeadline,
  parseCollectedIntake,
  parseCollectedIntakes,
  queryUnifiedProgramData,
  recoverCollectedDegree,
  resolveUnifiedProgram,
  unifiedProgramSlug,
} from '@/lib/unified-programs'
import { proxy } from '@/proxy'
import { runTier3Inspection } from '../../scripts/maintenance/inspect-tier3-longtail'

type SicasParserModule = {
  explicitProgrammeAward: (section: Element | null) => { value: string; quote: string } | null
  parseDurationYears?: (duration: string) => number | null
  parseSicasProgram: (
    html: string,
    options: { source?: { sourceId?: string; schoolId?: string }; sourceUrl: string; fetchedAt?: string },
  ) => { fields: Record<string, string | undefined> } | null
  recoverSicasDegree: (
    recordOrFields: {
      name?: string
      fields?: Record<string, string | undefined>
      fieldEvidence?: Record<string, { text?: string; selector?: string }>
    },
    nameArg?: string,
  ) => { degree: string; evidenceText: string; selector: string; reason: string } | null
}

type SicasCollectorModule = {
  collectSicasBatch: (options: {
    sources?: unknown[]
    state?: Record<string, unknown>
    limit?: number
    environment?: Record<string, string | undefined>
    fetcher?: typeof fetch
    sleeper?: (ms: number) => Promise<void>
    now?: () => number
  }) => Promise<{
    records: Array<{ id: string; fields: Record<string, string | undefined> }>
    summary: { captured: number; requests: number }
  }>
}

type ProgramCatalogFeedModule = {
  isValidDegreeEvidence: (value: string, quoteText: string, record?: unknown) => boolean
}

const require = createRequire(import.meta.url)
const {
  explicitProgrammeAward,
  parseDurationYears,
  parseSicasProgram,
  recoverSicasDegree,
} = require('../../scripts/harvest/sicas-parser.mjs') as SicasParserModule
const { isValidDegreeEvidence } = require('../../scripts/ingestion/program-catalog-feed.mjs') as ProgramCatalogFeedModule

const TODAY = '2026-12-14'

const audit = {
  status: 'verified' as const,
  verifiedAt: '2026-12-01',
  reviewAfter: '2027-12-01',
  sourceIds: ['official-source'],
}

const officialSource: Source = {
  id: 'official-source',
  title: 'Official Admissions Portal',
  publisher: 'Test University',
  kind: 'admissions',
  language: 'en',
  url: 'https://uni.edu.cn/admissions',
  accessedAt: '2026-12-01',
  official: true,
}

const beijing: City = {
  ...audit,
  id: 'city-beijing',
  slug: 'beijing',
  name: { en: 'Beijing', zh: '北京' },
  province: { en: 'Beijing', zh: '北京' },
  region: 'north',
  coordinates: { lat: 39.9, lng: 116.4 },
  overview: null,
  climate: null,
  foodHighlights: [],
  sights: [],
}

const shanghai: City = {
  ...audit,
  id: 'city-shanghai',
  slug: 'shanghai',
  name: { en: 'Shanghai', zh: '上海' },
  province: { en: 'Shanghai', zh: '上海' },
  region: 'east',
  coordinates: { lat: 31.2, lng: 121.5 },
  overview: null,
  climate: null,
  foodHighlights: [],
  sights: [],
}

const alphaUni: University = {
  ...audit,
  id: 'uni-alpha',
  slug: 'alpha-university',
  name: { en: 'Alpha University', zh: '阿尔法大学' },
  cityId: beijing.id,
  region: 'north',
  officialUrl: 'https://alpha.edu.cn',
  admissionsUrl: 'https://alpha.edu.cn/admissions',
  summary: null,
  featured: false,
  rankings: [
    {
      system: 'qs',
      year: 2027,
      rankMin: 50,
      rankMax: 50,
      rankLabel: '50',
      sourceUrl: 'https://www.topuniversities.com/alpha',
      checkedAt: '2026-12-01',
    },
  ],
}

const betaUni: University = {
  ...audit,
  id: 'uni-beta',
  slug: 'beta-university',
  name: { en: 'Beta University', zh: '贝塔大学' },
  cityId: shanghai.id,
  region: 'east',
  officialUrl: 'https://beta.edu.cn',
  admissionsUrl: 'https://beta.edu.cn/admissions',
  summary: null,
  featured: false,
}

function makeProgram(overrides: Partial<Program> & { id: string }): Program {
  const { id, ...rest } = overrides
  return {
    ...audit,
    id,
    slug: id,
    universityId: alphaUni.id,
    name: { en: `Program ${id}`, zh: `项目 ${id}` },
    degreeLevel: 'master',
    discipline: 'engineering',
    teachingLanguages: ['English'],
    durationMonths: 24,
    programUrl: `https://alpha.edu.cn/programs/${id}`,
    applyUrl: `https://alpha.edu.cn/apply/${id}`,
    languageRequirements: [],
    verificationScope: 'complete',
    details: {
      faculty: { en: 'Engineering' },
      overview: { en: 'Overview' },
      qualification: { en: 'Master degree' },
      studyMode: 'full-time',
      languagePolicy: { en: 'English' },
      curriculumHighlights: [{ en: 'Core' }],
      eligibility: [{ en: 'Bachelor' }],
      applicationMaterials: [{ en: 'Transcript' }],
    },
    ...rest,
  }
}

function makeCycle(overrides: Partial<AdmissionCycle> & { id: string; programId: string }): AdmissionCycle {
  const { id, programId, ...rest } = overrides
  return {
    ...audit,
    id,
    programId,
    academicYear: '2027-2028',
    intake: 'autumn',
    teachingLanguage: 'English',
    applicationRound: 'General',
    opensOn: '2026-10-01',
    closesOn: '2027-05-31',
    dateStatus: 'published',
    tuitionCny: 30_000,
    tuitionPeriod: 'academic-year',
    tuitionStatus: 'confirmed',
    applicationFeeCny: 800,
    ...rest,
  }
}

function makeCollected(id: string, overrides: Partial<ThirdPartyProgram> = {}): ThirdPartyProgram {
  return {
    id,
    sourceId: id,
    schoolId: 'sicas-100',
    schoolName: 'Alpha University',
    provider: 'SICAS',
    name: `Collected ${id}`,
    sourceUrl: `https://www.sicas.com.cn/School/100/Alpha/${id.replace(/\D/g, '') || '1'}/Prog`,
    fetchedAt: '2026-12-10T00:00:00Z',
    status: 'extracted',
    official: false,
    admissionYear: null,
    fields: { language: 'English' },
    ...overrides,
  }
}

function makeScholarship(overrides: Partial<Scholarship> & { id: string }): Scholarship {
  const { id, ...rest } = overrides
  return {
    ...audit,
    id,
    slug: id,
    name: { en: `Scholarship ${id}` },
    providerType: 'university',
    universityIds: [alphaUni.id],
    programIds: [],
    coverage: { tuition: 'full', accommodation: 'none', insurance: false, stipendCnyPerMonth: null },
    deadline: '2027-06-30',
    applicationUrl: 'https://alpha.edu.cn/scholarships',
    summary: { en: 'Scholarship summary' },
    ...rest,
  }
}

const tempDirs: string[] = []
function createTempDir(): string {
  const dir = path.join(os.tmpdir(), `sic-challenger-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`)
  mkdirSync(dir, { recursive: true })
  tempDirs.push(dir)
  return dir
}

afterEach(() => {
  while (tempDirs.length > 0) {
    rmSync(tempDirs.pop()!, { recursive: true, force: true })
  }
})

describe('R1 Challenger Probes: SICAS degree recovery false-positive traps & collectedDegree', () => {
  it('rejects conflicting prerequisites, ambiguous durations, and alternative degree awards', () => {
    // Prerequisite with conflicting / missing duration must stay null
    expect(
      recoverSicasDegree({
        name: 'Advanced Engineering',
        fields: { requirements: "Bachelor's degree holders may apply.", duration: '4 Years' },
      }),
    ).toBeNull()
    expect(
      recoverSicasDegree({
        name: 'Advanced Engineering',
        fields: { requirements: "Bachelor's degree holders may apply." },
      }),
    ).toBeNull()
    expect(
      recoverSicasDegree({
        name: 'Executive Seminar',
        fields: { requirements: "Master's degree holders only.", duration: '1 Year' },
      }),
    ).toBeNull()
    expect(
      recoverSicasDegree({
        name: 'General Studies Track',
        fields: { requirements: 'High school graduates are eligible.', duration: '1 Year' },
      }),
    ).toBeNull()
    expect(
      recoverSicasDegree({
        name: 'Vocational Track',
        fields: { requirements: 'Senior high school diploma required.', duration: '2 Years' },
      }),
    ).toBeNull()

    // Multiple prerequisite levels in the same requirements block -> null
    expect(
      recoverSicasDegree({
        name: 'Joint Research Program',
        fields: {
          requirements: "Bachelor's degree holders or Master's degree holders may apply.",
          duration: '3 Years',
        },
      }),
    ).toBeNull()

    // Alternative award headings must never collapse to a single degree
    expect(
      recoverSicasDegree({
        name: 'Dual Track',
        fields: { description: 'Degree Awarded: Bachelor or Master' },
      }),
    ).toBeNull()
    expect(
      recoverSicasDegree({
        name: 'Dual Track',
        fields: { description: 'Degree Awarded: Bachelor / Master' },
      }),
    ).toBeNull()
    expect(
      recoverSicasDegree({
        name: 'Dual Track',
        fields: { description: 'Degree Awarded: Bachelor or Master.' },
      }),
    ).toBeNull()
    expect(
      recoverSicasDegree({
        name: 'Dual Track',
        fields: { description: "Applicants may be awarded a Bachelor's degree or Master's degree." },
      }),
    ).toBeNull()
    expect(
      recoverSicasDegree({
        name: 'Certificate Track',
        fields: { description: "Students cannot be awarded a Bachelor's degree." },
      }),
    ).toBeNull()
    expect(
      recoverSicasDegree({
        name: 'Graduate Track',
        fields: { description: "Degree Awarded: Applicants holding a Bachelor's degree will be awarded a Master's degree." },
      }),
    ).toBeNull()

    // HTML parser award extractor rejects alternatives and prerequisite-contaminated awards
    const parseAward = (innerHtml: string) => {
      const html = `<!doctype html><body>
        <div class="sc-info"><h1 class="sc-title">Dual Track</h1><div class="sc-name">Alpha University</div></div>
        <aside><div class="sidebar-detail"><div class="item"><div class="name">Teaching Language</div><div class="des">English</div></div></div></aside>
        <div id="about-program"><div class="cards-text">${innerHtml}</div></div>
      </body>`
      return parseSicasProgram(html, {
        sourceUrl: 'https://www.sicas.com.cn/School/1/Alpha/99/Dual',
        fetchedAt: '2026-12-10T00:00:00Z',
      })
    }
    expect(parseAward('<b>Degree Awarded</b><p>Bachelor or Master</p>')?.fields.degree).toBeUndefined()
    expect(parseAward('<b>Degree Awarded</b><p>Bachelor / Master</p>')?.fields.degree).toBeUndefined()
    expect(explicitProgrammeAward(null)).toBeNull()
  })

  it('guards 1-year Chinese language boilerplate while still recovering genuine Master programs', () => {
    // 1-year language course with stale Master boilerplate -> Non-Degree
    const languageCourse = recoverSicasDegree({
      name: 'Chinese Language Intensive Study',
      fields: {
        duration: '1 Year',
        requirements: 'High school diploma.',
        description: 'Includes 1 year Chinese language study. This program is a Master degree preparation.',
      },
    })
    expect(languageCourse?.degree).toBe('Non-Degree')

    // Genuine 2-year Master mentioning 1 year Chinese language prep + plural Bachelor prereq -> Master
    const genuineMaster = recoverSicasDegree({
      name: 'International Economics',
      fields: {
        duration: '2 Years',
        requirements: "Bachelor's degree holders with HSK 4.",
        description: 'Students take 1 year Chinese language before core seminars.',
      },
    })
    expect(genuineMaster?.degree).toBe('Master')

    // Plural prerequisite regressions ("holders" / "graduates") across Doctorate & Bachelor
    expect(
      recoverSicasDegree({
        name: 'Quantum Computing',
        fields: { duration: '4 Years', requirements: "Master's degree holders may apply." },
      })?.degree,
    ).toBe('Doctorate')
    expect(
      recoverSicasDegree({
        name: 'Civil Engineering',
        fields: { duration: '4 Years', requirements: 'High school graduates may apply.' },
      })?.degree,
    ).toBe('Bachelor')

    // Foundation/preparatory title must win over embedded target degree keyword
    expect(
      recoverCollectedDegree(
        makeCollected('sicas-prep-bach', {
          name: 'Preparatory Program for Bachelor of Engineering',
          fields: {},
        }),
      ),
    ).toBe('foundation')

    // Genuine Master with explicit description statement + 1 year Chinese language mention -> Master
    const explicitMaster = recoverSicasDegree({
      name: 'Applied Linguistics',
      fields: {
        duration: '2 Years',
        description: 'Students may take 1 year Chinese language training. This program is a 2-year Master degree program.',
      },
    })
    expect(explicitMaster?.degree).toBe('Master')

    // Multi-level title must remain ambiguous (undefined) in runtime recovery
    expect(recoverCollectedDegree(makeCollected('sicas-ambig', { name: 'Bachelor / Master Joint Computing', fields: {} }))).toBeUndefined()
  })

  it('maps collectedDegree() edge variants and gates hasNarrowingFilter on degree vs empty {}', () => {
    expect(collectedDegree('Associate')).toBe('other')
    expect(collectedDegree('Associate Degree')).toBe('other')
    expect(collectedDegree("Associate's Degree")).toBe('other')
    expect(collectedDegree('Ph.D.')).toBe('doctorate')
    expect(collectedDegree('Ph.D. Program')).toBe('doctorate')
    expect(collectedDegree('Bachelor Degree')).toBe('bachelor')
    expect(collectedDegree("Master's Program")).toBe('master')
    expect(collectedDegree('专科')).toBe('other')
    expect(collectedDegree('大专')).toBe('other')
    expect(collectedDegree('非学历')).toBe('other')
    expect(collectedDegree('预科')).toBe('foundation')
    expect(collectedDegree('Bachelor or Master')).toBeUndefined()

    const bundle: DataBundle = {
      sources: [officialSource],
      cities: [beijing],
      universities: [alphaUni],
      programs: [makeProgram({ id: 'off-master', degreeLevel: 'master' })],
      admissionCycles: [],
      scholarships: [],
    }
    const feed = [
      makeCollected('sicas-101', { name: 'Interdisciplinary Studies', fields: { language: 'English' } }),
      makeCollected('sicas-102', { name: 'Mechanical Engineering', fields: { degree: 'Bachelor', language: 'English' } }),
      makeCollected('sicas-103', { name: 'Chinese Studies', fields: { language: 'Chinese' } }),
    ]

    // Empty {} filters must NOT trigger partialItems
    const emptyRes = queryUnifiedProgramData(bundle, feed, parseProgramCatalogFilters({}), TODAY, 'r1-empty')
    expect(emptyRes.partialTotal).toBe(0)
    expect(emptyRes.partialItems).toEqual([])

    // Setting degree=master triggers hasNarrowingFilter:
    // - sicas-101 (unknown degree, English) -> partialItems
    // - sicas-102 (known bachelor != master) -> excluded from both items and partialItems
    // - sicas-103 (unknown degree, Chinese) -> excluded when language=English is also active
    const degreeRes = queryUnifiedProgramData(
      bundle,
      feed,
      parseProgramCatalogFilters({ degree: 'master', language: 'English' }),
      TODAY,
      'r1-deg',
    )
    expect(degreeRes.items.map(unifiedProgramSlug)).toEqual(['off-master'])
    expect(degreeRes.partialItems.map(unifiedProgramSlug)).toEqual(['sicas-101'])
  })
})

describe('R2 Challenger Probes: scholarship scope isolation & validity traps', () => {
  it('blocks CSC universityIds:[], program-scoped leakage, cross-province mismatches, and expired/draft/archived awards', () => {
    const citiesById = new Map([
      [beijing.id, beijing],
      [shanghai.id, shanghai],
    ])
    const universitiesById = new Map([
      [alphaUni.id, alphaUni],
      [betaUni.id, betaUni],
    ])

    // 1. CSC with universityIds: [] never acts as wildcard
    const cscEmpty = makeScholarship({ id: 'sch-csc-empty', providerType: 'csc', universityIds: [], programIds: [] })
    expect(scholarshipAppliesToUniversity(cscEmpty, alphaUni, citiesById, universitiesById)).toBe(false)

    // 2. Program-scoped scholarship never widens to sibling official or collected programs
    const p1 = makeProgram({ id: 'p1', universityId: alphaUni.id, name: { en: 'Target AI' } })
    const p2Sibling = makeProgram({ id: 'p2', universityId: alphaUni.id, name: { en: 'Sibling Data' } })
    const pArchived = makeProgram({ id: 'p-arch', universityId: alphaUni.id, status: 'archived', name: { en: 'Archived Law' } })
    const programScoped = makeScholarship({ id: 'sch-prog', providerType: 'university', programIds: ['p1'], universityIds: [alphaUni.id] })
    const archivedProgramScoped = makeScholarship({ id: 'sch-arch-prog', providerType: 'university', programIds: ['p-arch'], universityIds: [alphaUni.id] })

    expect(scholarshipAppliesToProgram(programScoped, p1)).toBe(true)
    expect(scholarshipAppliesToProgram(programScoped, p2Sibling)).toBe(false)
    expect(scholarshipAppliesToUniversity(programScoped, alphaUni, citiesById, universitiesById)).toBe(false)

    // 3. Provincial scholarship never matches another province (or mixed-province universityIds)
    const beijingProvincial = makeScholarship({
      id: 'sch-bj-prov',
      providerType: 'province',
      universityIds: [alphaUni.id],
      programIds: [],
    })
    const crossProvinceList = makeScholarship({
      id: 'sch-mixed-prov',
      providerType: 'province',
      universityIds: [alphaUni.id, betaUni.id],
      programIds: [],
    })
    expect(scholarshipAppliesToUniversity(beijingProvincial, betaUni, citiesById, universitiesById)).toBe(false)
    expect(scholarshipAppliesToUniversity(crossProvinceList, alphaUni, citiesById, universitiesById)).toBe(false)
    expect(scholarshipAppliesToUniversity(crossProvinceList, betaUni, citiesById, universitiesById)).toBe(false)

    // 4. Expired (< today), draft, and archived scholarships never link; deadline === today is inclusive
    expect(isEligibleScholarship({ status: 'verified', deadline: TODAY }, TODAY)).toBe(true)
    expect(isEligibleScholarship({ status: 'verified', deadline: '2026-12-13' }, TODAY)).toBe(false)
    expect(isEligibleScholarship({ status: 'draft', deadline: '2027-06-30' }, TODAY)).toBe(false)
    expect(isEligibleScholarship({ status: 'archived', deadline: '2027-06-30' }, TODAY)).toBe(false)

    const rawBundle: DataBundle = {
      sources: [officialSource],
      cities: [beijing, shanghai],
      universities: [alphaUni, betaUni],
      programs: [p1, p2Sibling, pArchived],
      admissionCycles: [],
      scholarships: [
        cscEmpty,
        programScoped,
        archivedProgramScoped,
        crossProvinceList,
        makeScholarship({ id: 'sch-expired', deadline: '2026-12-13' }),
        makeScholarship({ id: 'sch-draft', status: 'draft' }),
        makeScholarship({ id: 'sch-archived', status: 'archived' }),
      ],
    }

    const unified = selectUnifiedOfficialBundle(rawBundle, TODAY)
    // Archived-program scholarship must be dropped instead of widening to university-wide
    expect(unified.scholarships.some((s) => s.id === 'sch-arch-prog')).toBe(false)

    const collectedAlpha = makeCollected('sicas-501', { schoolName: 'Alpha University', name: 'Robotics', fields: { degree: 'Master', language: 'English' } })
    const collectedBeta = makeCollected('sicas-502', { schoolName: 'Beta University', name: 'Finance', fields: { degree: 'Master', language: 'English' } })

    const linked = queryUnifiedProgramData(unified, [collectedAlpha, collectedBeta], parseProgramCatalogFilters({ scholarship: 'linked' }), TODAY, 'r2-scope')
    // Only p1 (program-scoped) matches; p2Sibling and collectedAlpha/Beta do not leak
    expect(linked.items.map(unifiedProgramSlug)).toEqual(['p1'])
    expect(linked.items[0]?.scholarshipLinkage?.kind).toBe('program')

    // Provincial award on Alpha (Beijing) links collectedAlpha (university_scope) and never Beta (Shanghai)
    const provincialBundle: DataBundle = {
      ...rawBundle,
      scholarships: [beijingProvincial],
    }
    const provincialLinked = queryUnifiedProgramData(provincialBundle, [collectedAlpha, collectedBeta], parseProgramCatalogFilters({ scholarship: 'linked' }), TODAY, 'r2-prov')
    expect(provincialLinked.items.map(unifiedProgramSlug)).toEqual(['p2', 'p1', 'sicas-501'])
    expect(provincialLinked.items[2]?.scholarshipLinkage?.kind).toBe('university_scope')
  })
})

describe('R3 & R4 Challenger Probes: dates, partial pagination >24, tuition=0/currency & tier tie-breaking', () => {
  it('handles malformed/TBA startDate and leap-year/malformed/past deadlines cleanly', () => {
    expect(parseCollectedIntake('TBA')).toBeNull()
    expect(parseCollectedIntake('Open all year')).toBeNull()
    expect(parseCollectedIntake('Rolling')).toBeNull()
    expect(parseCollectedIntake('2027-13-01')).toBeNull()
    expect(parseCollectedIntakes('Spring / Autumn')).toEqual(['spring', 'autumn'])

    expect(parseCollectedDeadline('Feb 30, 2027')).toBeNull()
    expect(parseCollectedDeadline('Feb 29, 2027')).toBeNull()
    expect(parseCollectedDeadline('Feb 29, 2028')).toBe('2028-02-29')
    expect(parseCollectedDeadline('Open all year')).toBeNull()
    expect(parseCollectedDeadline('2026-01-01')).toBe('2026-01-01')

    expect(parseCollectedApplicationState('Feb 30, 2027', TODAY)).toBe('not-announced')
    expect(parseCollectedApplicationState('Open all year', TODAY)).toBe('not-announced')
    expect(parseCollectedApplicationState('2026-01-01', TODAY)).toBe('closed')
    expect(parseCollectedApplicationState('Feb 29, 2028', TODAY)).toBe('open')
  })

  it('paginates 60 partial items across partialPage 1/2/3 while preserving filters and href parameters', () => {
    const bundle: DataBundle = {
      sources: [officialSource],
      cities: [beijing],
      universities: [alphaUni],
      programs: [makeProgram({ id: 'off-1', degreeLevel: 'master' })],
      admissionCycles: [],
      scholarships: [],
    }
    const partialFeed = Array.from({ length: 60 }, (_, idx) =>
      makeCollected(`sicas-${1000 + idx}`, {
        name: `Seminar ${String(idx + 1).padStart(2, '0')}`,
        fields: { language: 'English', tuition: '22000 CNY/year' },
      }),
    )

    const p1 = queryUnifiedProgramData(
      bundle,
      partialFeed,
      parseProgramCatalogFilters({ degree: 'master', language: 'English', sort: 'name' }),
      TODAY,
      'rev-60',
    )
    const p2 = queryUnifiedProgramData(
      bundle,
      partialFeed,
      parseProgramCatalogFilters({ degree: 'master', language: 'English', sort: 'name', partialPage: '2', revision: 'rev-60' }),
      TODAY,
      'rev-60',
    )
    const p3 = queryUnifiedProgramData(
      bundle,
      partialFeed,
      parseProgramCatalogFilters({ degree: 'master', language: 'English', sort: 'name', partialPage: '3', revision: 'rev-60' }),
      TODAY,
      'rev-60',
    )
    const clamped = queryUnifiedProgramData(
      bundle,
      partialFeed,
      parseProgramCatalogFilters({ degree: 'master', language: 'English', sort: 'name', partialPage: '99', revision: 'rev-60' }),
      TODAY,
      'rev-60',
    )

    expect(p1.partialTotal).toBe(60)
    expect(p1.partialPageCount).toBe(3)
    expect(p1.partialPage).toBe(1)
    expect(p1.partialItems).toHaveLength(24)
    expect(p1.filters.partialPage).toBeUndefined()

    expect(p2.partialPage).toBe(2)
    expect(p2.partialItems).toHaveLength(24)
    expect(p2.filters.partialPage).toBe(2)

    expect(p3.partialPage).toBe(3)
    expect(p3.partialItems).toHaveLength(12)
    expect(p3.filters.partialPage).toBe(3)
    expect(clamped.partialPage).toBe(3)

    const allPartialIds = [...p1.partialItems, ...p2.partialItems, ...p3.partialItems].map(unifiedProgramSlug)
    expect(allPartialIds).toHaveLength(60)
    expect(new Set(allPartialIds).size).toBe(60)

    const href2 = new URL(programCatalogHref('en', p2.filters, p2.page, 2), 'https://example.test')
    expect(href2.searchParams.get('degree')).toBe('master')
    expect(href2.searchParams.get('language')).toBe('English')
    expect(href2.searchParams.get('sort')).toBe('name')
    expect(href2.searchParams.get('partialPage')).toBe('2')

    const href1 = new URL(programCatalogHref('en', p2.filters, p2.page, 1), 'https://example.test')
    expect(href1.searchParams.has('partialPage')).toBe(false)
  })

  it('sorts tuition-asc/desc/deadline with null sinking, no USD/monthly conversion, 0 tuition handling, and tier tie-breaking', () => {
    expect(parseAnnualTuitionCny('0 CNY / year')).toBeNull()
    expect(parseAnnualTuitionCny('USD 5000 / year')).toBeNull()
    expect(parseAnnualTuitionCny('2000 CNY / month')).toBeNull()
    expect(parseAnnualTuitionCny('15000 RMB / semester')).toBeNull()
    expect(parseAnnualTuitionCny('20000 - 30000 CNY / year')).toBeNull()
    expect(parseAnnualTuitionCny('25000 CNY / year')).toBe(25000)

    const freshTie = makeProgram({ id: 'fresh-tie', name: { en: 'Zebra Tie' } })
    const refreshTie = makeProgram({ id: 'refresh-tie', name: { en: 'Alpha Tie' }, reviewAfter: '2026-01-01', needsRefresh: true })
    const freeOfficial = makeProgram({ id: 'free-official', name: { en: 'Free Tuition Official' } })
    const missingOfficial = makeProgram({ id: 'missing-official', name: { en: 'Missing Official' } })

    const cycles: AdmissionCycle[] = [
      makeCycle({ id: 'c-fresh', programId: 'fresh-tie', tuitionCny: 20_000, closesOn: '2027-06-30' }),
      makeCycle({ id: 'c-refresh', programId: 'refresh-tie', tuitionCny: 20_000, closesOn: '2027-06-30', reviewAfter: '2026-01-01' }),
      makeCycle({ id: 'c-free', programId: 'free-official', tuitionCny: 0, closesOn: '2027-08-01' }),
      makeCycle({ id: 'c-missing', programId: 'missing-official', tuitionCny: null, closesOn: null }),
    ]

    const bundle: DataBundle = {
      sources: [officialSource],
      cities: [beijing],
      universities: [alphaUni],
      programs: [refreshTie, freshTie, freeOfficial, missingOfficial],
      admissionCycles: cycles,
      scholarships: [],
    }

    const feed = [
      makeCollected('col-tie', { name: 'AAA Collected Tie', fields: { degree: 'Master', language: 'English', tuition: '20000 CNY/year', deadline: '2027-06-30' } }),
      makeCollected('col-usd', { name: 'USD Unconverted', fields: { degree: 'Master', language: 'English', tuition: 'USD 5000 / year', deadline: 'Feb 30, 2027' } }),
      makeCollected('col-zero', { name: 'Collected Zero Placeholder', fields: { degree: 'Master', language: 'English', tuition: '0 CNY / year', deadline: '2026-01-01' } }),
    ]

    const asc = queryUnifiedProgramData(bundle, feed, parseProgramCatalogFilters({ sort: 'tuition-asc' }), TODAY, 'sort-tie')
    // freeOfficial (0) < 20,000 tie (freshTie > refreshTie > col-tie) < null bucket (missingOfficial > col-zero > col-usd)
    expect(asc.items.map(unifiedProgramSlug)).toEqual([
      'free-official',
      'fresh-tie',
      'refresh-tie',
      'col-tie',
      'missing-official',
      'col-zero',
      'col-usd',
    ])

    const desc = queryUnifiedProgramData(bundle, feed, parseProgramCatalogFilters({ sort: 'tuition-desc' }), TODAY, 'sort-tie')
    expect(desc.items.map(unifiedProgramSlug)).toEqual([
      'fresh-tie',
      'refresh-tie',
      'col-tie',
      'free-official',
      'missing-official',
      'col-zero',
      'col-usd',
    ])

    const byDeadline = queryUnifiedProgramData(bundle, feed, parseProgramCatalogFilters({ sort: 'deadline' }), TODAY, 'sort-tie')
    // Future deadlines ascending: 2027-06-30 tie (fresh > refresh > col-tie) -> 2027-08-01 -> past 2026-01-01 -> null bucket (missingOfficial > col-usd)
    expect(byDeadline.items.map(unifiedProgramSlug)).toEqual([
      'fresh-tie',
      'refresh-tie',
      'col-tie',
      'free-official',
      'col-zero',
      'missing-official',
      'col-usd',
    ])
  })
})

describe('R5 Challenger Probes: archived dedup isolation, withdrawn noise blocking & qsRankMax=unverified', () => {
  it('never lets an archived official program swallow active collected items or leak via aliases', () => {
    const archivedOfficial = makeProgram({
      id: 'arch-off',
      slug: 'arch-off',
      status: 'archived',
      lifecycleState: 'archived',
      name: { en: 'Computer Science' },
      degreeLevel: 'bachelor',
      teachingLanguages: ['English'],
    })
    const activeCollectedSameName = makeCollected('sicas-701', {
      name: 'Computer Science',
      fields: { degree: 'Bachelor', language: 'English' },
    })
    const activeCollectedOther = makeCollected('sicas-702', {
      name: 'Applied Physics',
      fields: { degree: 'Bachelor', language: 'English' },
    })
    const bundle: DataBundle = {
      sources: [officialSource],
      cities: [beijing],
      universities: [alphaUni],
      programs: [archivedOfficial],
      admissionCycles: [],
      scholarships: [],
    }

    const combined = combineProgramRecords(bundle, [activeCollectedSameName, activeCollectedOther], TODAY, 'r5-arch')
    expect(combined.items.map(unifiedProgramSlug).sort()).toEqual(['sicas-701', 'sicas-702'])
    expect(combined.bySlug.has('arch-off')).toBe(false)
    expect(combined.aliases.get('sicas-701')).toBe('sicas-701')
    expect(combined.aliases.get('sicas-702')).toBe('sicas-702')
  })

  it('rejects SN Mandarin and sicas-352 withdrawn items across policy, catalog, detail, match, and indexability', async () => {
    const snMandarin = makeCollected('cucas-63457', {
      schoolId: 'cucas-snmandarin',
      schoolName: 'SN Mandarin',
      provider: 'CUCAS',
      name: 'Intensive Chinese',
      fields: { degree: 'Non-Degree', language: 'Chinese' },
    })
    const sicasService = makeCollected('sicas-26959', {
      schoolId: 'sicas-352',
      schoolName: 'SICAS School',
      provider: 'SICAS',
      name: 'SICAS Airport Pick-up',
      fields: { degree: 'Non-Degree', language: 'English' },
    })
    const dynamicSicas352 = makeCollected('sicas-999991', {
      schoolId: 'sicas-352',
      schoolName: 'SICAS School',
      provider: 'SICAS',
      name: 'SICAS Custom Service Package',
      fields: { degree: 'Non-Degree', language: 'English' },
    })
    const withdrawnOfficial = makeProgram({ id: 'sicas-27165', slug: 'sicas-27165', lifecycleState: 'withdrawn' })

    expect(programWithdrawalReason(snMandarin)).toBe('commercial_training')
    expect(programWithdrawalReason(sicasService)).toBe('administrative_service')
    expect(programWithdrawalReason(dynamicSicas352)).toBe('administrative_service')
    expect(isWithdrawnProgramSlugOrId('cucas-63457')).toBe(true)
    expect(isWithdrawnProgramSlugOrId('sicas-26959')).toBe(true)
    expect(isIndexableProgram(withdrawnOfficial, [], TODAY)).toBe(false)

    const bundle: DataBundle = {
      sources: [officialSource],
      cities: [beijing],
      universities: [alphaUni],
      programs: [withdrawnOfficial],
      admissionCycles: [],
      scholarships: [],
    }
    const feed = [snMandarin, sicasService, dynamicSicas352]
    const queryRes = queryUnifiedProgramData(bundle, feed, parseProgramCatalogFilters({}), TODAY, 'r5-noise')
    expect(queryRes.total).toBe(0)
    expect(queryRes.universityOptions).toEqual([])
    await expect(resolveUnifiedProgram('cucas-63457', TODAY, bundle)).resolves.toBeUndefined()
    await expect(resolveUnifiedProgram('sicas-26959', TODAY, bundle)).resolves.toBeUndefined()
    expect(selectUnifiedProgramForDetail(bundle, 'sicas-27165', TODAY)).toBeUndefined()

    const matchRows = expandedStudentMatchCatalog(bundle, feed, 'en', TODAY, 'r5-match')
    expect(matchRows).toEqual([])
  })

  it('handles qsRankMax=unverified vs qsRankMax=100 correctly for !university and unranked items', () => {
    const bundle: DataBundle = {
      sources: [officialSource],
      cities: [beijing, shanghai],
      universities: [alphaUni, betaUni], // alphaUni QS 50; betaUni unranked
      programs: [
        makeProgram({ id: 'off-ranked', universityId: alphaUni.id }),
        makeProgram({ id: 'off-unranked', universityId: betaUni.id }),
      ],
      admissionCycles: [],
      scholarships: [],
    }
    const unmatchedCollected = makeCollected('sicas-801', {
      schoolId: 'sicas-88888',
      schoolName: 'Unmapped Local Institute',
      name: 'Marine Logistics',
      fields: { degree: 'Master', language: 'English' },
    })

    const unverifiedRes = queryUnifiedProgramData(
      bundle,
      [unmatchedCollected],
      parseProgramCatalogFilters({ qsRankMax: 'unverified' }),
      TODAY,
      'r5-unv',
    )
    expect(unverifiedRes.items.map(unifiedProgramSlug).sort()).toEqual(['off-unranked', 'sicas-801'])

    const top100Res = queryUnifiedProgramData(
      bundle,
      [unmatchedCollected],
      parseProgramCatalogFilters({ qsRankMax: '100' }),
      TODAY,
      'r5-100',
    )
    expect(top100Res.items.map(unifiedProgramSlug)).toEqual(['off-ranked'])

    // Mixed filter (qsRankMax=unverified + theRankMax=100) must exclude !university and unranked
    const mixedRes = queryUnifiedProgramData(
      bundle,
      [unmatchedCollected],
      parseProgramCatalogFilters({ qsRankMax: 'unverified', theRankMax: '100' }),
      TODAY,
      'r5-mix',
    )
    expect(mixedRes.items).toEqual([])
  })
})

describe('R6 Challenger Probes: 4-state lifecycle alternatives, route redirects & Tier 3 2-strike archival', () => {
  it('selectArchivedAlternatives() returns up to 3 active alternatives and never archived, withdrawn, draft, or self', () => {
    const target = makeProgram({ id: 'target', universityId: alphaUni.id, status: 'archived', discipline: 'engineering', degreeLevel: 'master' })
    const candidates: Program[] = [
      target,
      makeProgram({ id: 'draft-1', universityId: alphaUni.id, status: 'draft' }),
      makeProgram({ id: 'arch-1', universityId: alphaUni.id, status: 'archived' }),
      makeProgram({ id: 'arch-2', universityId: alphaUni.id, lifecycleState: 'archived' }),
      makeProgram({ id: 'withdrawn-1', universityId: alphaUni.id, lifecycleState: 'withdrawn' }),
      makeProgram({ id: 'sicas-27165', universityId: alphaUni.id }),
      makeProgram({ id: 'closed-1', universityId: alphaUni.id, discipline: 'engineering', degreeLevel: 'master', lifecycleState: 'cycle_closed' }),
      makeProgram({ id: 'active-same-all', universityId: alphaUni.id, discipline: 'engineering', degreeLevel: 'master' }),
      makeProgram({ id: 'active-same-deg', universityId: alphaUni.id, discipline: 'science', degreeLevel: 'master' }),
      makeProgram({ id: 'active-other-uni', universityId: betaUni.id, discipline: 'engineering', degreeLevel: 'master' }),
    ]

    const alts = selectArchivedAlternatives(target, candidates, [], TODAY, 3)
    expect(alts).toHaveLength(3)
    // Tier 0 active precedes tier 0 cycle_closed, followed by tier 1
    expect(alts.map((p) => p.id)).toEqual(['active-same-all', 'closed-1', 'active-same-deg'])
    for (const alt of alts) {
      expect(alt.id).not.toBe(target.id)
      expect(alt.status).not.toBe('draft')
      expect(alt.status).not.toBe('archived')
      expect(['active', 'cycle_closed']).toContain(resolveProgramLifecycle(alt, [], TODAY))
    }
  })

  it('handles proxy and resolveProgramRouteLifecycle withdrawn routes with locale prefixes, trailing slashes, and uppercase slugs', () => {
    expect(resolveProgramRouteLifecycle('CUCAS-63486')).toEqual({ kind: 'withdrawn' })
    expect(resolveProgramRouteLifecycle('cucas-63486/')).toEqual({ kind: 'withdrawn' })
    expect(resolveProgramRouteLifecycle('/en/programs/cucas-63486/')).toEqual({ kind: 'withdrawn' })
    expect(resolveProgramRouteLifecycle('/EN/programs/CUCAS-63486/')).toEqual({ kind: 'withdrawn' })
    expect(resolveProgramRouteLifecycle('%73icas-27165')).toEqual({ kind: 'withdrawn' })
    expect(resolveProgramRouteLifecycle('%E0%A4%A')).toBeNull()

    expect(proxy(new NextRequest('https://studyinchinaatlas.com/en/programs/CUCAS-63486/')).status).toBe(410)
    expect(proxy(new NextRequest('https://studyinchinaatlas.com/EN/programs/cucas-63486/')).status).toBe(410)
    expect(proxy(new NextRequest('https://studyinchinaatlas.com/zh/programs/sicas-26959/')).status).toBe(410)
    expect(proxy(new NextRequest('https://studyinchinaatlas.com/programs/SICAS-27165/')).status).toBe(410)
  })

  it('Tier 3 inspection resets hard-failure streak on 403 (404 -> 403 -> 404 does NOT archive) and never archives on 429 or timeout', async () => {
    const root = createTempDir()
    const programsFile = path.join(root, 'programs.json')
    const universitiesFile = path.join(root, 'universities.json')
    const dfcFile = path.join(root, 'dfc.json')
    const stateFile = path.join(root, 'inspection-state.json')
    const feedFile = path.join(root, 'feed.json')

    const programs: Program[] = [
      makeProgram({
        id: 't3-streak',
        teachingLanguages: ['Chinese'],
        programUrl: 'https://uni-t3.edu.cn/streak',
      }),
      makeProgram({
        id: 't3-429',
        teachingLanguages: ['Chinese'],
        programUrl: 'https://uni-t3.edu.cn/ratelimit',
      }),
      makeProgram({
        id: 't3-timeout',
        teachingLanguages: ['Chinese'],
        programUrl: 'https://uni-t3.edu.cn/timeout',
      }),
    ]

    writeFileSync(programsFile, JSON.stringify(programs, null, 2))
    writeFileSync(universitiesFile, JSON.stringify([alphaUni], null, 2))
    writeFileSync(dfcFile, JSON.stringify({ targets: [] }))
    writeFileSync(feedFile, JSON.stringify({ programs: [] }))

    let streakStatus = 404
    const mockFetch: typeof fetch = async (input) => {
      const url = String(input)
      if (url.endsWith('/streak')) return new Response(null, { status: streakStatus })
      if (url.endsWith('/ratelimit')) return new Response(null, { status: 429 })
      if (url.endsWith('/timeout')) {
        const err = new Error('The operation was aborted')
        err.name = 'AbortError'
        throw err
      }
      return new Response('ok', { status: 200 })
    }

    const baseOpts = {
      root,
      apply: true,
      today: TODAY,
      timeoutMs: 200,
      retries: 0,
      retryDelayMs: 0,
      concurrency: 2,
      programsFile,
      universitiesFile,
      dfcFile,
      stateFile,
      feedFile,
      fetchImpl: mockFetch,
    }

    // Round 1: 404 (streak = 1, pending), 429 (warning), timeout (warning) -> 0 archived
    streakStatus = 404
    const r1 = await runTier3Inspection({ ...baseOpts, round: '2026-H2-r1' })
    expect(r1.summary.newlyArchived).toBe(0)
    expect(r1.state.records['t3-streak']?.consecutiveHardFailures).toBe(1)

    // Round 2: 403 resets streak -> 0; 429 & timeout stay 0 -> 0 archived
    streakStatus = 403
    const r2 = await runTier3Inspection({ ...baseOpts, round: '2026-H2-r2' })
    expect(r2.summary.newlyArchived).toBe(0)
    expect(r2.state.records['t3-streak']?.consecutiveHardFailures).toBe(0)

    // Round 3: 404 again -> streak is 1 (NOT 2 because 403 reset it!), still NOT archived
    streakStatus = 404
    const r3 = await runTier3Inspection({ ...baseOpts, round: '2026-H2-r3' })
    expect(r3.summary.newlyArchived).toBe(0)
    expect(r3.state.records['t3-streak']?.consecutiveHardFailures).toBe(1)

    // Round 4: second consecutive 404 -> streak reaches 2 -> archives ONLY t3-streak, never t3-429 or t3-timeout
    streakStatus = 404
    const r4 = await runTier3Inspection({ ...baseOpts, round: '2026-H2-r4' })
    expect(r4.newlyArchivedIds).toEqual(['t3-streak'])
    expect(r4.state.records['t3-429']?.consecutiveHardFailures).toBe(0)
    expect(r4.state.records['t3-timeout']?.consecutiveHardFailures).toBe(0)

    const savedPrograms = JSON.parse(readFileSync(programsFile, 'utf8')) as Program[]
    expect(savedPrograms.find((p) => p.id === 't3-streak')?.status).toBe('archived')
    expect(savedPrograms.find((p) => p.id === 't3-streak')?.lifecycleState).toBe('archived')
    expect(savedPrograms.find((p) => p.id === 't3-429')?.status).toBe('verified')
    expect(savedPrograms.find((p) => p.id === 't3-timeout')?.status).toBe('verified')
  })
})

describe('Gate 2 Challenger & Shard 1 Regressions', () => {
  it('retains needsRefresh official programs with discovery metadata under language/discipline filters while withholding conflicted fields', () => {
    const expiredEnglishScience = makeProgram({
      id: 'nr-eng-sci',
      slug: 'nr-eng-sci',
      status: 'verified',
      verifiedAt: '2025-11-01',
      reviewAfter: '2026-11-01',
      discipline: 'science',
      teachingLanguages: ['English'],
    })
    const expiredConflicted = makeProgram({
      id: 'nr-conflicted',
      slug: 'nr-conflicted',
      status: 'verified',
      verifiedAt: '2025-11-01',
      reviewAfter: '2026-11-01',
      discipline: 'science',
      teachingLanguages: ['English'],
    })
    const rawBundle: DataBundle = {
      sources: [officialSource],
      cities: [beijing],
      universities: [alphaUni],
      programs: [expiredEnglishScience, expiredConflicted],
      admissionCycles: [],
      scholarships: [],
    }
    const identities: IdentityAcceptance[] = [expiredEnglishScience, expiredConflicted].map((prog) => ({
      entityType: 'program',
      recordId: prog.id,
      identitySha256: identityFingerprint('program', prog),
      sourceIds: [officialSource.id],
      acceptedAt: '2026-12-01T00:00:00Z',
      reviewer: 'gate2-test',
      receiptPath: `receipts/${prog.id}.json`,
      receiptSha256: 'a'.repeat(64),
    }))
    const conflictEvidence: FieldVerification[] = [
      {
        entityType: 'program',
        recordId: expiredConflicted.id,
        recordScopeSha256: fieldRecordScopeSha256('program', expiredConflicted),
        fieldPath: 'teachingLanguages',
        value: ['Chinese'],
        valueSha256: fieldValueSha256(['Chinese']),
        factStatus: 'known',
        observationOnly: true,
        sourceId: officialSource.id,
        sourceUrl: officialSource.url,
        snapshotSha256: 'b'.repeat(64),
        objectKey: 'obj-conflict',
        locator: 'paragraph:1',
        quote: 'Chinese',
        verifiedAt: '2026-12-10T00:00:00Z',
        reviewAfter: '2027-01-05',
        review: { method: 'rules', reviewerId: 'gate2-test' },
        receiptPath: 'receipts/conflict.json',
        receiptSha256: 'c'.repeat(64),
      },
    ]

    const unified = selectUnifiedOfficialBundle(rawBundle, TODAY, identities, conflictEvidence)
    const unifiedNormal = unified.programs.find((p) => p.id === expiredEnglishScience.id) as Program & {
      discovery?: { currentFacts: boolean; fieldStates?: Record<string, string> }
    }
    const unifiedConflicted = unified.programs.find((p) => p.id === expiredConflicted.id) as Program & {
      discovery?: { currentFacts: boolean; fieldStates?: Record<string, string> }
    }

    expect(unifiedNormal.needsRefresh).toBe(true)
    expect(unifiedNormal.discovery?.currentFacts).toBe(false)
    expect(unifiedConflicted.discovery?.fieldStates?.teachingLanguages).toBe('conflict')
    expect(unifiedConflicted.teachingLanguages).toEqual([])

    const byEnglish = selectProgramCatalogItems(unified, parseProgramCatalogFilters({ language: 'English' }), TODAY)
    expect(byEnglish.map((item) => item.program.id)).toEqual([expiredEnglishScience.id])

    const byScience = selectProgramCatalogItems(unified, parseProgramCatalogFilters({ discipline: 'science' }), TODAY)
    expect(byScience.map((item) => item.program.id).sort()).toEqual([expiredConflicted.id, expiredEnglishScience.id])

    const unifiedQueryEng = queryUnifiedProgramData(unified, [], parseProgramCatalogFilters({ language: 'English' }), TODAY, 'g2-eng')
    expect(unifiedQueryEng.items.map(unifiedProgramSlug)).toEqual([expiredEnglishScience.slug])
  })

  it('prevents preparatory/pre-degree/Bed/Med false positives in recoverSicasDegree() and recoverCollectedDegree()', () => {
    const prepTitles = [
      'Preparatory Course for Bachelor Programs',
      "Preparatory Classes and Bachelor's Programs",
      'Foundation Program for Bachelor of Engineering',
      'Pre-Master Program',
      'Pre-Med Foundation',
    ]
    for (const title of prepTitles) {
      const recovered = recoverSicasDegree({ name: title, fields: {} })
      expect(recovered?.degree, title).not.toBe('Bachelor')
      expect(recovered?.degree, title).not.toBe('Master')
    }

    expect(recoverCollectedDegree(makeCollected('sicas-premed', { name: 'Pre-Med Program', fields: {} }))).toBe('foundation')
    expect(recoverCollectedDegree(makeCollected('sicas-premaster', { name: 'Pre-Master Program', fields: {} }))).toBe('foundation')
    expect(
      recoverCollectedDegree(makeCollected('sicas-found-bach', { name: 'Foundation Program for Bachelor of Engineering', fields: {} })),
    ).toBe('foundation')
    expect(recoverCollectedDegree(makeCollected('sicas-bed-1', { name: 'Hospital Bed Management', fields: {} }))).toBeUndefined()
    expect(
      recoverCollectedDegree(makeCollected('sicas-bed-2', { name: 'Chinese Language & Culture (Bed & Breakfast)', fields: {} })),
    ).toBeUndefined()
  })

  it('handles duration ranges, plural/unit evidence bounds, and SICAS_RAW_DIR gzip archival in sicas-collector', async () => {
    if (typeof parseDurationYears === 'function') {
      const parsed = parseDurationYears('1 - 4 Years')
      expect(parsed === null || parsed > 1).toBe(true)
    }
    expect(
      recoverSicasDegree({
        name: 'Chinese Language Training',
        fields: { duration: '1 - 4 Years' },
      }),
    ).toBeNull()

    expect(isValidDegreeEvidence('Non-Degree', 'Chinese Language | 1 Years')).toBe(true)
    expect(isValidDegreeEvidence('Non-Degree', 'Chinese Language | 2 Semesters')).toBe(true)
    expect(isValidDegreeEvidence('Master', 'Bachelor degree | 24 Months')).toBe(true)

    const runnerTemp = createTempDir()
    const rawDir = path.join(runnerTemp, 'raw-html')
    const html = `<!doctype html><body>
      <div class="sc-info"><h1 class="sc-title">Computer Engineering</h1><div class="sc-name">Alpha University</div></div>
      <div class="sidebar-detail"><div class="item"><div class="name">Teaching Language</div><div class="des">English</div></div></div>
    </body>`
    const mockFetcher: typeof fetch = async (input) => {
      const url = String(input)
      if (url.endsWith('/robots.txt')) {
        return new Response('User-agent: *\nAllow: /\n', { status: 200, headers: { 'content-type': 'text/plain' } })
      }
      return new Response(html, { status: 200, headers: { 'content-type': 'text/html' } })
    }

    const sicasCollectorUrl = pathToFileURL(require.resolve('../../scripts/harvest/sicas-collector.mjs')).href
    const { collectSicasBatch } = (await import(/* @vite-ignore */ sicasCollectorUrl)) as SicasCollectorModule
    const res = await collectSicasBatch({
      sources: [
        {
          id: 'sicas-90001',
          provider: 'SICAS',
          sourceId: '90001',
          schoolId: 'sicas-100',
          schoolName: 'Alpha University',
          name: 'Computer Engineering',
          sourceUrl: 'https://www.sicas.com.cn/School/100/Alpha/90001/CE',
          status: 'link_only',
        },
      ],
      state: {},
      limit: 5,
      environment: { RUNNER_TEMP: runnerTemp, SICAS_RAW_DIR: rawDir },
      fetcher: mockFetcher,
      sleeper: async () => {},
    })

    expect(res.summary.captured).toBe(1)
    expect(res.records).toHaveLength(1)
    expect(existsSync(rawDir)).toBe(true)
    const gzFiles = readdirSync(rawDir).filter((name) => name.endsWith('.html.gz'))
    expect(gzFiles).toHaveLength(1)
    expect(gunzipSync(readFileSync(path.join(rawDir, gzFiles[0]!))).toString('utf8')).toContain('Computer Engineering')
  })
})
