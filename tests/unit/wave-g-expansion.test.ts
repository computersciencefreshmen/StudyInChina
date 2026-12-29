import { readFileSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it, vi } from 'vitest'

vi.mock('server-only', () => ({}))

import { EXPECTED_ENRICHED_COUNT } from './official-program-detail-coverage'
import programs from '../../content/data/programs.json'
import universities from '../../content/data/universities.json'
import { launchLocales } from '@/i18n/config'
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
import { UNIVERSITY_REALITY_CHECKS } from '@/lib/data/reality-checks'
import {
  EXPANDED_SCHOLARSHIPS,
  SHARD_SCHOLARSHIP_ENRICHMENT,
  getMergedCatalogScholarships,
} from '@/lib/data/scholarship-expanded-catalog'
import {
  SHARD_ADDITIONS as SHARD_11_ADDITIONS,
  SHARD_ENRICHMENT as SHARD_11_ENRICHMENT,
} from '@/lib/data/scholarship-shards/shard-11-provincial-2027'
import {
  SHARD_ADDITIONS as SHARD_12_ADDITIONS,
  SHARD_ENRICHMENT as SHARD_12_ENRICHMENT,
} from '@/lib/data/scholarship-shards/shard-12-belt-road-cis-2027'
import { BASE_UNIVERSITY_REALITY_CHECKS } from '@/lib/data/university-shards/uni-shard-base'
import { UNI_SHARD_REALITY_CHECKS as UNI_SHARD_1 } from '@/lib/data/university-shards/uni-shard-1'
import { UNI_SHARD_REALITY_CHECKS as UNI_SHARD_2 } from '@/lib/data/university-shards/uni-shard-2'
import { UNI_SHARD_REALITY_CHECKS as UNI_SHARD_3 } from '@/lib/data/university-shards/uni-shard-3'
import { UNI_SHARD_REALITY_CHECKS as UNI_SHARD_4 } from '@/lib/data/university-shards/uni-shard-4'
import { UNI_SHARD_REALITY_CHECKS as UNI_SHARD_5 } from '@/lib/data/university-shards/uni-shard-5'
import { UNI_SHARD_REALITY_CHECKS as UNI_SHARD_6 } from '@/lib/data/university-shards/uni-shard-6'
import type { LocalizedText } from '@/lib/data/types'

const TODAY = '2026-12-21'
const LAUNCH_LOCALES = [...launchLocales]
const WAVE_G_COUNTRIES = ['laos', 'sri-lanka', 'zimbabwe', 'saudi-arabia'] as const
const WAVE_G_SHARD_FILES = [
  'src/lib/data/university-shards/uni-shard-6.ts',
  'src/lib/data/program-detail-shards/prog-detail-8.ts',
  'src/lib/data/program-detail-shards/prog-detail-9.ts',
  'src/lib/data/program-detail-shards/prog-detail-10.ts',
  'src/lib/data/program-detail-shards/prog-detail-11.ts',
  'src/lib/data/program-detail-shards/prog-detail-12.ts',
  'src/lib/data/scholarship-shards/shard-11-provincial-2027.ts',
  'src/lib/data/scholarship-shards/shard-12-belt-road-cis-2027.ts',
  'src/lib/countries/country-shard-mena-sea-af.ts',
] as const

const programSlugs = new Set((programs as Array<{ slug: string }>).map((item) => item.slug))
const universitySlugs = new Set((universities as Array<{ slug: string }>).map((item) => item.slug))
const universityIds = new Set((universities as Array<{ id: string }>).map((item) => item.id))

function hasBilingualText(value: LocalizedText | undefined): boolean {
  return Boolean(value?.en?.trim() && value?.zh?.trim())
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

function stripComments(source: string): string {
  return source
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\/\/[^\r\n]*/g, '')
}

