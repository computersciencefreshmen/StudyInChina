import { notFound } from 'next/navigation'
import { PageHero } from '@/components/ui'
import { StudentMatch } from '@/components/features/StudentMatch'
import { getTodayDate } from '@/lib/data/freshness'
import { requireLocale } from '@/lib/site'
import { cvFeatureCopy, studentMatchCopy } from '@/i18n/student-match'
import { feedbackChallengeSiteKey, feedbackDeliverySiteKey } from '@/lib/feedback/security'
import { studentWorkspaceConfigured } from '@/lib/student-account'

export default async function MatchPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = requireLocale((await params).locale)
  if (!locale) notFound()
  const copy = studentMatchCopy(locale)
  const currentYear = Number(getTodayDate().slice(0, 4))
  const intakeOptions = [currentYear, currentYear + 1, currentYear + 2].flatMap(year => [`${year}-spring`, `${year}-autumn`])
  return <><PageHero variant="compact" eyebrow={cvFeatureCopy(locale).free} title={copy.title} description={copy.note} />
    <section className="atlas-container atlas-section"><StudentMatch locale={locale} intakeOptions={intakeOptions}
      cvSiteKey={process.env.CV_MINIMAX_API_KEY ? feedbackChallengeSiteKey() : undefined}
      syncEnabled={studentWorkspaceConfigured()}
      serviceRequestsEnabled={Boolean(feedbackDeliverySiteKey())} /></section></>
}
