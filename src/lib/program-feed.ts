import 'server-only'
import { createHash } from 'node:crypto'
import localData from '../../content/third-party/details.json'
import localManifest from '../../content/third-party/manifest.json'
import type { ThirdPartyProgram } from './third-party-programs'
import { programWithdrawalReason } from './program-publication-policy.mjs'
import { CatalogRepositoryError, ProgramFeedTransportError } from './catalog/types'
import { freezeSnapshot } from './data/file-snapshot'
import { programFeedRequest } from './program-feed-origin'

export type ProgramFeedSummary = {
  capturedCount: number
  schoolCount: number
  sourceCount: number
  quality?: FeedQuality
}
type FeedQuality = { captured: number; archived: number; withdrawn: number; degreeRequirementsMaterialsPresent: number;
  missing: { degree: number; requirements: number; materials: number } }

export type ProgramFeedIndex = {
  monitor?: { eligibleWindowsWithoutGrowth: number; reason: string | null }
  revision: string
  generatedAt: string
  programs: ThirdPartyProgram[]
  summary: ProgramFeedSummary
}

const records = localData.programs as unknown as ThirdPartyProgram[]
const localVisible = records.filter(record => !programWithdrawalReason(record))
const byId = new Map(localVisible.map(record => [record.id, record]))
const basicFields = ['degree', 'language', 'duration', 'startDate', 'deadline', 'tuition', 'applicationFee', 'providerServiceFee'] as const
const localIndex: ProgramFeedIndex = {
  revision: `local-${localManifest.candidateSnapshot.sha256}`,
  generatedAt: localManifest.generatedAt,
  programs: localVisible.map(record => ({
    ...record,
    fields: Object.fromEntries(basicFields.filter(key => record.fields[key] !== undefined).map(key => [key, record.fields[key]])),
  })),
  summary: {
    capturedCount: records.length,
    schoolCount: new Set(records.map(record => record.schoolId)).size,
    sourceCount: new Set(records.map(record => record.provider)).size,
  },
}

type Descriptor = { path: string; sha256: string; bytes: number; count?: number }
type Publication = { version: 1; sourceRevision: string; visibleCount: number; withdrawnIds: string[]; indexShards: Descriptor[]; revision: string; quality?: FeedQuality }
type FeedManifest = { schemaVersion: number; revision: string; generatedAt: string; official: boolean;
  monitor?: ProgramFeedIndex['monitor'];
  counts: { programCount: number; capturedCount: number; schoolCount: number; sourceCount: number }; indexShards: Descriptor[]; publication?: Publication }
const digest = (value: Uint8Array | string) => createHash('sha256').update(value).digest('hex')
const canonical = (value: unknown): string => {
  if (Array.isArray(value)) return `[${value.map(canonical).join(',')}]`
  if (value && typeof value === 'object') return `{${Object.entries(value).sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0).filter(([, item]) => item !== undefined).map(([key, item]) => `${JSON.stringify(key)}:${canonical(item)}`).join(',')}}`
  return JSON.stringify(value)
}
let currentIndex = localIndex
type DetailRef = { descriptor: Descriptor; expected: ThirdPartyProgram }
// Keep only the committed generation. Captured rows share their normalized
// records with the live index; discovery rows need only an ID for validation.
type VerifiedShard = { descriptor: Descriptor; rows: (DetailRef | string)[] }
let verifiedShards = new Map<string, VerifiedShard>()
let references = new Map<string, DetailRef>()
const inFlight = new WeakMap<DetailRef, Promise<ThirdPartyProgram>>()
const compareIds = new Intl.Collator('en', { numeric: true }).compare
let lastAttempt = 0
let pending: Promise<ProgramFeedIndex> | undefined
const detailCache = new Map<string, ThirdPartyProgram>()

function remoteEnabled() {
  return process.env.PROGRAM_FEED_ENABLED !== 'false'
    && (process.env.PROGRAM_FEED_ENABLED === 'true' || process.env.VERCEL_ENV === 'production')
}

