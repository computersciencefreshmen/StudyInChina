import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { AdmissionTrackCards } from '@/components/features/AdmissionTrackCards'
import { describe, expect, it } from 'vitest'
import { supportsEvaluation } from '@/lib/billing/coverage'
import { currentCases } from '@/lib/cases/discovery'
import { matchesProgramScope } from '@/lib/cases/program-scope'
import { getApplicationState } from '@/lib/data/admission'
import { currentProgramGuide } from '@/lib/data/current-program-guide'
import { getAllData, getUnifiedCatalogData } from '@/lib/data/load'
import { rucBba } from '@/lib/data/ruc-global-bba'
import type { ThirdPartyProgram } from '@/lib/third-party-programs'
import { combineProgramRecords } from '@/lib/unified-programs'
import { entryCode } from '@/lib/growth/entries'
import { isIndexableProgram } from '@/lib/seo/indexability'
import { evaluateLanguageProof, matchOpportunity } from '@/lib/student-matching'
import { studentMatchCatalog } from '@/lib/student-matching-data'
import { openUniversityRounds, universityMatchContext } from '@/lib/university-admissions'

const today = '2026-12-27'
const phd = 'npu-doctorate-1b1430808351'
const masters = 'npu-master-657e4daf6c66'
const accounting = 'jiangsu-university-accounting-master'
const school = 'northwestern-polytechnical-university'

