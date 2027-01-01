import { cache } from 'react'
import { cookies } from 'next/headers'
import { connection } from 'next/server'
import { indexedLocales } from '@/i18n/config'
import { getEntitlements } from '@/lib/billing/entitlements'
import { selectUniversityPrebuildSlugs } from '@/lib/data/detail-prebuild'
import { getTodayDate } from '@/lib/data/freshness'
import { getData } from '@/lib/data/load'
import { loadStudentSession, studentWorkspaceConfigured } from '@/lib/student-account'
import { publicUniversityMetadata, renderUniversityDetail } from './university-detail'

export const dynamicParams = true
export const dynamic = 'force-dynamic'

export function generateStaticParams() {
  const slugs = selectUniversityPrebuildSlugs(getData())
  return indexedLocales.flatMap((locale) => slugs.map((slug) => ({ locale, slug })))
}

type Props = { params: Promise<{ locale: string; slug: string }> }

// Resolve the Shanghai day after connection(), once for this request's SEO and body.
const requestDay = cache(() => getTodayDate())

export async function generateMetadata({ params }: Props) {
  await connection()
  const { locale, slug } = await params
  return publicUniversityMetadata(locale, slug, requestDay())
}

async function checkServerTier2Unlocked(): Promise<boolean> {
  if (!studentWorkspaceConfigured()) return false
  try {
    const cookieStore = await cookies()
    const cookieHeader = cookieStore.getAll()
      .filter(({ name }) => name === '__Host-studyin-student-session' || name === 'studyin-student-session')
      .map(({ name, value }) => `${name}=${value}`).join('; ')
    if (!cookieHeader) return false
    const session = await loadStudentSession(new Request('https://localhost/', { headers: { cookie: cookieHeader } }))
    if (!session) return false
    const entitlement = await getEntitlements(session.subject ?? session.account)
    return entitlement.tier === 'tier2_season' && entitlement.status === 'active'
  } catch {
    return false
  }
}

export default async function UniversityDetailPage({ params }: Props) {
  await connection()
  const { locale, slug } = await params
  return renderUniversityDetail(locale, slug, requestDay(), checkServerTier2Unlocked)
}
