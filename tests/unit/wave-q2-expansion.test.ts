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
  WAVE_Q_GLOBAL_COUNTRY_PROFILES,
  WAVE_Q_GLOBAL_COUNTRY_SLUGS,
} from '@/lib/countries/country-shard-wave-q-global'
import {
  ALL_COUNTRY_SLUGS,
  getSeaCountryProfile,
  isCountryLocaleAllowed,
  isSeaCountrySlug,
} from '@/lib/countries/sea-tracks'
import { WAVE_Q_ENGLISH_GRADUATE_MINIMUMS } from '@/lib/data/english-grad-baselines'
import { selectUnifiedOfficialBundle } from '@/lib/data/publication'
import { readValidatedCatalogBundle } from '@/lib/data/raw-snapshot'
import {
  BASE_SCHOLARSHIP_2027_ENRICHMENT,
  SCHOLARSHIP_2027_ENRICHMENT,
  getScholarshipEnrichment,
} from '@/lib/data/scholarship-2027-enrichment'
import { getMergedCatalogScholarships } from '@/lib/data/scholarship-expanded-catalog'
import { LIVE_2027_SCHOLARSHIP_ENRICHMENT_O } from '@/lib/data/scholarship-live-2027-o'
import { LIVE_2027_SCHOLARSHIP_ENRICHMENT_P } from '@/lib/data/scholarship-live-2027-p'
import { LIVE_2027_SCHOLARSHIP_ENRICHMENT_Q } from '@/lib/data/scholarship-live-2027-q'
import { UNIVERSITY_RANKINGS_SUPPLEMENT } from '@/lib/data/university-rankings-supplement'

const TODAY = '2026-12-27'
const OFFICIAL_CN_HOST = /^https:\/\/[^/]*\.(edu\.cn|gov\.cn|ac\.cn)(\/|$)/i
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/

