'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import type { LaunchLocale } from '@/i18n/config'
import { getBillingPlaybookCopy } from '@/i18n/billing-playbook'
import { getMessages } from '@/i18n/messages'
import { applicationChecklistCopy } from '@/i18n/application-checklist'
import { matchResultsCopy } from '@/i18n/match-results'
import { buildApplicationChecklist } from '@/lib/application-checklist'
import { humanRound } from '@/lib/data/labels'
import { getTodayDate } from '@/lib/data/freshness'
import { downloadPlaybookIcs, isValidIsoCalendarDate } from '@/lib/export/playbook-export'
import type { MatchOpportunity } from '@/lib/student-matching'
import { Badge, Button } from '@/components/ui'
import { InlineOtpModal } from './InlineOtpModal'
import { useHideExternalWebCheckout } from './NativeComplianceGuards'
import { PaywallPricingDrawer } from './PaywallPricingDrawer'
import { useInquiryOnly } from './PlanAvailability'
import { planCopy } from '@/i18n/plan-interest'
import { matchEvidence } from '@/i18n/match-evidence'
import styles from './StudentMatch.module.css'
import sheet from './ApplicationChecklistSheet.module.css'

function evidenceTier(row: MatchOpportunity) {
  if (row.verificationTier === 'collected_third_party') return 'collected'
  return row.needsRefresh || row.verificationTier === 'partial_official' ? 'partial' : 'verified'
}

function sourceHref(value?: string) {
  if (!value) return
  try {
    const url = new URL(value)
    if (url.protocol === 'https:' && !url.username && !url.password) return url.href
  } catch {
    return
  }
}

