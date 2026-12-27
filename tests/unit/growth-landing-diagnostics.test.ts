import { afterEach, describe, expect, it, vi } from 'vitest'
import { entryCode } from '@/lib/growth/entries'
import { landingKind } from '@/lib/growth/client'
import { inquiryReview, matchingGaps, matchingReview, reviewMinimum } from '@/lib/growth/landing-diagnostics'
import { growthReport, recordGrowthEvent } from '@/lib/growth/server'
import { growthSnapshot } from '@/lib/growth/snapshot'

const sample = { visits: 40, attempts: 35, successful: 31, results: 31, verified: 10, verifiedShortlists: 8 }

describe('first landing diagnostics', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
    vi.unstubAllEnvs()
  })

  it('partitions every session exactly once, even when the submit event was lost', () => {
    const incomplete = { ...sample, successful: 29 }
    const gaps = matchingGaps(incomplete)!
    expect(gaps).toEqual({ noAction: 3, noResult: 6, unverified: 21, noShortlist: 2, missingSubmission: 2 })
    expect(gaps.noAction + gaps.noResult + gaps.unverified + gaps.noShortlist + incomplete.verifiedShortlists)
      .toBe(incomplete.visits)
    expect(matchingReview('program', incomplete)).toContain('2 次有结果但缺提交记录')
    expect(matchingGaps({ ...sample, verified: 32 })).toBeUndefined()
    expect(matchingGaps({ ...sample, successful: 20 })).toBeUndefined()
    expect(matchingGaps({ ...sample, results: NaN })).toBeUndefined()
  })

  it('prioritises observed gaps with different checks for discovery, coverage, errors and shortlists', () => {
    expect(matchingReview('case', sample)).toContain('21 次有结果但未记录已核验匹配')
    expect(matchingReview('program', { ...sample, verified: 30 })).toContain('22 次有已核验结果但没收藏或比较')
    const empty = { visits: 40, attempts: 38, successful: 0, results: 0, verified: 0, verifiedShortlists: 0 }
    expect(matchingReview('university', { ...empty, noResults: 37 })).toContain('37 次返回空列表')
    expect(matchingReview('case', { ...empty, noResults: 37, matchErrors: 3 })).toContain('3 次有报错')
    expect(matchingReview('match', { ...empty, attempts: 0 })).toContain('手填入口')
    expect(matchingReview('guide', { ...empty, attempts: 0 })).toContain('预填条件')
    expect(matchingReview('program', { ...empty, visits: reviewMinimum - 1, attempts: 0 })).toContain('样本较少')
    expect(matchingReview('unknown', sample)).toContain('入口类型不明确')
    expect(matchingReview('pricing', sample)).toContain('优先核对咨询')
  })

  it('does not subtract direct inquiries from intent or confuse a failed delivery with a missing inquiry', () => {
    const branch = { interest: 20, interestInquiries: 3, inquiries: 24, lost: 0 }
    expect(inquiryReview(branch)).toContain('17 次未收到套餐留言')
    expect(inquiryReview({ ...branch, lost: 1 })).toContain('1 次留言失败')
    expect(inquiryReview({ ...branch, interest: 0, interestInquiries: 0 })).toContain('未记录选择套餐咨询')
    expect(inquiryReview({ ...branch, inquiries: 1 })).toContain('咨询记录不完整')
  })

  it('includes newly created pages with no entry code and preserves first-touch attribution without storing their paths', async () => {
    vi.stubGlobal('atlasGrowthDb', undefined)
    vi.stubEnv('TURSO_DATABASE_URL', '')
    vi.stubEnv('TURSO_AUTH_TOKEN', '')
    const context = { source: 'google', medium: 'organic', locale: 'en', campaign: '', caseSlug: '' } as const
    for (const section of ['programs', 'universities', 'cases', 'collections']) {
      const path = '/en/' + section + '/new-unlisted-page'
      expect(entryCode(path)).toBeUndefined()
      const visit = { ...context, sessionId: crypto.randomUUID() }
      await recordGrowthEvent({ ...visit, event: 'visit', landing: landingKind(path) })
      await recordGrowthEvent({ ...visit, event: 'visit', landing: 'pricing' })
      for (const event of ['match_start', 'match_empty', 'match_with_results', 'match_verified', 'compare', 'save'] as const) {
        await recordGrowthEvent({ ...visit, event })
      }
    }
    await recordGrowthEvent({ ...context, sessionId: crypto.randomUUID(), event: 'visit', landing: 'program' })
    const report = await growthReport(14)
    const rows = report.conversion.landing
    expect(rows.map(r => r.label).sort()).toEqual(['case', 'collection', 'program', 'university'])
    expect(rows[0].label).toBe('program')
    expect(matchingGaps(rows[0].counts)).toMatchObject({ noAction: 1, noResult: 0, noShortlist: 0 })
    expect(report.conversion.all.verifiedShortlists).toBe(4)
    expect(report.conversion.all.visits).toBe(5)
    expect(JSON.stringify(report)).not.toContain('new-unlisted-page')
    expect(growthSnapshot(report).rows.map(r => r.key)).toEqual(['all', 'google'])
  })
})
