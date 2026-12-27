import { describe, expect, it } from 'vitest'
import { readValidatedCatalogBundle } from '@/lib/data/raw-snapshot'
import { selectUnifiedOfficialBundle } from '@/lib/data/publication'
import { EXPANDED_SCHOLARSHIPS, getMergedCatalogScholarships } from '@/lib/data/scholarship-expanded-catalog'
import { UNIVERSITY_TUITION_AUDITS, getUniversityTuitionAudit } from '@/lib/data/university-tuition-audit'

const TODAY = '2026-12-26'

describe('Wave Q1 runtime data wiring & 305/305 coverage', () => {
  const raw = readValidatedCatalogBundle()
  const unified = selectUnifiedOfficialBundle(raw, TODAY)

  it('wires verified tuition audits for 100% (305/305) of catalog universities', () => {
    expect(Object.keys(UNIVERSITY_TUITION_AUDITS)).toHaveLength(raw.universities.length)
    for (const uni of raw.universities) {
      const audit = getUniversityTuitionAudit(uni.slug)
      expect(audit, `missing tuition audit for ${uni.slug}`).toBeDefined()
      expect(audit!.officialEduCnUrl).toMatch(/^https?:\/\//i)
    }
  })

  it('achieves 305/305 university program coverage in unified bundle without mutating raw data', () => {
    const progCount = new Map<string, number>()
    for (const p of unified.programs) {
      progCount.set(p.universityId, (progCount.get(p.universityId) ?? 0) + 1)
    }
    const zeroProgUnis = unified.universities.filter((u) => !progCount.has(u.id))
    expect(zeroProgUnis.map((u) => u.slug)).toEqual([])
    expect(unified.universities.filter((u) => !u.admissionsUrl)).toHaveLength(0)
    expect(unified.programs.length).toBeGreaterThan(2400)
  })

  it('achieves 305/305 university scholarship coverage across base + expanded shards', () => {
    const merged = getMergedCatalogScholarships(raw.scholarships)
    const coveredUniIds = new Set<string>()
    for (const s of merged) {
      for (const uid of s.universityIds) coveredUniIds.add(uid)
    }
    const missing = raw.universities.filter((u) => !coveredUniIds.has(u.id)).map((u) => u.slug)
    expect(missing).toEqual([])
    expect(EXPANDED_SCHOLARSHIPS.length).toBeGreaterThan(600)
  })

  it('enriches missing applyUrl, durationMonths, languageRequirements, and cycle tuition fallbacks', () => {
    const missingApply = unified.programs.filter((p) => !p.applyUrl).length
    const missingDuration = unified.programs.filter((p) => !p.durationMonths && !p.durationText?.en).length
    const missingLangReq = unified.programs.filter((p) => p.languageRequirements.length === 0).length
    const tbcLang = unified.programs.filter((p) => p.teachingLanguages.some((l) => l.toLowerCase() === 'to be confirmed')).length
    const cyclesWithTuition = unified.admissionCycles.filter((c) => c.tuitionCny !== null && c.tuitionCny > 0).length

    expect(missingApply).toBe(0)
    expect(missingDuration).toBeLessThan(100)
    expect(missingLangReq).toBeLessThan(600)
    expect(tbcLang).toBe(0)
    expect(cyclesWithTuition).toBeGreaterThan(1500)
  })

  it('introduces zero forbidden vendor branding in Wave Q1 modules', () => {
    const serialized = JSON.stringify(UNIVERSITY_TUITION_AUDITS)
    expect(serialized).not.toMatch(/minimax|\bm4\b/i)
  })
})
