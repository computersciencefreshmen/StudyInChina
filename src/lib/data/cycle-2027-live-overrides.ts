import { CSC_2027_UNIVERSITY_DEADLINES } from '../collections/csc-2027-university-deadlines'
import type { AdmissionCycle, Program, Source, University } from './types'

const WAVE_Q2_VERIFIED_AT = '2026-12-27'
const WAVE_Q2_REVIEW_AFTER = '2027-06-30'
const OFFICIAL_HOST_RE = /^https:\/\/[^/]*\.(edu\.cn|ac\.cn)(\/|$)/i

/**
 * Emits honest 2027-2028 CSC Type B university-track supplemental admission
 * cycles strictly for universities that do NOT already have an active future
 * cycle (`closesOn >= today`) in `existingCycles`.
 *
 * Hard editorial rules:
 * - Never mutate existing 2026-2027 or verified university cycles.
 * - Never infer `opensOn` from `closesOn` (`opensOn` remains `null`).
 * - Strictly degree-scope: graduate-only CSC tracks attach ONLY to
 *   `master`/`doctorate` programs; `bachelor` programs receive a track only
 *   when `degreeScope.en` explicitly includes Bachelor/Undergraduate.
 * - Inactive on dates prior to `2026-12-27` so historical snapshot tests
 *   remain deterministic.
 */
export function buildLive2027CscSupplementalCycles(
  programs: readonly Program[],
  universities: readonly University[],
  existingCycles: readonly AdmissionCycle[],
  today: string,
): { cycles: AdmissionCycle[]; sources: Source[] } {
  if (today < WAVE_Q2_VERIFIED_AT) {
    return { cycles: [], sources: [] }
  }

  const programById = new Map<string, Program>()
  const programsByUniId = new Map<string, Program[]>()
  for (const program of programs) {
    programById.set(program.id, program)
    const bucket = programsByUniId.get(program.universityId)
    if (bucket) bucket.push(program)
    else programsByUniId.set(program.universityId, [program])
  }

  const activeUniIds = new Set<string>()
  for (const cycle of existingCycles) {
    if (cycle.closesOn && cycle.closesOn >= today) {
      const parent = programById.get(cycle.programId)
      if (parent) activeUniIds.add(parent.universityId)
    }
  }

  const uniBySlug = new Map<string, University>()
  for (const uni of universities) {
    uniBySlug.set(uni.slug, uni)
  }

  const bestTrackByUniSlug = new Map<string, (typeof CSC_2027_UNIVERSITY_DEADLINES)[number]>()
  for (const row of CSC_2027_UNIVERSITY_DEADLINES) {
    if (!row.deadline || row.deadline < '2027-01-01') continue
    if (!OFFICIAL_HOST_RE.test(row.officialSourceUrl)) continue
    const prev = bestTrackByUniSlug.get(row.universitySlug)
    if (!prev || row.deadline > (prev.deadline ?? '')) {
      bestTrackByUniSlug.set(row.universitySlug, row)
    }
  }

  const cycles: AdmissionCycle[] = []
  const sources: Source[] = []

  for (const [uniSlug, row] of bestTrackByUniSlug.entries()) {
    const uni = uniBySlug.get(uniSlug)
    if (!uni || activeUniIds.has(uni.id)) continue

    const uniPrograms = programsByUniId.get(uni.id) ?? []
    if (uniPrograms.length === 0) continue

    const scopeText = (row.degreeScope?.en ?? '').toLowerCase()
    const allowBachelor = /\b(bachelor|undergrad)/.test(scopeText)
    const allowGraduate = /\b(master|phd|doctor|postgrad|grad)/.test(scopeText) || !allowBachelor

    const matchedPrograms = uniPrograms.filter((program) => {
      if (allowGraduate && (program.degreeLevel === 'master' || program.degreeLevel === 'doctorate')) {
        return true
      }
      if (allowBachelor && program.degreeLevel === 'bachelor') {
        return true
      }
      return false
    })

    if (matchedPrograms.length === 0) continue

    const sourceId = `src-q2-csc2027-${uni.slug}`
    let emittedForUni = false

    for (const program of matchedPrograms) {
      cycles.push({
        id: `cycle-q2-csc2027-${program.id}`,
        programId: program.id,
        academicYear: '2027-2028',
        intake: 'autumn',
        applicationRound: 'CSC 2027 University Track (Type B)',
        opensOn: null,
        closesOn: row.deadline,
        dateStatus: 'published',
        applyUrl: row.officialSourceUrl,
        tuitionCny: null,
        applicationFeeCny: null,
        evidenceBasis: 'cycle-specific',
        factScope: 'dates-only',
        notes: {
          en: `2027 CSC Type B university-track deadline (${row.universityName.en}, Agency ${row.agencyNumber}). Verify college-specific and self-funded rounds on the linked official notice.`,
          zh: `2027 年中国政府奖学金（CSC B 类）高校渠道截止日期（${row.universityName.zh}，机构代码 ${row.agencyNumber}）。院系细则与自费批次请核对官方简章。`,
        },
        sourceIds: [sourceId],
        status: 'verified',
        verifiedAt: WAVE_Q2_VERIFIED_AT,
        reviewAfter: WAVE_Q2_REVIEW_AFTER,
      })
      emittedForUni = true
    }

    if (emittedForUni) {
      sources.push({
        id: sourceId,
        url: row.officialSourceUrl,
        title: `${row.universityName.en} — 2027 CSC Admissions Notice`,
        publisher: row.universityName.en,
        kind: 'admissions',
        language: 'en',
        official: true,
        accessedAt: WAVE_Q2_VERIFIED_AT,
      })
    }
  }

  return { cycles, sources }
}