export function ApplicationChecklistSheet({
  locale,
  selectedCycles,
  evaluatedOn,
  catalogVersion,
  checkedItems,
  onToggleItem,
  onClose,
}: {
  locale: LaunchLocale
  selectedCycles: MatchOpportunity[]
  evaluatedOn: string
  catalogVersion?: string
  checkedItems?: Record<string, boolean>
  onToggleItem?: (key: string) => void
  onClose: () => void
}) {
  const m = getMessages(locale)
  const r = matchResultsCopy(locale)
  const c = applicationChecklistCopy(locale)
  const bp = getBillingPlaybookCopy(locale)
  const hideExternalCheckout = useHideExternalWebCheckout()
  const inquiryOnly = useInquiryOnly()
  const dialog = useRef<HTMLDialogElement>(null)
  const [internalChecked, setInternalChecked] = useState<Record<string, boolean>>({})
  const [paywallOpen, setPaywallOpen] = useState(false)
  const [otpOpen, setOtpOpen] = useState(false)
  const resolvedChecked = checkedItems ?? internalChecked
  const checklist = useMemo(
    () => buildApplicationChecklist(selectedCycles, { evaluatedOn, catalogVersion }),
    [selectedCycles, evaluatedOn, catalogVersion],
  )
  const amount = useMemo(
    () => new Intl.NumberFormat(locale, { style: 'currency', currency: 'CNY', minimumFractionDigits: 0, maximumFractionDigits: 0 }),
    [locale],
  )
  const live = evaluatedOn === getTodayDate()

  // Calendar events label their links as official. A listing date alone is insufficient.
  const exportableCycles = checklist.cycles.filter(row => live && evidenceTier(row) === 'verified'
    && row.applicationState !== 'previous-cycle' && row.applicationState !== 'closed'
    && row.applicationState !== 'not-announced' && isValidIsoCalendarDate(row.deadline?.value)
    && row.deadline.value >= evaluatedOn && sourceHref(row.deadline.url))
  const needsReview = !live || checklist.cycles.some(row => evidenceTier(row) !== 'verified')

  useEffect(() => {
    if (dialog.current && !dialog.current.open && typeof dialog.current.showModal === 'function') {
      dialog.current.showModal()
    }
  }, [])

  function toggleItem(key: string) {
    if (onToggleItem) {
      onToggleItem(key)
      return
    }
    setInternalChecked(prev => ({ ...prev, [key]: !prev[key] }))
  }

  return <dialog ref={dialog} className={`${styles.sheet} ${styles.checklistSheet} ${sheet.dialog}`} aria-labelledby="checklist-sheet-title"
    onClose={onClose} onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close() }}>
    <div className={styles.sheetInner}>
      <header className={styles.sheetHeader}>
        <div>
          <h2 id="checklist-sheet-title">{c.sheetTitle}</h2>
          <p className={styles.sheetNote}>{needsReview ? c.reviewHint : c.sheetSubtitle}</p>
        </div>
        <button type="button" className={styles.sheetClose} onClick={() => dialog.current?.close()} aria-label={r.close}>×</button>
      </header>

      <div className={styles.sheetBody}>
        <section className={styles.sheetSection} aria-labelledby="checklist-timeline">
          <h3 id="checklist-timeline">{needsReview ? c.reviewHeading : c.timelineHeading}</h3>
          <div className={styles.tableWrap}>
            <table className={`${styles.checklistTable} ${sheet.timeline}`}>
              <thead>
                <tr>
                  <th>{c.colProgram}</th>
                  <th>{c.colDeadline}</th>
                  <th>{c.colAppFee}</th>
                  <th>{c.colTuition}</th>
                  <th>{c.colVerified}</th>
                  <th>{c.colPortal}</th>
                </tr>
              </thead>
              <tbody>
                {checklist.cycles.map(row => {
                  const tier = evidenceTier(row)
                  const source = sourceHref(tier === 'collected' ? row.sourceUrl : row.officialUrl)
                  const apply = tier === 'verified' && live && (row.applicationState === 'open' || row.applicationState === 'rolling')
                    ? sourceHref(row.applicationUrl) : undefined
                  return <tr key={row.cycleId}>
                    <td>
                      <strong>{row.university}</strong>
                      <div className={styles.cellSub}>{[row.name, row.faculty, row.year, humanRound(row.round, locale)].filter(Boolean).join(' · ')}</div>
                      <Badge className={sheet.tier} tone={tier === 'verified' && live ? 'jade' : 'gold'} data-verification-tier={tier}>
                        {!live && tier === 'verified' ? m.common.stale : r.verificationBadges[tier]}
                      </Badge>
                    </td>
                    <td data-label={c.colDeadline}>{row.deadline && isValidIsoCalendarDate(row.deadline.value)
                      ? <time dateTime={row.deadline.value}>{row.deadline.value}</time> : c.notAnnounced}</td>
                    <td data-label={c.colAppFee}>{row.applicationFee ? amount.format(row.applicationFee.value) : c.notAnnounced}</td>
                    <td data-label={c.colTuition}>{row.budget ? `${amount.format(row.budget.value)} ${r.perYear}` : row.tuitionNote?.value || c.notAnnounced}</td>
                    <td data-label={c.colVerified}>{row.verifiedAt ? <time dateTime={row.verifiedAt}>{row.verifiedAt}</time> : '—'}</td>
                    <td data-label={c.colPortal}>
                      <div className={styles.cellLinks}>
                        {source && <a href={source} target="_blank" rel="noreferrer">{tier === 'collected' ? row.evidenceLabel || r.externalSourceLink : m.common.officialSource} ↗</a>}
                        {apply && <a href={apply} target="_blank" rel="noreferrer">{m.common.applyOfficial} ↗</a>}
                        {!source && !apply && '—'}
                      </div>
                    </td>
                  </tr>
                })}
              </tbody>
            </table>
          </div>
        </section>

        <section className={styles.sheetSection} aria-labelledby="checklist-shared">
          <h3 id="checklist-shared">{checklist.cycles.length > 1 && checklist.sharedMaterials.length ? c.sharedHeading : r.requirements}</h3>
          {checklist.sharedMaterials.length > 0 && <p className={styles.sheetNote}>{checklist.cycles.length > 1 ? c.sharedHint : c.singlePreviewHint}</p>}
          {checklist.sharedMaterials.length > 0 ? <ul className={styles.sharedList}>
            {checklist.sharedMaterials.map(item => <li key={item.category}>
              <label className={styles.checkLabel}>
                <input type="checkbox" checked={Boolean(resolvedChecked[item.category])} onChange={() => toggleItem(item.category)} />
                <span><strong>{c.categories[item.category]}</strong></span>
              </label>
              <ul className={styles.sharedDetails}>
                {item.cycles.map(entry => <li key={entry.cycleId}>
                  <strong>{entry.university}</strong>: {entry.clauses.join(' ')}
                  {entry.sourceUrl && <> · <a href={entry.sourceUrl} target="_blank" rel="noreferrer">{m.common.officialSource} ↗</a></>}
                </li>)}
              </ul>
            </li>)}
          </ul> : <p className={styles.sheetNote}>{checklist.uniqueByCycle.length > 0 ? c.noShared : c.noMaterials}</p>}
          {selectedCycles.some(row => !row.materials?.value?.length) && <ul className={styles.sharedList}>
            {selectedCycles.map(row => {
              if (row.materials?.value?.length) return null
              const key = 'check-source:' + row.cycleId
              return <li key={row.cycleId}>
                <strong>{row.university} · {row.name}</strong>
                <label className={styles.checkLabel}>
                  <input type="checkbox" checked={Boolean(resolvedChecked[key])} onChange={() => toggleItem(key)} />
                  <span>{matchEvidence[locale].check}</span>
                </label>
              </li>
            })}
          </ul>}
        </section>

        {checklist.cycles.length >= 2 && checklist.diffMatrix.length > 0 && <section className={styles.sheetSection} aria-labelledby="checklist-diff">
          <h3 id="checklist-diff">{c.diffHeading}</h3>
          <p className={styles.sheetNote}>{c.diffHint}</p>
          <div className={styles.tableWrap}>
            <table className={styles.checklistTable}>
              <thead>
                <tr>
                  <th>{c.colMaterial}</th>
                  {checklist.cycles.map(row => <th key={row.cycleId}>{row.university}<div className={styles.cellSub}>{row.name}</div></th>)}
                </tr>
              </thead>
              <tbody>
                {checklist.diffMatrix.map(row => <tr key={row.category}>
                  <td><strong>{c.categories[row.category]}</strong></td>
                  {checklist.cycles.map(cycle => {
                    const cell = row.byCycle[cycle.cycleId]
                    return <td key={cycle.cycleId} data-required={cell?.required ? 'true' : 'false'}>
                      {cell?.required ? <span className={styles.cellReq}>✓ {c.required}</span> : <span className={styles.cellMuted}>— {c.notListed}</span>}
                    </td>
                  })}
                </tr>)}
              </tbody>
            </table>
          </div>
        </section>}

        {checklist.uniqueByCycle.length > 0 && <section className={styles.sheetSection} aria-labelledby="checklist-unique">
          <h3 id="checklist-unique">{c.uniqueHeading}</h3>
          {checklist.uniqueByCycle.map(entry => <div key={entry.cycleId} className={styles.requirementGroup}>
            <h4>{entry.university} · {entry.programName}</h4>
            <ul>{entry.items.map((text, index) => <li key={index}>{text}</li>)}</ul>
            {entry.sourceUrl && <a className={styles.sourceLink} href={entry.sourceUrl} target="_blank" rel="noreferrer">{m.common.officialSource} ↗</a>}
          </div>)}
        </section>}

        {checklist.questions.length > 0 && <section className={styles.sheetSection} aria-labelledby="checklist-questions">
          <h3 id="checklist-questions">{c.questionsHeading}</h3>
          <p className={styles.sheetNote}>{c.questionsHint}</p>
          <ul className={styles.plainList}>
            {checklist.questions.map(question => <li key={question.id}>
              <strong>{question.university} · {question.programName}</strong>: {c.questions[question.kind]}
              {question.sourceUrl && <> · <a className={styles.sourceLink} href={question.sourceUrl} target="_blank" rel="noreferrer">{m.common.officialSource} ↗</a></>}
            </li>)}
          </ul>
        </section>}

        {!hideExternalCheckout && (
          <aside className={styles.checklistUpgradeBanner} data-testid="checklist-upgrade-banner">
            <div className={styles.checklistBarCopy}>
              <strong>{bp.paywall.heading}</strong>
              <p>{inquiryOnly ? planCopy[locale].notice : bp.paywall.antiAgencyBanner}</p>
            </div>
            <Button size="small" onClick={() => setPaywallOpen(true)} data-testid="checklist-upgrade-cta">
              {inquiryOnly ? matchEvidence[locale].ask : bp.paywall.tier2Cta}
            </Button>
          </aside>
        )}

        <footer className={styles.checklistFooter}>
          <p className={styles.sheetNote}>{c.provenance(checklist.catalogVersion, checklist.evaluatedOn)}</p>
          {exportableCycles.length < checklist.cycles.length && <p className={styles.sheetNote}>{c.calendarHint}</p>}
          <div className={styles.checklistBarActions}>
            {exportableCycles.length > 0 && (
              <Button
                variant="secondary"
                size="small"
                data-testid="checklist-export-ics"
                onClick={() => downloadPlaybookIcs(exportableCycles, 'studyinchina-shortlist-deadlines.ics')}
              >
                {bp.playbook.exportIcsCta}
              </Button>
            )}
            <Button variant="secondary" size="small" onClick={() => window.print()}>{c.print}</Button>
          </div>
        </footer>
      </div>
    </div>

    <PaywallPricingDrawer
      open={paywallOpen}
      locale={locale}
      activeCycleId={selectedCycles[0]?.cycleId}
      onClose={() => setPaywallOpen(false)}
      onRequireOtp={() => {
        setPaywallOpen(false)
        setOtpOpen(true)
      }}
    />

    <InlineOtpModal
      open={otpOpen}
      locale={locale}
      cycleIds={selectedCycles.map(item => item.cycleId)}
      onClose={() => setOtpOpen(false)}
      onAuthenticated={() => {
        setOtpOpen(false)
        setPaywallOpen(true)
      }}
    />
  </dialog>
}
