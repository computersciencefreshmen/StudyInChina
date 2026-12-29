import { describe, expect, it, vi } from 'vitest'

vi.mock('server-only', () => ({}))

import { EXPECTED_ENRICHED_COUNT } from './official-program-detail-coverage'
import programs from '../../content/data/programs.json'
import universities from '../../content/data/universities.json'
import { CSC_2027_UNIVERSITY_DEADLINES } from '@/lib/collections/csc-2027-university-deadlines'
import { MBBS_2027_OFFICIAL_RECORDS } from '@/lib/collections/mbbs-2027-official'
import {
  ALL_COUNTRY_SLUGS,
  getAllowedLocalesForCountrySlug,
  getSeaCountryProfile,
  isCountryLocaleAllowed,
  isSeaCountrySlug,
} from '@/lib/countries/sea-tracks'
import {
  ENRICHED_PROGRAM_DETAILS,
  getProgramDetails,
} from '@/lib/data/program-detail-enrichment'
import type { LocalizedText, ProgramDetails } from '@/lib/data/types'

const universitySlugs = new Set((universities as Array<{ slug: string }>).map((item) => item.slug))
const programSlugs = new Set((programs as Array<{ slug: string }>).map((item) => item.slug))
const NEW_COUNTRIES = ['kazakhstan', 'malaysia', 'uzbekistan', 'kenya', 'ghana', 'egypt', 'myanmar', 'ethiopia', 'tanzania', 'nepal'] as const
const FORBIDDEN = /minimax|\bm4\b/iu

function filled(value: LocalizedText | undefined): boolean {
  return Boolean(value?.en?.trim() && value?.zh?.trim())
}

describe('wave C decision depth', () => {
  it('CSC 2027 university deadlines: >= 80 unique rows, real university slugs', () => {
    expect(CSC_2027_UNIVERSITY_DEADLINES.length).toBeGreaterThanOrEqual(80)
    const ids = CSC_2027_UNIVERSITY_DEADLINES.map((row) => row.id)
    expect(new Set(ids).size).toBe(ids.length)
    for (const row of CSC_2027_UNIVERSITY_DEADLINES) {
      expect(universitySlugs.has(row.universitySlug), `${row.id} -> ${row.universitySlug}`).toBe(true)
      expect(row.officialSourceUrl.startsWith('https://')).toBe(true)
    }
  })

  it('MBBS 2027 official records: >= 35 unique rows, real university slugs', () => {
    expect(MBBS_2027_OFFICIAL_RECORDS.length).toBeGreaterThanOrEqual(35)
    const ids = MBBS_2027_OFFICIAL_RECORDS.map((row) => row.id)
    const slugs = MBBS_2027_OFFICIAL_RECORDS.map((row) => row.universitySlug)
    expect(new Set(ids).size).toBe(ids.length)
    expect(new Set(slugs).size).toBe(slugs.length)
    for (const row of MBBS_2027_OFFICIAL_RECORDS) {
      expect(universitySlugs.has(row.universitySlug), `${row.id} -> ${row.universitySlug}`).toBe(true)
    }
  })

  it('covers every enriched program with bilingual content', () => {
    const entries = Object.entries(ENRICHED_PROGRAM_DETAILS)
    expect(entries).toHaveLength(EXPECTED_ENRICHED_COUNT)
    for (const [slug, details] of entries) {
      expect(programSlugs.has(slug), slug).toBe(true)
      expect(filled(details.faculty), `${slug} faculty`).toBe(true)
      expect(filled(details.overview), `${slug} overview`).toBe(true)
      expect(details.curriculumHighlights.length, `${slug} curriculum`).toBeGreaterThan(0)
      expect(details.eligibility.length, `${slug} eligibility`).toBeGreaterThan(0)
      expect(details.applicationMaterials.length, `${slug} materials`).toBeGreaterThan(0)
      for (const item of [...details.curriculumHighlights, ...details.eligibility, ...details.applicationMaterials]) {
        expect(filled(item), `${slug} list item`).toBe(true)
      }
    }
  })

  it('getProgramDetails lets existing verified details win', () => {
    const [slug] = Object.keys(ENRICHED_PROGRAM_DETAILS)
    const existing: ProgramDetails = { ...ENRICHED_PROGRAM_DETAILS[slug], curriculumHighlights: [] }
    expect(getProgramDetails(slug, existing)).toBe(existing)
    expect(getProgramDetails(slug, undefined)).toBe(ENRICHED_PROGRAM_DETAILS[slug])
    expect(getProgramDetails('__not-a-program__', undefined)).toBeUndefined()
    expect(getProgramDetails('constructor', undefined)).toBeUndefined()
  })

  it('exposes 60 country guides that all resolve', () => {
    expect(ALL_COUNTRY_SLUGS).toHaveLength(105)
    expect(new Set(ALL_COUNTRY_SLUGS).size).toBe(105)
    for (const slug of NEW_COUNTRIES) expect(ALL_COUNTRY_SLUGS).toContain(slug)
    for (const slug of ALL_COUNTRY_SLUGS) {
      expect(isSeaCountrySlug(slug)).toBe(true)
      const profile = getSeaCountryProfile(slug)
      expect(profile.slug).toBe(slug)
      expect(profile.faqs.length).toBeGreaterThan(0)
      expect(profile.officialSources.length).toBeGreaterThan(0)
      expect(isCountryLocaleAllowed('en', slug)).toBe(true)
      expect(getAllowedLocalesForCountrySlug(slug)).toContain('en')
    }
    expect(isCountryLocaleAllowed('ru', 'russia')).toBe(true)
    for (const slug of NEW_COUNTRIES) expect(isCountryLocaleAllowed('ru', slug)).toBe(false)
  })

  it('new country profiles stay free of forbidden vendor strings', () => {
    for (const slug of NEW_COUNTRIES) {
      expect(JSON.stringify(getSeaCountryProfile(slug))).not.toMatch(FORBIDDEN)
    }
  })
})
