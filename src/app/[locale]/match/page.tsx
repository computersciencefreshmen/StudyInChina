import { notFound } from 'next/navigation'
import { connection } from 'next/server'
import { StudentMatch } from '@/components/features/StudentMatch'
import type { PoolBannerCounts } from '@/i18n/match-results'
import { cvMatchEntry } from '@/i18n/cv-match-entry'
import { caseMatchContext } from '@/lib/cases/discovery'
import { isProgramField } from '@/lib/data/fields'
import { getTodayDate } from '@/lib/data/freshness'
import { getUnifiedCatalogData } from '@/lib/data/load'
import { feedbackChallengeSiteKey } from '@/lib/feedback/security'
import { getProgramFeedIndex } from '@/lib/program-feed'
import { buildMatchToolJsonLd, serializeJsonLd } from '@/lib/seo/json-ld'
import { pageMetadata, requireLocale } from '@/lib/site'
import { studentWorkspaceConfigured } from '@/lib/student-account'
import type { StudentProfile } from '@/lib/student-matching'
import { studentMatchCatalog } from '@/lib/student-matching-data'
import { combineProgramRecords, unifiedCatalogRevision } from '@/lib/unified-programs'

const allowedDegrees = new Set(['bachelor', 'master', 'doctorate', 'language', 'foundation', 'other'])
const allowedLanguages = new Set(['English', 'Chinese'])

function firstParam(value: string | string[] | undefined): string {
  return Array.isArray(value) ? (value[0] ?? '') : (value ?? '')
}

function parseInitialFilters(params?: Record<string, string | string[] | undefined>): Partial<StudentProfile> | undefined {
  if (!params) return undefined
  const degree = firstParam(params.degree).trim().toLowerCase()
  const field = firstParam(params.field).trim()
  const rawLang = firstParam(params.language).trim()
  const language = rawLang.toLowerCase() === 'english' ? 'English' : rawLang.toLowerCase() === 'chinese' ? 'Chinese' : ''
  const out: Partial<StudentProfile> = {}
  if (allowedDegrees.has(degree)) out.degree = degree
  if (field && isProgramField(field)) out.field = field
  if (allowedLanguages.has(language)) out.language = language
  return Object.keys(out).length > 0 ? out : undefined
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const locale = requireLocale((await params).locale) || 'en'
  const copy = cvMatchEntry(locale)
  return pageMetadata(locale, copy.title, copy.description, 'match')
}

export default async function MatchPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>
  searchParams?: Promise<Record<string, string | string[] | undefined>>
}) {
  await connection()
  const locale = requireLocale((await params).locale)
  if (!locale) notFound()
  const today = getTodayDate()
  const currentYear = Number(today.slice(0, 4))
  const intakeOptions = [currentYear, currentYear + 1, currentYear + 2].flatMap(year => [`${year}-spring`, `${year}-autumn`])
  const query = await searchParams
  const initialFilters = parseInitialFilters(query)
  const caseContext = caseMatchContext(query, locale, today)

  let poolStats: PoolBannerCounts | undefined
  try {
    const data = await getUnifiedCatalogData(today)
    const activeRows = studentMatchCatalog(data, locale, today)
      .filter(row => row.applicationState !== 'closed' && row.applicationState !== 'previous-cycle' && !row.needsRefresh)
    const activeCycles = activeRows.length
    const activePrograms = new Set(activeRows.map(row => row.id)).size
    const activeUniversities = new Set(activeRows.map(row => row.university)).size
    let fullCatalogTotal = data.programs.length
    let evaluatedTotal = Math.max(0, fullCatalogTotal - activePrograms)
    try {
      const feed = await getProgramFeedIndex()
      const revision = unifiedCatalogRevision(data, feed.revision, today)
      fullCatalogTotal = combineProgramRecords(data, feed.programs, today, revision).items.length
      evaluatedTotal = Math.max(0, fullCatalogTotal - activePrograms)
    } catch {
      fullCatalogTotal = combineProgramRecords(data, [], today).items.length
      evaluatedTotal = Math.max(0, fullCatalogTotal - activePrograms)
    }
    poolStats = { activeCycles, activePrograms, activeUniversities, fullCatalogTotal, evaluatedTotal }
  } catch {
    poolStats = undefined
  }

  const matchJsonLd = buildMatchToolJsonLd(locale)

  return <div className="atlas-container"><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(matchJsonLd) }} /><StudentMatch key={JSON.stringify([initialFilters, caseContext?.href])} locale={locale} intakeOptions={intakeOptions}
      initialFilters={initialFilters}
      caseContext={caseContext}
      poolStats={poolStats}
      cvSiteKey={process.env.CV_MINIMAX_API_KEY ? feedbackChallengeSiteKey() : undefined}
      m4FitEnabled={Boolean(process.env.CV_MINIMAX_API_KEY?.trim())}
      syncEnabled={studentWorkspaceConfigured()}
      serviceRequestsEnabled={true} /></div>
}
