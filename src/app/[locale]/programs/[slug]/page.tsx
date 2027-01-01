import { cache } from 'react'
import { notFound } from 'next/navigation'
import { connection } from 'next/server'
import { indexedLocales } from '@/i18n/config'
import { selectProgramPrebuildSlugs } from '@/lib/data/detail-prebuild'
import { getTodayDate } from '@/lib/data/freshness'
import * as dataLoad from '@/lib/data/load'
import { requireLocale } from '@/lib/site'
import { programDetailMetadata, renderProgramDetail } from './_detail'

export const dynamicParams = true
// Directory identities remain routable even when the current prebuild set is empty.
export const dynamic = 'force-dynamic'

export function generateStaticParams() {
  const data = dataLoad.getData()
  const slugs = selectProgramPrebuildSlugs(data, getTodayDate())
  return indexedLocales.flatMap((locale) => slugs.map((slug) => ({ locale, slug })))
}

// Resolve the business day after the connection, once for metadata and body.
const admissionDay = cache(() => getTodayDate())

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  await connection()
  const { locale: raw, slug } = await params
  const locale = requireLocale(raw) || 'en'
  return programDetailMetadata(locale, slug, admissionDay())
}

export default async function ProgramDetailPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  await connection()
  const { locale: raw, slug } = await params
  const locale = requireLocale(raw)
  if (!locale) notFound()
  return renderProgramDetail(locale, slug, admissionDay(), false)
}
