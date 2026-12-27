import { readFileSync } from 'node:fs'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it, vi } from 'vitest'
import ProgramDetailPage from '@/app/[locale]/programs/[slug]/page'
import { localize, localizeProgramText } from '@/lib/data/format'
import { languageConditionText } from '@/lib/match-requirements'
import { applicationCases } from '@/lib/cases/catalog'
import { matchesProgramScope } from '@/lib/cases/program-scope'
import { getApplicationState } from '@/lib/data/admission'
import { admissionIntakeYear } from '@/lib/data/cycle-scope'
import { selectUnifiedOfficialBundle, selectUnifiedProgramForDetail } from '@/lib/data/publication'
import type { DataBundle } from '@/lib/data/types'
import { isIndexableProgram } from '@/lib/seo/indexability'
import { buildStudentMatches, evaluateLanguageProof, matchOpportunity } from '@/lib/student-matching'
import { studentMatchCatalog } from '@/lib/student-matching-data'

vi.mock('next/server', async importOriginal => ({
  ...await importOriginal<typeof import('next/server')>(), connection: async () => undefined,
}))
vi.mock('@/lib/data/load', () => ({
  getUnifiedProgramForDetail: async (slug: string) => selectUnifiedProgramForDetail(data, slug, today, data),
}))
vi.mock('@/lib/unified-programs', async importOriginal => ({
  ...await importOriginal<typeof import('@/lib/unified-programs')>(), resolveUnifiedProgram: async () => undefined,
}))
vi.mock('@/lib/data/freshness', async importOriginal => ({
  ...await importOriginal<typeof import('@/lib/data/freshness')>(), getTodayDate: () => today,
}))

const today = '2026-12-25'
const mbbs = {
  xjtu: 'program-xian-jiaotong-university-clinical-medicine-mbbs-bachelor',
  zju: 'program-zhejiang-university-clinical-medicine-mbbs-bachelor',
  hust: 'program-huazhong-university-of-science-and-technology-clinical-medicine-mbbs-bachelor',
  jsu: 'program-jiangsu-university-clinical-medicine-mbbs-bachelor',
  xmu: 'program-xiamen-university-clinical-medicine-mbbs-bachelor-english',
}
const software = 'program-xjtu-computer-science-and-technology-doctorate-school-of-software-chinese'
const cyberspace = 'program-xjtu-cyberspace-security-doctorate-chinese'
const tju = ['program-tju-doctorate-108535', 'program-tju-doctorate-108527']
const xmu = ['085404-11c18372', '081200-11c18372', '081200-24f0c660', '081200-3cae0adc']
  .map(id => 'program-xiamen-university-doctorate-chinese-' + id)
const doctorates = [software, cyberspace, ...tju, ...xmu]
const ids = new Set([...Object.values(mbbs), ...doctorates])

// Read each real file once. Keep the public matcher independent of unrelated schools and intakes.
function reviewedAdmissions() {
  const read = <T>(file: string): T[] => JSON.parse(readFileSync('content/data/' + file + '.json', 'utf8'))
  const programs = read<DataBundle['programs'][number]>('programs').filter(p => ids.has(p.id))
  const admissionCycles = read<DataBundle['admissionCycles'][number]>('admission-cycles').filter(c =>
    ids.has(c.programId) && c.intake === 'autumn' && admissionIntakeYear(c.academicYear, c.intake) === '2027')
  const schools = new Set(programs.map(p => p.universityId))
  const universities = read<DataBundle['universities'][number]>('universities').filter(u => schools.has(u.id))
  const cityIds = new Set(universities.map(u => u.cityId))
  const cities = read<DataBundle['cities'][number]>('cities').filter(c => cityIds.has(c.id))
  const sourceIds = new Set([...programs, ...admissionCycles, ...universities, ...cities].flatMap(item => item.sourceIds))
  const sources = read<DataBundle['sources'][number]>('sources').filter(s => sourceIds.has(s.id))
  return selectUnifiedOfficialBundle({ programs, admissionCycles, universities, cities, sources, scholarships: [] }, today)
}

