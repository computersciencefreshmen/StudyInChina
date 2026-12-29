import { readFileSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it, vi } from 'vitest'

vi.mock('server-only', () => ({}))

import {
  UNIVERSITY_ENGLISH_GRADUATE_MINIMUMS,
  formatEnglishMasterLanguageThreshold,
} from '@/lib/collections/english-masters-top50'
import {
  WAVE_Q4_GLOBAL_COUNTRY_PROFILES,
  WAVE_Q4_GLOBAL_COUNTRY_SLUGS,
} from '@/lib/countries/country-shard-wave-q4-global'
import {
  ALL_COUNTRY_SLUGS,
  getSeaCountryProfile,
  isCountryLocaleAllowed,
  isSeaCountrySlug,
} from '@/lib/countries/sea-tracks'
import {
  WAVE_Q3_ENGLISH_GRADUATE_MINIMUMS,
  WAVE_Q4_ENGLISH_GRADUATE_MINIMUMS,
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
import { LIVE_2027_SCHOLARSHIP_ENRICHMENT_S } from '@/lib/data/scholarship-live-2027-s'
import {
  SHARD_ADDITIONS as SHARD_29_ADDITIONS,
  SHARD_ENRICHMENT as SHARD_29_ENRICHMENT,
} from '@/lib/data/scholarship-shards/shard-29-masters-excellence-2027'
import { UNIVERSITY_RANKINGS_SUPPLEMENT } from '@/lib/data/university-rankings-supplement'

const TODAY = '2026-12-29'
const OFFICIAL_CN_HOST = /^https:\/\/[^/]*\.(edu\.cn|gov\.cn|ac\.cn)(\/|$)/i

describe('Wave Q4 milestone 2027 expansion', () => {
  const raw = readValidatedCatalogBundle()

  it('adds shard-29 (+50) reaching 851 expanded / 1,207 merged scholarships with >=3 per uni (raw) and <=2 low (unified)', () => {
    const unified = selectUnifiedOfficialBundle(raw, TODAY)
    expect(SHARD_29_ADDITIONS).toHaveLength(50)
    expect(Object.keys(SHARD_29_ENRICHMENT)).toHaveLength(50)
    expect(EXPANDED_SCHOLARSHIPS).toHaveLength(851)
    expect(Object.keys(SHARD_SCHOLARSHIP_ENRICHMENT)).toHaveLength(1207)

    const mergedUnified = getMergedCatalogScholarships(unified.scholarships)
    expect(mergedUnified).toHaveLength(1207)

    const uniIds = new Set(raw.universities.map((u) => u.id))
    for (const item of SHARD_29_ADDITIONS) {
      expect(item.id.startsWith('schol-m2027-')).toBe(true)
      expect(item.applicationUrl).toMatch(/^https:\/\//i)
      for (const uid of item.universityIds) {
        expect(uniIds.has(uid)).toBe(true)
      }
    }

    const rawCounts = new Map<string, number>()
    const unifiedCounts = new Map<string, number>()
    for (const u of raw.universities) {
      rawCounts.set(u.id, 0)
      unifiedCounts.set(u.id, 0)
    }
    for (const s of getMergedCatalogScholarships(raw.scholarships)) {
      for (const uid of s.universityIds) {
        if (rawCounts.has(uid)) rawCounts.set(uid, (rawCounts.get(uid) ?? 0) + 1)
      }
    }
    for (const s of mergedUnified) {
      for (const uid of s.universityIds) {
        if (unifiedCounts.has(uid)) unifiedCounts.set(uid, (unifiedCounts.get(uid) ?? 0) + 1)
      }
    }
    expect(Math.min(...rawCounts.values())).toBeGreaterThanOrEqual(3)
    expect(Math.min(...unifiedCounts.values())).toBeGreaterThanOrEqual(2)
    expect([...unifiedCounts.values()].filter((v) => v <= 2).length).toBeLessThanOrEqual(2)
  })

  it('adds 100 disjoint Wave S live 2027 scholarship overlays (360 total O+P+Q+R+S)', () => {
    const entriesS = Object.entries(LIVE_2027_SCHOLARSHIP_ENRICHMENT_S)
    expect(entriesS).toHaveLength(100)
    const noticeFile = readFileSync(path.resolve(process.cwd(), 'src/lib/data/scholarship-notices.ts'), 'utf8')
    const noticeSlugs = new Set([...noticeFile.matchAll(/^\s{2}'([^']+)':\s*\{/gm)].map((m) => m[1]))
    const mergedSlugs = new Set(getMergedCatalogScholarships(raw.scholarships).map((s) => s.slug))

    for (const [slug, entry] of entriesS) {
      expect(Object.hasOwn(BASE_SCHOLARSHIP_2027_ENRICHMENT, slug)).toBe(false)
      expect(Object.hasOwn(LIVE_2027_SCHOLARSHIP_ENRICHMENT_O, slug)).toBe(false)
      expect(Object.hasOwn(LIVE_2027_SCHOLARSHIP_ENRICHMENT_P, slug)).toBe(false)
      expect(Object.hasOwn(LIVE_2027_SCHOLARSHIP_ENRICHMENT_Q, slug)).toBe(false)
      expect(Object.hasOwn(LIVE_2027_SCHOLARSHIP_ENRICHMENT_R, slug)).toBe(false)
      expect(noticeSlugs.has(slug)).toBe(false)
      expect(mergedSlugs.has(slug)).toBe(true)
      expect(entry.officialSourceUrl).toMatch(OFFICIAL_CN_HOST)
      expect(SCHOLARSHIP_2027_ENRICHMENT[slug]).toEqual(entry)
      expect(getScholarshipEnrichment(slug)).toEqual(entry)
    }
  })

  it('crosses 200+ ranked universities (185 supplements / 206 total) and 150+ EN-grad baselines (154)', () => {
    expect(Object.keys(UNIVERSITY_RANKINGS_SUPPLEMENT)).toHaveLength(185)
    const totalRanked = raw.universities.filter(
      (u) => Boolean((u as { rankings?: unknown[] }).rankings?.length)
        || Object.hasOwn(UNIVERSITY_RANKINGS_SUPPLEMENT, u.slug),
    ).length
    expect(totalRanked).toBe(206)

    expect(Object.keys(WAVE_Q4_ENGLISH_GRADUATE_MINIMUMS)).toHaveLength(10)
    for (const slug of Object.keys(WAVE_Q4_ENGLISH_GRADUATE_MINIMUMS)) {
      expect(Object.hasOwn(WAVE_Q_ENGLISH_GRADUATE_MINIMUMS, slug)).toBe(false)
      expect(Object.hasOwn(WAVE_Q3_ENGLISH_GRADUATE_MINIMUMS, slug)).toBe(false)
    }
    expect(Object.keys(UNIVERSITY_ENGLISH_GRADUATE_MINIMUMS)).toHaveLength(154)
    expect(raw.universities.filter((u) => Boolean(formatEnglishMasterLanguageThreshold([], u.slug)))).toHaveLength(154)
  })

  it('crosses 100+ source countries (90 -> 105) with valid refs, <=150-word quickAnswers, 5 FAQs, and complete SEO wiring', () => {
    expect(WAVE_Q4_GLOBAL_COUNTRY_SLUGS).toHaveLength(15)
    expect(ALL_COUNTRY_SLUGS).toHaveLength(105)
    expect(new Set(ALL_COUNTRY_SLUGS).size).toBe(105)

    const uniSlugs = new Set(raw.universities.map((u) => u.slug))
    const progSlugs = new Set(raw.programs.map((p) => p.slug))

    const sitemapSource = readFileSync(path.resolve(process.cwd(), 'src/app/sitemap.ts'), 'utf8')
    const llmsSource = readFileSync(path.resolve(process.cwd(), 'src/app/llms.txt/route.ts'), 'utf8')
    const llmsFullSource = readFileSync(path.resolve(process.cwd(), 'src/app/llms-full.txt/route.ts'), 'utf8')
    const indexNowSource = readFileSync(path.resolve(process.cwd(), 'scripts/submit-indexnow.mjs'), 'utf8')

    for (const slug of WAVE_Q4_GLOBAL_COUNTRY_SLUGS) {
      expect(ALL_COUNTRY_SLUGS).toContain(slug)
      expect(isSeaCountrySlug(slug)).toBe(true)
      expect(isCountryLocaleAllowed('en', slug)).toBe(true)
      expect(isCountryLocaleAllowed('ru', slug)).toBe(false)

      const profile = getSeaCountryProfile(slug)
      expect(profile.slug).toBe(slug)
      expect(profile.quickAnswer.trim().split(/\s+/).length).toBeLessThanOrEqual(150)
      expect(profile.faqs).toHaveLength(5)
      expect(profile.officialSources.length).toBeGreaterThanOrEqual(5)

      const shardProfile = WAVE_Q4_GLOBAL_COUNTRY_PROFILES[slug]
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

  it('introduces zero forbidden vendor branding across Wave Q4 modules', () => {
    const combined = JSON.stringify({
      s29: SHARD_29_ADDITIONS,
      s: LIVE_2027_SCHOLARSHIP_ENRICHMENT_S,
      en4: WAVE_Q4_ENGLISH_GRADUATE_MINIMUMS,
      countries4: WAVE_Q4_GLOBAL_COUNTRY_PROFILES,
    })
    expect(combined).not.toMatch(/minimax|\bm4\b/i)
  })
})
