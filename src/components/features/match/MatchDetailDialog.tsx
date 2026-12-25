import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import type { LaunchLocale } from '@/i18n/config'
import { applicationChecklistCopy } from '@/i18n/application-checklist'
import { cvFeatureCopy, matchEvidenceCopy, mobileMatchCopy, studentMatchCopy } from '@/i18n/student-match'
import { consultationLabels, programConsultationHref } from '@/i18n/program-consultation'
import { getTodayDate } from '@/lib/data/freshness'
import { humanRound } from '@/lib/data/labels'
import type {
  ProgramCycleAdvisorState,
  ProgramFitFactCategory,
  ProgramFitQuickPromptId,
  ProgramFitSupplementaryFact,
} from '@/lib/cv-insights-types'
import { groupRequirements } from '@/lib/match-requirements'
import { getUniversityRealityCheck } from '@/lib/data/reality-checks'
import type { MatchReasonKey, StudentProfile } from '@/lib/student-matching'
import { Badge, Button } from '@/components/ui'
import { FavoriteButton } from '../FavoriteButton'
import { InlineOtpModal } from '../InlineOtpModal'
import { PaywallPricingDrawer } from '../PaywallPricingDrawer'
import { ProgramDeadlineCalendar } from '../ProgramDeadlineCalendar'
import { ProgramFitAdvisor, type PaywallReasonCode } from '../ProgramFitAdvisor'
import { RealityCheckCard } from '../RealityCheckCard'
import styles from '../StudentMatch.module.css'
import {
  stateIcon,
  statusTone,
  toPlaybookCycleExport,
  useFormatters,
  useStatusLabels,
  type CycleLoadingState,
  type Match,
  type PendingQuotaAction,
  type StudentSessionResponse,
} from './match-results-utils'

export function MatchDetail({ locale, match, initialSection = 'overview', evaluatedOn, serviceRequestsEnabled, m4FitEnabled, confirmed, consentedExcerpt,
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
  const evidenceLinkLabel = tier === 'collected_third_party'
    ? row.evidenceLabel || r.externalSourceLink : m.common.officialSource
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
          {row.faculty && <div className={styles.cellSub}>{row.faculty}</div>}
        </div>
        <button type="button" className={styles.sheetClose} onClick={() => dialog.current?.close()} aria-label={r.close}>×</button>
      </header>
      <div className={styles.sheetBody}>
        <div className={styles.sheetMeta}>
          <Badge tone={tier === 'verified' ? 'jade' : tier === 'partial_official' ? 'gold' : 'neutral'} data-verification-tier={tier}>
            {tierBadgeLabel}
          </Badge>
          {isVerifiedRow && !row.needsRefresh && row.applicationState && <Badge tone={statusTone(row)}>{statusLabels[row.applicationState]}</Badge>}
          <ul className={styles.tags}>
            {tags(row).map(tag => <li key={tag.text} data-rank={tag.rank ? 'true' : undefined}>{tag.text}</li>)}
          </ul>
        </div>
        {(row.budget || row.tuitionNote || row.duration || row.deadline || row.round) && <dl className={styles.facts}>
          {row.tuitionNote && <div><dt>{c.colTuition}</dt><dd><a href={row.tuitionNote.url} target="_blank" rel="noreferrer">{row.tuitionNote.value} ↗</a></dd></div>}
          {row.budget && <div><dt>{ui.annualTuition}</dt><dd>{amount.format(row.budget.value)}</dd></div>}
          {row.duration && <div><dt>{m.common.duration}</dt><dd>{row.duration.value}</dd></div>}
          {row.deadline && <div><dt>{m.common.deadline}</dt><dd><time dateTime={row.deadline.value}>{row.deadline.value}</time></dd></div>}
          {row.round && <div><dt>{r.round}</dt><dd>{humanRound(row.round, locale)}</dd></div>}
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
              {reason.url && <a href={reason.url} target="_blank" rel="noreferrer">{evidenceLinkLabel} ↗</a>}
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
            {row.education?.url && <a className={styles.sourceLink} href={row.education.url} target="_blank" rel="noreferrer">{evidenceLinkLabel} ↗</a>}
          </> : <p className={styles.sheetNote}>{r.noRequirements}</p>}
        </section>

        {row.languageConditions && row.languageConditions.value.length > 0 && <section className={styles.sheetSection} aria-labelledby="match-detail-language">
          <h3 id="match-detail-language">{r.languageProof}</h3>
          <ul className={styles.plainList}>{row.languageConditions.value.map((item, index) => <li key={index}>{item}</li>)}</ul>
          <p className={styles.sheetNote}>{evidence.languageNote}</p>
          <a className={styles.sourceLink} href={row.languageConditions.url} target="_blank" rel="noreferrer">{evidenceLinkLabel} ↗</a>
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
            {isVerifiedRow && !row.needsRefresh && <ProgramDeadlineCalendar locale={locale} row={row} evaluatedOn={evaluatedOn} />}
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
