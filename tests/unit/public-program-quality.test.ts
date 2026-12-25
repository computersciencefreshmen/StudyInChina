import { createHash } from 'node:crypto'
import { afterEach, describe, expect, it, vi } from 'vitest'
import sourcesData from '../../content/data/sources.json'
import citiesData from '../../content/data/cities.json'
import universitiesData from '../../content/data/universities.json'
import programsData from '../../content/data/programs.json'
import admissionCyclesData from '../../content/data/admission-cycles.json'
import scholarshipsData from '../../content/data/scholarships.json'
import identityAcceptancesData from '../../content/data/identity-acceptances.json'
import fieldVerificationsData from '../../content/data/field-verifications.json'
import type { City, DataBundle, Program, University } from '@/lib/data/types'
import type { DiscoveryMeta } from '@/lib/data/discovery'
import { identityFingerprint, type IdentityAcceptance } from '@/lib/data/identity-acceptance'
import { fieldRecordScopeSha256, fieldValueSha256, type FieldVerification } from '@/lib/data/field-verification'
import { hasCurrentDirectoryField } from '@/lib/data/discovery-state'
import { freezeSnapshot } from '@/lib/data/file-snapshot'
import { getUnifiedCatalogData, resetCatalogRepositoryForTests } from '@/lib/data/load'
import { selectDiscoveryData } from '@/lib/data/discovery'
import { hasDetailedPublicProgram, selectDetailedPublicPrograms, PUBLIC_PROGRAM_QUALITY_POLICY } from '@/lib/data/public-program-quality'
import {
  resolveProgramLifecycle,
  selectArchivedAlternatives,
  selectArchivedOfficialPrograms,
  selectUnifiedOfficialBundle,
  selectUnifiedProgramForDetail,
} from '@/lib/data/publication'
import {
  EXTERNAL_COLLECTED_UNIVERSITIES,
  UNIVERSITY_ALIAS_TO_ID,
  buildCollectedUniversityResolver,
} from '@/lib/data/university-aliases'
import { isWithdrawnProgramSlugOrId, programWithdrawalReason } from '@/lib/program-publication-policy.mjs'
import { resolveProgramRouteLifecycle } from '@/lib/program-lifecycle-redirects'
import { assertPublicProgramQualityBackend, getPublicCatalogSnapshot } from '@/lib/catalog/public-snapshot'
import { JsonCatalogRepository } from '@/lib/catalog/json'
import { directoryRevision } from '@/lib/catalog/directory-revision'
import { decodeCursor, encodeCursor } from '@/lib/catalog-api/cursor'
import { CatalogApiService, releaseFromBundle } from '@/lib/catalog-api/service'

vi.mock('@/lib/data/identity-acceptance-store', () => ({ readIdentityAcceptances: () => [] }))
vi.mock('@/lib/data/field-verification-store', () => ({ readFieldVerifications: () => [] }))
const today = '2026-11-16'
function fixture(): DataBundle {
  const audit = { sourceIds: ['official'], status: 'verified' as const, verifiedAt: today, reviewAfter: '2026-12-01' }
  return {
    sources: [{ id: 'official', url: 'https://fixture.edu/program', title: 'International admissions 2027', publisher: 'University',
      kind: 'program', language: 'en', official: true, accessedAt: today }],
    cities: [{ ...audit, id: 'city', slug: 'city', name: { en: 'City' }, province: null, region: null, coordinates: null,
      overview: null, climate: null, foodHighlights: [], sights: [] }],
    universities: [{ ...audit, id: 'university', slug: 'university', name: { en: 'University' }, cityId: 'city', region: null,
      officialUrl: 'https://fixture.edu/', admissionsUrl: null, summary: null, featured: false }],
    programs: [{ ...audit, id: 'program', slug: 'program', universityId: 'university', name: { en: 'Fine Arts' }, degreeLevel: 'bachelor',
      discipline: 'art-design', teachingLanguages: ['Chinese'], durationMonths: 48, programUrl: 'https://fixture.edu/program',
      applyUrl: 'https://fixture.edu/apply', languageRequirements: [{ test: 'HSK', minimum: '5' }],
      supplementaryDetails: { eligibility: [{ en: 'High-school diploma, ages 18–25.' }] } }],
    admissionCycles: [{ ...audit, id: 'cycle', programId: 'program', academicYear: '2027-2028', intake: 'autumn',
      opensOn: null, closesOn: '2027-06-25', dateStatus: 'published', tuitionCny: null, applicationFeeCny: null, factScope: 'partial', evidenceBasis: 'cycle-specific' }],
    scholarships: [{ ...audit, id: 'award', slug: 'award', name: { en: 'Programme award' }, providerType: 'university',
      universityIds: ['university'], programIds: ['program'], coverage: { tuition: 'full', accommodation: 'none', insurance: false, stipendCnyPerMonth: 0 },
      deadline: '2027-06-25', applicationUrl: 'https://fixture.edu/award', summary: null }],
  }
}
afterEach(() => vi.restoreAllMocks())

