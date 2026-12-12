import { certaintyTiersCopyByLocale } from '@/i18n/certainty-tiers'
import type { LaunchLocale } from '@/i18n/config'
import { getMessages } from '@/i18n/messages'
import { cvMatchEntry } from '@/i18n/cv-match-entry'
import { getPricingPageCopy } from '@/i18n/pricing-terms'
import { CERTAINTY_TIERS } from '@/lib/billing/certainty-tiers'
import { localize } from '@/lib/data/format'
import { providerLabel } from '@/lib/data/scholarship'
import type { City, Scholarship } from '@/lib/data/types'
import { siteUrl } from '@/lib/site'

/** Keep source text inside the JSON-LD script without changing its JSON value. */
export function serializeJsonLd(value: unknown): string {
  // JSON escaping alone does not stop the HTML parser from reading </script>.
  return JSON.stringify(value).replace(/</g, '\\u003c')
}

function absolute(path: string): string {
  return new URL(path.startsWith('/') ? path : `/${path}`, siteUrl).toString()
}

export function buildBreadcrumbJsonLd(items: Array<{ name: string; path: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absolute(item.path),
    })),
  }
}

export function buildHomeJsonLd(
  locale: LaunchLocale,
  stats: {
    universities: number
    programs: number
    scholarships: number
    cities: number
    releaseDate: string
  },
) {
  const messages = getMessages(locale)
  const homeUrl = absolute(`/${locale}`)
  const orgId = `${siteUrl.origin}/#organization`

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': orgId,
        name: 'Study in China Atlas',
        alternateName: messages.brand,
        url: siteUrl.origin,
        logo: absolute('/atlas-icon-512.png'),
        founder: {
          '@type': 'Person',
          name: 'Henry Yang',
          url: 'https://yanghanyu2023.wixsite.com/henry',
        },
        sameAs: ['https://github.com/computersciencefreshmen/StudyInChina'],
      },
      {
        '@type': 'WebSite',
        '@id': `${siteUrl.origin}/#website-${locale}`,
        url: homeUrl,
        name: messages.brand,
        description: messages.home.intro,
        inLanguage: locale,
        publisher: { '@id': orgId },
        potentialAction: {
          '@type': 'SearchAction',
          target: {
            '@type': 'EntryPoint',
            urlTemplate: `${absolute(`/${locale}/programs`)}?q={search_term_string}`,
          },
          'query-input': 'required name=search_term_string',
        },
      },
      {
        '@type': 'Dataset',
        '@id': `${homeUrl}#dataset`,
        name: `${messages.brand} — China University, Program & Scholarship Directory`,
        description: `${stats.universities} universities, ${stats.programs} programs, ${stats.scholarships} scholarships, and ${stats.cities} study cities in China with official source verification.`,
        url: homeUrl,
        isAccessibleForFree: true,
        dateModified: stats.releaseDate,
        inLanguage: ['en', 'zh', 'ru', 'de', 'fr', 'es'],
        creator: { '@id': orgId },
        distribution: [
          { '@type': 'DataDownload', encodingFormat: 'application/json', contentUrl: absolute('/api/v1/institutions') },
          { '@type': 'DataDownload', encodingFormat: 'application/json', contentUrl: absolute('/api/v1/programs') },
          { '@type': 'DataDownload', encodingFormat: 'application/json', contentUrl: absolute('/api/v1/scholarships') },
          { '@type': 'DataDownload', encodingFormat: 'text/markdown', contentUrl: absolute('/llms.txt') },
        ],
      },
    ],
  }
}

export function buildMatchToolJsonLd(locale: LaunchLocale) {
  const copy = cvMatchEntry(locale)
  const messages = getMessages(locale)
  const canonicalUrl = absolute(`/${locale}/match`)

  return {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: `${copy.title} — ${messages.brand}`,
    description: copy.description,
    url: canonicalUrl,
    applicationCategory: 'EducationalApplication',
    operatingSystem: 'Web Browser',
    inLanguage: locale,
    isAccessibleForFree: true,
    offers: [
      { '@type': 'Offer', name: 'Open Directory & Starter AI Match', price: '0', priceCurrency: 'USD' },
      { '@type': 'Offer', name: 'Single-School Pack', price: '9.90', priceCurrency: 'USD' },
      { '@type': 'Offer', name: '180-Day Season Pass', price: '29.00', priceCurrency: 'USD' },
    ],
  }
}

