import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

import citiesData from '../../content/data/cities.json'
import programsData from '../../content/data/programs.json'
import universitiesData from '../../content/data/universities.json'
import { launchLocales } from '../../src/i18n/config'
import { CSC_2027_UNIVERSITY_DEADLINES } from '../../src/lib/collections/csc-2027-university-deadlines'
import { MBBS_2027_OFFICIAL_RECORDS } from '../../src/lib/collections/mbbs-2027-official'
import { ALL_COUNTRY_SLUGS, getSeaCountryProfile } from '../../src/lib/countries/sea-tracks'
import { CITY_SUMMARIES, getCitySummary } from '../../src/lib/data/city-enrichment'
import { getUnifiedCatalogData } from '../../src/lib/data/load'
import { ENRICHED_PROGRAM_DETAILS, EXPECTED_ENRICHED_COUNT } from '../../src/lib/data/program-detail-enrichment'
import { effectiveUniversityRankings } from '../../src/lib/data/rankings'
import { CITY_REALITY_CHECKS, UNIVERSITY_REALITY_CHECKS } from '../../src/lib/data/reality-checks'
import { EXPANDED_SCHOLARSHIPS, getMergedCatalogScholarships } from '../../src/lib/data/scholarship-expanded-catalog'
import { UNIVERSITY_SUMMARIES, getUniversitySummary } from '../../src/lib/data/university-enrichment'
import { UNIVERSITY_RANKINGS_SUPPLEMENT, UNIVERSITY_TIER_TAGS } from '../../src/lib/data/university-rankings-supplement'
import type { City, LocalizedText, Program, University } from '../../src/lib/data/types'

const LAUNCH_LOCALES = [...launchLocales]
const FORBIDDEN_VENDOR_RE = /minimax|\bm4\b/iu
const FORBIDDEN_UPPER_M4_RE = /M4/
const PLACEHOLDER_CONTACT_RE = /555-019|9123\s*4567/

export interface IntegrityCheckResult {
  name: string
  passed: boolean
  summary: string
  details: string[]
}

export interface CatalogIntegrityReport {
  today: string
  passed: boolean
  metrics: {
    mergedScholarships: number
    unifiedUniversities: number
    uncoveredUniversities: number
    invalidScholarshipUniRefs: number
    citiesTotal: number
    citiesWithRealityChecks: number
    citiesWithSummaries: number
    rawUniversities: number
    universitiesWithRealityChecks: number
    universitiesMissingSummaries: number
    universityTierTags: number
    universityRankingSupplements: number
    universitiesWithEffectiveRankings: number
    csc2027Deadlines: number
    mbbs2027Records: number
    enrichedProgramDetails: number
    countryGuides: number
    placeholderContactHits: number
  }
  checks: IntegrityCheckResult[]
}

function hasAllSixLocales(value: LocalizedText | undefined | null): boolean {
  return Boolean(value) && LAUNCH_LOCALES.every((locale) => (value?.[locale]?.trim().length ?? 0) > 0)
}

function realityCheckHasAllLocales(entry: unknown): boolean {
  const walk = (node: unknown): boolean => {
    if (!node || typeof node !== 'object') return true
    const record = node as Record<string, unknown>
    if ('en' in record && 'zh' in record) {
      return LAUNCH_LOCALES.every(
        (locale) => typeof record[locale] === 'string' && (record[locale] as string).trim().length > 0,
      )
    }
    return Object.values(record).every(walk)
  }
  return walk(entry)
}

function hasBilingualText(value: LocalizedText | undefined): boolean {
  return Boolean(value?.en?.trim() && value?.zh?.trim())
}

function walkSourceFiles(dir: string, exts: readonly string[]): string[] {
  const files: string[] = []
  for (const entry of readdirSync(dir)) {
    const abs = join(dir, entry)
    const stats = statSync(abs)
    if (stats.isDirectory()) {
      files.push(...walkSourceFiles(abs, exts))
    } else if (exts.some((ext) => abs.endsWith(ext))) {
      files.push(abs)
    }
  }
  return files
}

