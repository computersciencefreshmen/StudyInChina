'use client'

import Link from 'next/link'
import { useEffect, useRef, useState, type Ref } from 'react'
import type { LaunchLocale } from '@/i18n/config'
import { getMessages } from '@/i18n/messages'
import { matchResultsCopy } from '@/i18n/match-results'
import { cvFeatureCopy, matchEvidenceCopy, mobileMatchCopy, studentMatchCopy } from '@/i18n/student-match'
import { consultationLabels, programConsultationHref } from '@/i18n/program-consultation'
import { degreeLabels, languageLabel } from '@/lib/data/labels'
import { isProgramField, programFieldLabel } from '@/lib/data/fields'
import { getTodayDate } from '@/lib/data/freshness'
import { groupRequirements } from '@/lib/match-requirements'
import type { MatchOpportunity, MatchReason, StudentProfile } from '@/lib/student-matching'
import { Badge, Button } from '@/components/ui'
import { FavoriteButton } from './FavoriteButton'
import { ProgramDeadlineCalendar } from './ProgramDeadlineCalendar'
import styles from './StudentMatch.module.css'

export type Match = { row: MatchOpportunity; reasons: MatchReason[] }
export type MatchResult = {
  matches: Match[]; nearMatches: Match[]; evaluatedOn: string
  totals: { matching: number; conflicts: number }
}

const stateIcon = { met: '✓', unknown: '?', conflict: '✕' } as const

function useFormatters(locale: LaunchLocale) {
  const m = getMessages(locale), degree = degreeLabels(locale), r = matchResultsCopy(locale)
  const amount = new Intl.NumberFormat(locale, { style: 'currency', currency: 'CNY', minimumFractionDigits: 0, maximumFractionDigits: 0 })
  const intake = (value: string) => value.slice(0, 4) + ' · ' + (value.endsWith('spring') ? m.programs.springIntake : m.programs.autumnIntake)
  const tags = (row: MatchOpportunity) => [
    row.degree?.value && degree[row.degree.value as keyof typeof degree],
    row.track ? r.taught(languageLabel(row.track, locale))
      : row.language?.value.length === 1 ? r.taught(languageLabel(row.language.value[0], locale)) : '',
    row.intake ? intake(row.intake.value) : row.year,
  ].filter((tag): tag is string => Boolean(tag))
  function reasonValue(row: MatchOpportunity, key: keyof StudentProfile) {
    if (key === 'budget') return row.budget ? amount.format(row.budget.value) + ' ' + r.perYear : null
    if (key === 'education') return null
    const value = row[key]?.value
    if (value == null) return null
    if (key === 'field' && typeof value === 'string' && isProgramField(value)) return programFieldLabel(value, locale)
    if (key === 'degree') return degree[value as keyof typeof degree]
    if (key === 'intake' && typeof value === 'string') return intake(value)
    if (key === 'language' && Array.isArray(value)) return value.map(item => languageLabel(item, locale)).join(' · ')
    return Array.isArray(value) ? value.join(' · ') : String(value)
  }
  return { m, r, amount, tags, reasonValue }
}

function statusTone(row: MatchOpportunity) {
  return row.applicationState === 'open' || row.applicationState === 'rolling' ? 'jade' : 'neutral'
}

