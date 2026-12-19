import { useState, type ReactNode } from 'react'
import type { LaunchLocale } from '@/i18n/config'
import { matchResultsCopy } from '@/i18n/match-results'
import { mobileMatchCopy } from '@/i18n/student-match'
import { Button } from '@/components/ui'
import styles from '../StudentMatch.module.css'
import { previewMatches, type Match } from './match-results-utils'

export type RenderMatchCard = (match: Match, rankPosition?: number) => ReactNode

export function MatchShortlistGroups({ locale, curatedTop5, remainingConfirmed, remainingVerify, confirmedTotal, verifyTotal, renderCard }: {
  locale: LaunchLocale
  curatedTop5: Match[]
  remainingConfirmed: Match[]
  remainingVerify: Match[]
  confirmedTotal: number
  verifyTotal: number
  renderCard: RenderMatchCard
}) {
  const r = matchResultsCopy(locale)
  const [expandConfirmed, setExpandConfirmed] = useState(false)
  const [expandVerify, setExpandVerify] = useState(false)
  const hasPrimaryResults = curatedTop5.length > 0 || remainingConfirmed.length > 0 || remainingVerify.length > 0
  if (!hasPrimaryResults) return null

  const visibleConfirmed = previewMatches(remainingConfirmed, expandConfirmed)
  const visibleVerify = previewMatches(remainingVerify, expandVerify)

  return <div className={styles.groups} data-testid="shortlist-cards">
    {curatedTop5.length > 0 && <div className={styles.groupBlock} data-group="top5" data-testid="top5-shortlist">
      <div className={styles.groupHeading}>
        <h3>{r.topFiveHeading}</h3>
        <p>{r.topFiveHint}</p>
      </div>
      <div className={styles.cards}>
        {curatedTop5.map((match, index) => renderCard(match, index + 1))}
      </div>
    </div>}

    {remainingConfirmed.length > 0 && <div className={styles.groupBlock} data-group="confirmed">
      <div className={styles.groupHeading}>
        <h3>{curatedTop5.length > 0 ? r.moreConfirmedHeading(remainingConfirmed.length) : r.confirmedHeading(confirmedTotal)}</h3>
      </div>
      <div className={styles.cards}>
        {visibleConfirmed.map(match => renderCard(match))}
      </div>
      {(expandConfirmed || visibleConfirmed.length < remainingConfirmed.length) && <Button variant="secondary" size="small" aria-expanded={expandConfirmed}
        onClick={() => setExpandConfirmed(v => !v)}>
        {expandConfirmed ? r.showFirstFive : r.showAll(remainingConfirmed.length)}
      </Button>}
    </div>}

    {remainingVerify.length > 0 && <div className={styles.groupBlock} data-group="verify">
      <div className={styles.groupHeading}>
        <h3>{r.verifyHeading(verifyTotal)}</h3>
        <p>{r.verifyHint}</p>
      </div>
      <div className={styles.cards}>
        {visibleVerify.map(match => renderCard(match))}
      </div>
      {(expandVerify || visibleVerify.length < remainingVerify.length) && <Button variant="secondary" size="small" aria-expanded={expandVerify}
        onClick={() => setExpandVerify(v => !v)}>
        {expandVerify ? r.showFirstFive : r.showAll(remainingVerify.length)}
      </Button>}
    </div>}
  </div>
}

export function MatchNearMatches({ locale, matches, defaultOpen, renderCard }: {
  locale: LaunchLocale
  matches: Match[]
  defaultOpen: boolean
  renderCard: RenderMatchCard
}) {
  const ui = mobileMatchCopy(locale)
  if (matches.length === 0) return null
  return <details className={styles.alternatives} open={defaultOpen || undefined}>
    <summary>{ui.nearMatches}</summary>
    <p>{ui.nearMatchHint}</p>
    <div className={styles.cards}>
      {matches.map(match => renderCard(match))}
    </div>
  </details>
}
