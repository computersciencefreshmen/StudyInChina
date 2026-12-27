import { describe, expect, it } from 'vitest'
import { releaseUrls } from '../../scripts/admissions-indexnow.mjs'
import { collectionExample, collectionSubject, mbbsMatchHref } from '@/lib/cases/collections'
import { programMatchHref, schoolProgramSubject } from '@/lib/cases/program-intent'
import { hecStats, hecStatus } from '@/lib/collections/hec-2027'
import { caseSchoolPriority } from '@/lib/cases/school-priority'
import { applicationCases } from '@/lib/cases/catalog'
import { GET as getCsv } from '@/app/api/collections/csc-2027-deadlines/csv/route'

const day = '2026-12-27'

describe('collection handoff and source dates', () => {
  it.each(['en', 'zh', 'ru'] as const)('keeps programme scope separate from university and case attribution in %s', locale => {
    const item = { school: 'sichuan-university', degree: 'bachelor', field: 'medicine-health',
      languages: ['English'], name: 'MBBS in English', slug: 'cucas-8301' }
    const query = (entry: typeof item) => Object.fromEntries(new URL(
      programMatchHref(locale, entry), 'https://studyinchinaatlas.com').searchParams)
    const params = query(item)
    expect(params).toEqual({ degree: item.degree, field: item.field, school: item.school, language: 'English', subject: 'mbbs' })
    expect(schoolProgramSubject(params, locale, item.school)?.key).toBe('mbbs')
    expect(schoolProgramSubject(params, locale)).toBeUndefined()
    expect(schoolProgramSubject(params, locale, 'another-school')).toBeUndefined()
    for (const change of [{ case: 'other' }, { degree: 'master' }, { subject: ['mbbs'] }, { field: 'computing-data' }]) {
      expect(schoolProgramSubject({ ...params, ...change }, locale, item.school)).toBeUndefined()
    }
    expect(query({ ...item, languages: ['Chinese'], name: 'Clinical Medicine' })).toMatchObject({ language: 'Chinese', subject: 'mbbs' })
    expect(query({ ...item, name: 'Acupuncture' })).not.toHaveProperty('subject')
    expect(query({ ...item, name: 'General Medicine' })).not.toHaveProperty('subject')
    expect(query({ ...item, name: 'Computer Science & Technology', field: 'computing-data' }).subject).toBe('computing')
    expect(query({ ...item, name: 'Software Engineering', field: 'computing-data' })).not.toHaveProperty('subject')
    expect(query({ ...item, name: 'Accounting', field: 'business-economics', degree: 'master' }).subject).toBe('accounting')
  })

  it('derives the optional preference from active cases with unchanged filters only', () => {
    for (const example of applicationCases) {
      const { slug, filters, programScope } = example
      expect(caseSchoolPriority(slug, day, filters, programScope)).toEqual(new Set(example.schools))
      expect(caseSchoolPriority(slug, day, { ...filters, degree: 'language' }, programScope)).toBeUndefined()
      expect(caseSchoolPriority(slug, '2027-07-01', filters, programScope)).toBeUndefined()
      if (programScope) expect(caseSchoolPriority(slug, day, filters)).toBeUndefined()
    }
    expect(caseSchoolPriority('unpublished', day, {})).toBeUndefined()
  })

  it.each(['en', 'zh', 'ru'] as const)('keeps clinical medicine scoped without attributing a guide click to an example in %s', locale => {
    const url = new URL(mbbsMatchHref(locale), 'https://studyinchinaatlas.com')
    const p = Object.fromEntries(url.searchParams)
    expect(p).toEqual({ degree: 'bachelor', language: 'English', field: 'medicine-health', subject: 'mbbs' })
    expect(collectionSubject(p, locale)?.key).toBe('mbbs')
    for (const override of [{ degree: 'master' }, { field: 'computing-data' }, { subject: ['mbbs'] },
      { case: 'other' }, { school: 'other' }, { language: 'Chinese' }]) {
      expect(collectionSubject({ ...p, ...override }, locale)).toBeUndefined()
    }
    expect(collectionExample('mbbs-in-china', locale, day)?.href).toContain('/' + locale + '/cases/mbbs-tuition')
    expect(collectionExample('mbbs-in-china', locale, '2027-07-01')).toBeUndefined()
  })

  it('ends HEC nominations at the published Pakistan time, independent of host timezone', () => {
    expect(hecStats).toEqual(['61', '25', '21', '15'])
    expect(hecStatus('zh', new Date('2027-01-05T10:59:59Z'))).toContain('截止时间')
    expect(hecStatus('zh', new Date('2027-01-05T11:00:00Z'))).toContain('已截止')
  })

  it('keeps the legacy CSV and its expanded version consistent with the Nankai and NPU notices', async () => {
    const response = await getCsv(new Request('https://studyinchinaatlas.com/api/collections/csc-2027-deadlines/csv?evidence=1'))
    const csv = (await response.text()).split('\r\n')
    expect(response.headers.get('content-disposition')).toContain('deadlines-sources.csv')
    expect(csv[0].split(',')).toHaveLength(14)
    const nankai = csv.filter(line => line.includes('csc-2027-nankai-'))
    expect(nankai).toHaveLength(2)
    expect(nankai.join(' ')).not.toMatch(/2027-03-(10|29)/)
    expect(nankai.join(' ')).toContain('2027-03-20')
    expect(nankai.every(line => line.includes('https://sie.nankai.edu.cn/info/1046/1906.htm') && line.includes(',notice,'))).toBe(true)
    const npu = csv.find(line => line.includes('csc-2027-nwpu-portal'))
    expect(npu).toContain('2027-02-28')
    expect(npu).toContain('17:00 Beijing')
  }, 30_000)
})