function MatchCard({ locale, match, onOpen }: { locale: LaunchLocale; match: Match; onOpen: () => void }) {
  const { m, r, amount, tags } = useFormatters(locale)
  const { row, reasons } = match
  const statusLabels = useStatusLabels(locale)
  return <article className={styles.matchCard} data-testid="match-card">
    <div className={styles.cardTop}>
      <p className={styles.school}>{row.university}</p>
      {row.applicationState && <Badge tone={statusTone(row)}>{statusLabels[row.applicationState]}</Badge>}
    </div>
    <h3 className={styles.programName}>
      <button type="button" className={styles.cardOpen} onClick={onOpen} aria-haspopup="dialog">{row.name}</button>
    </h3>
    {tags(row).length > 0 && <ul className={styles.tags}>
      {tags(row).map(tag => <li key={tag}>{tag}</li>)}
    </ul>}
    {(row.budget || row.duration || row.deadline) && <dl className={styles.miniFacts}>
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
      <FavoriteButton programId={row.id} saveLabel={m.common.save} savedLabel={m.common.saved} />
      <span className={styles.more} aria-hidden="true">{r.viewDetails} →</span>
    </div>
  </article>
}

function useStatusLabels(locale: LaunchLocale) {
  const m = getMessages(locale)
  return {
    open: m.common.openNow, upcoming: m.programs.upcoming, closed: m.programs.applicationsClosed,
    rolling: m.programs.rolling, 'dates-published': m.programs.datePublished,
    'not-announced': m.programs.notAnnounced, 'previous-cycle': m.programs.previousCycle,
  }
}

function humanRound(round: string) {
  if (!round) return ''
  return /^[a-z0-9-]+$/u.test(round) ? round.replace(/-/gu, ' ').replace(/^\w/u, c => c.toUpperCase()) : round
}

function MatchDetail({ locale, match, evaluatedOn, serviceRequestsEnabled, onClose }: {
  locale: LaunchLocale; match: Match; evaluatedOn: string; serviceRequestsEnabled: boolean; onClose: () => void
}) {
  const { m, r, amount, tags, reasonValue } = useFormatters(locale)
  const t = studentMatchCopy(locale), evidence = matchEvidenceCopy(locale), ui = mobileMatchCopy(locale), a = cvFeatureCopy(locale)
  const statusLabels = useStatusLabels(locale)
  const dialog = useRef<HTMLDialogElement>(null)
  const { row, reasons } = match
  const groups = groupRequirements(row.education?.value ?? [])
  const labels: Record<keyof StudentProfile, string> = {
    education: t.education, budget: t.budget, language: m.programs.languageFilter,
    intake: m.programs.intake, degree: a.degree, field: a.field,
  }
  const counts = { met: 0, unknown: 0, conflict: 0 }
  for (const reason of reasons) counts[reason.state]++
  const live = evaluatedOn === getTodayDate()

  useEffect(() => {
    // Removing an open dialog from the DOM also removes it from the top layer.
    if (dialog.current && !dialog.current.open) dialog.current.showModal()
  }, [])

  return <dialog ref={dialog} className={styles.sheet} aria-labelledby="match-detail-title" onClose={onClose}
    onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close() }}>
    <div className={styles.sheetInner}>
      <header className={styles.sheetHeader}>
        <div>
          <p className={styles.school}>{row.university}</p>
          <h2 id="match-detail-title">{row.name}</h2>
        </div>
        <button type="button" className={styles.sheetClose} onClick={() => dialog.current?.close()} aria-label={r.close}>×</button>
      </header>
      <div className={styles.sheetBody}>
        <div className={styles.sheetMeta}>
          {row.applicationState && <Badge tone={statusTone(row)}>{statusLabels[row.applicationState]}</Badge>}
          <ul className={styles.tags}>{tags(row).map(tag => <li key={tag}>{tag}</li>)}</ul>
        </div>
        {(row.budget || row.duration || row.deadline || row.round) && <dl className={styles.facts}>
          {row.budget && <div><dt>{ui.annualTuition}</dt><dd>{amount.format(row.budget.value)}</dd></div>}
          {row.duration && <div><dt>{m.common.duration}</dt><dd>{row.duration.value}</dd></div>}
          {row.deadline && <div><dt>{m.common.deadline}</dt><dd><time dateTime={row.deadline.value}>{row.deadline.value}</time></dd></div>}
          {row.round && <div><dt>{r.round}</dt><dd>{humanRound(row.round)}</dd></div>}
        </dl>}

        {reasons.length > 0 && <section className={styles.sheetSection} aria-labelledby="match-detail-fit">
          <h3 id="match-detail-fit">{r.assessment}<span>{r.summary(counts)}</span></h3>
          <ul className={styles.fitList}>
            {reasons.map(reason => <li key={reason.key} data-state={reason.state}>
              <span className={styles.fitIcon} aria-hidden="true">{stateIcon[reason.state]}</span>
              <div>
                <strong>{labels[reason.key]}</strong>
                <span className={styles.fitState}>{reason.state === 'met' ? t.met : reason.state === 'conflict' ? t.conflict : t.unknown}</span>
                {reasonValue(row, reason.key) && <p>{reasonValue(row, reason.key)}</p>}
                {reason.key === 'education' && groups.some(group => group.key === 'education') && <p>{r.educationHint}</p>}
              </div>
              {reason.url && <a href={reason.url} target="_blank" rel="noreferrer">{m.common.officialSource} ↗</a>}
            </li>)}
          </ul>
        </section>}

        <section className={styles.sheetSection} aria-labelledby="match-detail-requirements">
          <h3 id="match-detail-requirements">{r.requirements}</h3>
          {groups.length ? <>
            <p className={styles.sheetNote}>{r.requirementsNote}</p>
            {groups.map(group => <div key={group.key} className={styles.requirementGroup}>
              <h4>{r.groups[group.key]}</h4>
              <ul>{group.clauses.map((clause, index) => <li key={index}>{clause}</li>)}</ul>
            </div>)}
            {row.education?.url && <a className={styles.sourceLink} href={row.education.url} target="_blank" rel="noreferrer">{m.common.officialSource} ↗</a>}
          </> : <p className={styles.sheetNote}>{r.noRequirements}</p>}
        </section>

        {row.languageConditions && row.languageConditions.value.length > 0 && <section className={styles.sheetSection} aria-labelledby="match-detail-language">
          <h3 id="match-detail-language">{r.languageProof}</h3>
          <ul className={styles.plainList}>{row.languageConditions.value.map((item, index) => <li key={index}>{item}</li>)}</ul>
          <p className={styles.sheetNote}>{evidence.languageNote}</p>
          <a className={styles.sourceLink} href={row.languageConditions.url} target="_blank" rel="noreferrer">{m.common.officialSource} ↗</a>
        </section>}

        <section className={styles.sheetSection} aria-labelledby="match-detail-next">
          <h3 id="match-detail-next">{r.nextSteps}</h3>
          <div className={styles.actions}>
            <FavoriteButton programId={row.id} saveLabel={m.common.save} savedLabel={m.common.saved} />
            {row.officialUrl && <a className="text-link" href={row.officialUrl} target="_blank" rel="noreferrer">{m.common.officialSource} ↗</a>}
            {row.applicationUrl && (row.applicationState === 'open' || row.applicationState === 'rolling') && live
              && <a className="text-link" href={row.applicationUrl} target="_blank" rel="noreferrer">{m.common.applyOfficial} ↗</a>}
            <ProgramDeadlineCalendar locale={locale} row={row} evaluatedOn={evaluatedOn} />
            {serviceRequestsEnabled && <Link className="text-link" href={programConsultationHref(locale, row.slug)}>{consultationLabels[locale]}</Link>}
          </div>
          <Link className={styles.fullPage} href={`/${locale}/programs/${row.slug}`}>{r.fullPage} →</Link>
        </section>
      </div>
    </div>
  </dialog>
}

