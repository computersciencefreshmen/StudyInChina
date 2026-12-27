import { describe, expect, it } from 'vitest'
import review from '../../quality/maintenance/batches/ujs-spring-five-reviewed-20261203/review.json'
import archive from '../../quality/maintenance/batches/ujs-spring-five-reviewed-20261203/archive-receipt.json'
import receipt from '../../quality/maintenance/batches/ujs-spring-five-reviewed-20261203/identity-receipt.json'
import fieldReceipt from '../../quality/maintenance/batches/ujs-spring-five-reviewed-20261203/field-receipt.json'
import { loadMaintenanceBundle } from '../../scripts/maintenance/build-scope'
import { validateDirectory } from '../../scripts/quality/validate-directory'
import { getPublicCatalogSnapshot } from '@/lib/catalog/public-snapshot'
import { readFieldVerifications } from '@/lib/data/field-verification-store'
import { validateFieldVerification } from '@/lib/data/field-verification'
import { getApplicationState } from '@/lib/data/admission'
import { studentMatchCatalog } from '@/lib/student-matching-data'
import { matchOpportunity } from '@/lib/student-matching'
import { reviewedCatalogueAt } from './reviewed-release-snapshot'

const day = '2026-12-03', bundle = loadMaintenanceBundle(process.cwd())
// Replay the December release as it shipped. The live Accounting parent was
// reviewed again for autumn after this snapshot's evaluation day.
const springBundle = reviewedCatalogueAt('4585bab707834188cf153d93f4ef079cf23b9395')
const ids = Object.keys(review.programmeEvidence), oldId = 'program-jiangsu-university-business-administration-master'
const cycleIds = new Set(fieldReceipt.accepted.map(item => item.recordId).filter(id => id.startsWith('cycle-')))
const path = 'quality/maintenance/batches/ujs-spring-five-reviewed-20261203/field-receipt.json'

