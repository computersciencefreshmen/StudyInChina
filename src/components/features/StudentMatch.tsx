'use client'

import Link from 'next/link'
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore, type FormEvent } from 'react'
import { trackGrowth } from '@/lib/growth/client'
import type { LaunchLocale } from '@/i18n/config'
import { getMessages } from '@/i18n/messages'
import { cvFeatureCopy, mobileMatchCopy, studentMatchCopy } from '@/i18n/student-match'
import { cvMatchAnalysis, cvMatchEntry, cvSummaryCopy } from '@/i18n/cv-match-entry'
import { matchResultsCopy, type PoolBannerCounts } from '@/i18n/match-results'
import { serviceConsultationHref } from '@/i18n/program-consultation'
import type { CaseMatchContext } from '@/lib/cases/discovery'
import { clearTuitionLimit, pendingTuitionLimit } from '@/lib/cases/tuition-handoff'
import type { UniversityMatchContext } from '@/lib/university-admissions'
import { degreeLabels, languageLabel } from '@/lib/data/labels'
import { isProgramField, programFieldLabel, programFieldTaxonomy } from '@/lib/data/fields'
import type {
  CvDeepInsights,
  ProgramCycleAdvisorState,
  ProgramFitFactCategory,
  ProgramFitSupplementaryFact,
} from '@/lib/cv-insights-types'
import { cvAcademicExcerpt, cvAnalysisExcerptWithMeta, cvStudyField } from '@/lib/cv-profile'
import {
  emptyPersistedMatchState,
  MATCH_STORAGE_KEY,
  readMatchStorage,
  sanitizePersistedMatchState,
  writeMatchStorage,
  type PersistedChecklistState,
  type PersistedMatchWorkspaceState,
} from '@/lib/student-match-storage'
import {
  cvAcademicSummary,
  extractApplicantProfileSignals,
  type ApplicantProfileSignals,
  type ApplicantTier,
  type CvAcademicSummary,
  type StudentProfile,
} from '@/lib/student-matching'
import type { CVReadErrorCode } from '@/lib/cv-document'
import { Button, Card } from '@/components/ui'
import { CvAnalysis } from './CvAnalysis'
import { StudentWorkspace } from './StudentWorkspace'
import { MatchResults, type MatchResult } from './MatchResults'
import styles from './StudentMatch.module.css'

const initial = { education: '', budget: '', language: '', intake: '', degree: '', field: '' } satisfies StudentProfile
const pasteRecoveryCodes = new Set<CVReadErrorCode>(['imageOnly', 'noText', 'protectedPdf', 'legacyWord', 'unreadable'])
const MATCH_STORAGE_EVENT = 'studycn:match:state:changed'
const EMPTY_MATCH_SNAPSHOT = ''

function subscribeMatchStorage(callback: () => void) {
  window.addEventListener('storage', callback)
  window.addEventListener(MATCH_STORAGE_EVENT, callback)
  return () => {
    window.removeEventListener('storage', callback)
    window.removeEventListener(MATCH_STORAGE_EVENT, callback)
  }
}

function getMatchStorageSnapshot(): string {
  try {
    return window.localStorage.getItem(MATCH_STORAGE_KEY) ?? EMPTY_MATCH_SNAPSHOT
  } catch {
    return EMPTY_MATCH_SNAPSHOT
  }
}

type RecognizedCv = CvAcademicSummary & { field?: string; scannedPages?: number; ocrPages?: number }
type ProgressStage = 'reading' | 'ocr' | 'verifying' | 'analyzing' | 'matching'

function enrichWithCvSignals(choices: StudentProfile, summary: RecognizedCv | null, insights: CvDeepInsights | null): StudentProfile {
  const next: StudentProfile = { ...choices }
  if (summary?.inProgressEducation) {
    next.inProgressLevel = summary.inProgressEducation.level
    if (summary.inProgressEducation.expectedYear) {
      const m = summary.inProgressEducation.expectedMonth
      next.expectedGraduation = m
        ? `${summary.inProgressEducation.expectedYear}-${String(m).padStart(2, '0')}`
        : String(summary.inProgressEducation.expectedYear)
    }
  }
  if (summary?.languageScores.length) {
    next.languageScores = summary.languageScores
  }
  if (insights?.focusKeywords.length) {
    next.focusKeywords = insights.focusKeywords
  }
  if (!next.applicantTier) {
    delete next.applicantTier
  }
  return next
}