export function MatchResults({ locale, result, confirmed, headingRef, serviceRequestsEnabled, onReviewFilters, onPickDegree }: {
  locale: LaunchLocale; result: MatchResult; confirmed: StudentProfile | null
  headingRef: Ref<HTMLHeadingElement>; serviceRequestsEnabled: boolean
  onReviewFilters: () => void; onPickDegree: (degree: string) => void
}) {
  const { m, r } = useFormatters(locale)
  const t = studentMatchCopy(locale), ui = mobileMatchCopy(locale), degree = degreeLabels(locale), a = cvFeatureCopy(locale)
  const [open, setOpen] = useState<Match | null>(null)
  const labels: Record<keyof StudentProfile, string> = {
    education: t.education, budget: t.budget, language: m.programs.languageFilter,
    intake: m.programs.intake, degree: a.degree, field: a.field,
  }
  const conflictingFields = [...new Set(result.nearMatches.flatMap(({ reasons }) =>
    reasons.filter(reason => reason.state === 'conflict').map(reason => reason.key)))]
  const levels = new Set(result.matches.map(({ row }) => row.degree?.value).filter(Boolean))
  const askDegree = Boolean(confirmed && !confirmed.degree && levels.size > 1)

  return <section className={styles.results} aria-labelledby="match-results">
    <div className={styles.resultHeading}>
      <h2 ref={headingRef} id="match-results" tabIndex={-1}>{ui.shortlist}</h2>
      <time dateTime={result.evaluatedOn}>{result.evaluatedOn}</time>
    </div>
    {result.evaluatedOn !== getTodayDate() && <p role="status">{m.common.stale}</p>}
    {askDegree && <div className={styles.degreePrompt} role="group" aria-labelledby="degree-prompt">
      <div><strong id="degree-prompt">{r.degreePrompt}</strong><p>{r.degreePromptDetail}</p></div>
      <div className={styles.degreeChoices}>
        {(['bachelor', 'master', 'doctorate'] as const).map(level => <Button key={level} variant="secondary" size="small"
          onClick={() => onPickDegree(level)}>{degree[level]}</Button>)}
      </div>
    </div>}
    {!result.matches.length && <div className={styles.empty}>
      <p role="status">{t.empty}</p>
      {conflictingFields.length > 0 && <ul>{conflictingFields.map(key => <li key={key}>{labels[key]}</li>)}</ul>}
      <Button variant="secondary" onClick={onReviewFilters}>{ui.reviewFilters}</Button>
    </div>}
    {result.matches.length > 0 && <div className={styles.cards} data-testid="shortlist-cards">
      {result.matches.map(match => <MatchCard key={match.row.cycleId} locale={locale} match={match} onOpen={() => setOpen(match)} />)}
    </div>}
    {result.nearMatches.length > 0 && <details className={styles.alternatives} open={!result.matches.length || undefined}>
      <summary>{ui.nearMatches}</summary>
      <p>{ui.nearMatchHint}</p>
      <div className={styles.cards}>
        {result.nearMatches.map(match => <MatchCard key={match.row.cycleId} locale={locale} match={match} onOpen={() => setOpen(match)} />)}
      </div>
    </details>}
    {open && <MatchDetail key={open.row.cycleId} locale={locale} match={open} evaluatedOn={result.evaluatedOn}
      serviceRequestsEnabled={serviceRequestsEnabled} onClose={() => setOpen(null)} />}
  </section>
}
