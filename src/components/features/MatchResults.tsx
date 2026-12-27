'use client'

import { useState, type Ref } from 'react'
import { trackGrowth } from '@/lib/growth/client'
import type { LaunchLocale } from '@/i18n/config'
import type { CaseMatchContext } from '@/lib/cases/discovery'
import type { UniversityMatchContext } from '@/lib/university-admissions'
import { applicationChecklistCopy } from '@/i18n/application-checklist'
import { matchEvidence } from '@/i18n/match-evidence'
import type { MatchSortMode } from '@/i18n/match-results'
import { cvFeatureCopy, mobileMatchCopy, studentMatchCopy } from '@/i18n/student-match'
import { degreeLabels } from '@/lib/data/labels'
import { getTodayDate } from '@/lib/data/freshness'
import type {
  ProgramCycleAdvisorState,
  ProgramFitFactCategory,
  ProgramFitSupplementaryFact,
} from '@/lib/cv-insights-types'
import { MAX_CHECKLIST_SELECTED, toggleChecklistCycle, type PersistedChecklistState } from '@/lib/student-match-storage'
import type { MatchOpportunity, MatchReasonKey, StudentProfile } from '@/lib/student-matching'
import { Button } from '@/components/ui'
import { ApplicationChecklistSheet } from './ApplicationChecklistSheet'
import { MatchCard } from './match/MatchCard'
import { MatchDetail } from './match/MatchDetailDialog'
import { MatchNearMatches, MatchShortlistGroups } from './match/MatchShortlistGroups'
import {
  curateTopFive,
  sortKeys,
  sortMatches,
  useFormatters,
  type Match,
  type MatchResult,
} from './match/match-results-utils'
import { useMatchAdvisor } from './match/useMatchAdvisor'
import styles from './StudentMatch.module.css'

export type { Match, MatchResult }