async function readFeed(path: string, descriptor?: Descriptor): Promise<unknown> {
  const isManifest = path === 'manifest.json' || path === 'receipts/site-last-good.json'
  const maximum = isManifest ? 256_000 : path.startsWith('indexes/') ? 1_000_000 : 5_000_000
  if (!isManifest && (!/^(?:indexes\/[a-f0-9]{64}|details\/[a-f0-9]{2}\/[a-f0-9]{64})\.json$/.test(path)
    || !descriptor || !Number.isSafeInteger(descriptor.bytes) || descriptor.bytes < 1 || descriptor.bytes > maximum
    || !/^[a-f0-9]{64}$/.test(descriptor.sha256))) throw new Error('program_feed_descriptor_invalid')
  const { url, headers } = programFeedRequest(path)
  const response = await fetch(url, {
    headers,
    redirect: 'error', signal: AbortSignal.timeout(10_000),
    next: { revalidate: isManifest ? 60 : 86_400 },
  }).catch(cause => { throw new ProgramFeedTransportError('program_feed_unreachable', { cause }) })
  if (!response.ok || !response.body) throw new ProgramFeedTransportError('program_feed_unavailable')
  if (Number(response.headers.get('content-length') || 0) > maximum) throw new Error('program_feed_too_large')
  const reader = response.body.getReader(), chunks: Uint8Array[] = []
  let size = 0
  try {
    while (true) {
      const part = await reader.read().catch(cause => { throw new ProgramFeedTransportError('program_feed_interrupted', { cause }) })
      if (part.done) break
      size += part.value.length
      if (size > maximum) { await reader.cancel(); throw new Error('program_feed_too_large') }
      chunks.push(part.value)
    }
  } finally { reader.releaseLock() }
  const bytes = Buffer.concat(chunks)
  if (descriptor && (size !== descriptor.bytes || digest(bytes) !== descriptor.sha256)) throw new Error('program_feed_hash_mismatch')
  return JSON.parse(bytes.toString('utf8'))
}

function sourceRecord(value: unknown): ThirdPartyProgram {
  if (!value || typeof value !== 'object') throw new Error('program_feed_record_invalid')
  const row = value as ThirdPartyProgram
  if (!/^[a-z][a-z0-9-]{1,160}$/.test(row.id) || row.status !== 'extracted' || row.official !== false || row.admissionYear !== null
    || ![row.name, row.schoolName, row.schoolId, row.sourceId, row.provider].every(text => typeof text === 'string' && text.length > 0 && text.length < 2000)
    || !row.fetchedAt || Number.isNaN(Date.parse(row.fetchedAt)) || !row.fields || typeof row.fields !== 'object') throw new Error('program_feed_record_invalid')
  const url = new URL(row.sourceUrl)
  if (url.protocol !== 'https:' || url.username || url.password || url.port
    || !(row.provider === 'SICAS' ? ['www.sicas.com.cn', 'sicas.com.cn'].includes(url.hostname)
      : row.provider === 'CUCAS' && /^[a-z0-9-]+\.cucas\.cn$/.test(url.hostname))) throw new Error('program_feed_source_invalid')
  const allowedFields = [...basicFields, 'requirements', 'materials', 'description', 'fees'] as const
  const fields: ThirdPartyProgram['fields'] = {}
  for (const key of allowedFields) if (row.fields[key] !== undefined) {
    if (typeof row.fields[key] !== 'string' || row.fields[key]!.length > 500_000) throw new Error('program_feed_field_invalid')
    fields[key] = row.fields[key]
  }
  const evidenceRow = row as ThirdPartyProgram & { archiveSha256?: string; fieldEvidence?: Record<string, {
    sourceUrl?: string; fetchedAt?: string; selector?: string; text?: string; evidenceHash?: string; archiveSha256?: string }> }
  const fieldSources: NonNullable<ThirdPartyProgram['fieldSources']> = {}
  for (const key of allowedFields) {
    const fact = evidenceRow.fieldEvidence?.[key]
    if (!fields[key] || !fact || typeof fact.text !== 'string' || !fact.text.includes(fields[key]!)
      || typeof fact.selector !== 'string' || fact.selector.length > 2000) continue
    const location = new URL(fact.sourceUrl ?? url.href)
    const collectedAt = fact.fetchedAt ?? row.fetchedAt
    if (location.origin !== url.origin || location.username || location.password || !collectedAt || !Number.isFinite(Date.parse(collectedAt))) continue
    const hash = fact.evidenceHash ?? row.evidenceHash
    fieldSources[key] = { url: location.href, collectedAt, locator: fact.selector,
      archived: !!hash && (fact.archiveSha256 ?? evidenceRow.archiveSha256) === hash }
  }
  return { id: row.id, name: row.name, schoolId: row.schoolId, schoolName: row.schoolName, provider: row.provider,
    sourceId: row.sourceId, sourceUrl: url.href, status: 'extracted', official: false, admissionYear: null,
    fetchedAt: row.fetchedAt, sourceUpdatedAt: row.sourceUpdatedAt, evidenceHash: row.evidenceHash, fields,
    ...(Object.keys(fieldSources).length ? { fieldSources } : {}) }
}

