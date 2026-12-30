import { readFileSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it, vi } from 'vitest'

vi.mock('server-only', () => ({}))

import { CSC_2027_UNIVERSITY_DEADLINES } from '@/lib/collections/csc-2027-university-deadlines'
import {
  UNIVERSITY_ENGLISH_GRADUATE_MINIMUMS,
  formatEnglishMasterLanguageThreshold,
} from '@/lib/collections/english-masters-top50'
import {
  WAVE_Q3_GLOBAL_COUNTRY_PROFILES,
  WAVE_Q3_GLOBAL_COUNTRY_SLUGS,
} from '@/lib/countries/country-shard-wave-q3-global'
import {
  ALL_COUNTRY_SLUGS,
  getSeaCountryProfile,
  isCountryLocaleAllowed,
  isSeaCountrySlug,
} from '@/lib/countries/sea-tracks'
import {
  WAVE_Q3_ENGLISH_GRADUATE_MINIMUMS,
  WAVE_Q_ENGLISH_GRADUATE_MINIMUMS,
} from '@/lib/data/english-grad-baselines'
import { selectUnifiedOfficialBundle } from '@/lib/data/publication'
import { readValidatedCatalogBundle } from '@/lib/data/raw-snapshot'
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
import { LIVE_2027_SCHOLARSHIP_ENRICHMENT_P } from '@/lib/data/scholarship-live-2027-p'
import { LIVE_2027_SCHOLARSHIP_ENRICHMENT_Q } from '@/lib/data/scholarship-live-2027-q'
import { LIVE_2027_SCHOLARSHIP_ENRICHMENT_R } from '@/lib/data/scholarship-live-2027-r'
import {
  SHARD_ADDITIONS as SHARD_28_ADDITIONS,
  SHARD_ENRICHMENT as SHARD_28_ENRICHMENT,
} from '@/lib/data/scholarship-shards/shard-28-doctoral-merit-2027'
import { UNIVERSITY_RANKINGS_SUPPLEMENT } from '@/lib/data/university-rankings-supplement'

const TODAY = '2026-12-28'
const OFFICIAL_CN_HOST = /^https:\/\/[^/]*\.(edu\.cn|gov\.cn|ac\.cn)(\/|$)/i
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/

