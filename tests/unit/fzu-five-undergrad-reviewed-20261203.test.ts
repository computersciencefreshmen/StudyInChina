import { describe, expect, it } from 'vitest'
import review from '../../quality/maintenance/batches/fzu-five-undergrad-reviewed-20261203/review.json'
import archive from '../../quality/maintenance/batches/fzu-five-undergrad-reviewed-20261203/archive-receipt.json'
import identityReceipt from '../../quality/maintenance/batches/fzu-five-undergrad-reviewed-20261203/identity-receipt.json'
import fieldReceipt from '../../quality/maintenance/batches/fzu-five-undergrad-reviewed-20261203/field-receipt.json'
import { loadMaintenanceBundle } from '../../scripts/maintenance/build-scope'
import { validateDirectory } from '../../scripts/quality/validate-directory'
import { getPublicCatalogSnapshot } from '@/lib/catalog/public-snapshot'
import { readFieldVerifications } from '@/lib/data/field-verification-store'
import { validateFieldVerification } from '@/lib/data/field-verification'
import { getApplicationState } from '@/lib/data/admission'
import { studentMatchCatalog } from '@/lib/student-matching-data'
import { matchOpportunity } from '@/lib/student-matching'
import { reviewedCatalogueAt } from './reviewed-release-snapshot'

const bundle = loadMaintenanceBundle(process.cwd()), day = '2026-12-03'
const ids = Object.keys(review.programmeEvidence)
const cycles = () => bundle.admissionCycles.filter(c => ids.includes(c.programId))
const receiptPath = 'quality/maintenance/batches/fzu-five-undergrad-reviewed-20261203/field-receipt.json'

