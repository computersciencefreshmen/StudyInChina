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
import type {
  ProgramCycleAdvisorState,
  ProgramFitChatMessage,
  ProgramFitChatResponse,
  ProgramFitEvaluation,
  ProgramFitFactCategory,
  ProgramFitQuickPromptId,
  ProgramFitSupplementaryFact,
} from '@/lib/cv-insights-types'
import { groupRequirements } from '@/lib/match-requirements'
import {
  computeAdvisorProfileSignature,
  type PersistedChecklistState,
} from '@/lib/student-match-storage'
import { getUniversityRealityCheck } from '@/lib/data/reality-checks'
import type { PlaybookCycleExport } from '@/lib/export/playbook-export'
import {
  selectDiversePreview,
  type MatchOpportunity,
  type MatchReason,
  type MatchReasonKey,
  type MatchVerifyTag,
  type MatchWhyTag,
  type StudentProfile,
} from '@/lib/student-matching'
import { Badge, Button } from '@/components/ui'
import { ApplicationChecklistSheet } from './ApplicationChecklistSheet'
import { FavoriteButton } from './FavoriteButton'
import { InlineOtpModal } from './InlineOtpModal'
import { PaywallPricingDrawer } from './PaywallPricingDrawer'
import type { PlaybookSessionView } from './PlaybookPanel'
import { ProgramDeadlineCalendar } from './ProgramDeadlineCalendar'
import { ProgramFitAdvisor, type PaywallReasonCode, type ProgramFitErrorCode } from './ProgramFitAdvisor'
import { RealityCheckCard } from './RealityCheckCard'
import styles from './StudentMatch.module.css'

export type Match = {
  row: MatchOpportunity
  reasons: MatchReason[]
  whyTags?: MatchWhyTag[]
  verifyTags?: MatchVerifyTag[]
  isSoftFallback?: boolean
}
export type MatchResult = {
  matches: Match[]
  confirmedMatches?: Match[]
  needsVerification?: Match[]
  nearMatches: Match[]
  evaluatedOn: string
  catalogVersion?: string
  totals: { matching: number; confirmed?: number; needsVerification?: number; conflicts: number }
}

type CycleLoadingState = {
  evaluating: boolean
  chatting: boolean
  evalError?: ProgramFitErrorCode
  chatError?: ProgramFitErrorCode
}

type PendingQuotaAction =
  | { kind: 'evaluate'; cycleId: string }
  | { kind: 'chat'; cycleId: string; message: string; promptHint?: ProgramFitQuickPromptId }

type StudentSessionResponse = PlaybookSessionView & {
  available?: boolean
  siteKey?: string
}

function parseProgramFitErrorCode(status: number, rawCode?: unknown): ProgramFitErrorCode {
  if (status === 429) return 'rate_limited'
  if (status === 402 && typeof rawCode === 'string') {
    if (
      rawCode === 'otp_required'
      || rawCode === 'upgrade_required'
      || rawCode === 'playbook_slots_full'
      || rawCode === 'season_eval_cap_reached'
      || rawCode === 'clawback_suspended'
    ) {
      return rawCode
    }
    return 'upgrade_required'
  }
  return 'generic'
}

function toPlaybookCycleExport(row: MatchOpportunity): PlaybookCycleExport {
  return {
    cycleId: row.cycleId,
    university: row.university,
    name: row.name,
    round: row.round,
    closesOn: row.deadline?.value ?? null,
    deadline: row.deadline,
    tuitionCny: row.budget?.value ?? null,
    budget: row.budget,
    applicationFeeCny: row.applicationFee?.value ?? null,
    applicationFee: row.applicationFee,
    officialUrl: row.officialUrl,
    applicationUrl: row.applicationUrl,
    verifiedAt: row.verifiedAt,
  }
}

const stateIcon = { met: '✓', unknown: '?', conflict: '✕' } as const
const sortKeys: readonly MatchSortMode[] = ['best', 'rank', 'deadline', 'tuition']

function emptyAdvisorState(): ProgramCycleAdvisorState {
  return {
    evaluation: null,
    evaluationVersion: 0,
    evaluatedFactsSnapshot: [],
    messages: [],
    draft: '',
  }
}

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
  const tags = (row: MatchOpportunity) => {
    const items: Array<{ text: string; rank?: boolean }> = []
    if (row.qsRank) items.push({ text: r.qsTag(row.qsRank), rank: true })
    if (row.bestRank && (!row.qsRank || row.bestRank < row.qsRank)) {
      items.push({ text: r.bestRankTag(row.bestRank, row.bestRankSystem), rank: true })
    }
    if (row.degree?.value) items.push({ text: degree[row.degree.value as keyof typeof degree] })
    const langTag = row.track ? r.taught(languageLabel(row.track, locale))
      : row.language?.value.length === 1 ? r.taught(languageLabel(row.language.value[0], locale)) : ''
    if (langTag) items.push({ text: langTag })
    const intakeTag = row.intake ? intake(row.intake.value) : row.year
    if (intakeTag) items.push({ text: intakeTag })
    return items.filter(item => Boolean(item.text))
  }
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

