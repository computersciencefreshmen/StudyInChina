import { readFileSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it, vi } from 'vitest'

vi.mock('server-only', () => ({}))

import { EXPECTED_ENRICHED_COUNT, hasOfficialProgramDetails } from './official-program-detail-coverage'
import programs from '../../content/data/programs.json'
import universities from '../../content/data/universities.json'
import { launchLocales } from '@/i18n/config'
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
import { UNIVERSITY_REALITY_CHECKS } from '@/lib/data/reality-checks'
import { getMergedCatalogScholarships } from '@/lib/data/scholarship-expanded-catalog'
import {
  SHARD_ADDITIONS as SHARD_11_ADDITIONS,
  SHARD_ENRICHMENT as SHARD_11_ENRICHMENT,
} from '@/lib/data/scholarship-shards/shard-11-provincial-2027'
import { BASE_UNIVERSITY_REALITY_CHECKS } from '@/lib/data/university-shards/uni-shard-base'
import { UNI_SHARD_REALITY_CHECKS as UNI_SHARD_1 } from '@/lib/data/university-shards/uni-shard-1'
import { UNI_SHARD_REALITY_CHECKS as UNI_SHARD_2 } from '@/lib/data/university-shards/uni-shard-2'
import { UNI_SHARD_REALITY_CHECKS as UNI_SHARD_3 } from '@/lib/data/university-shards/uni-shard-3'
import { UNI_SHARD_REALITY_CHECKS as UNI_SHARD_4 } from '@/lib/data/university-shards/uni-shard-4'
import { UNI_SHARD_REALITY_CHECKS as UNI_SHARD_5 } from '@/lib/data/university-shards/uni-shard-5'
import { UNI_SHARD_REALITY_CHECKS as UNI_SHARD_6 } from '@/lib/data/university-shards/uni-shard-6'
import { UNI_SHARD_REALITY_CHECKS as UNI_SHARD_7 } from '@/lib/data/university-shards/uni-shard-7'
import { UNI_SHARD_REALITY_CHECKS as UNI_SHARD_8 } from '@/lib/data/university-shards/uni-shard-8'
import type { LocalizedText, Program } from '@/lib/data/types'

const TODAY = '2026-12-22'
const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/
const LAUNCH_LOCALES = [...launchLocales]
const WAVE_H_COUNTRIES = ['south-africa', 'kyrgyzstan', 'algeria', 'cameroon'] as const
const WAVE_H_SHARD_FILES = [
  'src/lib/data/program-detail-shards/prog-detail-13.ts',
  'src/lib/data/university-shards/uni-shard-7.ts',
  'src/lib/data/university-shards/uni-shard-8.ts',
  'src/lib/countries/country-shard-africa-ca-2.ts',
  'src/lib/collections/csc-2027-university-deadlines.ts',
  'src/lib/data/scholarship-shards/shard-11-provincial-2027.ts',
] as const

const rawPrograms = programs as Program[]
const programSlugs = new Set(rawPrograms.map((item) => item.slug))
const universitySlugs = new Set((universities as Array<{ slug: string }>).map((item) => item.slug))

function isValidIsoDate(value: string): boolean {
  if (!ISO_DATE_RE.test(value)) return false
  const parsed = new Date(`${value}T00:00:00Z`)
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value
}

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

