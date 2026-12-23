import { describe, expect, it, vi } from 'vitest'

vi.mock('server-only', () => ({}))
vi.mock('next/server', async (importOriginal) => {
  const actual = await importOriginal<typeof import('next/server')>()
  return { ...actual, connection: vi.fn(async () => undefined) }
})

import cities from '../../content/data/cities.json'
import universities from '../../content/data/universities.json'
import { getUnifiedCatalogData } from '@/lib/data/load'
import { getMergedCatalogScholarships, EXPANDED_SCHOLARSHIPS } from '@/lib/data/scholarship-expanded-catalog'
import { CITY_REALITY_CHECKS, UNIVERSITY_REALITY_CHECKS, getCityRealityCheck, getUniversityRealityCheck } from '@/lib/data/reality-checks'
import { BASE_CITY_REALITY_CHECKS } from '@/lib/data/city-shards/city-shard-base'
import { BASE_UNIVERSITY_REALITY_CHECKS } from '@/lib/data/university-shards/uni-shard-base'
import { CITY_SUMMARIES, getCitySummary } from '@/lib/data/city-enrichment'
import { UNIVERSITY_SUMMARIES, getUniversitySummary } from '@/lib/data/university-enrichment'
import { UNIVERSITY_RANKINGS_SUPPLEMENT, UNIVERSITY_TIER_TAGS } from '@/lib/data/university-rankings-supplement'
import { effectiveUniversityRankings, latestUniversityRanking } from '@/lib/data/rankings'
import { universityTierBadges } from '@/lib/data/university-tier-badges'
import type { LocalizedText, University, UniversityRanking } from '@/lib/data/types'

const TODAY = '2026-12-20'
const LOCALES = ['en', 'zh', 'ru', 'de', 'fr', 'es'] as const
const FORBIDDEN = /minimax|\bm4\b/iu

function hasAllLocales(value: LocalizedText | undefined): boolean {
  return Boolean(value) && LOCALES.every((locale) => (value![locale]?.trim().length ?? 0) > 0)
}

function realityHasAllLocales(entry: unknown): boolean {
  const walk = (node: unknown): boolean => {
    if (!node || typeof node !== 'object') return true
    const record = node as Record<string, unknown>
    if ('en' in record && 'zh' in record) return LOCALES.every((locale) => typeof record[locale] === 'string' && (record[locale] as string).trim().length > 0)
    return Object.values(record).every(walk)
  }
  return walk(entry)
}