describe('public programme core quality policy', () => {
  it('keeps an officially projected core-complete programme without requiring tuition, portfolio or marketing details', () => {
    const raw = fixture(), before = JSON.stringify(raw), directory = selectDiscoveryData(raw, today)
    expect(selectDetailedPublicPrograms(directory, today).programs.map(p => p.id)).toEqual(['program'])
    expect(getPublicCatalogSnapshot(raw, today).current.programs).toHaveLength(1)
    expect(getPublicCatalogSnapshot(raw, today).directory.programs).toHaveLength(1)
    expect(JSON.stringify(raw)).toBe(before)
  })

  it('publishes a source-backed literal admission year without fabricating a range or weakening core facts', () => {
    const raw = fixture(), cycle = raw.admissionCycles[0]
    cycle.academicYear = '2027'
    expect(getPublicCatalogSnapshot(raw, today).directory.admissionCycles[0].academicYear).toBe('2027')
    for (const year of ['', 'unknown', '2027-2029', '2025', '2030']) {
      cycle.academicYear = year
      expect(hasDetailedPublicProgram(raw.programs[0], [cycle], today)).toBe(false)
    }
    cycle.academicYear = '2027'; cycle.closesOn = null; cycle.dateStatus = 'not-announced'
    expect(hasDetailedPublicProgram(raw.programs[0], [cycle], today)).toBe(false)
  })

  it('keeps literal and range API filters and cursor bindings distinct', () => {
    const raw = fixture(), p = raw.programs[0], c = raw.admissionCycles[0]
    raw.programs.push({ ...structuredClone(p), id: 'range', slug: 'range' })
    raw.admissionCycles.push({ ...structuredClone(c), id: 'range-cycle', programId: 'range' })
    c.academicYear = '2027'
    const directory = getPublicCatalogSnapshot(raw, today).directory
    const service = new CatalogApiService(directory, releaseFromBundle(directory, today), today)
    expect(service.listPrograms({ academicYear: '2027' }).data.map(row => row.id)).toEqual(['program'])
    expect(service.listPrograms({ academicYear: '2027-2028' }).data.map(row => row.id)).toEqual(['range'])
    const cursor = encodeCursor('programs', { academicYear: '2027' }, 'program', 'program')
    expect(() => decodeCursor(cursor, 'programs', { academicYear: '2027' })).not.toThrow()
    expect(() => decodeCursor(cursor, 'programs', { academicYear: '2027-2028' })).toThrow('Invalid cursor')
    const priorPolicy = createHash('sha256').update(JSON.stringify(['studyinchina.public-program-core.v1', 'programs', []])).digest('base64url')
    const priorCursor = Buffer.from(JSON.stringify({ v: 2, resource: 'programs', queryFingerprint: priorPolicy, sortKey: 'program', id: 'program' })).toString('base64url')
    expect(() => decodeCursor(priorCursor, 'programs', {})).toThrow('Invalid cursor')
  })

  it.each(['language', 'eligibility', 'route', 'duration', 'teachingLanguage', 'cycle', 'official'])(
    'holds an identity when its %s core is absent without changing the raw or maintenance directory', missing => {
      const raw = fixture(), p = raw.programs[0]
      if (missing === 'language') p.languageRequirements = []
      if (missing === 'eligibility') delete p.supplementaryDetails
      if (missing === 'route') p.applyUrl = null
      if (missing === 'duration') p.durationMonths = null
      if (missing === 'teachingLanguage') p.teachingLanguages = []
      if (missing === 'cycle') raw.admissionCycles = []
      if (missing === 'official') raw.sources[0].official = false
      const before = JSON.stringify(raw), publicData = getPublicCatalogSnapshot(raw, today).directory
      expect(publicData.programs).toEqual([])
      expect(publicData.admissionCycles).toEqual([])
      expect(publicData.scholarships).toEqual([]) // never widen a programme-only award to all majors
      expect(raw.programs).toHaveLength(1)
      expect(JSON.stringify(raw)).toBe(before)
      if (missing !== 'official') expect(selectDiscoveryData(raw, today).programs).toHaveLength(1)
    })

  it('does not promote a duration-only leaf or treat explicit unknown or an empty requirement as a waiver', () => {
    const raw = fixture(), p = raw.programs[0] as Program & { discovery: DiscoveryMeta }
    p.status = 'stale'; p.discovery = { identityAcceptedAt: today, currentFacts: false, currentFieldPaths: ['durationMonths'] }
    expect(hasDetailedPublicProgram(p, raw.admissionCycles, today)).toBe(false)
    p.discovery = { ...p.discovery, currentFacts: true, fieldStates: { languageRequirements: 'unknown' } }
    expect(hasDetailedPublicProgram(p, raw.admissionCycles, today)).toBe(false)
    p.languageRequirements = []; p.discovery.fieldStates = {}
    expect(hasDetailedPublicProgram(p, raw.admissionCycles, today)).toBe(false)
    p.discovery.fieldStates = { languageRequirements: 'not_applicable' }
    expect(hasDetailedPublicProgram(p, raw.admissionCycles, today)).toBe(true)
  })

  it('requires one exact language/round scope and never combines sibling conditions', () => {
    const raw = fixture(), c = raw.admissionCycles[0]
    c.teachingLanguage = 'Chinese'; c.applicationRound = 'first'
    expect(hasDetailedPublicProgram(raw.programs[0], [c], today)).toBe(false)
    c.applyUrl = 'https://fixture.edu/2027/chinese'; c.languageRequirements = [{ test: 'HSK', minimum: '5' }]
    const sibling = { ...c, id: 'second-round', applicationRound: 'second', languageRequirements: undefined, eligibility: [{ en: 'High-school graduate' }] }
    expect(hasDetailedPublicProgram(raw.programs[0], [c, sibling], today)).toBe(false)
    c.eligibility = [{ en: 'High-school graduate' }]
    expect(selectDetailedPublicPrograms({ ...raw, admissionCycles: [c, sibling] }, today).admissionCycles.map(c => c.id)).toEqual(['cycle'])
    c.teachingLanguage = 'English'
    expect(hasDetailedPublicProgram(raw.programs[0], [c], today)).toBe(false)
  })

  it('does not resurrect stale dates from fresh conditions, and requires a known closing date or explicit rolling rule', () => {
    const raw = fixture(), c = raw.admissionCycles[0] as typeof raw.admissionCycles[number] & { discovery: DiscoveryMeta }
    c.teachingLanguage = 'Chinese'; c.applyUrl = 'https://fixture.edu/2027/chinese'
    c.languageRequirements = [{ test: 'HSK', minimum: '5' }]; c.eligibility = [{ en: 'High-school graduate' }]
    c.discovery = { identityAcceptedAt: today, currentFacts: false, currentFieldPaths: ['applyUrl', 'languageRequirements', 'eligibility'] }
    expect(hasDetailedPublicProgram(raw.programs[0], [c], today)).toBe(false)
    c.discovery.currentFieldPaths.push('closesOn')
    expect(hasDetailedPublicProgram(raw.programs[0], [c], today)).toBe(false)
    c.discovery.currentFieldPaths.push('dateStatus')
    expect(hasDetailedPublicProgram(raw.programs[0], [c], today)).toBe(true)
    c.discovery.fieldStates = { closesOn: 'unknown' }
    expect(hasDetailedPublicProgram(raw.programs[0], [c], today)).toBe(false)
    delete c.discovery.fieldStates; c.closesOn = null
    expect(hasDetailedPublicProgram(raw.programs[0], [c], today)).toBe(false)
    c.dateStatus = 'not-announced'
    expect(hasDetailedPublicProgram(raw.programs[0], [c], today)).toBe(false)
    c.dateStatus = 'rolling'
    expect(hasDetailedPublicProgram(raw.programs[0], [c], today)).toBe(true)
    c.discovery.fieldStates = { dateStatus: 'unknown' }
    expect(hasDetailedPublicProgram(raw.programs[0], [c], today)).toBe(false)
  })

  it.each(['expired', 'old-year', 'historical', 'future-year', 'generic-name', 'unknown-degree'])(
    'rejects %s records despite unrelated fresh review dates', failure => {
      const raw = fixture(), c = raw.admissionCycles[0], p = raw.programs[0]
      if (failure === 'expired') c.closesOn = '2026-11-15'
      if (failure === 'old-year') c.academicYear = '2024-2025'
      if (failure === 'historical') c.dateStatus = 'previous-cycle-reference'
      if (failure === 'future-year') c.academicYear = '2030-2031'
      if (failure === 'generic-name') p.name = { en: 'Undergraduate Programs' }
      if (failure === 'unknown-degree') p.degreeLevel = 'other'
      expect(hasDetailedPublicProgram(p, [c], today)).toBe(false)
    })

  it('makes public list/search/detail/compare and school/award relations consistently empty while retaining internal identities', async () => {
    const raw = fixture(); delete raw.programs[0].supplementaryDetails
    const snapshot = getPublicCatalogSnapshot(raw, today), service = new CatalogApiService(snapshot.directory, releaseFromBundle(snapshot.directory, today), today)
    expect(service.listPrograms({ q: 'Fine Arts' }).data).toEqual([])
    expect(service.getProgram('program')).toBeNull()
    expect(service.getProgramCycles('program')).toBeNull()
    expect(service.comparePrograms(['program']).data).toMatchObject({ items: [], missingIds: ['program'] })
    expect(service.listInstitutions().data[0].programCount).toBe(0)
    expect(service.listScholarships().data).toEqual([])
    const repository = new JsonCatalogRepository(() => raw)
    expect((await repository.listPrograms({ q: 'Fine Arts', today })).total).toBe(0)
    expect((await repository.listPrograms({ view: 'directory', q: 'Fine Arts', today })).total).toBe(0)
    expect(selectDiscoveryData(raw, today).programs).toHaveLength(1)
  })

  it('binds public revisions and both cursor formats to the policy, and rejects unsupported remote bypasses', async () => {
    const raw = fixture(), oldRevision = createHash('sha256').update('studyinchina.directory-projection.v1\n').update(today).update('\n')
      .update(JSON.stringify(raw)).update('\n').update('[]').update('\n').update('[]').digest('hex')
    expect(directoryRevision(raw, today, [], [])).not.toBe(oldRevision)
    expect(PUBLIC_PROGRAM_QUALITY_POLICY).toBe('studyinchina.public-program-core.v2')
    const oldFingerprint = createHash('sha256').update(JSON.stringify(['programs', []])).digest('base64url')
    const oldApi = Buffer.from(JSON.stringify({ v: 2, resource: 'programs', queryFingerprint: oldFingerprint, sortKey: 'program', id: 'program' })).toString('base64url')
    expect(() => decodeCursor(oldApi, 'programs', {})).toThrow('Invalid cursor')
    const oldList = Buffer.from(JSON.stringify({ v: 1, backend: 'json', resource: 'programs', fingerprint: JSON.stringify(['programs', []]), page: 2 })).toString('base64url')
    await expect(new JsonCatalogRepository(() => raw).listPrograms({ today, cursor: oldList })).rejects.toThrow('cursor is invalid')
    expect(() => assertPublicProgramQualityBackend('json')).not.toThrow()
    for (const mode of ['d1', 'shadow'] as const) expect(() => assertPublicProgramQualityBackend(mode)).toThrow('locally verified quality projection')
  })
})

