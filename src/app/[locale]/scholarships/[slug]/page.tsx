import { connection } from 'next/server'
import { cache } from 'react'
import { getTodayDate } from '@/lib/data/freshness'
import { publicScholarshipMetadata, renderPublicScholarship } from './scholarship-detail'

export const dynamicParams = true
export const dynamic = 'force-dynamic'

type Props = { params: Promise<{ locale: string; slug: string }> }

// Keep the dynamic route available for stale identities and previews.
// Compute the Shanghai date once per request for both metadata and HTML.
const requestDay = cache(() => getTodayDate())

export async function generateMetadata({ params }: Props) {
  await connection()
  const { locale, slug } = await params
  return publicScholarshipMetadata(locale, slug, requestDay())
}

export default async function ScholarshipDetail({ params }: Props) {
  await connection()
  const { locale, slug } = await params
  return renderPublicScholarship(locale, slug, requestDay())
}
