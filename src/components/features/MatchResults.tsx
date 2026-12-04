'use client'

import Link from 'next/link'
import { useEffect, useRef, useState, type Ref } from 'react'
import type { LaunchLocale } from '@/i18n/config'
import { getMessages } from '@/i18n/messages'
import { applicationChecklistCopy } from '@/i18n/application-checklist'
import { matchResultsCopy, type MatchSortMode } from '@/i18n/match-results'
import { cvFeatureCopy, matchEvidenceCopy, mobileMatchCopy, studentMatchCopy } from '@/i18n/student-match'
import { consultationLabels, programConsultationHref } from '@/i18n/program-consultation'
import { degreeLabels, languageLabel } from '@/lib/data/labels'
import { isProgramField, programFieldLabel } from '@/lib/data/fields'
import { getTodayDate } from '@/lib/data/freshness'
import type { ProgramFitEvaluation } from '@/lib/cv-insights-types'
import { groupRequirements } from '@/lib/match-requirements'
import type { MatchOpportunity, MatchReason, MatchReasonKey, StudentProfile } from '@/lib/student-matching'
import { Badge, Button } from '@/components/ui'
import { ApplicationChecklistSheet } from './ApplicationChecklistSheet'
import { FavoriteButton } from './FavoriteButton'
import { ProgramDeadlineCalendar } from './ProgramDeadlineCalendar'
import styles from './StudentMatch.module.css'

export type Match = { row: MatchOpportunity; reasons: MatchReason[] }
export type MatchResult = {
  matches: Match[]
  confirmedMatches?: Match[]
  needsVerification?: Match[]
  nearMatches: Match[]
  evaluatedOn: string
  catalogVersion?: string
  totals: { matching: number; confirmed?: number; needsVerification?: number; conflicts: number }
}

const stateIcon = { met: '✓', unknown: '?', conflict: '✕' } as const
const sortKeys: readonly MatchSortMode[] = ['best', 'rank', 'deadline', 'tuition']

function sortMatches(items: Match[], mode: MatchSortMode): Match[] {
  if (mode === 'best') return items
  return [...items].sort((a, b) => {
    if (mode === 'rank') {
      return (a.row.bestRank ?? a.row.qsRank ?? 999_999) - (b.row.bestRank ?? b.row.qsRank ?? 999_999)
        || a.row.university.localeCompare(b.row.university)
    }
    if (mode === 'deadline') {
      return (a.row.deadline?.value ?? '9999-99-99').localeCompare(b.row.deadline?.value ?? '9999-99-99')
        || a.row.university.localeCompare(b.row.university)
    }
    return (a.row.budget?.value ?? 999_999_999) - (b.row.budget?.value ?? 999_999_999)
      || a.row.university.localeCompare(b.row.university)
  })
}

