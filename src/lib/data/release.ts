import type { DataBundle } from './types'

const releaseDates = new WeakMap<DataBundle, string>()

export function getDataReleaseDate(data: DataBundle): string {
  const cached = releaseDates.get(data)
  if (cached) return cached
  // The footer only needs the maximum ISO date, never a fully sorted ledger.
  let latest = ''
  for (const source of data.sources) if (source.accessedAt > latest) latest = source.accessedAt
  for (const records of [data.cities, data.universities, data.programs, data.admissionCycles, data.scholarships]) {
    for (const record of records) if (record.verifiedAt > latest) latest = record.verifiedAt
  }
  const date = latest || '1970-01-01'
  if (Object.isFrozen(data)) releaseDates.set(data, date)
  return date
}
