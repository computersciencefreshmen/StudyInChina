'use client'

import { useEffect, useId, useMemo, useRef, useState } from 'react'

import { Badge, Button, Card, LinkButton } from '@/components/ui'
import type { LaunchLocale } from '@/i18n/config'
import {
  CSCA_PREP_FAMILIES,
  OUTREACH_DISCIPLINES,
  OUTREACH_FOLLOWUP_CADENCE,
  OUTREACH_VETTING_CHECKLIST,
  getOutreachCscaUiCopy,
  type CscaPrepFamilyId,
  type OutreachDisciplineId,
  type OutreachLang,
} from '@/lib/tools/professor-outreach-csca'
import styles from './ProfessorOutreachCscaSection.module.css'

export interface ProfessorOutreachCscaSectionProps {
  locale: LaunchLocale
}

type CopyTarget = 'subject' | 'body' | null
type CopyStatus = 'idle' | 'copied' | 'failed'

async function writeClipboardText(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text)
      return true
    } catch {
      // Fallback below handles restricted contexts or denied permissions.
    }
  }

  if (typeof document === 'undefined') return false

  try {
    const textarea = document.createElement('textarea')
    textarea.value = text
    textarea.setAttribute('readonly', '')
    textarea.style.position = 'fixed'
    textarea.style.opacity = '0'
    textarea.style.pointerEvents = 'none'
    document.body.appendChild(textarea)
    textarea.select()
    const ok = document.execCommand('copy')
    document.body.removeChild(textarea)
    return ok
  } catch {
    return false
  }
}