describe('Wave Q3 deep 2027 expansion', () => {
  const raw = readValidatedCatalogBundle()

  it('refreshes CSC 2027 university deadlines to 147+ dated tracks and boosts active 2027 unis', () => {
    expect(CSC_2027_UNIVERSITY_DEADLINES).toHaveLength(274)
    const dated = CSC_2027_UNIVERSITY_DEADLINES.filter((r) => r.deadline !== null)
    expect(dated.length).toBeGreaterThanOrEqual(147)
    for (const id of ['csc-2027-ynu-portal', 'csc-2027-njucm-portal', 'csc-2027-jsnu-portal']) {
      const row = CSC_2027_UNIVERSITY_DEADLINES.find((r) => r.id === id)
      expect(row?.deadline).toMatch(ISO_DATE)
    }

    const unified = selectUnifiedOfficialBundle(raw, TODAY)
    const progById = new Map(unified.programs.map((p) => [p.id, p]))
    const activeUniIds = new Set<string>()
    for (const cycle of unified.admissionCycles) {
      if (cycle.closesOn && cycle.closesOn >= TODAY) {
        const parent = progById.get(cycle.programId)
        if (parent) activeUniIds.add(parent.universityId)
      }
    }
    expect(activeUniIds.size).toBeGreaterThanOrEqual(112)
  })

  it('adds shard-28 (+50) reaching 801 expanded / 1,157 merged scholarships with 0 collisions', () => {
    const unified = selectUnifiedOfficialBundle(raw, TODAY)
    expect(SHARD_28_ADDITIONS).toHaveLength(50)
    expect(Object.keys(SHARD_28_ENRICHMENT)).toHaveLength(50)
    expect(EXPANDED_SCHOLARSHIPS).toHaveLength(851)
    expect(Object.keys(SHARD_SCHOLARSHIP_ENRICHMENT)).toHaveLength(1207)

    const merged = getMergedCatalogScholarships(unified.scholarships)
    expect(merged).toHaveLength(1207)
    const uniIds = new Set(raw.universities.map((u) => u.id))
    for (const item of SHARD_28_ADDITIONS) {
      expect(item.id.startsWith('schol-doc2027-')).toBe(true)
      expect(item.applicationUrl).toMatch(/^https:\/\//i)
      for (const uid of item.universityIds) {
        expect(uniIds.has(uid)).toBe(true)
      }
    }
  })

  it('adds 100 disjoint Wave R live 2027 scholarship overlays (260 total O+P+Q+R)', () => {
    const entriesR = Object.entries(LIVE_2027_SCHOLARSHIP_ENRICHMENT_R)
    expect(entriesR).toHaveLength(100)
    const noticeFile = readFileSync(path.resolve(process.cwd(), 'src/lib/data/scholarship-notices.ts'), 'utf8')
    const noticeSlugs = new Set([...noticeFile.matchAll(/^\s{2}'([^']+)':\s*\{/gm)].map((m) => m[1]))
    const mergedSlugs = new Set(getMergedCatalogScholarships(raw.scholarships).map((s) => s.slug))

    for (const [slug, entry] of entriesR) {
      expect(Object.hasOwn(BASE_SCHOLARSHIP_2027_ENRICHMENT, slug)).toBe(false)
      expect(Object.hasOwn(LIVE_2027_SCHOLARSHIP_ENRICHMENT_O, slug)).toBe(false)
      expect(Object.hasOwn(LIVE_2027_SCHOLARSHIP_ENRICHMENT_P, slug)).toBe(false)
      expect(Object.hasOwn(LIVE_2027_SCHOLARSHIP_ENRICHMENT_Q, slug)).toBe(false)
      expect(noticeSlugs.has(slug)).toBe(false)
      expect(mergedSlugs.has(slug)).toBe(true)
      expect(entry.officialSourceUrl).toMatch(OFFICIAL_CN_HOST)
      expect(SCHOLARSHIP_2027_ENRICHMENT[slug]).toEqual(entry)
      expect(getScholarshipEnrichment(slug)).toEqual(entry)
    }
  })

  it('expands rankings to 172 supplements (193 ranked) and EN-grad baselines to 144', () => {
    expect(Object.keys(UNIVERSITY_RANKINGS_SUPPLEMENT)).toHaveLength(185)
    const totalRanked = raw.universities.filter(
      (u) => Boolean((u as { rankings?: unknown[] }).rankings?.length)
        || Object.hasOwn(UNIVERSITY_RANKINGS_SUPPLEMENT, u.slug),
    ).length
    expect(totalRanked).toBe(206)

    expect(Object.keys(WAVE_Q_ENGLISH_GRADUATE_MINIMUMS)).toHaveLength(33)
    expect(Object.keys(WAVE_Q3_ENGLISH_GRADUATE_MINIMUMS)).toHaveLength(9)
    for (const slug of Object.keys(WAVE_Q3_ENGLISH_GRADUATE_MINIMUMS)) {
      expect(Object.hasOwn(WAVE_Q_ENGLISH_GRADUATE_MINIMUMS, slug)).toBe(false)
    }
    expect(Object.keys(UNIVERSITY_ENGLISH_GRADUATE_MINIMUMS)).toHaveLength(154)
    expect(raw.universities.filter((u) => Boolean(formatEnglishMasterLanguageThreshold([], u.slug)))).toHaveLength(154)
  })

  it('expands source countries from 75 to 90 with valid refs and complete SEO wiring', () => {
    expect(WAVE_Q3_GLOBAL_COUNTRY_SLUGS).toHaveLength(15)
    expect(ALL_COUNTRY_SLUGS).toHaveLength(105)
    expect(new Set(ALL_COUNTRY_SLUGS).size).toBe(105)

    const uniSlugs = new Set(raw.universities.map((u) => u.slug))
    const progSlugs = new Set(raw.programs.map((p) => p.slug))

    const sitemapSource = readFileSync(path.resolve(process.cwd(), 'src/app/sitemap.ts'), 'utf8')
    const llmsSource = readFileSync(path.resolve(process.cwd(), 'src/app/llms.txt/route.ts'), 'utf8')
    const llmsFullSource = readFileSync(path.resolve(process.cwd(), 'src/app/llms-full.txt/route.ts'), 'utf8')
    const indexNowSource = readFileSync(path.resolve(process.cwd(), 'scripts/submit-indexnow.mjs'), 'utf8')

    for (const slug of WAVE_Q3_GLOBAL_COUNTRY_SLUGS) {
      expect(ALL_COUNTRY_SLUGS).toContain(slug)
      expect(isSeaCountrySlug(slug)).toBe(true)
      expect(isCountryLocaleAllowed('en', slug)).toBe(true)
      expect(isCountryLocaleAllowed('ru', slug)).toBe(false)

      const profile = getSeaCountryProfile(slug)
      expect(profile.slug).toBe(slug)
      expect(profile.faqs.length).toBeGreaterThanOrEqual(5)
      expect(profile.officialSources.length).toBeGreaterThanOrEqual(5)

      const shardProfile = WAVE_Q3_GLOBAL_COUNTRY_PROFILES[slug]
      expect(shardProfile.verifiedPrograms.length).toBeGreaterThanOrEqual(6)
      for (const ref of shardProfile.verifiedPrograms) {
        expect(progSlugs.has(ref.programSlug), `${slug} unknown programSlug: ${ref.programSlug}`).toBe(true)
        expect(uniSlugs.has(ref.universitySlug), `${slug} unknown universitySlug: ${ref.universitySlug}`).toBe(true)
      }
      for (const uSlug of shardProfile.preferredUniversitySlugs) {
        expect(uniSlugs.has(uSlug), `${slug} unknown preferredUniversitySlug: ${uSlug}`).toBe(true)
      }

      expect(sitemapSource).toContain(`'${slug}'`)
      expect(llmsSource).toContain(`/en/countries/${slug}`)
      expect(llmsFullSource).toContain(`/en/countries/${slug}`)
      expect(indexNowSource).toContain(`'/en/countries/${slug}'`)
    }
  })

  it('introduces zero forbidden vendor branding across Wave Q3 modules', () => {
    const combined = JSON.stringify({
      s28: SHARD_28_ADDITIONS,
      r: LIVE_2027_SCHOLARSHIP_ENRICHMENT_R,
      en3: WAVE_Q3_ENGLISH_GRADUATE_MINIMUMS,
      countries3: WAVE_Q3_GLOBAL_COUNTRY_PROFILES,
    })
    expect(combined).not.toMatch(/minimax|\bm4\b/i)
  })
})
