import type { MetadataRoute } from 'next'
import { indexedLocales } from '@/i18n/config'
import { caseSitemapPaths } from '@/lib/cases/discovery'
import { getTodayDate } from '@/lib/data/freshness'
import * as dataLoad from '@/lib/data/load'
import { getDataReleaseDate } from '@/lib/data/release'
import { getMergedCatalogScholarships } from '@/lib/data/scholarship-expanded-catalog'
import { guides } from '@/lib/guides'
import {
  isIndexableCity,
  isIndexableProgram,
  isIndexableScholarship,
} from '@/lib/seo/indexability'
import { siteUrl } from '@/lib/site'

// Time-sensitive cases and admission cycles must age out between deployments.
export const revalidate = 3600

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const today = getTodayDate()
  const data = typeof dataLoad.getUnifiedCatalogData === 'function'
    ? await dataLoad.getUnifiedCatalogData(today)
    : await dataLoad.getCatalogData()
  const staticPaths = [
    '',
    'match',
    'pricing',
    'tools',
    'universities',
    'double-first-class',
    'programs',
    'scholarships',
    'cities',
    'collections',
    'collections/english-taught-masters',
    'collections/csc-scholarship-universities',
    'collections/direct-application-vs-agencies',
    'collections/top-study-cities',
    'collections/csc-2027-deadlines',
    'collections/mbbs-in-china',
    'collections/pakistan-csc-mbbs-2027',
    'partners',
    'guides',
    'about',
    'contact',
    'terms',
    'privacy',
    'refund',
    'account-deletion',
    'disclaimer',
    'data-policy',
    'updates',
  ]
  const releaseDate = getDataReleaseDate(data)
  const entries = [
    ...caseSitemapPaths(today),
    ...staticPaths.map((path) => ({ path, lastModified: releaseDate })),
    ...data.universities.map((item) => ({ path: `universities/${item.slug}`, lastModified: item.verifiedAt })),
    ...data.programs
      .filter((item) => isIndexableProgram(item, data.admissionCycles, today))
      .map((item) => ({ path: `programs/${item.slug}`, lastModified: item.verifiedAt })),
    ...getMergedCatalogScholarships(data.scholarships)
      .filter(isIndexableScholarship)
      .map((item) => ({ path: `scholarships/${item.slug}`, lastModified: item.verifiedAt })),
    ...data.cities
      .filter((item) => isIndexableCity(item, data.universities))
      .map((item) => ({ path: `cities/${item.slug}`, lastModified: item.verifiedAt })),
    ...guides.map((item) => ({ path: `guides/${item.slug}`, lastModified: item.updatedAt })),
  ]
  const enOnlyCountryEntries: MetadataRoute.Sitemap = (
    ['thailand', 'vietnam', 'indonesia', 'bangladesh', 'nigeria', 'kazakhstan', 'malaysia', 'uzbekistan', 'kenya', 'ghana', 'egypt', 'myanmar', 'ethiopia', 'tanzania', 'nepal', 'india', 'morocco', 'cambodia', 'mongolia', 'laos', 'sri-lanka', 'zimbabwe', 'saudi-arabia', 'south-africa', 'kyrgyzstan', 'algeria', 'cameroon', 'turkmenistan', 'tajikistan', 'iraq', 'jordan', 'philippines', 'turkey', 'brazil', 'peru', 'pakistan', 'south-korea', 'japan', 'singapore', 'united-states', 'united-kingdom', 'germany', 'france', 'canada', 'australia', 'spain', 'italy', 'united-arab-emirates', 'mexico', 'colombia', 'poland', 'netherlands', 'sweden', 'argentina', 'chile', 'azerbaijan', 'belarus', 'uganda', 'oman'] as const
  ).map((slug) => {
    const enUrl = new URL(`/en/countries/${slug}`, siteUrl).toString()
    return {
      url: enUrl,
      lastModified: new Date(`${releaseDate}T00:00:00Z`),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
      alternates: {
        languages: {
          en: enUrl,
          'x-default': enUrl,
        },
      },
    }
  })

  const russiaEnUrl = new URL('/en/countries/russia', siteUrl).toString()
  const russiaRuUrl = new URL('/ru/countries/russia', siteUrl).toString()
  const bilingualCountryEntries: MetadataRoute.Sitemap = [
    {
      url: russiaEnUrl,
      lastModified: new Date(`${releaseDate}T00:00:00Z`),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
      alternates: {
        languages: {
          en: russiaEnUrl,
          ru: russiaRuUrl,
          'x-default': russiaEnUrl,
        },
      },
    },
    {
      url: russiaRuUrl,
      lastModified: new Date(`${releaseDate}T00:00:00Z`),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
      alternates: {
        languages: {
          en: russiaEnUrl,
          ru: russiaRuUrl,
          'x-default': russiaEnUrl,
        },
      },
    },
  ]

  return [
    ...entries.flatMap(({ path, lastModified }) => indexedLocales.map((locale) => {
      const localized = `/${locale}${path ? `/${path}` : ''}`
      return { url: new URL(localized, siteUrl).toString(), lastModified: new Date(`${lastModified}T00:00:00Z`), changeFrequency: path.startsWith('programs') || path.startsWith('scholarships') ? 'weekly' as const : 'monthly' as const, priority: path === '' ? 1 : path.includes('/') ? 0.7 : 0.8, alternates: { languages: Object.fromEntries(indexedLocales.map((code) => [code, new URL(`/${code}${path ? `/${path}` : ''}`, siteUrl).toString()])) } }
    })),
    ...enOnlyCountryEntries,
    ...bilingualCountryEntries,
  ]
}
