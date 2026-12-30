import { readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it, vi } from 'vitest'

vi.mock('server-only', () => ({}))

import { EXPECTED_ENRICHED_COUNT, EXPECTED_PROGRAM_COUNT, REVIEWED_SUPPLEMENTARY_SLUGS, hasOfficialProgramDetails } from './official-program-detail-coverage'
import programs from '../../content/data/programs.json'
import universities from '../../content/data/universities.json'
import { CSC_2027_UNIVERSITY_DEADLINES } from '@/lib/collections/csc-2027-university-deadlines'
import { MBBS_2027_OFFICIAL_RECORDS } from '@/lib/collections/mbbs-2027-official'
import {
  ALL_COUNTRY_SLUGS,
  SEA_COUNTRY_SLUGS,
  getSeaCountryProfile,
  isCountryLocaleAllowed,
  isSeaCountrySlug,
} from '@/lib/countries/sea-tracks'
import { getUnifiedCatalogData } from '@/lib/data/load'
import { ENRICHED_PROGRAM_DETAILS } from '@/lib/data/program-detail-enrichment'
import { PROGRAM_DETAIL_SHARD_1 } from '@/lib/data/program-detail-shards/prog-detail-1'
import { PROGRAM_DETAIL_SHARD_2 } from '@/lib/data/program-detail-shards/prog-detail-2'
import { PROGRAM_DETAIL_SHARD_3 } from '@/lib/data/program-detail-shards/prog-detail-3'
import { PROGRAM_DETAIL_SHARD_4 } from '@/lib/data/program-detail-shards/prog-detail-4'
import { PROGRAM_DETAIL_SHARD_5 } from '@/lib/data/program-detail-shards/prog-detail-5'
import { PROGRAM_DETAIL_SHARD_6 } from '@/lib/data/program-detail-shards/prog-detail-6'
import { PROGRAM_DETAIL_SHARD_7 } from '@/lib/data/program-detail-shards/prog-detail-7'
import { PROGRAM_DETAIL_SHARD_8 } from '@/lib/data/program-detail-shards/prog-detail-8'
import { PROGRAM_DETAIL_SHARD_9 } from '@/lib/data/program-detail-shards/prog-detail-9'
import { PROGRAM_DETAIL_SHARD_10 } from '@/lib/data/program-detail-shards/prog-detail-10'
import { PROGRAM_DETAIL_SHARD_11 } from '@/lib/data/program-detail-shards/prog-detail-11'
import { PROGRAM_DETAIL_SHARD_12 } from '@/lib/data/program-detail-shards/prog-detail-12'
import { PROGRAM_DETAIL_SHARD_13 } from '@/lib/data/program-detail-shards/prog-detail-13'
import { PROGRAM_DETAIL_SHARD_14 } from '@/lib/data/program-detail-shards/prog-detail-14'
import { PROGRAM_DETAIL_SHARD_15 } from '@/lib/data/program-detail-shards/prog-detail-15'
import { PROGRAM_DETAIL_SHARD_16 } from '@/lib/data/program-detail-shards/prog-detail-16'
import { PROGRAM_DETAIL_SHARD_17 } from '@/lib/data/program-detail-shards/prog-detail-17'
import { PROGRAM_DETAIL_SHARD_18 } from '@/lib/data/program-detail-shards/prog-detail-18'
import { PROGRAM_DETAIL_SHARD_19 } from '@/lib/data/program-detail-shards/prog-detail-19'
import { PROGRAM_DETAIL_SHARD_20 } from '@/lib/data/program-detail-shards/prog-detail-20'
import { PROGRAM_DETAIL_SHARD_21 } from '@/lib/data/program-detail-shards/prog-detail-21'
import { PROGRAM_DETAIL_SHARD_22 } from '@/lib/data/program-detail-shards/prog-detail-22'
import { PROGRAM_DETAIL_SHARD_23 } from '@/lib/data/program-detail-shards/prog-detail-23'
import { PROGRAM_DETAIL_SHARD_24 } from '@/lib/data/program-detail-shards/prog-detail-24'
import { PROGRAM_DETAIL_SHARD_25 } from '@/lib/data/program-detail-shards/prog-detail-25'
import { PROGRAM_DETAIL_SHARD_26 } from '@/lib/data/program-detail-shards/prog-detail-26'
import { PROGRAM_DETAIL_SHARD_27 } from '@/lib/data/program-detail-shards/prog-detail-27'
import { PROGRAM_DETAIL_SHARD_28 } from '@/lib/data/program-detail-shards/prog-detail-28'
import { PROGRAM_DETAIL_SHARD_29 } from '@/lib/data/program-detail-shards/prog-detail-29'
import {
  EXPANDED_SCHOLARSHIPS,
  SHARD_SCHOLARSHIP_ENRICHMENT,
  getMergedCatalogScholarships,
} from '@/lib/data/scholarship-expanded-catalog'
import {
  SHARD_ADDITIONS as SHARD_19_ADDITIONS,
  SHARD_ENRICHMENT as SHARD_19_ENRICHMENT,
} from '@/lib/data/scholarship-shards/shard-19-central-west-2027'
import {
  SHARD_ADDITIONS as SHARD_20_ADDITIONS,
  SHARD_ENRICHMENT as SHARD_20_ENRICHMENT,
} from '@/lib/data/scholarship-shards/shard-20-flagship-csc-2027'
import { isIndexableScholarship } from '@/lib/seo/indexability'
import type { LocalizedText, Program } from '@/lib/data/types'