describe('five Jiangsu English Spring 2027 master scopes', () => {
  it('reuses Business Administration without refreshing its parent', () => {
    const before = reviewedCatalogueAt(review.baseline.gitCommit)
    expect(receipt.accepted.filter(v => v.action === 'created')).toHaveLength(4)
    expect(receipt.accepted.filter(v => v.action === 'identity_accepted').map(v => v.recordId)).toEqual([oldId])
    const newIds = ids.filter(id => id !== oldId)
    expect(newIds).toHaveLength(4)
    expect(before.programs.some(p => newIds.includes(p.id))).toBe(false)
    expect(bundle.programs.filter(p => newIds.includes(p.id))).toHaveLength(4)
    const old = before.programs.find(p => p.id === oldId)!
    const now = bundle.programs.find(p => p.id === oldId)!
    expect({ ...now, sourceIds: old.sourceIds }).toEqual(old)
    expect(now.sourceIds).toEqual(expect.arrayContaining(old.sourceIds))
    expect(now.status).toBe('stale')
  })

  it('publishes precisely five programme/English-round scopes with real spring dates and annual fees', () => {
    expect(new Set(ids).size).toBe(5)
    expect(review.commonEvidence.annualYear.quote).toContain('2027 Admissions')
    expect(archive.objects).toHaveLength(12)
    for (const a of archive.objects) {
      expect(a.originalSha256).toBe(a.readbackSha256)
      expect(a.originalBytes).toBe(a.readbackBytes)
    }
    const directory = getPublicCatalogSnapshot(springBundle, day).directory
    expect(directory.programs.filter(p => ids.includes(p.id))).toHaveLength(5)
    const cycles = directory.admissionCycles.filter(c => cycleIds.has(c.id))
    expect(cycleIds.size).toBe(5)
    expect(cycles).toHaveLength(5)
    for (const c of cycles) {
      expect(c).toMatchObject({ academicYear: '2027', intake: 'spring', teachingLanguage: 'English', opensOn: '2026-11-01',
        closesOn: '2026-12-25', tuitionCny: 22000, tuitionPeriod: 'academic-year', applicationFeeCny: 200, applyUrl: 'https://ju.17gz.org/' })
      expect(c.applicationRound).not.toMatch(/self-funded|CSC/iu)
      expect(getApplicationState(c, day)).toBe('open')
      expect(getApplicationState(c, '2026-12-26')).toBe('closed')
      expect(directory.programs.find(p => p.id === c.programId)?.durationMonths).toBe(36)
    }
  })

  it('keeps strict score OR, conflicting document scopes and supervisor sequence visible without automatic eligibility decisions', () => {
    const directory = getPublicCatalogSnapshot(springBundle, day).directory
    const matches = studentMatchCatalog(directory, 'en', day).filter(r => cycleIds.has(r.cycleId))
    expect(matches).toHaveLength(5)
    expect(review.commonEvidence.supervisorSequence.quote).toContain('first, the academic review')
    expect(review.commonEvidence.supervisorSequence.quote).toContain('second, the student')
    for (const c of directory.admissionCycles.filter(c => cycleIds.has(c.id))) {
      const minimum = c.languageRequirements![0].minimum!
      expect(minimum).toContain('above 6.0 OR TOEFL score above 80 OR Duolingo English Test score above 100')
      expect(minimum).not.toMatch(/at least 6|HSK|CSCA|waiver/iu)
      expect(JSON.stringify(c.eligibility)).not.toMatch(/passport|30|equivalent qualification|\bage\b/iu)
      const visibleNotes = JSON.stringify(c.applicationMaterials)
      expect(visibleNotes).toContain('after 30 September 2026')
      expect(visibleNotes).toContain('six months of remaining validity at enrollment')
      expect(visibleNotes).toContain('bachelor degree or its equivalent')
      expect(visibleNotes).toContain('https://oec.ujs.edu.cn/en/ADMISSIONS/Eligibility_and_Requirements.htm')
      expect(visibleNotes).toContain('https://oec.ujs.edu.cn/en/PROGRAMS/Master/')
      expect(visibleNotes).toContain('first the academic school reviews the materials, then the student acquires supervisor acceptance')
      expect(visibleNotes).toContain('not a supervisor letter required before initial submission')
      const row = matches.find(r => r.cycleId === c.id)!
      for (const education of ['secondary', 'bachelor', 'master']) {
        const reasons = matchOpportunity({ education, language: 'English', budget: '22000', intake: '2027-spring' }, row)
        expect(reasons.find(r => r.key === 'education')?.state).toBe('unknown')
        // The old stale parent remains unpromoted; only its language matching stays unknown.
        expect(reasons.find(r => r.key === 'language')?.state).toBe(c.programId === oldId ? 'unknown' : 'met')
        expect(reasons.find(r => r.key === 'budget')?.state).toBe('met')
      }
    }
  })

  it('binds 65 fields with 75 source observations to actual archives and rejects a changed year, language, source or score', async () => {
    const fields = readFieldVerifications().filter(f => f.receiptPath === path)
    expect(fields).toHaveLength(75)
    expect(new Set(fields.map(f => f.entityType + ':' + f.recordId + ':' + f.fieldPath)).size).toBe(65)
    for (const f of fields) {
      expect(validateFieldVerification(bundle, f, day)).toEqual(f)
      expect(archive.objects.find(a => a.key === f.objectKey)?.readbackSha256).toBe(f.snapshotSha256)
    }
    const f = fields.find(f => f.fieldPath === 'languageRequirements')!
    for (const change of [{ academicYear: '2027-2028' }, { teachingLanguage: 'Chinese' }, { applicationRound: 'CSC' }]) {
      const changed = structuredClone(bundle)
      Object.assign(changed.admissionCycles.find(c => c.id === f.recordId)!, change)
      expect(validateFieldVerification(changed, f, day)).toBeUndefined()
    }
    expect(validateFieldVerification(bundle, { ...f, sourceUrl: 'https://example.org/copied' }, day)).toBeUndefined()
    const changed = structuredClone(bundle)
    changed.admissionCycles.find(c => c.id === f.recordId)!.languageRequirements![0].minimum = 'IELTS at least 6.0'
    expect(validateFieldVerification(changed, f, day)).toBeUndefined()
    // Global integrity follows the actual current day; only this batch's semantic snapshot is pinned.
    expect((await validateDirectory(process.cwd())).integrityPassed).toBe(true)
  }, 60000)
})
