'use client'

import { useState, type FormEvent } from 'react'
import type { LaunchLocale } from '@/i18n/config'
import { getBillingPlaybookCopy } from '@/i18n/billing-playbook'
import type { EntitlementStatus, EntitlementTier } from '@/lib/billing/types'
import type { ProgramFitEvaluation, ProgramFitSupplementaryFact } from '@/lib/cv-insights-types'
import type { RealityCheckSummary } from '@/lib/data/types'
import {
  buildPlaybookPrintHtml,
  downloadPlaybookIcs,
  isValidIsoCalendarDate,
  triggerPlaybookPrint,
  type PlaybookCycleExport,
  type PlaybookDraftExport,
} from '@/lib/export/playbook-export'
import type { StudentProfile } from '@/lib/student-matching'
import { Button } from '@/components/ui'
import styles from './StudentMatch.module.css'

type DraftKind = PlaybookDraftExport['kind']

export type PlaybookSessionView = {
  authenticated: boolean
  tier: EntitlementTier
  status: EntitlementStatus
  unlockedCycleIds: string[]
  playbookSlotsUsed: number
  playbookSlotsLimit: number
  reminderOptIn: boolean
}

export function PlaybookPanel({
  locale,
  cycle,
  profile,
  consentedExcerpt,
  sharedFacts,
  evaluation,
  realityCheck,
  evaluatedOn,
  session,
  onOpenPaywall,
  onRequireOtp,
}: {
  locale: LaunchLocale
  cycle: PlaybookCycleExport
  profile: StudentProfile
  consentedExcerpt?: string
  sharedFacts: ProgramFitSupplementaryFact[]
  evaluation?: ProgramFitEvaluation | null
  realityCheck?: RealityCheckSummary | null
  evaluatedOn: string
  session: PlaybookSessionView | null
  onOpenPaywall: (reason?: 'upgrade_required' | 'playbook_slots_full' | 'clawback_suspended') => void
  onRequireOtp: () => void
}) {
  const bp = getBillingPlaybookCopy(locale)
  const copy = bp.playbook
  const [activeTab, setActiveTab] = useState<DraftKind>('personal_statement')
  const [drafts, setDrafts] = useState<Partial<Record<DraftKind, PlaybookDraftExport>>>({})
  const [generating, setGenerating] = useState(false)
  const [draftError, setDraftError] = useState('')
  const [reminderEnabled, setReminderEnabled] = useState(Boolean(session?.reminderOptIn))
  const [reminderEmail, setReminderEmail] = useState('')
  const [reminderSaving, setReminderSaving] = useState(false)
  const [reminderSaved, setReminderSaved] = useState(false)

  const tier = session?.tier ?? 'anon'
  const status = session?.status ?? 'active'
  const isSuspended = status === 'suspended_clawback'
  const isCycleUnlocked = !isSuspended && (
    tier === 'tier2_season'
    || (tier === 'tier1_single' && Boolean(session?.unlockedCycleIds.includes(cycle.cycleId)))
  )

  const activeDraft = drafts[activeTab] ?? null
  const hasDeadline = isValidIsoCalendarDate(cycle.closesOn ?? cycle.deadline?.value)

  async function generateDraft() {
    if (generating) return
    setGenerating(true)
    setDraftError('')
    try {
      const response = await fetch('/api/playbook/drafts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        cache: 'no-store',
        body: JSON.stringify({
          locale,
          cycleId: cycle.cycleId,
          draftKind: activeTab,
          profile,
          ...(consentedExcerpt ? { excerpt: consentedExcerpt.slice(0, 1_400) } : {}),
          ...(sharedFacts.length ? { supplementaryNotes: sharedFacts.map(f => f.text).slice(0, 6) } : {}),
        }),
      })
      if (response.status === 401) {
        onRequireOtp()
        return
      }
      if (response.status === 402) {
        const body = await response.json().catch(() => ({})) as { code?: string }
        const code = body.code
        if (code === 'playbook_slots_full' || code === 'clawback_suspended') {
          onOpenPaywall(code)
        } else {
          onOpenPaywall('upgrade_required')
        }
        return
      }
      if (!response.ok) {
        setDraftError(bp.inlineOtp.error)
        return
      }
      const data = await response.json() as { draft: PlaybookDraftExport }
      setDrafts(prev => ({ ...prev, [activeTab]: data.draft }))
    } catch {
      setDraftError(bp.inlineOtp.error)
    } finally {
      setGenerating(false)
    }
  }

  function handleExportPdf() {
    const html = buildPlaybookPrintHtml({
      locale,
      title: `${cycle.university} — ${cycle.name}`,
      evaluatedOn,
      cycles: [cycle],
      evaluation,
      drafts: Object.values(drafts).filter((d): d is PlaybookDraftExport => Boolean(d)),
      realityCheck,
    })
    triggerPlaybookPrint(html, `${cycle.cycleId}-playbook.html`)
  }

  function handleExportIcs() {
    downloadPlaybookIcs([cycle], `${cycle.cycleId}-deadline.ics`)
  }

  async function saveReminderPreference(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!reminderEmail.trim() || reminderSaving) return
    setReminderSaving(true)
    setReminderSaved(false)
    try {
      const response = await fetch('/api/student/reminders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        cache: 'no-store',
        body: JSON.stringify({
          consent: true,
          email: reminderEmail.trim(),
          cycleIds: [cycle.cycleId],
          locale,
        }),
      })
      if (response.ok) {
        setReminderSaved(true)
        setReminderEmail('')
      }
    } finally {
      setReminderSaving(false)
    }
  }

  return (
    <section className={styles.playbookPanel} data-testid="playbook-panel" aria-labelledby="playbook-panel-heading">
      <div className={styles.playbookHead}>
        <h4 id="playbook-panel-heading">{copy.heading}</h4>
        {isCycleUnlocked && (
          <div className={styles.playbookExportActions}>
            <Button
              type="button"
              variant="secondary"
              size="small"
              data-testid="playbook-export-pdf"
              onClick={handleExportPdf}
            >
              {copy.exportPdfCta}
            </Button>
            {hasDeadline && (
              <Button
                type="button"
                variant="secondary"
                size="small"
                data-testid="playbook-export-ics"
                onClick={handleExportIcs}
              >
                {copy.exportIcsCta}
              </Button>
            )}
          </div>
        )}
      </div>

      {!isCycleUnlocked ? (
        <div className={styles.playbookLocked} data-testid="playbook-locked">
          <p className={styles.sheetNote}>
            {isSuspended ? bp.quotaErrors.clawbackSuspended : copy.lockedHint}
          </p>
          <Button
            type="button"
            size="small"
            data-testid="playbook-upgrade-cta"
            onClick={() => onOpenPaywall(isSuspended ? 'clawback_suspended' : 'upgrade_required')}
          >
            {bp.paywall.tier1Cta} / {bp.paywall.tier2Cta}
          </Button>
        </div>
      ) : (
        <>
          <div className={styles.playbookTabs} role="tablist" aria-label={copy.heading}>
            {([
              ['personal_statement', copy.tabPs],
              ['study_plan', copy.tabStudyPlan],
              ['supervisor_email', copy.tabSupervisorEmail],
            ] as const).map(([kind, label]) => (
              <button
                key={kind}
                type="button"
                role="tab"
                aria-selected={activeTab === kind}
                className={styles.playbookTab}
                data-active={activeTab === kind ? 'true' : undefined}
                data-testid={`playbook-tab-${kind}`}
                onClick={() => setActiveTab(kind)}
              >
                {label}
              </button>
            ))}
          </div>

          <div className={styles.playbookControls}>
            <Button
              type="button"
              size="small"
              isLoading={generating}
              loadingLabel={copy.regenerating}
              data-testid="playbook-generate-cta"
              onClick={() => void generateDraft()}
            >
              {copy.generateCta}
            </Button>
          </div>

          {draftError && (
            <p role="alert" className={styles.m4FitErr}>{draftError}</p>
          )}

          {activeDraft && (
            <article className={styles.playbookDraftCard} data-testid="playbook-draft-result">
              <h5>{activeDraft.title}</h5>
              {activeDraft.sections.map((section, idx) => (
                <div key={idx} className={styles.playbookDraftSection}>
                  <strong>{section.heading}</strong>
                  <p className={styles.sheetNote}>{section.guidance}</p>
                  <p>{section.draftParagraph}</p>
                </div>
              ))}
              {activeDraft.checklistReminders.length > 0 && (
                <ul className={styles.plainList}>
                  {activeDraft.checklistReminders.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              )}
              <p className={styles.sheetNote}>{activeDraft.disclaimer || copy.disclaimer}</p>
            </article>
          )}

          <div className={styles.playbookReminderBar}>
            <label className={styles.checkLabel}>
              <input
                type="checkbox"
                checked={reminderEnabled}
                onChange={(event) => {
                  setReminderEnabled(event.target.checked)
                  setReminderSaved(false)
                }}
                data-testid="playbook-reminder-toggle"
              />
              <span>{copy.reminderToggleLabel}</span>
            </label>
            {reminderEnabled && !reminderSaved && (
              <form className={styles.playbookReminderForm} onSubmit={saveReminderPreference}>
                <input
                  type="email"
                  required
                  maxLength={254}
                  value={reminderEmail}
                  onChange={event => setReminderEmail(event.target.value)}
                  placeholder={bp.inlineOtp.emailLabel}
                  aria-label={bp.inlineOtp.emailLabel}
                />
                <Button type="submit" size="small" variant="secondary" disabled={!reminderEmail.trim()} isLoading={reminderSaving}>
                  {bp.inlineOtp.verifyAndContinue}
                </Button>
              </form>
            )}
            {reminderSaved && (
              <p role="status" className={styles.advisorMilestone}>{copy.reminderSaved}</p>
            )}
          </div>
        </>
      )}
    </section>
  )
}
