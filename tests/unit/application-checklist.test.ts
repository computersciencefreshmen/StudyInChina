import { describe, expect, it } from 'vitest'
import { buildApplicationChecklist, classifyMaterialCategories } from '@/lib/application-checklist'
import type { MatchOpportunity } from '@/lib/student-matching'

const sjtuUrl = 'https://isc.sjtu.edu.cn/2027'
const bnuUrl = 'https://iso.bnu.edu.cn/2027'

const sjtu: MatchOpportunity = {
  id: 'p-sjtu', slug: 'sjtu-ai', cycleId: 'cycle-sjtu-2027',
  name: 'Artificial Intelligence', university: 'Shanghai Jiao Tong University',
  year: '2027', track: 'Chinese', round: 'round-1',
  education: { value: ['高中毕业；应届毕业生须提供预毕业证明，并于入学前补交毕业证。'], url: sjtuUrl },
  language: { value: ['Chinese'], url: sjtuUrl },
  budget: { value: 50000, url: sjtuUrl },
  intake: { value: '2027-autumn', url: sjtuUrl },
  deadline: { value: '2027-01-05', url: sjtuUrl },
  applicationFee: { value: 800, url: sjtuUrl },
  languageConditions: { value: ['HSK 5 200分以上；中文为母语者可免交。'], url: sjtuUrl },
  materials: {
    value: [
      '有效期大于12个月的护照信息页',
      '高中毕业证书及完整成绩单',
      'HSK 5级证书',
      'CSCA 理科中文与数学成绩单',
      '申请人经济担保证明（不少于10万元人民币）',
    ],
    url: sjtuUrl,
  },
  officialUrl: sjtuUrl,
  applicationState: 'open',
  verifiedAt: '2026-12-03',
}

const bnu: MatchOpportunity = {
  id: 'p-bnu', slug: 'bnu-cs', cycleId: 'cycle-bnu-2027',
  name: 'Computer Science', university: 'Beijing Normal University',
  year: '2027', track: 'Chinese', round: 'regular',
  education: { value: ['High school diploma required.'], url: bnuUrl },
  language: { value: ['Chinese'], url: bnuUrl },
  budget: { value: 26000, url: bnuUrl },
  intake: { value: '2027-autumn', url: bnuUrl },
  deadline: undefined,
  applicationFee: undefined,
  languageConditions: { value: ['HSK 5 180 or above'], url: bnuUrl },
  materials: {
    value: [
      'Valid passport photo page',
      'High school diploma and official transcripts',
      'HSK 5 certificate',
      'Two signed recommendation letters',
      'Custom campus housing intent form',
    ],
    url: bnuUrl,
  },
  officialUrl: bnuUrl,
  applicationState: 'open',
  verifiedAt: '2026-12-02',
}

describe('cycle-bound application checklist and material diff', () => {
  it('classifies bilingual material lines into canonical categories cleanly', () => {
    expect(classifyMaterialCategories('有效期大于12个月的护照信息页')).toContain('passport')
    expect(classifyMaterialCategories('CSCA 理科中文与数学成绩单')).toContain('exam_score')
    for (const clause of ['Confirm the exact cutoff', 'Include contact details', 'Attach the project abstract']) {
      expect(classifyMaterialCategories(clause)).not.toContain('exam_score')
    }
    expect(classifyMaterialCategories('SAT or ACT scores')).toContain('exam_score')
    expect(classifyMaterialCategories('English-proficiency proof')).toContain('language_proof')
    expect(classifyMaterialCategories('study/research plan')).toContain('statement_plan')
    expect(classifyMaterialCategories('online XJTU international-student application')).toContain('application_form_fee')
    expect(classifyMaterialCategories('Custom campus housing intent form')).toEqual(['other'])
  })

  it('orders by earliest deadline, merges shared materials, separates school-specific extras, and creates targeted questions', () => {
    const checklist = buildApplicationChecklist([bnu, sjtu, sjtu], { evaluatedOn: '2026-12-04', catalogVersion: '2026-12-03' })
    expect(checklist.cycles.map(c => c.cycleId)).toEqual(['cycle-sjtu-2027', 'cycle-bnu-2027'])
    expect(checklist.sharedMaterials.map(item => item.category)).toEqual(['passport', 'diploma_transcript', 'language_proof'])
    expect(checklist.sharedMaterials[0].cycles).toHaveLength(2)

    const diffCategories = checklist.diffMatrix.map(row => row.category)
    expect(diffCategories).toContain('exam_score')
    expect(diffCategories).toContain('recommendation')
    expect(checklist.diffMatrix.find(r => r.category === 'exam_score')?.byCycle['cycle-sjtu-2027'].required).toBe(true)
    expect(checklist.diffMatrix.find(r => r.category === 'exam_score')?.byCycle['cycle-bnu-2027'].required).toBe(false)

    const bnuExtras = checklist.uniqueByCycle.find(u => u.cycleId === 'cycle-bnu-2027')?.items ?? []
    expect(bnuExtras).toContain('Two signed recommendation letters')
    expect(bnuExtras).toContain('Custom campus housing intent form')

    const sjtuExtras = checklist.uniqueByCycle.find(u => u.cycleId === 'cycle-sjtu-2027')?.items ?? []
    expect(sjtuExtras).toContain('CSCA 理科中文与数学成绩单')

    const kinds = checklist.questions.map(q => `${q.cycleId}:${q.kind}`)
    expect(kinds).toContain('cycle-bnu-2027:missing_deadline')
    expect(kinds).toContain('cycle-bnu-2027:missing_fee')
    expect(kinds).toContain('cycle-sjtu-2027:language_exemption')
    expect(kinds).toContain('cycle-sjtu-2027:expected_graduation')
  })
})