describe('unified official projection, lifecycle, aliases and noise withdrawal', () => {
  const realToday = '2026-12-14'
  const realBundle = {
    sources: sourcesData,
    cities: citiesData,
    universities: universitiesData,
    programs: programsData,
    admissionCycles: admissionCyclesData,
    scholarships: scholarshipsData,
  } as unknown as DataBundle

  it.each([realToday, '2026-12-25'])('projects the eligible official IDs and review states as of %s', (asOf) => {
    const unified = selectUnifiedOfficialBundle(realBundle, asOf)
    expect(unified.universities).toHaveLength(296)
    // Programme rows are renewed in place. A later verification cannot be replayed on the earlier date.
    const official = new Set(realBundle.sources.filter(s => s.official).map(s => s.id))
    const eligible = realBundle.programs.filter(p =>
      (p.status === 'verified' || p.status === 'stale') && p.verifiedAt <= asOf
      && p.sourceIds.length > 0 && p.sourceIds.every(id => official.has(id))
      && p.lifecycleState !== 'withdrawn' && p.lifecycleState !== 'archived'
      && !programWithdrawalReason({ id: p.id, name: p.name.en || p.name.zh || '', schoolId: p.universityId, provider: 'official' }),
    )
    const byId = (a: Program, b: Program) => a.id.localeCompare(b.id)
    expect([...unified.programs].sort(byId).map(({ id, status, needsRefresh }) => ({ id, status, needsRefresh })))
      .toEqual(eligible.sort(byId).map(({ id, status, reviewAfter }) => ({
        id, status, needsRefresh: status === 'stale' || reviewAfter < asOf,
      })))
    expect(eligible.some(p => p.status === 'verified' && p.reviewAfter >= asOf)).toBe(true)
    expect(eligible.some(p => p.status === 'verified' && p.reviewAfter < asOf)).toBe(true)
    expect(eligible.some(p => p.status === 'stale')).toBe(true)
    expect(unified.programs.some((item) => item.status === 'draft' || item.status === 'archived')).toBe(false)
    expect(unified.programs.some((item) => item.lifecycleState === 'cycle_closed')).toBe(true)
    expect(unified.scholarships.length).toBeGreaterThanOrEqual(350)

    const archived = selectArchivedOfficialPrograms(realBundle, asOf)
    expect(archived.map((item) => item.id)).toContain('program-tsinghua-university-business-administration-master')
    const detail = selectUnifiedProgramForDetail(
      realBundle,
      'tsinghua-university-business-administration-master',
      asOf,
      unified,
    )
    expect(detail?.lifecycle).toBe('archived')
    expect(detail?.alternatives).toHaveLength(3)
    expect(detail?.alternatives.every((alt) => alt.program.universityId === 'uni-tsinghua-university')).toBe(true)
    expect(detail?.alternatives.every((alt) => alt.program.discipline === 'business' && alt.program.degreeLevel === 'master')).toBe(true)
  })

  it('overlays fresh field-verification discovery metadata onto stale official programs and cycles without stripping official fields', () => {
    const unified = selectUnifiedOfficialBundle(
      realBundle,
      realToday,
      identityAcceptancesData.entries as unknown as IdentityAcceptance[],
      fieldVerificationsData.entries as unknown as FieldVerification[],
    )
    const detail = selectUnifiedProgramForDetail(
      realBundle,
      'beihang-university-computer-science-and-technology-bachelor',
      realToday,
      unified,
    )
    expect(detail).toBeDefined()
    const programWithDiscovery = detail!.program as Program & { discovery?: DiscoveryMeta }
    expect(programWithDiscovery.discipline).toBe('engineering')
    expect(programWithDiscovery.teachingLanguages.length).toBeGreaterThan(0)
    expect(programWithDiscovery.durationMonths).toBe(48)
    expect(programWithDiscovery.discovery?.currentFieldPaths).toEqual(
      expect.arrayContaining(['durationMonths', 'teachingLanguages']),
    )

    const cycle = unified.admissionCycles.find(
      (item) => item.id === 'cycle-2027-buaa-computer-science-and-technology-bachelor-chinese',
    ) as (typeof unified.admissionCycles)[number] & { discovery?: DiscoveryMeta } | undefined
    expect(cycle).toBeDefined()
    expect(cycle!.discovery?.currentFieldPaths).toEqual(
      expect.arrayContaining(['opensOn', 'closesOn', 'dateStatus', 'applyUrl', 'languageRequirements', 'eligibility']),
    )
    expect(hasCurrentDirectoryField(cycle!, 'applyUrl', realToday)).toBe(true)
    expect(hasCurrentDirectoryField(cycle!, 'closesOn', realToday)).toBe(true)
    expect(hasCurrentDirectoryField(cycle!, 'languageRequirements', realToday)).toBe(true)
    expect(hasCurrentDirectoryField(cycle!, 'eligibility', realToday)).toBe(true)
    expect(cycle!.applyUrl).toBeTruthy()
    expect(cycle!.languageRequirements?.length).toBeGreaterThan(0)
    expect(cycle!.eligibility?.length).toBeGreaterThan(0)

    const ecnuTourism = unified.programs.find((item) => item.id === 'program-ecnu-tourism-master-chinese')
    const ecnuDiscovery = selectDiscoveryData(
      realBundle,
      realToday,
      identityAcceptancesData.entries as unknown as IdentityAcceptance[],
      fieldVerificationsData.entries as unknown as FieldVerification[],
    ).programs.find((item) => item.id === 'program-ecnu-tourism-master-chinese')
    expect(ecnuTourism).toBeDefined()
    expect(ecnuDiscovery).toBeDefined()
    expect(ecnuTourism!.name).toEqual(ecnuDiscovery!.name)
    expect(ecnuTourism!.programUrl).toBe(ecnuDiscovery!.programUrl)
  })

  it('reuses the exact frozen DataBundle reference across repeated unified catalog and bundle calls', async () => {
    const frozenBundle = freezeSnapshot(fixture())
    const frozenIdentities = freezeSnapshot([] as IdentityAcceptance[])
    const frozenFields = freezeSnapshot([] as FieldVerification[])
    const first = selectUnifiedOfficialBundle(frozenBundle, today, frozenIdentities, frozenFields)
    const second = selectUnifiedOfficialBundle(frozenBundle, today, frozenIdentities, frozenFields)
    expect(second).toBe(first)
    expect(Object.isFrozen(first)).toBe(true)
    expect(selectUnifiedOfficialBundle(frozenBundle, '2026-11-17', frozenIdentities, frozenFields)).not.toBe(first)

    const mutable = fixture()
    expect(selectUnifiedOfficialBundle(mutable, today)).not.toBe(selectUnifiedOfficialBundle(mutable, today))

    resetCatalogRepositoryForTests()
    const [a, b] = await Promise.all([
      getUnifiedCatalogData('2026-12-14'),
      getUnifiedCatalogData('2026-12-14'),
    ])
    const c = await getUnifiedCatalogData('2026-12-14')
    expect(a).toBe(b)
    expect(c).toBe(a)
    expect(Object.isFrozen(a)).toBe(true)
    resetCatalogRepositoryForTests()
  }, 15_000)

  it('resolves four-state lifecycle and prioritizes 4-tier archived alternatives preferring fresh verified', () => {
    const raw = fixture()
    const base = raw.programs[0]
    const freshSameDisc = { ...base, id: 'fresh-same-disc', slug: 'fresh-same-disc', reviewAfter: '2027-01-01' }
    const staleSameDisc = { ...base, id: 'stale-same-disc', slug: 'stale-same-disc', status: 'stale' as const, reviewAfter: '2026-01-01' }
    const sameDegreeOnly = { ...base, id: 'same-deg', slug: 'same-deg', discipline: 'business' as const, reviewAfter: '2027-01-01' }
    const otherSchoolSameDisc = { ...base, id: 'other-school', slug: 'other-school', universityId: 'uni-2', reviewAfter: '2027-01-01' }
    const archivedTarget = { ...base, id: 'archived-target', slug: 'archived-target', status: 'archived' as const }

    expect(resolveProgramLifecycle(archivedTarget, raw.admissionCycles, today)).toBe('archived')
    expect(resolveProgramLifecycle({ ...base, lifecycleState: 'paused' }, raw.admissionCycles, today)).toBe('cycle_closed')
    expect(resolveProgramLifecycle(base, [{ ...raw.admissionCycles[0], closesOn: '2026-11-01' }], today)).toBe('cycle_closed')
    expect(resolveProgramLifecycle({ ...base, id: 'sicas-27165' }, [], today)).toBe('withdrawn')

    const alts = selectArchivedAlternatives(
      archivedTarget,
      [archivedTarget, staleSameDisc, freshSameDisc, sameDegreeOnly, otherSchoolSameDisc],
      raw.admissionCycles,
      today,
      3,
    )
    expect(alts.map((item) => item.id)).toEqual(['fresh-same-disc', 'stale-same-disc', 'same-deg'])
  })

  it('validates university aliases and ensures every external university cityId exists in cities.json', () => {
    const cityIds = new Set((citiesData as City[]).map((item) => item.id))
    const activeOfficialUnis = (universitiesData as University[]).filter(
      (item) => item.status !== 'draft' && item.status !== 'archived',
    )
    const activeOfficialIds = new Set(activeOfficialUnis.map((item) => item.id))

    for (const targetId of Object.values(UNIVERSITY_ALIAS_TO_ID)) {
      expect(activeOfficialIds.has(targetId)).toBe(true)
    }
    for (const ext of EXTERNAL_COLLECTED_UNIVERSITIES) {
      expect(cityIds.has(ext.cityId)).toBe(true)
    }

    const resolver = buildCollectedUniversityResolver(activeOfficialUnis)
    expect(resolver.resolve('China University of Petroleum (Huadong)')?.id).toBe('uni-china-university-of-petroleum-east-china')
    expect(resolver.resolve('Harbin Institute of Technology(Shenzhen Campus)')?.id).toBe('uni-harbin-institute-of-technology')
    expect(resolver.resolve('Zhejiang Agriculture and Forestry University')?.id).toBe('uni-zhejiang-af-university')
    expect(resolver.resolve('The Sino-British College, USST')?.id).toBe('uni-university-of-shanghai-for-science-and-technology')
    expect(resolver.resolve('Capital Medical University')?.id).toBe('uni-moe-4111010025')
    expect(resolver.resolve('An Hui Normal University')?.slug).toBe('anhui-normal-university')
    expect(resolver.resolve('Qingdao Technological University')?.cityId).toBe('city-qingdao')
    expect(resolver.resolve('College of Chinese & ASEAN Arts, Chengdu University')?.slug).toBe('chengdu-university')
    expect(resolver.resolve('Shenyang Unversity')?.slug).toBe('shenyang-university')
    expect(resolver.resolve('Southwest University for Nationalities')?.slug).toBe('southwest-minzu-university')
    expect(resolver.resolve('Huzhou University')?.name.zh).toBe('湖州师范学院')
  })

  it('blocks commercial training noise and sicas-352 service/gift packages cleanly', () => {
    expect(programWithdrawalReason({
      id: 'cucas-63486',
      name: 'Business Management',
      schoolId: 'cucas-snmandarin',
      schoolName: 'SN Mandarin',
      provider: 'CUCAS',
    })).toBe('commercial_training')
    expect(programWithdrawalReason({
      id: 'sicas-29806',
      name: 'SICAS Gift : SICAS Summer T-shirt',
      schoolId: 'sicas-352',
      schoolName: 'SICAS School',
      provider: 'SICAS',
    })).toBe('administrative_service')
    expect(programWithdrawalReason({
      id: 'sicas-29602',
      name: 'Grades 6-8',
      schoolId: 'sicas-369',
      schoolName: 'Qingdao No.1 International School of Shandong Province',
      provider: 'SICAS',
    })).toBe('commercial_training')
    expect(isWithdrawnProgramSlugOrId('cucas-63486')).toBe(true)
    expect(isWithdrawnProgramSlugOrId('sicas-29806')).toBe(true)
    expect(resolveProgramRouteLifecycle('cucas-63486')).toEqual({ kind: 'withdrawn' })
    expect(resolveProgramRouteLifecycle('cucas-63486/')).toEqual({ kind: 'withdrawn' })
    expect(resolveProgramRouteLifecycle('/en/programs/cucas-63486/')).toEqual({ kind: 'withdrawn' })
    expect(resolveProgramRouteLifecycle('/ZH/Programs/CUCAS-63486///')).toEqual({ kind: 'withdrawn' })
    expect(resolveProgramRouteLifecycle('/programs/cucas-63486')).toEqual({ kind: 'withdrawn' })
    expect(resolveProgramRouteLifecycle('/en/universities/cucas-63486')).toBeNull()
    expect(resolveProgramRouteLifecycle('tsinghua-university-business-administration-master')).toBeNull()
  })

  it('withholds conflicted fields and applies verified field values onto unified programs and cycles', () => {
    const raw = fixture()
    raw.sources.push({
      ...raw.sources[0],
      id: 'official-second',
      url: 'https://fixture.edu/program-second',
    })
    raw.programs[0] = { ...raw.programs[0], status: 'stale', reviewAfter: '2026-10-01', sourceIds: ['official', 'official-second'] }
    raw.admissionCycles[0] = {
      ...raw.admissionCycles[0],
      status: 'stale',
      reviewAfter: '2026-10-01',
      sourceIds: ['official', 'official-second'],
      applyUrl: 'https://fixture.edu/old-apply',
    }
    const programScope = fieldRecordScopeSha256('program', raw.programs[0])
    const cycleScope = fieldRecordScopeSha256('admissionCycle', raw.admissionCycles[0])
    const makeEntry = (
      entityType: 'program' | 'admissionCycle',
      recordId: string,
      recordScopeSha256: string,
      fieldPath: string,
      value: unknown,
      sourceId = 'official',
      sourceUrl = 'https://fixture.edu/program',
      observationOnly?: true,
    ): FieldVerification => ({
      entityType,
      recordId,
      recordScopeSha256,
      fieldPath,
      value,
      valueSha256: fieldValueSha256(value),
      factStatus: 'known',
      ...(observationOnly ? { observationOnly } : {}),
      sourceId,
      sourceUrl,
      snapshotSha256: 'a'.repeat(64),
      objectKey: 'private/evidence',
      locator: 'paragraph:1',
      quote: 'Official quote',
      verifiedAt: `${today}T00:00:00.000Z`,
      reviewAfter: '2026-12-01',
      review: { method: 'independent', reviewerId: 'fixture' },
      receiptPath: 'private/receipt.json',
      receiptSha256: 'b'.repeat(64),
    })

    const fields: FieldVerification[] = [
      makeEntry('program', raw.programs[0].id, programScope, 'durationMonths', 48),
      makeEntry('program', raw.programs[0].id, programScope, 'durationMonths', 36, 'official-second', 'https://fixture.edu/program-second', true),
      makeEntry('admissionCycle', raw.admissionCycles[0].id, cycleScope, 'applyUrl', 'https://fixture.edu/old-apply'),
      // Conflicting observations on closesOn and dateStatus
      makeEntry('admissionCycle', raw.admissionCycles[0].id, cycleScope, 'closesOn', '2027-06-25'),
      makeEntry('admissionCycle', raw.admissionCycles[0].id, cycleScope, 'closesOn', '2027-07-01', 'official-second', 'https://fixture.edu/program-second', true),
      makeEntry('admissionCycle', raw.admissionCycles[0].id, cycleScope, 'dateStatus', 'published'),
      makeEntry('admissionCycle', raw.admissionCycles[0].id, cycleScope, 'dateStatus', 'rolling', 'official-second', 'https://fixture.edu/program-second', true),
    ]
    const identities: IdentityAcceptance[] = [{
      entityType: 'program',
      recordId: raw.programs[0].id,
      identitySha256: identityFingerprint('program', raw.programs[0]),
      sourceIds: ['official'],
      acceptedAt: `${today}T00:00:00.000Z`,
      reviewer: 'fixture',
      receiptPath: 'quality/receipt.json',
      receiptSha256: 'c'.repeat(64),
    }]

    const unified = selectUnifiedOfficialBundle(raw, today, identities, fields)
    const unifiedProgram = unified.programs[0] as Program & { discovery?: DiscoveryMeta }
    const unifiedCycle = unified.admissionCycles[0] as (typeof unified.admissionCycles)[number] & { discovery?: DiscoveryMeta }

    expect(unifiedProgram.needsRefresh).toBe(true)
    expect(unifiedProgram.discipline).toBe('art-design')
    expect(unifiedProgram.durationMonths).toBeNull()
    expect(unifiedProgram.discovery?.fieldStates).toMatchObject({ durationMonths: 'conflict' })
    expect(unifiedCycle.closesOn).toBeNull()
    expect(unifiedCycle.dateStatus).toBe('not-announced')
    expect(unifiedCycle.applyUrl).toBe('https://fixture.edu/old-apply')
    expect(unifiedCycle.discovery?.fieldStates).toMatchObject({
      applyUrl: 'known',
      closesOn: 'conflict',
      dateStatus: 'conflict',
    })
  })
})