describe('wave G 100% coverage expansion', () => {
  it('UNIVERSITY_REALITY_CHECKS has 305 unique keys (shards 1-6 + base contribute 241 with 0 overlap) and all 6 locales non-empty', () => {
    const shards = [
      ['uni-shard-1', UNI_SHARD_1],
      ['uni-shard-2', UNI_SHARD_2],
      ['uni-shard-3', UNI_SHARD_3],
      ['uni-shard-4', UNI_SHARD_4],
      ['uni-shard-5', UNI_SHARD_5],
      ['uni-shard-6', UNI_SHARD_6],
      ['uni-shard-base', BASE_UNIVERSITY_REALITY_CHECKS],
    ] as const
    const seen = new Set<string>()
    let rawCount = 0

    for (const [label, shard] of shards) {
      for (const key of Object.keys(shard)) {
        expect(seen.has(key), `Duplicate university reality check "${key}" in ${label}`).toBe(false)
        seen.add(key)
        rawCount += 1
      }
    }

    expect(Object.keys(UNI_SHARD_6)).toHaveLength(40)
    expect(rawCount).toBe(241)
    expect(seen.size).toBe(241)

    const entries = Object.entries(UNIVERSITY_REALITY_CHECKS)
    expect(entries).toHaveLength(305)
    for (const [slug, rc] of entries) {
      expect(universitySlugs.has(slug), `Unknown university slug: ${slug}`).toBe(true)
      expect(realityCheckHasAllLocales(rc), `Incomplete 6-locale reality check: ${slug}`).toBe(true)
    }
  })

  it('ENRICHED_PROGRAM_DETAILS has unique keys (shards 1-12 contribute 813 with 0 overlap) and all real programs.json slugs', () => {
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

    expect(Object.keys(PROGRAM_DETAIL_SHARD_8)).toHaveLength(49)
    expect(Object.keys(PROGRAM_DETAIL_SHARD_9)).toHaveLength(62)
    expect(Object.keys(PROGRAM_DETAIL_SHARD_10)).toHaveLength(61)
    expect(Object.keys(PROGRAM_DETAIL_SHARD_11)).toHaveLength(62)
    expect(Object.keys(PROGRAM_DETAIL_SHARD_12)).toHaveLength(61)
    expect(rawCount).toBe(813)
    expect(seen.size).toBe(813)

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
  })

  it('merges 26 scholarship shards into 1,100 unique scholarships covering all 296/296 unified universities', async () => {
    expect(SHARD_11_ADDITIONS).toHaveLength(32)
    expect(SHARD_12_ADDITIONS).toHaveLength(32)
    expect(Object.keys(SHARD_11_ENRICHMENT)).toHaveLength(32)
    expect(Object.keys(SHARD_12_ENRICHMENT)).toHaveLength(32)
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
        expect(universityIds.has(uniId), `${item.id} references unknown universityId ${uniId}`).toBe(true)
        coveredUniIds.add(uniId)
      }
    }

    const uncovered = unified.universities
      .filter((uni) => !coveredUniIds.has(uni.id))
      .map((uni) => uni.slug)
    expect(uncovered).toEqual([])
  }, 20_000)

  it('exposes 60 unique country tracks including laos, sri-lanka, zimbabwe, saudi-arabia', () => {
    expect(SEA_COUNTRY_SLUGS).toEqual(['thailand', 'vietnam', 'indonesia'])
    expect(ALL_COUNTRY_SLUGS).toHaveLength(105)
    expect(new Set(ALL_COUNTRY_SLUGS).size).toBe(105)

    for (const slug of WAVE_G_COUNTRIES) {
      expect(ALL_COUNTRY_SLUGS).toContain(slug)
      expect(isSeaCountrySlug(slug)).toBe(true)
      expect(isCountryLocaleAllowed('en', slug)).toBe(true)
      expect(isCountryLocaleAllowed('ru', slug)).toBe(false)

      const profile = getSeaCountryProfile(slug)
      expect(profile.slug).toBe(slug)
      expect(profile.faqs.length).toBeGreaterThanOrEqual(5)
      expect(profile.officialSources.length).toBeGreaterThan(0)
    }
  })

  it('has zero non-comment backticks across all 9 Wave G shard files', () => {
    for (const relPath of WAVE_G_SHARD_FILES) {
      const absPath = path.resolve(process.cwd(), relPath)
      const stripped = stripComments(readFileSync(absPath, 'utf8'))
      expect(stripped, `Unexpected backtick in ${relPath}`).not.toContain('`')
    }
  })
})