describe('FZU five official 2027 Chinese bachelor opportunities', () => {
  it('creates five concrete catalogue identities without recasting old language, master or doctorate records', () => {
    const before = reviewedCatalogueAt(review.baseline.gitCommit)
    expect(ids).toHaveLength(5)
    expect(new Set(ids).size).toBe(5)
    expect(identityReceipt.accepted).toHaveLength(5)
    expect(identityReceipt.accepted.every(v => v.action === 'created' && Object.keys(v.verifiedName).join() === 'zh')).toBe(true)
    expect(before.programs.some(p => ids.includes(p.id))).toBe(false)
    expect(review.cloudFeedDedupe.receipt).toMatchObject({ sourceSchoolRows: 6, exactNameMatches: [] })
    expect(review.commonEvidence.catalogueLink.quote).toContain('https://oce.fzu.edu.cn/info/1025/8017.htm')
    for (const p of bundle.programs.filter(p => ids.includes(p.id))) {
      expect(p).toMatchObject({ degreeLevel: 'bachelor', teachingLanguages: ['Chinese'], durationMonths: 48, verificationScope: 'facts' })
      expect(p.durationMonthsMax).toBeUndefined()
      const evidence = review.programmeEvidence[p.id as keyof typeof review.programmeEvidence]
      expect(evidence.catalogue.quote).toContain('2027年来华留学本科专业目录')
      expect(evidence.catalogue.quote).toContain(p.name.zh!)
      expect(evidence.catalogue.quote).toContain('理工')
      expect(evidence.standardDurationProof.quote).toContain('学制：4年')
    }
    const mechanical = Object.values(review.programmeEvidence).find(v => v.officialName.zh === '机械设计制造及其自动化')!
    expect(mechanical.standardDurationProof.quote).toContain('机械设计制造及其自动化专业 学制：4年')
    const snapshot = getPublicCatalogSnapshot(bundle, day)
    for (const view of [snapshot.directory, snapshot.current]) {
      expect(view.programs.filter(p => ids.includes(p.id))).toHaveLength(5)
      expect(view.admissionCycles.filter(c => ids.includes(c.programId))).toHaveLength(5)
    }
  })

  it('binds the publication-based opening, general autumn and separate fee periods to a paper application route', () => {
    expect(review.commonEvidence.publication.quote).toContain('2026-12-01')
    expect(review.commonEvidence.calendar.quote).toContain('即日起至2027年5月10日')
    expect(review.commonEvidence.duration.quote).toContain('一般在9月份秋季入学')
    expect(review.commonEvidence.fees.quote).toContain('16000元/学年')
    expect(review.commonEvidence.fees.quote).toContain('免收报名费')
    for (const c of cycles()) {
      expect(c).toMatchObject({ academicYear: '2027', intake: 'autumn', teachingLanguage: 'Chinese',
        opensOn: '2026-12-01', closesOn: '2027-05-10', tuitionCny: 16000, tuitionPeriod: 'academic-year',
        tuitionStatus: 'confirmed', applicationFeeCny: 0, applyUrl: 'https://oce.fzu.edu.cn/info/1025/8221.htm' })
      expect(getApplicationState(c, day)).toBe('open')
      expect(getApplicationState(c, '2026-11-30')).toBe('upcoming')
      expect(getApplicationState(c, '2027-05-11')).toBe('closed')
      const visible = JSON.stringify(c.applicationMaterials)
      expect(visible).toContain('Formal application is the paper submission')
      expect(visible).toContain('email, fax and telephone applications are invalid')
      expect(visible).toContain('not an online filing portal')
      expect(visible).toContain('postmark-versus-arrival')
      expect(visible).toContain('CNY 3,500 per academic year')
      expect(visible).toContain('CNY 800 per person per year')
      expect(visible).toContain('not a confirmed reporting day')
    }
  })

  it('keeps CSCA Chinese AND mathematics AND physics-or-chemistry distinct from HSK alternatives and scholarship priority', () => {
    for (const c of cycles()) {
      const language = JSON.stringify(c.languageRequirements), eligibility = JSON.stringify(c.eligibility)
      expect(language).toContain('HSK Level 5 with 180 points or above OR')
      expect(language).toContain('Chinese Embassy in Malaysia')
      expect(language).toContain('school-issued proof')
      expect(language).toContain('not the separate CSCA requirement')
      expect(language).not.toContain('two-year')
      expect(eligibility).toContain('Professional Chinese at least 60 AND Mathematics at least 60 AND (Physics at least 60 OR Chemistry at least 60)')
      expect(eligibility).toContain('scholarship-priority criterion, not a general admission minimum')
      const visible = JSON.stringify(c.applicationMaterials)
      expect(visible).toContain('HSK 4 provision in the 2018 academic rule')
      expect(visible).toContain('does not replace the 2027 admission HSK 5')
      expect(visible).toContain('Standard duration is four years')
    }
  })

  it('retains the actual material and post-admission financial stages without converting character or age boundaries into automatic decisions', () => {
    const directory = getPublicCatalogSnapshot(bundle, day).directory
    const rows = studentMatchCatalog(directory, 'en', day).filter(r => ids.includes(r.id))
    expect(rows).toHaveLength(5)
    for (const c of directory.admissionCycles.filter(c => ids.includes(c.programId))) {
      const text = JSON.stringify(c.applicationMaterials)
      for (const fragment of ['applicant’s own signature', 'Do not mail original documents', 'beyond 30 March 2028',
        'Three recent physical', '100–500 KB', 'relevant professionals', 'not limit referees to professors',
        '字数不少于800字', 'does not establish an 800-English-word rule', 'six months',
        'After admission', 'CNY 30,000', 'parents or relatives', 'at least four years', 'at least two years',
        'nine months abroad', 'no date-of-birth cutoff is invented']) expect(text.toLowerCase()).toContain(fragment.toLowerCase())
      expect(text).not.toContain('must arrive')
      expect(text).not.toContain('every applicant must pay CNY 30,000')
      const row = rows.find(r => r.cycleId === c.id)!
      for (const education of ['secondary', 'bachelor', 'master']) {
        const reasons = matchOpportunity({ education, language: 'Chinese', budget: '20000', intake: '2027-autumn' }, row)
        expect(reasons.find(r => r.key === 'education')?.state).toBe('unknown')
        expect(reasons.find(r => r.key === 'language')?.state).toBe('met')
        expect(reasons.find(r => r.key === 'budget')?.state).toBe('met')
      }
    }
  })

  it('verifies real archive bindings and withholds tampered annual or logical scopes while global expiry follows the actual day', async () => {
    expect(archive.objects).toHaveLength(10)
    const fields = readFieldVerifications().filter(f => f.receiptPath === receiptPath)
    expect(fields).toHaveLength(90)
    expect(new Set(fields.map(f => f.entityType + ':' + f.recordId + ':' + f.fieldPath)).size).toBe(70)
    for (const f of fields) {
      expect(validateFieldVerification(bundle, f, day)).toEqual(f)
      expect(archive.objects.find(a => a.key === f.objectKey)?.readbackSha256).toBe(f.snapshotSha256)
    }
    const f = fields.find(f => f.fieldPath === 'eligibility')!
    for (const change of [{ academicYear: '2027-2028' }, { intake: 'spring' }, { teachingLanguage: 'English' }, { applicationRound: 'CSC scholarship-only' }]) {
      const changed = structuredClone(bundle)
      Object.assign(changed.admissionCycles.find(c => c.id === f.recordId)!, change)
      expect(validateFieldVerification(changed, f, day)).toBeUndefined()
    }
    const changed = structuredClone(bundle)
    changed.admissionCycles.find(c => c.id === f.recordId)!.eligibility = [{ en: 'Physics AND Chemistry are required; HSK waiver also waives CSCA.' }]
    expect(validateFieldVerification(changed, f, day)).toBeUndefined()
    expect(validateFieldVerification(bundle, { ...f, sourceUrl: 'https://example.org/copied' }, day)).toBeUndefined()
    expect(fieldReceipt.fieldBindings).toHaveLength(fields.length)
    expect((await validateDirectory(process.cwd())).integrityPassed).toBe(true)
  }, 60000)
})
