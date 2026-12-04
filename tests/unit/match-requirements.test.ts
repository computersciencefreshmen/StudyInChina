import { describe, expect, it } from 'vitest'
import { groupRequirements, languageConditionText, requirementGroup } from '@/lib/match-requirements'

describe('match requirement grouping and language cleanup', () => {
  it('groups Chinese and English admission clauses into scannable categories while keeping text verbatim', () => {
    const clauses = [
      '高中毕业或具有同等学历；应届毕业生须提供学校开具的预毕业证明。',
      '持外国有效护照的非中国籍公民，提交有效期大于12个月的护照信息页。',
      '须提交CSCA成绩，所选专业至少提供理科中文、数学。',
      '汉语证明须至少提供一项：HSK5级200分（含）以上或HSK6级180分（含）以上。',
      '申请人或其经济担保人须提供不少于10万元人民币或等额外币的经济证明。',
      '通过学校遴选的申请人须参加面试，学校综合评估择优预录取。',
      '身心健康，无违法犯罪记录，年龄原则上为18至22周岁。',
      '   ',
    ]
    const groups = groupRequirements(clauses)
    expect(groups.map(g => g.key)).toEqual(['education', 'exam', 'language', 'identity', 'finance', 'process', 'personal'])
    expect(groups.flatMap(g => g.clauses)).toHaveLength(7)
    expect(groups[0].clauses[0]).toBe(clauses[0])
    expect(groups[1].clauses[0]).toBe(clauses[2])
  })

  it('classifies English requirements accurately without matching age inside unrelated words', () => {
    expect(requirementGroup('Applicants must hold a high school diploma or equivalent qualification.')).toBe('education')
    expect(requirementGroup('Submit CSCA results in STEM Chinese and Mathematics.')).toBe('exam')
    expect(requirementGroup('IELTS Academic 6.5 overall or TOEFL iBT 80.')).toBe('language')
    expect(requirementGroup('Provide evidence of at least RMB 100,000 in financial support.')).toBe('finance')
    expect(requirementGroup('Manage application materials carefully before submission.')).toBe('other')
  })

  it('strips placeholder and duplicated test prefixes from language conditions', () => {
    expect(languageConditionText('other', 'One accepted result: IELTS Academic 6.5')).toBe('One accepted result: IELTS Academic 6.5')
    expect(languageConditionText('HSK', 'HSK5级200分以上')).toBe('HSK5级200分以上')
    expect(languageConditionText('HSK', '5级证书')).toBe('HSK 5级证书')
    expect(languageConditionText('IELTS', '6.5 overall')).toBe('IELTS 6.5 overall')
    expect(languageConditionText('other', '')).toBe('')
  })
})