function hasForbiddenVendorToken(serialized: string): boolean {
  return FORBIDDEN_VENDOR_RE.test(serialized) || FORBIDDEN_UPPER_M4_RE.test(serialized)
}

export async function runCatalogIntegrityAudit(
  options: { today?: string; repoRoot?: string } = {},
): Promise<CatalogIntegrityReport> {
  const today = options.today ?? '2026-12-20'
  const repoRoot = resolve(options.repoRoot ?? process.cwd())

  const cities = citiesData as City[]
  const universities = universitiesData as University[]
  const programs = programsData as Program[]
  const rawUniversityIds = new Set(universities.map((university) => university.id))
  const rawUniversitySlugs = new Set(universities.map((university) => university.slug))
  const rawProgramSlugs = new Set(programs.map((program) => program.slug))

  const unified = await getUnifiedCatalogData(today)
  const mergedScholarships = getMergedCatalogScholarships(unified.scholarships)

  // 1. Merged scholarships integrity
  const scholarshipIds = new Set<string>()
  const scholarshipSlugs = new Set<string>()
  const dupScholarshipIds: string[] = []
  const dupScholarshipSlugs: string[] = []
  const invalidScholarshipUniRefs: string[] = []
  const coveredUniIds = new Set<string>()

  for (const scholarship of mergedScholarships) {
    if (scholarshipIds.has(scholarship.id)) dupScholarshipIds.push(scholarship.id)
    scholarshipIds.add(scholarship.id)
    if (scholarshipSlugs.has(scholarship.slug)) dupScholarshipSlugs.push(scholarship.slug)
    scholarshipSlugs.add(scholarship.slug)
    for (const universityId of scholarship.universityIds) {
      coveredUniIds.add(universityId)
      if (!rawUniversityIds.has(universityId)) {
        invalidScholarshipUniRefs.push(`${scholarship.id}->${universityId}`)
      }
    }
  }

  const uncoveredUniversities = unified.universities
    .filter((university) => !coveredUniIds.has(university.id))
    .map((university) => university.slug)

  const scholarshipErrors: string[] = []
  if (mergedScholarships.length !== 1207) scholarshipErrors.push(`Expected 1207 merged scholarships, got ${mergedScholarships.length}`)
  if (unified.universities.length !== 296) scholarshipErrors.push(`Expected 296 unified universities, got ${unified.universities.length}`)
  if (uncoveredUniversities.length > 0) scholarshipErrors.push(`Uncovered universities: ${uncoveredUniversities.join(', ')}`)
  if (dupScholarshipIds.length > 0) scholarshipErrors.push(`Duplicate IDs: ${dupScholarshipIds.join(', ')}`)
  if (dupScholarshipSlugs.length > 0) scholarshipErrors.push(`Duplicate slugs: ${dupScholarshipSlugs.join(', ')}`)
  if (invalidScholarshipUniRefs.length > 0) scholarshipErrors.push(`Unknown universityIds: ${invalidScholarshipUniRefs.slice(0, 10).join(', ')}`)
  if (hasForbiddenVendorToken(JSON.stringify(EXPANDED_SCHOLARSHIPS))) scholarshipErrors.push('Forbidden vendor token in EXPANDED_SCHOLARSHIPS')

  // 2. Cities 65/65 6-locale reality checks & summaries
  const cityErrors: string[] = []
  let citiesWithRealityChecks = 0
  let citiesWithSummaries = 0
  if (cities.length !== 65) cityErrors.push(`Expected 65 cities, got ${cities.length}`)
  for (const city of cities) {
    const rc = CITY_REALITY_CHECKS[city.slug]
    if (rc && realityCheckHasAllLocales(rc)) citiesWithRealityChecks += 1
    else cityErrors.push(`Missing/incomplete city reality check: ${city.slug}`)

    const summary = CITY_SUMMARIES[city.slug]
    const resolvedSummary = getCitySummary(city.slug, city.overview)
    if (hasAllSixLocales(summary) && hasAllSixLocales(resolvedSummary)) citiesWithSummaries += 1
    else cityErrors.push(`Missing/incomplete city summary: ${city.slug}`)
  }

  // 3. Universities: 305/305 reality checks, 0/305 missing summaries, 154+ tier tags, 143+ ranked schools
  const universityErrors: string[] = []
  let universitiesWithRealityChecks = 0
  for (const [slug, rc] of Object.entries(UNIVERSITY_REALITY_CHECKS)) {
    if (!rawUniversitySlugs.has(slug)) {
      universityErrors.push(`Unknown university reality check slug: ${slug}`)
    } else if (!realityCheckHasAllLocales(rc)) {
      universityErrors.push(`Incomplete 6-locale university reality check: ${slug}`)
    } else {
      universitiesWithRealityChecks += 1
    }
  }
  if (universitiesWithRealityChecks !== universities.length) {
    universityErrors.push(`Expected ${universities.length} university reality checks (100%), got ${universitiesWithRealityChecks}`)
  }

  const missingSummaries = universities
    .filter((university) => {
      const resolved = getUniversitySummary(university.slug, university.summary)
      return !resolved || (resolved.en?.trim().length ?? 0) < 60
    })
    .map((university) => university.slug)
  if (missingSummaries.length > 0) {
    universityErrors.push(`Missing usable university summaries (${missingSummaries.length}/${universities.length}): ${missingSummaries.slice(0, 10).join(', ')}`)
  }
  for (const [slug, summary] of Object.entries(UNIVERSITY_SUMMARIES)) {
    if (!rawUniversitySlugs.has(slug)) universityErrors.push(`Unknown UNIVERSITY_SUMMARIES slug: ${slug}`)
    if (!hasAllSixLocales(summary)) universityErrors.push(`Incomplete 6-locale UNIVERSITY_SUMMARIES: ${slug}`)
  }

  const tierTagSlugs = Object.keys(UNIVERSITY_TIER_TAGS)
  for (const slug of tierTagSlugs) {
    if (!rawUniversitySlugs.has(slug)) universityErrors.push(`Unknown tier tag slug: ${slug}`)
  }
  if (tierTagSlugs.length < 154) {
    universityErrors.push(`Expected >= 154 tier tags, got ${tierTagSlugs.length}`)
  }

  const rankingSupplementSlugs = Object.keys(UNIVERSITY_RANKINGS_SUPPLEMENT)
  for (const slug of rankingSupplementSlugs) {
    if (!rawUniversitySlugs.has(slug)) universityErrors.push(`Unknown ranking supplement slug: ${slug}`)
  }
  if (rankingSupplementSlugs.length < 143) {
    universityErrors.push(`Expected >= 143 supplemented ranked schools, got ${rankingSupplementSlugs.length}`)
  }
  const universitiesWithEffectiveRankings = universities.filter(
    (university) => effectiveUniversityRankings(university).length > 0,
  ).length

  // 4. CSC 2027 deadlines: 274+ tracks, 0 dup IDs, real university slugs
  const cscErrors: string[] = []
  const cscIds = new Set<string>()
  if (CSC_2027_UNIVERSITY_DEADLINES.length < 274) {
    cscErrors.push(`Expected >= 274 CSC 2027 deadline tracks, got ${CSC_2027_UNIVERSITY_DEADLINES.length}`)
  }
  for (const row of CSC_2027_UNIVERSITY_DEADLINES) {
    if (cscIds.has(row.id)) cscErrors.push(`Duplicate CSC deadline ID: ${row.id}`)
    cscIds.add(row.id)
    if (!rawUniversitySlugs.has(row.universitySlug)) cscErrors.push(`Unknown CSC universitySlug: ${row.id}->${row.universitySlug}`)
    if (!row.officialSourceUrl.startsWith('https://')) cscErrors.push(`Non-HTTPS CSC URL: ${row.id}`)
  }

  // 5. MOE MBBS records: 43+ schools, 0 dup IDs/slugs, real university slugs
  const mbbsErrors: string[] = []
  const mbbsIds = new Set<string>()
  const mbbsSlugs = new Set<string>()
  if (MBBS_2027_OFFICIAL_RECORDS.length < 43) {
    mbbsErrors.push(`Expected >= 43 MOE MBBS records, got ${MBBS_2027_OFFICIAL_RECORDS.length}`)
  }
  for (const row of MBBS_2027_OFFICIAL_RECORDS) {
    if (mbbsIds.has(row.id)) mbbsErrors.push(`Duplicate MBBS ID: ${row.id}`)
    mbbsIds.add(row.id)
    if (mbbsSlugs.has(row.universitySlug)) mbbsErrors.push(`Duplicate MBBS universitySlug: ${row.universitySlug}`)
    mbbsSlugs.add(row.universitySlug)
    if (!rawUniversitySlugs.has(row.universitySlug)) mbbsErrors.push(`Unknown MBBS universitySlug: ${row.id}->${row.universitySlug}`)
  }

  // 6. Enriched Program Details: all slugs in programs.json, bilingual non-empty
  const programErrors: string[] = []
  const enrichedEntries = Object.entries(ENRICHED_PROGRAM_DETAILS)
  if (enrichedEntries.length !== EXPECTED_ENRICHED_COUNT) {
    programErrors.push(`Expected ${EXPECTED_ENRICHED_COUNT} enriched program details, got ${enrichedEntries.length}`)
  }
  for (const [slug, details] of enrichedEntries) {
    if (!rawProgramSlugs.has(slug)) programErrors.push(`Unknown enriched program slug: ${slug}`)
    if (!hasBilingualText(details.faculty)) programErrors.push(`Missing bilingual faculty: ${slug}`)
    if (!hasBilingualText(details.overview)) programErrors.push(`Missing bilingual overview: ${slug}`)
    if (details.curriculumHighlights.length === 0 || !details.curriculumHighlights.every(hasBilingualText)) {
      programErrors.push(`Incomplete curriculumHighlights: ${slug}`)
    }
    if (details.eligibility.length === 0 || !details.eligibility.every(hasBilingualText)) {
      programErrors.push(`Incomplete eligibility: ${slug}`)
    }
    if (details.applicationMaterials.length === 0 || !details.applicationMaterials.every(hasBilingualText)) {
      programErrors.push(`Incomplete applicationMaterials: ${slug}`)
    }
  }

  // 7. Source country guides: 75 countries, all resolving via getSeaCountryProfile
  const countryErrors: string[] = []
  const uniqueCountries = new Set(ALL_COUNTRY_SLUGS)
  if (ALL_COUNTRY_SLUGS.length !== 105 || uniqueCountries.size !== 105) {
    countryErrors.push(`Expected 105 unique country slugs, got ${ALL_COUNTRY_SLUGS.length}`)
  }
  for (const slug of ALL_COUNTRY_SLUGS) {
    const profile = getSeaCountryProfile(slug)
    if (profile.slug !== slug) countryErrors.push(`Profile slug mismatch: ${slug}`)
    if (profile.faqs.length === 0) countryErrors.push(`Empty FAQs for country: ${slug}`)
    if (profile.officialSources.length === 0) countryErrors.push(`Empty officialSources for country: ${slug}`)
    if (hasForbiddenVendorToken(JSON.stringify(profile))) countryErrors.push(`Forbidden vendor token in country profile: ${slug}`)
  }

  // 8. Zero placeholder contacts (555-019, 9123 4567) across src/
  const contactErrors: string[] = []
  const srcFiles = walkSourceFiles(join(repoRoot, 'src'), ['.ts', '.tsx', '.mjs'])
  for (const absPath of srcFiles) {
    const text = readFileSync(absPath, 'utf8')
    if (PLACEHOLDER_CONTACT_RE.test(text)) {
      contactErrors.push(`Placeholder contact found in ${absPath.replace(repoRoot, '')}`)
    }
  }

  const checks: IntegrityCheckResult[] = [
    {
      name: 'scholarships',
      passed: scholarshipErrors.length === 0,
      summary: `${mergedScholarships.length} merged, ${unified.universities.length - uncoveredUniversities.length}/${unified.universities.length} unis covered, 0 dup IDs/slugs, ${invalidScholarshipUniRefs.length} bad uni refs`,
      details: scholarshipErrors,
    },
    {
      name: 'cities',
      passed: cityErrors.length === 0,
      summary: `${citiesWithRealityChecks}/${cities.length} 6-locale reality checks, ${citiesWithSummaries}/${cities.length} 6-locale summaries`,
      details: cityErrors,
    },
    {
      name: 'universities',
      passed: universityErrors.length === 0,
      summary: `${universitiesWithRealityChecks} 6-locale reality checks, ${missingSummaries.length}/${universities.length} missing summaries, ${tierTagSlugs.length} tier tags, ${rankingSupplementSlugs.length} ranking supplements (${universitiesWithEffectiveRankings} ranked total)`,
      details: universityErrors,
    },
    {
      name: 'csc-2027-deadlines',
      passed: cscErrors.length === 0,
      summary: `${CSC_2027_UNIVERSITY_DEADLINES.length} tracks, 0 dup IDs, all slugs verified`,
      details: cscErrors,
    },
    {
      name: 'moe-mbbs-2027',
      passed: mbbsErrors.length === 0,
      summary: `${MBBS_2027_OFFICIAL_RECORDS.length} schools, 0 dup IDs/slugs, all slugs verified`,
      details: mbbsErrors,
    },
    {
      name: 'enriched-program-details',
      passed: programErrors.length === 0,
      summary: `${enrichedEntries.length} program slugs verified bilingual in programs.json`,
      details: programErrors,
    },
    {
      name: 'country-guides',
      passed: countryErrors.length === 0,
      summary: `${ALL_COUNTRY_SLUGS.length} country profiles resolved cleanly`,
      details: countryErrors,
    },
    {
      name: 'placeholder-contacts',
      passed: contactErrors.length === 0,
      summary: `${contactErrors.length} placeholder contact hits across ${srcFiles.length} src files`,
      details: contactErrors,
    },
  ]

  return {
    today,
    passed: checks.every((check) => check.passed),
    metrics: {
      mergedScholarships: mergedScholarships.length,
      unifiedUniversities: unified.universities.length,
      uncoveredUniversities: uncoveredUniversities.length,
      invalidScholarshipUniRefs: invalidScholarshipUniRefs.length,
      citiesTotal: cities.length,
      citiesWithRealityChecks,
      citiesWithSummaries,
      rawUniversities: universities.length,
      universitiesWithRealityChecks,
      universitiesMissingSummaries: missingSummaries.length,
      universityTierTags: tierTagSlugs.length,
      universityRankingSupplements: rankingSupplementSlugs.length,
      universitiesWithEffectiveRankings,
      csc2027Deadlines: CSC_2027_UNIVERSITY_DEADLINES.length,
      mbbs2027Records: MBBS_2027_OFFICIAL_RECORDS.length,
      enrichedProgramDetails: enrichedEntries.length,
      countryGuides: ALL_COUNTRY_SLUGS.length,
      placeholderContactHits: contactErrors.length,
    },
    checks,
  }
}

export async function runAuditCli(): Promise<number> {
  const report = await runCatalogIntegrityAudit()
  for (const check of report.checks) {
    const badge = check.passed ? 'PASS' : 'FAIL'
    process.stdout.write(`[${badge}] ${check.name}: ${check.summary}\n`)
    for (const detail of check.details) {
      process.stdout.write(`  - ${detail}\n`)
    }
  }
  process.stdout.write(`Overall catalog integrity: ${report.passed ? 'PASS' : 'FAIL'}\n`)
  return report.passed ? 0 : 1
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  runAuditCli().then(
    (code) => {
      process.exitCode = code
    },
    (error: unknown) => {
      process.stderr.write(`Catalog integrity audit failed: ${error instanceof Error ? error.stack ?? error.message : String(error)}\n`)
      process.exitCode = 1
    },
  )
}
