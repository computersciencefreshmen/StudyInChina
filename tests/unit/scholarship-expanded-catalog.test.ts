import { describe, expect, it, vi } from 'vitest'

vi.mock('server-only', () => ({}))
vi.mock('next/server', async (importOriginal) => {
  const actual = await importOriginal<typeof import('next/server')>()
  return {
    ...actual,
    connection: vi.fn(async () => undefined),
  }
})

import admissionCycles from '../../content/data/admission-cycles.json'
import cities from '../../content/data/cities.json'
import programs from '../../content/data/programs.json'
import scholarships from '../../content/data/scholarships.json'
import sources from '../../content/data/sources.json'
import universities from '../../content/data/universities.json'
import {
  BASE_SCHOLARSHIP_2027_ENRICHMENT,
  getScholarshipEnrichment,
  SCHOLARSHIP_2027_ENRICHMENT,
} from '@/lib/data/scholarship-2027-enrichment'
import {
  EXPANDED_SCHOLARSHIPS,
  getExpandedScholarshipBySlug,
  getMergedCatalogScholarships,
  SHARD_SCHOLARSHIP_ENRICHMENT,
} from '@/lib/data/scholarship-expanded-catalog'
import { selectUnifiedOfficialBundle } from '@/lib/data/publication'
import { isEligibleScholarship, scholarshipAppliesToUniversity } from '@/lib/data/scholarship-scope'
import type { City, DataBundle, University } from '@/lib/data/types'
import { isIndexableScholarship } from '@/lib/seo/indexability'
import ScholarshipDetail, { generateMetadata as generateScholarshipMetadata } from '@/app/[locale]/scholarships/[slug]/page'

const TODAY = '2026-12-19'

const rawBundle = {
  admissionCycles,
  cities,
  programs,
  scholarships,
  sources,
  universities,
} as DataBundle

describe('expanded scholarship catalog and 2027 enrichment merge', () => {
  it('merges all 356 unified base scholarships with 744 expanded scholarships without duplicates', () => {
    const unified = selectUnifiedOfficialBundle(rawBundle, TODAY)
    expect(unified.scholarships).toHaveLength(356)
    expect(EXPANDED_SCHOLARSHIPS).toHaveLength(744)

    const merged = getMergedCatalogScholarships(unified.scholarships)
    expect(merged.length).toBeGreaterThanOrEqual(1100)
    expect(merged).toHaveLength(1100)

    const ids = new Set(merged.map((item) => item.id))
    const slugs = new Set(merged.map((item) => item.slug))
    expect(ids.size).toBe(merged.length)
    expect(slugs.size).toBe(merged.length)

    for (const baseItem of unified.scholarships) {
      expect(getScholarshipEnrichment(baseItem.slug), `missing enrichment for ${baseItem.slug}`).not.toBeNull()
    }
    const nonIndexable: string[] = []
    for (const expandedItem of EXPANDED_SCHOLARSHIPS) {
      expect(getExpandedScholarshipBySlug(expandedItem.slug)).toBe(expandedItem)
      expect(getScholarshipEnrichment(expandedItem.slug), `missing enrichment for ${expandedItem.slug}`).not.toBeNull()
      if (!isIndexableScholarship(expandedItem)) nonIndexable.push(expandedItem.slug)
    }
    // Honest Wave H correction: utibet standalone funding & 2027 deadline remain unconfirmed, so it stays noindex.
    expect(nonIndexable).toEqual(['schol-prov2027-tibet-university'])
  })

  it('preserves hand-verified base 2027 enrichments at highest priority', () => {
    for (const [slug, baseEntry] of Object.entries(BASE_SCHOLARSHIP_2027_ENRICHMENT)) {
      expect(SCHOLARSHIP_2027_ENRICHMENT[slug]).toEqual(baseEntry)
      expect(getScholarshipEnrichment(slug)).toEqual(baseEntry)
    }
    expect(Object.keys(SHARD_SCHOLARSHIP_ENRICHMENT).length).toBe(1100)
  })

  it('references valid universityIds and respects provincial scope across all expanded awards', () => {
    const universityById = new Map((universities as University[]).map((item) => [item.id, item]))
    const cityById = new Map((cities as City[]).map((item) => [item.id, item]))

    for (const item of EXPANDED_SCHOLARSHIPS) {
      for (const universityId of item.universityIds) {
        const university = universityById.get(universityId)
        expect(university, `${item.slug} references missing university ${universityId}`).toBeDefined()
        if (item.providerType === 'province' && item.programIds.length === 0) {
          expect(
            scholarshipAppliesToUniversity(item, university!, cityById, universityById),
            `${item.slug} failed provincial check for ${universityId}`,
          ).toBe(true)
        }
      }
      expect(isEligibleScholarship(item, TODAY)).toBe(true)
    }
  })

  it('resolves expanded scholarship slugs cleanly in detail page and metadata', async () => {
    const sampleSlug = EXPANDED_SCHOLARSHIPS[0]!.slug
    const meta = await generateScholarshipMetadata({
      params: Promise.resolve({ locale: 'en', slug: sampleSlug }),
    })
    expect(meta.title).toBeTruthy()

    const pageElement = await ScholarshipDetail({
      params: Promise.resolve({ locale: 'en', slug: sampleSlug }),
    })
    expect(pageElement).toBeTruthy()

    const gapSampleSlug = 'exp-gap-polyu-entry-scholarship'
    const gapMeta = await generateScholarshipMetadata({
      params: Promise.resolve({ locale: 'zh', slug: gapSampleSlug }),
    })
    expect(gapMeta.title).toBeTruthy()

    const gapPage = await ScholarshipDetail({
      params: Promise.resolve({ locale: 'zh', slug: gapSampleSlug }),
    })
    expect(gapPage).toBeTruthy()
  })
})
