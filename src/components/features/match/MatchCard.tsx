import type { LaunchLocale } from '@/i18n/config'
import { applicationChecklistCopy } from '@/i18n/application-checklist'
import { mobileMatchCopy } from '@/i18n/student-match'
import type { ProgramFitEvaluation } from '@/lib/cv-insights-types'
import { Badge, Button } from '@/components/ui'
import { FavoriteButton } from '../FavoriteButton'
import styles from '../StudentMatch.module.css'
import { stateIcon, statusTone, useFormatters, useStatusLabels, type Match } from './match-results-utils'

export function MatchCard({ locale, match, rankPosition, selected, selectedCount, onOpenChecklist, disableSelect, cachedVerdict, isEvaluating, onToggleSelect, onOpen, onOpenAdvisor }: {
  locale: LaunchLocale
  match: Match
  rankPosition?: number
  selected: boolean
  selectedCount: number
  onOpenChecklist: () => void
  disableSelect: boolean
  cachedVerdict?: ProgramFitEvaluation['fitVerdict']
  isEvaluating?: boolean
  onToggleSelect: () => void
  onOpen: () => void
  onOpenAdvisor: () => void
}) {
  const { m, r, amount, tags } = useFormatters(locale)
  const c = applicationChecklistCopy(locale)
  const { row, reasons, whyTags = [], verifyTags = [] } = match
  const statusLabels = useStatusLabels(locale)
  const tier = row.verificationTier ?? 'verified'
  const isVerifiedRow = tier === 'verified'
  const tierBadgeLabel = tier === 'verified'
    ? r.verificationBadges.verified
    : tier === 'partial_official'
      ? r.verificationBadges.partial
      : `${r.verificationBadges.collected}${row.evidenceLabel ? ` · ${row.evidenceLabel}` : ''}`
  return <article className={styles.matchCard} data-testid="match-card" data-verification-tier={tier}
    data-cycle-id={row.cycleId} data-selected={selected ? 'true' : undefined}>
    <div className={styles.cardTop}>
      <p className={styles.school}>{row.university}</p>
      <div className={styles.cardTopBadges}>
        {rankPosition != null && (
          <span className={styles.rankOrderPill} data-testid="top5-rank-pill">{r.rankOrderBadge(rankPosition)}</span>
        )}
        <Badge tone={tier === 'verified' ? 'jade' : tier === 'partial_official' ? 'gold' : 'neutral'} data-verification-tier={tier}>
          {tierBadgeLabel}
        </Badge>
        {isEvaluating
          ? <span className={styles.cardEvalBadge}>{r.m4FitEvaluatingBadge}</span>
          : cachedVerdict ? <span className={styles.m4Verdict} data-verdict={cachedVerdict}>{r.m4Verdicts[cachedVerdict]}</span> : null}
        {isVerifiedRow && !row.needsRefresh && row.applicationState && <Badge tone={statusTone(row)}>{statusLabels[row.applicationState]}</Badge>}
      </div>
    </div>
    <h3 className={styles.programName}>
      <button type="button" className={styles.cardOpen} onClick={onOpen} aria-haspopup="dialog">{row.name}</button>
    </h3>
    {row.faculty && <div className={styles.cellSub}>{row.faculty}</div>}
    {tags(row).length > 0 && <ul className={styles.tags}>
      {tags(row).map(tag => <li key={tag.text} data-rank={tag.rank ? 'true' : undefined}>{tag.text}</li>)}
    </ul>}
    {(whyTags.length > 0 || verifyTags.length > 0) && (
      <ul className={styles.matchInsightPills} data-testid="match-insight-pills">
        {whyTags.map(tag => (
          <li key={`why-${tag}`} data-kind="why">{r.whyTags[tag]}</li>
        ))}
        {verifyTags.map(tag => (
          <li key={`verify-${tag}`} data-kind="verify">{r.verifyTags[tag]}</li>
        ))}
      </ul>
    )}
    {(row.budget || row.tuitionNote || row.duration || row.deadline) && <dl className={styles.miniFacts}>
      {row.tuitionNote && <div><dt>{c.colTuition}</dt><dd>{row.tuitionNote.value}</dd></div>}
      {row.budget && <div><dt>{mobileMatchCopy(locale).annualTuition}</dt><dd>{amount.format(row.budget.value)}</dd></div>}
      {row.duration && <div><dt>{m.common.duration}</dt><dd>{row.duration.value}</dd></div>}
      {row.deadline && <div><dt>{m.common.deadline}</dt><dd><time dateTime={row.deadline.value}>{row.deadline.value}</time></dd></div>}
    </dl>}
    {reasons.length > 0 && <ul className={styles.chips} aria-label={r.assessment}>
      {reasons.map(reason => <li key={reason.key} data-state={reason.state}>
        <span aria-hidden="true">{stateIcon[reason.state]}</span>{r.chip(r.short[reason.key], r.states[reason.state])}
      </li>)}
    </ul>}
    <div className={styles.cardFoot}>
      <div className={styles.cardFootActions}>
        <FavoriteButton programId={row.id} saveLabel={m.common.save} savedLabel={m.common.saved} />
        <Button variant={selected ? 'primary' : 'secondary'} size="small" aria-pressed={selected}
          disabled={!selected && disableSelect} title={!selected && disableSelect ? c.maxSelected : undefined}
          onClick={onToggleSelect}>{selected ? c.added : c.add}</Button>
        {selected && <Button variant="secondary" size="small" aria-haspopup="dialog"
          data-testid="card-open-checklist" onClick={onOpenChecklist}>
          {selectedCount >= 2 ? `${m.common.compare} (${selectedCount})` : c.openSample}
        </Button>}
      </div>
      <div className={styles.cardFootCtas}>
        {isVerifiedRow ? (
          <>
            <button
              type="button"
              className={styles.aiCtaButton}
              data-testid="card-ask-atlas"
              onClick={onOpenAdvisor}
            >
              {r.evaluateWithAtlasAi} →
            </button>
            <span className={styles.more} aria-hidden="true">{r.viewDetails} →</span>
          </>
        ) : (
          <button
            type="button"
            className={styles.aiCtaButton}
            data-testid="card-view-unverified"
            onClick={onOpen}
          >
            {r.viewDetails} →
          </button>
        )}
      </div>
    </div>
  </article>
}