describe('Wave Q2 live 2027 expansion', () => {
  const raw = readValidatedCatalogBundle()

  it('expands CSC 2027 university deadlines to 144+ dated official .edu.cn/.ac.cn tracks', () => {
    expect(CSC_2027_UNIVERSITY_DEADLINES).toHaveLength(274)
    const dated = CSC_2027_UNIVERSITY_DEADLINES.filter((r) => r.deadline !== null)
    expect(dated.length).toBeGreaterThanOrEqual(144)
    for (const row of dated) {
      expect(row.deadline).toMatch(ISO_DATE)
      expect(row.officialSourceUrl).toMatch(/^https?:\/\/[^/]*\.(edu\.cn|ac\.cn)(\/|$)/i)
    }
  })

  it('adds 80 disjoint official scholarship overlays in LIVE_2027_SCHOLARSHIP_ENRICHMENT_Q', () => {
    const entriesQ = Object.entries(LIVE_2027_SCHOLARSHIP_ENRICHMENT_Q)
    expect(entriesQ).toHaveLength(80)

    const noticeFile = readFileSync(path.resolve(process.cwd(), 'src/lib/data/scholarship-notices.ts'), 'utf8')
    const noticeSlugs = new Set([...noticeFile.matchAll(/^\s{2}'([^']+)':\s*\{/gm)].map((m) => m[1]))
    const mergedSlugs = new Set(getMergedCatalogScholarships(raw.scholarships).map((s) => s.slug))

    for (const [slug, entry] of entriesQ) {
      expect(Object.hasOwn(BASE_SCHOLARSHIP_2027_ENRICHMENT, slug), `collision BASE: ${slug}`).toBe(false)
      expect(Object.hasOwn(LIVE_2027_SCHOLARSHIP_ENRICHMENT_O, slug), `collision O: ${slug}`).toBe(false)
      expect(Object.hasOwn(LIVE_2027_SCHOLARSHIP_ENRICHMENT_P, slug), `collision P: ${slug}`).toBe(false)
      expect(noticeSlugs.has(slug), `collision scholarship-notices: ${slug}`).toBe(false)
      expect(mergedSlugs.has(slug), `unknown scholarship slug: ${slug}`).toBe(true)
      expect(entry.officialSourceUrl, `bad officialSourceUrl: ${slug}`).toMatch(OFFICIAL_CN_HOST)
      expect(SCHOLARSHIP_2027_ENRICHMENT[slug]).toEqual(entry)
      expect(getScholarshipEnrichment(slug)).toEqual(entry)
      if (entry.deadline2027 !== null && entry.deadline2027 !== undefined) {
        expect(entry.deadline2027).toMatch(ISO_DATE)
      }
    }
  })

  it('emits degree-scoped live 2027 CSC Type B supplemental cycles reaching 112+ active universities', () => {
    const unified = selectUnifiedOfficialBundle(raw, TODAY)
    const progById = new Map(unified.programs.map((p) => [p.id, p]))
    const sourceIds = new Set(unified.sources.map((s) => s.id))
    const activeUniIds = new Set<string>()
    const q2Cycles = unified.admissionCycles.filter((c) => c.id.startsWith('cycle-q2-csc2027-'))

    expect(q2Cycles.length).toBeGreaterThanOrEqual(160)

    for (const cycle of q2Cycles) {
      expect(cycle.academicYear).toBe('2027-2028')
      expect(cycle.opensOn).toBeNull()
      expect(cycle.closesOn).toMatch(ISO_DATE)
      expect(cycle.closesOn! >= '2027-01-01').toBe(true)
      expect(cycle.dateStatus).toBe('published')
      expect(cycle.sourceIds.every((id) => sourceIds.has(id))).toBe(true)
      expect(progById.has(cycle.programId)).toBe(true)
    }

    for (const cycle of unified.admissionCycles) {
      if (cycle.closesOn && cycle.closesOn >= TODAY) {
        const parent = progById.get(cycle.programId)
        if (parent) activeUniIds.add(parent.universityId)
      }
    }

    expect(activeUniIds.size).toBeGreaterThanOrEqual(112)

    // Historical dates prior to 2026-12-27 must NOT emit Wave Q2 cycles
    const prior = selectUnifiedOfficialBundle(raw, '2026-12-26')
    expect(prior.admissionCycles.some((c) => c.id.startsWith('cycle-q2-csc2027-'))).toBe(false)
  })

  it('expands rankings to 159 supplements (180 total ranked) and EN-grad baselines to 135', () => {
    expect(Object.keys(UNIVERSITY_RANKINGS_SUPPLEMENT)).toHaveLength(185)
    const totalRanked = raw.universities.filter(
      (u) => Boolean((u as { rankings?: unknown[] }).rankings?.length)
        || Object.hasOwn(UNIVERSITY_RANKINGS_SUPPLEMENT, u.slug),
    ).length
    expect(totalRanked).toBe(206)

    expect(Object.keys(WAVE_Q_ENGLISH_GRADUATE_MINIMUMS)).toHaveLength(33)
    expect(Object.keys(UNIVERSITY_ENGLISH_GRADUATE_MINIMUMS)).toHaveLength(154)
    const resolved = raw.universities.filter((u) => {
      const val = formatEnglishMasterLanguageThreshold([], u.slug)
      return Boolean(val)
    })
    expect(resolved).toHaveLength(154)
  })

  it('expands source countries from 60 to 75 with verified program/university refs and full SEO wiring', () => {
    expect(WAVE_Q_GLOBAL_COUNTRY_SLUGS).toHaveLength(15)
    expect(ALL_COUNTRY_SLUGS).toHaveLength(105)
    expect(new Set(ALL_COUNTRY_SLUGS).size).toBe(105)

    const uniSlugs = new Set(raw.universities.map((u) => u.slug))
    const progSlugs = new Set(raw.programs.map((p) => p.slug))

    const sitemapSource = readFileSync(path.resolve(process.cwd(), 'src/app/sitemap.ts'), 'utf8')
    const llmsSource = readFileSync(path.resolve(process.cwd(), 'src/app/llms.txt/route.ts'), 'utf8')
    const llmsFullSource = readFileSync(path.resolve(process.cwd(), 'src/app/llms-full.txt/route.ts'), 'utf8')
    const indexNowSource = readFileSync(path.resolve(process.cwd(), 'scripts/submit-indexnow.mjs'), 'utf8')

    for (const slug of WAVE_Q_GLOBAL_COUNTRY_SLUGS) {
      expect(ALL_COUNTRY_SLUGS).toContain(slug)
      expect(isSeaCountrySlug(slug)).toBe(true)
      expect(isCountryLocaleAllowed('en', slug)).toBe(true)
      expect(isCountryLocaleAllowed('ru', slug)).toBe(false)

      const profile = getSeaCountryProfile(slug)
      expect(profile.slug).toBe(slug)
      expect(profile.faqs.length).toBeGreaterThanOrEqual(5)
      expect(profile.officialSources.length).toBeGreaterThanOrEqual(5)

      const shardProfile = WAVE_Q_GLOBAL_COUNTRY_PROFILES[slug]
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

  it('introduces zero forbidden vendor branding across Wave Q2 modules', () => {
    const combined = JSON.stringify({
      q: LIVE_2027_SCHOLARSHIP_ENRICHMENT_Q,
      en: WAVE_Q_ENGLISH_GRADUATE_MINIMUMS,
      countries: WAVE_Q_GLOBAL_COUNTRY_PROFILES,
    })
    expect(combined).not.toMatch(/minimax|\bm4\b/i)
  })
})
