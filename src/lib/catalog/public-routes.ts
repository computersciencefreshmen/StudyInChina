// Shared by proxy and navigation. Keep this module independent of server data.
const publicPages = ['programs', 'universities', 'scholarships', 'cities', 'contact'] as const
export type PublicSection = 'home' | typeof publicPages[number]

export function publicSection(segment: string): PublicSection | undefined {
  if (!segment) return 'home'
  return publicPages.find(section => section === segment)
}

// During pre-render the router knows the rewrite destination. During hydration
// it knows the visible URL. Both must render the same links and active tab.
export function visibleCatalogPath(pathname: string): string {
  const detail = /^\/(\w+)\/catalog-snapshot\/\d{4}-\d{2}-\d{2}\/(programs|universities|scholarships)\/([a-z0-9-]+)\/?$/.exec(pathname)
  if (detail) return '/' + detail[1] + '/' + detail[2] + '/' + detail[3]
  const match = /^\/(\w+)\/catalog-snapshot\/\d{4}-\d{2}-\d{2}\/([^/]+)\/?$/.exec(pathname)
  if (!match) return pathname
  const [, locale, section] = match
  if (section === 'home') return `/${locale}`
  if (/^programs-(?:v\d+|[rf]\d+(?:-\d+)?|r?s\d+(?:-\d+)?)$/.test(section)) return `/${locale}/programs`
  return publicSection(section) ? `/${locale}/${section}` : pathname
}
