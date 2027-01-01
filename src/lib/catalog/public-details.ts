import { resolveProgramRouteLifecycle } from '../program-lifecycle-redirects'

// Only build-approved official identities enter shared HTML. Don't cache
// remote feed aliases, summary fallbacks or arbitrary 404 URLs.
let programs: Set<string> | undefined
let universities: Set<string> | undefined

export function isPublicDetail(section: string, slug: string) {
  if (!/^[a-z0-9-]+$/.test(slug)) return false
  if (section === 'programs') {
    programs ??= new Set((process.env.ATLAS_PUBLIC_PROGRAM_DETAILS ?? '').split(','))
    return programs.has(slug) && !resolveProgramRouteLifecycle(slug)
  }
  if (section === 'universities') {
    universities ??= new Set((process.env.ATLAS_PUBLIC_PROGRAM_SCHOOLS ?? '').split(','))
    return universities.has(slug)
  }
  return false
}
