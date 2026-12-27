'use client'

import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react'
import type { LaunchLocale } from '@/i18n/config'
import { getBillingPlaybookCopy } from '@/i18n/billing-playbook'
import { matchResultsCopy } from '@/i18n/match-results'
import type {
  ProgramCycleAdvisorState,
  ProgramFitFactCategory,
  ProgramFitQuickPromptId,
  ProgramFitSupplementaryFact,
} from '@/lib/cv-insights-types'
import { stripCvContacts } from '@/lib/cv-profile'
import type { RealityCheckSummary } from '@/lib/data/types'
import type { PlaybookCycleExport } from '@/lib/export/playbook-export'
import type { StudentProfile } from '@/lib/student-matching'
import { Button } from '@/components/ui'
import { InlineOtpModal } from './InlineOtpModal'
import { PaywallPricingDrawer } from './PaywallPricingDrawer'
import { useInquiryOnly } from './PlanAvailability'
import { matchEvidence } from '@/i18n/match-evidence'
import { PlaybookPanel, type PlaybookSessionView } from './PlaybookPanel'
import styles from './StudentMatch.module.css'

export type ProgramFitErrorCode =
  | 'generic'
  | 'rate_limited'
  | 'otp_required'
  | 'upgrade_required'
  | 'playbook_slots_full'
  | 'season_eval_cap_reached'
  | 'clawback_suspended'

export type PaywallReasonCode =
  | 'upgrade_required'
  | 'playbook_slots_full'
  | 'season_eval_cap_reached'
  | 'clawback_suspended'

const NOTE_CATEGORIES: readonly ProgramFitFactCategory[] = ['other', 'passport', 'scores', 'budget', 'timeline']

function resolveQuotaErrorText(
  code: ProgramFitErrorCode | undefined,
  kind: 'evaluate' | 'chat',
  locale: LaunchLocale,
): string | null {
  if (!code) return null
  const r = matchResultsCopy(locale)
  const bp = getBillingPlaybookCopy(locale)
  if (code === 'rate_limited') return kind === 'evaluate' ? r.m4FitRateLimited : r.m4ChatRateLimited
  if (code === 'otp_required') return bp.quotaErrors.otpRequired
  if (code === 'upgrade_required') return bp.quotaErrors.upgradeRequired
  if (code === 'playbook_slots_full') return bp.quotaErrors.playbookSlotsFull
  if (code === 'season_eval_cap_reached') return bp.quotaErrors.seasonEvalCapReached
  if (code === 'clawback_suspended') return bp.quotaErrors.clawbackSuspended
  return kind === 'evaluate' ? r.m4FitError : r.m4ChatError
}

function isPaywallCode(code?: ProgramFitErrorCode): code is PaywallReasonCode {
  return code === 'upgrade_required'
    || code === 'playbook_slots_full'
    || code === 'season_eval_cap_reached'
    || code === 'clawback_suspended'
}

