import type { LaunchLocale } from '@/i18n/config'
import { getMessages } from '@/i18n/messages'
import { buildBreadcrumbJsonLd, serializeJsonLd } from '@/lib/seo/json-ld'
import { siteUrl } from '@/lib/site'

// Describe the canonical directory rather than a visitor's private query,
// pagination state or a result count that can change after hydration.
export function DirectorySchema({ locale, section, title, description }: {
  locale: LaunchLocale
  section: 'universities' | 'programs' | 'scholarships' | 'guides' | 'cities' | 'double-first-class'
  title: string
  description: string
}) {
  const path = '/' + locale + '/' + section
  const url = new URL(path, siteUrl).href
  const breadcrumbs = buildBreadcrumbJsonLd([
    { name: getMessages(locale).brand, path: '/' + locale },
    { name: title, path },
  ])
  const graph = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': url + '#collection',
    url, name: title, description, inLanguage: locale,
    isPartOf: { '@id': siteUrl.origin + '/#website-' + locale },
    breadcrumb: { '@type': breadcrumbs['@type'], itemListElement: breadcrumbs.itemListElement },
  }
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(graph) }} />
}
