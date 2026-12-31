// Shared by proxy and navigation. Keep this module independent of server data.
const directories = ['programs', 'universities', 'scholarships', 'cities'] as const
export type PublicSection = 'home' | typeof directories[number]

export function publicSection(segment: string): PublicSection | undefined {
  if (!segment) return 'home'
  return directories.find(section => section === segment)
}

// During pre-render the router knows the rewrite destination. During hydration
// it knows the visible URL. Both must render the same links and active tab.
export function visibleCatalogPath(pathname: string): string {
  const match = /^\/(\w+)\/catalog-snapshot\/\d{4}-\d{2}-\d{2}\/([^/]+)\/?$/.exec(pathname)
  if (!match) return pathname
  const [, locale, section] = match
  if (section === 'home') return `/${locale}`
  return publicSection(section) ? `/${locale}/${section}` : pathname
}
