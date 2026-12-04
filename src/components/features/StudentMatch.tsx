'use client'

import Link from 'next/link'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import type { LaunchLocale } from '@/i18n/config'
import { getMessages } from '@/i18n/messages'
import { cvFeatureCopy, matchEvidenceCopy, mobileMatchCopy, studentMatchCopy } from '@/i18n/student-match'
import { cvMatchAnalysis, cvMatchEntry } from '@/i18n/cv-match-entry'
import { consultationLabels, programConsultationHref, serviceConsultationHref } from '@/i18n/program-consultation'
import { degreeLabels, languageLabel } from '@/lib/data/labels'
import { isProgramField, programFieldLabel, programFieldTaxonomy } from '@/lib/data/fields'
import { cvAcademicExcerpt, cvAnalysisExcerpt, cvStudyField } from '@/lib/cv-profile'
import { cvSuggestions, type MatchOpportunity, type MatchReason, type StudentProfile } from '@/lib/student-matching'
import { getTodayDate } from '@/lib/data/freshness'
import type { CVReadErrorCode } from '@/lib/cv-document'
import { Badge, Button, Card } from '@/components/ui'
import { FavoriteButton } from './FavoriteButton'
import { CvAnalysis } from './CvAnalysis'
import { StudentWorkspace } from './StudentWorkspace'
import { ProgramDeadlineCalendar } from './ProgramDeadlineCalendar'
import styles from './StudentMatch.module.css'

const initial = { education: '', budget: '', language: '', intake: '', degree: '', field: '' } satisfies StudentProfile
type Match = { row: MatchOpportunity; reasons: MatchReason[] }
type MatchResult = {
  matches: Match[]; nearMatches: Match[]; evaluatedOn: string
  totals: { matching: number; conflicts: number }
}

function EvidenceQuestions({ locale, row }: { locale: LaunchLocale; row: MatchOpportunity }) {
  const t = matchEvidenceCopy(locale)
  const m = getMessages(locale)
  const [question, setQuestion] = useState<'language' | 'deadline' | 'requirements'>('language')
  const evidence = question === 'language' ? row.languageConditions : question === 'deadline' ? row.deadline : row.education
  const source = evidence?.url || row.officialUrl
  return <details className={styles.conditions}>
    <summary>{t.heading}</summary>
    <div className={styles.questions} role="group" aria-label={t.heading}>
      {(['language', 'deadline', 'requirements'] as const).map(key => <Button key={key} variant="secondary"
        size="small" aria-pressed={question === key} onClick={() => setQuestion(key)}>{t[key]}</Button>)}
    </div>
    <div className={styles.answer} aria-live="polite">
      {!evidence ? <p>{t.unknown}</p>
        : typeof evidence.value === 'string' ? <p><time dateTime={evidence.value}>{evidence.value}</time></p>
          : <ul>{evidence.value.map((clause, index) => <li key={index}>{clause}</li>)}</ul>}
      {evidence && question === 'language' && <p>{t.languageNote}</p>}
      {source && <a href={source} target="_blank" rel="noreferrer">{m.common.officialSource} ↗</a>}
    </div>
  </details>
}