describe('reviewed autumn admission routes', () => {
  it('offers direct applications only on active tracks and records official exits separately', async () => {
    const data = await getUnifiedCatalogData(today)
    const program = data.programs.find(p => p.id === rucBba.programId)!
    const track = data.admissionCycles.find(c => c.id === rucBba.cycleId)!
    const root = document.createElement('div')
    const render = (cycle: typeof track, inactive = false) => {
      root.innerHTML = renderToStaticMarkup(createElement(AdmissionTrackCards, {
        program, cycles: [cycle], sources: data.sources, today, locale: 'en', inactive,
      }))
      expect(root.querySelector('a[href="' + rucBba.dates + '"]')?.getAttribute('data-growth-event')).toBe('official_open')
      return root.querySelector('a[href="' + track.applyUrl + '"]')
    }
    expect(render(track)?.getAttribute('data-growth-event')).toBe('official_open')
    expect(render(track, true)).toBeNull()
    expect(render({ ...track, closesOn: '2026-12-26' })).toBeNull()
    expect(render({ ...track, opensOn: '2027-01-10' })).toBeNull()
    expect(render({ ...track, opensOn: null })).toBeNull()
  })

  it('resolves only the checked RUC Global BBA and keeps each signal tied to its own source', async () => {
    const data = await getUnifiedCatalogData(today)
    const program = data.programs.find(p => p.id === rucBba.programId)!
    const listing: ThirdPartyProgram = {
      id: 'cucas-61336', sourceId: '61336', provider: 'CUCAS', schoolId: 'cucas-ruc',
      schoolName: 'Renmin University of China', name: 'Global BBA',
      sourceUrl: 'https://ruc.cucas.cn/program/Global-BBA-61336.html',
      status: 'extracted', official: false, admissionYear: null,
      fetchedAt: '2026-11-17T00:00:00Z', evidenceHash: 'a'.repeat(64),
      fields: { degree: 'Bachelor', language: 'English', deadline: 'May 31, 2027' },
    }
    const merged = combineProgramRecords(data, [listing], today)
    expect(merged.aliases.get(listing.id)).toBe(program.slug)
    expect(merged.bySlug.has(listing.id)).toBe(false)
    expect(merged.bySlug.get(program.slug)?.sources?.some(s => s.id === listing.id)).toBe(true)
    for (const altered of [
      { ...listing, fields: { ...listing.fields, language: 'Chinese' } },
      { ...listing, fields: { ...listing.fields, degree: 'Master' } },
      { ...listing, sourceUrl: 'https://ruc.cucas.cn/program/another-program.html' },
    ]) expect(combineProgramRecords(data, [altered], today).aliases.get(listing.id)).not.toBe(program.slug)
    expect(program.programUrl).toBe(rucBba.process)
    expect(isIndexableProgram(program, data.admissionCycles, today)).toBe(true)
    const raw = getAllData()
    const original = raw.programs.find(p => p.id === rucBba.programId)!
    const changed = raw.sources.map(s => s.url === rucBba.process ? { ...s, url: 'https://example.org/admissions' } : s)
    expect(currentProgramGuide(original, changed, today).programUrl).toBe(rucBba.originalPage)
    for (const locale of ['en', 'zh', 'ru'] as const) {
      const row = studentMatchCatalog(data, locale, today).find(r => r.id === rucBba.programId)!
      expect(row.applicationUrl).toBe('https://international.ruc.edu.cn/application')
      expect(row.deadline).toEqual({ value: '2027-04-30', url: rucBba.dates })
      expect(row.applicationFee).toEqual({ value: 800, url: rucBba.process })
      expect(row.tuitionNote?.url).toBe(rucBba.fees)
      expect(row.budget).toBeNull()
      expect(entryCode('/' + locale + '/programs/' + program.slug)).toBe('ruc_bba')
      const rules = row.languageConditions!.value
      expect(evaluateLanguageProof(['TOEFL 90'], rules)).toBe('unknown')
      expect(evaluateLanguageProof(['TOEFL 90', 'IELTS 6.0'], rules)).toBe('met')
    }
  })

  it('compares tuition by teaching language and never infers an opening date from the deadline', async () => {
    const data = await getUnifiedCatalogData(today)
    const shortlist = studentMatchCatalog(data, 'en', today)
    const cjlu = shortlist.filter(row => row.slug === 'cjlu-computer-science-and-technology-bachelor')
    const npu = shortlist.find(row => row.slug === 'northwestern-polytechnical-university-computer-science-and-technology-ba')!
    expect(cjlu).toHaveLength(2)
    expect(npu.budget?.value).toBe(25000)
    expect(npu.applicationFee?.value).toBe(600)
    expect(npu.deadline?.value).toBe('2027-05-20')
    expect(evaluateLanguageProof(['IELTS 6.5'], npu.languageConditions!.value)).toBe('unknown')
    expect(evaluateLanguageProof(['TOEFL 80'], npu.languageConditions!.value)).toBe('met')
    const profile = { education: '', degree: 'bachelor', language: 'English', field: 'computing-data', budget: '20000', intake: '2027-autumn' }
    expect(matchOpportunity(profile, npu)).toContainEqual(expect.objectContaining({ key: 'budget', state: 'conflict' }))
    expect(cjlu.filter(row => matchOpportunity(profile, row).every(reason => reason.state === 'met'))).toHaveLength(1)
    for (const row of cjlu) {
      expect(row.applicationState).toBe('dates-published')
      expect(row.applicationUrl).toBeUndefined()
      expect(row.budget?.value).toBe(18000)
      expect(row.applicationFee?.value).toBe(300)
      expect(row.deadline?.value).toBe('2027-06-30')
    }
    expect(openUniversityRounds(data.programs, data.admissionCycles, today)
      .some(({ program }) => program.slug === cjlu[0].slug)).toBe(false)
  })

  it.each(['en', 'zh', 'ru'] as const)('keeps Chinese science degrees and English acupuncture outside MBBS in %s', async locale => {
    const data = await getUnifiedCatalogData(today)
    const atSchool = studentMatchCatalog(data, locale, today).filter(row =>
      row.universitySlug === 'shanghai-university-of-traditional-chinese-medicine' && row.degree?.value === 'bachelor')
    const health = atSchool.filter(row => row.slug.startsWith('shutcm-') || row.cycleId === 'cycle-shutcm-bachelor-acupuncture-english-2027')
    expect(health).toHaveLength(6)
    expect(health.some(row => matchesProgramScope(row, 'mbbs'))).toBe(false)
    const acupuncture = health.find(row => row.language?.value.includes('English'))!
    expect(acupuncture.budget?.value).toBe(42000)
    expect(acupuncture.officialUrl).toContain('a5228191-3010-4b10-b4fb-23bec35ccaa3.pdf')
    expect(acupuncture.degree?.url).toBe(acupuncture.officialUrl)
    expect(acupuncture.field?.url).toBe(acupuncture.officialUrl)
    expect(data.programs.find(row => row.id === acupuncture.id)?.sourceIds)
      .not.toContain('src-program-review-2cfe49cc8dac')
    for (const row of health) {
      expect(row.applicationState).toBe('open')
      expect(row.deadline?.value).toBe('2027-06-30')
      expect(row.applicationFee?.value).toBe(450)
      if (row !== acupuncture) {
        expect(row.budget?.value).toBe(28000)
        expect(row.language?.value).toEqual(['Chinese'])
      }
    }
  })

  it('includes eligible landing pages but separates future, open and expired intakes', async () => {
    const data = await getUnifiedCatalogData(today)
    const programs = data.programs.filter(p => [phd, masters, accounting].includes(p.slug))
    expect(programs).toHaveLength(3)
    for (const p of programs) expect(isIndexableProgram(p, data.admissionCycles, today)).toBe(true)
    expect(openUniversityRounds(programs, data.admissionCycles, today).map(r => r.program.slug).sort())
      .toEqual([phd, masters])
    const cycles = data.admissionCycles.filter(c => c.programId === 'program-' + accounting)
    const spring = cycles.find(c => c.intake === 'spring')!
    const autumn = cycles.find(c => c.intake === 'autumn')!
    expect(getApplicationState(spring, today)).toBe('closed')
    expect(getApplicationState(autumn, today)).toBe('upcoming')
    expect(autumn).toMatchObject({ opensOn: '2027-04-01', closesOn: '2027-06-25', applicationFeeCny: 200, tuitionCny: 22000 })
    expect(getApplicationState(autumn, '2027-04-01')).toBe('open')
    expect(getApplicationState(autumn, '2027-06-26')).toBe('closed')
  })

  it.each(['en', 'zh', 'ru'] as const)('keeps evidence, entry attribution and score boundaries aligned in %s', async locale => {
    const data = await getUnifiedCatalogData(today)
    const rows = studentMatchCatalog(data, locale, today)
    const doctoral = rows.find(r => r.slug === phd)!
    const master = rows.find(r => r.slug === masters)!
    const jsu = rows.filter(r => r.slug === accounting)
    expect(jsu).toHaveLength(1)
    expect(jsu[0].applicationState).toBe('upcoming')
    expect(universityMatchContext(school, data.universities, locale)?.href).toBe('/' + locale + '/universities/' + school)
    for (const row of [doctoral, master, jsu[0]]) {
      expect(supportsEvaluation(row)).toBe(true)
      expect(entryCode('/' + locale + '/programs/' + row.slug)).toBeTruthy()
    }
    for (const item of currentCases(today)) expect(entryCode('/' + locale + '/cases/' + item.slug)).toBeTruthy()
    expect(matchesProgramScope(doctoral, 'computing')).toBe(true)
    expect(doctoral.budget?.value).toBe(42000)
    expect(doctoral.applicationFee?.value).toBe(600)
    expect(doctoral.educationRule?.level).toBe('master')
    expect(doctoral.deadline).toEqual({ value: '2027-04-30', url: 'https://studyat.nwpu.edu.cn/info/1313/8831.htm' })
    expect(master.budget?.value).toBe(33000)
    expect(master.educationRule?.level).toBe('bachelor')
    expect(master.deadline?.url).toBe('https://studyat.nwpu.edu.cn/info/1303/8791.htm')
    const profile = { education: 'master', language: 'English', intake: '2027-autumn', budget: '42000' }
    expect(matchOpportunity(profile, doctoral).every(r => r.state === 'met')).toBe(true)
    expect(matchOpportunity({ ...profile, budget: '41999' }, doctoral)).toContainEqual(
      expect.objectContaining({ key: 'budget', state: 'conflict' }))
    const npuScores = doctoral.languageConditions!.value
    expect(evaluateLanguageProof(['IELTS 6.5'], npuScores)).toBe('unknown')
    expect(evaluateLanguageProof(['IELTS 6.5', 'TOEFL 85'], npuScores)).toBe('met')
    expect(evaluateLanguageProof(['Duolingo 120'], npuScores)).toBe('met')
    const jsuScores = jsu[0].languageConditions!.value
    for (const score of ['IELTS 5.5', 'IELTS 6.0', 'TOEFL 80', 'Duolingo 100']) {
      expect(evaluateLanguageProof([score], jsuScores)).toBe('conflict')
    }
    for (const score of ['IELTS 6.5', 'TOEFL 81', 'Duolingo 105']) {
      expect(evaluateLanguageProof([score], jsuScores)).toBe('met')
    }
  })
})