describe('Wave B data depth', () => {
  it('links at least one scholarship to every one of the 296 unified universities', async () => {
    const data = await getUnifiedCatalogData(TODAY)
    expect(data.universities).toHaveLength(296)
    const merged = getMergedCatalogScholarships(data.scholarships)
    const linked = new Set(merged.flatMap((item) => item.universityIds))
    const uncovered = data.universities.filter((university) => !linked.has(university.id)).map((university) => university.slug)
    expect(uncovered).toEqual([])
  })

  it('merges 26 scholarship shards without duplicate ids or slugs', async () => {
    const data = await getUnifiedCatalogData(TODAY)
    const merged = getMergedCatalogScholarships(data.scholarships)
    expect(EXPANDED_SCHOLARSHIPS).toHaveLength(744)
    expect(new Set(merged.map((item) => item.id)).size).toBe(merged.length)
    expect(new Set(merged.map((item) => item.slug)).size).toBe(merged.length)
    expect(merged).toHaveLength(1100)
    expect(JSON.stringify(EXPANDED_SCHOLARSHIPS)).not.toMatch(FORBIDDEN)
  })

  it('covers all 65 cities with six-locale reality checks and summaries', () => {
    expect(cities).toHaveLength(65)
    expect(Object.keys(BASE_CITY_REALITY_CHECKS)).toHaveLength(10)
    for (const city of cities) {
      expect(CITY_REALITY_CHECKS[city.slug], `reality check ${city.slug}`).toBeDefined()
      expect(getCityRealityCheck(city.slug)).toBe(CITY_REALITY_CHECKS[city.slug])
      expect(realityHasAllLocales(CITY_REALITY_CHECKS[city.slug]), `reality locales ${city.slug}`).toBe(true)
      expect(hasAllLocales(CITY_SUMMARIES[city.slug]), `summary ${city.slug}`).toBe(true)
      expect(hasAllLocales(getCitySummary(city.slug, city.overview) ?? undefined), `resolved summary ${city.slug}`).toBe(true)
    }
  })

  it('covers at least 101 universities with six-locale reality checks and keeps base entries', () => {
    expect(Object.keys(BASE_UNIVERSITY_REALITY_CHECKS)).toHaveLength(21)
    const slugs = new Set((universities as University[]).map((university) => university.slug))
    const covered = [...slugs].filter((slug) => UNIVERSITY_REALITY_CHECKS[slug])
    expect(covered.length).toBeGreaterThanOrEqual(101)
    for (const slug of covered) {
      expect(realityHasAllLocales(UNIVERSITY_REALITY_CHECKS[slug]), `reality locales ${slug}`).toBe(true)
      expect(getUniversityRealityCheck(slug)).toBe(UNIVERSITY_REALITY_CHECKS[slug])
    }
    for (const [slug, entry] of Object.entries(BASE_UNIVERSITY_REALITY_CHECKS)) expect(UNIVERSITY_REALITY_CHECKS[slug]).toBe(entry)
  })

  it('leaves no university without a usable summary', () => {
    const missing = (universities as University[]).filter((university) => {
      const summary = getUniversitySummary(university.slug, university.summary)
      return !summary || (summary.en?.trim().length ?? 0) < 60
    })
    expect(missing.map((university) => university.slug)).toEqual([])
    expect(Object.keys(UNIVERSITY_SUMMARIES).length).toBeGreaterThanOrEqual(30)
    for (const slug of Object.keys(UNIVERSITY_SUMMARIES)) expect(hasAllLocales(UNIVERSITY_SUMMARIES[slug]), slug).toBe(true)
  })

  it('prefers a long base summary over enrichment', () => {
    const base = { en: 'A'.repeat(80), zh: '基础简介' }
    const resolved = getUniversitySummary(Object.keys(UNIVERSITY_SUMMARIES)[0]!, base)!
    expect(resolved.en).toBe(base.en)
    expect(resolved.zh).toBe(base.zh)
    expect(resolved.de).toBeTruthy()
    expect(getUniversitySummary('unknown-slug', null)).toBeNull()
  })

  it('ships tier tags and ranking supplements that all match real universities', () => {
    const slugs = new Set((universities as University[]).map((university) => university.slug))
    expect(Object.keys(UNIVERSITY_TIER_TAGS).length).toBeGreaterThanOrEqual(150)
    expect(Object.keys(UNIVERSITY_RANKINGS_SUPPLEMENT).length).toBeGreaterThanOrEqual(65)
    for (const slug of Object.keys(UNIVERSITY_TIER_TAGS)) expect(slugs.has(slug), `tier tag ${slug}`).toBe(true)
    for (const slug of Object.keys(UNIVERSITY_RANKINGS_SUPPLEMENT)) expect(slugs.has(slug), `ranking ${slug}`).toBe(true)
    expect(universityTierBadges('tsinghua-university', 'en')).toEqual(['C9 League', 'Project 985', 'Project 211', 'Double First-Class'])
    expect(universityTierBadges('not-a-school', 'en')).toEqual([])
  })

  it('uses supplemented rankings only for systems missing from the base record', () => {
    const slug = Object.keys(UNIVERSITY_RANKINGS_SUPPLEMENT)[0]!
    const supplemented = UNIVERSITY_RANKINGS_SUPPLEMENT[slug]!
    const system = supplemented[0]!.system
    const baseRanking: UniversityRanking = { ...supplemented[0]!, rankMin: 1, rankMax: 1, rankLabel: '1', year: 2020 }
    const school = { slug, rankings: [baseRanking] } as University
    expect(latestUniversityRanking(school, system, TODAY)).toBe(baseRanking)
    expect(effectiveUniversityRankings(school).filter((ranking) => ranking.system === system)).toEqual([baseRanking])
    const bare = { slug } as University
    expect(latestUniversityRanking(bare, system, TODAY)).toBeDefined()
    expect(latestUniversityRanking({ slug: 'rank-school-0' } as University, 'qs', TODAY)).toBeUndefined()
  })

  it('contains no forbidden vendor tokens in new data modules', () => {
    expect(JSON.stringify([CITY_SUMMARIES, UNIVERSITY_SUMMARIES, CITY_REALITY_CHECKS, UNIVERSITY_REALITY_CHECKS, UNIVERSITY_RANKINGS_SUPPLEMENT])).not.toMatch(FORBIDDEN)
  })
})