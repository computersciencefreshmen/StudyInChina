import { describe, expect, it } from 'vitest'
import review from '../../quality/maintenance/batches/tjfsu-five-reviewed-20261203/review.json'
import archive from '../../quality/maintenance/batches/tjfsu-five-reviewed-20261203/archive-receipt.json'
import identityReceipt from '../../quality/maintenance/batches/tjfsu-five-reviewed-20261203/identity-receipt.json'
import fieldReceipt from '../../quality/maintenance/batches/tjfsu-five-reviewed-20261203/field-receipt.json'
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
const ids = Object.keys(review.programmeEvidence), cycleIds = fieldReceipt.accepted.filter(v => v.recordId.startsWith('cycle-')).map(v => v.recordId)
const receiptPath = 'quality/maintenance/batches/tjfsu-five-reviewed-20261203/field-receipt.json'

describe('TFSU five separate 2027 self-funded master scopes', () => {
  it('adds genuinely new master identities without confusing four old language/bachelor rows or provider references', () => {
    const before = reviewedCatalogueAt(review.baseline.gitCommit)
    expect(ids).toHaveLength(5)
    expect(new Set(ids).size).toBe(5)
    expect(identityReceipt.accepted.every(v => v.action === 'created')).toBe(true)
    expect(before.programs.filter(p => p.universityId === 'uni-tianjin-foreign-studies-university').every(p => p.degreeLevel !== 'master')).toBe(true)
    expect(before.programs.some(p => ids.includes(p.id))).toBe(false)
    expect(review.cloudFeedDedupe.receipt).toMatchObject({ sourceSchoolRows: 7, matches: [] })
    const snapshot = getPublicCatalogSnapshot(bundle, day)
    for (const view of [snapshot.directory, snapshot.current]) {
      expect(view.programs.filter(p => ids.includes(p.id))).toHaveLength(5)
      expect(view.admissionCycles.filter(c => cycleIds.includes(c.id))).toHaveLength(5)
    }
  })

  it('uses exact annual autumn evidence and academic-year fees while never inventing an opening date or open status', () => {
    expect(review.commonEvidence.calendar.quote).toContain('September 2027 intake')
    expect(review.commonEvidence.calendar.quote).toContain('master’s')
    expect(review.scopeDecisions.unknownIntakeMappedToOther).toBe(false)
    const cycles = bundle.admissionCycles.filter(c => cycleIds.includes(c.id))
    expect(cycles.filter(c => c.teachingLanguage === 'English')).toHaveLength(3)
    expect(cycles.filter(c => c.teachingLanguage === 'Chinese')).toHaveLength(2)
    for (const c of cycles) {
      expect(c).toMatchObject({ academicYear: '2027', intake: 'autumn', applicationRound: 'Self-funded master admission', opensOn: null,
        closesOn: '2027-06-30', tuitionCny: 19400, tuitionPeriod: 'academic-year', applicationFeeCny: 500,
        applyUrl: 'https://tfsu.at0086.cn/StuApplication/Login.aspx' })
      expect(getApplicationState(c, day)).toBe('dates-published')
      expect(getApplicationState(c, day)).not.toBe('open')
      expect(getApplicationState(c, '2027-07-01')).toBe('closed')
      const p = bundle.programs.find(p => p.id === c.programId)!
      expect(p.teachingLanguages).toEqual([c.teachingLanguage])
      expect(p.durationMonths).toBe(p.name.zh === '国际商务' ? 24 : 36)
      const requirements = JSON.stringify(c.languageRequirements)
      if (c.teachingLanguage === 'English') {
        expect(requirements).toContain('IELTS at least6.0 OR TOEFL at least80 OR')
        expect(requirements).not.toMatch(/HSK|CSCA/iu)
      } else {
        expect(requirements).toContain('HSK')
        expect(requirements).toContain('Level5')
        expect(requirements).toContain('180orabove')
        expect(requirements).toContain('two-year')
        expect(requirements).not.toMatch(/IELTS|TOEFL/iu)
      }
    }
  })

  it('exposes both age/deposit/reference clauses but does not automatically settle exact boundary cases', () => {
    const directory = getPublicCatalogSnapshot(bundle, day).directory
    const rows = studentMatchCatalog(directory, 'en', day).filter(r => ids.includes(r.id))
    expect(rows).toHaveLength(5)
    for (const c of directory.admissionCycles.filter(c => cycleIds.includes(c.id))) {
      const visible = JSON.stringify(c.applicationMaterials)
      expect(visible).toContain('under35 /35周岁以下')
      expect(visible).toContain('≤35')
      expect(visible).toContain('exactCNY40,000balance')
      expect(visible).toContain('4万元人民币以上')
      expect(visible).toContain('more than40,000RMB')
      expect(visible).toContain('professors or associate professors')
      expect(visible).toContain('handbook says professors')
      expect(visible).toContain('https://isa.tjfsu.edu.cn/info/1040/1935.htm')
      expect(visible).toContain('https://isa.tjfsu.edu.cn/info/1040/1936.htm')
      expect(JSON.stringify(c.eligibility)).not.toMatch(/35|40,?000|professor|CSCA/u)
      const row = rows.find(r => r.cycleId === c.id)!
      for (const education of ['secondary', 'bachelor', 'master']) {
        const reasons = matchOpportunity({ education, language: c.teachingLanguage!, budget: '20000', intake: '2027-autumn' }, row)
        expect(reasons.find(r => r.key === 'education')?.state).toBe('unknown')
        expect(reasons.find(r => r.key === 'language')?.state).toBe('met')
        expect(reasons.find(r => r.key === 'budget')?.state).toBe('met')
      }
    }
  })

  it('binds 75 observations to nine actual archives and rejects a changed year, language, season, route authority or threshold', async () => {
    expect(archive.objects).toHaveLength(9)
    const fields = readFieldVerifications().filter(f => f.receiptPath === receiptPath)
    expect(fields).toHaveLength(75)
    expect(new Set(fields.map(f => f.entityType + ':' + f.recordId + ':' + f.fieldPath)).size).toBe(65)
    expect(fields.some(f => f.fieldPath === 'opensOn')).toBe(false)
    for (const f of fields) {
      expect(validateFieldVerification(bundle, f, day)).toEqual(f)
      expect(archive.objects.find(a => a.key === f.objectKey)?.readbackSha256).toBe(f.snapshotSha256)
    }
    const f = fields.find(f => f.fieldPath === 'languageRequirements')!
    for (const change of [{ academicYear: '2027-2028' }, { intake: 'other' }, { teachingLanguage: 'Chinese' }, { applicationRound: 'CSC Type B' }]) {
      const changed = structuredClone(bundle)
      Object.assign(changed.admissionCycles.find(c => c.id === f.recordId)!, change)
      expect(validateFieldVerification(changed, f, day)).toBeUndefined()
    }
    expect(validateFieldVerification(bundle, { ...f, sourceUrl: 'https://example.org/copied' }, day)).toBeUndefined()
    const changed = structuredClone(bundle)
    changed.admissionCycles.find(c => c.id === f.recordId)!.languageRequirements = [{ test: 'other', minimum: 'Native English speakers need no proof.' }]
    expect(validateFieldVerification(changed, f, day)).toBeUndefined()
    expect((await validateDirectory(process.cwd())).integrityPassed).toBe(true)
  }, 60000)
})