function useFormatters(locale: LaunchLocale) {
  const m = getMessages(locale), degree = degreeLabels(locale), r = matchResultsCopy(locale)
  const amount = new Intl.NumberFormat(locale, { style: 'currency', currency: 'CNY', minimumFractionDigits: 0, maximumFractionDigits: 0 })
  const intake = (value: string) => value.slice(0, 4) + ' · ' + (value.endsWith('spring') ? m.programs.springIntake : m.programs.autumnIntake)
  const tags = (row: MatchOpportunity) => [
    row.qsRank && r.qsTag(row.qsRank),
    row.degree?.value && degree[row.degree.value as keyof typeof degree],
    row.track ? r.taught(languageLabel(row.track, locale))
      : row.language?.value.length === 1 ? r.taught(languageLabel(row.language.value[0], locale)) : '',
    row.intake ? intake(row.intake.value) : row.year,
  ].filter((tag): tag is string => Boolean(tag))
  function reasonValue(row: MatchOpportunity, key: MatchReasonKey) {
    if (key === 'budget') return row.budget ? amount.format(row.budget.value) + ' ' + r.perYear : null
    if (key === 'education' || key === 'languageProof') return null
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

function MatchCard({ locale, match, selected, disableSelect, onToggleSelect, onOpen }: {
  locale: LaunchLocale
  match: Match
  selected: boolean
  disableSelect: boolean
  onToggleSelect: () => void
  onOpen: () => void
}) {
  const { m, r, amount, tags } = useFormatters(locale)
  const c = applicationChecklistCopy(locale)
  const { row, reasons } = match
  const statusLabels = useStatusLabels(locale)
  return <article className={styles.matchCard} data-testid="match-card" data-selected={selected ? 'true' : undefined}>
    <div className={styles.cardTop}>
      <p className={styles.school}>{row.university}</p>
      {row.applicationState && <Badge tone={statusTone(row)}>{statusLabels[row.applicationState]}</Badge>}
    </div>
    <h3 className={styles.programName}>
      <button type="button" className={styles.cardOpen} onClick={onOpen} aria-haspopup="dialog">{row.name}</button>
    </h3>
    {tags(row).length > 0 && <ul className={styles.tags}>
      {tags(row).map(tag => <li key={tag} data-rank={row.qsRank && tag === r.qsTag(row.qsRank) ? 'true' : undefined}>{tag}</li>)}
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
      <div className={styles.cardFootActions}>
        <FavoriteButton programId={row.id} saveLabel={m.common.save} savedLabel={m.common.saved} />
        <Button variant={selected ? 'primary' : 'secondary'} size="small" aria-pressed={selected}
          disabled={!selected && disableSelect} title={!selected && disableSelect ? c.maxSelected : undefined}
          onClick={onToggleSelect}>{selected ? c.added : c.add}</Button>
      </div>
      <span className={styles.more} aria-hidden="true">{r.viewDetails} →</span>
    </div>
  </article>
}

function MatchDetail({ locale, match, evaluatedOn, serviceRequestsEnabled, m4FitEnabled, confirmed, consentedExcerpt,
  cachedFit, onSaveFit, selected, disableSelect, onToggleSelect, onClose }: {
  locale: LaunchLocale; match: Match; evaluatedOn: string; serviceRequestsEnabled: boolean
  m4FitEnabled: boolean; confirmed: StudentProfile | null; consentedExcerpt?: string
  cachedFit?: ProgramFitEvaluation; onSaveFit: (cycleId: string, evaluation: ProgramFitEvaluation) => void
  selected: boolean; disableSelect: boolean; onToggleSelect: () => void; onClose: () => void
}) {
  const { m, r, amount, tags, reasonValue } = useFormatters(locale)
  const t = studentMatchCopy(locale), evidence = matchEvidenceCopy(locale), ui = mobileMatchCopy(locale), a = cvFeatureCopy(locale)
  const c = applicationChecklistCopy(locale)
  const statusLabels = useStatusLabels(locale)
  const dialog = useRef<HTMLDialogElement>(null)
  const fitAbort = useRef<AbortController>(null)
  const [fitLoading, setFitLoading] = useState(false)
  const [fitError, setFitError] = useState(false)
  const { row, reasons } = match
  const groups = groupRequirements(row.education?.value ?? [])
  const labels: Record<MatchReasonKey, string> = {
    education: t.education, budget: t.budget, language: m.programs.languageFilter,
    intake: m.programs.intake, degree: a.degree, field: a.field, languageProof: r.languageProof,
  }
  const counts = { met: 0, unknown: 0, conflict: 0 }
  for (const reason of reasons) counts[reason.state]++
  const live = evaluatedOn === getTodayDate()

  useEffect(() => {
    if (dialog.current && !dialog.current.open) dialog.current.showModal()
    return () => { fitAbort.current?.abort() }
  }, [])

  async function runDeepFit() {
    if (!confirmed || fitLoading) return
    fitAbort.current?.abort()
    const controller = new AbortController()
    fitAbort.current = controller
    setFitLoading(true)
    setFitError(false)
    try {
      const response = await fetch('/api/cv-program-fit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          locale,
          cycleId: row.cycleId,
          consent: true,
          profile: confirmed,
          ...(consentedExcerpt ? { excerpt: consentedExcerpt.slice(0, 1_400) } : {}),
        }),
      })
      if (!response.ok) throw new Error('fit_unavailable')
      const data = await response.json() as { evaluation: ProgramFitEvaluation }
      if (!controller.signal.aborted) onSaveFit(row.cycleId, data.evaluation)
    } catch {
      if (!controller.signal.aborted) setFitError(true)
    } finally {
      if (fitAbort.current === controller) {
        fitAbort.current = null
        setFitLoading(false)
      }
    }
  }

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
          <ul className={styles.tags}>
            {tags(row).map(tag => <li key={tag} data-rank={row.qsRank && tag === r.qsTag(row.qsRank) ? 'true' : undefined}>{tag}</li>)}
          </ul>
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
                {reason.key === 'education' && reason.detail === 'expected-graduation-accepted'
                  ? <p>{r.expectedGradHint}</p>
                  : reason.key === 'education' && groups.some(group => group.key === 'education') && <p>{r.educationHint}</p>}
              </div>
              {reason.url && <a href={reason.url} target="_blank" rel="noreferrer">{m.common.officialSource} ↗</a>}
            </li>)}
          </ul>
        </section>}

        {m4FitEnabled && confirmed && <section className={styles.sheetSection} aria-labelledby="match-detail-m4">
          <h3 id="match-detail-m4">{r.m4FitHeading}</h3>
          {!cachedFit && <div className={styles.m4FitPrompt}>
            <p className={styles.sheetNote}>{r.m4FitNote}</p>
            <Button size="small" isLoading={fitLoading} loadingLabel={r.m4FitLoading} onClick={() => void runDeepFit()}>
              {fitError ? r.m4FitRetry : r.m4FitButton}
            </Button>
            {fitError && <p role="status" className={styles.m4FitErr}>{r.m4FitError}</p>}
          </div>}
          {cachedFit && <div className={styles.m4FitCard} data-testid="m4-fit-result">
            <div className={styles.m4VerdictRow}>
              <span className={styles.m4Verdict} data-verdict={cachedFit.fitVerdict}>{r.m4Verdicts[cachedFit.fitVerdict]}</span>
              <strong>{cachedFit.headline}</strong>
            </div>
            <div className={styles.m4Grid}>
              {cachedFit.advantages.length > 0 && <div className={styles.requirementGroup}>
                <h4>{r.m4Advantages}</h4>
                <ul>{cachedFit.advantages.map((item, i) => <li key={i}>{item}</li>)}</ul>
              </div>}
              {cachedFit.risks.length > 0 && <div className={styles.requirementGroup}>
                <h4>{r.m4Risks}</h4>
                <ul>{cachedFit.risks.map((item, i) => <li key={i}>{item}</li>)}</ul>
              </div>}
            </div>
            {cachedFit.actionPlan.length > 0 && <div className={styles.requirementGroup}>
              <h4>{r.m4ActionPlan}</h4>
              <ul>{cachedFit.actionPlan.map((item, i) => <li key={i}>{item}</li>)}</ul>
            </div>}
            {cachedFit.questionsForAdmissions.length > 0 && <div className={styles.requirementGroup}>
              <h4>{r.m4Questions}</h4>
              <ul>{cachedFit.questionsForAdmissions.map((item, i) => <li key={i}>{item}</li>)}</ul>
            </div>}
            <p className={styles.sheetNote}>{r.m4Disclaimer}</p>
          </div>}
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
            <Button variant={selected ? 'primary' : 'secondary'} size="small" aria-pressed={selected}
              disabled={!selected && disableSelect} onClick={onToggleSelect}>{selected ? c.added : c.add}</Button>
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

export function MatchResults({ locale, result, confirmed, headingRef, serviceRequestsEnabled, m4FitEnabled = false, consentedExcerpt,
  onReviewFilters, onPickDegree }: {
  locale: LaunchLocale; result: MatchResult; confirmed: StudentProfile | null
  headingRef: Ref<HTMLHeadingElement>; serviceRequestsEnabled: boolean
  m4FitEnabled?: boolean; consentedExcerpt?: string
  onReviewFilters: () => void; onPickDegree: (degree: string) => void
}) {
  const { m, r } = useFormatters(locale)
  const t = studentMatchCopy(locale), ui = mobileMatchCopy(locale), degree = degreeLabels(locale), a = cvFeatureCopy(locale)
  const c = applicationChecklistCopy(locale)
  const [open, setOpen] = useState<Match | null>(null)
  const [sortMode, setSortMode] = useState<MatchSortMode>('best')
  const [expandConfirmed, setExpandConfirmed] = useState(false)
  const [expandVerify, setExpandVerify] = useState(false)
  const [selectedIds, setSelectedIds] = useState<string[]>([])
  const [checklistOpen, setChecklistOpen] = useState(false)
  const [fitCache, setFitCache] = useState<Record<string, ProgramFitEvaluation>>({})

  const confirmedList = sortMatches(result.confirmedMatches ?? result.matches, sortMode)
  const verifyList = sortMatches(result.needsVerification ?? [], sortMode)
  const confirmedTotal = result.totals.confirmed ?? confirmedList.length
  const verifyTotal = result.totals.needsVerification ?? verifyList.length
  const totalNonConflicting = confirmedList.length + verifyList.length

  const allShownRows = new Map<string, MatchOpportunity>()
  for (const item of [...confirmedList, ...verifyList, ...result.nearMatches]) {
    allShownRows.set(item.row.cycleId, item.row)
  }
  const activeSelectedIds = selectedIds.filter(id => allShownRows.has(id))
  const selectedCycles = activeSelectedIds.map(id => allShownRows.get(id)!).filter(Boolean)

  function toggleSelect(cycleId: string) {
    setSelectedIds(current => {
      const valid = current.filter(id => allShownRows.has(id))
      if (valid.includes(cycleId)) return valid.filter(id => id !== cycleId)
      if (valid.length >= 4) return valid
      return [...valid, cycleId]
    })
  }

  const labels: Record<MatchReasonKey, string> = {
    education: t.education, budget: t.budget, language: m.programs.languageFilter,
    intake: m.programs.intake, degree: a.degree, field: a.field, languageProof: r.languageProof,
  }
  const conflictingFields = [...new Set(result.nearMatches.flatMap(({ reasons }) =>
    reasons.filter(reason => reason.state === 'conflict').map(reason => reason.key)))]
  const levels = new Set([...confirmedList, ...verifyList].map(({ row }) => row.degree?.value).filter(Boolean))
  const askDegree = Boolean(confirmed && !confirmed.degree && levels.size > 1)

  const visibleConfirmed = expandConfirmed ? confirmedList : confirmedList.slice(0, 5)
  const visibleVerify = expandVerify ? verifyList : verifyList.slice(0, 5)

  return <section className={styles.results} aria-labelledby="match-results">
    <div className={styles.resultHeading}>
      <h2 ref={headingRef} id="match-results" tabIndex={-1}>{ui.shortlist}</h2>
      <time dateTime={result.evaluatedOn}>{result.evaluatedOn}</time>
    </div>
    {result.evaluatedOn !== getTodayDate() && <p role="status">{m.common.stale}</p>}
    {totalNonConflicting > 1 && <div className={styles.sortBar} role="group" aria-label={r.sortLabel}>
      <span className={styles.sortLabel}>{r.sortLabel}</span>
      <div className={styles.sortPills}>
        {sortKeys.map(mode => <Button key={mode} variant={sortMode === mode ? 'primary' : 'secondary'} size="small"
          aria-pressed={sortMode === mode} onClick={() => setSortMode(mode)}>{r.sortModes[mode]}</Button>)}
      </div>
    </div>}
    {askDegree && <div className={styles.degreePrompt} role="group" aria-labelledby="degree-prompt">
      <div><strong id="degree-prompt">{r.degreePrompt}</strong><p>{r.degreePromptDetail}</p></div>
      <div className={styles.degreeChoices}>
        {(['bachelor', 'master', 'doctorate'] as const).map(level => <Button key={level} variant="secondary" size="small"
          onClick={() => onPickDegree(level)}>{degree[level]}</Button>)}
      </div>
    </div>}

    {selectedCycles.length > 0 && <div className={styles.checklistBar} data-testid="checklist-bar" role="region" aria-label={c.sheetTitle}>
      <div className={styles.checklistBarCopy}>
        <strong>{c.barTitle(selectedCycles.length)}</strong>
        <p>{selectedCycles.length === 1 ? c.barHintOne : selectedCycles.map(row => `${row.university} · ${row.name}`).join(' / ')}</p>
      </div>
      <div className={styles.checklistBarActions}>
        <Button size="small" onClick={() => setChecklistOpen(true)}>
          {selectedCycles.length >= 2 ? c.openDiff : c.openSample}
        </Button>
        <Button variant="secondary" size="small" onClick={() => setSelectedIds([])}>{c.clearSelection}</Button>
      </div>
    </div>}

    {totalNonConflicting === 0 && <div className={styles.empty}>
      <p role="status">{t.empty}</p>
      {conflictingFields.length > 0 && <ul>{conflictingFields.map(key => <li key={key}>{labels[key]}</li>)}</ul>}
      <Button variant="secondary" onClick={onReviewFilters}>{ui.reviewFilters}</Button>
    </div>}

    {totalNonConflicting > 0 && <div className={styles.groups} data-testid="shortlist-cards">
      {confirmedList.length > 0 ? <div className={styles.groupBlock} data-group="confirmed">
        <div className={styles.groupHeading}>
          <h3>{r.confirmedHeading(confirmedTotal)}</h3>
        </div>
        <div className={styles.cards}>
          {visibleConfirmed.map(match => <MatchCard key={match.row.cycleId} locale={locale} match={match}
            selected={activeSelectedIds.includes(match.row.cycleId)} disableSelect={activeSelectedIds.length >= 4}
            onToggleSelect={() => toggleSelect(match.row.cycleId)} onOpen={() => setOpen(match)} />)}
        </div>
        {confirmedList.length > 5 && <Button variant="secondary" size="small" aria-expanded={expandConfirmed}
          onClick={() => setExpandConfirmed(v => !v)}>
          {expandConfirmed ? r.showFirstFive : r.showAll(confirmedList.length)}
        </Button>}
      </div> : verifyList.length > 0 && <p className={styles.groupNote} role="status">{r.noConfirmedHint}</p>}

      {verifyList.length > 0 && <div className={styles.groupBlock} data-group="verify">
        <div className={styles.groupHeading}>
          <h3>{r.verifyHeading(verifyTotal)}</h3>
          <p>{r.verifyHint}</p>
        </div>
        <div className={styles.cards}>
          {visibleVerify.map(match => <MatchCard key={match.row.cycleId} locale={locale} match={match}
            selected={activeSelectedIds.includes(match.row.cycleId)} disableSelect={activeSelectedIds.length >= 4}
            onToggleSelect={() => toggleSelect(match.row.cycleId)} onOpen={() => setOpen(match)} />)}
        </div>
        {verifyList.length > 5 && <Button variant="secondary" size="small" aria-expanded={expandVerify}
          onClick={() => setExpandVerify(v => !v)}>
          {expandVerify ? r.showFirstFive : r.showAll(verifyList.length)}
        </Button>}
      </div>}
    </div>}

    {result.nearMatches.length > 0 && <details className={styles.alternatives} open={totalNonConflicting === 0 || undefined}>
      <summary>{ui.nearMatches}</summary>
      <p>{ui.nearMatchHint}</p>
      <div className={styles.cards}>
        {result.nearMatches.map(match => <MatchCard key={match.row.cycleId} locale={locale} match={match}
          selected={activeSelectedIds.includes(match.row.cycleId)} disableSelect={activeSelectedIds.length >= 4}
          onToggleSelect={() => toggleSelect(match.row.cycleId)} onOpen={() => setOpen(match)} />)}
      </div>
    </details>}

    {open && <MatchDetail key={open.row.cycleId} locale={locale} match={open} evaluatedOn={result.evaluatedOn}
      serviceRequestsEnabled={serviceRequestsEnabled} m4FitEnabled={m4FitEnabled} confirmed={confirmed}
      consentedExcerpt={consentedExcerpt} cachedFit={fitCache[open.row.cycleId]}
      onSaveFit={(cycleId, evaluation) => setFitCache(prev => ({ ...prev, [cycleId]: evaluation }))}
      selected={activeSelectedIds.includes(open.row.cycleId)} disableSelect={activeSelectedIds.length >= 4}
      onToggleSelect={() => toggleSelect(open.row.cycleId)} onClose={() => setOpen(null)} />}

    {checklistOpen && selectedCycles.length > 0 && <ApplicationChecklistSheet locale={locale} selectedCycles={selectedCycles}
      evaluatedOn={result.evaluatedOn} catalogVersion={result.catalogVersion} onClose={() => setChecklistOpen(false)} />}
  </section>
}