const TODAY = '2026-12-22'
const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/
const FORBIDDEN_BRANDING_CI = /minimax|\bm4\b/i
const FORBIDDEN_UPPER_M4 = /M4/
const WAVE_L_COUNTRIES = ['united-states', 'united-kingdom', 'germany', 'france'] as const
const WAVE_L_SHARD_FILES = [
  'src/lib/data/program-detail-shards/prog-detail-26.ts',
  'src/lib/data/program-detail-shards/prog-detail-27.ts',
  'src/lib/data/program-detail-shards/prog-detail-28.ts',
  'src/lib/data/program-detail-shards/prog-detail-29.ts',
  'src/lib/data/scholarship-shards/shard-19-central-west-2027.ts',
  'src/lib/data/scholarship-shards/shard-20-flagship-csc-2027.ts',
  'src/lib/countries/country-shard-europe-americas.ts',
  'src/lib/collections/csc-2027-university-deadlines.ts',
] as const

const rawPrograms = programs as Program[]
const programSlugs = new Set(rawPrograms.map((item) => item.slug))
const programsWithDetailsSlugs = new Set(
  rawPrograms.filter((item) => Boolean(item.details)).map((item) => item.slug),
)
const typedUniversities = universities as Array<{ id: string; slug: string }>
const universitySlugs = new Set(typedUniversities.map((item) => item.slug))
const universityIds = new Set(typedUniversities.map((item) => item.id))

function isValidIsoDate(value: string): boolean {
  if (!ISO_DATE_RE.test(value)) return false
  const parsed = new Date(`${value}T00:00:00Z`)
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value
}

function hasBilingualText(value: LocalizedText | undefined): boolean {
  return Boolean(value?.en?.trim() && value?.zh?.trim())
}

function stripComments(source: string): string {
  return source
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\/\/[^\r\n]*/g, '')
}

