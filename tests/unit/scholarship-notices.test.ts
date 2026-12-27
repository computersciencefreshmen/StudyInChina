import { describe, expect, it } from 'vitest'
import { getUnifiedCatalogData } from '@/lib/data/load'
import { getPublicScholarshipEnrichment, scholarshipTiming } from '@/lib/data/scholarship-notices'
import { parseScholarshipCatalogFilters, queryScholarshipCatalog } from '@/lib/scholarship-catalog'
import { scholarshipSnippet } from '@/lib/scholarship-discovery'
import { discoveryDigest } from '@/lib/seo/discovery-digest'

const today = '2026-12-27'
const nankai = 'exp-uni-985a-nankai-csc-high-level-postgrad'

describe('2027 award notices', () => {
  it('distinguishes the Nankai university program from YES China in all languages', () => {
    const notice = getPublicScholarshipEnrichment(nankai, today)
    expect(notice?.deadline2027).toBe('2027-03-20')
    expect(notice?.officialSourceUrl).toBe('https://sie.nankai.edu.cn/info/1046/1906.htm')
    expect(notice?.missingFieldsNote).toBeUndefined()
    for (const lang of ['zh', 'ru', 'en'] as const) {
      expect(scholarshipTiming(notice, lang)).toContain('10055')
    }
    expect(getPublicScholarshipEnrichment(nankai, '2026-12-26')?.dateReview).toBeUndefined()
  })

  it.each([
    'exp-uni-c9-tsinghua-freshman', 'exp-uni-c9-zju-postgraduate-scholarship',
    'exp-uni-985a-scut-csc-high-level-postgrad', 'exp-uni-985a-bnu-new-international-student-scholarship',
    'exp-uni-985a-ruc-csc-high-level-postgrad', 'exp-uni-985b-seu-president-scholarship',
    'exp-gap-lzu-csc-university-program',
  ])('does not promote an intake window or one degree to an award-wide deadline for %s', slug => {
    const entry = getPublicScholarshipEnrichment(slug, today)
    expect(entry?.deadline2027).toBeNull()
    expect(entry?.dateReview?.scope.zh).toBeTruthy()
    expect(scholarshipTiming(entry, 'ru')).toMatch(/[а-я]/u)
  })

  it('uses the same dates for deadline filters, page metadata and the public digest', async () => {
    const data = await getUnifiedCatalogData(today)
    const { datedAwards } = discoveryDigest(data, data.programs.length, today)
    const result = queryScholarshipCatalog(data, parseScholarshipCatalogFilters({ deadline: 'future' }), today, 100)
    const dates = new Map(result.items.map(row => [row.scholarship.slug, row.currentCycle.deadline]))
    expect(datedAwards).toHaveLength(9)
    for (const award of datedAwards) {
      expect(dates.get(award.item.slug)).toBe(award.deadline)
      expect(award.checked).toBe(today)
      expect(award.source).toMatch(/^https:\/\//)
      expect(scholarshipSnippet(award.item, 'en', today)).toContain(award.scope)
    }
    expect(dates.has('exp-uni-985a-scut-csc-high-level-postgrad')).toBe(false)
    expect(datedAwards.find(a => a.item.slug === 'exp-uni-c9-sjtu-postgraduate-scholarship')?.scope).toContain('15 February')
  }, 30_000)
})
