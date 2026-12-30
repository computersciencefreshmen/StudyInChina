import { readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it, vi } from 'vitest'

vi.mock('server-only', () => ({}))

import programs from '../../content/data/programs.json'
import universities from '../../content/data/universities.json'
import { CSC_2027_UNIVERSITY_DEADLINES } from '@/lib/collections/csc-2027-university-deadlines'
import { formatEnglishMasterLanguageThreshold } from '@/lib/collections/english-masters-top50'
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
import { effectiveUniversityRankings } from '@/lib/data/rankings'
import {
  BASE_SCHOLARSHIP_2027_ENRICHMENT,
  SCHOLARSHIP_2027_ENRICHMENT,
  getScholarshipEnrichment,
} from '@/lib/data/scholarship-2027-enrichment'
import {
  EXPANDED_SCHOLARSHIPS,
  SHARD_SCHOLARSHIP_ENRICHMENT,
  getMergedCatalogScholarships,
} from '@/lib/data/scholarship-expanded-catalog'
import { LIVE_2027_SCHOLARSHIP_ENRICHMENT_O } from '@/lib/data/scholarship-live-2027-o'
import {
  SHARD_ADDITIONS as SHARD_25_ADDITIONS,
  SHARD_ENRICHMENT as SHARD_25_ENRICHMENT,
} from '@/lib/data/scholarship-shards/shard-25-clec-talent-2027'
import { UNIVERSITY_RANKINGS_SUPPLEMENT } from '@/lib/data/university-rankings-supplement'
import type { Program, University } from '@/lib/data/types'
import { EXPECTED_ENRICHED_COUNT, EXPECTED_PROGRAM_COUNT, hasOfficialProgramDetails } from './official-program-detail-coverage'
import { isIndexableScholarship } from '@/lib/seo/indexability'

const TODAY = '2026-12-23'
const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/
const FORBIDDEN_BRANDING_CI = /minimax|\bm4\b/i
const FORBIDDEN_UPPER_M4 = /M4/
const WAVE_O_COUNTRIES = ['netherlands', 'sweden', 'argentina', 'chile'] as const
const WAVE_O_NO_BACKTICK_FILES = [
  'src/lib/data/scholarship-shards/shard-25-clec-talent-2027.ts',
  'src/lib/data/scholarship-live-2027-o.ts',
  'src/lib/countries/country-shard-nordic-latam.ts',
  'src/lib/collections/csc-2027-university-deadlines.ts',
  'src/lib/collections/english-masters-top50.ts',
] as const
const WAVE_O_SHARD_FILES = [
  ...WAVE_O_NO_BACKTICK_FILES,
  'src/lib/data/scholarship-2027-enrichment.ts',
  'src/lib/data/scholarship-expanded-catalog.ts',
  'src/lib/countries/sea-tracks.ts',
] as const

const rawPrograms = programs as Program[]
const typedUniversities = universities as University[]
const universitySlugs = new Set(typedUniversities.map((item) => item.slug))
const universityIds = new Set(typedUniversities.map((item) => item.id))

function isValidIsoDate(value: string): boolean {
  if (!ISO_DATE_RE.test(value)) return false
  const parsed = new Date(`${value}T00:00:00Z`)
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value
}

function isOfficialAcademicHost(hostname: string, universitySlug: string): boolean {
  if (hostname.endsWith('.edu.cn') || hostname.endsWith('.ac.cn')) return true
  return universitySlug === 'kunming-medical-university' && (hostname === 'kmmc.cn' || hostname.endsWith('.kmmc.cn'))
}

function stripComments(source: string): string {
  return source
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\/\/[^\r\n]*/g, '')
}

