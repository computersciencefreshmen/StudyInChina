import { DirectorySchema } from '@/components/features/DirectorySchema'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { CityExplorer } from '@/components/features/CityExplorer'
import { PageHero } from '@/components/ui'
import { collectionsNavLabel, getCollectionsHubCopy } from '@/i18n/collections'
import { formatStudentCityTitle } from '@/i18n/home-experience'
import { getMessages } from '@/i18n/messages'
import {
  parseCityExplorerSearchParams,
  type CityExplorerSearchParams,
} from '@/lib/city-explorer'
import { getCatalogData, getData } from '@/lib/data/load'
import { hasSearchParameters, pageMetadata, requireLocale } from '@/lib/site'

export async function generateMetadata({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>
  searchParams?: Promise<CityExplorerSearchParams>
}) {
  const locale = requireLocale((await params).locale) || 'en'
  const messages = getMessages(locale)
  const parameterized = searchParams ? hasSearchParameters(await searchParams) : false
  return pageMetadata(locale, messages.cities.title, messages.cities.intro, 'cities', {
    indexable: !parameterized,
  })
}
export default async function CitiesPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>
  searchParams: Promise<CityExplorerSearchParams>
}) {
  const locale = requireLocale((await params).locale)
  if (!locale) notFound()

  const messages = getMessages(locale)
  const explorerState = parseCityExplorerSearchParams(await searchParams)
  const catalogData = await getCatalogData()
  const stableDirectory = getData()

  // City orientation content changes slowly and remains useful even when a
  // program release only includes the cities required by its current cohort.
  const citiesById = new Map(stableDirectory.cities.map((city) => [city.id, city]))
  for (const city of catalogData.cities) citiesById.set(city.id, city)
  const cities = [...citiesById.values()]

  // Only serialize fields used by the interactive explorer. City editorial
  // content remains on detail routes instead of inflating every list request.
  const explorerCities = cities.map(({ id, slug, name, province, region, coordinates }) => ({
    id, slug, name, province, region, coordinates,
  }))

  const universitiesById = new Map(stableDirectory.universities.map((university) => [university.id, university]))
  for (const university of catalogData.universities) universitiesById.set(university.id, university)
  const universities = [...universitiesById.values()]
  const universityCounts: Record<string, number> = Object.fromEntries(cities.map((city) => [city.id, 0]))
  for (const university of universities) {
    universityCounts[university.cityId] = (universityCounts[university.cityId] ?? 0) + 1
  }
  const topCitiesCollection = getCollectionsHubCopy(locale).cards['top-study-cities']

  return <>
    <DirectorySchema locale={locale} section="cities" title={messages.cities.title} description={messages.cities.intro} />
    <PageHero
      variant="compact"
      className="catalog-hero"
      eyebrow={`${cities.length.toLocaleString(locale)} ${messages.nav.cities}`}
      title={messages.cities.title}
      description={messages.cities.intro}
      meta={<span>{messages.cities.mapNote}</span>}
    />
    <section className="atlas-container atlas-section catalog-top">
      <aside className="notice catalog-shortcut-notice" aria-label={topCitiesCollection.eyebrow} data-testid="top-cities-collection-shortcut" style={{ marginBlockEnd: '0.75rem', paddingBlock: '0.6rem' }}>
        <Link className="text-link" href={`/${locale}/collections/top-study-cities`}>
          {collectionsNavLabel(locale)} · {topCitiesCollection.title} — {topCitiesCollection.ctaLabel} →
        </Link>
      </aside>
      <h2 className="atlas-sr-only">{formatStudentCityTitle(cities.length, locale)}</h2>
      <CityExplorer
        cities={explorerCities}
        initialState={explorerState}
        locale={locale}
        universityCounts={universityCounts}
        universities={universities.map(({ id, slug, name, cityId }) => ({ id, slug, name, cityId }))}
      />
      <p className="map-source-link">
        <a className="text-link" href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">
          © OpenStreetMap contributors ↗
        </a>
      </p>
    </section>
  </>
}
