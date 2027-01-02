import { notFound } from 'next/navigation'
import { isPublicLocale } from '@/i18n/config'
import { isPublicDetail } from '@/lib/catalog/public-details'
import { getTodayDate } from '@/lib/data/freshness'

// On-demand anonymous HTML only. Use the same metadata and page renderer as
// the session-aware routes, without passing a session or reading cookies.
export function generateStaticParams() { return [] }
export const revalidate = 60

type Props = { params: Promise<{ locale: string; day: string; section: string; slug: string }> }

async function detail({ params }: Props) {
  const { locale, day, section, slug } = await params
  if (!isPublicLocale(locale) || day !== getTodayDate() || !isPublicDetail(section, slug, day)) notFound()
  return { locale, day, section, slug }
}

export async function generateMetadata(input: Props) {
  const { locale, day, section, slug } = await detail(input)
  if (section === 'scholarships') {
    const { publicScholarshipMetadata } = await import('../../../../scholarships/[slug]/scholarship-detail')
    return publicScholarshipMetadata(locale, slug, day)
  }
  if (section === 'programs') {
    const { programDetailMetadata } = await import('../../../../programs/[slug]/_detail')
    return programDetailMetadata(locale, slug, day)
  }
  const { publicUniversityMetadata } = await import('../../../../universities/[slug]/university-detail')
  return publicUniversityMetadata(locale, slug, day)
}

export default async function PublicDetail(input: Props) {
  const { locale, day, section, slug } = await detail(input)
  if (section === 'scholarships') {
    const { renderPublicScholarship } = await import('../../../../scholarships/[slug]/scholarship-detail')
    return renderPublicScholarship(locale, slug, day)
  }
  if (section === 'programs') {
    const { renderProgramDetail } = await import('../../../../programs/[slug]/_detail')
    return renderProgramDetail(locale, slug, day, true)
  }
  const { renderPublicUniversity } = await import('../../../../universities/[slug]/university-detail')
  return renderPublicUniversity(locale, slug, day)
}
