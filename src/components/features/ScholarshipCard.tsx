import Link from 'next/link'
import { Badge, Card, LinkButton, VerificationBadge } from '@/components/ui'
import type { LaunchLocale } from '@/i18n/config'
import { formatUniversityCoverage, getDecisionExperienceCopy } from '@/i18n/decision-experience'
import type { Messages } from '@/i18n/messages'
import { getDeadlineUrgency } from '@/lib/data/deadline-urgency'
import { formatCny, formatDate, localize } from '@/lib/data/format'
import { coverageLabel, providerLabel } from '@/lib/data/scholarship'
import { getPublicScholarshipEnrichment, scholarshipReferenceLabel, scholarshipTiming } from '@/lib/data/scholarship-notices'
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
  const enrichment = isStaleIdentity ? null : getPublicScholarshipEnrichment(scholarship.slug, today)
  const referenceOnly = scholarship.sourceIds.length === 0 && Boolean(enrichment?.officialSourceUrl)
  const currentCycle = selectScholarshipCurrentCycle(scholarship, today)
  const effectiveDeadline = isStaleIdentity ? null : currentCycle.deadline ?? enrichment?.deadline2027 ?? null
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
  const effectiveState = effectiveDeadline
    ? (effectiveDeadline >= today ? 'future' : 'closed')
    : currentCycle.deadlineState
  const deadlineLabel = effectiveDeadline
    ? deadlineLabels[effectiveState]
    : enrichment?.cycleWindowHint
      ? (enrichment.dateReview ? checkOfficialNotice[locale] : scholarshipTiming(enrichment, locale))
      : isStaleIdentity
        ? checkOfficialNotice[locale]
        : deadlineLabels[currentCycle.deadlineState]
  const deadlineTone = effectiveDeadline
    ? deadlineTones[effectiveState]
    : enrichment?.cycleWindowHint
      ? 'blue' as const
      : isStaleIdentity
        ? 'blue' as const
        : deadlineTones[currentCycle.deadlineState]
  const urgency = effectiveDeadline
    ? getDeadlineUrgency(effectiveDeadline, today, locale)
    : null
  const cscTuitionFallback: Record<LaunchLocale, string> = {
    en: 'Full tuition (CSC standard)',
    zh: '全免学费（CSC 资助标准）',
    ru: 'Полное обучение (стандарт CSC)',
    de: 'Vollständige Gebühren (CSC)',
    fr: 'Scolarité couverte (standard CSC)',
    es: 'Matrícula completa (estándar CSC)',
  }
  const cscStipendFallback: Record<LaunchLocale, string> = {
    en: '¥2,500–¥3,500/mo (CSC standard)',
    zh: '¥2,500–¥3,500/月（CSC 津贴标准）',
    ru: '¥2,500–¥3,500/мес (CSC)',
    de: '¥2,500–¥3,500/Monat (CSC)',
    fr: '¥2,500–¥3,500/mois (CSC)',
    es: '¥2,500–¥3,500/mes (CSC)',
  }
  const resolvedTuition = isStaleIdentity ? 'unknown' : scholarship.coverage.tuition !== 'unknown'
    ? scholarship.coverage.tuition
    : (enrichment?.tuition ?? 'unknown')
  const tuitionText = resolvedTuition !== 'unknown'
    ? coverageLabel(resolvedTuition, locale)
    : !isStaleIdentity && scholarship.providerType === 'csc'
      ? cscTuitionFallback[locale]
      : checkOfficialNotice[locale]
  const resolvedStipend = isStaleIdentity ? null : scholarship.coverage.stipendCnyPerMonth ?? enrichment?.stipendCnyPerMonth ?? null
  const stipendText = resolvedStipend !== null
    ? `${formatCny(resolvedStipend, locale, '')}/mo`
    : enrichment?.stipendRangeNote
      ? (locale === 'zh' ? enrichment.stipendRangeNote.zh : enrichment.stipendRangeNote.en)
      : !isStaleIdentity && scholarship.providerType === 'csc'
        ? cscStipendFallback[locale]
        : checkOfficialNotice[locale]
  const resolvedAccommodation = isStaleIdentity ? 'unknown' : scholarship.coverage.accommodation !== 'unknown'
    ? scholarship.coverage.accommodation
    : (enrichment?.accommodation ?? 'unknown')
  const resolvedInsurance = isStaleIdentity ? undefined : scholarship.coverage.insurance !== 'unknown'
    ? scholarship.coverage.insurance
    : enrichment?.insurance
  const universities = formatUniversityCoverage(
    scholarship.universityIds.length,
    locale,
    messages.common.all,
  )
  const displayTitle = localizeScholarshipName(scholarship, locale)
  const officialActionHref = !referenceOnly && scholarship.status === 'verified' && scholarship.applicationUrl
    ? scholarship.applicationUrl
    : enrichment?.officialSourceUrl ?? null

  return <Card className={`record-card ${styles.card}`}>
    <div className={styles.identityRow}>
      <Badge tone="gold">{providerLabel(scholarship.providerType, locale)}</Badge>
      {enrichment?.degreeScope ? (
        <Badge tone="neutral">{locale === 'zh' ? enrichment.degreeScope.zh : enrichment.degreeScope.en}</Badge>
      ) : null}
    </div>
    <div><h3 className="record-card__title">{displayTitle}</h3></div>
    {!isStaleIdentity && scholarship.summary ? <p className="record-card__summary">{localize(scholarship.summary, locale)}</p> : null}
    <dl className={`${styles.signal} ${styles.fundingSignal}`}>
      <div>
        <dt>{messages.common.deadline}</dt>
        <dd className={styles.deadlineValue}>
          <Badge tone={deadlineTone}>{deadlineLabel}</Badge>
          {urgency && urgency.state !== 'closed' && urgency.state !== 'unknown' ? (
            <Badge tone={urgency.tone}>{urgency.label}</Badge>
          ) : null}
          {effectiveDeadline
            ? <time dateTime={effectiveDeadline}>{formatDate(effectiveDeadline, locale, messages.common.unknown)}</time>
            : null}
        </dd>
      </div>
      {enrichment?.dateReview && <div>
        <dt>{messages.common.officialSource}</dt>
        <dd>{scholarshipTiming(enrichment, locale)}</dd>
      </div>}
      <div>
        <dt>{decisionCopy.fundingHighlights}</dt>
        <dd>{tuitionText} · {stipendText}</dd>
      </div>
    </dl>
    <dl className={`record-facts ${styles.supportingFacts}`}>
      <div><dt>{messages.scholarships.tuition}</dt><dd>{tuitionText}</dd></div>
      <div><dt>{messages.scholarships.stipend}</dt><dd>{stipendText}</dd></div>
      {resolvedAccommodation !== 'unknown' ? <div><dt>{messages.scholarships.accommodation}</dt><dd>{coverageLabel(resolvedAccommodation, locale)}</dd></div> : null}
      {resolvedInsurance !== undefined ? <div><dt>{messages.scholarships.insurance}</dt><dd>{resolvedInsurance ? messages.scholarships.included : messages.scholarships.notIncluded}</dd></div> : null}
      <div><dt>{messages.common.university}</dt><dd>{universities}</dd></div>
    </dl>
    <div className="record-card__actions">
      <LinkButton href={`/${locale}/scholarships/${scholarship.slug}`} variant="secondary" size="small">{messages.common.viewDetails}</LinkButton>
      {officialActionHref ? <a className="atlas-button atlas-button--secondary atlas-button--small" href={officialActionHref} data-growth-event="official_open" target="_blank" rel="noreferrer">
        {!referenceOnly && scholarship.status === 'verified' ? decisionCopy.officialApplicationRoute : messages.common.officialSource} ↗
      </a> : <Link prefetch={false} className="text-link" href={`/${locale}/collections/csc-2027-deadlines#deadline-alert`}>{alertCtaLabel[locale]} →</Link>}
    </div>
    <div className={styles.footer}>
      {referenceOnly ? <Badge tone="neutral">{scholarshipReferenceLabel[locale]}</Badge> :
        <VerificationBadge collection="scholarships" recordId={scholarship.id} status={scholarship.status} verifiedAt={enrichment?.verifiedAt ?? scholarship.verifiedAt} showDate={!isStaleIdentity || Boolean(enrichment)} locale={locale} verifiedDateLabel={messages.common.lastVerified} labels={{ verified: messages.common.verified, stale: messages.common.stale, draft: messages.common.draft, archived: messages.common.archived }} />}
    </div>
  </Card>
}
