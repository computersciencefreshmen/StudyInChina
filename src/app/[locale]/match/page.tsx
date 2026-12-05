import { notFound } from 'next/navigation'
import { StudentMatch } from '@/components/features/StudentMatch'
import { isProgramField } from '@/lib/data/fields'
import { getTodayDate } from '@/lib/data/freshness'
import { feedbackChallengeSiteKey, feedbackDeliverySiteKey } from '@/lib/feedback/security'
import { requireLocale } from '@/lib/site'
import { studentWorkspaceConfigured } from '@/lib/student-account'
import type { StudentProfile } from '@/lib/student-matching'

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

export default async function MatchPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>
  searchParams?: Promise<Record<string, string | string[] | undefined>>
}) {
  const locale = requireLocale((await params).locale)
  if (!locale) notFound()
  const currentYear = Number(getTodayDate().slice(0, 4))
  const intakeOptions = [currentYear, currentYear + 1, currentYear + 2].flatMap(year => [`${year}-spring`, `${year}-autumn`])
  const initialFilters = parseInitialFilters(searchParams ? await searchParams : undefined)
  return <div className="atlas-container"><StudentMatch locale={locale} intakeOptions={intakeOptions}
      initialFilters={initialFilters}
      cvSiteKey={process.env.CV_MINIMAX_API_KEY ? feedbackChallengeSiteKey() : undefined}
      m4FitEnabled={Boolean(process.env.CV_MINIMAX_API_KEY?.trim())}
      syncEnabled={studentWorkspaceConfigured()}
      serviceRequestsEnabled={Boolean(feedbackDeliverySiteKey())} /></div>
}
