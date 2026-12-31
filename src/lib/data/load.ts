import 'server-only'
import { cache } from 'react'
import { readValidatedCatalogBundle } from './raw-snapshot'
import { assertPublicProgramQualityBackend, getPublicCatalogSnapshot } from '@/lib/catalog/public-snapshot'
import { getTodayDate } from './freshness'
import { createCatalogRepository, type CatalogRepository } from '@/lib/catalog'
import { selectDiscoveryData } from './discovery'
import { readIdentityAcceptances } from './identity-acceptance-store'
import { readFieldVerifications } from './field-verification-store'
import { isContentPreviewEnabled } from './preview'
import type { DataBundle } from './types'
import { canonicalUniversitySlug } from './slug-aliases'
import { selectDetailedPublicPrograms } from './public-program-quality'
import type { IdentityAcceptance } from './identity-acceptance'
import type { FieldVerification } from './field-verification'
import {
  resolveProgramLifecycle,
  selectArchivedAlternatives,
  selectArchivedOfficialPrograms,
  selectUnifiedOfficialBundle,
  selectUnifiedProgramForDetail,
  type UnifiedProgramDetailResult,
} from './publication'

const EMPTY_IDENTITIES = Object.freeze([]) as unknown as IdentityAcceptance[]
const EMPTY_FIELD_EVIDENCE = Object.freeze([]) as unknown as FieldVerification[]

export {
  resolveProgramLifecycle,
  selectArchivedAlternatives,
  selectArchivedOfficialPrograms,
  selectUnifiedOfficialBundle,
  selectUnifiedProgramForDetail,
  type UnifiedProgramDetailResult,
}

export const getAllData = cache((): DataBundle => readValidatedCatalogBundle())

const getPublishedData = cache((today: string): DataBundle => getPublicCatalogSnapshot(getAllData(), today).current)

export function getData(): DataBundle {
  const data = getAllData()
  const previewEnabled = isContentPreviewEnabled(process.env)
  return previewEnabled ? data : getPublishedData(getTodayDate())
}

let catalogRepository: CatalogRepository | undefined

function activeCatalogRepository(): CatalogRepository {
  catalogRepository ??= createCatalogRepository()
  assertPublicProgramQualityBackend(catalogRepository.mode)
  return catalogRepository
}

const getRepositoryData = cache(async (today: string): Promise<DataBundle> => {
  const data = await activeCatalogRepository().getBundle()
  const previewEnabled = isContentPreviewEnabled(process.env)
  if (!previewEnabled && activeCatalogRepository().mode === 'json') return getPublicCatalogSnapshot(data, today).directory
  return previewEnabled ? data : selectDetailedPublicPrograms(selectDiscoveryData(data, today,
    activeCatalogRepository().mode === 'json' ? readIdentityAcceptances(undefined, { strictProjection: true }) : [],
    activeCatalogRepository().mode === 'json' ? readFieldVerifications() : []), today, data)
})

const getUnifiedRepositoryData = cache(async (today: string): Promise<DataBundle> => {
  const data = await activeCatalogRepository().getBundle()
  const previewEnabled = isContentPreviewEnabled(process.env)
  if (previewEnabled) return data
  const isJson = activeCatalogRepository().mode === 'json'
  const rawIdentities = isJson ? readIdentityAcceptances(undefined, { strictProjection: true }) : EMPTY_IDENTITIES
  const rawFieldEvidence = isJson ? readFieldVerifications() : EMPTY_FIELD_EVIDENCE
  const identities = rawIdentities.length ? rawIdentities : EMPTY_IDENTITIES
  const fieldEvidence = rawFieldEvidence.length ? rawFieldEvidence : EMPTY_FIELD_EVIDENCE
  return selectUnifiedOfficialBundle(data, today, identities, fieldEvidence)
})

/** Runtime page loader used by json, shadow, and d1 deployments. */
export function getCatalogData(): Promise<DataBundle> {
  return getRepositoryData(getTodayDate())
}

/**
 * Runtime unified official catalog loader for public catalog queries, match
 * pool, university pages, and sitemap generation. Preserves `getCatalogData()`
 * for strict `CatalogApiService` and `validate:directory` compatibility.
 */
export function getUnifiedCatalogData(today = getTodayDate()): Promise<DataBundle> {
  return getUnifiedRepositoryData(today)
}

/**
 * Resolves an official program for detail rendering, including `archived`
 * programs that are excluded from the public catalog list.
 */
export async function getUnifiedProgramForDetail(
  slug: string,
  today = getTodayDate(),
): Promise<UnifiedProgramDetailResult | undefined> {
  const [rawBundle, unifiedBundle] = await Promise.all([
    activeCatalogRepository().getBundle(),
    getUnifiedCatalogData(today),
  ])
  return selectUnifiedProgramForDetail(rawBundle, slug, today, unifiedBundle)
}

export async function getCatalogUniversityBySlug(slug: string) {
  return (await getCatalogData()).universities.find((item) => item.slug === slug)
}

export async function getCatalogProgramBySlug(slug: string) {
  return (await getCatalogData()).programs.find((item) => item.slug === slug)
}

export async function getCatalogScholarshipBySlug(slug: string) {
  return (await getCatalogData()).scholarships.find((item) => item.slug === slug)
}

export async function getCatalogCityBySlug(slug: string) {
  return (await getCatalogData()).cities.find((item) => item.slug === slug)
}

export function resetCatalogRepositoryForTests() {
  catalogRepository = undefined
}

export function getUniversityBySlug(slug: string) {
  const canonicalSlug = canonicalUniversitySlug(slug)
  return getData().universities.find((item) => item.slug === canonicalSlug)
}
export function getProgramBySlug(slug: string) { return getData().programs.find((item) => item.slug === slug) }
export function getScholarshipBySlug(slug: string) { return getData().scholarships.find((item) => item.slug === slug) }
export function getCityBySlug(slug: string) { return getData().cities.find((item) => item.slug === slug) }
