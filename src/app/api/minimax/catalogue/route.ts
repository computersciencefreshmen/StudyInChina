import { getCatalogData, getUnifiedCatalogData } from '@/lib/data/load'
import { getTodayDate } from '@/lib/data/freshness'
import { getApplicationState } from '@/lib/data/admission'
import { completeScholarship } from '@/lib/data/decision-evidence'
import { distinctPrograms } from '@/lib/data/concrete-majors'
import { getProgramFeedIndex } from '@/lib/program-feed'
import { combineProgramRecords, unifiedCatalogRevision } from '@/lib/unified-programs'
import { readProgrammeReceipts } from '@/lib/minimax/programme-receipts'

export const dynamic = 'force-dynamic'

type Admissions = Awaited<ReturnType<typeof getCatalogData>>

function admissionMetrics(data: Admissions, today: string) {
  const programsBySchool = new Map<string, typeof data.programs>()
  for (const program of data.programs) {
    const rows = programsBySchool.get(program.universityId)
    if (rows) rows.push(program)
    else programsBySchool.set(program.universityId, [program])
  }
  const bands = [0, 0, 0, 0]
  let decisionReadyMajors = 0
  for (const school of data.universities) {
    // getCatalogData applies the official public admissions gate to every core row.
    const count = distinctPrograms(programsBySchool.get(school.id) ?? []).length
    bands[count === 0 ? 0 : count === 1 ? 1 : count < 5 ? 2 : 3]++
    decisionReadyMajors += count
  }
  const awards = data.scholarships.filter(award => completeScholarship(award, today))
  const schoolIds = new Set(data.universities.map(s => s.id))
  const fundedSchools = new Set(awards.flatMap(award => award.universityIds.filter(id => schoolIds.has(id)))).size
  const openCycles = data.admissionCycles.filter(c => ['open', 'rolling'].includes(getApplicationState(c, today))).length
  return { decisionReadyMajors, bands, openCycles, fundedSchools, currentScholarshipOpportunities: awards.length }
}

// Only admission counts are stable for a frozen snapshot and a given day.
// Publication revisions, receipts and monitoring status can change independently.
let lastMetrics: { data: Admissions; today: string; value: ReturnType<typeof admissionMetrics> } | undefined

function currentMetrics(data: Admissions, today: string) {
  if (!Object.isFrozen(data)) return admissionMetrics(data, today)
  if (lastMetrics?.data !== data || lastMetrics.today !== today) {
    lastMetrics = { data, today, value: admissionMetrics(data, today) }
  }
  return lastMetrics.value
}

export async function GET() {
  const today = getTodayDate()
  const [data, directory, feed, receipts] = await Promise.all([
    getCatalogData(), getUnifiedCatalogData(today), getProgramFeedIndex(), readProgrammeReceipts(),
  ])
  const revision = unifiedCatalogRevision(directory, feed.revision, today)
  const combined = combineProgramRecords(directory, feed.programs, today, revision)
  return Response.json({
    observedAt: new Date().toISOString(), revision, feedRevision: feed.revision, fedAt: feed.generatedAt,
    captured: feed.summary.capturedCount, publicPrograms: combined.items.length, universities: data.universities.length,
    ...currentMetrics(data, today), missingDegree: feed.summary.quality?.missing.degree ?? null,
    archived: feed.summary.quality?.archived ?? null, withdrawals: feed.summary.quality?.withdrawn ?? null,
    stall: feed.monitor ?? null, ...receipts,
  }, { headers: { 'Cache-Control': 'public, max-age=0, s-maxage=30', 'X-Robots-Tag': 'noindex, nofollow' } })
}
