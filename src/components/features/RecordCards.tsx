import { Badge, Card, LinkButton, VerificationBadge } from '@/components/ui'
import { FactValue } from '@/components/ui/FactValue'
import type { PublicLocale } from '@/i18n/config'
import { getLifecycleCopy } from '@/i18n/lifecycle'
import { officialReferenceTuitionCopy } from '@/i18n/tuition-reference'
import type { Messages } from '@/i18n/messages'
import type { ScholarshipLinkage } from '@/lib/unified-programs'
import { getApplicationState, isCurrentOfficialReferenceTuition } from '@/lib/data/admission'
import { getDeadlineUrgency } from '@/lib/data/deadline-urgency'
import { hasCurrentDirectoryCycleDates, hasCurrentDirectoryField, hasCurrentDirectoryTuition, type DirectoryFieldRecord } from '@/lib/data/discovery-state'
import { formatDate, formatTuition, localize } from '@/lib/data/format'
import { formatProgramDuration } from '@/lib/data/duration'
import { degreeLabels, disciplineLabels, languageLabel, regionLabels } from '@/lib/data/labels'
import type { FactStatus, FieldMeta } from '@/lib/catalog-api/types'
import type { AdmissionCycle, City, Program, University } from '@/lib/data/types'
import styles from './DecisionRecordCards.module.css'
import { FavoriteButton } from './FavoriteButton'

const checkCycleWindowLabel: Record<PublicLocale, string> = {
  en: 'Verify 2027 window',
  zh: '核对 2027 窗口',
  ru: 'Уточнить окно 2027',
  de: '2027-Frist prüfen',
  fr: 'Vérifier session 2027',
  es: 'Verificar ciclo 2027',
}

type ProgramWithFieldMeta = Program & {
  fieldMeta?: Record<string, FieldMeta>
  discovery?: DirectoryFieldRecord['discovery']
}

type AdmissionCycleWithFieldMeta = AdmissionCycle & {
  fieldMeta?: Record<string, FieldMeta>
  discovery?: DirectoryFieldRecord['discovery']
}

function isStaleRecord(
  record: Pick<Program, 'status' | 'reviewAfter'> | Pick<AdmissionCycle, 'status' | 'reviewAfter'>,
  today: string,
) {
  return record.status === 'stale' || record.reviewAfter < today
}

function hasFactValue(value: unknown) {
  return value !== null && value !== undefined && value !== ''
}

function resolveFactStatus({
  fieldMeta,
  stale,
  value,
  reference = false,
}: {
  fieldMeta?: FieldMeta
  stale: boolean
  value: unknown
  reference?: boolean
}): FactStatus {
  if (stale) return 'stale'
  if (reference) return 'officially_not_announced'
  if (fieldMeta) return fieldMeta.status
  return hasFactValue(value) ? 'known' : 'officially_not_announced'
}

export function UniversityCard({ university, city, fields, locale, messages }: { university: University; city?: City; fields: string[]; locale: PublicLocale; messages: Messages }) {
  return <Card className="record-card" accent={university.featured ? 'vermilion' : 'none'}>
    <div className="record-card__top">{university.region ? <Badge tone="blue">{regionLabels(locale)[university.region]}</Badge> : null}<VerificationBadge collection="universities" recordId={university.id} status={university.status} verifiedAt={university.verifiedAt} locale={locale} verifiedDateLabel={messages.common.lastVerified} labels={{ verified: messages.common.verified, stale: messages.common.stale, draft: messages.common.draft, archived: messages.common.archived }} /></div>
    <div><h3 className="record-card__title">{localize(university.name, locale)}</h3>{city ? <p className="record-card__place">⌖ {localize(city.name, locale)}</p> : null}</div>
    {university.summary ? <p className="record-card__summary">{localize(university.summary, locale)}</p> : null}
    <div className="tag-list">{fields.slice(0, 3).map((field) => <Badge key={field} tone="neutral">{disciplineLabels(locale)[field as keyof ReturnType<typeof disciplineLabels>] || field}</Badge>)}</div>
    <div className="record-card__actions"><LinkButton href={`/${locale}/universities/${university.slug}`} variant="secondary" size="small">{messages.common.viewDetails}</LinkButton>{university.admissionsUrl ? <a className="text-link" href={university.admissionsUrl} target="_blank" rel="noreferrer">{messages.universities.admission} ↗</a> : <a className="text-link" href={university.officialUrl} target="_blank" rel="noreferrer">{messages.common.officialSource} ↗</a>}</div>
  </Card>
}

