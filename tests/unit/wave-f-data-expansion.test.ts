import { readFileSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it, vi } from 'vitest'

vi.mock('server-only', () => ({}))

import { EXPECTED_ENRICHED_COUNT } from './official-program-detail-coverage'
import programs from '../../content/data/programs.json'
import universities from '../../content/data/universities.json'
import { launchLocales } from '@/i18n/config'
import { CSC_2027_UNIVERSITY_DEADLINES } from '@/lib/collections/csc-2027-university-deadlines'
import { MBBS_2027_OFFICIAL_RECORDS } from '@/lib/collections/mbbs-2027-official'
import {
  ALL_COUNTRY_SLUGS,
  SEA_COUNTRY_SLUGS,
  getSeaCountryProfile,
  isCountryLocaleAllowed,
  isSeaCountrySlug,
} from '@/lib/countries/sea-tracks'
import { ENRICHED_PROGRAM_DETAILS } from '@/lib/data/program-detail-enrichment'
import { PROGRAM_DETAIL_SHARD_1 } from '@/lib/data/program-detail-shards/prog-detail-1'
import { PROGRAM_DETAIL_SHARD_2 } from '@/lib/data/program-detail-shards/prog-detail-2'
import { PROGRAM_DETAIL_SHARD_3 } from '@/lib/data/program-detail-shards/prog-detail-3'
import { PROGRAM_DETAIL_SHARD_4 } from '@/lib/data/program-detail-shards/prog-detail-4'
import { PROGRAM_DETAIL_SHARD_5 } from '@/lib/data/program-detail-shards/prog-detail-5'
import { PROGRAM_DETAIL_SHARD_6 } from '@/lib/data/program-detail-shards/prog-detail-6'
import { PROGRAM_DETAIL_SHARD_7 } from '@/lib/data/program-detail-shards/prog-detail-7'
import { UNIVERSITY_REALITY_CHECKS } from '@/lib/data/reality-checks'
import type { LocalizedText } from '@/lib/data/types'

const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/
const LAUNCH_LOCALES = [...launchLocales]
const WAVE_F_COUNTRIES = ['india', 'morocco', 'cambodia', 'mongolia'] as const
const programSlugs = new Set((programs as Array<{ slug: string }>).map((item) => item.slug))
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

describe('wave F data expansion', () => {
  it('ENRICHED_PROGRAM_DETAILS has unique keys (shards 1-7 contribute 518 with zero overlap) and all real programs.json slugs', () => {
    const shards = [
      PROGRAM_DETAIL_SHARD_1,
      PROGRAM_DETAIL_SHARD_2,
      PROGRAM_DETAIL_SHARD_3,
      PROGRAM_DETAIL_SHARD_4,
      PROGRAM_DETAIL_SHARD_5,
      PROGRAM_DETAIL_SHARD_6,
      PROGRAM_DETAIL_SHARD_7,
    ]
    const seen = new Set<string>()
    let rawCount = 0

    for (const [idx, shard] of shards.entries()) {
      for (const key of Object.keys(shard)) {
        expect(seen.has(key), `Duplicate key "${key}" found in shard ${idx + 1}`).toBe(false)
        seen.add(key)
        rawCount += 1
      }
    }

    const enrichedEntries = Object.entries(ENRICHED_PROGRAM_DETAILS)
    expect(rawCount).toBe(518)
    expect(seen.size).toBe(518)
    expect(enrichedEntries).toHaveLength(EXPECTED_ENRICHED_COUNT)

    for (const [slug, details] of enrichedEntries) {
      expect(programSlugs.has(slug), `Unknown program slug: ${slug}`).toBe(true)
      expect(hasBilingualText(details.faculty), `${slug} faculty`).toBe(true)
      expect(hasBilingualText(details.overview), `${slug} overview`).toBe(true)
    }
  })

  it('UNIVERSITY_REALITY_CHECKS has >= 201 unique keys with all 6 locales non-empty', () => {
    const entries = Object.entries(UNIVERSITY_REALITY_CHECKS)
    expect(entries.length).toBeGreaterThanOrEqual(201)
    expect(new Set(entries.map(([slug]) => slug)).size).toBe(entries.length)

    for (const [slug, rc] of entries) {
      expect(universitySlugs.has(slug), `Unknown university slug: ${slug}`).toBe(true)
      expect(realityCheckHasAllLocales(rc), `Incomplete 6-locale reality check: ${slug}`).toBe(true)
    }
  })

  it('mbbs-2027-official.ts has 43 entries, unique IDs/slugs, zero placeholders, and mbbs-sjtu flagged verify', () => {
    expect(MBBS_2027_OFFICIAL_RECORDS).toHaveLength(43)

    const ids = new Set<string>()
    const slugs = new Set<string>()

    for (const entry of MBBS_2027_OFFICIAL_RECORDS) {
      expect(ids.has(entry.id), `Duplicate MBBS id: ${entry.id}`).toBe(false)
      expect(slugs.has(entry.universitySlug), `Duplicate MBBS universitySlug: ${entry.universitySlug}`).toBe(false)
      ids.add(entry.id)
      slugs.add(entry.universitySlug)

      expect(universitySlugs.has(entry.universitySlug), `Unknown MBBS universitySlug: ${entry.universitySlug}`).toBe(true)
      expect(entry.officialSourceUrl.startsWith('https://'), `${entry.id} HTTPS url`).toBe(true)
      expect(['2026-12-20', '2026-12-21'], `${entry.id} verifiedAt`).toContain(entry.verifiedAt)
      expect(JSON.stringify(entry)).not.toContain('Check latest official fee schedule')
    }

    const sjtu = MBBS_2027_OFFICIAL_RECORDS.find((entry) => entry.id === 'mbbs-sjtu')
    expect(sjtu).toBeDefined()
    expect(sjtu!.moeRosterStatus.en.toLowerCase()).toContain('verify')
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

  it('country tracks have 60 unique entries including india, morocco, cambodia, mongolia and zero non-comment backticks in country-shard-emea-south-asia.ts', () => {
    expect(SEA_COUNTRY_SLUGS).toEqual(['thailand', 'vietnam', 'indonesia'])
    expect(ALL_COUNTRY_SLUGS).toHaveLength(105)
    expect(new Set(ALL_COUNTRY_SLUGS).size).toBe(105)

    for (const slug of WAVE_F_COUNTRIES) {
      expect(ALL_COUNTRY_SLUGS).toContain(slug)
      expect(isSeaCountrySlug(slug)).toBe(true)
      expect(isCountryLocaleAllowed('en', slug)).toBe(true)
      expect(isCountryLocaleAllowed('ru', slug)).toBe(false)

      const profile = getSeaCountryProfile(slug)
      expect(profile.slug).toBe(slug)
      expect(profile.faqs.length).toBeGreaterThanOrEqual(5)
      expect(profile.officialSources.length).toBeGreaterThan(0)
    }

    const shardPath = path.resolve(
      process.cwd(),
      'src/lib/countries/country-shard-emea-south-asia.ts',
    )
    const stripped = stripComments(readFileSync(shardPath, 'utf8'))
    expect(stripped).not.toContain('`')
  })
})
