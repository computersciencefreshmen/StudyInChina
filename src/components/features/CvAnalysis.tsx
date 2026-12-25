'use client'

import Script from 'next/script'
import { useEffect, useRef, useState } from 'react'
import type { LaunchLocale } from '@/i18n/config'
import { cvFeatureCopy } from '@/i18n/student-match'
import { cvMatchAnalysis } from '@/i18n/cv-match-entry'
import type { CvDeepInsights } from '@/lib/cv-insights-types'
import { CV_EXCERPT_MAX, stripCvContacts } from '@/lib/cv-profile'
import type { StudentProfile } from '@/lib/student-matching'
import { Button } from '@/components/ui'

type Turnstile = {
  render(element: HTMLElement, options: {
    sitekey: string
    callback(token: string): void
    'expired-callback'(): void
    'error-callback'(): void
    'timeout-callback'(): void
  }): string
  remove(id: string): void
  reset(id: string): void
}

const widgetApi = () => (window as Window & { turnstile?: Turnstile }).turnstile

export function CvAnalysis({ locale, siteKey, initialExcerpt, weakFallback = false, matching, onStart, onCancel, onFailure, onVerifyingChange, onProfile }: {
  locale: LaunchLocale
  siteKey?: string
  initialExcerpt: string
  weakFallback?: boolean
  matching: boolean
  onStart: () => void
  onCancel?: () => void
  onFailure: () => void
  onVerifyingChange?: (verifying: boolean) => void
  onProfile: (profile: Partial<StudentProfile>, insights?: CvDeepInsights, consentedExcerpt?: string) => void
}) {
  const t = cvFeatureCopy(locale)
  const copy = cvMatchAnalysis(locale)
  const needsChallenge = Boolean(siteKey?.trim())
  const [excerpt, setExcerpt] = useState(initialExcerpt), [consent, setConsent] = useState(false)
  const [website, setWebsite] = useState('')
  const [scriptReady, setScriptReady] = useState(false), [token, setToken] = useState('')
  const [checkSlow, setCheckSlow] = useState(false), [checkAttempt, setCheckAttempt] = useState(0)
  const [working, setWorking] = useState(false), [notice, setNotice] = useState('')
  const container = useRef<HTMLDivElement>(null), widget = useRef<string>(null)
  const active = useRef<AbortController>(null)
  const ready = scriptReady || (typeof window !== 'undefined' && Boolean(widgetApi()))
  const verifying = needsChallenge && consent && !token && !working && !matching

  useEffect(() => {
    onVerifyingChange?.(verifying)
  }, [verifying, onVerifyingChange])

  useEffect(() => {
    const api = widgetApi()
    if (!needsChallenge || !siteKey || !ready || !consent || !container.current || !api) return
    const id = api.render(container.current, {
      sitekey: siteKey, callback: setToken, 'expired-callback': () => setToken(''),
      'error-callback': () => { setToken(''); setCheckSlow(true) },
      'timeout-callback': () => { setToken(''); setCheckSlow(true) },
    })
    widget.current = id
    return () => { widget.current = null; api.remove(id) }
  }, [needsChallenge, ready, consent, siteKey])
  useEffect(() => {
    if (!verifying) return
    const timer = window.setTimeout(() => setCheckSlow(true), 15_000)
    return () => window.clearTimeout(timer)
  }, [verifying, checkAttempt])
  useEffect(() => () => { active.current?.abort(); onVerifyingChange?.(false) }, [onVerifyingChange])

  function cancelAnalysis() {
    if (!active.current) return
    active.current.abort()
    active.current = null
    setWorking(false)
    setToken('')
    setConsent(false)
    setNotice(copy.cancelled)
    onCancel?.()
  }

  async function analyze() {
    const safeExcerpt = stripCvContacts(excerpt).slice(0, CV_EXCERPT_MAX).trim()
    if (!consent || (needsChallenge && !token) || !safeExcerpt || active.current || matching) return
    const request = new AbortController()
    active.current = request
    setWorking(true)
    setNotice('')
    onStart()
    try {
      const response = await fetch('/api/cv-analysis', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, signal: request.signal,
        body: JSON.stringify({
          excerpt: safeExcerpt,
          consent,
          ...(token ? { turnstileToken: token } : {}),
          ...(website ? { website } : {}),
          mode: 'deep',
          locale,
        }),
      })
      if (response.status === 429) {
        if (!request.signal.aborted) {
          setNotice(copy.rateLimited)
          onFailure()
        }
        return
      }
      if (!response.ok) throw new Error('cv_analysis_unavailable')
      const { profile, insights } = await response.json() as {
        profile: {
          education: string | null
          field: string | null
          inProgressLevel?: 'secondary' | 'bachelor' | 'master' | 'doctorate'
          degree?: string
          language?: string
          applicantTier?: 'standard' | 'strong' | 'distinguished'
        }
        insights?: CvDeepInsights
      }
      if (request.signal.aborted) return
      onProfile(
        {
          ...(profile.education ? { education: profile.education } : {}),
          ...(profile.field ? { field: profile.field } : {}),
          ...(profile.inProgressLevel ? { inProgressLevel: profile.inProgressLevel } : {}),
          ...(profile.degree ? { degree: profile.degree } : {}),
          ...(profile.language ? { language: profile.language } : {}),
          ...(profile.applicantTier ? { applicantTier: profile.applicantTier } : {}),
        },
        insights,
        safeExcerpt,
      )
    } catch {
      if (!request.signal.aborted) {
        setNotice(t.manualFallback)
        onFailure()
      }
    } finally {
      if (active.current === request && !request.signal.aborted) {
        active.current = null
        setWorking(false)
        setToken('')
        setConsent(false)
      }
    }
  }

  return <div className="form-stack">
      <p style={{ margin: 0, fontWeight: 650 }}>{copy.reviewExcerpt}</p>
      {weakFallback && <p role="status" style={{ margin: 0, padding: '.6rem .75rem', borderRadius: '.8rem', background: 'var(--atlas-gold-pale)', color: 'color-mix(in srgb, var(--atlas-gold) 72%, var(--atlas-ink))', fontSize: '.86rem' }}>{copy.weakExcerptWarning}</p>}
      <label className="field">{t.excerpt}<textarea rows={5} maxLength={CV_EXCERPT_MAX} autoComplete="off" spellCheck={false}
        value={excerpt} disabled={working || matching} onChange={event => { setExcerpt(event.target.value); setConsent(false); setToken('') }}
        onBlur={() => setExcerpt(stripCvContacts(excerpt).slice(0, CV_EXCERPT_MAX))} /></label>
      <label className="checkbox-field"><input type="checkbox" checked={consent} disabled={working || matching}
        onChange={event => { setToken(''); setCheckSlow(false); setConsent(event.target.checked) }} /><span>{t.consent}</span></label>
      <div className="honeypot" aria-hidden="true">
        <label htmlFor="cv-analysis-website">Website</label>
        <input id="cv-analysis-website" name="website" tabIndex={-1} autoComplete="off" value={website}
          onChange={event => setWebsite(event.target.value)} />
      </div>
      {needsChallenge && consent && <>
        <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit" strategy="afterInteractive"
          onReady={() => setScriptReady(true)} onError={() => setCheckSlow(true)} />
        <div ref={container} />
        {verifying && <p role="status">{checkSlow ? copy.verificationSlow : copy.checking}</p>}
        {checkSlow && verifying && ready && <Button type="button" variant="secondary" size="small"
          onClick={() => {
            if (widget.current !== null) widgetApi()?.reset(widget.current)
            setCheckSlow(false)
            setCheckAttempt(attempt => attempt + 1)
          }}>{copy.retryVerification}</Button>}
      </>}
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.5rem' }}>
        <Button type="button" disabled={!consent || (needsChallenge && !token) || !excerpt.trim() || matching} isLoading={working}
          loadingLabel={copy.readingTitle} onClick={() => void analyze()}>{copy.submit}</Button>
        {working && <Button type="button" variant="secondary" size="small" onClick={cancelAnalysis}>{copy.cancel}</Button>}
      </div>
      {notice && <p role="status">{notice}</p>}
    </div>
}