describe('IndexNow release selection', () => {
  const item = (path: string, date = day) =>
    '<url><loc>https://studyinchinaatlas.com/' + path + '</loc><lastmod>' + date + 'T00:00:00.000Z</lastmod></url>'
  const sitemap = ['zh', 'en', 'ru'].flatMap(lang =>
    ['cases', 'cases/example', 'match', 'programs/official', 'programs/cucas-9', 'cities/unrelated']
      .map(path => item(lang + '/' + path))).join('')

  it('skips other hosts, tracking URLs, collected programs and stale sitemap entries', () => {
    const dirty = sitemap + item('en/pricing?utm_source=example') + item('en/contact', '2026-12-26')
      + item('en/scholarships/unrelated', '2026-12-26')
      + item('en/pricing').replace('studyinchinaatlas.com/', 'studyinchinaatlas.com.invalid/')
    expect(releaseUrls(dirty, day)).toHaveLength(12)
    expect(releaseUrls(dirty, day).join(' ')).not.toMatch(/unrelated|cucas|contact|pricing|invalid|utm_/)
  })

  it('discovers changed schools and awards by date without a hardcoded release list or stale cases', () => {
    const next = '2027-01-15'
    const xml = sitemap + ['zh', 'en', 'ru'].map(lang =>
      item(lang + '/universities/new-school', next) + item(lang + '/scholarships/award', next)).join('')
    expect(releaseUrls(xml, next)).toHaveLength(6)
    expect(releaseUrls(xml, next).every(url => /\/(universities|scholarships)\//.test(url))).toBe(true)
    expect(releaseUrls(xml, '2027-01-16')).toEqual([])
    expect(() => releaseUrls(xml + item('en/universities/broken', next), next)).toThrow(/translation/)
    expect(() => releaseUrls(xml + item('en/match'), next)).toThrow(/Duplicate/)
  })

  it('cannot submit a partially rolled out release', () => {
    expect(() => releaseUrls(sitemap.replace('zh/cases/example', 'zh/draft/example'), day)).toThrow(/translation/)
    expect(() => releaseUrls(sitemap.replace('en/match', 'en/old'), day)).toThrow(/matching/)
  })
})