export function ProgramFitAdvisor({
  locale,
  cycleId,
  cycle,
  profile,
  consentedExcerpt,
  evaluatedOn,
  realityCheck,
  advisorState,
  sharedFacts,
  evaluating,
  chatting,
  evalError,
  chatError,
  session,
  otpModalOpen = false,
  paywallOpen = false,
  paywallReason,
  onRunEvaluate,
  onCancelEvaluate,
  onSendMessage,
  onDraftChange,
  onAddFacts,
  onRemoveFact,
  onOpenOtp,
  onCloseOtp,
  onOtpAuthenticated,
  onOpenPaywall,
  onClosePaywall,
  onEntitlementChanged,
}: {
  locale: LaunchLocale
  cycleId: string
  cycle?: PlaybookCycleExport
  profile?: StudentProfile
  consentedExcerpt?: string
  evaluatedOn?: string
  realityCheck?: RealityCheckSummary | null
  advisorState?: ProgramCycleAdvisorState
  sharedFacts: ProgramFitSupplementaryFact[]
  evaluating: boolean
  chatting: boolean
  evalError?: ProgramFitErrorCode
  chatError?: ProgramFitErrorCode
  session?: (PlaybookSessionView & { siteKey?: string }) | null
  otpModalOpen?: boolean
  paywallOpen?: boolean
  paywallReason?: PaywallReasonCode
  onRunEvaluate: (cycleId: string) => void
  onCancelEvaluate: (cycleId: string) => void
  onSendMessage: (cycleId: string, message: string, promptHint?: ProgramFitQuickPromptId) => void
  onDraftChange: (cycleId: string, draft: string) => void
  onAddFacts: (facts: Array<{ category: ProgramFitSupplementaryFact['category']; text: string }>, reevaluateCycleId?: string) => void
  onRemoveFact: (factId: string) => void
  onOpenOtp?: () => void
  onCloseOtp?: () => void
  onOtpAuthenticated?: () => void | Promise<void>
  onOpenPaywall?: (reason?: PaywallReasonCode) => void
  onClosePaywall?: () => void
  onEntitlementChanged?: () => void | Promise<void>
}) {
  const r = matchResultsCopy(locale)
  const bp = getBillingPlaybookCopy(locale)
  const inquiryOnly = useInquiryOnly()
  const [activeHint, setActiveHint] = useState<ProgramFitQuickPromptId | undefined>(undefined)
  const [noteCategory, setNoteCategory] = useState<ProgramFitFactCategory>('other')
  const [noteText, setNoteText] = useState('')
  const composerRef = useRef<HTMLTextAreaElement>(null)
  const threadEndRef = useRef<HTMLDivElement>(null)

  const atFactsLimit = sharedFacts.length >= 6

  const evaluation = advisorState?.evaluation ?? null
  const messages = advisorState?.messages ?? []
  const draft = advisorState?.draft ?? ''
  const version = advisorState?.evaluationVersion ?? 0
  const currentSnapshot = sharedFacts.map(fact => fact.text)
  const factsChanged = Boolean(
    evaluation && JSON.stringify(currentSnapshot) !== JSON.stringify(advisorState?.evaluatedFactsSnapshot ?? []),
  )

  useEffect(() => {
    if (messages.length > 0 || chatting) {
      threadEndRef.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
    }
  }, [messages.length, chatting])

  useEffect(() => {
    const el = composerRef.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = `${Math.min(el.scrollHeight, 108)}px`
  }, [draft])

  function submitManualNote(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (atFactsLimit) return
    const stripped = stripCvContacts(noteText).replace(/\s+/gu, ' ').trim().slice(0, 160)
    const meaningful = stripped.replaceAll('[removed]', '').trim()
    setNoteText('')
    if (!meaningful) return
    onAddFacts([{ category: noteCategory, text: stripped }])
  }

  function submitDraft() {
    const clean = draft.trim()
    if (!clean || chatting) return
    onSendMessage(cycleId, clean, activeHint)
    setActiveHint(undefined)
  }

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.nativeEvent.isComposing || event.key !== 'Enter') return
    const isCoarse = typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches
    if (isCoarse || event.shiftKey) return
    event.preventDefault()
    submitDraft()
  }

  function handleQuickPrompt(id: ProgramFitQuickPromptId) {
    setActiveHint(id)
    if (id === 'deadline') {
      if (!chatting) onSendMessage(cycleId, r.m4QuickPrompts.deadline.question, 'deadline')
      return
    }
    const template = r.m4QuickPrompts[id].template
    onDraftChange(cycleId, template)
    requestAnimationFrame(() => {
      const el = composerRef.current
      if (!el) return
      el.focus()
      const firstBracket = template.indexOf('[')
      if (firstBracket >= 0) {
        const endBracket = template.indexOf(']', firstBracket)
        if (endBracket > firstBracket) el.setSelectionRange(firstBracket, endBracket + 1)
      }
      el.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
    })
  }

  const evalErrorText = resolveQuotaErrorText(evalError, 'evaluate', locale)
  const chatErrorText = resolveQuotaErrorText(chatError, 'chat', locale)

  return (
    <section className={styles.sheetSection} aria-labelledby="match-detail-m4">
      <h3 id="match-detail-m4">{r.m4FitHeading}</h3>

      <div className={styles.advisorFactsBox} data-testid="advisor-facts">
        <span className={styles.advisorFactsLabel}>{r.m4FactsHeading}</span>
        {sharedFacts.length > 0 && (
          <ul className={styles.advisorFactChips}>
            {sharedFacts.map(fact => (
              <li key={fact.id} className={styles.advisorFactChip}>
                <span>{fact.text}</span>
                <button
                  type="button"
                  onClick={() => onRemoveFact(fact.id)}
                  aria-label={`${r.m4FactsRemove}: ${fact.text}`}
                >
                  ×
                </button>
              </li>
            ))}
          </ul>
        )}
        <form
          className={styles.advisorAddFactForm}
          data-testid="advisor-add-fact-form"
          onSubmit={submitManualNote}
        >
          <select
            aria-label={r.addNoteHeading}
            value={noteCategory}
            disabled={atFactsLimit}
            onChange={event => setNoteCategory(event.target.value as ProgramFitFactCategory)}
          >
            {NOTE_CATEGORIES.map(cat => (
              <option key={cat} value={cat}>{r.noteCategories[cat]}</option>
            ))}
          </select>
          <input
            type="text"
            maxLength={160}
            aria-label={r.addNotePlaceholder}
            placeholder={r.addNotePlaceholder}
            value={noteText}
            disabled={atFactsLimit}
            onChange={event => setNoteText(event.target.value)}
          />
          <Button
            size="small"
            type="submit"
            disabled={atFactsLimit || !noteText.trim()}
          >
            {r.addNoteButton}
          </Button>
        </form>
        {atFactsLimit && <p className={styles.sheetNote}>{r.addNoteLimitReached}</p>}
      </div>

      {evaluating && (
        <div className={styles.advisorProgress} role="status" data-testid="advisor-eval-loading">
          <div className={styles.progressTrack} aria-hidden="true"><span /></div>
          <div className={styles.advisorProgressHead}>
            <strong>{r.m4FitLoading}</strong>
            <Button variant="secondary" size="small" onClick={() => onCancelEvaluate(cycleId)}>
              {r.m4FitCancel}
            </Button>
          </div>
          <p className={styles.sheetNote}>{r.m4FitEta}</p>
          <div className={styles.advisorSkeleton} aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
        </div>
      )}

      {!evaluating && !evaluation && (
        <div className={styles.m4FitPrompt}>
          <p className={styles.sheetNote}>{r.m4FitNote}</p>
          <Button size="small" data-testid="advisor-evaluate-cta" onClick={() => onRunEvaluate(cycleId)}>
            {evalError ? r.m4FitRetry : r.m4FitButton}
          </Button>
          {evalErrorText && (
            <div className={styles.quotaErrorRow} role="status" data-testid="advisor-eval-error">
              <p className={styles.m4FitErr}>{evalErrorText}</p>
              {evalError === 'otp_required' && onOpenOtp && (
                <Button size="small" variant="secondary" onClick={onOpenOtp}>
                  {bp.inlineOtp.sendCode}
                </Button>
              )}
              {isPaywallCode(evalError) && onOpenPaywall && (
                <Button size="small" variant="secondary" onClick={() => onOpenPaywall(evalError)}>
                  {inquiryOnly ? matchEvidence[locale].ask : bp.paywall.tier2Cta}
                </Button>
              )}
            </div>
          )}
        </div>
      )}

      {evaluation && (
        <div className={styles.m4FitCard} data-testid="m4-fit-result">
          <div className={styles.m4VerdictRow}>
            <span className={styles.m4Verdict} data-verdict={evaluation.fitVerdict}>
              {r.m4Verdicts[evaluation.fitVerdict]}
            </span>
            {version > 1 && <span className={styles.advisorVersionTag}>{r.m4FitUpdatedTag(version)}</span>}
            <strong>{evaluation.headline}</strong>
          </div>

          {factsChanged && !evaluating && (
            <div className={styles.advisorReevalBar}>
              <Button size="small" variant="secondary" onClick={() => onRunEvaluate(cycleId)}>
                {r.m4FitReevaluate}
              </Button>
            </div>
          )}

          {evalErrorText && !evaluating && (
            <div className={styles.quotaErrorRow} role="status" data-testid="advisor-eval-error">
              <p className={styles.m4FitErr}>{evalErrorText}</p>
              {evalError === 'otp_required' && onOpenOtp && (
                <Button size="small" variant="secondary" onClick={onOpenOtp}>
                  {bp.inlineOtp.sendCode}
                </Button>
              )}
              {isPaywallCode(evalError) && onOpenPaywall && (
                <Button size="small" variant="secondary" onClick={() => onOpenPaywall(evalError)}>
                  {inquiryOnly ? matchEvidence[locale].ask : bp.paywall.tier2Cta}
                </Button>
              )}
            </div>
          )}

          <div className={styles.m4Grid}>
            {evaluation.advantages.length > 0 && (
              <div className={styles.requirementGroup}>
                <h4>{r.m4Advantages}</h4>
                <ul>{evaluation.advantages.map((item, i) => <li key={i}>{item}</li>)}</ul>
              </div>
            )}
            {evaluation.risks.length > 0 && (
              <div className={styles.requirementGroup}>
                <h4>{r.m4Risks}</h4>
                <ul>{evaluation.risks.map((item, i) => <li key={i}>{item}</li>)}</ul>
              </div>
            )}
          </div>

          {evaluation.actionPlan.length > 0 && (
            <div className={styles.requirementGroup}>
              <h4>{r.m4ActionPlan}</h4>
              <ul>{evaluation.actionPlan.map((item, i) => <li key={i}>{item}</li>)}</ul>
            </div>
          )}
          {evaluation.questionsForAdmissions.length > 0 && (
            <div className={styles.requirementGroup}>
              <h4>{r.m4Questions}</h4>
              <ul>{evaluation.questionsForAdmissions.map((item, i) => <li key={i}>{item}</li>)}</ul>
            </div>
          )}
          <p className={styles.sheetNote}>{r.m4Disclaimer}</p>
        </div>
      )}

      <div className={styles.advisorChatBox} data-testid="advisor-chat">
        <div className={styles.advisorChatHead}>
          <h4>{r.m4ChatHeading}</h4>
          <p className={styles.sheetNote}>{r.m4ChatIntro}</p>
        </div>

        <div className={styles.advisorQuickPrompts} role="group" aria-label={r.m4ChatHeading}>
          {(['passport', 'scores', 'budget', 'deadline'] as const).map(id => (
            <button
              key={id}
              type="button"
              className={styles.advisorPromptChip}
              disabled={chatting}
              onClick={() => handleQuickPrompt(id)}
            >
              {r.m4QuickPrompts[id].label}
            </button>
          ))}
        </div>

        {messages.length > 0 && (
          <div className={styles.advisorThread} aria-live="polite">
            {messages.map(msg => {
              if (msg.kind === 'reevaluated') {
                return (
                  <p key={msg.id} className={styles.advisorMilestone} role="status">
                    {msg.content}
                  </p>
                )
              }
              return (
                <div key={msg.id} className={styles.advisorBubble} data-role={msg.role}>
                  <p>{msg.content}</p>
                  {msg.role === 'assistant' && msg.groundedIn && msg.groundedIn.length > 0 && (
                    <div className={styles.advisorGrounded}>
                      <span>{r.m4ChatGrounded}:</span>
                      {msg.groundedIn.map(src => (
                        <small key={src}>{r.m4ChatSources[src]}</small>
                      ))}
                    </div>
                  )}
                  {msg.role === 'assistant' && msg.unconfirmedNote && (
                    <p className={styles.advisorUnconfirmed}>{msg.unconfirmedNote}</p>
                  )}
                  {msg.role === 'assistant' && msg.detectedFacts && msg.detectedFacts.length > 0 && (
                    <div className={styles.advisorDetectedBar}>
                      <ul>
                        {msg.detectedFacts.map((fact, idx) => (
                          <li key={idx}>{fact.text}</li>
                        ))}
                      </ul>
                      {msg.suggestReevaluate && !evaluating && (
                        <Button
                          variant="secondary"
                          size="small"
                          onClick={() => onAddFacts(msg.detectedFacts!, cycleId)}
                        >
                          {r.m4ChatSaveFact}
                        </Button>
                      )}
                    </div>
                  )}
                </div>
              )
            })}
            <div ref={threadEndRef} />
          </div>
        )}

        <div className={styles.advisorComposer}>
          <textarea
            ref={composerRef}
            rows={1}
            maxLength={400}
            enterKeyHint="send"
            placeholder={r.m4ChatPlaceholder}
            aria-label={r.m4ChatHeading}
            value={draft}
            disabled={chatting}
            onChange={event => onDraftChange(cycleId, event.target.value)}
            onKeyDown={handleKeyDown}
            onFocus={() => {
              window.setTimeout(() => {
                composerRef.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
              }, 160)
            }}
          />
          <Button
            size="small"
            disabled={chatting || !draft.trim()}
            isLoading={chatting}
            loadingLabel={r.m4ChatSending}
            data-testid="advisor-chat-send"
            onClick={submitDraft}
          >
            {r.m4ChatSend}
          </Button>
        </div>

        <p className={styles.advisorPrivacy}>{r.m4ChatPrivacy}</p>
        {chatErrorText && (
          <div className={styles.quotaErrorRow} role="status" data-testid="advisor-chat-error">
            <p className={styles.m4FitErr}>{chatErrorText}</p>
            {chatError === 'otp_required' && onOpenOtp && (
              <Button size="small" variant="secondary" onClick={onOpenOtp}>
                {bp.inlineOtp.sendCode}
              </Button>
            )}
            {isPaywallCode(chatError) && onOpenPaywall && (
              <Button size="small" variant="secondary" onClick={() => onOpenPaywall(chatError)}>
                {inquiryOnly ? matchEvidence[locale].ask : bp.paywall.tier2Cta}
              </Button>
            )}
          </div>
        )}
      </div>

      {cycle && profile && (
        <PlaybookPanel
          locale={locale}
          cycle={cycle}
          profile={profile}
          consentedExcerpt={consentedExcerpt}
          sharedFacts={sharedFacts}
          evaluation={evaluation}
          realityCheck={realityCheck}
          evaluatedOn={evaluatedOn ?? ''}
          session={session ?? null}
          onOpenPaywall={reason => onOpenPaywall?.(reason)}
          onRequireOtp={() => onOpenOtp?.()}
        />
      )}

      {onCloseOtp && onOtpAuthenticated && (
        <InlineOtpModal
          open={otpModalOpen}
          locale={locale}
          siteKey={session?.siteKey}
          cycleIds={[cycleId]}
          onClose={onCloseOtp}
          onAuthenticated={onOtpAuthenticated}
        />
      )}

      {onClosePaywall && (
        <PaywallPricingDrawer
          open={paywallOpen}
          locale={locale}
          activeCycleId={cycleId}
          reasonCode={paywallReason}
          onClose={onClosePaywall}
          onRequireOtp={() => {
            onClosePaywall()
            onOpenOtp?.()
          }}
          onEntitlementChanged={() => onEntitlementChanged?.()}
        />
      )}
    </section>
  )
}