export function buildPricingJsonLd(locale: LaunchLocale) {
  const copy = getPricingPageCopy(locale)
  const messages = getMessages(locale)
  const canonicalUrl = absolute(`/${locale}/pricing`)

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        name: `${messages.brand} — ${copy.title}`,
        description: copy.intro,
        url: canonicalUrl,
        applicationCategory: 'EducationalApplication',
        operatingSystem: 'Web Browser',
        inLanguage: locale,
        offers: [
          { '@type': 'Offer', name: copy.freeTier.title, price: '0', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
          { '@type': 'Offer', name: copy.paywall.tier1Title, price: '9.90', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
          { '@type': 'Offer', name: copy.paywall.tier2Title, price: '29.00', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
          ...CERTAINTY_TIERS.map((tier) => {
            const tierCopy = (certaintyTiersCopyByLocale[locale] ?? certaintyTiersCopyByLocale.en).tiers[tier.id]
            return {
              '@type': 'Offer',
              name: tierCopy.title,
              description: tierCopy.summary,
              price: tier.minUsd.toFixed(2),
              priceCurrency: 'USD',
              availability: 'https://schema.org/InStock',
            }
          }),
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: copy.billingFacts.map(fact => ({
          '@type': 'Question',
          name: fact.title,
          acceptedAnswer: {
            '@type': 'Answer',
            text: fact.body,
          },
        })),
      },
    ],
  }
}

export function buildScholarshipJsonLd(
  locale: LaunchLocale,
  item: Scholarship,
  canonicalPath: string,
) {
  const canonicalUrl = absolute(canonicalPath)
  return {
    '@context': 'https://schema.org',
    '@type': 'MonetaryGrant',
    name: localize(item.name, locale),
    description: item.summary ? localize(item.summary, locale) : undefined,
    url: canonicalUrl,
    sameAs: item.applicationUrl || undefined,
    funder: {
      '@type': 'Organization',
      name: providerLabel(item.providerType, locale),
    },
  }
}

export function buildCityJsonLd(
  locale: LaunchLocale,
  city: City,
  canonicalPath: string,
) {
  const canonicalUrl = absolute(canonicalPath)
  return {
    '@context': 'https://schema.org',
    '@type': 'City',
    name: localize(city.name, locale),
    description: city.overview ? localize(city.overview, locale) : undefined,
    url: canonicalUrl,
    containedInPlace: {
      '@type': 'Country',
      name: 'China',
    },
    geo: city.coordinates
      ? {
          '@type': 'GeoCoordinates',
          latitude: city.coordinates.lat,
          longitude: city.coordinates.lng,
        }
      : undefined,
  }
}

export type CollectionJsonLdInput = {
  locale: LaunchLocale
  path: string
  name: string
  description: string
  dateModified: string
  breadcrumbs: Array<{ name: string; path: string }>
  listName?: string
  items: Array<{
    name: string
    path: string
    description?: string
  }>
  faqs?: Array<{
    question: string
    answer: string
  }>
}

function resolveJsonLdUrl(pathOrUrl: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl
  return absolute(pathOrUrl)
}

export function buildCollectionJsonLd({
  locale,
  path,
  name,
  description,
  dateModified,
  breadcrumbs,
  listName,
  items,
  faqs,
}: CollectionJsonLdInput) {
  const canonicalUrl = absolute(path)
  const graph: Array<Record<string, unknown>> = [
    {
      '@type': 'CollectionPage',
      '@id': `${canonicalUrl}#collection`,
      name,
      description,
      url: canonicalUrl,
      inLanguage: locale,
      dateModified,
      isPartOf: {
        '@type': 'WebSite',
        '@id': `${siteUrl.origin}/#website-${locale}`,
        url: absolute(`/${locale}`),
      },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbs.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: item.name,
        item: resolveJsonLdUrl(item.path),
      })),
    },
    {
      '@type': 'ItemList',
      name: listName ?? name,
      numberOfItems: items.length,
      itemListElement: items.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: item.name,
        url: resolveJsonLdUrl(item.path),
        ...(item.description ? { description: item.description } : {}),
      })),
    },
  ]

  if (faqs && faqs.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    })
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  }
}
