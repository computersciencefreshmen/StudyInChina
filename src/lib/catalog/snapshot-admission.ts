// Persisting a large page after a single visit can cost more than rendering
// it. Use only canonical, build-approved identities here, never raw queries.
// This is a local hint, not shared state. If the proxy is cold or isolated
// the normal dynamic page serves fresh HTML without an ISR write.
export function createSnapshotAdmission() {
  const recent = new Map<string, number>()
  return (locale: string, day: string, target: string, now: number) => {
    if (!/^(?:programs-[sf]\d|scholarships\/)/.test(target)) return true
    const key = locale + '/' + day + '/' + target
    const previous = recent.get(key)
    recent.delete(key)
    if (recent.size >= 512) recent.delete(recent.keys().next().value!)
    recent.set(key, now)
    return previous !== undefined && now >= previous && now - previous < 60_000
  }
}
