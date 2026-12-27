// Shared with the language switcher. Keep the country data shards server-only.
export type CountryTrackLocale = 'en' | 'ru'

export function publishedCountryLocales(slug: string): readonly CountryTrackLocale[] {
  return slug === 'russia' ? ['en', 'ru'] : ['en']
}

export function hasCountryTranslation(slug: string, locale: string): locale is CountryTrackLocale {
  return publishedCountryLocales(slug).some(value => value === locale)
}