async function readIndexRows(descriptor: Descriptor): Promise<VerifiedShard['rows']> {
  const shard = await readFeed(descriptor.path, descriptor) as { schemaVersion: number; programs: (ThirdPartyProgram & { detail: Descriptor | null })[] }
  if (shard.schemaVersion !== 1 || !Array.isArray(shard.programs) || shard.programs.length !== descriptor.count) throw new Error('program_feed_index_invalid')
  return shard.programs.map(row => {
    if (typeof row.id !== 'string') throw new Error('program_feed_record_invalid')
    if (row.status !== 'extracted') return row.id
    const expected = sourceRecord(row)
    if (!row.detail) throw new Error('program_feed_detail_missing')
    return { descriptor: row.detail, expected }
  })
}

async function refreshIndex(path = 'manifest.json'): Promise<ProgramFeedIndex> {
  const manifest = await readFeed(path) as FeedManifest
  if (manifest.schemaVersion !== 1 || manifest.official !== false || !Array.isArray(manifest.indexShards)
    || manifest.indexShards.length > 1000 || !manifest.counts || !Number.isSafeInteger(manifest.counts.capturedCount)
    || !Number.isSafeInteger(manifest.counts.programCount) || manifest.counts.programCount > 100_000
    || manifest.counts.capturedCount > manifest.counts.programCount || manifest.counts.capturedCount < records.length
    || manifest.indexShards.some(part => !Number.isSafeInteger(part.count) || part.count! < 1 || part.count! > 500)
    || manifest.indexShards.reduce((size, part) => size + part.bytes, 0) > 64_000_000
    || manifest.revision !== digest(canonical({ schemaVersion: 1, counts: manifest.counts, indexShards: manifest.indexShards }))) throw new Error('program_feed_manifest_invalid')
  const published = manifest.publication
  if (published) {
    const { revision, ...payload } = published
    const quality = published.quality
    if (quality && (!quality.missing || quality.captured !== manifest.counts.capturedCount || quality.withdrawn !== published.withdrawnIds?.length
      || [quality.archived, quality.withdrawn, quality.degreeRequirementsMaterialsPresent, quality.missing.degree, quality.missing.requirements,
        quality.missing.materials].some(n => !Number.isSafeInteger(n) || n < 0 || n > quality.captured))) throw new Error('program_publication_quality_invalid')
    if (published.version !== 1 || published.sourceRevision !== manifest.revision || digest(canonical(payload)) !== revision
      || !Number.isSafeInteger(published.visibleCount) || published.visibleCount < 0 || !Array.isArray(published.withdrawnIds)
      || new Set(published.withdrawnIds).size !== published.withdrawnIds.length
      || published.withdrawnIds.some(id => typeof id !== 'string' || !/^[a-z][a-z0-9-]{1,160}$/u.test(id))
      || published.visibleCount + published.withdrawnIds.length !== manifest.counts.capturedCount
      || !Array.isArray(published.indexShards) || published.indexShards.length > 1000
      || published.indexShards.some(part => !Number.isSafeInteger(part.count) || part.count! < 1 || part.count! > 500)
      || published.indexShards.reduce((sum, part) => sum + part.bytes, 0) > 64_000_000) throw new Error('program_publication_invalid')
  }
  const revision = published?.revision ?? manifest.revision
  const candidate = manifest.monitor
  const monitor = candidate && Number.isSafeInteger(candidate.eligibleWindowsWithoutGrowth) && candidate.eligibleWindowsWithoutGrowth >= 0
    && (candidate.reason === null || typeof candidate.reason === 'string' && /^[a-z_]{1,60}$/.test(candidate.reason))
    ? { eligibleWindowsWithoutGrowth: candidate.eligibleWindowsWithoutGrowth, reason: candidate.reason } : undefined
  if (revision === currentIndex.revision) {
    currentIndex = freezeSnapshot({ ...currentIndex, generatedAt: manifest.generatedAt, monitor })
    return currentIndex
  }
  const shards = published?.indexShards ?? manifest.indexShards
  const previous = verifiedShards, candidateShards = new Map<string, VerifiedShard>()
  const withdrawn = new Set(published?.withdrawnIds || [])
  const programs: ThirdPartyProgram[] = [], refs = new Map<string, DetailRef>(), seen = new Set<string>()
  let offset = 0, indexed = 0, extracted = 0
  await Promise.all(Array.from({ length: Math.min(6, shards.length) }, async () => {
    while (offset < shards.length) {
      const descriptor = shards[offset++]
      const prior = previous.get(descriptor.path)
      // A fresh DetailRef per publication keeps concurrent detail loads isolated.
      const rows = prior && prior.descriptor.bytes === descriptor.bytes && prior.descriptor.sha256 === descriptor.sha256
        && prior.descriptor.count === descriptor.count
        ? prior.rows.map(row => typeof row === 'string' ? row : { ...row })
        : await readIndexRows(descriptor)
      candidateShards.set(descriptor.path, { descriptor, rows })
      indexed += rows.length
      for (const row of rows) {
        const id = typeof row === 'string' ? row : row.expected.id
        if (seen.has(id)) throw new Error('program_feed_duplicate_identity')
        seen.add(id)
        if (typeof row === 'string') {
          if (published) throw new Error('program_publication_contains_discovery')
          continue
        }
        extracted++
        const program = row.expected
        if (withdrawn.has(program.id)) throw new Error('program_publication_contains_withdrawal')
        if (programWithdrawalReason(program)) {
          withdrawn.add(program.id)
          continue
        }
        programs.push(program)
        refs.set(program.id, row)
      }
    }
  }))
  if (indexed !== (published?.visibleCount ?? manifest.counts.programCount) || extracted !== (published?.visibleCount ?? manifest.counts.capturedCount)
    || localVisible.some(record => !refs.has(record.id) && !withdrawn.has(record.id))) throw new Error('program_feed_count_mismatch')
  programs.sort((a, b) => compareIds(a.id, b.id))
  const next = freezeSnapshot({ revision, generatedAt: manifest.generatedAt, programs, monitor,
    summary: { capturedCount: manifest.counts.capturedCount, schoolCount: new Set(programs.map(row => row.schoolId)).size,
      ...(published?.quality ? { quality: published.quality } : {}),
      sourceCount: new Set(programs.map(row => row.provider)).size } })
  verifiedShards = candidateShards; references = refs; currentIndex = next
  return next
}

