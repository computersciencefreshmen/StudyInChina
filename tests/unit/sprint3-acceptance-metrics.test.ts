import { describe, expect, it, vi } from 'vitest'

vi.mock('server-only', () => ({}))

import sourcesJson from '../../content/data/sources.json'
import citiesJson from '../../content/data/cities.json'
import universitiesJson from '../../content/data/universities.json'
import programsJson from '../../content/data/programs.json'
import admissionCyclesJson from '../../content/data/admission-cycles.json'
import scholarshipsJson from '../../content/data/scholarships.json'
import localDetailsJson from '../../content/third-party/details.json'
import { getPublicCatalogSnapshot } from '@/lib/catalog/public-snapshot'
import { selectDiscoveryData } from '@/lib/data/discovery'
import { readFieldVerifications } from '@/lib/data/field-verification-store'
import { classifyProgramField } from '@/lib/data/fields'
import { readIdentityAcceptances } from '@/lib/data/identity-acceptance-store'
import { hasDetailedPublicProgram } from '@/lib/data/public-program-quality'
import { latestUniversityRanking } from '@/lib/data/rankings'
import { createVerifiedProgramNameProjector } from '@/lib/data/verified-program-name'
import {
  getUnifiedCatalogData,
  getUnifiedProgramForDetail,
  resolveProgramLifecycle,
  selectArchivedAlternatives,
  selectUnifiedOfficialBundle,
} from '@/lib/data/load'
import { bundleSchema } from '@/lib/data/schema'
import type { AdmissionCycle, DataBundle, Program, Scholarship } from '@/lib/data/types'
import { parseProgramCatalogFilters, selectProgramCatalogItems } from '@/lib/program-catalog'
import { programWithdrawalReason } from '@/lib/program-publication-policy.mjs'
import { buildStudentMatches } from '@/lib/student-matching'
import {
  expandedStudentMatchCatalog,
  getUnifiedStudentMatchCatalog,
  studentMatchCatalog,
} from '@/lib/student-matching-data'
import type { ThirdPartyProgram } from '@/lib/third-party-programs'
import {
  collectedDegree,
  combineProgramRecords,
  parseAnnualTuitionCny,
  parseCollectedApplicationState,
  parseCollectedDeadline,
  parseCollectedIntake,
  queryUnifiedProgramData,
  recoverCollectedDegree,
  unifiedProgramSlug,
} from '@/lib/unified-programs'

const TODAY = '2026-12-14'
const identities = [...readIdentityAcceptances(undefined, { strictProjection: true })]
Object.freeze(identities)

const rawBundle = Object.freeze(
  bundleSchema.parse({
    sources: sourcesJson,
    cities: citiesJson,
    universities: universitiesJson,
    programs: programsJson,
    admissionCycles: admissionCyclesJson,
    scholarships: scholarshipsJson,
  }),
)

const localFeed = (localDetailsJson.programs as unknown as ThirdPartyProgram[]).filter(
  (record) => record.status === 'extracted' && !programWithdrawalReason(record),
)

function makeCollected(id: string, overrides: Partial<ThirdPartyProgram> = {}): ThirdPartyProgram {
  return {
    id,
    sourceId: id,
    schoolId: 'cucas-test',
    schoolName: 'Tsinghua University',
    provider: 'SICAS',
    name: 'Test Program',
    sourceUrl: `https://www.sicas.com.cn/${id}`,
    fetchedAt: '2026-12-10T00:00:00Z',
    status: 'extracted',
    official: false,
    admissionYear: null,
    fields: {},
    ...overrides,
  }
}

