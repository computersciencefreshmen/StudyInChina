import { createHash } from 'node:crypto'
import { describe, expect, it } from 'vitest'
import review from '../../quality/maintenance/batches/dhu-five-reviewed-20261202/review.json'
import archive from '../../quality/maintenance/batches/dhu-five-reviewed-20261202/archive-receipt.json'
import { catalogSha256, loadMaintenanceBundle } from '../../scripts/maintenance/build-scope'
import { readMaintenanceScope } from '../../scripts/maintenance/scope-registry'
import { validateDirectory } from '../../scripts/quality/validate-directory'
import { getPublicCatalogSnapshot } from '@/lib/catalog/public-snapshot'
import { canonicalIdentityJson } from '@/lib/data/identity-acceptance'
import { readIdentityAcceptances } from '@/lib/data/identity-acceptance-store'
import { readFieldVerifications } from '@/lib/data/field-verification-store'
import { validateFieldVerification } from '@/lib/data/field-verification'
import { buildProgramCoverage } from '@/lib/data/school-program-coverage'
import { hasDetailedPublicProgram } from '@/lib/data/public-program-quality'
import { getApplicationState } from '@/lib/data/admission'
import { getTodayDate } from '@/lib/data/freshness'
import { studentMatchCatalog } from '@/lib/student-matching-data'
import { matchOpportunity } from '@/lib/student-matching'
import { reviewedCatalogueAt, reviewedDataAt } from './reviewed-release-snapshot'

const day = '2026-12-02', school = 'uni-donghua-university'
const bundle = loadMaintenanceBundle(process.cwd()), ids = Object.keys(review.programmeEvidence)
const receiptPath = 'quality/maintenance/batches/dhu-five-reviewed-20261202/field-receipt.json'