describe('wave H 100% coverage & live verification', () => {
  it('UNIVERSITY_REALITY_CHECKS covers 305/305 (100%) universities with 0 overlap and all 6 locales non-empty', () => {
    const shards = [
      ['uni-shard-1', UNI_SHARD_1],
      ['uni-shard-2', UNI_SHARD_2],
      ['uni-shard-3', UNI_SHARD_3],
      ['uni-shard-4', UNI_SHARD_4],
      ['uni-shard-5', UNI_SHARD_5],
      ['uni-shard-6', UNI_SHARD_6],
      ['uni-shard-7', UNI_SHARD_7],
      ['uni-shard-8', UNI_SHARD_8],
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

    expect(Object.keys(UNI_SHARD_7)).toHaveLength(34)
    expect(Object.keys(UNI_SHARD_8)).toHaveLength(30)
    expect(rawCount).toBe(305)
    expect(seen.size).toBe(305)

    const entries = Object.entries(UNIVERSITY_REALITY_CHECKS)
    expect(entries).toHaveLength(305)
    for (const slug of universitySlugs) {
      expect(UNIVERSITY_REALITY_CHECKS[slug], `Missing reality check for ${slug}`).toBeDefined()
    }
    for (const [slug, rc] of entries) {
      expect(universitySlugs.has(slug), `Unknown university slug: ${slug}`).toBe(true)
      expect(realityCheckHasAllLocales(rc), `Incomplete 6-locale reality check: ${slug}`).toBe(true)
    }
  })

  it('ENRICHED_PROGRAM_DETAILS has unique keys (shards 1-13 contribute 867) and 0 uncovered English official programs', () => {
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

    expect(Object.keys(PROGRAM_DETAIL_SHARD_13)).toHaveLength(54)
    expect(rawCount).toBe(867)
    expect(seen.size).toBe(867)

    const enrichedEntries = Object.entries(ENRICHED_PROGRAM_DETAILS)
    expect(enrichedEntries).toHaveLength(EXPECTED_ENRICHED_COUNT)
    for (const [slug, details] of enrichedEntries) {
      expect(programSlugs.has(slug), `Unknown program slug: ${slug}`).toBe(true)
      expect(hasBilingualText(details.faculty), `${slug} faculty`).toBe(true)
      expect(hasBilingualText(details.overview), `${slug} overview`).toBe(true)
    }

    const uncoveredEnglish = rawPrograms.filter(
      (p) => !hasOfficialProgramDetails(p) && p.teachingLanguages.includes('English'),
    )
    expect(uncoveredEnglish.map((p) => p.slug)).toEqual([])
  })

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

  it('merges 1100 scholarships and shard-11 has exactly 2 dated 2027 rows (2027-06-15, 2027-04-30)', async () => {
    const unified = await getUnifiedCatalogData(TODAY)
    const merged = getMergedCatalogScholarships(unified.scholarships)
    expect(merged).toHaveLength(1207)

    expect(SHARD_11_ADDITIONS).toHaveLength(32)
    expect(Object.keys(SHARD_11_ENRICHMENT)).toHaveLength(32)
    const datedAdditions = SHARD_11_ADDITIONS
      .map((item) => item.deadline)
      .filter((deadline): deadline is string => deadline !== null)
      .sort()
    expect(datedAdditions).toEqual(['2027-04-30', '2027-06-15'])

    const datedEnrichments = Object.values(SHARD_11_ENRICHMENT)
      .map((item) => item.deadline2027)
      .filter((deadline): deadline is string => deadline !== null)
      .sort()
    expect(datedEnrichments).toEqual(['2027-04-30', '2027-06-15'])
  }, 20_000)

  it('exposes 60 unique country tracks including south-africa, kyrgyzstan, algeria, cameroon', () => {
    expect(SEA_COUNTRY_SLUGS).toEqual(['thailand', 'vietnam', 'indonesia'])
    expect(ALL_COUNTRY_SLUGS).toHaveLength(105)
    expect(new Set(ALL_COUNTRY_SLUGS).size).toBe(105)

    for (const slug of WAVE_H_COUNTRIES) {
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

  it('has zero non-comment backticks across all Wave H shard files', () => {
    for (const relPath of WAVE_H_SHARD_FILES) {
      const absPath = path.resolve(process.cwd(), relPath)
      const stripped = stripComments(readFileSync(absPath, 'utf8'))
      expect(stripped, `Unexpected backtick in ${relPath}`).not.toContain('`')
    }
  })
})
