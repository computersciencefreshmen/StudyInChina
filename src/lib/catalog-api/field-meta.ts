import type { AuditMeta, Source } from '@/lib/data/types'
import type { FactStatus, FieldMeta, OfficialSourceLink } from './types'

type RecordWithAudit = AuditMeta & { sourceIds: string[]; discovery?: { currentFieldPaths: string[]; fieldMeta?: Record<string, FieldMeta> } }

function isStale(record: RecordWithAudit, today: string) {
  return record.status === 'stale' || record.reviewAfter < today
}

// An immutable, publication-gated array defines source priority. Resolve each
// record's source IDs once for identity metadata, current facts and links.
// Only internal source references are shared; all outgoing links are fresh.
const officialByRecord = new WeakMap<Source[], WeakMap<string[], Source[]>>()

function officialSources(sourceIds: string[], sources: Source[]) {
  const shared = Object.isFrozen(sourceIds) && Object.isFrozen(sources)
  let cache = shared ? officialByRecord.get(sources) : undefined
  const cached = cache?.get(sourceIds)
  if (cached) return cached
  const wanted = new Set(sourceIds)
  const selected = sources.filter(source => source.official && wanted.has(source.id))
  if (shared && (cache || sources.every(Object.isFrozen))) {
    if (!cache) {
      cache = new WeakMap()
      officialByRecord.set(sources, cache)
    }
    cache.set(sourceIds, selected)
  }
  return selected
}

function primarySource(sourceIds: string[], sources: Source[]) {
  return Object.isFrozen(sourceIds) && Object.isFrozen(sources)
    ? officialSources(sourceIds, sources)[0]
    : sources.find(source => source.official && sourceIds.includes(source.id))
}

export function officialSourcesFor(sourceIds: string[], sources: Source[]): OfficialSourceLink[] {
  return officialSources(sourceIds, sources).map((source) => ({
    url: source.url,
    title: source.title,
    checkedAt: source.accessedAt,
  }))
}

export function fieldMetaFor(
  record: RecordWithAudit,
  sources: Source[],
  fallback: { url: string; title: string },
  value: unknown,
  today: string,
  emptyStatus: FactStatus = 'officially_not_announced',
  staleSensitive = true,
  fieldPath?: string,
): FieldMeta {
  return fieldMetaWithSource(record, primarySource(record.sourceIds, sources), fallback,
    value, today, emptyStatus, staleSensitive, fieldPath)
}

function fieldMetaWithSource(
  record: RecordWithAudit,
  officialSource: Source | undefined,
  fallback: { url: string; title: string },
  value: unknown,
  today: string,
  emptyStatus: FactStatus = 'officially_not_announced',
  staleSensitive = true,
  fieldPath?: string,
): FieldMeta {
  const verifiedField = fieldPath && staleSensitive && record.discovery?.currentFieldPaths.includes(fieldPath)
    ? record.discovery.fieldMeta?.[fieldPath] : undefined
  if (verifiedField) return verifiedField
  const officialUrl = officialSource?.url ?? fallback.url
  const sourceTitle = officialSource?.title ?? fallback.title
  const checkedAt = officialSource?.accessedAt ?? record.verifiedAt

  let status: FactStatus
  if (!officialSource || !officialUrl) status = 'source_unavailable'
  else if (staleSensitive && isStale(record, today)) status = 'stale'
  else if (value === null || value === undefined || value === '') status = emptyStatus
  else status = 'known'

  return { status, officialUrl, sourceTitle, checkedAt }
}

export function fieldMetaMap(
  record: RecordWithAudit,
  sources: Source[],
  fallback: { url: string; title: string },
  fields: Record<string, unknown>,
  today: string,
  emptyStatuses: Partial<Record<string, FactStatus>> = {},
  staleSensitive = true,
): Record<string, FieldMeta> {
  // Source precedence belongs to the record, not the individual field. Resolve
  // it once while retaining each field's independent receipt/freshness gate.
  const officialSource = primarySource(record.sourceIds, sources)
  return Object.fromEntries(
    Object.entries(fields).map(([field, value]) => [
      field,
      fieldMetaWithSource(
        record,
        officialSource,
        fallback,
        value,
        today,
        emptyStatuses[field],
        staleSensitive,
        field,
      ),
    ]),
  )
}
