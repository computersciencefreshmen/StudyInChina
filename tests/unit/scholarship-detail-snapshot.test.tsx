import { renderToStaticMarkup } from 'react-dom/server'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import ScholarshipDetail, { generateMetadata } from '@/app/[locale]/scholarships/[slug]/page'
import { publicScholarshipMetadata, renderPublicScholarship } from '@/app/[locale]/scholarships/[slug]/scholarship-detail'
import { scholarshipDetailCatalog, scholarshipSources } from '@/app/[locale]/scholarships/[slug]/detail-catalog'
import { freezeSnapshot } from '@/lib/data/file-snapshot'
import { publicScholarshipDetails } from '@/lib/data/scholarship-public-details'
import { getCatalogData, getUnifiedCatalogData } from '@/lib/data/load'
import type { DataBundle, Scholarship } from '@/lib/data/types'
import rawAwards from '../../content/data/scholarships.json'

vi.mock('next/server', () => ({ connection: vi.fn(async () => undefined) }))
vi.mock('next/navigation', () => ({ notFound: () => { throw new Error('not_found') } }))
vi.mock('@/lib/data/load', () => ({ getUnifiedCatalogData: vi.fn(), getCatalogData: vi.fn() }))

const day = '2027-01-01'
const next = '2027-01-02'
const award: Scholarship = {
  id: 'award', slug: 'award', name: { en: 'Example award' }, providerType: 'city',
  verifiedAt: '2026-12-10', reviewAfter: day, status: 'verified', sourceIds: ['b', 'a', 'b'],
  universityIds: [], programIds: [], applicationUrl: 'https://example.edu/apply', deadline: day,
  coverage: { tuition: 'full', accommodation: 'unknown', insurance: true, stipendCnyPerMonth: null },
  summary: { en: 'Verified funding.' }, eligibility: [{ en: 'New students only.' }],
}

function bundle(scholarships: Scholarship[] = []): DataBundle {
  return {
    scholarships, cities: [], universities: [], programs: [], admissionCycles: [],
    sources: ['a', 'b'].map(id => ({ id, title: id, publisher: 'Example', url: 'https://example.edu/' + id,
      kind: 'scholarship', language: 'en', official: true, accessedAt: '2026-12-01' })),
  }
}

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date'] })
  vi.setSystemTime(new Date(day + 'T15:59:59Z'))
  vi.mocked(getUnifiedCatalogData).mockResolvedValue(freezeSnapshot(bundle([award])))
  vi.mocked(getCatalogData).mockResolvedValue(freezeSnapshot(bundle()))
})
afterEach(() => { vi.useRealTimers(); vi.resetAllMocks() })

describe('scholarship detail snapshots', () => {
  it('uses the same public SEO and HTML and drops stale facts after Shanghai midnight', async () => {
    const props = { params: Promise.resolve({ locale: 'en', slug: award.slug }) }
    const html = renderToStaticMarkup(await renderPublicScholarship('en', award.slug, day))
    expect(html).toEqual(renderToStaticMarkup(await ScholarshipDetail(props)))
    expect(html).toContain('New students only.')
    expect(html).toContain(award.applicationUrl)
    const meta = await publicScholarshipMetadata('en', award.slug, day)
    expect(meta).toEqual(await generateMetadata(props))
    expect(meta.alternates?.canonical).toBe('/en/scholarships/award')
    expect(meta.robots).toBeUndefined()
    vi.setSystemTime(new Date(day + 'T16:00:00Z'))
    const stale = renderToStaticMarkup(await ScholarshipDetail(props))
    expect(stale).toEqual(renderToStaticMarkup(await renderPublicScholarship('en', award.slug, next)))
    expect(stale).not.toMatch(/Verified funding|New students only|example\.edu\/apply/)
    expect((await generateMetadata(props)).robots).toEqual({ index: false, follow: true })
  })

  it('preserves source order, rotates by day and generation, and bypasses mutable snapshots', () => {
    const data = freezeSnapshot(bundle([award]))
    const current = scholarshipDetailCatalog(data, day)
    expect(scholarshipDetailCatalog(data, day)).toBe(current)
    expect(scholarshipDetailCatalog(data, next)).not.toBe(current)
    expect(scholarshipDetailCatalog(freezeSnapshot(bundle()), day).find(award.slug)).toBeUndefined()
    expect(scholarshipSources(data.sources, award.sourceIds)).toEqual(data.sources)
    const mutable = bundle([award])
    expect(scholarshipDetailCatalog(mutable, day).find(award.slug)).toBe(award)
    mutable.scholarships = []
    expect(scholarshipDetailCatalog(mutable, day).find(award.slug)).toBeUndefined()
  })

  it('does not revive missing, draft, archived or future awards', async () => {
    const hidden = [{ ...award, status: 'draft' as const }, { ...award, status: 'archived' as const },
      { ...award, verifiedAt: next }]
    for (const records of [[], ...hidden.map(item => [item])]) {
      vi.mocked(getUnifiedCatalogData).mockResolvedValue(freezeSnapshot(bundle(records)))
      expect(await publicScholarshipMetadata('en', award.slug, day)).toEqual({})
      await expect(renderPublicScholarship('en', award.slug, day)).rejects.toThrow('not_found')
    }
  })

  it('allows only bundled additions and ends sharing at the earlier of review or deadline', () => {
    const raw = new Set(rawAwards.map(row => row.slug))
    const allowed = publicScholarshipDetails(day)
    expect(allowed.length).toBeGreaterThan(0)
    expect(allowed.every(row => row.through >= day && !raw.has(row.slug))).toBe(true)
    const slug = 'exp-csc-yes-china'
    expect(allowed).toContainEqual({ slug, through: '2027-03-29' })
    expect(publicScholarshipDetails('2027-03-30').some(row => row.slug === slug)).toBe(false)
    expect(publicScholarshipDetails('2099-01-01')).toEqual([])
  })
})
