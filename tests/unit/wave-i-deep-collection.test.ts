import { readFileSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it, vi } from 'vitest'

vi.mock('server-only', () => ({}))

import { EXPECTED_ENRICHED_COUNT, EXPECTED_PROGRAM_COUNT, hasOfficialProgramDetails } from './official-program-detail-coverage'
import programs from '../../content/data/programs.json'
import universities from '../../content/data/universities.json'
import { CSC_2027_UNIVERSITY_DEADLINES } from '@/lib/collections/csc-2027-university-deadlines'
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
import {
  EXPANDED_SCHOLARSHIPS,
  SHARD_SCHOLARSHIP_ENRICHMENT,
  getMergedCatalogScholarships,
} from '@/lib/data/scholarship-expanded-catalog'
import {
  SHARD_ADDITIONS as SHARD_13_ADDITIONS,
  SHARD_ENRICHMENT as SHARD_13_ENRICHMENT,
} from '@/lib/data/scholarship-shards/shard-13-regional-2027'
import {
  SHARD_ADDITIONS as SHARD_14_ADDITIONS,
  SHARD_ENRICHMENT as SHARD_14_ENRICHMENT,
} from '@/lib/data/scholarship-shards/shard-14-stem-med-2027'
import { isIndexableScholarship } from '@/lib/seo/indexability'
import type { LocalizedText, Program } from '@/lib/data/types'

const TODAY = '2026-12-22'
const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/
const FORBIDDEN_BRANDING = /minimax|\bm4\b|M4/i
const WAVE_I_COUNTRIES = ['turkmenistan', 'tajikistan', 'iraq', 'jordan'] as const
const WAVE_I_SHARD_FILES = [
  'src/lib/data/program-detail-shards/prog-detail-14.ts',
  'src/lib/data/program-detail-shards/prog-detail-15.ts',
  'src/lib/data/program-detail-shards/prog-detail-16.ts',
  'src/lib/data/program-detail-shards/prog-detail-17.ts',
  'src/lib/data/scholarship-shards/shard-13-regional-2027.ts',
  'src/lib/data/scholarship-shards/shard-14-stem-med-2027.ts',
  'src/lib/countries/country-shard-mena-ca-3.ts',
  'src/lib/collections/csc-2027-university-deadlines.ts',
] as const

const rawPrograms = programs as Program[]
const programSlugs = new Set(rawPrograms.map((item) => item.slug))
const universitySlugs = new Set((universities as Array<{ slug: string }>).map((item) => item.slug))
const universityIds = new Set((universities as Array<{ id: string }>).map((item) => item.id))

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

describe('wave I deep collection integration', () => {
  it('wires prog-detail-14..17 (+240) without duplicates and covers the official catalog', () => {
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

    expect(Object.keys(PROGRAM_DETAIL_SHARD_14)).toHaveLength(60)
    expect(Object.keys(PROGRAM_DETAIL_SHARD_15)).toHaveLength(60)
    expect(Object.keys(PROGRAM_DETAIL_SHARD_16)).toHaveLength(60)
    expect(Object.keys(PROGRAM_DETAIL_SHARD_17)).toHaveLength(60)
    expect(rawCount).toBe(1107)
    expect(seen.size).toBe(1107)

    const enrichedEntries = Object.entries(ENRICHED_PROGRAM_DETAILS)
    expect(enrichedEntries).toHaveLength(EXPECTED_ENRICHED_COUNT)
    for (const [slug, details] of enrichedEntries) {
      expect(programSlugs.has(slug), `Unknown program slug: ${slug}`).toBe(true)
      expect(hasBilingualText(details.faculty), `${slug} faculty`).toBe(true)
      expect(hasBilingualText(details.overview), `${slug} overview`).toBe(true)
      expect(details.curriculumHighlights.length, `${slug} curriculum`).toBeGreaterThan(0)
      expect(details.eligibility.length, `${slug} eligibility`).toBeGreaterThan(0)
      expect(details.applicationMaterials.length, `${slug} materials`).toBeGreaterThan(0)
    }

    const totalWithDetails = rawPrograms.filter(hasOfficialProgramDetails).length
    expect(totalWithDetails).toBe(EXPECTED_PROGRAM_COUNT)
  })

  it('wires shard-13 (+32) & shard-14 (+32) into 1000 merged scholarships covering 296/296 unified universities', async () => {
    expect(SHARD_13_ADDITIONS).toHaveLength(32)
    expect(SHARD_14_ADDITIONS).toHaveLength(32)
    expect(Object.keys(SHARD_13_ENRICHMENT)).toHaveLength(32)
    expect(Object.keys(SHARD_14_ENRICHMENT)).toHaveLength(32)

    for (const item of SHARD_13_ADDITIONS) {
      expect(item.id.startsWith('schol-reg2027-'), item.id).toBe(true)
      expect(isIndexableScholarship(item), `${item.slug} should be indexable`).toBe(true)
    }
    for (const item of SHARD_14_ADDITIONS) {
      expect(item.id.startsWith('schol-stem2027-'), item.id).toBe(true)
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
    for (const item of merged) {
      expect(ids.has(item.id), `Duplicate scholarship id: ${item.id}`).toBe(false)
      expect(slugs.has(item.slug), `Duplicate scholarship slug: ${item.slug}`).toBe(false)
      ids.add(item.id)
      slugs.add(item.slug)
      for (const uniId of item.universityIds) {
        expect(universityIds.has(uniId), `${item.id} unknown universityId: ${uniId}`).toBe(true)
        coveredUniIds.add(uniId)
      }
    }

    const uncovered = unified.universities
      .filter((uni) => !coveredUniIds.has(uni.id))
      .map((uni) => uni.slug)
    expect(uncovered).toEqual([])
  }, 20_000)

  it('CSC_2027_UNIVERSITY_DEADLINES has 274 tracks, 261 unique unis, >= 91 valid YYYY-MM-DD dates, and 0 malformed dates', () => {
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
        datedCount += 1
      }
    }

    expect(unis.size).toBe(261)
    expect(datedCount).toBeGreaterThanOrEqual(91)
  })

  it('exposes 60 unique country tracks and wires turkmenistan, tajikistan, iraq, jordan into SEO & IndexNow routes', () => {
    expect(SEA_COUNTRY_SLUGS).toEqual(['thailand', 'vietnam', 'indonesia'])
    expect(ALL_COUNTRY_SLUGS).toHaveLength(105)
    expect(new Set(ALL_COUNTRY_SLUGS).size).toBe(105)

    const sitemapSource = readFileSync(path.resolve(process.cwd(), 'src/app/sitemap.ts'), 'utf8')
    const llmsSource = readFileSync(path.resolve(process.cwd(), 'src/app/llms.txt/route.ts'), 'utf8')
    const llmsFullSource = readFileSync(path.resolve(process.cwd(), 'src/app/llms-full.txt/route.ts'), 'utf8')
    const indexNowSource = readFileSync(path.resolve(process.cwd(), 'scripts/submit-indexnow.mjs'), 'utf8')

    for (const slug of WAVE_I_COUNTRIES) {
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

  it('has zero non-comment backticks and zero forbidden vendor branding across all Wave I shard files', () => {
    for (const relPath of WAVE_I_SHARD_FILES) {
      const raw = readFileSync(path.resolve(process.cwd(), relPath), 'utf8')
      expect(stripComments(raw), `Unexpected backtick in ${relPath}`).not.toContain('`')
      expect(raw, `Forbidden branding token in ${relPath}`).not.toMatch(FORBIDDEN_BRANDING)
    }
  })
})
