import { notFound } from 'next/navigation'
import { PageHero } from '@/components/ui'
import { StudentMatch } from '@/components/features/StudentMatch'
import { getCatalogData } from '@/lib/data/load'
import { getTodayDate } from '@/lib/data/freshness'
import { requireLocale } from '@/lib/site'
import { cvFeatureCopy, studentMatchCopy } from '@/i18n/student-match'
import { studentMatchCatalog, studentMatchIntakes } from '@/lib/student-matching-data'
import { feedbackChallengeSiteKey, feedbackDeliverySiteKey } from '@/lib/feedback/security'
import { studentWorkspaceConfigured } from '@/lib/student-account'

// The landing page contains public intake options. The POST route reads current
// evidence when a student actually requests recommendations.
export const revalidate = 900
export default async function MatchPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = requireLocale((await params).locale)
  if (!locale) notFound()
  const today = getTodayDate(), copy = studentMatchCopy(locale)
  const rows = studentMatchCatalog(await getCatalogData(), locale, today)
  const intakeOptions = studentMatchIntakes(rows)
  return <><PageHero variant="compact" eyebrow={cvFeatureCopy(locale).free} title={copy.title} description={copy.note} />
    <section className="atlas-container atlas-section"><StudentMatch locale={locale} intakeOptions={intakeOptions}
      cvSiteKey={process.env.CV_MINIMAX_API_KEY ? feedbackChallengeSiteKey() : undefined}
      syncEnabled={studentWorkspaceConfigured()}
      serviceRequestsEnabled={Boolean(feedbackDeliverySiteKey())} /></section></>
}
