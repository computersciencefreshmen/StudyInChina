import { EXPECTED_ENRICHED_COUNT } from './official-program-detail-coverage'
import { describe, expect, it, vi } from 'vitest'

vi.mock('server-only', () => ({}))
vi.mock('next/server', async (importOriginal) => {
  const actual = await importOriginal<typeof import('next/server')>()
  return { ...actual, connection: vi.fn(async () => undefined) }
})

import { getUnifiedCatalogData } from '@/lib/data/load'
import { parseScholarshipCatalogFilters, queryScholarshipCatalog } from '@/lib/scholarship-catalog'
import { buildStudentMatches, type StudentProfile } from '@/lib/student-matching'
import { expandedStudentMatchCatalog } from '@/lib/student-matching-data'
import { runCatalogIntegrityAudit } from '../../scripts/quality/audit-catalog-integrity'

const TODAY = '2026-12-20'
const WARM_MEDIAN_CEILING_MS = 150

function benchmarkMs(fn: () => void, warmup = 3, iterations = 15): {
  minMs: number
  medianMs: number
  p95Ms: number
  maxMs: number
} {
  for (let i = 0; i < warmup; i += 1) fn()
  const samples: number[] = []
  for (let i = 0; i < iterations; i += 1) {
    const start = performance.now()
    fn()
    samples.push(performance.now() - start)
  }
  samples.sort((a, b) => a - b)
  const medianMs = samples[Math.floor(samples.length / 2)] ?? 0
  const p95Ms = samples[Math.min(samples.length - 1, Math.floor(samples.length * 0.95))] ?? 0
  return {
    minMs: Number((samples[0] ?? 0).toFixed(2)),
    medianMs: Number(medianMs.toFixed(2)),
    p95Ms: Number(p95Ms.toFixed(2)),
    maxMs: Number((samples[samples.length - 1] ?? 0).toFixed(2)),
  }
}

describe('Catalog architecture & referential integrity gates', () => {
  it('passes 100% referential integrity across Wave A–C expansions', async () => {
    const report = await runCatalogIntegrityAudit({ today: TODAY })

    for (const check of report.checks) {
      expect(check.details, `${check.name}: ${check.summary}`).toEqual([])
      expect(check.passed, check.name).toBe(true)
    }
    expect(report.passed).toBe(true)
    expect(report.metrics).toMatchObject({
      mergedScholarships: 1207,
      unifiedUniversities: 296,
      uncoveredUniversities: 0,
      invalidScholarshipUniRefs: 0,
      citiesTotal: 65,
      citiesWithRealityChecks: 65,
      citiesWithSummaries: 65,
      rawUniversities: 305,
      universitiesMissingSummaries: 0,
      enrichedProgramDetails: EXPECTED_ENRICHED_COUNT,
      countryGuides: 105,
      placeholderContactHits: 0,
    })
    expect(report.metrics.universitiesWithRealityChecks).toBe(305)
    expect(report.metrics.universityTierTags).toBeGreaterThanOrEqual(154)
    expect(report.metrics.universityRankingSupplements).toBeGreaterThanOrEqual(185)
    expect(report.metrics.csc2027Deadlines).toBeGreaterThanOrEqual(274)
    expect(report.metrics.mbbs2027Records).toBeGreaterThanOrEqual(43)
  }, 20_000)

  it('meets warm queryScholarshipCatalog latency ceiling (< 150ms median)', async () => {
    const data = await getUnifiedCatalogData(TODAY)
    const defaultFilters = parseScholarshipCatalogFilters({})
    const filteredParams = parseScholarshipCatalogFilters({ funding: 'full-tuition', qsRankMax: '200' })

    let lastTotal = 0
    const defaultStats = benchmarkMs(() => {
      lastTotal = queryScholarshipCatalog(data, defaultFilters, TODAY).total
    })
    const filteredStats = benchmarkMs(() => {
      queryScholarshipCatalog(data, filteredParams, TODAY)
    })

    console.info(
      `[perf] queryScholarshipCatalog (1100 awards): default median=${defaultStats.medianMs}ms p95=${defaultStats.p95Ms}ms (min=${defaultStats.minMs}ms max=${defaultStats.maxMs}ms); filtered median=${filteredStats.medianMs}ms p95=${filteredStats.p95Ms}ms`,
    )

    expect(lastTotal).toBe(1207)
    expect(defaultStats.medianMs).toBeLessThan(WARM_MEDIAN_CEILING_MS)
    expect(filteredStats.medianMs).toBeLessThan(WARM_MEDIAN_CEILING_MS)
  })

  it('meets warm buildStudentMatches latency ceiling (< 150ms median)', async () => {
    const data = await getUnifiedCatalogData(TODAY)
    const rows = expandedStudentMatchCatalog(data, [], 'en', TODAY)
    const profile: StudentProfile = {
      education: 'bachelor',
      language: 'english',
      budget: '80000',
      intake: '2027-autumn',
      degree: 'master',
      field: 'computer-science',
      focusKeywords: ['computer', 'engineering'],
      applicantTier: 'strong',
    }

    let matchCount = 0
    const matchStats = benchmarkMs(() => {
      matchCount = buildStudentMatches(profile, rows).matches.length
    })

    console.info(
      `[perf] buildStudentMatches (${rows.length} rows): median=${matchStats.medianMs}ms p95=${matchStats.p95Ms}ms (min=${matchStats.minMs}ms max=${matchStats.maxMs}ms)`,
    )

    expect(rows.length).toBeGreaterThan(500)
    expect(matchCount).toBeGreaterThan(0)
    expect(matchStats.medianMs).toBeLessThan(WARM_MEDIAN_CEILING_MS)
  })
})
