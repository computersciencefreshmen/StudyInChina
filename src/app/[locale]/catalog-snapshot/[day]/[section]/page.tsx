import { notFound } from 'next/navigation'
import { getTodayDate } from '@/lib/data/freshness'
import { isPublicLocale } from '@/i18n/config'
import type { PublicSection } from '@/lib/catalog/public-routes'
import * as home from '../../../home'
import * as programs from '../../../programs/page'
import * as universities from '../../../universities/page'
import * as scholarships from '../../../scholarships/page'
import * as cities from '../../../cities/page'
import * as contact from '../../../contact/page'

// Only these anonymous, unfiltered renderers can participate. Reuse the page
// and metadata logic with explicit empty filters, never request searchParams.
const pages = { home, programs, universities, scholarships, cities, contact } satisfies Record<PublicSection, unknown>
type Props = { params: Promise<{ locale: string; day: string; section: string }> }

// Generate on first use. The proxy changes the key at Shanghai midnight even
// if the previous day's page has not received a revalidation request.
export function generateStaticParams() { return [] }
export const revalidate = 60

async function snapshot({ params }: Props) {
  const { locale, day, section } = await params
  if (!isPublicLocale(locale) || day !== getTodayDate() || !Object.hasOwn(pages, section)) notFound()
  return {
    page: pages[section as PublicSection],
    props: { params: Promise.resolve({ locale }), searchParams: Promise.resolve({}) },
  }
}

export async function generateMetadata(input: Props) {
  const { page, props } = await snapshot(input)
  return page.generateMetadata(props)
}

export default async function CatalogSnapshot(input: Props) {
  const { page, props } = await snapshot(input)
  return page.default(props)
}