export function ProfessorOutreachCscaSection({ locale }: ProfessorOutreachCscaSectionProps) {
  const id = useId()
  const ui = getOutreachCscaUiCopy(locale)
  const initialLang: OutreachLang = locale === 'zh' ? 'zh' : 'en'

  // Tool 05: Professor Outreach Kit
  const [selectedDisciplineId, setSelectedDisciplineId] = useState<OutreachDisciplineId>('cs-ai')
  const [templateLang, setTemplateLang] = useState<OutreachLang>(initialLang)
  const [checkedVettingIds, setCheckedVettingIds] = useState<Record<string, boolean>>({})
  const [copyTarget, setCopyTarget] = useState<CopyTarget>(null)
  const [copyStatus, setCopyStatus] = useState<CopyStatus>('idle')
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current)
    }
  }, [])

  const selectedTemplate = useMemo(
    () => OUTREACH_DISCIPLINES.find((item) => item.id === selectedDisciplineId) ?? OUTREACH_DISCIPLINES[0],
    [selectedDisciplineId],
  )

  const activeEmail = selectedTemplate[templateLang]
  const checkedCount = OUTREACH_VETTING_CHECKLIST.filter((item) => checkedVettingIds[item.id]).length

  async function handleCopy(target: Exclude<CopyTarget, null>) {
    const payload =
      target === 'subject'
        ? activeEmail.subject
        : `${ui.outreach.subjectLabel}: ${activeEmail.subject}\n\n${activeEmail.body}`
    const ok = await writeClipboardText(payload)
    setCopyTarget(target)
    setCopyStatus(ok ? 'copied' : 'failed')

    if (copyTimerRef.current) clearTimeout(copyTimerRef.current)
    copyTimerRef.current = setTimeout(() => {
      setCopyTarget(null)
      setCopyStatus('idle')
    }, 2400)
  }

  function toggleVettingItem(itemId: string) {
    setCheckedVettingIds((prev) => ({
      ...prev,
      [itemId]: !prev[itemId],
    }))
  }

  // Tool 06: CSCA 2026/27 Exam Prep & Subject Mapping Guide
  const [cscaFamilyId, setCscaFamilyId] = useState<CscaPrepFamilyId>('engineering-cs')
  const [cscaTrackLang, setCscaTrackLang] = useState<'english' | 'chinese'>('english')

  const selectedFamily = useMemo(
    () => CSCA_PREP_FAMILIES.find((item) => item.id === cscaFamilyId) ?? CSCA_PREP_FAMILIES[0],
    [cscaFamilyId],
  )

  const cscaCopyLang: OutreachLang = locale === 'zh' ? 'zh' : 'en'
  const mappedSubjects =
    cscaTrackLang === 'english' ? selectedFamily.englishSubjects : selectedFamily.chineseSubjects

  return (
    <div className={styles.wrapper}>
      <nav className={styles.quickJump} aria-label={ui.quickJumpLabel}>
        <span className={styles.quickJumpLabel}>{ui.quickJumpLabel}</span>
        <a href="#professor-outreach-kit" className={styles.quickJumpLink}>
          {ui.jumpOutreach}
        </a>
        <a href="#csca-prep-guide" className={styles.quickJumpLink}>
          {ui.jumpCsca}
        </a>
      </nav>

      {/* Tool 05: Professor Acceptance Letter Outreach Kit */}
      <section
        id="professor-outreach-kit"
        className={styles.toolSection}
        data-testid="tool-professor-outreach-kit"
        aria-labelledby={`${id}-outreach-heading`}
      >
        <Card accent="jade" className={styles.toolCard}>
          <div className={styles.toolHeader}>
            <Badge tone="jade">{ui.outreach.badge}</Badge>
            <h2 id={`${id}-outreach-heading`} className={styles.toolTitle}>
              {ui.outreach.title}
            </h2>
            <p className={styles.toolSubtitle}>{ui.outreach.subtitle}</p>
          </div>

          <div className={styles.topBar}>
            <div className={styles.controlGroup}>
              <span className={styles.controlLabel}>{ui.outreach.disciplineLabel}</span>
            </div>

            <div className={styles.controlGroup}>
              <span className={styles.controlLabel} id={`${id}-lang-toggle-label`}>
                {ui.outreach.langToggleLabel}
              </span>
              <div
                className={styles.langToggle}
                role="group"
                aria-labelledby={`${id}-lang-toggle-label`}
              >
                <button
                  type="button"
                  className={`${styles.langButton} ${templateLang === 'en' ? styles.langButtonActive : ''}`}
                  aria-pressed={templateLang === 'en'}
                  onClick={() => setTemplateLang('en')}
                  data-testid="outreach-lang-en"
                >
                  EN
                </button>
                <button
                  type="button"
                  className={`${styles.langButton} ${templateLang === 'zh' ? styles.langButtonActive : ''}`}
                  aria-pressed={templateLang === 'zh'}
                  onClick={() => setTemplateLang('zh')}
                  data-testid="outreach-lang-zh"
                >
                  中文
                </button>
              </div>
            </div>
          </div>

          <div className={styles.chipGrid} role="group" aria-label={ui.outreach.disciplineLabel}>
            {OUTREACH_DISCIPLINES.map((discipline) => {
              const isSelected = discipline.id === selectedDisciplineId
              return (
                <button
                  key={discipline.id}
                  type="button"
                  className={`${styles.disciplineChip} ${isSelected ? styles.disciplineChipActive : ''}`}
                  aria-pressed={isSelected}
                  onClick={() => {
                    setSelectedDisciplineId(discipline.id)
                    setCopyTarget(null)
                    setCopyStatus('idle')
                  }}
                  data-testid={`outreach-discipline-${discipline.id}`}
                >
                  {discipline.shortLabel[templateLang]}
                </button>
              )
            })}
          </div>

          <div className={styles.outreachLayout}>
            <div className={styles.emailPanel} role="region" aria-live="polite" data-testid="outreach-preview">
              <div className={styles.emailMeta}>
                <h3 className={styles.emailDisciplineTitle}>{selectedTemplate.label[templateLang]}</h3>
                <Badge tone="neutral">{selectedTemplate.degreeFocus[templateLang]}</Badge>
              </div>

              <p className={styles.attachmentHint}>{selectedTemplate.attachmentHint[templateLang]}</p>

              <div className={styles.subjectBox}>
                <div className={styles.subjectHeader}>
                  <span className={styles.subjectLabel}>{ui.outreach.subjectLabel}</span>
                  <button
                    type="button"
                    className={styles.smallCopyBtn}
                    onClick={() => void handleCopy('subject')}
                    data-testid="outreach-copy-subject"
                  >
                    {copyTarget === 'subject' && copyStatus === 'copied'
                      ? ui.outreach.copiedFeedback
                      : copyTarget === 'subject' && copyStatus === 'failed'
                        ? ui.outreach.copyFailedFeedback
                        : ui.outreach.copySubject}
                  </button>
                </div>
                <p className={styles.subjectText}>{activeEmail.subject}</p>
              </div>

              <pre className={styles.emailBody} data-testid="outreach-email-body">
                {activeEmail.body}
              </pre>

              <div className={styles.copyActions}>
                <p className={styles.placeholderTip}>{ui.outreach.placeholderTip}</p>
                <Button
                  type="button"
                  variant="primary"
                  size="medium"
                  onClick={() => void handleCopy('body')}
                  data-testid="outreach-copy-body"
                  aria-live="polite"
                >
                  {copyTarget === 'body' && copyStatus === 'copied'
                    ? ui.outreach.copiedFeedback
                    : copyTarget === 'body' && copyStatus === 'failed'
                      ? ui.outreach.copyFailedFeedback
                      : ui.outreach.copyFullEmail}
                </Button>
              </div>
            </div>

            <aside className={styles.sideColumn}>
              <div className={styles.sideBox}>
                <h3 className={styles.sideBoxTitle}>{ui.outreach.cadenceHeading}</h3>
                <ol className={styles.cadenceList}>
                  {OUTREACH_FOLLOWUP_CADENCE.map((step) => (
                    <li key={step.day.en} className={styles.cadenceItem}>
                      <span className={styles.cadenceDay}>{step.day[templateLang]}</span>
                      <span className={styles.cadenceTitle}>{step.title[templateLang]}</span>
                      <p className={styles.cadenceText}>{step.guidance[templateLang]}</p>
                    </li>
                  ))}
                </ol>
              </div>

              <div className={styles.sideBox}>
                <div className={styles.sideBoxHeadingRow}>
                  <h3 className={styles.sideBoxTitle}>{ui.outreach.checklistHeading}</h3>
                  <Badge tone={checkedCount === OUTREACH_VETTING_CHECKLIST.length ? 'jade' : 'neutral'}>
                    {checkedCount}/{OUTREACH_VETTING_CHECKLIST.length} {ui.outreach.checklistProgress}
                  </Badge>
                </div>
                <ul className={styles.checklist}>
                  {OUTREACH_VETTING_CHECKLIST.map((item) => {
                    const inputId = `${id}-vet-${item.id}`
                    const isChecked = Boolean(checkedVettingIds[item.id])
                    return (
                      <li key={item.id}>
                        <label htmlFor={inputId} className={styles.checklistItem}>
                          <input
                            id={inputId}
                            type="checkbox"
                            className={styles.checklistInput}
                            checked={isChecked}
                            onChange={() => toggleVettingItem(item.id)}
                          />
                          <span className={styles.checklistText}>
                            <span className={styles.checklistLabel}>{item.label[templateLang]}</span>
                            <span className={styles.checklistDetail}>{item.detail[templateLang]}</span>
                          </span>
                        </label>
                      </li>
                    )
                  })}
                </ul>
              </div>
            </aside>
          </div>
        </Card>
      </section>

      {/* Tool 06: CSCA 2026/27 Exam Prep & Subject Mapping Guide */}
      <section
        id="csca-prep-guide"
        className={styles.toolSection}
        data-testid="tool-csca-prep-guide"
        aria-labelledby={`${id}-csca-prep-heading`}
      >
        <Card accent="vermilion" className={styles.toolCard}>
          <div className={styles.toolHeader}>
            <Badge tone="gold">{ui.csca.badge}</Badge>
            <h2 id={`${id}-csca-prep-heading`} className={styles.toolTitle}>
              {ui.csca.title}
            </h2>
            <p className={styles.toolSubtitle}>{ui.csca.subtitle}</p>
          </div>

          <div className={styles.ruleNotice} role="note">
            <h3 className={styles.ruleNoticeTitle}>{ui.csca.ruleNoticeTitle}</h3>
            <p className={styles.ruleNoticeBody}>{ui.csca.ruleNoticeBody}</p>
            <p className={styles.ruleDatesCaveat}>{ui.csca.datesDisclaimer}</p>
          </div>

          <div className={styles.cscaControls}>
            <div className={styles.controlGroup}>
              <label htmlFor={`${id}-csca-family`} className={styles.controlLabel}>
                {ui.csca.majorFamilyLabel}
              </label>
              <select
                id={`${id}-csca-family`}
                className={styles.selectField}
                value={cscaFamilyId}
                onChange={(e) => setCscaFamilyId(e.target.value as CscaPrepFamilyId)}
                data-testid="csca-family-select"
              >
                {CSCA_PREP_FAMILIES.map((family) => (
                  <option key={family.id} value={family.id}>
                    {family.label[cscaCopyLang]}
                  </option>
                ))}
              </select>
            </div>

            <div className={styles.controlGroup}>
              <span className={styles.controlLabel} id={`${id}-csca-track-label`}>
                {ui.csca.teachingLanguageLabel}
              </span>
              <div
                className={styles.trackToggle}
                role="group"
                aria-labelledby={`${id}-csca-track-label`}
              >
                <button
                  type="button"
                  className={`${styles.trackBtn} ${cscaTrackLang === 'english' ? styles.trackBtnActive : ''}`}
                  aria-pressed={cscaTrackLang === 'english'}
                  onClick={() => setCscaTrackLang('english')}
                  data-testid="csca-track-english"
                >
                  {ui.csca.englishTrack}
                </button>
                <button
                  type="button"
                  className={`${styles.trackBtn} ${cscaTrackLang === 'chinese' ? styles.trackBtnActive : ''}`}
                  aria-pressed={cscaTrackLang === 'chinese'}
                  onClick={() => setCscaTrackLang('chinese')}
                  data-testid="csca-track-chinese"
                >
                  {ui.csca.chineseTrack}
                </button>
              </div>
            </div>
          </div>

          <div className={styles.cscaResultGrid} role="region" aria-live="polite" data-testid="csca-prep-result">
            <div className={`${styles.resultBox} ${styles.resultBoxHighlight}`}>
              <h3 className={styles.resultBoxTitle}>{ui.csca.requiredHeading}</h3>
              <ul className={styles.subjectList}>
                {mappedSubjects.map((subj) => (
                  <li key={subj.en}>{subj[cscaCopyLang]}</li>
                ))}
              </ul>
              <h4 className={styles.resultBoxTitle} style={{ marginTop: '0.35rem' }}>
                {ui.csca.checkDepartmentHeading}
              </h4>
              <p className={styles.resultText}>{selectedFamily.optionalOrCheck[cscaCopyLang]}</p>
            </div>

            <div className={styles.resultBox}>
              <h3 className={styles.resultBoxTitle}>{ui.csca.focusTopicsHeading}</h3>
              <ul className={styles.plainList}>
                {selectedFamily.focusTopics.map((topic) => (
                  <li key={topic.en}>{topic[cscaCopyLang]}</li>
                ))}
              </ul>
            </div>

            <div className={styles.resultBox}>
              <h3 className={styles.resultBoxTitle}>{ui.csca.prepNoteHeading}</h3>
              <p className={styles.resultText}>{selectedFamily.prepNote[cscaCopyLang]}</p>
            </div>

            <div className={styles.resultBox}>
              <h3 className={styles.resultBoxTitle}>{ui.csca.exemptionHeading}</h3>
              <p className={styles.resultText}>{selectedFamily.exemptionNote[cscaCopyLang]}</p>
            </div>
          </div>

          <div className={styles.timelineSection}>
            <h3 className={styles.sideBoxTitle}>{ui.csca.timelineHeading}</h3>
            <div className={styles.timelineGrid}>
              {selectedFamily.timeline.map((step) => (
                <article key={step.window.en} className={styles.timelineCard}>
                  <span className={styles.timelineWindow}>{step.window[cscaCopyLang]}</span>
                  <h4 className={styles.timelineTitle}>{step.title[cscaCopyLang]}</h4>
                  <p className={styles.timelineAction}>{step.action[cscaCopyLang]}</p>
                </article>
              ))}
            </div>
          </div>

          <div className={styles.sourceFooter}>
            <a
              href="https://www.campuschina.org/"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.officialLink}
            >
              {ui.csca.officialSourceLabel} ↗
            </a>
            <LinkButton href={`/${locale}/collections/csc-2027-deadlines`} variant="secondary" size="small">
              {ui.csca.cscGuideCta} →
            </LinkButton>
          </div>
        </Card>
      </section>
    </div>
  )
}