export function MatchResults({ locale, result, confirmed, headingRef, subject, onBroaden, serviceRequestsEnabled = true, m4FitEnabled = false,
  consentedExcerpt, sharedFacts, persistedChecklist, onChecklistChange, persistedAdvisorCache, onAdvisorCacheChange,
  onAddFacts, onRemoveFact, onReviewFilters, onPickDegree }: {
  locale: LaunchLocale; result: MatchResult; confirmed: StudentProfile | null
  subject?: CaseMatchContext['subject'] | UniversityMatchContext; onBroaden?: () => void
  headingRef: Ref<HTMLHeadingElement>; serviceRequestsEnabled: boolean
  m4FitEnabled?: boolean; consentedExcerpt?: string
  sharedFacts: ProgramFitSupplementaryFact[]
  persistedChecklist?: PersistedChecklistState
  onChecklistChange?: (updater: (prev: PersistedChecklistState) => PersistedChecklistState) => void
  persistedAdvisorCache?: Record<string, ProgramCycleAdvisorState>
  onAdvisorCacheChange?: (updater: (prev: Record<string, ProgramCycleAdvisorState>) => Record<string, ProgramCycleAdvisorState>) => void
  onAddFacts: (facts: Array<{ category: ProgramFitFactCategory; text: string }>) => ProgramFitSupplementaryFact[]
  onRemoveFact: (factId: string) => void
  onReviewFilters: () => void; onPickDegree: (degree: string) => void
}) {
  const { m, r } = useFormatters(locale)
  const t = studentMatchCopy(locale), ui = mobileMatchCopy(locale), degree = degreeLabels(locale), a = cvFeatureCopy(locale)
  const c = applicationChecklistCopy(locale)
  const [open, setOpen] = useState<{ match: Match; initialSection: 'overview' | 'advisor' } | null>(null)
  const [sortMode, setSortMode] = useState<MatchSortMode>('best')
  const [internalChecklist, setInternalChecklist] = useState<PersistedChecklistState>({ selectedIds: [], checkedItems: {} })
  const [checklistOpen, setChecklistOpen] = useState(false)
  const advisor = useMatchAdvisor({ locale, confirmed, consentedExcerpt, sharedFacts, onAddFacts, persistedAdvisorCache, onAdvisorCacheChange })
  const { advisorKey, advisorCache, loadingMap, otpModalOpen, paywallState } = advisor

  const checklistState = persistedChecklist ?? internalChecklist
  const selectedIds = checklistState.selectedIds
  const checkedItems = checklistState.checkedItems

  function updateChecklist(updater: (prev: PersistedChecklistState) => PersistedChecklistState) {
    if (onChecklistChange) {
      onChecklistChange(updater)
      return
    }
    setInternalChecklist(updater)
  }

  const confirmedList = sortMatches(result.confirmedMatches ?? result.matches, sortMode)
  const verifyList = sortMatches(result.needsVerification ?? [], sortMode)
  const confirmedTotal = result.totals.confirmed ?? confirmedList.length
  const verifyTotal = result.totals.needsVerification ?? verifyList.length
  const totalNonConflicting = confirmedList.length + verifyList.length

  const curatedTop5 = curateTopFive(result, sortMode, confirmedList, verifyList)
  const top5CycleIds = new Set(curatedTop5.map(item => item.row.cycleId))
  const remainingConfirmed = confirmedList.filter(item => !top5CycleIds.has(item.row.cycleId))
  const remainingVerify = verifyList.filter(item => !top5CycleIds.has(item.row.cycleId))
  const hasPrimaryResults = curatedTop5.length > 0 || remainingConfirmed.length > 0 || remainingVerify.length > 0

  const allShownRows = new Map<string, MatchOpportunity>()
  for (const item of [...curatedTop5, ...confirmedList, ...verifyList, ...result.nearMatches]) {
    allShownRows.set(item.row.cycleId, item.row)
  }
  const activeSelectedIds = selectedIds.filter(id => allShownRows.has(id))
  const hiddenCount = selectedIds.length - activeSelectedIds.length
  const atCapacity = selectedIds.length >= MAX_CHECKLIST_SELECTED
  const selectedCycles = activeSelectedIds.map(id => allShownRows.get(id)!).filter(Boolean)

  function openResult(match: Match, initialSection: 'overview' | 'advisor') {
    trackGrowth('program_view')
    setOpen({ match, initialSection })
  }

  function toggleSelect(cycleId: string) {
    if (!atCapacity && !selectedIds.includes(cycleId)) trackGrowth('save')
    updateChecklist(prev => toggleChecklistCycle(prev, cycleId))
  }

  const labels: Record<MatchReasonKey, string> = {
    education: t.education, budget: t.budget, language: m.programs.languageFilter,
    intake: m.programs.intake, degree: a.degree, field: a.field, languageProof: r.languageProof,
  }
  const conflictingFields = [...new Set(result.nearMatches.flatMap(({ reasons }) =>
    reasons.filter(reason => reason.state === 'conflict').map(reason => reason.key)))]
  const levels = new Set([...curatedTop5, ...confirmedList, ...verifyList].map(({ row }) => row.degree?.value).filter(Boolean))
  const askDegree = Boolean(confirmed && !confirmed.degree && levels.size > 1)

  function openChecklist() {
    if (selectedCycles.length >= 2) trackGrowth('compare')
    setChecklistOpen(true)
  }

  const renderCard = (match: Match, rankPosition?: number) => <MatchCard key={match.row.cycleId} locale={locale} match={match}
    rankPosition={rankPosition}
    selected={activeSelectedIds.includes(match.row.cycleId)} disableSelect={atCapacity}
    selectedCount={selectedCycles.length} onOpenChecklist={openChecklist}
    cachedVerdict={advisorCache[advisorKey(match.row.cycleId)]?.evaluation?.fitVerdict}
    isEvaluating={Boolean(loadingMap[advisorKey(match.row.cycleId)]?.evaluating)}
    onToggleSelect={() => toggleSelect(match.row.cycleId)}
    onOpen={() => openResult(match, 'overview')}
    onOpenAdvisor={() => openResult(match, 'advisor')} />

  return <section className={styles.results} aria-labelledby="match-results">
    <div className={styles.resultHeading}>
      <h2 ref={headingRef} id="match-results" tabIndex={-1}>{ui.shortlist}</h2>
      <time dateTime={result.evaluatedOn}>{result.evaluatedOn}</time>
    </div>
    {result.evaluatedOn !== getTodayDate() && <p role="status">{m.common.stale}</p>}
    {!subject && result.totals.matching > 0 && <div className={styles.scopeResult} data-testid="match-evidence">
      <div role="status">
        <strong>{matchEvidence[locale].counts(confirmedTotal, verifyTotal)}</strong>
        {verifyTotal > 0 && <p>{matchEvidence[locale].note}</p>}
      </div>
      {!confirmedTotal && <Button variant="secondary" size="small" onClick={onReviewFilters}>{ui.reviewFilters}</Button>}
    </div>}
    {subject && <div className={styles.scopeResult} data-testid="subject-results">
      <div role="status">
        <strong>{subject.label}</strong>
        <p>{result.totals.matching
          ? `${subject.copy.counts} · ${confirmedTotal} / ${verifyTotal}`
          : subject.copy.missing}</p>
      </div>
      <Button size="small" variant="secondary" onClick={onBroaden}>{subject.copy.broaden}</Button>
    </div>}
    {(totalNonConflicting > 1 || curatedTop5.length > 1) && <div className={styles.sortBar} role="group" aria-label={r.sortLabel}>
      <span className={styles.sortLabel}>{r.sortLabel}</span>
      <div className={styles.sortPills}>
        {sortKeys.map(mode => <Button key={mode} variant={sortMode === mode ? 'primary' : 'secondary'} size="small"
          aria-pressed={sortMode === mode} onClick={() => setSortMode(mode)}>{r.sortModes[mode]}</Button>)}
      </div>
    </div>}
    {hasPrimaryResults && selectedIds.length === 0 && (
      <p className={styles.checklistHint}>{r.checklistHint}</p>
    )}
    {askDegree && <div className={styles.degreePrompt} role="group" aria-labelledby="degree-prompt">
      <div><strong id="degree-prompt">{r.degreePrompt}</strong><p>{r.degreePromptDetail}</p></div>
      <div className={styles.degreeChoices}>
        {(['bachelor', 'master', 'doctorate'] as const).map(level => <Button key={level} variant="secondary" size="small"
          onClick={() => onPickDegree(level)}>{degree[level]}</Button>)}
      </div>
    </div>}

    {!hasPrimaryResults && <div className={styles.empty}>
      {!subject && <p role="status">{t.empty}</p>}
      {conflictingFields.length > 0 && <p>{t.conflict} · {conflictingFields.map(key => labels[key]).join(' / ')}</p>}
      <Button variant="secondary" onClick={onReviewFilters}>{ui.reviewFilters}</Button>
    </div>}

    {selectedIds.length > 0 && <div className={styles.checklistDock} data-testid="checklist-bar" role="region" aria-label={c.sheetTitle}>
      <div className={styles.checklistBarCopy} aria-live="polite">
        <strong>{c.barTitle(selectedIds.length)}</strong>
        {hiddenCount > 0 && <p>{c.hiddenSelection(hiddenCount)}</p>}
      </div>
      <div className={styles.checklistBarActions}>
        {selectedCycles.length > 0 && <Button size="small" onClick={openChecklist}>
          {selectedCycles.length >= 2 ? c.openDiff : c.openSample}
        </Button>}
        <Button variant="secondary" size="small" onClick={() => updateChecklist(() => ({ selectedIds: [], checkedItems: {} }))}>{c.clearSelection}</Button>
      </div>
    </div>}

    <MatchShortlistGroups locale={locale} curatedTop5={curatedTop5} remainingConfirmed={remainingConfirmed}
      remainingVerify={remainingVerify} confirmedTotal={confirmedTotal} verifyTotal={verifyTotal} renderCard={renderCard} />

    <MatchNearMatches locale={locale} matches={result.nearMatches} defaultOpen={totalNonConflicting === 0} renderCard={renderCard} />

    {open && <MatchDetail key={open.match.row.cycleId} locale={locale} match={open.match} initialSection={open.initialSection}
      evaluatedOn={result.evaluatedOn} serviceRequestsEnabled={serviceRequestsEnabled} m4FitEnabled={m4FitEnabled} confirmed={confirmed}
      consentedExcerpt={consentedExcerpt}
      advisorState={advisorCache[advisorKey(open.match.row.cycleId)]}
      sharedFacts={sharedFacts}
      cycleLoading={loadingMap[advisorKey(open.match.row.cycleId)]}
      onRunEvaluate={id => void advisor.runEvaluate(id)}
      onCancelEvaluate={advisor.cancelEvaluate}
      onSendMessage={(id, msg, hint) => void advisor.sendMessage(id, msg, hint)}
      onDraftChange={(id, draft) => advisor.updateAdvisor(id, cur => ({ ...cur, draft }))}
      onAddFacts={advisor.handleAddFactsAndReevaluate}
      onRemoveFact={onRemoveFact}
      onClearCycleError={id => advisor.updateLoading(id, { evalError: undefined, chatError: undefined })}
      otpModalOpen={otpModalOpen}
      paywallState={paywallState}
      onOpenOtp={() => advisor.setOtpModalOpen(true)}
      onCloseOtp={() => advisor.setOtpModalOpen(false)}
      onOpenPaywall={reason => advisor.setPaywallState({ open: true, reason })}
      onClosePaywall={() => advisor.setPaywallState(prev => ({ ...prev, open: false }))}
      onConsumePendingAction={advisor.consumePendingAction}
      selected={activeSelectedIds.includes(open.match.row.cycleId)} disableSelect={atCapacity}
      onToggleSelect={() => toggleSelect(open.match.row.cycleId)} onClose={() => { advisor.closeOverlays(); setOpen(null) }} />}

    {checklistOpen && selectedCycles.length > 0 && <ApplicationChecklistSheet locale={locale} selectedCycles={selectedCycles}
      evaluatedOn={result.evaluatedOn} catalogVersion={result.catalogVersion}
      checkedItems={hiddenCount ? undefined : checkedItems}
      onToggleItem={hiddenCount ? undefined : key => updateChecklist(prev => ({
        ...prev,
        checkedItems: { ...prev.checkedItems, [key]: !prev.checkedItems[key] },
      }))}
      onClose={() => setChecklistOpen(false)} />}
  </section>
}
