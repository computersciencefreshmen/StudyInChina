'use client'

import Script from 'next/script'
import { useCallback, useEffect, useRef, useState } from 'react'
import { trackGrowth } from '@/lib/growth/client'
import type { LaunchLocale } from '@/i18n/config'
import { studentWorkspaceCopy } from '@/i18n/student-workspace'
import { FAVORITES_EVENT, FAVORITES_KEY, parseFavorites } from '@/lib/favorites'
import type { StudentProfile } from '@/lib/student-matching'
import {
  confirmedStudentPreferences, STUDENT_FAVORITES_MAX, studentProgramIdSchema, studentWorkspaceSchema,
  type StudentWorkspaceData,
} from '@/lib/student-account-schema'
import { sanitizePersistedMatchState, type PersistedMatchWorkspaceState } from '@/lib/student-match-storage'
import { Button } from '@/components/ui'
import { useFavorites } from './useFavorites'

type Availability = { available: false } | { available: true; siteKey?: string; workspace: StudentWorkspaceData | null }
type Turnstile = {
  render(element: HTMLElement, options: { sitekey: string; callback(token: string): void; 'expired-callback'(): void }): string
  remove(id: string): void
}

const widgetApi = () => (window as Window & { turnstile?: Turnstile }).turnstile

export function StudentWorkspace({
  locale,
  confirmed,
  onRestore,
  enabled,
  matchState,
  onRestoreWorkspace,
}: {
  locale: LaunchLocale
  confirmed: StudentProfile | null
  onRestore: (profile: Partial<StudentProfile>) => void
  enabled?: boolean
  matchState?: Partial<PersistedMatchWorkspaceState>
  onRestoreWorkspace?: (state: Partial<PersistedMatchWorkspaceState>) => void
}) {
  const t = studentWorkspaceCopy(locale)
  const { favorites } = useFavorites()
  const [current, setCurrent] = useState<Availability | null>(null)
  const [email, setEmail] = useState(''), [code, setCode] = useState('')
  const [website, setWebsite] = useState('')
  const [sent, setSent] = useState(false), [scriptReady, setScriptReady] = useState(false)
  const [turnstile, setTurnstile] = useState(''), [widgetVersion, setWidgetVersion] = useState(0)
  const [busy, setBusy] = useState(false), [notice, setNotice] = useState('')
  const [confirmation, setConfirmation] = useState<'clear' | 'delete' | null>(null)
  const [mustRestore, setMustRestore] = useState(false)
  const active = useRef(false)
  const ignoreSessionEvent = useRef(false)
  // A login elsewhere can finish before the first workspace read returns.
  // Listen from mount, but keep this panel lazy until it is first opened.
  const requested = useRef(false)
  const sessionVersion = useRef(0)
  const invalidateSession = useCallback(() => { sessionVersion.current += 1 }, [])
  const challengeContainer = useRef<HTMLDivElement>(null)
  const siteKey = current?.available && !current.workspace && !sent ? current.siteKey : undefined
  const needsChallenge = Boolean(siteKey?.trim())
  const ready = scriptReady || (typeof window !== 'undefined' && Boolean(widgetApi()))

  useEffect(() => {
    const api = widgetApi()
    if (!ready || !siteKey || !challengeContainer.current || !api) return
    const id = api.render(challengeContainer.current, {
      sitekey: siteKey, callback: setTurnstile, 'expired-callback': () => setTurnstile(''),
    })
    return () => api.remove(id)
  }, [ready, siteKey, widgetVersion])

  const refresh = useCallback(async () => {
    requested.current = true
    const version = sessionVersion.current
    const response = await fetch('/api/student/workspace', { cache: 'no-store' })
    if (!response.ok) throw new Error()
    const payload = await response.json() as Availability
    if (version !== sessionVersion.current) return null
    setCurrent(payload)
    setMustRestore(payload.available && (payload.workspace?.revision ?? 0) > 0)
    return payload
  }, [])

  // Changes from another sign-in control invalidate earlier reads and drafts.
  useEffect(() => {
    if (enabled === false) return
    const onSessionChanged = () => {
      if (!requested.current || ignoreSessionEvent.current) return
      invalidateSession()
      setCurrent(null)
      setConfirmation(null)
      setMustRestore(false)
      setNotice('')
      setEmail('')
      setCode('')
      setTurnstile('')
      setSent(false)
      void refresh().catch(() => { /* The panel offers a retry when the workspace is unknown. */ })
    }
    window.addEventListener('studycn:student-session-changed', onSessionChanged)
    return () => {
      invalidateSession()
      window.removeEventListener('studycn:student-session-changed', onSessionChanged)
    }
  }, [enabled, refresh, invalidateSession])

  function emitSessionChanged() {
    if (typeof window === 'undefined') return
    ignoreSessionEvent.current = true
    try {
      window.dispatchEvent(new Event('studycn:student-session-changed'))
    } finally {
      ignoreSessionEvent.current = false
    }
  }

  async function run(action: () => Promise<void>) {
    if (active.current) return
    const version = sessionVersion.current
    active.current = true
    setBusy(true)
    setNotice('')
    try {
      await action()
    } catch {
      if (sessionVersion.current === version) setNotice(t.error)
    } finally {
      active.current = false
      setBusy(false)
    }
  }

  async function signIn() {
    const version = sessionVersion.current
    const response = await fetch('/api/student/session', {
      method: 'POST', cache: 'no-store', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(
        sent
          ? { email, code }
          : {
              email,
              ...(turnstile ? { turnstileToken: turnstile } : {}),
              ...(website ? { website } : {}),
            },
      ),
    })
    if (sessionVersion.current !== version) return
    if (!sent) {
      setTurnstile('')
      setWidgetVersion(version => version + 1)
    }
    if (response.status === 429) { setNotice(t.limits); return }
    if (response.status === 401) { setNotice(t.invalidCode); return }
    if (!response.ok) throw new Error()
    if (!sent) {
      setSent(true)
      return
    }
    trackGrowth('sign_in')
    setEmail('')
    setCode('')
    setSent(false)
    if (!(await refresh())) return
    emitSessionChanged()
  }

  async function save(workspace: StudentWorkspaceData, clear: boolean) {
    const version = sessionVersion.current
    const sanitizedMatch = !clear && matchState ? sanitizePersistedMatchState(matchState) : null
    const next = clear ? { revision: workspace.revision, favorites: [], preferences: {} } : {
      revision: workspace.revision,
      favorites: favorites.filter(id => studentProgramIdSchema.safeParse(id).success).slice(0, STUDENT_FAVORITES_MAX),
      preferences: confirmed ? confirmedStudentPreferences(confirmed) : workspace.preferences,
      ...(matchState?.checklist !== undefined && sanitizedMatch ? { checklist: sanitizedMatch.checklist } : {}),
      ...(matchState?.sharedFacts !== undefined && sanitizedMatch ? { sharedFacts: sanitizedMatch.sharedFacts } : {}),
      ...(matchState?.advisorCache !== undefined && sanitizedMatch ? { advisorCache: sanitizedMatch.advisorCache } : {}),
    }
    const response = await fetch('/api/student/workspace', {
      method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(next),
    })
    if (sessionVersion.current !== version) return
    if (response.status === 409) {
      if (!(await refresh())) return
      setConfirmation(null)
      setMustRestore(true)
      setNotice(t.conflict)
      return
    }
    if (response.status === 401) {
      await refresh()
      return
    }
    if (!response.ok) throw new Error()
    const data = await response.json() as { workspace: unknown }
    if (sessionVersion.current !== version) return
    const saved = studentWorkspaceSchema.parse(data.workspace)
    setCurrent(value => value?.available ? { ...value, workspace: saved } : value)
    setConfirmation(null)
    setNotice(clear ? t.cleared : t.saved)
  }

  async function restore() {
    const payload = await refresh()
    if (!payload?.available || !payload.workspace) return
    const local = parseFavorites(window.localStorage.getItem(FAVORITES_KEY))
    const merged = [...new Set([...local, ...payload.workspace.favorites])]
    if (merged.length) window.localStorage.setItem(FAVORITES_KEY, JSON.stringify(merged))
    window.dispatchEvent(new Event(FAVORITES_EVENT))
    onRestore(payload.workspace.preferences)
    onRestoreWorkspace?.({
      ...(payload.workspace.checklist !== undefined ? { checklist: payload.workspace.checklist } : {}),
      ...(payload.workspace.sharedFacts !== undefined ? { sharedFacts: payload.workspace.sharedFacts } : {}),
      ...(payload.workspace.advisorCache !== undefined ? { advisorCache: payload.workspace.advisorCache } : {}),
    })
    setMustRestore(false)
    setNotice(t.restored)
  }

  async function signOut(remove: boolean) {
    const version = sessionVersion.current
    const response = await fetch(remove ? '/api/student/workspace' : '/api/student/session', { method: 'DELETE' })
    if (sessionVersion.current !== version) return
    if (!response.ok && response.status !== 401) throw new Error()
    invalidateSession()
    setCurrent(value => value?.available ? { ...value, workspace: null } : value)
    setConfirmation(null)
    setMustRestore(false)
    if (remove && response.ok) setNotice(t.removed)
    emitSessionChanged()
  }

  const workspace = current?.available ? current.workspace : null
  return <details onToggle={event => {
    if (event.currentTarget.open && !current && enabled !== false) void run(async () => { await refresh() })
  }}>
    <summary>{t.title}</summary>
    <div className="form-stack">
      <p>{t.explanation}</p>
      {(enabled === false || current?.available === false) && <p>{t.unavailable}</p>}
      {!current && enabled !== false && <Button type="button" isLoading={busy} onClick={() => void run(async () => { await refresh() })}>{t.title}</Button>}
      {current?.available && !workspace && <form className="form-stack" onSubmit={event => {
        event.preventDefault()
        void run(signIn)
      }}>
        <label className="field">{t.email}<input type="email" autoComplete="email" required value={email} maxLength={254}
          readOnly={sent} onChange={event => setEmail(event.target.value)} /></label>
        {sent ? <>
          <p>{t.codePrompt}</p>
          <label className="field">{t.code}<input type="text" autoComplete="one-time-code" inputMode="numeric" pattern="[0-9]{8}" required
            maxLength={8} value={code} onChange={event => setCode(event.target.value)} /></label>
          <Button type="button" variant="secondary" disabled={busy} onClick={() => { setSent(false); setCode(''); setNotice('') }}>{t.changeEmail}</Button>
        </> : <>
          <div className="honeypot" aria-hidden="true">
            <label htmlFor="student-workspace-website">Website</label>
            <input id="student-workspace-website" name="website" tabIndex={-1} autoComplete="off" value={website}
              onChange={event => setWebsite(event.target.value)} />
          </div>
          {needsChallenge && <>
            <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit" strategy="afterInteractive" onReady={() => setScriptReady(true)} />
            <div ref={challengeContainer} />
          </>}
        </>}
        <Button type="submit" disabled={sent ? !/^\d{8}$/.test(code) : (!email.trim() || (needsChallenge && !turnstile))} isLoading={busy}>{sent ? t.signIn : t.send}</Button>
      </form>}
      {workspace && <>
        <div className="record-card__actions">
          <Button type="button" disabled={busy || mustRestore}
            onClick={() => void run(() => save(workspace, false))}>{t.save}</Button>
          <Button type="button" disabled={busy} variant="secondary" onClick={() => void run(restore)}>{t.restore}</Button>
        </div>
        {mustRestore && !notice && <p>{t.restoreFirst}</p>}
        {favorites.length > STUDENT_FAVORITES_MAX && <p>{t.capacity.replace('{limit}', String(STUDENT_FAVORITES_MAX))}</p>}
        <div className="record-card__actions">
          <Button type="button" disabled={busy} variant="secondary" onClick={() => setConfirmation('clear')}>{t.clear}</Button>
          <Button type="button" disabled={busy} variant="secondary" onClick={() => setConfirmation('delete')}>{t.remove}</Button>
          <Button type="button" disabled={busy} variant="secondary" onClick={() => void run(() => signOut(false))}>{t.signOut}</Button>
        </div>
        {confirmation && <div className="form-stack">
          <p>{confirmation === 'clear' ? t.confirmClear : t.confirmDelete}</p>
          <div className="record-card__actions">
            <Button type="button" disabled={busy} onClick={() => void run(() => confirmation === 'clear'
              ? save(workspace, true) : signOut(true))}>{t.confirm}</Button>
            <Button type="button" disabled={busy} variant="secondary" onClick={() => setConfirmation(null)}>{t.cancel}</Button>
          </div>
        </div>}
      </>}
      {notice && <p role="status">{notice}</p>}
    </div>
  </details>
}
