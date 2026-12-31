// Only HTML pagination uses dated revisions. The API and catalogue still
// compare bare digests. Callers supply a single Asia/Shanghai admission day.
const bare = /^[a-f0-9]{64}$/
const dated = /^(\d{4}-\d{2}-\d{2})\.([a-f0-9]{64})$/
const retireBareOn = '2027-01-01'

export function programWebRevision(revision: string, today: string): string {
  return bare.test(revision) ? `${today}.${revision}` : revision
}

// Only a known past day proves expiry without consulting the current feed.
// A different digest from the same day could become current after a rollback.
export function isExpiredProgramWebRevision(value: string, today: string): boolean {
  if (bare.test(value)) return today >= retireBareOn
  const day = dated.exec(value)?.[1]
  if (!day || day >= today || day.startsWith('0000-')) return false
  const date = new Date(`${day}T00:00:00Z`)
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === day
}

export function programQueryRevision(value: string, today: string): string {
  if (bare.test(value)) return today >= retireBareOn ? 'expired' : value
  const token = dated.exec(value)
  // Leave other dates intact so even a matching suffix cannot select a
  // current page. The catalogue resets both pagers on a revision mismatch.
  return token && token[1] === today ? token[2] : value
}
