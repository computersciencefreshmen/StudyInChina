import type { MetadataRoute } from 'next'
import { indexedLocales } from '@/i18n/config'
import { caseSitemapPaths } from '@/lib/cases/discovery'
import { getTodayDate } from '@/lib/data/freshness'
import { universityNoticeDate } from '@/lib/data/university-notices'
import { getPublicScholarshipEnrichment } from '@/lib/data/scholarship-notices'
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

// Last substantive changes to these templates, separate from the date an
// editor checked a source. Never refresh every URL simply because CI ran.
const decisionPagesUpdated = '2026-12-27'
const decisionPages = new Set(['match', 'pricing', 'contact', 'universities', 'programs', 'scholarships'])
for (const slug of ['csc-2027-deadlines', 'csc-scholarship-universities', 'mbbs-in-china',
  'pakistan-csc-mbbs-2027', 'english-taught-masters']) decisionPages.add('collections/' + slug)
const latest = (dataDate: string, today: string) =>
  decisionPagesUpdated <= today && decisionPagesUpdated > dataDate ? decisionPagesUpdated : dataDate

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
  // Derive parent-page changes from the same publishable facts as their
  // children. An edit to one intake must not re-date the entire catalog.
  const currentPrograms = data.programs.filter(item => isIndexableProgram(item, data.admissionCycles, today))
  const cycleUpdates = new Map<string, string>()
  for (const cycle of data.admissionCycles) {
    if (cycle.status !== 'verified' || !cycle.verifiedAt || cycle.verifiedAt > today) continue
    if (cycle.verifiedAt > (cycleUpdates.get(cycle.programId) ?? '')) cycleUpdates.set(cycle.programId, cycle.verifiedAt)
  }
  const universityUpdates = new Map<string, string>()
  const programEntries = currentPrograms.map(item => {
    const reviewed = cycleUpdates.get(item.id)
    const lastModified = reviewed && reviewed > item.verifiedAt ? reviewed : item.verifiedAt
    if (lastModified > (universityUpdates.get(item.universityId) ?? '')) universityUpdates.set(item.universityId, lastModified)
    return { path: 'programs/' + item.slug, lastModified }
  })
  const entries = [
    ...caseSitemapPaths(today),
    ...staticPaths.map((path) => ({ path, lastModified: decisionPages.has(path) ? latest(releaseDate, today) : releaseDate })),
    ...data.universities.map(item => {
      const reviewed = universityUpdates.get(item.id)
      const lastModified = reviewed && reviewed > item.verifiedAt ? reviewed : item.verifiedAt
      return { path: 'universities/' + item.slug, lastModified: universityNoticeDate(item.slug, today, lastModified) }
    }),
    ...programEntries,
    ...getMergedCatalogScholarships(data.scholarships)
      .filter(item => isIndexableScholarship(item, today))
      .map(item => {
        const details = getPublicScholarshipEnrichment(item.slug, today)
        const lastModified = [item.verifiedAt, details?.verifiedAt, details?.dateReview?.reviewedOn]
          .filter((date): date is string => Boolean(date && date <= today)).sort().at(-1) ?? item.verifiedAt
        return { path: 'scholarships/' + item.slug, lastModified }
      }),
    ...data.cities
      .filter((item) => isIndexableCity(item, data.universities))
      .map((item) => ({ path: `cities/${item.slug}`, lastModified: item.verifiedAt })),
    ...guides.map((item) => ({ path: `guides/${item.slug}`, lastModified: item.updatedAt })),
  ]
  const enOnlyCountryEntries: MetadataRoute.Sitemap = (
    ['thailand', 'vietnam', 'indonesia', 'bangladesh', 'nigeria', 'kazakhstan', 'malaysia', 'uzbekistan', 'kenya', 'ghana', 'egypt', 'myanmar', 'ethiopia', 'tanzania', 'nepal', 'india', 'morocco', 'cambodia', 'mongolia', 'laos', 'sri-lanka', 'zimbabwe', 'saudi-arabia', 'south-africa', 'kyrgyzstan', 'algeria', 'cameroon', 'turkmenistan', 'tajikistan', 'iraq', 'jordan', 'philippines', 'turkey', 'brazil', 'peru', 'pakistan', 'south-korea', 'japan', 'singapore', 'united-states', 'united-kingdom', 'germany', 'france', 'canada', 'australia', 'spain', 'italy', 'united-arab-emirates', 'mexico', 'colombia', 'poland', 'netherlands', 'sweden', 'argentina', 'chile', 'azerbaijan', 'belarus', 'uganda', 'oman', 'tunisia', 'senegal', 'zambia', 'rwanda', 'iran', 'serbia', 'hungary', 'ecuador', 'georgia', 'armenia', 'bahrain', 'qatar', 'kuwait', 'new-zealand', 'romania', 'portugal', 'belgium', 'switzerland', 'austria', 'ireland', 'norway', 'finland', 'denmark', 'greece', 'czech-republic', 'brunei', 'mauritius', 'mozambique', 'angola', 'uruguay', 'slovakia', 'croatia', 'bulgaria', 'slovenia', 'lithuania', 'latvia', 'estonia', 'costa-rica', 'panama', 'bolivia', 'jamaica', 'namibia', 'botswana', 'lebanon', 'fiji'] as const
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