function MatchCard({ locale, match, rankPosition, selected, disableSelect, cachedVerdict, isEvaluating, onToggleSelect, onOpen, onOpenAdvisor }: {
  locale: LaunchLocale
  match: Match
  rankPosition?: number
  selected: boolean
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
  return <article className={styles.matchCard} data-testid="match-card" data-verification-tier={tier} data-selected={selected ? 'true' : undefined}>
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
        {row.applicationState && <Badge tone={statusTone(row)}>{statusLabels[row.applicationState]}</Badge>}
      </div>
    </div>
    <h3 className={styles.programName}>
      <button type="button" className={styles.cardOpen} onClick={onOpen} aria-haspopup="dialog">{row.name}</button>
    </h3>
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

function MatchDetail({ locale, match, initialSection = 'overview', evaluatedOn, serviceRequestsEnabled, m4FitEnabled, confirmed, consentedExcerpt,
  advisorState, sharedFacts, cycleLoading, onRunEvaluate, onCancelEvaluate, onSendMessage,
  onDraftChange, onAddFacts, onRemoveFact, onClearCycleError,
  otpModalOpen, paywallState, onOpenOtp, onCloseOtp, onOpenPaywall, onClosePaywall, onConsumePendingAction,
  selected, disableSelect, onToggleSelect, onClose }: {
  locale: LaunchLocale; match: Match; initialSection?: 'overview' | 'advisor'; evaluatedOn: string; serviceRequestsEnabled: boolean
  m4FitEnabled: boolean; confirmed: StudentProfile | null; consentedExcerpt?: string
  advisorState?: ProgramCycleAdvisorState; sharedFacts: ProgramFitSupplementaryFact[]
  cycleLoading?: CycleLoadingState
  onRunEvaluate: (cycleId: string) => void
  onCancelEvaluate: (cycleId: string) => void
  onSendMessage: (cycleId: string, message: string, promptHint?: ProgramFitQuickPromptId) => void
  onDraftChange: (cycleId: string, draft: string) => void
  onAddFacts: (facts: Array<{ category: ProgramFitFactCategory; text: string }>, reevaluateCycleId?: string) => void
  onRemoveFact: (factId: string) => void
  onClearCycleError: (cycleId: string) => void
  otpModalOpen: boolean
  paywallState: { open: boolean; reason?: PaywallReasonCode }
  onOpenOtp: () => void
  onCloseOtp: () => void
  onOpenPaywall: (reason?: PaywallReasonCode) => void
  onClosePaywall: () => void
  onConsumePendingAction: () => PendingQuotaAction | null
  selected: boolean; disableSelect: boolean; onToggleSelect: () => void; onClose: () => void
}) {
  const { m, r, amount, tags, reasonValue } = useFormatters(locale)
  const t = studentMatchCopy(locale), evidence = matchEvidenceCopy(locale), ui = mobileMatchCopy(locale), a = cvFeatureCopy(locale)
  const c = applicationChecklistCopy(locale)
  const statusLabels = useStatusLabels(locale)
  const dialog = useRef<HTMLDialogElement>(null)
  const backdropDownRef = useRef(false)
  const [sessionState, setSessionState] = useState<StudentSessionResponse | null>(null)
  const { row, reasons } = match
  const tier = row.verificationTier ?? 'verified'
  const isVerifiedRow = tier === 'verified'
  const tierBadgeLabel = tier === 'verified'
    ? r.verificationBadges.verified
    : tier === 'partial_official'
      ? r.verificationBadges.partial
      : `${r.verificationBadges.collected}${row.evidenceLabel ? ` · ${row.evidenceLabel}` : ''}`
  const realityCheck = isVerifiedRow ? getUniversityRealityCheck(row.university) : null
  const showAdvisorSection = isVerifiedRow && (m4FitEnabled || initialSection === 'advisor' || Boolean(advisorState?.evaluation || advisorState?.messages.length))
  const advisorMounted = showAdvisorSection && Boolean(confirmed)
  const groups = groupRequirements(row.education?.value ?? [])
  const labels: Record<MatchReasonKey, string> = {
    education: t.education, budget: t.budget, language: m.programs.languageFilter,
    intake: m.programs.intake, degree: a.degree, field: a.field, languageProof: r.languageProof,
  }
  const counts = { met: 0, unknown: 0, conflict: 0 }
  for (const reason of reasons) counts[reason.state]++
  const live = evaluatedOn === getTodayDate()

  async function refreshSession(): Promise<StudentSessionResponse | null> {
    try {
      const response = await fetch('/api/student/session', { cache: 'no-store' })
      if (!response.ok) return null
      const data = await response.json() as StudentSessionResponse
      setSessionState(data)
      return data
    } catch {
      return null
    }
  }

  useEffect(() => {
    let cancelled = false
    const syncSession = () => {
      void fetch('/api/student/session', { cache: 'no-store' })
        .then(res => (res.ok ? res.json() : null))
        .then((data: StudentSessionResponse | null) => {
          if (!cancelled && data) setSessionState(data)
        })
        .catch(() => undefined)
    }
    syncSession()
    window.addEventListener('studycn:student-session-changed', syncSession)
    return () => {
      cancelled = true
      window.removeEventListener('studycn:student-session-changed', syncSession)
    }
  }, [row.cycleId])

  async function handleOtpAuthenticated() {
    onCloseOtp()
    onClearCycleError(row.cycleId)
    await refreshSession()
    const pending = onConsumePendingAction()
    if (!pending) return
    if (pending.kind === 'evaluate') {
      onRunEvaluate(pending.cycleId)
    } else {
      onSendMessage(pending.cycleId, pending.message, pending.promptHint)
    }
  }

  async function handleEntitlementChanged() {
    onClearCycleError(row.cycleId)
    await refreshSession()
  }

  useEffect(() => {
    const el = dialog.current
    if (!el) return
    if (!el.open && typeof el.showModal === 'function') el.showModal()

    let scrollFrame = 0
    if (initialSection === 'advisor') {
      scrollFrame = requestAnimationFrame(() => {
        const heading = document.getElementById('match-detail-m4')
        if (heading) {
          heading.scrollIntoView({ block: 'start' })
          heading.setAttribute('tabindex', '-1')
          heading.focus({ preventScroll: true })
        }
      })
    }

    const vv = window.visualViewport
    if (!vv) {
      return () => {
        if (scrollFrame) cancelAnimationFrame(scrollFrame)
      }
    }
    const syncViewport = () => {
      const keyboardOpen = vv.height < window.innerHeight * 0.82
      el.style.setProperty('--sheet-vvh', `${Math.round(vv.height)}px`)
      el.style.setProperty('--sheet-vvo', `${Math.round(vv.offsetTop)}px`)
      if (keyboardOpen) el.setAttribute('data-keyboard-open', 'true')
      else el.removeAttribute('data-keyboard-open')
    }
    syncViewport()
    vv.addEventListener('resize', syncViewport)
    vv.addEventListener('scroll', syncViewport)
    return () => {
      if (scrollFrame) cancelAnimationFrame(scrollFrame)
      vv.removeEventListener('resize', syncViewport)
      vv.removeEventListener('scroll', syncViewport)
    }
  }, [initialSection])

  return <dialog ref={dialog} className={styles.sheet} aria-labelledby="match-detail-title" onClose={onClose}
    onPointerDown={event => { backdropDownRef.current = event.target === event.currentTarget }}
    onClick={event => {
      if (backdropDownRef.current && event.target === event.currentTarget) event.currentTarget.close()
      backdropDownRef.current = false
    }}>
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
          <Badge tone={tier === 'verified' ? 'jade' : tier === 'partial_official' ? 'gold' : 'neutral'} data-verification-tier={tier}>
            {tierBadgeLabel}
          </Badge>
          {row.applicationState && <Badge tone={statusTone(row)}>{statusLabels[row.applicationState]}</Badge>}
          <ul className={styles.tags}>
            {tags(row).map(tag => <li key={tag.text} data-rank={tag.rank ? 'true' : undefined}>{tag.text}</li>)}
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

        {!isVerifiedRow && (
          <section className={styles.sheetSection} data-testid="unverified-match-notice">
            <p className="notice">{r.unverifiedAiNote}</p>
            <div className={styles.actions}>
              <Link className="text-link" href={`/${locale}/programs/${encodeURIComponent(row.slug)}`}>
                {r.fullPage} →
              </Link>
              {row.sourceUrl && /^https:\/\//.test(row.sourceUrl) && (
                <a className="text-link" href={row.sourceUrl} target="_blank" rel="noopener noreferrer">
                  {r.externalSourceLink} ↗
                </a>
              )}
            </div>
          </section>
        )}

        {showAdvisorSection && (
          confirmed ? (
            <ProgramFitAdvisor
              locale={locale}
              cycleId={row.cycleId}
              cycle={toPlaybookCycleExport(row)}
              profile={confirmed}
              consentedExcerpt={consentedExcerpt}
              evaluatedOn={evaluatedOn}
              realityCheck={realityCheck}
              advisorState={advisorState}
              sharedFacts={sharedFacts}
              evaluating={Boolean(cycleLoading?.evaluating)}
              chatting={Boolean(cycleLoading?.chatting)}
              evalError={cycleLoading?.evalError}
              chatError={cycleLoading?.chatError}
              session={sessionState}
              otpModalOpen={otpModalOpen}
              paywallOpen={paywallState.open}
              paywallReason={paywallState.reason}
              onRunEvaluate={onRunEvaluate}
              onCancelEvaluate={onCancelEvaluate}
              onSendMessage={onSendMessage}
              onDraftChange={onDraftChange}
              onAddFacts={onAddFacts}
              onRemoveFact={onRemoveFact}
              onOpenOtp={onOpenOtp}
              onCloseOtp={onCloseOtp}
              onOtpAuthenticated={handleOtpAuthenticated}
              onOpenPaywall={onOpenPaywall}
              onClosePaywall={onClosePaywall}
              onEntitlementChanged={handleEntitlementChanged}
            />
          ) : (
            <section className={styles.sheetSection} aria-labelledby="match-detail-m4">
              <h3 id="match-detail-m4">{r.m4FitHeading}</h3>
              <p className={styles.sheetNote}>{r.m4FitError}</p>
            </section>
          )
        )}

        {realityCheck && (
          <RealityCheckCard
            locale={locale}
            summary={realityCheck}
            isTier2Unlocked={sessionState?.tier === 'tier2_season' && sessionState?.status === 'active'}
            activeCycleId={row.cycleId}
            onOpenPaywall={() => onOpenPaywall('upgrade_required')}
          />
        )}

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

        {!advisorMounted && (
          <>
            <InlineOtpModal
              open={otpModalOpen}
              locale={locale}
              siteKey={sessionState?.siteKey}
              cycleIds={[row.cycleId]}
              onClose={() => onCloseOtp()}
              onAuthenticated={handleOtpAuthenticated}
            />
            <PaywallPricingDrawer
              open={paywallState.open}
              locale={locale}
              activeCycleId={row.cycleId}
              reasonCode={paywallState.reason}
              onClose={onClosePaywall}
              onRequireOtp={() => {
                onClosePaywall()
                onOpenOtp()
              }}
              onEntitlementChanged={handleEntitlementChanged}
            />
          </>
        )}
      </div>
    </div>
  </dialog>
}

export function MatchResults({ locale, result, confirmed, headingRef, serviceRequestsEnabled = true, m4FitEnabled = false,
  consentedExcerpt, sharedFacts, persistedChecklist, onChecklistChange, persistedAdvisorCache, onAdvisorCacheChange,
  onAddFacts, onRemoveFact, onReviewFilters, onPickDegree }: {
  locale: LaunchLocale; result: MatchResult; confirmed: StudentProfile | null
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
  const [expandConfirmed, setExpandConfirmed] = useState(false)
  const [expandVerify, setExpandVerify] = useState(false)
  const [internalChecklist, setInternalChecklist] = useState<PersistedChecklistState>({ selectedIds: [], checkedItems: {} })
  const [checklistOpen, setChecklistOpen] = useState(false)
  const [internalAdvisorCache, setInternalAdvisorCache] = useState<Record<string, ProgramCycleAdvisorState>>({})
  const [loadingMap, setLoadingMap] = useState<Record<string, CycleLoadingState>>({})
  const [otpModalOpen, setOtpModalOpen] = useState(false)
  const [paywallState, setPaywallState] = useState<{ open: boolean; reason?: PaywallReasonCode }>({ open: false })
  const pendingActionRef = useRef<PendingQuotaAction | null>(null)
  const evalControllers = useRef<Map<string, AbortController>>(new Map())

  function handleQuotaBlocked(errCode: ProgramFitErrorCode, pending: PendingQuotaAction) {
    pendingActionRef.current = pending
    if (errCode === 'otp_required') {
      setOtpModalOpen(true)
      return
    }
    if (
      errCode === 'upgrade_required'
      || errCode === 'playbook_slots_full'
      || errCode === 'season_eval_cap_reached'
      || errCode === 'clawback_suspended'
    ) {
      setPaywallState({ open: true, reason: errCode })
    }
  }
  const chatControllers = useRef<Map<string, AbortController>>(new Map())
  const confirmedKey = confirmed ? JSON.stringify(confirmed) : ''
  const advisorKey = (cycleId: string) => cycleId

  const checklistState = persistedChecklist ?? internalChecklist
  const selectedIds = checklistState.selectedIds
  const checkedItems = checklistState.checkedItems
  const advisorCache = persistedAdvisorCache ?? internalAdvisorCache

  function updateChecklist(updater: (prev: PersistedChecklistState) => PersistedChecklistState) {
    if (onChecklistChange) {
      onChecklistChange(updater)
      return
    }
    setInternalChecklist(updater)
  }

  useEffect(() => {
    const evals = evalControllers.current
    const chats = chatControllers.current
    return () => {
      evals.forEach(controller => controller.abort())
      chats.forEach(controller => controller.abort())
    }
  }, [confirmedKey])

  function updateLoading(cycleId: string, patch: Partial<CycleLoadingState>, key = advisorKey(cycleId)) {
    setLoadingMap(prev => ({
      ...prev,
      [key]: { ...(prev[key] ?? { evaluating: false, chatting: false }), ...patch },
    }))
  }

  function updateAdvisor(cycleId: string, updater: (prev: ProgramCycleAdvisorState) => ProgramCycleAdvisorState, key = advisorKey(cycleId)) {
    if (onAdvisorCacheChange) {
      onAdvisorCacheChange(prev => ({
        ...prev,
        [key]: updater(prev[key] ?? emptyAdvisorState()),
      }))
      return
    }
    setInternalAdvisorCache(prev => ({
      ...prev,
      [key]: updater(prev[key] ?? emptyAdvisorState()),
    }))
  }

  function cancelEvaluate(cycleId: string) {
    const key = advisorKey(cycleId)
    evalControllers.current.get(key)?.abort()
    evalControllers.current.delete(key)
    updateLoading(cycleId, { evaluating: false }, key)
  }

  async function runEvaluate(cycleId: string, factsOverride?: ProgramFitSupplementaryFact[]) {
    if (!confirmed) return
    const key = advisorKey(cycleId)
    evalControllers.current.get(key)?.abort()
    const controller = new AbortController()
    evalControllers.current.set(key, controller)
    updateLoading(cycleId, { evaluating: true, evalError: undefined }, key)

    const activeFacts = factsOverride ?? sharedFacts
    const supplementaryNotes = activeFacts.map(fact => fact.text).slice(0, 6)
    const profileSignature = computeAdvisorProfileSignature(confirmed)
    try {
      const response = await fetch('/api/cv-program-fit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          action: 'evaluate',
          locale,
          cycleId,
          consent: true,
          profile: confirmed,
          ...(consentedExcerpt ? { excerpt: consentedExcerpt.slice(0, 1_400) } : {}),
          ...(supplementaryNotes.length ? { supplementaryNotes } : {}),
        }),
      })
      if (!response.ok) {
        if (!controller.signal.aborted) {
          const errorBody = await response.json().catch(() => ({})) as { code?: unknown; error?: unknown }
          const errCode = parseProgramFitErrorCode(response.status, errorBody.code ?? errorBody.error)
          updateLoading(cycleId, { evalError: errCode }, key)
          if (response.status === 402) {
            handleQuotaBlocked(errCode, { kind: 'evaluate', cycleId })
          }
        }
        return
      }
      const data = await response.json() as { evaluation: ProgramFitEvaluation }
      if (!controller.signal.aborted) {
        updateAdvisor(cycleId, cur => {
          const hadPrior = Boolean(cur.evaluation)
          const milestone: ProgramFitChatMessage[] = hadPrior
            ? [{ id: `reeval-${Date.now()}`, role: 'assistant', content: r.m4FitReevaluatedNote, createdAt: Date.now(), kind: 'reevaluated' }]
            : []
          return {
            ...cur,
            evaluation: data.evaluation,
            evaluationVersion: (cur.evaluationVersion ?? 0) + 1,
            evaluatedFactsSnapshot: supplementaryNotes,
            evaluatedProfileSignature: profileSignature,
            messages: [...cur.messages, ...milestone],
          }
        }, key)
      }
    } catch {
      if (!controller.signal.aborted) updateLoading(cycleId, { evalError: 'generic' }, key)
    } finally {
      if (evalControllers.current.get(key) === controller) {
        evalControllers.current.delete(key)
        updateLoading(cycleId, { evaluating: false }, key)
      }
    }
  }

  async function sendMessage(cycleId: string, message: string, promptHint?: ProgramFitQuickPromptId) {
    if (!confirmed) return
    const clean = message.trim().slice(0, 400)
    if (!clean) return
    const key = advisorKey(cycleId)

    chatControllers.current.get(key)?.abort()
    const controller = new AbortController()
    chatControllers.current.set(key, controller)
    updateLoading(cycleId, { chatting: true, chatError: undefined }, key)

    const currentState = advisorCache[key] ?? emptyAdvisorState()
    const history = currentState.messages
      .filter(msg => msg.kind !== 'reevaluated')
      .slice(-6)
      .map(msg => ({ role: msg.role, content: msg.content.slice(0, 360) }))
    const userMessage: ProgramFitChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: clean,
      createdAt: Date.now(),
    }
    updateAdvisor(cycleId, cur => ({
      ...cur,
      draft: '',
      messages: [...cur.messages, userMessage],
    }), key)

    const supplementaryNotes = sharedFacts.map(fact => fact.text).slice(0, 6)
    const priorEvaluation = currentState.evaluation
      ? {
          fitVerdict: currentState.evaluation.fitVerdict,
          headline: currentState.evaluation.headline.slice(0, 260),
          risks: currentState.evaluation.risks.slice(0, 4),
        }
      : undefined

    try {
      const response = await fetch('/api/cv-program-fit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          action: 'chat',
          locale,
          cycleId,
          consent: true,
          profile: confirmed,
          ...(consentedExcerpt ? { excerpt: consentedExcerpt.slice(0, 1_000) } : {}),
          ...(supplementaryNotes.length ? { supplementaryNotes } : {}),
          ...(priorEvaluation ? { priorEvaluation } : {}),
          history,
          message: clean,
          ...(promptHint ? { promptHint } : {}),
        }),
      })
      if (!response.ok) {
        if (!controller.signal.aborted) {
          const errorBody = await response.json().catch(() => ({})) as { code?: unknown; error?: unknown }
          const errCode = parseProgramFitErrorCode(response.status, errorBody.code ?? errorBody.error)
          updateLoading(cycleId, { chatError: errCode }, key)
          updateAdvisor(cycleId, cur => ({
            ...cur,
            draft: cur.draft || clean,
            messages: cur.messages.filter(msg => msg.id !== userMessage.id),
          }), key)
          if (response.status === 402) {
            handleQuotaBlocked(errCode, { kind: 'chat', cycleId, message: clean, promptHint })
          }
        }
        return
      }
      const data = await response.json() as { chat: ProgramFitChatResponse }
      if (!controller.signal.aborted) {
        const replyMsg: ProgramFitChatMessage = {
          id: `assistant-${Date.now()}`,
          role: 'assistant',
          content: data.chat.reply,
          createdAt: Date.now(),
          groundedIn: data.chat.groundedIn,
          unconfirmedNote: data.chat.unconfirmedNote,
          detectedFacts: data.chat.detectedFacts,
          suggestReevaluate: data.chat.suggestReevaluate,
        }
        updateAdvisor(cycleId, cur => ({
          ...cur,
          messages: [...cur.messages, replyMsg],
        }), key)
      }
    } catch {
      if (!controller.signal.aborted) {
        updateLoading(cycleId, { chatError: 'generic' }, key)
        updateAdvisor(cycleId, cur => ({
          ...cur,
          draft: cur.draft || clean,
          messages: cur.messages.filter(msg => msg.id !== userMessage.id),
        }), key)
      }
    } finally {
      if (chatControllers.current.get(key) === controller) {
        chatControllers.current.delete(key)
        updateLoading(cycleId, { chatting: false }, key)
      }
    }
  }

  function handleAddFactsAndReevaluate(facts: Array<{ category: ProgramFitFactCategory; text: string }>, reevaluateCycleId?: string) {
    const updatedFacts = onAddFacts(facts)
    if (reevaluateCycleId) void runEvaluate(reevaluateCycleId, updatedFacts)
  }

  const confirmedList = sortMatches(result.confirmedMatches ?? result.matches, sortMode)
  const verifyList = sortMatches(result.needsVerification ?? [], sortMode)
  const confirmedTotal = result.totals.confirmed ?? confirmedList.length
  const verifyTotal = result.totals.needsVerification ?? verifyList.length
  const totalNonConflicting = confirmedList.length + verifyList.length

  const curatedTop5: Match[] = (() => {
    if (sortMode === 'best') {
      if (result.matches.length > 0) return result.matches.slice(0, 5)
      return selectDiversePreview([...confirmedList, ...verifyList], 5, 1)
    }
    const mergedByCycle = new Map<string, Match>()
    for (const item of [...confirmedList, ...verifyList, ...result.matches]) {
      if (!mergedByCycle.has(item.row.cycleId)) mergedByCycle.set(item.row.cycleId, item)
    }
    const sortedPool = sortMatches([...mergedByCycle.values()], sortMode)
    const diverse = selectDiversePreview(sortedPool, 5, 1)
    if (diverse.length < 5) {
      const seen = new Set(diverse.map(item => item.row.cycleId))
      for (const item of sortedPool) {
        if (diverse.length >= 5) break
        if (!seen.has(item.row.cycleId)) {
          seen.add(item.row.cycleId)
          diverse.push(item)
        }
      }
    }
    return diverse
  })()

  const top5CycleIds = new Set(curatedTop5.map(item => item.row.cycleId))
  const remainingConfirmed = confirmedList.filter(item => !top5CycleIds.has(item.row.cycleId))
  const remainingVerify = verifyList.filter(item => !top5CycleIds.has(item.row.cycleId))
  const hasPrimaryResults = curatedTop5.length > 0 || remainingConfirmed.length > 0 || remainingVerify.length > 0

  const allShownRows = new Map<string, MatchOpportunity>()
  for (const item of [...curatedTop5, ...confirmedList, ...verifyList, ...result.nearMatches]) {
    allShownRows.set(item.row.cycleId, item.row)
  }
  const activeSelectedIds = selectedIds.filter(id => allShownRows.has(id))
  const selectedCycles = activeSelectedIds.map(id => allShownRows.get(id)!).filter(Boolean)

  function toggleSelect(cycleId: string) {
    updateChecklist(prev => {
      const valid = prev.selectedIds.filter(id => allShownRows.has(id))
      const nextIds = valid.includes(cycleId)
        ? valid.filter(id => id !== cycleId)
        : valid.length >= 4
          ? valid
          : [...valid, cycleId]
      return { ...prev, selectedIds: nextIds }
    })
  }

  const labels: Record<MatchReasonKey, string> = {
    education: t.education, budget: t.budget, language: m.programs.languageFilter,
    intake: m.programs.intake, degree: a.degree, field: a.field, languageProof: r.languageProof,
  }
  const conflictingFields = [...new Set(result.nearMatches.flatMap(({ reasons }) =>
    reasons.filter(reason => reason.state === 'conflict').map(reason => reason.key)))]
  const levels = new Set([...curatedTop5, ...confirmedList, ...verifyList].map(({ row }) => row.degree?.value).filter(Boolean))
  const askDegree = Boolean(confirmed && !confirmed.degree && levels.size > 1)

  const confirmedSchools = new Set(remainingConfirmed.map(item => item.row.university))
  const verifySchools = new Set(remainingVerify.map(item => item.row.university))

  const visibleConfirmed = expandConfirmed
    ? remainingConfirmed
    : confirmedSchools.size > 1
      ? selectDiversePreview(remainingConfirmed, 5, 2)
      : remainingConfirmed.slice(0, 5)
  const visibleVerify = expandVerify
    ? remainingVerify
    : verifySchools.size > 1
      ? selectDiversePreview(remainingVerify, 5, 2)
      : remainingVerify.slice(0, 5)

  return <section className={styles.results} aria-labelledby="match-results">
    <div className={styles.resultHeading}>
      <h2 ref={headingRef} id="match-results" tabIndex={-1}>{ui.shortlist}</h2>
      <time dateTime={result.evaluatedOn}>{result.evaluatedOn}</time>
    </div>
    {result.evaluatedOn !== getTodayDate() && <p role="status">{m.common.stale}</p>}
    {(totalNonConflicting > 1 || curatedTop5.length > 1) && <div className={styles.sortBar} role="group" aria-label={r.sortLabel}>
      <span className={styles.sortLabel}>{r.sortLabel}</span>
      <div className={styles.sortPills}>
        {sortKeys.map(mode => <Button key={mode} variant={sortMode === mode ? 'primary' : 'secondary'} size="small"
          aria-pressed={sortMode === mode} onClick={() => setSortMode(mode)}>{r.sortModes[mode]}</Button>)}
      </div>
    </div>}
    {hasPrimaryResults && selectedCycles.length === 0 && (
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
      <p role="status">{t.empty}</p>
      {conflictingFields.length > 0 && <ul>{conflictingFields.map(key => <li key={key}>{labels[key]}</li>)}</ul>}
      <Button variant="secondary" onClick={onReviewFilters}>{ui.reviewFilters}</Button>
    </div>}

    {hasPrimaryResults && <div className={styles.groups} data-testid="shortlist-cards">
      {curatedTop5.length > 0 && <div className={styles.groupBlock} data-group="top5" data-testid="top5-shortlist">
        <div className={styles.groupHeading}>
          <h3>{r.topFiveHeading}</h3>
          <p>{r.topFiveHint}</p>
        </div>
        <div className={styles.cards}>
          {curatedTop5.map((match, index) => <MatchCard key={match.row.cycleId} locale={locale} match={match}
            rankPosition={index + 1}
            selected={activeSelectedIds.includes(match.row.cycleId)} disableSelect={activeSelectedIds.length >= 4}
            cachedVerdict={advisorCache[advisorKey(match.row.cycleId)]?.evaluation?.fitVerdict}
            isEvaluating={Boolean(loadingMap[advisorKey(match.row.cycleId)]?.evaluating)}
            onToggleSelect={() => toggleSelect(match.row.cycleId)}
            onOpen={() => setOpen({ match, initialSection: 'overview' })}
            onOpenAdvisor={() => setOpen({ match, initialSection: 'advisor' })} />)}
        </div>
      </div>}

      {remainingConfirmed.length > 0 && <div className={styles.groupBlock} data-group="confirmed">
        <div className={styles.groupHeading}>
          <h3>{curatedTop5.length > 0 ? r.moreConfirmedHeading(remainingConfirmed.length) : r.confirmedHeading(confirmedTotal)}</h3>
        </div>
        <div className={styles.cards}>
          {visibleConfirmed.map(match => <MatchCard key={match.row.cycleId} locale={locale} match={match}
            selected={activeSelectedIds.includes(match.row.cycleId)} disableSelect={activeSelectedIds.length >= 4}
            cachedVerdict={advisorCache[advisorKey(match.row.cycleId)]?.evaluation?.fitVerdict}
            isEvaluating={Boolean(loadingMap[advisorKey(match.row.cycleId)]?.evaluating)}
            onToggleSelect={() => toggleSelect(match.row.cycleId)}
            onOpen={() => setOpen({ match, initialSection: 'overview' })}
            onOpenAdvisor={() => setOpen({ match, initialSection: 'advisor' })} />)}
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
          {visibleVerify.map(match => <MatchCard key={match.row.cycleId} locale={locale} match={match}
            selected={activeSelectedIds.includes(match.row.cycleId)} disableSelect={activeSelectedIds.length >= 4}
            cachedVerdict={advisorCache[advisorKey(match.row.cycleId)]?.evaluation?.fitVerdict}
            isEvaluating={Boolean(loadingMap[advisorKey(match.row.cycleId)]?.evaluating)}
            onToggleSelect={() => toggleSelect(match.row.cycleId)}
            onOpen={() => setOpen({ match, initialSection: 'overview' })}
            onOpenAdvisor={() => setOpen({ match, initialSection: 'advisor' })} />)}
        </div>
        {(expandVerify || visibleVerify.length < remainingVerify.length) && <Button variant="secondary" size="small" aria-expanded={expandVerify}
          onClick={() => setExpandVerify(v => !v)}>
          {expandVerify ? r.showFirstFive : r.showAll(remainingVerify.length)}
        </Button>}
      </div>}
    </div>}

    {result.nearMatches.length > 0 && <details className={styles.alternatives} open={totalNonConflicting === 0 || undefined}>
      <summary>{ui.nearMatches}</summary>
      <p>{ui.nearMatchHint}</p>
      <div className={styles.cards}>
        {result.nearMatches.map(match => <MatchCard key={match.row.cycleId} locale={locale} match={match}
          selected={activeSelectedIds.includes(match.row.cycleId)} disableSelect={activeSelectedIds.length >= 4}
          cachedVerdict={advisorCache[advisorKey(match.row.cycleId)]?.evaluation?.fitVerdict}
          isEvaluating={Boolean(loadingMap[advisorKey(match.row.cycleId)]?.evaluating)}
          onToggleSelect={() => toggleSelect(match.row.cycleId)}
          onOpen={() => setOpen({ match, initialSection: 'overview' })}
          onOpenAdvisor={() => setOpen({ match, initialSection: 'advisor' })} />)}
      </div>
    </details>}

    {selectedCycles.length > 0 && <div className={styles.checklistDock} data-testid="checklist-bar" role="region" aria-label={c.sheetTitle}>
      <div className={styles.checklistBarCopy}>
        <strong>{c.barTitle(selectedCycles.length)}</strong>
        <p>{selectedCycles.length === 1 ? c.barHintOne : selectedCycles.map(row => `${row.university} · ${row.name}`).join(' / ')}</p>
      </div>
      <div className={styles.checklistBarActions}>
        <Button size="small" onClick={() => setChecklistOpen(true)}>
          {selectedCycles.length >= 2 ? c.openDiff : c.openSample}
        </Button>
        <Button variant="secondary" size="small" onClick={() => updateChecklist(prev => ({ ...prev, selectedIds: [] }))}>{c.clearSelection}</Button>
      </div>
    </div>}

    {open && <MatchDetail key={open.match.row.cycleId} locale={locale} match={open.match} initialSection={open.initialSection}
      evaluatedOn={result.evaluatedOn} serviceRequestsEnabled={serviceRequestsEnabled} m4FitEnabled={m4FitEnabled} confirmed={confirmed}
      consentedExcerpt={consentedExcerpt}
      advisorState={advisorCache[advisorKey(open.match.row.cycleId)]}
      sharedFacts={sharedFacts}
      cycleLoading={loadingMap[advisorKey(open.match.row.cycleId)]}
      onRunEvaluate={id => void runEvaluate(id)}
      onCancelEvaluate={cancelEvaluate}
      onSendMessage={(id, msg, hint) => void sendMessage(id, msg, hint)}
      onDraftChange={(id, draft) => updateAdvisor(id, cur => ({ ...cur, draft }))}
      onAddFacts={handleAddFactsAndReevaluate}
      onRemoveFact={onRemoveFact}
      onClearCycleError={id => updateLoading(id, { evalError: undefined, chatError: undefined })}
      otpModalOpen={otpModalOpen}
      paywallState={paywallState}
      onOpenOtp={() => setOtpModalOpen(true)}
      onCloseOtp={() => setOtpModalOpen(false)}
      onOpenPaywall={reason => setPaywallState({ open: true, reason })}
      onClosePaywall={() => setPaywallState(prev => ({ ...prev, open: false }))}
      onConsumePendingAction={() => {
        const pending = pendingActionRef.current
        pendingActionRef.current = null
        return pending
      }}
      selected={activeSelectedIds.includes(open.match.row.cycleId)} disableSelect={activeSelectedIds.length >= 4}
      onToggleSelect={() => toggleSelect(open.match.row.cycleId)} onClose={() => { setOtpModalOpen(false); setPaywallState({ open: false }); setOpen(null) }} />}

    {checklistOpen && selectedCycles.length > 0 && <ApplicationChecklistSheet locale={locale} selectedCycles={selectedCycles}
      evaluatedOn={result.evaluatedOn} catalogVersion={result.catalogVersion}
      checkedItems={checkedItems}
      onToggleItem={key => updateChecklist(prev => ({
        ...prev,
        checkedItems: { ...prev.checkedItems, [key]: !prev.checkedItems[key] },
      }))}
      onClose={() => setChecklistOpen(false)} />}
  </section>
}
