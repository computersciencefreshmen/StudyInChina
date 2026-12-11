import Link from 'next/link'
import { Badge, Card, LinkButton, VerificationBadge } from '@/components/ui'
import type { LaunchLocale } from '@/i18n/config'
import { formatUniversityCoverage, getDecisionExperienceCopy } from '@/i18n/decision-experience'
import type { Messages } from '@/i18n/messages'
import { getDeadlineUrgency } from '@/lib/data/deadline-urgency'
import { formatCny, formatDate, localize } from '@/lib/data/format'
import { coverageLabel, providerLabel } from '@/lib/data/scholarship'
import type { Scholarship } from '@/lib/data/types'
import { selectScholarshipCurrentCycle } from '@/lib/scholarship-catalog'
import { localizeScholarshipName } from '@/lib/scholarship-display-name'
import styles from './DecisionRecordCards.module.css'

const checkOfficialNotice: Record<LaunchLocale, string> = {
  en: 'Check official notice',
  zh: '以官网最新简章为准',
  ru: 'Сверьте с сайтом вуза',
  de: 'Offizielle Mitteilung prüfen',
  fr: 'Voir l’avis officiel',
  es: 'Consultar aviso oficial',
}

const alertCtaLabel: Record<LaunchLocale, string> = {
  en: 'Free alert',
  zh: '免费截止提醒',
  ru: 'Напомнить о сроке',
  de: 'Frist-Erinnerung',
  fr: 'Alerte gratuite',
  es: 'Alerta gratuita',
}

export function ScholarshipCard({ scholarship, locale, messages, today }: { scholarship: Scholarship; locale: LaunchLocale; messages: Messages; today: string }) {
  const decisionCopy = getDecisionExperienceCopy(locale)
  const isStaleIdentity = scholarship.status === 'stale'
  const currentCycle = selectScholarshipCurrentCycle(scholarship, today)
  const deadlineLabels = {
    future: decisionCopy.deadlineAhead,
    closed: decisionCopy.deadlineClosed,
    'not-announced': messages.programs.notAnnounced,
  }
  const deadlineTones = {
    future: 'jade',
    closed: 'neutral',
    'not-announced': 'warning',
  } as const
  const deadlineLabel = isStaleIdentity ? checkOfficialNotice[locale] : deadlineLabels[currentCycle.deadlineState]
  const deadlineTone = isStaleIdentity ? 'blue' as const : deadlineTones[currentCycle.deadlineState]
  const urgency = !isStaleIdentity && currentCycle.deadline
    ? getDeadlineUrgency(currentCycle.deadline, today, locale)
    : null
  const tuitionText = scholarship.coverage.tuition !== 'unknown'
    ? coverageLabel(scholarship.coverage.tuition, locale)
    : checkOfficialNotice[locale]
  const stipendText = scholarship.coverage.stipendCnyPerMonth !== null
    ? `${formatCny(scholarship.coverage.stipendCnyPerMonth, locale, '')}/mo`
    : checkOfficialNotice[locale]
  const universities = formatUniversityCoverage(
    scholarship.universityIds.length,
    locale,
    messages.common.all,
  )
  const displayTitle = localizeScholarshipName(scholarship, locale)

  return <Card className={`record-card ${styles.card}`}>
    <div className={styles.identityRow}><Badge tone="gold">{providerLabel(scholarship.providerType, locale)}</Badge></div>
    <div><h3 className="record-card__title">{displayTitle}</h3></div>
    {scholarship.summary ? <p className="record-card__summary">{localize(scholarship.summary, locale)}</p> : null}
    <dl className={`${styles.signal} ${styles.fundingSignal}`}>
      <div>
        <dt>{messages.common.deadline}</dt>
        <dd className={styles.deadlineValue}>
          <Badge tone={deadlineTone}>{deadlineLabel}</Badge>
          {urgency && urgency.state !== 'closed' && urgency.state !== 'unknown' ? (
            <Badge tone={urgency.tone}>{urgency.label}</Badge>
          ) : null}
          {currentCycle.deadline
            ? <time dateTime={currentCycle.deadline}>{formatDate(currentCycle.deadline, locale, messages.common.unknown)}</time>
            : null}
        </dd>
      </div>
      <div>
        <dt>{decisionCopy.fundingHighlights}</dt>
        <dd>{tuitionText} · {stipendText}</dd>
      </div>
    </dl>
    <dl className={`record-facts ${styles.supportingFacts}`}>
      <div><dt>{messages.scholarships.tuition}</dt><dd>{tuitionText}</dd></div>
      <div><dt>{messages.scholarships.stipend}</dt><dd>{stipendText}</dd></div>
      {scholarship.coverage.accommodation !== 'unknown' ? <div><dt>{messages.scholarships.accommodation}</dt><dd>{coverageLabel(scholarship.coverage.accommodation, locale)}</dd></div> : null}
      {scholarship.coverage.insurance !== 'unknown' ? <div><dt>{messages.scholarships.insurance}</dt><dd>{scholarship.coverage.insurance ? messages.scholarships.included : messages.scholarships.notIncluded}</dd></div> : null}
      <div><dt>{messages.common.university}</dt><dd>{universities}</dd></div>
    </dl>
    <div className="record-card__actions">
      <LinkButton href={`/${locale}/scholarships/${scholarship.slug}`} variant="secondary" size="small">{messages.common.viewDetails}</LinkButton>
      {scholarship.status === 'verified' && scholarship.applicationUrl ? <a className="atlas-button atlas-button--secondary atlas-button--small" href={scholarship.applicationUrl} target="_blank" rel="noreferrer">
        {decisionCopy.officialApplicationRoute} ↗
      </a> : <Link className="text-link" href={`/${locale}/collections/csc-2027-deadlines#deadline-alert`}>{alertCtaLabel[locale]} →</Link>}
    </div>
    <div className={styles.footer}>
      <VerificationBadge collection="scholarships" recordId={scholarship.id} status={scholarship.status} verifiedAt={scholarship.verifiedAt} showDate={!isStaleIdentity} locale={locale} verifiedDateLabel={messages.common.lastVerified} labels={{ verified: messages.common.verified, stale: messages.common.stale, draft: messages.common.draft, archived: messages.common.archived }} />
    </div>
  </Card>
}
