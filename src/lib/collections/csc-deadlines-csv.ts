import { getCsc2027DeadlinesCollection } from '@/lib/collections/muse-collections'
import { getDeadlineUrgency } from '@/lib/data/deadline-urgency'
import { getTodayDate } from '@/lib/data/freshness'
import { getCatalogData } from '@/lib/data/load'
import { coverageLabel, providerLabel } from '@/lib/data/scholarship'
import { selectScholarshipCurrentCycle } from '@/lib/scholarship-catalog'
import { localizeScholarshipName } from '@/lib/scholarship-display-name'
import { siteUrl } from '@/lib/site'

export const CSC_DEADLINES_CSV_HEADERS = [
  'id',
  'title',
  'provider',
  'universities_count',
  'tuition_coverage',
  'stipend_cny_month',
  'deadline_iso',
  'urgency_state',
  'verified_at',
  'official_source_url',
  'application_url',
  'atlas_url',
] as const

// Keep the original column order and count for existing spreadsheet imports.
const EVIDENCE_HEADERS = [
  ...CSC_DEADLINES_CSV_HEADERS,
  'date_evidence',
  'schedule_note',
] as const

const FORMULA_INJECTION_RE = /^[=+\-@\t\r]/

export function csvEscape(value: string | number | null | undefined): string {
  if (value === null || value === undefined) return ''
  let str = String(value)
  if (FORMULA_INJECTION_RE.test(str)) {
    str = `'${str}`
  }
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`
  }
  return str
}

export async function buildCscDeadlinesCsv(today = getTodayDate(), withEvidence = false): Promise<string> {
  const [collection, data] = await Promise.all([
    getCsc2027DeadlinesCollection('en', today),
    getCatalogData(),
  ])

  const scholarshipsById = new Map(data.scholarships.map((s) => [s.id, s]))
  const sourcesById = new Map(data.sources.map((s) => [s.id, s]))
  const seenIds = new Set<string>()
  const rows: string[] = [(withEvidence ? EVIDENCE_HEADERS : CSC_DEADLINES_CSV_HEADERS).join(',')]

  const pushCsvRow = (fields: {
    id: string
    title: string
    provider: string
    universitiesCount: number
    tuitionCoverage: string
    stipendCnyMonth: number | null
    deadlineIso: string | null
    urgencyState: string
    verifiedAt: string
    officialSourceUrl: string | null
    applicationUrl: string | null
    atlasPath: string
    dateEvidence?: string
    scheduleNote?: string
  }) => {
    if (seenIds.has(fields.id)) return
    seenIds.add(fields.id)

    const atlasUrl = new URL(fields.atlasPath, siteUrl).toString()
    rows.push(
      [
        csvEscape(fields.id),
        csvEscape(fields.title),
        csvEscape(fields.provider),
        csvEscape(fields.universitiesCount),
        csvEscape(fields.tuitionCoverage),
        csvEscape(fields.stipendCnyMonth),
        csvEscape(fields.deadlineIso ?? ''),
        csvEscape(fields.urgencyState),
        csvEscape(fields.verifiedAt),
        csvEscape(fields.officialSourceUrl ?? ''),
        csvEscape(fields.applicationUrl ?? ''),
        csvEscape(atlasUrl),
        ...(withEvidence ? [
          csvEscape(fields.dateEvidence ?? 'catalog'),
          csvEscape(fields.scheduleNote ?? ''),
        ] : []),
      ].join(','),
    )
  }

  for (const row of collection.universityDeadlines) {
    pushCsvRow({
      id: row.id,
      title: `${row.universityName} — ${row.trackLabel}`,
      provider: `CSC University Track (Agency ${row.agencyNumber})`,
      universitiesCount: 1,
      tuitionCoverage: 'Full',
      stipendCnyMonth: row.stipendCnyPerMonth,
      deadlineIso: row.deadline,
      urgencyState: row.urgency.state,
      verifiedAt: row.verifiedAt,
      officialSourceUrl: row.officialSourceUrl,
      dateEvidence: row.hasDirectNotice ? 'notice' : 'portal',
      scheduleNote: row.checkedSourceNote,
      applicationUrl: row.officialSourceUrl,
      atlasPath: row.universityHref,
    })
  }

  for (const row of collection.trackedRows) {
    const raw = scholarshipsById.get(row.id)
    pushCsvRow({
      id: row.id,
      title: row.title,
      provider: row.providerLabel,
      universitiesCount: row.universitiesCount,
      tuitionCoverage: row.tuitionCoverage,
      stipendCnyMonth: raw?.coverage.stipendCnyPerMonth ?? null,
      deadlineIso: row.deadline,
      urgencyState: row.urgency.state,
      verifiedAt: row.verifiedAt,
      officialSourceUrl: row.officialSourceUrl,
      applicationUrl: row.applicationUrl,
      atlasPath: row.href,
    })
  }

  const allCscAndDated = data.scholarships
    .filter((s) => s.providerType === 'csc' || s.deadline !== null)
    .sort((a, b) => {
      const aHas = a.deadline ? 0 : 1
      const bHas = b.deadline ? 0 : 1
      if (aHas !== bHas) return aHas - bHas
      if (a.deadline && b.deadline) return a.deadline.localeCompare(b.deadline)
      return Number(b.providerType === 'csc') - Number(a.providerType === 'csc')
    })

  for (const item of allCscAndDated) {
    if (seenIds.has(item.id)) continue
    const cycle = selectScholarshipCurrentCycle(item, today)
    const urgency = getDeadlineUrgency(cycle.deadline, today, 'en')
    const officialSourceUrl =
      item.sourceIds
        .map((id) => sourcesById.get(id)?.url)
        .find((u): u is string => Boolean(u && u.startsWith('https://'))) ?? null

    pushCsvRow({
      id: item.id,
      title: localizeScholarshipName(item, 'en'),
      provider: providerLabel(item.providerType, 'en'),
      universitiesCount: item.universityIds.length,
      tuitionCoverage: coverageLabel(item.coverage.tuition, 'en'),
      stipendCnyMonth: item.coverage.stipendCnyPerMonth,
      deadlineIso: cycle.deadline,
      urgencyState: urgency.state,
      verifiedAt: item.verifiedAt,
      officialSourceUrl,
      applicationUrl: item.status === 'verified' ? item.applicationUrl : null,
      atlasPath: `/en/scholarships/${item.slug}`,
    })
  }

  return `${rows.join('\r\n')}\r\n`
}
