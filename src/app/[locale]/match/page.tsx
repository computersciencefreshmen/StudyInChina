import { notFound } from 'next/navigation'
import { StudentMatch } from '@/components/features/StudentMatch'
import { getTodayDate } from '@/lib/data/freshness'
import { requireLocale } from '@/lib/site'
import { feedbackChallengeSiteKey, feedbackDeliverySiteKey } from '@/lib/feedback/security'
import { studentWorkspaceConfigured } from '@/lib/student-account'

export default async function MatchPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = requireLocale((await params).locale)
  if (!locale) notFound()
  const currentYear = Number(getTodayDate().slice(0, 4))
  const intakeOptions = [currentYear, currentYear + 1, currentYear + 2].flatMap(year => [`${year}-spring`, `${year}-autumn`])
  return <div className="atlas-container"><StudentMatch locale={locale} intakeOptions={intakeOptions}
      cvSiteKey={process.env.CV_MINIMAX_API_KEY ? feedbackChallengeSiteKey() : undefined}
      m4FitEnabled={Boolean(process.env.CV_MINIMAX_API_KEY?.trim())}
      syncEnabled={studentWorkspaceConfigured()}
      serviceRequestsEnabled={Boolean(feedbackDeliverySiteKey())} /></div>
}