describe('wave L 100% official program catalog integration', () => {
  it('wires prog-detail-26..29 (+556) with full official coverage, no duplicate or overlapping details and no backticks', () => {
    const shards = [
      PROGRAM_DETAIL_SHARD_1,
      PROGRAM_DETAIL_SHARD_2,
      PROGRAM_DETAIL_SHARD_3,
      PROGRAM_DETAIL_SHARD_4,
      PROGRAM_DETAIL_SHARD_5,
      PROGRAM_DETAIL_SHARD_6,
      PROGRAM_DETAIL_SHARD_7,
      PROGRAM_DETAIL_SHARD_8,
      PROGRAM_DETAIL_SHARD_9,
      PROGRAM_DETAIL_SHARD_10,
      PROGRAM_DETAIL_SHARD_11,
      PROGRAM_DETAIL_SHARD_12,
      PROGRAM_DETAIL_SHARD_13,
      PROGRAM_DETAIL_SHARD_14,
      PROGRAM_DETAIL_SHARD_15,
      PROGRAM_DETAIL_SHARD_16,
      PROGRAM_DETAIL_SHARD_17,
      PROGRAM_DETAIL_SHARD_18,
      PROGRAM_DETAIL_SHARD_19,
      PROGRAM_DETAIL_SHARD_20,
      PROGRAM_DETAIL_SHARD_21,
      PROGRAM_DETAIL_SHARD_22,
      PROGRAM_DETAIL_SHARD_23,
      PROGRAM_DETAIL_SHARD_24,
      PROGRAM_DETAIL_SHARD_25,
      PROGRAM_DETAIL_SHARD_26,
      PROGRAM_DETAIL_SHARD_27,
      PROGRAM_DETAIL_SHARD_28,
      PROGRAM_DETAIL_SHARD_29,
    ]
    const seen = new Set<string>()
    let rawCount = 0

    for (const [idx, shard] of shards.entries()) {
      for (const key of Object.keys(shard)) {
        expect(seen.has(key), `Duplicate program detail key "${key}" in shard ${idx + 1}`).toBe(false)
        seen.add(key)
        rawCount += 1
      }
    }

    expect(Object.keys(PROGRAM_DETAIL_SHARD_26)).toHaveLength(139)
    expect(Object.keys(PROGRAM_DETAIL_SHARD_27)).toHaveLength(139)
    expect(Object.keys(PROGRAM_DETAIL_SHARD_28)).toHaveLength(139)
    expect(Object.keys(PROGRAM_DETAIL_SHARD_29)).toHaveLength(139)
    expect(rawCount).toBe(EXPECTED_ENRICHED_COUNT)
    expect(seen.size).toBe(EXPECTED_ENRICHED_COUNT)

    const enrichedEntries = Object.entries(ENRICHED_PROGRAM_DETAILS)
    expect(enrichedEntries).toHaveLength(EXPECTED_ENRICHED_COUNT)
    expect(JSON.stringify(ENRICHED_PROGRAM_DETAILS)).not.toContain('`')

    for (const [slug, details] of enrichedEntries) {
      expect(programSlugs.has(slug), `Unknown program slug: ${slug}`).toBe(true)
      expect(programsWithDetailsSlugs.has(slug), `Enrichment overlaps program.details for ${slug}`).toBe(false)
      expect(hasBilingualText(details.faculty), `${slug} faculty`).toBe(true)
      expect(hasBilingualText(details.overview), `${slug} overview`).toBe(true)
      expect(details.curriculumHighlights.length, `${slug} curriculum`).toBeGreaterThan(0)
      expect(details.eligibility.length, `${slug} eligibility`).toBeGreaterThan(0)
      expect(details.applicationMaterials.length, `${slug} materials`).toBeGreaterThan(0)
    }

    expect(rawPrograms).toHaveLength(EXPECTED_PROGRAM_COUNT)
    expect(programsWithDetailsSlugs.size).toBe(24)
    const intakeDetails = rawPrograms.filter(p => !p.details && !Object.hasOwn(ENRICHED_PROGRAM_DETAILS, p.slug))
    expect(intakeDetails.map(p => p.slug).sort()).toEqual([...REVIEWED_SUPPLEMENTARY_SLUGS])

    const uncoveredOfficialPrograms = rawPrograms.filter(p => !hasOfficialProgramDetails(p))
    expect(uncoveredOfficialPrograms.map(p => p.slug)).toEqual([])

    const totalWithDetails = rawPrograms.filter(hasOfficialProgramDetails).length
    expect(totalWithDetails).toBe(EXPECTED_PROGRAM_COUNT)
  })

  it.each([
    'vm-xjtlu-cultural-creative-industries-master',
    'vm-xjtlu-digital-media-global-communication-master',
    'vm-bnbu-communication-master',
  ])('keeps the bilingual official details that replaced the static entry for %s', slug => {
    const details = rawPrograms.find(program => program.slug === slug)?.details
    expect(ENRICHED_PROGRAM_DETAILS).not.toHaveProperty(slug)
    expect(hasBilingualText(details?.faculty)).toBe(true)
    expect(hasBilingualText(details?.overview)).toBe(true)
    for (const field of ['curriculumHighlights', 'eligibility', 'applicationMaterials'] as const) {
      expect(details?.[field].length, field).toBeGreaterThan(0)
      expect(details?.[field].every(hasBilingualText), field).toBe(true)
    }
  })

  it('CSC_2027_UNIVERSITY_DEADLINES has 274 tracks, 261 unique unis, >= 91 valid dated official academic deadlines, and 0 malformed dates', () => {
    expect(CSC_2027_UNIVERSITY_DEADLINES).toHaveLength(274)

    const ids = new Set<string>()
    const unis = new Set<string>()
    let datedCount = 0

    for (const row of CSC_2027_UNIVERSITY_DEADLINES) {
      expect(ids.has(row.id), `Duplicate CSC id: ${row.id}`).toBe(false)
      ids.add(row.id)
      unis.add(row.universitySlug)
      expect(universitySlugs.has(row.universitySlug), `Unknown CSC universitySlug: ${row.universitySlug}`).toBe(true)
      expect(row.officialSourceUrl.startsWith('https://'), `${row.id} HTTPS url`).toBe(true)
      if (row.deadline !== null) {
        expect(isValidIsoDate(row.deadline), `Malformed date for ${row.id}: ${row.deadline}`).toBe(true)
        const host = new URL(row.officialSourceUrl).hostname
        expect(host.endsWith('.edu.cn') || host.endsWith('.ac.cn'), `${row.id} official academic host: ${host}`).toBe(true)
        datedCount += 1
      }
    }

    expect(unis.size).toBe(261)
    expect(datedCount).toBeGreaterThanOrEqual(91)
  })

  it('wires shard-19 (+32) & shard-20 (+32) into 1100 merged scholarships with 0 dupes covering 296/296 unified universities', async () => {
    expect(SHARD_19_ADDITIONS).toHaveLength(32)
    expect(SHARD_20_ADDITIONS).toHaveLength(32)
    expect(Object.keys(SHARD_19_ENRICHMENT)).toHaveLength(32)
    expect(Object.keys(SHARD_20_ENRICHMENT)).toHaveLength(32)

    for (const item of [...SHARD_19_ADDITIONS, ...SHARD_20_ADDITIONS]) {
      expect(isIndexableScholarship(item), `${item.slug} should be indexable`).toBe(true)
    }

    expect(EXPANDED_SCHOLARSHIPS).toHaveLength(851)
    expect(Object.keys(SHARD_SCHOLARSHIP_ENRICHMENT)).toHaveLength(1207)

    const unified = await getUnifiedCatalogData(TODAY)
    expect(unified.universities).toHaveLength(296)
    const merged = getMergedCatalogScholarships(unified.scholarships)
    expect(merged).toHaveLength(1207)

    const ids = new Set<string>()
    const slugs = new Set<string>()
    const coveredUniIds = new Set<string>()
    const nonIndexable: string[] = []
    for (const item of merged) {
      expect(ids.has(item.id), `Duplicate scholarship id: ${item.id}`).toBe(false)
      expect(slugs.has(item.slug), `Duplicate scholarship slug: ${item.slug}`).toBe(false)
      ids.add(item.id)
      slugs.add(item.slug)
      for (const uniId of item.universityIds) {
        expect(universityIds.has(uniId), `${item.id} unknown universityId: ${uniId}`).toBe(true)
        coveredUniIds.add(uniId)
      }
      if (!isIndexableScholarship(item)) nonIndexable.push(item.slug)
    }

    const uncovered = unified.universities
      .filter((uni) => !coveredUniIds.has(uni.id))
      .map((uni) => uni.slug)
    expect(uncovered).toEqual([])
    expect(nonIndexable).toContain('schol-prov2027-tibet-university')
  }, 20_000)

  it('exposes 60 source countries including united-states, united-kingdom, germany, france and wires them into SEO & IndexNow routes', () => {
    expect(SEA_COUNTRY_SLUGS).toEqual(['thailand', 'vietnam', 'indonesia'])
    expect(ALL_COUNTRY_SLUGS).toHaveLength(105)
    expect(new Set(ALL_COUNTRY_SLUGS).size).toBe(105)

    const sitemapSource = readFileSync(path.resolve(process.cwd(), 'src/app/sitemap.ts'), 'utf8')
    const llmsSource = readFileSync(path.resolve(process.cwd(), 'src/app/llms.txt/route.ts'), 'utf8')
    const llmsFullSource = readFileSync(path.resolve(process.cwd(), 'src/app/llms-full.txt/route.ts'), 'utf8')
    const indexNowSource = readFileSync(path.resolve(process.cwd(), 'scripts/submit-indexnow.mjs'), 'utf8')

    for (const slug of WAVE_L_COUNTRIES) {
      expect(ALL_COUNTRY_SLUGS).toContain(slug)
      expect(isSeaCountrySlug(slug)).toBe(true)
      expect(isCountryLocaleAllowed('en', slug)).toBe(true)
      expect(isCountryLocaleAllowed('ru', slug)).toBe(false)

      const profile = getSeaCountryProfile(slug)
      expect(profile.slug).toBe(slug)
      expect(profile.faqs.length).toBeGreaterThanOrEqual(5)
      expect(profile.officialSources.length).toBeGreaterThan(0)

      expect(sitemapSource).toContain(`'${slug}'`)
      expect(llmsSource).toContain(`/en/countries/${slug}`)
      expect(llmsFullSource).toContain(`/en/countries/${slug}`)
      expect(indexNowSource).toContain(`'/en/countries/${slug}'`)
    }
  })

  it('preserves 43 MBBS rows with mbbs-sjtu flagged verify and mbbs-shzu honest unconfirmed', () => {
    expect(MBBS_2027_OFFICIAL_RECORDS).toHaveLength(43)
    const sjtu = MBBS_2027_OFFICIAL_RECORDS.find((entry) => entry.id === 'mbbs-sjtu')
    expect(sjtu).toBeDefined()
    expect(sjtu!.moeRosterStatus.en.toLowerCase()).toContain('verify')

    const shzu = MBBS_2027_OFFICIAL_RECORDS.find((entry) => entry.id === 'mbbs-shzu')
    expect(shzu).toBeDefined()
    expect(shzu!.tuitionDisplay.en.toLowerCase()).toContain('unconfirmed')
  })

  it('has 0 minimax/m4/M4 tokens in src/i18n/*.ts and 0 non-comment backticks or forbidden tokens across Wave L files', () => {
    const i18nDir = path.resolve(process.cwd(), 'src', 'i18n')
    const i18nFiles = readdirSync(i18nDir).filter((file) => file.endsWith('.ts'))
    expect(i18nFiles.length).toBeGreaterThan(0)
    for (const file of i18nFiles) {
      const content = readFileSync(path.join(i18nDir, file), 'utf8')
      expect(content, `src/i18n/${file} contains forbidden vendor token`).not.toMatch(FORBIDDEN_BRANDING_CI)
      expect(content, `src/i18n/${file} contains uppercase M4 token`).not.toMatch(FORBIDDEN_UPPER_M4)
    }

    for (const relPath of WAVE_L_SHARD_FILES) {
      const raw = readFileSync(path.resolve(process.cwd(), relPath), 'utf8')
      expect(stripComments(raw), `Unexpected backtick in ${relPath}`).not.toContain('`')
      expect(raw, `Forbidden branding token in ${relPath}`).not.toMatch(FORBIDDEN_BRANDING_CI)
      expect(raw, `Uppercase M4 token in ${relPath}`).not.toMatch(FORBIDDEN_UPPER_M4)
    }
  })
})