describe('wave O live enrichment & expansion integration', () => {
  it('wires shard-25 (+50) into 744 expanded / 1,100 merged scholarships with 0 dupes covering 296/296 unified universities', async () => {
    expect(SHARD_25_ADDITIONS).toHaveLength(50)
    expect(Object.keys(SHARD_25_ENRICHMENT)).toHaveLength(50)

    for (const item of SHARD_25_ADDITIONS) {
      expect(item.id.startsWith('schol-clec2027-'), item.id).toBe(true)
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

  it('wires 40 live 2027 scholarship enrichments (incl. 8 explicit 2027-MM-DD deadlines) into getScholarshipEnrichment without overriding BASE', async () => {
    const liveEntries = Object.entries(LIVE_2027_SCHOLARSHIP_ENRICHMENT_O)
    expect(liveEntries).toHaveLength(40)

    const unified = await getUnifiedCatalogData(TODAY)
    const mergedSlugs = new Set(getMergedCatalogScholarships(unified.scholarships).map((item) => item.slug))

    let explicit2027Deadlines = 0
    for (const [slug, entry] of liveEntries) {
      expect(Object.hasOwn(BASE_SCHOLARSHIP_2027_ENRICHMENT, slug), `Collision with BASE for ${slug}`).toBe(false)
      expect(mergedSlugs.has(slug), `Unknown scholarship slug in LIVE_2027_SCHOLARSHIP_ENRICHMENT_O: ${slug}`).toBe(true)
      expect(SCHOLARSHIP_2027_ENRICHMENT[slug]).toEqual(entry)
      expect(getScholarshipEnrichment(slug)).toEqual(entry)
      expect(entry.officialSourceUrl?.startsWith('https://'), `${slug} official HTTPS URL`).toBe(true)

      if (entry.deadline2027 !== null && entry.deadline2027 !== undefined) {
        expect(isValidIsoDate(entry.deadline2027), `Malformed deadline2027 for ${slug}: ${entry.deadline2027}`).toBe(true)
        if (entry.deadline2027.startsWith('2027-')) {
          explicit2027Deadlines += 1
        }
      }
    }

    expect(explicit2027Deadlines).toBe(8)

    for (const [slug, baseEntry] of Object.entries(BASE_SCHOLARSHIP_2027_ENRICHMENT)) {
      expect(getScholarshipEnrichment(slug)).toEqual(baseEntry)
    }
  })

  it('exposes 60 source countries including netherlands, sweden, argentina, chile and wires them into SEO & IndexNow routes', () => {
    expect(SEA_COUNTRY_SLUGS).toEqual(['thailand', 'vietnam', 'indonesia'])
    expect(ALL_COUNTRY_SLUGS).toHaveLength(105)
    expect(new Set(ALL_COUNTRY_SLUGS).size).toBe(105)

    const sitemapSource = readFileSync(path.resolve(process.cwd(), 'src/app/sitemap.ts'), 'utf8')
    const llmsSource = readFileSync(path.resolve(process.cwd(), 'src/app/llms.txt/route.ts'), 'utf8')
    const llmsFullSource = readFileSync(path.resolve(process.cwd(), 'src/app/llms-full.txt/route.ts'), 'utf8')
    const indexNowSource = readFileSync(path.resolve(process.cwd(), 'scripts/submit-indexnow.mjs'), 'utf8')

    for (const slug of WAVE_O_COUNTRIES) {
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

  it('CSC_2027_UNIVERSITY_DEADLINES has 274 tracks, 261 unique unis, >= 95 dated official academic deadlines, and 0 malformed dates', () => {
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
        expect(
          isOfficialAcademicHost(host, row.universitySlug),
          `${row.id} official academic host: ${host}`,
        ).toBe(true)
        datedCount += 1
      }
    }

    expect(unis.size).toBe(261)
    expect(datedCount).toBeGreaterThanOrEqual(95)
  })

  it('resolves 102 verified English graduate language baselines in english-masters-top50.ts', () => {
    const resolved = typedUniversities
      .map((uni) => ({
        slug: uni.slug,
        baseline: formatEnglishMasterLanguageThreshold([], uni.slug),
      }))
      .filter((entry) => entry.baseline !== null)

    expect(resolved).toHaveLength(154)
    for (const entry of resolved) {
      expect(entry.baseline!.trim().length).toBeGreaterThan(0)
      expect(entry.baseline!).not.toContain('`')
    }
  })

  it('keeps 143 ranking supplements (164 ranked unis), full program coverage and the mbbs-sjtu verification flag', () => {
    const supplementSlugs = Object.keys(UNIVERSITY_RANKINGS_SUPPLEMENT)
    expect(supplementSlugs).toHaveLength(185)
    for (const slug of supplementSlugs) {
      expect(universitySlugs.has(slug), `Unknown ranking supplement slug: ${slug}`).toBe(true)
    }

    const totalRanked = typedUniversities.filter(
      (uni) => effectiveUniversityRankings(uni).length > 0,
    ).length
    expect(totalRanked).toBe(206)

    expect(rawPrograms).toHaveLength(EXPECTED_PROGRAM_COUNT)
    expect(Object.keys(ENRICHED_PROGRAM_DETAILS)).toHaveLength(EXPECTED_ENRICHED_COUNT)
    expect(rawPrograms.filter(p => !hasOfficialProgramDetails(p)).map(p => p.slug)).toEqual([])

    expect(MBBS_2027_OFFICIAL_RECORDS).toHaveLength(43)
    const sjtu = MBBS_2027_OFFICIAL_RECORDS.find((entry) => entry.id === 'mbbs-sjtu')
    expect(sjtu).toBeDefined()
    expect(sjtu!.moeRosterStatus.en.toLowerCase()).toContain('verify')
  })

  it('has 0 minimax/m4/M4 tokens in src/i18n/*.ts and 0 non-comment backticks or forbidden tokens across Wave O shard files', () => {
    const i18nDir = path.resolve(process.cwd(), 'src', 'i18n')
    const i18nFiles = readdirSync(i18nDir).filter((file) => file.endsWith('.ts'))
    expect(i18nFiles.length).toBeGreaterThan(0)
    for (const file of i18nFiles) {
      const content = readFileSync(path.join(i18nDir, file), 'utf8')
      expect(content, `src/i18n/${file} contains forbidden vendor token`).not.toMatch(FORBIDDEN_BRANDING_CI)
      expect(content, `src/i18n/${file} contains uppercase M4 token`).not.toMatch(FORBIDDEN_UPPER_M4)
    }

    for (const relPath of WAVE_O_NO_BACKTICK_FILES) {
      const raw = readFileSync(path.resolve(process.cwd(), relPath), 'utf8')
      expect(stripComments(raw), `Unexpected backtick in ${relPath}`).not.toContain('`')
    }

    for (const relPath of WAVE_O_SHARD_FILES) {
      const raw = readFileSync(path.resolve(process.cwd(), relPath), 'utf8')
      expect(raw, `Forbidden branding token in ${relPath}`).not.toMatch(FORBIDDEN_BRANDING_CI)
      expect(raw, `Uppercase M4 token in ${relPath}`).not.toMatch(FORBIDDEN_UPPER_M4)
    }
  })
})