export function ProgramCard({ program, displayName, university, cycle, latestTuitionReference, scholarshipLinkage, locale, messages, today = new Date().toISOString().slice(0, 10) }: { program: ProgramWithFieldMeta; displayName?: string; university?: University; cycle?: AdmissionCycleWithFieldMeta; latestTuitionReference?: AdmissionCycleWithFieldMeta; scholarshipLinkage?: ScholarshipLinkage; locale: PublicLocale; messages: Messages; today?: string }) {
  const periodLabels = {
    program: messages.programs.tuitionProgram,
    semester: messages.programs.tuitionSemester,
    'academic-year': messages.programs.tuitionAcademicYear,
    month: messages.programs.tuitionMonth,
    other: messages.programs.tuitionOther,
  }
  const programIsStale = isStaleRecord(program, today)
  const needsRefresh = programIsStale || Boolean(program.needsRefresh)
  const lifecycleCopy = getLifecycleCopy(locale)
  const cycleIsStale = Boolean(cycle && isStaleRecord(cycle, today))
  const previousCycle = cycle?.dateStatus === 'previous-cycle-reference'
  const dynamicFactsAreStale = (programIsStale || cycleIsStale || previousCycle) && !hasCurrentDirectoryCycleDates(cycle, today)
  const hasCurrentConfirmedTuition = cycle?.tuitionCny != null
    && cycle.tuitionStatus === 'confirmed'
  const currentOfficialReference = !dynamicFactsAreStale && isCurrentOfficialReferenceTuition(cycle, today)
  const visibleTuitionReference = hasCurrentConfirmedTuition
    ? undefined
    : currentOfficialReference ? cycle : latestTuitionReference
  const tuitionStatus = resolveFactStatus({
    fieldMeta: cycle?.discovery?.fieldMeta?.tuitionCny ?? cycle?.fieldMeta?.tuitionCny,
    stale: dynamicFactsAreStale && !hasCurrentDirectoryTuition(cycle, today),
    value: hasCurrentConfirmedTuition ? cycle.tuitionCny : undefined,
  })
  const deadlineStatus = resolveFactStatus({
    fieldMeta: cycle?.discovery?.fieldMeta?.closesOn ?? cycle?.fieldMeta?.closesOn,
    stale: dynamicFactsAreStale && !(cycle && hasCurrentDirectoryField(cycle, 'closesOn', today)),
    value: cycle?.closesOn,
  })
  const durationStatus = resolveFactStatus({
    fieldMeta: program.discovery?.fieldMeta?.[program.durationText ? 'durationText' : 'durationMonths']
      ?? program.fieldMeta?.[program.durationText ? 'durationText' : 'durationMonths'],
    stale: programIsStale && !hasCurrentDirectoryField(program, program.durationText ? 'durationText' : 'durationMonths', today),
    value: program.durationText ?? program.durationMonths,
  })
  const tuitionValue = !hasCurrentConfirmedTuition
    ? undefined
    : formatTuition(cycle, locale, periodLabels[cycle.tuitionPeriod || 'other'], messages.common.unknown)
  const tuitionReferenceValue = visibleTuitionReference?.tuitionCny == null
    ? undefined
    : `${formatTuition(visibleTuitionReference, locale, periodLabels[visibleTuitionReference.tuitionPeriod || 'other'], messages.common.unknown)} · ${visibleTuitionReference.academicYear}`
  const durationValue = formatProgramDuration(program, locale, messages.common.months) ?? undefined
  const applicationState = getApplicationState(cycle, today)
  const canApply = !dynamicFactsAreStale && hasCurrentDirectoryField(program, 'applyUrl', today) && (applicationState === 'open' || applicationState === 'rolling') && Boolean(program.applyUrl)
    const stateLabels = {
    open: messages.common.openNow,
    upcoming: messages.programs.upcoming,
    closed: messages.programs.applicationsClosed,
    rolling: messages.programs.rolling,
    'dates-published': messages.programs.datePublished,
    'not-announced': messages.programs.notAnnounced,
    'previous-cycle': messages.programs.previousCycle,
  }
  const stateLabel = dynamicFactsAreStale ? checkCycleWindowLabel[locale] : stateLabels[applicationState]
  const stateTone = dynamicFactsAreStale
    ? 'blue' as const
    : applicationState === 'open' || applicationState === 'rolling'
    ? 'jade' as const
    : applicationState === 'upcoming'
      ? 'gold' as const
      : applicationState === 'closed'
        ? 'neutral' as const
        : 'blue' as const
  const deadlineUrgency = !dynamicFactsAreStale && cycle?.closesOn
    ? getDeadlineUrgency(cycle.closesOn, today, locale)
    : null

  return <Card className={`record-card ${styles.card} ${styles.programCard}`} data-program-preview>
    <div className={styles.identityRow}>
      <Badge tone="vermilion">{degreeLabels(locale)[program.degreeLevel]}</Badge>
      <VerificationBadge status={program.status} locale={locale} showDate={false} labels={{ verified: messages.common.verified, stale: messages.common.stale, draft: messages.common.draft, archived: messages.common.archived }} />
      {needsRefresh ? (
        <>
          <Badge tone="warning" data-needs-refresh="true">{lifecycleCopy.needsRefreshBadge}</Badge>
          <Badge tone="neutral" data-last-verified={program.verifiedAt}>
            {messages.common.lastVerified} <time dateTime={program.verifiedAt}>{formatDate(program.verifiedAt, locale, '—')}</time>
          </Badge>
        </>
      ) : null}
      {scholarshipLinkage?.kind === 'university_scope' ? (
        <Badge tone="gold" data-scholarship-linkage="university_scope">{lifecycleCopy.universityScopedScholarship}</Badge>
      ) : null}
    </div>
    <div className={styles.programIdentity}><h3 className={`record-card__title ${styles.programTitle}`}>{displayName || localize(program.name, locale)}</h3>{university ? <p className="record-card__place">{localize(university.name, locale)}</p> : null}</div>
    {dynamicFactsAreStale || applicationState !== 'not-announced' || cycle?.closesOn ? <dl className={styles.signal}>
      {dynamicFactsAreStale || applicationState !== 'not-announced' ? <div><dt>{messages.programs.applicationStatus}</dt><dd><Badge tone={stateTone}>{stateLabel}</Badge></dd></div> : null}
      {cycle?.closesOn ? <div><dt>{messages.common.deadline}</dt><dd><FactValue status={deadlineStatus} locale={locale} value={cycle.closesOn
        ? <><time dateTime={cycle.closesOn}>{formatDate(cycle.closesOn, locale, messages.common.unknown)}</time>{deadlineUrgency && deadlineUrgency.state !== 'unknown' ? <> <Badge tone={deadlineUrgency.tone}>{deadlineUrgency.label}</Badge></> : null}</>
        : undefined} /></dd></div> : null}
    </dl> : null}
    <dl className={`record-facts ${styles.supportingFacts}`}>
      {tuitionValue !== undefined || tuitionReferenceValue ? <div className={styles.tuitionFact}><dt>{messages.common.tuition}</dt><dd>{tuitionReferenceValue
        ? <span className={styles.referenceFact} data-fact-status="reference">{currentOfficialReference ? <><Badge tone="gold">{officialReferenceTuitionCopy(locale).label}</Badge>{' '}</> : null}{tuitionReferenceValue}</span>
        : <FactValue status={tuitionStatus} locale={locale} value={tuitionValue} />}</dd></div> : null}
      {program.teachingLanguages.length ? <div><dt>{messages.common.language}</dt><dd>{program.teachingLanguages.map((item) => languageLabel(item, locale)).join(', ')}</dd></div> : null}
      {durationValue !== undefined ? <div><dt>{messages.common.duration}</dt><dd><FactValue status={durationStatus} locale={locale} value={durationValue} /></dd></div> : null}
    </dl>
    <div className={`record-card__actions ${styles.programActions}`}>
      <LinkButton href={`/${locale}/programs/${program.slug}`} variant="secondary" size="small">{messages.common.viewDetails}</LinkButton>
      {canApply && program.applyUrl ? <a className="atlas-button atlas-button--primary atlas-button--small" href={program.applyUrl} target="_blank" rel="noreferrer">{messages.common.applyOfficial} ↗</a> : null}
      <FavoriteButton programId={program.id} saveLabel={messages.common.save} savedLabel={messages.common.saved} />
    </div>
  </Card>
}