describe('five 2027 English engineering masters at Donghua', () => {
  it('adds five distinct English master identities while preserving all existing records and ledgers', async () => {
    const before = reviewedCatalogueAt(review.baseline.gitCommit)
    // Compare preservation at publication, before subsequent catalogue maintenance.
    const releaseCommit = '03ad207a620e54c1b0b3d83275df3941d768a7d3'
    const published = reviewedCatalogueAt(releaseCommit)
    expect(await catalogSha256(before)).toBe(review.inputCatalogSha256)
    expect(review.baseline.coverage).toMatchObject({ currentProgramCount: 0, rawProgramCount: 4 })
    expect(ids).toHaveLength(5)
    expect(new Set(ids).size).toBe(5)
    expect(before.programs.filter(p => p.universityId === school && p.degreeLevel === 'master')).toHaveLength(2)
    expect(before.programs.filter(p => p.universityId === school && p.degreeLevel === 'master')
      .every(p => !p.teachingLanguages.includes('English'))).toBe(true)
    for (const name of ['programs', 'admissionCycles', 'sources', 'universities', 'cities', 'scholarships'] as const) {
      expect(published[name].slice(0, before[name].length)).toEqual(before[name])
    }
    for (const name of ['identity-acceptances', 'field-verifications']) {
      const old = reviewedDataAt(review.baseline.gitCommit, name).entries
      const released = reviewedDataAt(releaseCommit, name).entries
      expect(released.slice(0, old.length)).toEqual(old)
    }
    const snapshot = getPublicCatalogSnapshot(bundle, day)
    for (const view of [snapshot.directory, snapshot.current]) {
      expect(view.programs.filter(p => ids.includes(p.id)).map(p => p.id).sort()).toEqual([...ids].sort())
      expect(view.admissionCycles.filter(c => ids.includes(c.programId))).toHaveLength(5)
    }
    const coverage = await buildProgramCoverage(bundle, readMaintenanceScope(process.cwd()), day,
      readIdentityAcceptances(undefined, { strictProjection: true }), readFieldVerifications())
    expect(coverage.schools.find(s => s.universityId === school)).toMatchObject({ currentProgramCount: 5, gap: 0 })
  }, 30000)

  it('uses each actual 2027-linked three-year programme description and retains the now-open self-funded window', () => {
    expect(review.annualYearEvidence.quote).toContain('2027')
    expect(review.commonEvidence.englishProgrammeList.quote).toBe('2027 English-taught Master’s Degree Programs')
    expect(review.scopeDecisions.yearNotInferredFromDeadline).toBe(true)
    expect(review.recheckEvidence).toMatchObject({ freshOfficialRequests: 12, unchangedOriginalObjects: 7, changedHtmlObjects: 5, articleTextAndActualProgrammeLinksUnchanged: true, portalFreshEgoLiteObservation: true })
    expect(review.portalObservation.checkedAt).toMatch(/^2026-12-02T/u)
    expect(review.scopeDecisions.durationGeneralRange).toEqual([24, 36])
    expect(review.scopeDecisions.fullTimeStatus).toBe('not established')
    for (const id of ids) {
      const e = review.programmeEvidence[id as keyof typeof review.programmeEvidence]
      expect(e.detailPage).toBe(1)
      expect(e.detailProof.quote).toContain(e.name.en)
      expect(e.detailProof.quote).toContain(e.name.zh)
      expect(e.detailProof.quote).toContain('Academic Degree')
      expect(e.detailProof.quote).toContain('Master of Engineering')
      expect(e.detailProof.quote).toContain('SCHOOLING: 3 years')
      expect(e.annualCataloguePage).toBe(2)
      expect(e.annualProof.quote).toContain('English; Songjiang')
      const p = bundle.programs.find(p => p.id === id)!, c = bundle.admissionCycles.find(c => c.programId === id)!
      expect(p).toMatchObject({ degreeLevel: 'master', teachingLanguages: ['English'], durationMonths: 36,
        programUrl: e.detailProof.sourceUrl, supplementaryDetails: { qualification: { en: 'Academic Master of Engineering' } } })
      expect(c).toMatchObject({ academicYear: '2027', intake: 'autumn', teachingLanguage: 'English', applicationRound: 'Self-funded master admission',
        opensOn: '2026-12-01', closesOn: '2027-05-31', dateStatus: 'published', tuitionCny: 40000, tuitionPeriod: 'academic-year',
        applicationFeeCny: 800, applyUrl: 'https://admissions.dhu.edu.cn/' })
      expect(getApplicationState(c, '2026-11-26')).toBe('upcoming')
      expect(getApplicationState(c, day)).toBe('open')
      expect(getApplicationState(c, '2026-12-01')).toBe('open')
      expect(e.supervisionIntentionLetterRequired).toBe(!id.includes('biomedical'))
      expect(c.notes?.en).toContain(id.includes('biomedical') ? 'Not Mandatory for Biomedical Engineering' : 'requires a Supervision Intention Letter')
      expect(c.notes?.en).toContain('signature must be after 1 November 2026')
      expect(c.notes?.en).toContain('intention document rather than official admission')
    }
  })

  it('shows agreed scores and both date clauses without automatically accepting or rejecting disputed cutoff-day documents', () => {
    const directory = getPublicCatalogSnapshot(bundle, day).directory
    const matches = studentMatchCatalog(directory, 'en', day).filter(r => ids.includes(r.id))
    expect(matches).toHaveLength(5)
    expect(review.commonEvidence.languageCN.quote).toContain('2025年9月1日之后')
    expect(review.commonEvidence.language.quote).toContain('on or after September 1, 2025')
    expect(review.scopeDecisions).toMatchObject({ documentDateAutomaticMatching: false, ageAutomaticMatching: false,
      exemptionAutomaticMatching: false, certificateDateBoundaryNeedsManualConfirmation: true })
    for (const id of ids) {
      const c = directory.admissionCycles.find(c => c.programId === id)!
      const minimum = c.languageRequirements![0].minimum!
      expect(c.languageRequirements).toHaveLength(1)
      expect(minimum).toContain('IELTS (Academic) overall at least 6.0 OR TOEFL iBT at least 80')
      expect(minimum).toContain('not automatically adjudicated')
      expect(minimum).not.toMatch(/2025|2026|HSK|CSCA|native English/iu)
      expect(JSON.stringify(c.eligibility)).not.toMatch(/40|\bage\b|年龄|2025|2026/u)
      expect(JSON.stringify(c.eligibility)).toContain('bachelor’s degree or equivalent')
      expect(c.notes?.en).toContain('exact 1 September 2025 test-date boundary is not resolved')
      expect(c.notes?.en).toContain('confirm documents dated exactly those days')
      expect(c.notes?.en).toContain('under 40')
      expect(c.notes?.zh).toContain('不超过40周岁')
      expect(c.notes?.en).toContain('before 1 September 2025 must still submit')
      const materials = JSON.stringify(c.applicationMaterials)
      expect(materials).toContain('At least one is an academic referee')
      expect(materials).toContain('lecturer')
      expect(materials).toContain('direct supervisor or project leader')
      expect(materials).toContain('valid beyond 1 February 2028')
      expect(materials).not.toMatch(/CNY53,000|CSCA|physical examination|two professors/iu)
      const row = matches.find(r => r.id === id)!
      expect(row.languageConditions?.value.join(' ')).toContain('not automatically adjudicated')
      // A preference match proves the teaching language only. This API has no score, age or document-date input.
      const reasons = matchOpportunity({ education: 'bachelor', language: 'English', budget: '40000', intake: '2027-autumn' }, row)
      expect(reasons.find(r => r.key === 'education')?.state).toBe('unknown')
      expect(reasons.find(r => r.key === 'language')?.state).toBe('met')
      expect(reasons.map(r => r.key)).toEqual(['education', 'language', 'budget', 'intake'])
    }
    const fields = readFieldVerifications().filter(f => f.receiptPath === receiptPath)
    const field = fields.find(f => f.fieldPath === 'languageRequirements')!
    const altered = structuredClone(bundle), cycle = altered.admissionCycles.find(c => c.id === field.recordId)!
    cycle.languageRequirements![0].minimum = 'IELTS 6.0; documents dated on 1 September 2025 are accepted automatically.'
    expect(validateFieldVerification(altered, field, day)).toBeUndefined()
  })

  it('binds all 75 fields to actual archived originals and fails closed for a changed scope, authority or missing core fact', async () => {
    const fields = readFieldVerifications().filter(f => f.receiptPath === receiptPath)
    expect(fields).toHaveLength(75)
    expect(fields.filter(f => f.fieldPath === 'opensOn')).toHaveLength(5)
    const { sha256, ...content } = archive
    expect(createHash('sha256').update(canonicalIdentityJson(content)).digest('hex')).toBe(sha256)
    expect(archive.objects).toHaveLength(12)
    expect(archive.objects.filter(a => a.readbackAt.startsWith('2026-12-02'))).toHaveLength(5)
    expect(archive.objects.filter(a => a.readbackAt.startsWith('2026-11-26'))).toHaveLength(7)
    for (const object of archive.objects) {
      expect(object.readbackSha256).toBe(object.originalSha256)
      expect(object.readbackBytes).toBe(object.originalBytes)
    }
    for (const field of fields) {
      expect(validateFieldVerification(bundle, field, day)).toEqual(field)
      expect(archive.objects.find(a => a.key === field.objectKey)?.readbackSha256).toBe(field.snapshotSha256)
    }
    for (const route of fields.filter(f => f.fieldPath === 'applyUrl')) {
      expect(route.sourceUrl).toContain('english.dhu.edu.cn')
      expect(route.quote).toContain('https://admissions.dhu.edu.cn')
    }
    const first = fields.find(f => f.entityType === 'admissionCycle' && f.fieldPath === 'languageRequirements')!
    for (const change of [{ academicYear: '2027-2028' }, { academicYear: '2028' }, { teachingLanguage: 'Chinese' }, { applicationRound: 'CSC Type B' }]) {
      const changed = structuredClone(bundle)
      Object.assign(changed.admissionCycles.find(c => c.id === first.recordId)!, change)
      expect(validateFieldVerification(changed, first, day)).toBeUndefined()
    }
    expect(validateFieldVerification(bundle, { ...first, sourceUrl: 'https://example.org/copied-guide' }, day)).toBeUndefined()
    const projected = getPublicCatalogSnapshot(bundle, day).directory
    const p = projected.programs.find(p => p.id === ids[0])!, c = projected.admissionCycles.find(c => c.programId === ids[0])!
    for (const change of [{ eligibility: [] }, { languageRequirements: [] }, { applyUrl: null }, { closesOn: null }]) {
      expect(hasDetailedPublicProgram(p, [{ ...c, ...change }], day)).toBe(false)
    }
    expect((await validateDirectory(process.cwd(), getTodayDate())).integrityPassed).toBe(true)
  }, 60000)
})
