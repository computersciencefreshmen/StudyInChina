import { expect, it } from 'vitest'
import { getUnifiedCatalogData } from '@/lib/data/load'
import { universityNotice, universityNoticeDate } from '@/lib/data/university-notices'
import { universityAdmissionsOverview } from '@/lib/university-admissions'

const today = '2026-12-27'

it('uses one verified track per example, with no open badge when only a closing date is known', async () => {
  const data = await getUnifiedCatalogData(today)
  const programs = data.programs.filter(p => p.slug === 'cjlu-computer-science-and-technology-bachelor')
  for (const [locale, language] of [['zh', 'Chinese'], ['en', 'English'], ['ru', 'English']] as const) {
    const listing = universityAdmissionsOverview(locale, 'CJLU', programs, data.admissionCycles, today)
    expect(listing.rounds).toHaveLength(0)
    expect(listing.firstDeadline?.cycle).toMatchObject({ teachingLanguage: language, tuitionCny: 18000, closesOn: '2027-06-30' })
    expect(listing.firstExample?.line.replace(/\D/g, '')).toContain('18000')
    expect(listing.firstExample?.timing).toBeTruthy()
  }
  const after = universityAdmissionsOverview('en', 'CJLU', programs, data.admissionCycles, '2027-07-01')
  expect(after.firstExample).toBeUndefined()
})

it('includes the opening date for a confirmed future intake and excludes stale evidence', async () => {
  const data = await getUnifiedCatalogData(today)
  const programs = data.programs.filter(p => p.slug === 'jiangsu-university-accounting-master')
  const result = universityAdmissionsOverview('en', 'JSU', programs, data.admissionCycles, today)
  expect(result.rounds).toHaveLength(0)
  expect(result.firstExample?.timing).toMatch(/open.+2027/i)
  expect(result.firstDeadline?.cycle.opensOn).toBe('2027-04-01')
  const russian = universityAdmissionsOverview('ru', 'JSU', programs, data.admissionCycles, today)
  expect(russian.firstExample?.timing).toMatch(/2027[^.]*\.$/)
  expect(russian.firstExample?.line).toMatch(/2027[^.]*\.$/)
  const noEvidence = data.admissionCycles.map(c => ({ ...c, sourceIds: [] }))
  expect(universityAdmissionsOverview('en', 'JSU', programs, noEvidence, today).firstExample).toBeUndefined()
})

it('keeps notices scoped to a school, translation and expiry, and changes sitemap dates only on transitions', () => {
  const slug = 'henan-university-of-technology'
  expect(universityNotice(slug, 'zh', '2026-12-26')).toBeUndefined()
  expect(universityNotice(slug, 'de', today)).toBeUndefined()
  expect(universityNotice('__proto__', 'en', today)).toBeUndefined()
  expect(universityNotice(slug, 'zh', '2026-12-31')?.answer).toContain('招满 30 人')
  expect(universityNotice(slug, 'en', '2027-01-01')).toBeUndefined()
  expect(universityNoticeDate(slug, '2027-01-03', today)).toBe('2027-01-01')
  expect(universityNoticeDate(slug, '2027-01-03', '2027-01-02')).toBe('2027-01-02')
  expect(universityNoticeDate(slug, '2026-12-30', '2026-12-01')).toBe(today)
  expect(universityNotice('hainan-normal-university', 'en', today)?.answer).toContain('email')
  expect(universityNotice('yangtze-university', 'en', today)?.answer).toContain('neither admission nor funding')
  expect(universityNotice('yangtze-university', 'en', '2027-01-27')).toBeUndefined()
})