export function StudentMatch({ locale, intakeOptions, cvAnalysisEnabled, cvSiteKey, m4FitEnabled = false, serviceRequestsEnabled = false, syncEnabled = false, initialFilters, caseContext, guideSubject, school, poolStats }: {
  locale: LaunchLocale; intakeOptions: readonly string[]; cvAnalysisEnabled?: boolean; cvSiteKey?: string; m4FitEnabled?: boolean; serviceRequestsEnabled?: boolean; syncEnabled?: boolean
  initialFilters?: Partial<StudentProfile>; caseContext?: CaseMatchContext; poolStats?: PoolBannerCounts
  guideSubject?: CaseMatchContext['subject']
  school?: UniversityMatchContext
}) {
  const cvEnabled = Boolean(cvAnalysisEnabled ?? cvSiteKey)
  const m = getMessages(locale), t = studentMatchCopy(locale), a = cvFeatureCopy(locale), ui = mobileMatchCopy(locale)
  const entry = cvMatchEntry(locale)
  const ai = cvMatchAnalysis(locale)
  const summaryCopy = cvSummaryCopy(locale)
  const resCopy = matchResultsCopy(locale)
  const degree = degreeLabels(locale)
  const hasInitialFilters = Boolean(initialFilters?.degree || initialFilters?.field || initialFilters?.language)
  const [suggestions, setSuggestions] = useState<Partial<StudentProfile>>({})
  const [tuition] = useState(() => pendingTuitionLimit(caseContext?.href))
  useEffect(() => { clearTuitionLimit(tuition) }, [tuition])
  const [edits, setEdits] = useState<Partial<StudentProfile>>(() => ({
    ...(hasInitialFilters && initialFilters ? initialFilters : {}),
    ...(tuition ? { budget: tuition.budget } : {}),
  }))
  const profile = { ...initial, ...suggestions, ...edits }
  const [confirmed, setConfirmed] = useState<StudentProfile | null>(null)
  const [lastAttempted, setLastAttempted] = useState<StudentProfile | null>(null)
  const [result, setResult] = useState<MatchResult | null>(null)
  const [waiting, setWaiting] = useState(false)
  const [searchError, setSearchError] = useState(false)
  const [m4Conflict, setM4Conflict] = useState('')
  const [m4Insights, setM4Insights] = useState<CvDeepInsights | null>(null)
  const [consentedExcerpt, setConsentedExcerpt] = useState<string | undefined>(undefined)
  const rawStored = useSyncExternalStore(subscribeMatchStorage, getMatchStorageSnapshot, () => EMPTY_MATCH_SNAPSHOT)
  const persistedState = useMemo(() => {
    if (!rawStored) return emptyPersistedMatchState()
    try {
      return sanitizePersistedMatchState(JSON.parse(rawStored))
    } catch {
      return emptyPersistedMatchState()
    }
  }, [rawStored])
  const sharedFacts = persistedState.sharedFacts
  const [notice, setNotice] = useState('')
  const [reading, setReading] = useState(false)
  const [ocrState, setOcrState] = useState<{ page: number; totalPages: number } | null>(null)
  const [verifying, setVerifying] = useState(false)
  const [modelPhase, setModelPhase] = useState<'analyzing' | 'matching' | null>(null)
  const [fileName, setFileName] = useState('')
  const [cvSummary, setCvSummary] = useState<RecognizedCv | null>(null)
  const [cvSignals, setCvSignals] = useState<ApplicantProfileSignals | null>(null)
  const [pasteOpen, setPasteOpen] = useState(false)
  const [pastedText, setPastedText] = useState('')
  const [manualOpen, setManualOpen] = useState(hasInitialFilters || Boolean(school))
  const [limitSubject, setLimitSubject] = useState(true)
  const [limitSchool, setLimitSchool] = useState(true)
  const [preferExample, setPreferExample] = useState(true)
  const canPrefer = !fileName && caseContext && !school && !profile.focusKeywords?.length
    && profile.field === (initialFilters?.field ?? '') && profile.degree === initialFilters?.degree
    && profile.language === (initialFilters?.language ?? '')
    && (caseContext.subject ? limitSubject : profile.applicantTier !== 'distinguished')
  const subject = !fileName && profile.field === initialFilters?.field && profile.degree === initialFilters?.degree
    ? caseContext?.subject ?? guideSubject : undefined
  const activeSubject = limitSubject ? subject : undefined
  // When both filters are active, broaden the university first. A student
  // looking for MBBS should not be taken to unrelated degrees automatically.
  const resultScope = limitSchool && school
    ? activeSubject ? { ...school, label: school.label + ' · ' + activeSubject.label } : school
    : activeSubject
  const [showQualification, setShowQualification] = useState(false)
  const [excerpt, setExcerpt] = useState<{ text: string; weakFallback: boolean; version: number } | null>(null)
  const readVersion = useRef(0)
  const readRequest = useRef<AbortController>(null)
  const matchRequest = useRef<AbortController>(null)
  const resultHeading = useRef<HTMLHeadingElement>(null)
  const filtersHeading = useRef<HTMLHeadingElement>(null)
  const progress = useRef<HTMLDivElement>(null)
  const cvFile = useRef<HTMLInputElement>(null)
  const chooseFile = useRef<HTMLButtonElement>(null)
  const showProfile = manualOpen || Boolean(fileName && !reading && !excerpt)

  const activeStage: ProgressStage | null = reading ? (ocrState ? 'ocr' : 'reading')
    : modelPhase === 'analyzing' ? 'analyzing'
      : modelPhase === 'matching' || waiting ? 'matching'
        : verifying ? 'verifying'
          : null

  useEffect(() => () => { readRequest.current?.abort(); matchRequest.current?.abort() }, [])
  useEffect(() => {
    if (typeof window === 'undefined') return
    const params = new URLSearchParams(window.location.search)
    if (params.get('checkout') !== 'success') return
    void fetch('/api/billing/entitlements', { cache: 'no-store' })
      .then(() => {
        window.dispatchEvent(new Event('studycn:student-session-changed'))
      })
      .catch(() => undefined)
  }, [])
  useEffect(() => {
    if (!result) return
    resultHeading.current?.focus({ preventScroll: true })
    resultHeading.current?.scrollIntoView({ block: 'start' })
  }, [result])
  useEffect(() => {
    if (modelPhase === 'analyzing') progress.current?.scrollIntoView({ block: 'nearest' })
  }, [modelPhase])

  const handleVerifyingChange = useCallback((next: boolean) => setVerifying(next), [])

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
  }

  const commitPersistedState = useCallback(
    (updater: (prev: PersistedMatchWorkspaceState) => Partial<PersistedMatchWorkspaceState>) => {
      const next = writeMatchStorage(updater(readMatchStorage()))
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new Event(MATCH_STORAGE_EVENT))
      }
      return next
    },
    [],
  )

  const handleChecklistChange = useCallback(
    (updater: (prev: PersistedChecklistState) => PersistedChecklistState) => {
      commitPersistedState(prev => ({ ...prev, checklist: updater(prev.checklist) }))
    },
    [commitPersistedState],
  )

  const handleAdvisorCacheChange = useCallback(
    (updater: (prev: Record<string, ProgramCycleAdvisorState>) => Record<string, ProgramCycleAdvisorState>) => {
      commitPersistedState(prev => ({ ...prev, advisorCache: updater(prev.advisorCache) }))
    },
    [commitPersistedState],
  )

  function addSharedFacts(incoming: Array<{ category: ProgramFitFactCategory; text: string }>): ProgramFitSupplementaryFact[] {
    const current = readMatchStorage().sharedFacts
    const seen = new Set(current.map(item => item.text.toLowerCase()))
    const added: ProgramFitSupplementaryFact[] = []
    for (const entryFact of incoming) {
      const clean = entryFact.text.trim().slice(0, 160)
      if (!clean || seen.has(clean.toLowerCase())) continue
      seen.add(clean.toLowerCase())
      added.push({ id: `fact-${Date.now()}-${added.length}`, category: entryFact.category, text: clean })
    }
    if (added.length === 0) return current
    const next = commitPersistedState(prev => ({
      ...prev,
      sharedFacts: [...prev.sharedFacts, ...added].slice(0, 6),
    }))
    return next.sharedFacts
  }

  function removeSharedFact(factId: string) {
    commitPersistedState(prev => ({
      ...prev,
      sharedFacts: prev.sharedFacts.filter(fact => fact.id !== factId),
    }))
  }

  function select(field: keyof StudentProfile, value: string) {
    setSearchError(false)
    setM4Conflict('')
    setEdits(current => ({ ...current, [field]: value }))
  }

  function clearCv() {
    ++readVersion.current
    readRequest.current?.abort()
    readRequest.current = null
    resetMatch()
    setLastAttempted(null)
    setM4Conflict('')
    setM4Insights(null)
    setConsentedExcerpt(undefined)
    commitPersistedState(prev => ({ ...prev, sharedFacts: [] }))
    setSuggestions({})
    setCvSummary(null)
    setCvSignals(null)
    setExcerpt(null)
    setReading(false)
    setOcrState(null)
    setVerifying(false)
    setModelPhase(null)
    setFileName('')
    setPasteOpen(false)
    setPastedText('')
    setShowQualification(false)
    if (Object.values(edits).some(Boolean)) setManualOpen(true)
    setNotice(ui.cleared)
  }

  function cancelActiveWork() {
    if (reading) {
      ++readVersion.current
      readRequest.current?.abort()
      readRequest.current = null
      setReading(false)
      setOcrState(null)
      setFileName('')
      setNotice(ai.cancelled)
      return
    }
    if (matchRequest.current) {
      matchRequest.current.abort()
      matchRequest.current = null
      setWaiting(false)
      setModelPhase(null)
      setNotice(ai.cancelled)
    }
  }

  function applyParsedCvText(text: string, version: number, scannedPages = 0, ocrPages = 0) {
    const summary = cvAcademicSummary(text)
    const signals = extractApplicantProfileSignals(text)
    const suggested: Partial<StudentProfile> = {}
    if (summary.completedEducation) {
      suggested.education = summary.completedEducation
    } else if (summary.inProgressEducation?.level === 'bachelor') {
      suggested.education = 'bachelor'
      suggested.inProgressLevel = 'bachelor'
      if (summary.inProgressEducation.expectedYear) {
        const m = summary.inProgressEducation.expectedMonth
        suggested.expectedGraduation = m
          ? `${summary.inProgressEducation.expectedYear}-${String(m).padStart(2, '0')}`
          : String(summary.inProgressEducation.expectedYear)
      }
    }
    if (summary.language) suggested.language = summary.language
    const academicExcerpt = cvAcademicExcerpt(text)
    const field = cvStudyField(academicExcerpt)
    if (field) suggested.field = field
    const suggestedDegree = signals.intendedDegree ?? (
      suggested.education === 'bachelor' || summary.inProgressEducation?.level === 'bachelor'
        ? 'master'
        : suggested.education === 'master'
          ? 'doctorate'
          : suggested.education === 'secondary'
            ? 'bachelor'
            : undefined
    )
    if (suggestedDegree) suggested.degree = suggestedDegree
    if (signals.applicantTier !== 'standard') suggested.applicantTier = signals.applicantTier
    setSuggestions(suggested)
    setCvSignals(signals)
    setM4Conflict('')
    setCvSummary({
      ...summary,
      ...(field ? { field } : {}),
      ...(scannedPages > 0 ? { scannedPages } : {}),
      ...(ocrPages > 0 ? { ocrPages } : {}),
    })
    setShowQualification(Boolean(suggested.education || summary.ambiguousEducation || summary.inProgressEducation))
    const shareable = cvEnabled ? cvAnalysisExcerptWithMeta(text) : { text: '', weakFallback: false }
    if (shareable.text) setExcerpt({ text: shareable.text, weakFallback: shareable.weakFallback, version })
    setNotice(shareable.text ? ai.sourceReady : Object.keys(suggested).length ? entry.identified : entry.unclear)
  }

  async function readCV(file?: File) {
    if (!file) return
    readRequest.current?.abort()
    const request = new AbortController()
    readRequest.current = request
    const version = ++readVersion.current
    resetMatch()
    setLastAttempted(null)
    setM4Conflict('')
    setM4Insights(null)
    setConsentedExcerpt(undefined)
    setSuggestions({})
    setCvSummary(null)
    setCvSignals(null)
    setExcerpt(null)
    setNotice('')
    setReading(true)
    setOcrState(null)
    setVerifying(false)
    setModelPhase(null)
    setPasteOpen(false)
    setFileName(file.name)
    setShowQualification(false)
    try {
      const { readCVDocumentDetailed } = await import('@/lib/cv-document')
      const { text, scannedPages, ocrPages } = await readCVDocumentDetailed(file, {
        signal: request.signal,
        locale,
        onProgress: progressEvent => {
          if (request.signal.aborted || version !== readVersion.current) return
          if (progressEvent.phase === 'ocr') {
            setOcrState({ page: progressEvent.page ?? 1, totalPages: progressEvent.totalPages ?? 1 })
          }
        },
      })
      if (request.signal.aborted || version !== readVersion.current) return
      applyParsedCvText(text, version, scannedPages ?? 0, ocrPages ?? 0)
    } catch (error) {
      if (request.signal.aborted || version !== readVersion.current) return
      const code = (error as { code?: CVReadErrorCode })?.code
      setNotice(code && Object.hasOwn(t.fileErrors, code) ? t.fileErrors[code] : t.fileErrors.unreadable)
      if (!code || pasteRecoveryCodes.has(code)) setPasteOpen(true)
    } finally {
      if (!request.signal.aborted && version === readVersion.current) {
        readRequest.current = null
        setReading(false)
        setOcrState(null)
      }
    }
  }

  function applyPastedCv() {
    const clean = pastedText.trim()
    if (!clean) return
    readRequest.current?.abort()
    readRequest.current = null
    const version = ++readVersion.current
    resetMatch()
    setLastAttempted(null)
    setM4Conflict('')
    setM4Insights(null)
    setConsentedExcerpt(undefined)
    setSuggestions({})
    setCvSummary(null)
    setCvSignals(null)
    setExcerpt(null)
    setReading(false)
    setOcrState(null)
    setVerifying(false)
    setModelPhase(null)
    setFileName(summaryCopy.pasteSource)
    setPasteOpen(false)
    applyParsedCvText(clean, version)
  }

  async function findPrograms(choices: StudentProfile, { restrict = limitSubject, thisSchool = limitSchool } = {}) {
    const hasCore = Boolean(choices.education || choices.language || choices.budget || choices.intake || choices.degree || choices.field)
    if (reading || !hasCore || matchRequest.current) return
    setSearchError(false)
    trackGrowth('match_start')
    setLastAttempted(choices)
    const request = new AbortController()
    matchRequest.current = request
    setWaiting(true)
    try {
      const response = await fetch('/api/student-match', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, signal: request.signal,
        body: JSON.stringify({
          locale, profile: choices,
          programScope: restrict && choices.degree === initialFilters?.degree && choices.field === initialFilters?.field
            ? subject?.key : undefined,
          school: thisSchool ? school?.slug : undefined,
          preferredCase: canPrefer && preferExample && (restrict || !caseContext?.subject) ? caseContext?.slug : undefined,
        }),
      })
      if (!response.ok) throw new Error('student_match_unavailable')
      const matches = await response.json() as MatchResult
      if (request.signal.aborted) return
      setConfirmed(choices)
      setResult(matches)
      trackGrowth('match_complete')
      // Near misses and soft fallback suggestions alone don't count as matches.
      if (matches.totals.matching > 0) trackGrowth('match_with_results')
      else trackGrowth('match_empty')
      if ((matches.totals.confirmed ?? 0) > 0) trackGrowth('match_verified')
    } catch {
      if (!request.signal.aborted) {
        trackGrowth('match_failed')
        setResult(null)
        setSearchError(true)
      }
    } finally {
      if (matchRequest.current === request) {
        matchRequest.current = null
        setWaiting(false)
      }
    }
  }

  async function matchAnalyzedCv(fields: Partial<StudentProfile>, version: number, insights?: CvDeepInsights, sharedExcerpt?: string) {
    if (version !== readVersion.current) return
    if (insights) setM4Insights(insights)
    if (sharedExcerpt) setConsentedExcerpt(sharedExcerpt)

    // Guard 1: Never allow AI analysis to promote an in-progress/expected Master/Doctorate into completed education.
    // Current/expected Bachelor candidates are allowed to populate editable Bachelor with an explicit badge.
    const inProgressLeak = Boolean(
      fields.education
      && !suggestions.education
      && cvSummary?.inProgressEducation?.level === fields.education
      && fields.education !== 'bachelor',
    )
    // Guard 2: Stop for student confirmation when AI analysis disagrees with explicit local parsing.
    const eduMismatch = Boolean(suggestions.education && fields.education && suggestions.education !== fields.education)
    const fieldMismatch = Boolean(suggestions.field && fields.field && suggestions.field !== fields.field)

    const safeEducation = inProgressLeak
      ? suggestions.education
      : (suggestions.education ?? fields.education ?? (fields.inProgressLevel === 'bachelor' ? 'bachelor' : undefined))
    const safeField = fieldMismatch ? suggestions.field : (suggestions.field ?? fields.field)
    const nextDegree = suggestions.degree ?? fields.degree ?? (
      safeEducation === 'bachelor' || fields.inProgressLevel === 'bachelor'
        ? 'master'
        : safeEducation === 'master'
          ? 'doctorate'
          : safeEducation === 'secondary'
            ? 'bachelor'
            : undefined
    )
    const tierOrder: Record<ApplicantTier, number> = { standard: 0, strong: 1, distinguished: 2 }
    const mergedTier = (() => {
      const local = suggestions.applicantTier
      const aiTier = fields.applicantTier
      if (!local) return aiTier
      if (!aiTier) return local
      return tierOrder[aiTier] > tierOrder[local] ? aiTier : local
    })()
    const updatedSuggestions: Partial<StudentProfile> = {
      ...suggestions,
      ...(safeField ? { field: safeField } : {}),
      ...(safeEducation ? { education: safeEducation } : {}),
      ...(fields.inProgressLevel && !suggestions.inProgressLevel ? { inProgressLevel: fields.inProgressLevel } : {}),
      ...(nextDegree ? { degree: nextDegree } : {}),
      ...(!suggestions.language && fields.language ? { language: fields.language } : {}),
      ...(mergedTier && mergedTier !== 'standard' ? { applicantTier: mergedTier } : {}),
    }
    setSuggestions(updatedSuggestions)
    if (updatedSuggestions.education || inProgressLeak || eduMismatch) setShowQualification(true)
    if (updatedSuggestions.field || updatedSuggestions.education || fields.inProgressLevel) {
      setCvSummary(current => current ? {
        ...current,
        ...(updatedSuggestions.education && !current.completedEducation && !current.inProgressEducation
          ? { completedEducation: updatedSuggestions.education as CvAcademicSummary['completedEducation'] } : {}),
        ...(fields.inProgressLevel && !current.inProgressEducation && !current.completedEducation
          ? { inProgressEducation: { level: fields.inProgressLevel } } : {}),
        ...(updatedSuggestions.field ? { field: updatedSuggestions.field } : {}),
      } : current)
    }

    if (inProgressLeak || eduMismatch || fieldMismatch) {
      setM4Conflict(inProgressLeak ? ai.conflictInProgress : ai.conflictMismatch)
      setManualOpen(true)
      setModelPhase(null)
      return
    }

    const baseChoices: StudentProfile = { ...initial, ...updatedSuggestions, ...edits, education: edits.education ?? updatedSuggestions.education ?? '' }
    const hasCore = Boolean(baseChoices.education || baseChoices.language || baseChoices.budget || baseChoices.intake || baseChoices.degree || baseChoices.field)
    if (!hasCore) {
      setNotice(ai.noProfile)
      setManualOpen(true)
      setModelPhase(null)
      return
    }
    setNotice(entry.identified)
    setModelPhase('matching')
    await findPrograms(enrichWithCvSignals(baseChoices, cvSummary, insights ?? m4Insights))
    if (version === readVersion.current) setModelPhase(null)
  }

  function submitProfile(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!modelPhase) {
      setM4Conflict('')
      void findPrograms(enrichWithCvSignals(profile, cvSummary, m4Insights))
    }
  }

  const educationLabel = (level: string) => level === 'secondary' ? t.secondary : degree[level as keyof typeof degree] ?? level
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
  const showExpectedBachelorBadge = Boolean(
    profile.education === 'bachelor'
    && !cvSummary?.completedEducation
    && cvSummary?.inProgressEducation?.level === 'bachelor',
  )
  function selectField(key: keyof typeof options) {
    return <label className="field" key={key}>{labels[key]}
      <select value={profile[key] ?? ''} onChange={event => select(key, event.target.value)}>
        <option value="">{m.common.all}</option>
        {options[key].map(([value, label]) => <option key={value} value={value}>{label}</option>)}
      </select>
      {key === 'education' && showExpectedBachelorBadge && (
        <span className={styles.expectedEduBadge} data-testid="expected-bachelor-badge">{t.expectedBachelorBadge}</span>
      )}
    </label>
  }

  const hasSummaryDetails = Boolean(cvSummary && (
    cvSummary.completedEducation || cvSummary.inProgressEducation || cvSummary.field
    || cvSummary.languageScores.length || cvSummary.ambiguousEducation || (cvSummary.scannedPages ?? 0) > 0
    || (cvSummary.ocrPages ?? 0) > 0 || (cvSignals && cvSignals.indicators.length > 0)
  ))

  const stageOrder: Array<{ key: ProgressStage | 'ready'; label: string }> = [
    ...(fileName || reading ? [{ key: 'reading' as const, label: ai.stages.reading }] : []),
    ...(ocrState || (cvSummary?.ocrPages ?? 0) > 0 ? [{ key: 'ocr' as const, label: ai.stages.ocr }] : []),
    ...(cvSiteKey && excerpt ? [{ key: 'verifying' as const, label: ai.stages.verifying }] : []),
    ...(cvEnabled && excerpt ? [{ key: 'analyzing' as const, label: ai.stages.analyzing }] : []),
    { key: 'matching', label: ai.stages.matching },
    { key: 'ready', label: ai.stages.ready },
  ]
  const activeStageIndex = activeStage ? stageOrder.findIndex(item => item.key === activeStage) : -1
  const hasCoreProfile = Boolean(profile.education || profile.language || profile.budget || profile.intake || profile.degree || profile.field)

  return <div className={styles.workspace}>
    {school && !showProfile && <aside className={styles.caseContext}>
      <Link href={school.href} prefetch={false}>← {school.back} · {school.label}</Link>
      <label className={styles.caseLimit}>
        <input type="checkbox" checked={limitSchool} disabled={waiting} onChange={event => {
          setLimitSchool(event.target.checked)
          resetMatch()
        }} />
        {school.copy.limit} · {school.label}
      </label>
    </aside>}
    <section className={styles.entry} aria-labelledby="cv-match-title">
      <div className={styles.entryCopy}>
        <h1 id="cv-match-title">{entry.title}</h1>
        <p>{entry.description}</p>
      </div>
      <div className={styles.uploadArea}>
        <span className={styles.documentIcon} aria-hidden="true" />
        <div className={styles.uploadContent}>
          <input ref={cvFile} type="file" hidden aria-label={t.cv}
            accept=".pdf,.docx,.doc,.txt,.jpg,.jpeg,.png,.webp,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,text/plain,image/jpeg,image/png,image/webp"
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
        {fileName && <div className={styles.statusActions}>
          <Button variant="secondary" size="small" onClick={() => { clearCv(); chooseFile.current?.focus() }}>{ui.clearCv}</Button>
        </div>}
      </div>}
      {!reading && !pasteOpen && <div className={styles.pastePromptRow}>
        <Button variant="quiet" size="small" onClick={() => setPasteOpen(true)}>{summaryCopy.pasteToggle}</Button>
      </div>}
      {pasteOpen && <div className={styles.pasteRecovery}>
        <label className="field">{summaryCopy.pasteLabel}
          <textarea rows={4} maxLength={16_000} autoComplete="off" value={pastedText}
            placeholder={summaryCopy.pastePlaceholder} onChange={event => setPastedText(event.target.value)} />
        </label>
        <div className={styles.statusActions}>
          <Button size="small" disabled={!pastedText.trim()} onClick={applyPastedCv}>{summaryCopy.pasteApply}</Button>
          <Button variant="secondary" size="small" onClick={() => setPasteOpen(false)}>{ai.cancel}</Button>
        </div>
      </div>}
      {hasSummaryDetails && cvSummary && <div className={styles.cvSummary} aria-label={summaryCopy.heading}>
        <p className={styles.cvSummaryTitle}>{summaryCopy.heading}</p>
        <ul className={styles.cvSummaryList}>
          {cvSummary.completedEducation && <li data-kind="completed">
            <span>{summaryCopy.completed}</span><strong>{educationLabel(cvSummary.completedEducation)}</strong>
          </li>}
          {cvSummary.inProgressEducation && <li data-kind="progress">
            <span>{summaryCopy.inProgress}</span>
            <strong>
              {educationLabel(cvSummary.inProgressEducation.level)}
              {cvSummary.inProgressEducation.expectedYear ? ` (${summaryCopy.expected(cvSummary.inProgressEducation.expectedYear)})` : ''}
            </strong>
          </li>}
          {cvSummary.field && isProgramField(cvSummary.field) && <li data-kind="field">
            <span>{summaryCopy.field}</span><strong>{programFieldLabel(cvSummary.field, locale)}</strong>
          </li>}
          {cvSummary.languageScores.length > 0 && <li data-kind="score">
            <span>{summaryCopy.scores}</span><strong>{cvSummary.languageScores.join(' · ')}</strong>
          </li>}
          {cvSignals && cvSignals.indicators.length > 0 && <li data-kind="strength">
            <span>{summaryCopy.academicStrength}</span>
            <strong>{t.applicantTiers[cvSignals.applicantTier]} ({cvSignals.indicators.slice(0, 3).join(' · ')})</strong>
          </li>}
        </ul>
        {cvSummary.inProgressEducation && <p className={styles.cvSummaryNote}>{summaryCopy.inProgressNote}</p>}
        {cvSummary.ambiguousEducation && <p className={styles.cvSummaryNote}>{summaryCopy.ambiguousNote}</p>}
        {(cvSummary.ocrPages ?? 0) > 0 && <p className={styles.cvSummaryNote}>{summaryCopy.ocrRecognized(cvSummary.ocrPages!)}</p>}
        {(cvSummary.scannedPages ?? 0) > 0 && <p className={styles.cvSummaryNote}>{summaryCopy.mixedPages(cvSummary.scannedPages!)}</p>}
      </div>}
      {m4Insights && (m4Insights.summary || m4Insights.focusKeywords.length || m4Insights.strengths.length || m4Insights.gapsToVerify.length) && <div className={styles.m4Insights} data-testid="m4-insights">
        <p className={styles.cvSummaryTitle}>{resCopy.m4InsightsTitle}</p>
        {m4Insights.summary && <p className={styles.m4InsightsSummary}>{m4Insights.summary}</p>}
        {m4Insights.focusKeywords.length > 0 && <ul className={styles.tags} aria-label={resCopy.m4FocusLabel}>
          {m4Insights.focusKeywords.map(kw => <li key={kw}>{kw}</li>)}
        </ul>}
        {m4Insights.strengths.length > 0 && <div className={styles.requirementGroup}>
          <h4>{resCopy.m4StrengthsLabel}</h4>
          <ul>{m4Insights.strengths.map((item, i) => <li key={i}>{item}</li>)}</ul>
        </div>}
        {m4Insights.gapsToVerify.length > 0 && <div className={styles.requirementGroup}>
          <h4>{resCopy.m4GapsLabel}</h4>
          <ul>{m4Insights.gapsToVerify.map((item, i) => <li key={i}>{item}</li>)}</ul>
        </div>}
      </div>}
      {m4Conflict && <div className={styles.conflictBanner} role="status">
        <p>{m4Conflict}</p>
      </div>}
      {activeStage && <div ref={progress} role="status" className={styles.progress}>
        <div className={styles.progressTrack} aria-hidden="true"><span /></div>
        <ol className={styles.stageList}>
          {stageOrder.map((stage, index) => {
            const state = index < activeStageIndex ? 'done' : index === activeStageIndex ? 'active' : 'pending'
            return <li key={stage.key} data-state={state}>{stage.label}</li>
          })}
        </ol>
        <strong>{activeStage === 'ocr' ? ai.ocrTitle
          : activeStage === 'reading' ? t.reading
            : activeStage === 'verifying' ? ai.checking
              : activeStage === 'analyzing' ? ai.readingTitle : ai.matchingTitle}</strong>
        {activeStage === 'ocr' && ocrState && <p>{ai.ocrDetail(ocrState.page, ocrState.totalPages)}</p>}
        {activeStage === 'analyzing' && <p>{ai.readingDetail}</p>}
        {activeStage === 'matching' && <p>{ai.matchingDetail}</p>}
        {(reading || activeStage === 'matching') && <Button variant="secondary" size="small" onClick={cancelActiveWork}>{ai.cancel}</Button>}
      </div>}
      {cvEnabled && excerpt && <div className={styles.cvAnalysis}>
        <CvAnalysis key={excerpt.version} locale={locale} siteKey={cvSiteKey}
          initialExcerpt={excerpt.text} weakFallback={excerpt.weakFallback} matching={modelPhase === 'matching'}
          onStart={() => {
            resetMatch()
            setM4Conflict('')
            setModelPhase('analyzing')
          }}
          onCancel={() => {
            if (excerpt.version !== readVersion.current) return
            setModelPhase(null)
            setManualOpen(true)
          }}
          onFailure={() => {
            if (excerpt.version !== readVersion.current) return
            setModelPhase(null)
            setManualOpen(true)
          }}
          onVerifyingChange={handleVerifyingChange}
          onProfile={(fields, insights, sharedExcerpt) => void matchAnalyzedCv(fields, excerpt.version, insights, sharedExcerpt)} />
      </div>}
      {!showProfile && <div className={styles.manual}>
        <Button variant="secondary" aria-expanded={false} onClick={openManualProfile}>{entry.manual}</Button>
      </div>}
    </section>

    {poolStats && <aside className={styles.poolBanner} data-testid="match-pool-banner" aria-label={resCopy.poolBannerTitle}>
      <div className={styles.poolBannerCopy}>
        <strong>{resCopy.poolBannerTitle}</strong>
        <p>{resCopy.poolBannerBody(poolStats)}</p>
      </div>
      <Link className={styles.poolBannerLink} href={`/${locale}/programs`}>
        {resCopy.poolBannerCatalogCta} →
      </Link>
    </aside>}

    {showProfile && <Card as="section" className={styles.formCard} aria-labelledby="match-filters">
      <h2 id="match-filters" ref={filtersHeading} tabIndex={-1}>{fileName ? entry.review : ui.plans}</h2>
      {school && <aside className={styles.caseContext}>
        <Link href={school.href} prefetch={false}>← {school.back} · {school.label}</Link>
        <p>{school.note}</p>
      </aside>}
      {caseContext && !fileName && <aside className={styles.caseContext} aria-label={caseContext.back}>
        <Link href={caseContext.href} prefetch={false}>
          <span aria-hidden="true">← </span>{caseContext.back} · {caseContext.title}
        </Link>
        <p>{caseContext.note}</p>
      </aside>}
      <form className={styles.form} onSubmit={submitProfile} autoComplete="off"
        onChange={() => { if (result || waiting) resetMatch() }}>
        <fieldset className={styles.profileFields} disabled={Boolean(modelPhase)}>
        {school && <label className={styles.caseLimit}>
          <input type="checkbox" checked={limitSchool} onChange={event => setLimitSchool(event.target.checked)} />
          {school.copy.limit} · {school.label}
        </label>}
        {subject && <label className={styles.caseLimit}>
          <input type="checkbox" checked={limitSubject} onChange={event => setLimitSubject(event.target.checked)} />
          {subject.copy.limit} · {subject.label}
        </label>}
        {canPrefer && <label className={styles.caseLimit}>
          <input type="checkbox" checked={preferExample} onChange={event => setPreferExample(event.target.checked)} />
          {caseContext.priorityLabel}
        </label>}
        <div className={styles.fields}>
          {(['degree', 'field', 'language'] as const).map(selectField)}
          {showQualification && selectField('education')}
          <label className="field">{t.applicantTierLabel}
            <select
              data-testid="applicant-tier-select"
              value={profile.applicantTier ?? 'standard'}
              onChange={event => select('applicantTier', event.target.value)}
            >
              {(['standard', 'strong', 'distinguished'] as const).map(tier => (
                <option key={tier} value={tier}>{t.applicantTiers[tier]}</option>
              ))}
            </select>
          </label>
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
          <Button type="submit" disabled={reading || !hasCoreProfile} isLoading={waiting} loadingLabel={ui.searching}>{t.submit}</Button>
        </div>
        </fieldset>
      </form>
    </Card>}

    {searchError && <Card as="section" className={styles.errorBanner} role="alert" data-testid="match-error">
      <strong>{ai.searchFailedTitle}</strong>
      <p>{ai.searchFailedDetail}</p>
      <div className={styles.statusActions}>
        {lastAttempted && <Button size="small" isLoading={waiting} loadingLabel={ui.searching}
          onClick={() => void findPrograms(lastAttempted)}>{ai.retrySearch}</Button>}
        {!showProfile && <Button variant="secondary" size="small" onClick={openManualProfile}>{ai.editFilters}</Button>}
      </div>
    </Card>}

    {result && <MatchResults locale={locale} result={result} confirmed={confirmed} headingRef={resultHeading}
      subject={resultScope}
      onBroaden={() => {
        if (!confirmed || waiting) return
        setResult(null)
        if (limitSchool && school) {
          setLimitSchool(false)
          void findPrograms(confirmed, { thisSchool: false })
        } else {
          setLimitSubject(false)
          void findPrograms(confirmed, { restrict: false })
        }
      }}
      serviceRequestsEnabled={serviceRequestsEnabled} m4FitEnabled={m4FitEnabled} consentedExcerpt={consentedExcerpt}
      sharedFacts={sharedFacts} onAddFacts={addSharedFacts} onRemoveFact={removeSharedFact}
      persistedChecklist={persistedState.checklist} onChecklistChange={handleChecklistChange}
      persistedAdvisorCache={persistedState.advisorCache} onAdvisorCacheChange={handleAdvisorCacheChange}
      onReviewFilters={openManualProfile}
      onPickDegree={level => {
        const choices = enrichWithCvSignals({ ...(confirmed ?? profile), degree: level }, cvSummary, m4Insights)
        setEdits(current => ({ ...current, degree: level }))
        void findPrograms(choices)
      }} />}

    {syncEnabled && <StudentWorkspace locale={locale} enabled={syncEnabled} confirmed={confirmed}
      matchState={persistedState}
      onRestore={preferences => {
        clearCv()
        setEdits({ ...initial, ...preferences })
        setManualOpen(true)
        setNotice('')
      }}
      onRestoreWorkspace={restored => {
        commitPersistedState(prev => ({
          checklist: restored.checklist ?? prev.checklist,
          sharedFacts: restored.sharedFacts ?? prev.sharedFacts,
          advisorCache: restored.advisorCache ?? prev.advisorCache,
        }))
      }} />}
    {result?.matches.length && serviceRequestsEnabled ? <Card className={styles.formCard}>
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
