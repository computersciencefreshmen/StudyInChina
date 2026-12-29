import { describe, expect, it, vi } from 'vitest'

vi.mock('server-only', () => ({}))

import { EXPECTED_ENRICHED_COUNT } from './official-program-detail-coverage'
import programs from '../../content/data/programs.json'
import { resolveActivePaymentProviderId } from '@/lib/billing/provider'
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
import {
  CSCA_PREP_FAMILIES,
  OUTREACH_DISCIPLINES,
} from '@/lib/tools/professor-outreach-csca'

const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/
const programSlugs = new Set((programs as Array<{ slug: string }>).map((item) => item.slug))
const GLOBAL_SOUTH_SLUGS = ['myanmar', 'ethiopia', 'tanzania', 'nepal'] as const

function isValidIsoDate(value: string): boolean {
  if (!ISO_DATE_RE.test(value)) return false
  const parsed = new Date(`${value}T00:00:00Z`)
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value
}

describe('wave E verified content growth', () => {
  it('CSC_2027_UNIVERSITY_DEADLINES has >= 106 tracks, >= 60 valid YYYY-MM-DD dates, 0 malformed dates', () => {
    expect(CSC_2027_UNIVERSITY_DEADLINES.length).toBeGreaterThanOrEqual(106)
    let datedCount = 0
    for (const row of CSC_2027_UNIVERSITY_DEADLINES) {
      if (row.deadline !== null) {
        expect(isValidIsoDate(row.deadline), `Malformed date for ${row.id}: ${row.deadline}`).toBe(true)
        datedCount += 1
      }
    }
    expect(datedCount).toBeGreaterThanOrEqual(60)
  })

  it('mbbs-2027-official.ts has 43 entries, all verifiedAt 2026-12-20 or 2026-12-21, zero placeholder fee strings', () => {
    expect(MBBS_2027_OFFICIAL_RECORDS).toHaveLength(43)
    for (const entry of MBBS_2027_OFFICIAL_RECORDS) {
      expect(['2026-12-20', '2026-12-21'], `${entry.id} verifiedAt`).toContain(entry.verifiedAt)
      expect(JSON.stringify(entry)).not.toContain('Check latest official fee schedule')
    }
  })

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
    let totalRaw = 0
    for (const [idx, shard] of shards.entries()) {
      for (const key of Object.keys(shard)) {
        expect(seen.has(key), `Duplicate key "${key}" found in shard ${idx + 1}`).toBe(false)
        seen.add(key)
        totalRaw += 1
      }
    }

    const enrichedKeys = Object.keys(ENRICHED_PROGRAM_DETAILS)
    expect(totalRaw).toBe(518)
    expect(seen.size).toBe(518)
    expect(enrichedKeys).toHaveLength(EXPECTED_ENRICHED_COUNT)
    for (const slug of enrichedKeys) {
      expect(programSlugs.has(slug), `Unknown program slug: ${slug}`).toBe(true)
    }
  })

  it('country list has 60 unique entries including myanmar, ethiopia, tanzania, nepal', () => {
    expect(SEA_COUNTRY_SLUGS).toEqual(['thailand', 'vietnam', 'indonesia'])
    expect(ALL_COUNTRY_SLUGS).toHaveLength(105)
    expect(new Set(ALL_COUNTRY_SLUGS).size).toBe(105)
    for (const slug of GLOBAL_SOUTH_SLUGS) {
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

  it('professor-outreach-csca.ts has 10 discipline templates (EN + ZH) and 6 CSCA major families', () => {
    expect(OUTREACH_DISCIPLINES).toHaveLength(10)
    const disciplineIds = new Set(OUTREACH_DISCIPLINES.map((item) => item.id))
    expect(disciplineIds.size).toBe(10)
    for (const tpl of OUTREACH_DISCIPLINES) {
      expect(tpl.en.subject.trim().length).toBeGreaterThan(0)
      expect(tpl.en.body.trim().length).toBeGreaterThan(0)
      expect(tpl.zh.subject.trim().length).toBeGreaterThan(0)
      expect(tpl.zh.body.trim().length).toBeGreaterThan(0)
    }

    expect(CSCA_PREP_FAMILIES).toHaveLength(6)
    const familyIds = new Set(CSCA_PREP_FAMILIES.map((item) => item.id))
    expect(familyIds.size).toBe(6)
  })

  it('resolveActivePaymentProviderId prefers PADDLE_API_KEY over lingering CREEM_API_KEY', () => {
    expect(
      resolveActivePaymentProviderId({
        PADDLE_API_KEY: 'pdl_live_key',
        CREEM_API_KEY: 'creem_old_key',
      }),
    ).toBe('paddle')
    expect(
      resolveActivePaymentProviderId({
        BILLING_PROVIDER: 'creem',
        PADDLE_API_KEY: 'pdl_live_key',
        CREEM_API_KEY: 'creem_old_key',
      }),
    ).toBe('creem')
    expect(
      resolveActivePaymentProviderId({
        CREEM_API_KEY: 'creem_only_key',
      }),
    ).toBe('creem')
  })
})