/** Invalid or unavailable new snapshots leave the last complete revision online. */
export async function getProgramFeedIndex(): Promise<ProgramFeedIndex> {
  if (!remoteEnabled()) return currentIndex
  if (pending) return pending
  if (Date.now() - lastAttempt < 60_000) return currentIndex
  if (!pending) {
    lastAttempt = Date.now()
    pending = refreshIndex().catch(async () => {
      if (currentIndex === localIndex && process.env.VERCEL_ENV === 'production') {
        try { return await refreshIndex('receipts/site-last-good.json') } catch { /* Serve the bundled vetted fallback. */ }
      }
      return currentIndex
    }).finally(() => { pending = undefined })
  }
  return pending
}

export async function getProgramFeedRecord(id: string): Promise<ThirdPartyProgram | undefined> {
  const index = await getProgramFeedIndex()
  const entry = references.get(id)
  if (!entry) return index === localIndex ? byId.get(id) : undefined
  // Bind both the expected identity and concurrent read to this publication.
  // No failed promise or previous identity can be reused by a new index.
  const key = `${index.revision}:${id}:${entry.descriptor.sha256}`
  const cached = detailCache.get(key)
  if (cached) return cached
  const loading = inFlight.get(entry)
  if (loading) return loading
  const request = loadDetail(id, entry, key).finally(() => inFlight.delete(entry))
  inFlight.set(entry, request)
  return request
}

async function loadDetail(id: string, { descriptor, expected }: DetailRef, key: string): Promise<ThirdPartyProgram> {
  try {
    const record = sourceRecord(await readFeed(descriptor.path, descriptor))
    if (!expected || record.id !== id || record.schoolId !== expected.schoolId || record.provider !== expected.provider
      || record.sourceId !== expected.sourceId || record.sourceUrl !== expected.sourceUrl || record.name !== expected.name) throw new Error('program_feed_detail_identity_mismatch')
    if (detailCache.size >= 256) detailCache.delete(detailCache.keys().next().value!)
    detailCache.set(key, record)
    return record
  } catch (cause) {
    const fallback = byId.get(id)
    if (fallback && expected && fallback.evidenceHash === expected.evidenceHash && fallback.sourceUrl === expected.sourceUrl
      && fallback.schoolId === expected.schoolId && fallback.name === expected.name) return fallback
    throw new CatalogRepositoryError('PROGRAM_DETAIL_UNAVAILABLE', 'The indexed programme detail is temporarily unavailable.', { cause })
  }
}