export function StudentMatch({ locale, intakeOptions, cvSiteKey, serviceRequestsEnabled = false, syncEnabled = false }: {
  locale: LaunchLocale; intakeOptions: readonly string[]; cvSiteKey?: string; serviceRequestsEnabled?: boolean; syncEnabled?: boolean
}) {
  const m = getMessages(locale), t = studentMatchCopy(locale), a = cvFeatureCopy(locale), ui = mobileMatchCopy(locale)
  const entry = cvMatchEntry(locale)
  const ai = cvMatchAnalysis(locale)
  const degree = degreeLabels(locale)
  const [suggestions, setSuggestions] = useState<Partial<StudentProfile>>({})
  const [edits, setEdits] = useState<Partial<StudentProfile>>({})
  const profile = { ...initial, ...suggestions, ...edits }
  const [confirmed, setConfirmed] = useState<StudentProfile | null>(null)
  const [result, setResult] = useState<MatchResult | null>(null)
  const [waiting, setWaiting] = useState(false)
  const [searchError, setSearchError] = useState(false)
  const [showAll, setShowAll] = useState(false)
  const [notice, setNotice] = useState('')
  const [reading, setReading] = useState(false)
  const [modelPhase, setModelPhase] = useState<'analyzing' | 'matching' | null>(null)
  const [fileName, setFileName] = useState('')
  const [manualOpen, setManualOpen] = useState(false)
  const [showQualification, setShowQualification] = useState(false)
  const [excerpt, setExcerpt] = useState<{ text: string; version: number } | null>(null)
  const readVersion = useRef(0)
  const readRequest = useRef<AbortController>(null)
  const matchRequest = useRef<AbortController>(null)
  const resultHeading = useRef<HTMLHeadingElement>(null)
  const filtersHeading = useRef<HTMLHeadingElement>(null)
  const progress = useRef<HTMLDivElement>(null)
  const cvFile = useRef<HTMLInputElement>(null)
  const chooseFile = useRef<HTMLButtonElement>(null)
  const showProfile = manualOpen || Boolean(fileName && !reading && !excerpt)

  useEffect(() => () => { readRequest.current?.abort(); matchRequest.current?.abort() }, [])
  useEffect(() => {
    if (!result) return
    resultHeading.current?.focus({ preventScroll: true })
    resultHeading.current?.scrollIntoView({ block: 'start' })
  }, [result])
  useEffect(() => {
    if (modelPhase === 'analyzing') progress.current?.scrollIntoView({ block: 'nearest' })
  }, [modelPhase])

  function openManualProfile() {
    setManualOpen(true)
    requestAnimationFrame(() => filtersHeading.current?.focus())
  }

  function resetMatch() {
    matchRequest.current?.abort()
    matchRequest.current = null
    setWaiting(false)
    setConfirmed(null)
    setResult(null)
    setSearchError(false)
    setShowAll(false)
  }

  function select(field: keyof StudentProfile, value: string) {
    resetMatch()
    setEdits(current => ({ ...current, [field]: value }))
  }

  function clearCv() {
    ++readVersion.current
    readRequest.current?.abort()
    readRequest.current = null
    resetMatch()
    setSuggestions({})
    setExcerpt(null)
    setReading(false)
    setModelPhase(null)
    setFileName('')
    setShowQualification(false)
    if (Object.values(edits).some(Boolean)) setManualOpen(true)
    setNotice(ui.cleared)
  }

  async function readCV(file?: File) {
    if (!file) return
    readRequest.current?.abort()
    const request = new AbortController()
    readRequest.current = request
    const version = ++readVersion.current
    resetMatch()
    setSuggestions({})
    setExcerpt(null)
    setNotice('')
    setReading(true)
    setModelPhase(null)
    setFileName(file.name)
    setShowQualification(false)
    try {
      const { readCVDocument } = await import('@/lib/cv-document')
      const text = await readCVDocument(file, request.signal)
      if (request.signal.aborted || version !== readVersion.current) return
      const suggested = cvSuggestions(text)
      const academicExcerpt = cvAcademicExcerpt(text)
      const field = cvStudyField(academicExcerpt)
      if (field) suggested.field = field
      setSuggestions(suggested)
      setShowQualification(Boolean(suggested.education))
      const shareable = cvSiteKey ? cvAnalysisExcerpt(text) : ''
      if (shareable) setExcerpt({ text: shareable, version })
      setNotice(shareable ? ai.sourceReady : Object.keys(suggested).length ? entry.identified : entry.unclear)
    } catch (error) {
      if (request.signal.aborted || version !== readVersion.current) return
      const code = (error as { code?: CVReadErrorCode })?.code
      setNotice(code && Object.hasOwn(t.fileErrors, code) ? t.fileErrors[code] : t.fileErrors.unreadable)
    } finally {
      if (!request.signal.aborted && version === readVersion.current) {
        readRequest.current = null
        setReading(false)
      }
    }
  }

  async function findPrograms(choices: StudentProfile) {
    if (reading || !Object.values(choices).some(Boolean) || matchRequest.current) return
    resetMatch()
    const request = new AbortController()
    matchRequest.current = request
    setWaiting(true)
    try {
      const response = await fetch('/api/student-match', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, signal: request.signal,
        body: JSON.stringify({ locale, profile: choices }),
      })
      if (!response.ok) throw new Error('student_match_unavailable')
      const matches = await response.json() as MatchResult
      if (request.signal.aborted) return
      setConfirmed(choices)
      setResult(matches)
    } catch {
      if (!request.signal.aborted) setSearchError(true)
    } finally {
      if (matchRequest.current === request) {
        matchRequest.current = null
        setWaiting(false)
      }
    }
  }

  async function matchAnalyzedCv(fields: Partial<StudentProfile>, version: number) {
    if (version !== readVersion.current) return
    const updatedSuggestions = {
      ...suggestions,
      ...fields,
      education: suggestions.education ?? fields.education,
    }
    setSuggestions(updatedSuggestions)
    if (updatedSuggestions.education) setShowQualification(true)
    const choices = { ...initial, ...updatedSuggestions, ...edits, education: edits.education ?? updatedSuggestions.education ?? '' }
    if (!Object.values(choices).some(Boolean)) {
      setNotice(ai.noProfile)
      setManualOpen(true)
      setModelPhase(null)
      return
    }
    setNotice(entry.identified)
    setModelPhase('matching')
    await findPrograms(choices)
    if (version === readVersion.current) setModelPhase(null)
  }

  function submitProfile(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!modelPhase) void findPrograms(profile)
  }

  const options = {
    degree: (['bachelor', 'master', 'doctorate', 'language', 'foundation', 'other'] as const).map(level => [level, degree[level]]),
    field: programFieldTaxonomy(locale).map(({ key, label }) => [key, label]),
    language: ['English', 'Chinese'].map(l => [l, languageLabel(l, locale)]),
    education: [['secondary', t.secondary], ['bachelor', degree.bachelor], ['master', degree.master], ['doctorate', degree.doctorate]],
    intake: intakeOptions.map(key => [key,
      key.slice(0, 4) + ' · ' + (key.endsWith('spring') ? m.programs.springIntake : m.programs.autumnIntake)]),
  }
  const labels = {
    education: t.education, budget: t.budget, language: m.programs.languageFilter,
    intake: m.programs.intake, degree: a.degree, field: a.field,
  }
  const statusLabels = {
    open: m.common.openNow, upcoming: m.programs.upcoming, closed: m.programs.applicationsClosed,
    rolling: m.programs.rolling, 'dates-published': m.programs.datePublished,
    'not-announced': m.programs.notAnnounced, 'previous-cycle': m.programs.previousCycle,
  }
  const amount = new Intl.NumberFormat(locale, { style: 'currency', currency: 'CNY', minimumFractionDigits: 0 })
  const conflictingFields = [...new Set(result?.nearMatches.flatMap(({ reasons }) =>
    reasons.filter(reason => reason.state === 'conflict').map(reason => reason.key)))]
  function reasonValue(row: MatchOpportunity, key: keyof StudentProfile) {
    const value = row[key]?.value
    if (value == null || key === 'budget') return null
    if (key === 'field' && typeof value === 'string' && isProgramField(value)) return programFieldLabel(value, locale)
    if (key === 'degree') return degree[value as keyof typeof degree]
    if (key === 'language' && Array.isArray(value)) return value.map(item => languageLabel(item, locale)).join(' · ')
    return Array.isArray(value) ? value.join(' · ') : value
  }
  function selectField(key: keyof typeof options) {
    return <label className="field" key={key}>{labels[key]}
      <select value={profile[key]} onChange={event => select(key, event.target.value)}>
        <option value="">{m.common.all}</option>
        {options[key].map(([value, label]) => <option key={value} value={value}>{label}</option>)}
      </select>
    </label>
  }

  return <div className={styles.workspace}>
    <section className={styles.entry} aria-labelledby="cv-match-title">
      <div className={styles.entryCopy}>
        <h1 id="cv-match-title">{entry.title}</h1>
        <p>{entry.description}</p>
      </div>
      <div className={styles.uploadArea}>
        <span className={styles.documentIcon} aria-hidden="true" />
        <div className={styles.uploadContent}>
          <input ref={cvFile} type="file" hidden aria-label={t.cv}
            accept=".pdf,.docx,.doc,.txt,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,text/plain"
            onChange={event => { const file = event.target.files?.[0]; event.target.value = ''; void readCV(file) }} />
          <Button ref={chooseFile} className={styles.uploadButton} size="large" onClick={() => cvFile.current?.click()}
            isLoading={reading} loadingLabel={t.reading} aria-describedby="cv-formats cv-local">{entry.upload}</Button>
          <p id="cv-formats" className={styles.formats}>{entry.formats}</p>
        </div>
      </div>
      <p id="cv-local" className={styles.privacy}>{entry.local} <Link href={`/${locale}/privacy`}>{ui.privacyLink}</Link></p>
      {(reading || notice || fileName) && <div className={styles.fileStatus}>
        {fileName && <span className={styles.fileName} dir="auto">{fileName}</span>}
        {(reading || notice) && <p role="status">{reading ? t.reading : notice}</p>}
        {fileName && <Button variant="secondary" size="small" onClick={() => { clearCv(); chooseFile.current?.focus() }}>{ui.clearCv}</Button>}
      </div>}
      {modelPhase && <div ref={progress} role="status" className={styles.progress}>
        <div className={styles.progressTrack} aria-hidden="true"><span /></div>
        <strong>{modelPhase === 'analyzing' ? ai.readingTitle : ai.matchingTitle}</strong>
        <p>{modelPhase === 'analyzing' ? ai.readingDetail : ai.matchingDetail}</p>
      </div>}
      {cvSiteKey && excerpt && <div className={styles.cvAnalysis}>
        <CvAnalysis key={excerpt.version} locale={locale} siteKey={cvSiteKey}
          initialExcerpt={excerpt.text} matching={modelPhase === 'matching'}
          onStart={() => {
            resetMatch()
            setModelPhase('analyzing')
          }}
          onFailure={() => {
            if (excerpt.version !== readVersion.current) return
            setModelPhase(null)
            setManualOpen(true)
          }}
          onProfile={fields => void matchAnalyzedCv(fields, excerpt.version)} />
      </div>}
      {!showProfile && <div className={styles.manual}>
        <Button variant="secondary" aria-expanded={false} onClick={openManualProfile}>{entry.manual}</Button>
      </div>}
    </section>

    {showProfile && <Card as="section" className={styles.formCard} aria-labelledby="match-filters">
      <h2 id="match-filters" ref={filtersHeading} tabIndex={-1}>{fileName ? entry.review : ui.plans}</h2>
      <form className={styles.form} onSubmit={submitProfile} autoComplete="off">
        <fieldset className={styles.profileFields} disabled={Boolean(modelPhase)}>
        <div className={styles.fields}>
          {(['degree', 'field', 'language'] as const).map(selectField)}
          {showQualification && selectField('education')}
        </div>
        <details className={styles.conditions} open={profile.budget || profile.intake ? true : undefined}>
          <summary>{entry.moreFilters}</summary>
          <div className={styles.fields}>
            {!showQualification && selectField('education')}
            {selectField('intake')}
            <label className="field">{t.budget}<input inputMode="numeric" pattern="[0-9]{1,9}" maxLength={9}
              value={profile.budget} onChange={event => select('budget', event.target.value)} /></label>
          </div>
        </details>
        <div className={styles.submit}>
          <Button type="submit" disabled={reading || !Object.values(profile).some(Boolean)} isLoading={waiting} loadingLabel={ui.searching}>{t.submit}</Button>
        </div>
        </fieldset>
        {searchError && <p role="status">{ui.unavailable}</p>}
      </form>
    </Card>}

    {result && <section className={styles.results} aria-labelledby="match-results">
      <div className={styles.resultHeading}>
        <h2 ref={resultHeading} id="match-results" tabIndex={-1}>{ui.shortlist}</h2>
        <time dateTime={result.evaluatedOn}>{result.evaluatedOn}</time>
      </div>
      {result.evaluatedOn !== getTodayDate() && <p role="status">{m.common.stale}</p>}
      {!result.matches.length && <Card className={styles.empty}>
        <p role="status">{t.empty}</p>
        {conflictingFields.length > 0 && <ul>{conflictingFields.map(key => <li key={key}>{labels[key]}</li>)}</ul>}
        <Button variant="secondary" onClick={openManualProfile}>{ui.reviewFilters}</Button>
      </Card>}
      <div className={styles.cards}>
        {result.matches.slice(0, showAll ? 5 : 3).map(({ row, reasons }) => <Card key={row.cycleId} className={styles.matchCard}>
          <div className={styles.metadata}>
            <span>{[row.university, row.year, row.track ? languageLabel(row.track, locale) : '', row.round].filter(Boolean).join(' · ')}</span>
            {row.applicationState && <Badge tone={row.applicationState === 'open' || row.applicationState === 'rolling' ? 'jade' : 'neutral'}>
              {statusLabels[row.applicationState]}
            </Badge>}
          </div>
          <h3><Link href={`/${locale}/programs/${row.slug}`}>{row.name}</Link></h3>
          {(row.budget || row.duration || row.deadline) && <dl className={styles.facts}>
            {row.budget && <div><dt>{ui.annualTuition}</dt><dd>{amount.format(row.budget.value)}</dd></div>}
            {row.duration && <div><dt>{m.common.duration}</dt><dd>{row.duration.value}</dd></div>}
            {row.deadline && <div><dt>{m.common.deadline}</dt><dd><time dateTime={row.deadline.value}>{row.deadline.value}</time></dd></div>}
          </dl>}
          <dl className={styles.reasons}>{reasons.map(reason => <div key={reason.key}>
            <dt>{labels[reason.key]}</dt>
            <dd>{t[reason.state]}{reasonValue(row, reason.key) && <> · {reasonValue(row, reason.key)}</>}
              {reason.url && <> · <a href={reason.url} target="_blank" rel="noreferrer">{m.common.officialSource} ↗</a></>}</dd>
          </div>)}</dl>
          <EvidenceQuestions locale={locale} row={row} />
          <div className={styles.actions}>
            <FavoriteButton programId={row.id} saveLabel={m.common.save} savedLabel={m.common.saved} />
            {row.officialUrl && <a className="text-link" href={row.officialUrl} target="_blank" rel="noreferrer">{m.common.officialSource} ↗</a>}
            {row.applicationUrl && (row.applicationState === 'open' || row.applicationState === 'rolling') &&
              result.evaluatedOn === getTodayDate() && <a className="text-link" href={row.applicationUrl} target="_blank" rel="noreferrer">{m.common.applyOfficial} ↗</a>}
            <ProgramDeadlineCalendar locale={locale} row={row} evaluatedOn={result.evaluatedOn} />
            {serviceRequestsEnabled && <Link className="text-link" href={programConsultationHref(locale, row.slug)}>{consultationLabels[locale]}</Link>}
          </div>
        </Card>)}
      </div>
      {result.matches.length > 3 && <Button variant="secondary" aria-expanded={showAll} onClick={() => setShowAll(value => !value)}>
        {showAll ? ui.showLess : ui.showMore}
      </Button>}
      {result.nearMatches.length > 0 && <details className={styles.alternatives} open={!result.matches.length || undefined}>
        <summary>{ui.nearMatches}</summary>
        <p>{ui.nearMatchHint}</p>
        <ul>{result.nearMatches.map(({ row, reasons }) => <li key={row.cycleId}>
          <Link className="text-link" href={`/${locale}/programs/${row.slug}`}>{row.name}</Link> · {row.university} · {row.year}
          {reasons.filter(reason => reason.state === 'conflict').map(reason => <p key={reason.key}>
            {labels[reason.key]} · {reason.key === 'budget' && row.budget ? amount.format(row.budget.value) : reasonValue(row, reason.key)}
            {reason.url && <> · <a href={reason.url} target="_blank" rel="noreferrer">{m.common.officialSource} ↗</a></>}
          </p>)}
        </li>)}</ul>
      </details>}
    </section>}

    {syncEnabled && <StudentWorkspace locale={locale} enabled={syncEnabled} confirmed={confirmed} onRestore={preferences => {
      clearCv()
      setEdits({ ...initial, ...preferences })
      setManualOpen(true)
      setNotice('')
    }} />}
    {result?.matches.length && serviceRequestsEnabled ? <Card className={styles.matchCard}>
      <h2>{a.serviceHeading}</h2>
      <p>{a.serviceDetail}</p>
      <div className={styles.actions}>
        <Link href={serviceConsultationHref(locale, 'application-writing', result.matches[0]?.row.slug)}>{a.writing}</Link>
        <Link href={serviceConsultationHref(locale, 'school-selection', result.matches[0]?.row.slug)}>{a.selection}</Link>
      </div>
    </Card> : null}
    <nav className={styles.quickLinks} aria-label={ui.plans}>
      <Link className="text-link" href={`/${locale}/programs`}>{ui.programs}</Link>
      <Link className="text-link" href={`/${locale}/universities`}>{ui.universities}</Link>
    </nav>
  </div>
}
