import { resolveProgramRouteLifecycle } from '../program-lifecycle-redirects'

// Only build-approved official identities enter shared HTML. Don't cache
// remote feed aliases, summary fallbacks or arbitrary 404 URLs.
let programs: Set<string> | undefined
let universities: Set<string> | undefined
let scholarships: Map<string, string> | undefined

export function isPublicDetail(section: string, slug: string, day: string) {
  if (!/^[a-z0-9-]+$/.test(slug)) return false
  if (section === 'programs') {
    programs ??= new Set((process.env.ATLAS_PUBLIC_PROGRAM_DETAILS ?? '').split(','))
    return programs.has(slug) && !resolveProgramRouteLifecycle(slug)
  }
  if (section === 'universities') {
    universities ??= new Set((process.env.ATLAS_PUBLIC_PROGRAM_SCHOOLS ?? '').split(','))
    return universities.has(slug)
  }
  if (section === 'scholarships') {
    if (!scholarships) {
      scholarships = new Map()
      for (const pair of (process.env.ATLAS_PUBLIC_SCHOLARSHIP_DETAILS ?? '').split(',')) {
        const [name, through] = pair.split(':')
        if (through) scholarships.set(name, through)
      }
    }
    const through = scholarships.get(slug)
    return Boolean(through && day <= through)
  }
  return false
}