describe('Sprint 3 acceptance & metrics verification (offline CI-safe)', () => {
  it('keeps the strict directory limited to programmes with sufficient current evidence', () => {
    const strictDirectory = getPublicCatalogSnapshot(rawBundle, TODAY).directory
    const discovery = selectDiscoveryData(rawBundle, TODAY, identities, readFieldVerifications())
    const eligible = discovery.programs.filter(program => hasDetailedPublicProgram(program, discovery.admissionCycles, TODAY))
    expect(eligible.length).toBeGreaterThan(0)
    expect(eligible.length).toBeLessThan(discovery.programs.length)
    expect(strictDirectory.programs.map(p => p.id).sort()).toEqual(eligible.map(p => p.id).sort())
  }, 30_000)

  it('revives every expired verified and stale official programme with its refresh flag and source details', async () => {
    const unified = await getUnifiedCatalogData(TODAY)
    // The raw catalogue is updated in place. Later reviews are invisible at this snapshot date.
    const expected = rawBundle.programs.filter(p => p.verifiedAt <= TODAY
      && (p.status === 'stale' || (p.status === 'verified' && p.reviewAfter < TODAY))
      && !['archived', 'withdrawn'].includes(resolveProgramLifecycle(p, [], TODAY)))
    expect(expected.some(p => p.status === 'verified')).toBe(true)
    expect(expected.some(p => p.status === 'stale')).toBe(true)
    const revived = unified.programs.filter(p => p.needsRefresh)
    expect(revived.map(p => p.id).sort()).toEqual(expected.map(p => p.id).sort())
    expect(unified.programs.some(p => p.status === 'archived' || p.status === 'draft' || p.verifiedAt > TODAY)).toBe(false)
    const projectProgramName = createVerifiedProgramNameProjector(rawBundle.sources, identities, TODAY)
    const byId = new Map(revived.map(p => [p.id, p]))
    const facts = (p: Program) => ({
      id: p.id, status: p.status, programUrl: p.programUrl, verifiedAt: p.verifiedAt,
      discipline: p.discipline, details: p.details,
    })
    const expired = expected.filter(p => p.status === 'verified')
    expect(expired.map(p => facts(byId.get(p.id)!))).toEqual(expired.map(p => ({
      ...facts(p), programUrl: projectProgramName(p)?.programUrl ?? p.programUrl,
    })))
    for (const rawProgram of expired) {
      const revivedProgram = byId.get(rawProgram.id)!
      const nonPlaceholder = rawProgram.teachingLanguages.filter(l => l.toLowerCase() !== 'to be confirmed')
      for (const lang of nonPlaceholder) {
        expect(revivedProgram.teachingLanguages).toContain(lang)
      }
    }
  }, 30_000)

  it('retains revived official programmes in language and discipline filters', () => {
    // Revived English/science needsRefresh programs with discovery metadata must NOT be dropped by language/discipline filters
    const unifiedWithIdentities = Object.freeze(selectUnifiedOfficialBundle(rawBundle, TODAY, identities))
    const englishNeedsRefreshWithDiscovery = unifiedWithIdentities.programs.filter(
      (program) => program.needsRefresh && 'discovery' in program && program.teachingLanguages.includes('English'),
    )
    const scienceNeedsRefreshWithDiscovery = unifiedWithIdentities.programs.filter(
      (program) => program.needsRefresh && 'discovery' in program && classifyProgramField(program) === 'natural-sciences',
    )
    expect(englishNeedsRefreshWithDiscovery.length).toBeGreaterThan(250)
    expect(scienceNeedsRefreshWithDiscovery.length).toBeGreaterThan(150)

    const selectedEnglishIds = new Set(
      selectProgramCatalogItems(unifiedWithIdentities, parseProgramCatalogFilters({ language: 'English' }), TODAY)
        .map((item) => item.program.id),
    )
    const selectedScienceIds = new Set(
      selectProgramCatalogItems(unifiedWithIdentities, parseProgramCatalogFilters({ discipline: 'science' }), TODAY)
        .map((item) => item.program.id),
    )
    for (const program of englishNeedsRefreshWithDiscovery) {
      expect(selectedEnglishIds.has(program.id), program.id).toBe(true)
    }
    for (const program of scienceNeedsRefreshWithDiscovery) {
      expect(selectedScienceIds.has(program.id), program.id).toBe(true)
    }
  })

  it('supports bachelor/master/doctorate filtering, maps Associate -> other, routes unknown-degree records to paginated partialItems without 24-cap', () => {
    expect(collectedDegree('Associate')).toBe('other')
    expect(collectedDegree('Associate Degree')).toBe('other')
    expect(collectedDegree('BachelorProgram')).toBe('bachelor')
    expect(collectedDegree("Master's Program")).toBe('master')
    expect(collectedDegree('Ph.D.')).toBe('doctorate')

    const unified = Object.freeze(selectUnifiedOfficialBundle(rawBundle, TODAY, identities))
    const unknownFixtures = Array.from({ length: 30 }, (_, index) =>
      makeCollected(`sicas-unknown-deg-${index + 1}`, {
        name: `Interdisciplinary Seminar ${index + 1}`,
        fields: { language: 'English', tuition: '20000 CNY / year' },
      }),
    )
    const recoveredFixtures = [
      makeCollected('sicas-assoc-1', { name: 'Applied Accounting', fields: { degree: 'Associate', language: 'English' } }),
      makeCollected('sicas-bach-1', { name: 'Bachelor of Civil Engineering', fields: { language: 'English' } }),
      makeCollected('sicas-mast-1', { name: 'Master of Data Science', fields: { language: 'English' } }),
      makeCollected('sicas-phd-1', { name: 'Ph.D. in Quantum Physics', fields: { language: 'English' } }),
    ]

    const combinedFeed = [...localFeed, ...unknownFixtures, ...recoveredFixtures]
    const bachelorRes = queryUnifiedProgramData(unified, combinedFeed, parseProgramCatalogFilters({ degree: 'bachelor' }), TODAY, 's3-deg')
    const masterRes = queryUnifiedProgramData(unified, combinedFeed, parseProgramCatalogFilters({ degree: 'master' }), TODAY, 's3-deg')
    const docRes = queryUnifiedProgramData(unified, combinedFeed, parseProgramCatalogFilters({ degree: 'doctorate' }), TODAY, 's3-deg')
    const otherRes = queryUnifiedProgramData(unified, combinedFeed, parseProgramCatalogFilters({ degree: 'other' }), TODAY, 's3-deg')

    expect(bachelorRes.total).toBeGreaterThan(1000)
    expect(masterRes.total).toBeGreaterThan(800)
    expect(docRes.total).toBeGreaterThan(400)
    expect(otherRes.total).toBeGreaterThan(0)
    expect(
      queryUnifiedProgramData(unified, recoveredFixtures, parseProgramCatalogFilters({ degree: 'other', q: 'Applied Accounting' }), TODAY, 's3-other')
        .items.map(unifiedProgramSlug),
    ).toContain('sicas-assoc-1')

    expect(masterRes.partialTotal).toBeGreaterThanOrEqual(30)
    expect(masterRes.partialPageCount).toBeGreaterThan(1)
    expect(masterRes.partialItems).toHaveLength(24)
    expect(masterRes.partialItems.every((item) => 'collected' in item ? item.sourceDeclared?.degreePendingVerification : true)).toBe(true)

    const masterPage2 = queryUnifiedProgramData(
      unified,
      combinedFeed,
      parseProgramCatalogFilters({ degree: 'master', partialPage: '2' }),
      TODAY,
      's3-deg',
    )
    expect(masterPage2.partialPage).toBe(2)
    expect(masterPage2.partialItems.length).toBeGreaterThanOrEqual(6)
    expect(masterPage2.partialItems[0]).not.toEqual(masterRes.partialItems[0])

    // Unfiltered view never leaks unknown-degree items into partialItems
    const unfiltered = queryUnifiedProgramData(unified, combinedFeed, parseProgramCatalogFilters({}), TODAY, 's3-deg')
    expect(unfiltered.partialTotal).toBe(0)
    expect(unfiltered.partialItems).toHaveLength(0)
  })

  it('links university-scoped scholarships on scholarship=linked without CSC wildcard or cross-province mismatches', () => {
    const unified = Object.freeze(selectUnifiedOfficialBundle(rawBundle, TODAY, identities))
    const linkedResult = queryUnifiedProgramData(
      unified,
      localFeed,
      parseProgramCatalogFilters({ scholarship: 'linked' }),
      TODAY,
      's3-sch',
    )
    expect(linkedResult.total).toBeGreaterThan(500)

    const collectedFeedOnly = queryUnifiedProgramData(
      { ...unified, programs: [], admissionCycles: [] },
      localFeed,
      parseProgramCatalogFilters({ scholarship: 'linked' }),
      TODAY,
      's3-sch-col',
    )
    expect(collectedFeedOnly.total).toBeGreaterThan(100)
    const collectedLinked = collectedFeedOnly.items.find((item) => 'collected' in item)
    expect(collectedLinked?.scholarshipLinkage?.kind).toBe('university_scope')
    expect(collectedLinked?.scholarshipLinkage?.scholarshipNames.length).toBeGreaterThan(0)

    // CSC global wildcard (universityIds: []) must NOT link an unrelated university with zero university-scoped awards
    const syntheticUniversity = {
      ...unified.universities[0]!,
      id: 'uni-no-award-test',
      slug: 'uni-no-award-test',
      name: { en: 'No Award Test University' },
    }
    const cscWildcard: Scholarship = {
      ...rawBundle.scholarships[0]!,
      id: 'scholarship-csc-wildcard',
      slug: 'scholarship-csc-wildcard',
      providerType: 'csc',
      status: 'verified',
      reviewAfter: '2027-12-31',
      deadline: '2027-04-01',
      programIds: [],
      universityIds: [],
    }
    const crossProvinceAward: Scholarship = {
      ...cscWildcard,
      id: 'scholarship-province-mismatch',
      slug: 'scholarship-province-mismatch',
      providerType: 'province',
      universityIds: ['uni-no-award-test', unified.universities.find((u) => u.cityId !== syntheticUniversity.cityId)!.id],
    }
    const isolatedBundle: DataBundle = {
      ...unified,
      universities: [...unified.universities, syntheticUniversity],
      programs: [],
      admissionCycles: [],
      scholarships: [cscWildcard, crossProvinceAward],
    }
    const isolatedCollected = [
      makeCollected('sicas-no-award', {
        schoolName: 'No Award Test University',
        fields: { degree: 'Master', language: 'English' },
      }),
    ]
    const isolatedRes = queryUnifiedProgramData(
      isolatedBundle,
      isolatedCollected,
      parseProgramCatalogFilters({ scholarship: 'linked' }),
      TODAY,
      's3-sch-iso',
    )
    expect(isolatedRes.total).toBe(0)
  })

  it('filters intake/applicationState, sorts collected items by tuition/deadline without MAX_SAFE_INTEGER, and downranks needsRefresh below fresh verified', () => {
    expect(parseCollectedIntake('Sep 1, 2027')).toBe('autumn')
    expect(parseCollectedIntake('Feb 20, 2027')).toBe('spring')
    expect(parseCollectedIntake('Jun 15, 2027')).toBe('other')
    expect(parseCollectedDeadline('Jun 30 , 2027')).toBe('2027-06-30')
    expect(parseCollectedApplicationState('Jun 30 , 2027', TODAY)).toBe('open')
    expect(parseAnnualTuitionCny('￥ 20000 CNY/per year')).toBe(20000)

    const unified = Object.freeze(selectUnifiedOfficialBundle(rawBundle, TODAY, identities))
    const openRes = queryUnifiedProgramData(unified, localFeed, parseProgramCatalogFilters({ applicationState: 'open' }), TODAY, 's3-open')
    const autumnRes = queryUnifiedProgramData(unified, localFeed, parseProgramCatalogFilters({ intake: 'autumn' }), TODAY, 's3-autumn')
    expect(openRes.total).toBeGreaterThan(1000)
    expect(openRes.partialPageCount).toBeGreaterThan(1)
    expect(autumnRes.total).toBeGreaterThan(2000)

    // Collected sorting and needsRefresh downranking on deterministic fixture
    const freshProgram = rawBundle.programs.find((p) => p.status === 'verified' && p.reviewAfter >= TODAY)!
    const staleProgram = rawBundle.programs.find((p) => p.status === 'verified' && p.reviewAfter < TODAY)!
    const sortBundle: DataBundle = {
      ...unified,
      programs: [
        { ...staleProgram, needsRefresh: true },
        { ...freshProgram, needsRefresh: false },
      ],
      admissionCycles: [],
      scholarships: [],
    }
    const sortFeed = [
      makeCollected('col-high', { name: 'High Fee', fields: { degree: 'Master', language: 'English', tuition: '45000 CNY/year', deadline: '2027-07-01' } }),
      makeCollected('col-low', { name: 'Low Fee', fields: { degree: 'Master', language: 'English', tuition: '15000 CNY/year', deadline: '2027-02-01' } }),
      makeCollected('col-none', { name: 'Missing Fee', fields: { degree: 'Master', language: 'English' } }),
    ]

    const defaultOrder = queryUnifiedProgramData(sortBundle, sortFeed, parseProgramCatalogFilters({}), TODAY, 's3-sort')
    expect(unifiedProgramSlug(defaultOrder.items[0]!)).toBe(freshProgram.slug)
    expect(unifiedProgramSlug(defaultOrder.items[1]!)).toBe(staleProgram.slug)

    const asc = queryUnifiedProgramData(sortBundle, sortFeed, parseProgramCatalogFilters({ sort: 'tuition-asc' }), TODAY, 's3-sort')
    expect(asc.items.slice(0, 3).map(unifiedProgramSlug)).toEqual(['col-low', 'col-high', freshProgram.slug])

    const desc = queryUnifiedProgramData(sortBundle, sortFeed, parseProgramCatalogFilters({ sort: 'tuition-desc' }), TODAY, 's3-sort')
    expect(desc.items.slice(0, 2).map(unifiedProgramSlug)).toEqual(['col-high', 'col-low'])

    const byDeadline = queryUnifiedProgramData(sortBundle, sortFeed, parseProgramCatalogFilters({ sort: 'deadline' }), TODAY, 's3-sort')
    expect(byDeadline.items.slice(0, 2).map(unifiedProgramSlug)).toEqual(['col-low', 'col-high'])
  })

  it('partitions collected programmes by current QS evidence, including unmapped schools and the review boundary', () => {
    const universities = ['current', 'expired', 'unranked'].map((key) => ({
      ...rawBundle.universities[0]!,
      id: `uni-fixture-${key}`,
      slug: `fixture-${key}`,
      name: { en: `Fixture ${key} University` },
      rankings: key === 'unranked' ? [] : [{
        system: 'qs' as const, year: 2027, rankMin: 90, rankMax: 90, rankLabel: '90',
        sourceUrl: 'https://www.topuniversities.com/', checkedAt: '2026-12-01',
        reviewAfter: key === 'current' ? TODAY : '2026-12-13',
      }],
    }))
    const data: DataBundle = { ...rawBundle, universities, programs: [], admissionCycles: [], scholarships: [] }
    const feed = [...universities.map(u => makeCollected(u.slug, { schoolId: u.id, schoolName: u.name.en })),
      makeCollected('fixture-unmapped', { schoolId: 'unmapped', schoolName: 'Unmapped Regional College' })]
    const filter = (qsRankMax: 'unverified' | 'ranked') => queryUnifiedProgramData(
      data, feed, parseProgramCatalogFilters({ qsRankMax }), TODAY, 's3-qs-boundary',
    ).items
    const unverified = filter('unverified')
    expect(unverified.map(unifiedProgramSlug).sort()).toEqual(['fixture-expired', 'fixture-unmapped', 'fixture-unranked'])
    expect(unverified.find(item => unifiedProgramSlug(item) === 'fixture-unmapped')?.university).toBeUndefined()
    expect(filter('ranked').map(unifiedProgramSlug)).toEqual(['fixture-current'])
  })

  it('partitions the deduplicated feed by QS availability and blocks SN Mandarin / SICAS School noise', () => {
    const unified = Object.freeze(selectUnifiedOfficialBundle(rawBundle, TODAY, identities))
    const unmatched = makeCollected('sicas-unmatched-999', {
      schoolId: 'sicas-99999',
      schoolName: 'Unmapped Regional College',
      name: 'Marine Engineering',
      fields: { degree: 'Bachelor', language: 'English' },
    })
    const snMandarin = makeCollected('cucas-63457', {
      schoolId: 'cucas-snmandarin',
      schoolName: 'SN Mandarin',
      provider: 'CUCAS',
      name: 'Chinese Immersion',
      fields: { degree: 'Non-Degree', language: 'Chinese' },
    })
    const sicasSchool = makeCollected('sicas-26959', {
      schoolId: 'sicas-352',
      schoolName: 'SICAS School',
      provider: 'SICAS',
      name: 'SICAS Caring Service',
      fields: { degree: 'Non-Degree', language: 'English' },
    })

    // Ranking coverage can grow. The two filters must partition the same deduplicated feed.
    const feed = [...localFeed, unmatched, snMandarin, sicasSchool]
    const combined = combineProgramRecords(unified, feed, TODAY, 's3-unv')
    const byRank = (qsRankMax: 'unverified' | 'ranked') => queryUnifiedProgramData(
      unified, feed, parseProgramCatalogFilters({ qsRankMax }), TODAY, 's3-unv', combined,
    )
    const unverified = byRank('unverified'), ranked = byRank('ranked')
    const hasQs = (item: (typeof combined.items)[number]) =>
      Boolean(item.university && latestUniversityRanking(item.university, 'qs', TODAY))
    expect(unverified.total).toBe(combined.items.filter(item => !hasQs(item)).length)
    expect(ranked.total).toBe(combined.items.filter(hasQs).length)
    expect(unverified.total + ranked.total).toBe(combined.items.length)
    expect(unverified.items.some(hasQs)).toBe(false)
    expect(ranked.items.every(hasQs)).toBe(true)
    expect(combined.bySlug.has(snMandarin.id)).toBe(false)
    expect(combined.bySlug.has(sicasSchool.id)).toBe(false)

    const snSearch = queryUnifiedProgramData(
      unified,
      [...localFeed, snMandarin, sicasSchool],
      parseProgramCatalogFilters({ q: 'SN Mandarin' }),
      TODAY,
      's3-sn',
    )
    expect(snSearch.total).toBe(0)

    // Cross-source deduplication merges matching collected offering into official ReviewedProgramItem
    const officialProgram = unified.programs.find((p) => p.teachingLanguages.includes('English'))!
    const officialUni = unified.universities.find((u) => u.id === officialProgram.universityId)!
    const matchingCollected = makeCollected('sicas-dup-official', {
      schoolName: officialUni.name.en ?? officialUni.name.zh ?? '',
      name: officialProgram.name.en ?? officialProgram.name.zh ?? '',
      fields: {
        degree: officialProgram.degreeLevel,
        language: 'English',
      },
    })
    const deduped = combineProgramRecords(
      { ...unified, programs: [officialProgram], admissionCycles: [] },
      [matchingCollected],
      TODAY,
      's3-dedup',
    )
    expect(deduped.items).toHaveLength(1)
    expect(deduped.aliases.get('sicas-dup-official')).toBe(officialProgram.slug)
    expect(deduped.items[0]?.sources?.some((s) => s.id === 'sicas-dup-official')).toBe(true)
  })

  it('enforces all 4 lifecycle states and returns 3 active alternatives for archived programs', async () => {
    const unified = Object.freeze(selectUnifiedOfficialBundle(rawBundle, TODAY, identities))
    const archivedSlug = 'tsinghua-university-business-administration-master'
    const archivedDetail = await getUnifiedProgramForDetail(archivedSlug, TODAY)

    expect(archivedDetail).toBeDefined()
    expect(archivedDetail?.lifecycle).toBe('archived')
    expect(archivedDetail?.alternatives).toHaveLength(3)
    for (const alt of archivedDetail?.alternatives ?? []) {
      const altLifecycle = resolveProgramLifecycle(alt.program, unified.admissionCycles, TODAY)
      expect(['active', 'cycle_closed']).toContain(altLifecycle)
      expect(alt.program.id).not.toBe(archivedDetail?.program.id)
    }

    // Archived program is excluded from active catalog & search
    expect(unified.programs.some((p) => p.slug === archivedSlug)).toBe(false)
    expect(
      queryUnifiedProgramData(unified, localFeed, parseProgramCatalogFilters({ q: 'Tsinghua University Business Administration' }), TODAY, 's3-arch').total,
    ).toBe(0)

    // Synthetic check of all 4 lifecycle states + selectArchivedAlternatives
    const baseProgram: Program = unified.programs[0]!
    const pastCycle: AdmissionCycle = {
      sourceIds: baseProgram.sourceIds,
      verifiedAt: '2026-01-01',
      reviewAfter: '2026-06-01',
      status: 'stale',
      id: 'cycle-past',
      programId: 'prog-closed',
      academicYear: '2026',
      intake: 'autumn',
      opensOn: '2026-01-01',
      closesOn: '2026-05-01',
      dateStatus: 'published',
      tuitionCny: 28000,
      tuitionPeriod: 'academic-year',
      tuitionStatus: 'confirmed',
      applicationFeeCny: 800,
    }
    expect(resolveProgramLifecycle({ ...baseProgram, id: 'prog-active' }, [], TODAY)).toBe('active')
    expect(resolveProgramLifecycle({ ...baseProgram, id: 'prog-closed' }, [pastCycle], TODAY)).toBe('cycle_closed')
    expect(resolveProgramLifecycle({ ...baseProgram, id: 'prog-arch', status: 'archived' }, [], TODAY)).toBe('archived')
    expect(resolveProgramLifecycle({ ...baseProgram, id: 'sicas-27165', lifecycleState: 'withdrawn' }, [], TODAY)).toBe('withdrawn')

    const archivedCandidate = rawBundle.programs.find((p) => p.slug === archivedSlug)!
    expect(selectArchivedAlternatives(archivedCandidate, unified.programs, unified.admissionCycles, TODAY, 3)).toHaveLength(3)
  })

  it('wires recovered degree, intake, and applicationState into AI Match and excludes archived/withdrawn programs', async () => {
    const unified = Object.freeze(selectUnifiedOfficialBundle(rawBundle, TODAY, identities))
    const archivedIds = new Set(rawBundle.programs.filter((p) => p.status === 'archived').map((p) => p.id))

    const matchPool = await getUnifiedStudentMatchCatalog('en', TODAY)
    expect(matchPool.length).toBeGreaterThan(1000)
    expect(matchPool.some((row) => archivedIds.has(row.id))).toBe(false)
    expect(matchPool.some((row) => row.id === 'cucas-63457')).toBe(false)

    // Needs-refresh official items never enter confirmedMatches
    const needsRefreshRow = matchPool.find((row) => row.needsRefresh && row.degree?.value === 'master')
    expect(needsRefreshRow).toBeDefined()

    const strictDirectory = getPublicCatalogSnapshot(rawBundle, TODAY).directory
    const strictRows = studentMatchCatalog(strictDirectory, 'en', TODAY)
    const testFeed: ThirdPartyProgram[] = [
      makeCollected('sicas-ai-recovered', {
        name: 'Master of Artificial Intelligence',
        fields: {
          language: 'English',
          startDate: 'Sep 1 , 2027',
          deadline: 'Jun 30 , 2027',
          tuition: '30000 CNY/year',
        },
      }),
    ]
    const expanded = expandedStudentMatchCatalog(unified, testFeed, 'en', TODAY, 's3-ai')
    const recoveredRow = expanded.find((row) => row.id === 'sicas-ai-recovered')
    expect(recoveredRow?.degree?.value).toBe('master')
    expect(recoveredRow?.intake?.value).toBe('2027-autumn')
    expect(recoveredRow?.applicationState).toBe('open')
    expect(recoveredRow?.verificationTier).toBe('collected_third_party')

    const matchRes = buildStudentMatches(
      { education: 'bachelor', language: 'English', budget: '35000', intake: '2027-autumn', degree: 'master', field: 'computing-data' },
      expanded,
    )
    expect(matchRes.confirmedMatches.every((m) => !m.row.needsRefresh && m.row.verificationTier !== 'collected_third_party')).toBe(true)
    expect(matchRes.needsVerification.some((m) => m.row.id === 'sicas-ai-recovered')).toBe(true)
    expect(strictRows.length).toBeGreaterThan(0)
    // A fresh field receipt can keep a programme discoverable without renewing its whole-record review.
    const overdue = new Set(strictDirectory.programs
      .filter(p => p.status === 'stale' || p.reviewAfter < TODAY)
      .map(p => p.id))
    for (const row of strictRows) {
      expect(Boolean(row.needsRefresh), row.id).toBe(overdue.has(row.id))
      expect(row.verificationTier, row.id).toBe(overdue.has(row.id) ? 'partial_official' : 'verified')
    }
    expect(recoverCollectedDegree(testFeed[0]!)).toBe('master')
  })
})