const data = reviewedAdmissions()
const cycles = (id: string) => data.admissionCycles.filter(c => c.programId === id)
const medicine = applicationCases.find(c => c.slug === 'mbbs-tuition-xian-zhejiang-2027')!
const computing = applicationCases.find(c => c.slug === 'xjtu-chinese-doctorate-requirements-2027')!
const locales = ['en', 'zh', 'ru'] as const
const catalogues = locales.map(locale => ({ locale, rows: studentMatchCatalog(data, locale, today) }))

describe('2027 application cases against the official admissions catalogue', () => {
  it('puts a supported case match before a higher-ranked lead missing tuition evidence', () => {
    const school = catalogues[0].rows.find(row => row.id === mbbs.jsu)!
    const lead = { ...school, id: 'unconfirmed', university: 'Another school', bestRank: 1, budget: null, verificationTier: 'partial_official' as const }
    const profile = { education: '', language: 'English', intake: '', budget: '57000' }
    const results = buildStudentMatches(profile, [lead, school], { prioritizeEvidence: true })
    expect(results.matches.map(m => m.row.id)).toEqual([school.id, lead.id])
  })

  it('keeps a language score separate from the supervisor decision', () => {
    const profile = { education: 'master', language: 'Chinese', intake: '2027-autumn', budget: '', languageScores: ['HSK 4 (185)'] }
    const { rows } = catalogues[0]
    const results = buildStudentMatches(profile, rows.filter(r => doctorates.includes(r.id)))
    expect(new Set(results.confirmedMatches.map(m => m.row.id))).toEqual(new Set([software, cyberspace]))
  })

  it.each(locales)('renders every current eligibility and materials item in %s without an older enrichment replacing it', async locale => {
    const root = document.createElement('div')
    for (const program of data.programs) {
      root.innerHTML = renderToStaticMarkup(await ProgramDetailPage({ params: Promise.resolve({ locale, slug: program.slug }) }))
      for (const cycle of cycles(program.id)) {
        const scoped = cycle.teachingLanguage || cycle.applicationRound
        const selector = scoped ? '[data-track-cycle="' + cycle.id + '"]' : '[data-program-detail]'
        const panel = root.querySelector(selector)
        expect(panel, cycle.id).not.toBeNull()
        const items = Array.from(panel!.querySelectorAll('li'), item => item.textContent?.trim())
        const facts = scoped ? cycle : program.supplementaryDetails!
        const requirements = scoped ? cycle.languageRequirements : program.languageRequirements
        for (const rule of requirements ?? []) {
          const text = languageConditionText(rule.test, rule.minimum ? localizeProgramText(rule.minimum, locale) : null)
          if (text) expect(panel!.textContent, cycle.id).toContain(text)
        }
        if (!scoped && getApplicationState(cycle, today) === 'open') {
          const links = Array.from(panel!.querySelectorAll('a[data-growth-event="official_open"]'), a => a.getAttribute('href'))
          expect(links, cycle.id).toContain(program.applyUrl)
          expect(panel!.textContent, cycle.id).toContain(cycle.academicYear)
          expect(panel!.querySelector(`time[datetime="${cycle.closesOn}"]`), cycle.id).not.toBeNull()
        }
        for (const clause of [...facts.eligibility!, ...facts.applicationMaterials!]) {
          expect(items, cycle.id).toContain(localize(clause, locale))
        }
      }
    }
  })

  it('makes the verified admissions pages indexable until their review window ends', () => {
    expect(new Set(data.programs.filter(p => isIndexableProgram(p, data.admissionCycles, today)).map(p => p.id))).toEqual(ids)
    expect(data.programs.some(p => isIndexableProgram(p, data.admissionCycles, '2027-01-25'))).toBe(false)
  })

  it('rejects unverified or conflicting rounds without borrowing criteria from another intake', () => {
    const program = data.programs.find(p => p.id === mbbs.hust)!
    const [first, second] = cycles(program.id)
    expect(isIndexableProgram({ ...program, verificationScope: 'identity' }, [first], today)).toBe(false)
    expect(isIndexableProgram({ ...program, supplementaryDetails: {} }, [first], today)).toBe(false)
    expect(isIndexableProgram({ ...program, programUrl: 'https://example.org/course' }, [first], today)).toBe(false)
    expect(isIndexableProgram(program, [first, { ...second, applicationRound: first.applicationRound }], today)).toBe(false)
    const conflict = { ...first, discovery: { currentFacts: true, currentFieldPaths: [], fieldStates: { tuitionCny: 'conflict' } } }
    expect(isIndexableProgram(program, [conflict], today)).toBe(false)
    for (const override of [
      { sourceIds: [] }, { reviewAfter: '2026-12-24' }, { verifiedAt: '2026-12-26' },
      { closesOn: null }, { applyUrl: null }, { tuitionCny: null }, { applicationFeeCny: null },
      { eligibility: [] }, { languageRequirements: [] }, { applicationMaterials: [] },
    ]) {
      expect(isIndexableProgram(program, [first, { ...second, ...override }], today), JSON.stringify(override)).toBe(false)
    }
    expect(isIndexableProgram(program, [{ ...first, closesOn: '2026-12-24' }], today)).toBe(false)
  })

  it.each(catalogues)('$locale preserves the five MBBS schools and excludes tuition above CNY 57,000', ({ rows }) => {
    const profile = { ...medicine.filters, language: medicine.filters.language!, education: 'secondary', budget: '57000', intake: '2027-autumn' }
    const pool = rows.filter(r => matchesProgramScope(r, medicine.programScope!))
    expect(new Set(pool.map(r => r.id))).toEqual(new Set(Object.values(mbbs)))
    expect(pool).toHaveLength(6)
    const result = buildStudentMatches(profile, pool)
    const eligible = new Set([mbbs.xmu, mbbs.jsu, mbbs.hust])
    expect(result.matches).toHaveLength(eligible.size)
    expect(new Set(result.confirmedMatches.map(m => m.row.id))).toEqual(eligible)
    expect(new Set(result.matches.map(m => m.row.id))).toEqual(eligible)
    for (const [id, tuition] of [[mbbs.xjtu, 60_000], [mbbs.zju, 68_000]] as const) {
      const row = pool.find(r => r.id === id)!
      expect(row.budget?.value).toBe(tuition)
      expect(matchOpportunity(profile, row).filter(r => r.state === 'conflict').map(r => r.key)).toEqual(['budget'])
    }
  })

  it.each(catalogues)('$locale matches all three computing PhD schools for a master’s graduate without a budget', ({ rows }) => {
    const profile = { ...computing.filters, language: computing.filters.language!, education: 'master', budget: '', intake: '2027-autumn' }
    const pool = rows.filter(r => matchesProgramScope(r, computing.programScope!))
    expect(pool).toHaveLength(8)
    const result = buildStudentMatches(profile, pool)
    expect(new Set(result.confirmedMatches.map(m => m.row.id))).toEqual(new Set(doctorates))
    expect(new Set(result.matches.map(m => m.row.university)).size).toBe(3)
    for (const row of pool) {
      expect(matchOpportunity({ ...profile, education: 'bachelor' }, row), row.id).toContainEqual(
        expect.objectContaining({ key: 'education', state: 'conflict' }))
    }
  })

  it('keeps both HUST deadlines and distinguishes a future Jiangsu round from open applications', () => {
    const { rows } = catalogues[0]
    const hust = rows.filter(r => r.id === mbbs.hust)
    expect(hust).toEqual(expect.arrayContaining([
      expect.objectContaining({ round: 'self-funded-round-1', deadline: expect.objectContaining({ value: '2027-04-15' }) }),
      expect.objectContaining({ round: 'self-funded-round-2', deadline: expect.objectContaining({ value: '2027-06-30' }) }),
    ]))
    expect(cycles(mbbs.hust).filter(c => getApplicationState(c, '2027-04-16') !== 'closed')
      .map(c => c.applicationRound)).toEqual(['self-funded-round-2'])
    for (const row of hust) {
      expect(row.budget?.value).toBe(40_000)
      expect(row.applicationFee?.value).toBe(800)
    }
    const jiangsu = rows.find(r => r.id === mbbs.jsu)!
    expect(jiangsu.applicationUrl).toBeUndefined()
    expect(jiangsu).toMatchObject({
      applicationState: 'upcoming', budget: { value: 34_000 }, applicationFee: { value: 200 },
    })
    expect(rows.find(r => r.id === mbbs.xmu)?.budget?.value).toBe(38_000)
  })

  it('enforces Jiangsu’s strict language thresholds on scores from the real intake', () => {
    const conditions = catalogues[0].rows.find(r => r.id === mbbs.jsu)!.languageConditions!.value
    for (const [boundary, passing] of [['IELTS 6.0', 'IELTS 6.5'], ['TOEFL 80', 'TOEFL 81'], ['Duolingo 100', 'Duolingo 105']]) {
      expect(evaluateLanguageProof([boundary], conditions), boundary).toBe('conflict')
      expect(evaluateLanguageProof([passing], conditions), passing).toBe('met')
    }
  })

  it('separates XJTU supervisor requirements and programme lengths at the same tuition', () => {
    const { rows } = catalogues[0]
    const material = (id: string) => rows.find(r => r.id === id)!.materials!.value.join(' ')
    expect(material(software)).toMatch(/requires .*acceptance letter/i)
    expect(material(cyberspace)).toMatch(/does not require .*supervisor acceptance/i)
    for (const [id, months] of [[software, 48], [cyberspace, 36]] as const) {
      expect(data.programs.find(p => p.id === id)?.durationMonths).toBe(months)
      const row = rows.find(r => r.id === id)!
      expect(row).toMatchObject({ budget: { value: 40_000 }, deadline: { value: '2027-05-15' } })
      expect(evaluateLanguageProof(['HSK 4 (185)'], row.languageConditions!.value)).toBe('met')
      expect(evaluateLanguageProof(['HSK 4 (179)'], row.languageConditions!.value)).not.toBe('met')
    }
  })

  it('keeps Tianjin reference fees and Xiamen’s three paid years out of flat annual budget matches', () => {
    const { rows } = catalogues[0]
    for (const id of [...tju, ...xmu]) {
      const row = rows.find(r => r.id === id)!
      expect(row.budget).toBeNull()
      expect(row.faculty).toBeTruthy()
      expect(row.tuitionNote?.value).toMatch(tju.includes(id) ? /reference.*38,000/i : /34,000.*year 4/)
      const [cycle] = cycles(id)
      if (tju.includes(id)) {
        expect(cycle).toMatchObject({ tuitionCny: 38_000, tuitionStatus: 'reference', applicationFeeCny: 500,
          opensOn: '2026-09-30', closesOn: '2027-05-31', teachingLanguage: 'Chinese' })
        expect(row.materials?.value.join(' ')).toMatch(/supervisor .*sign .*research proposal/i)
        expect(evaluateLanguageProof(['HSK 5 (180)'], row.languageConditions!.value)).toBe('met')
      } else {
        expect(cycle).toMatchObject({ tuitionCny: 34_000, tuitionStatus: 'confirmed', applicationFeeCny: 400 })
        expect(cycle.tuitionSchedule?.zh).toMatch(/第[四4]学?年.*免/)
        expect(row.materials?.value.join(' ')).toMatch(/pre-acceptance letter.*optional/i)
        expect(evaluateLanguageProof(['HSK 4 (210)'], row.languageConditions!.value)).toBe('met')
      }
    }
  })
})
