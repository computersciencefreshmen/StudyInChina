'use client'

import Script from 'next/script'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import type { LaunchLocale } from '@/i18n/config'
import { getBillingPlaybookCopy } from '@/i18n/billing-playbook'
import { Button } from '@/components/ui'
import styles from './StudentMatch.module.css'

type Turnstile = {
  render(element: HTMLElement, options: {
    sitekey: string
    callback(token: string): void
    'expired-callback'(): void
    'error-callback'?: () => void
  }): string
  remove(id: string): void
}

const widgetApi = () => (window as Window & { turnstile?: Turnstile }).turnstile

export function InlineOtpModal({
  open,
  locale,
  siteKey: initialSiteKey,
  skipSessionProbe = false,
  cycleIds = [],
  onClose,
  onAuthenticated,
}: {
  open: boolean
  locale: LaunchLocale
  siteKey?: string
  skipSessionProbe?: boolean
  cycleIds?: string[]
  onClose: () => void
  onAuthenticated: () => void | Promise<void>
}) {
  const bp = getBillingPlaybookCopy(locale)
  const copy = bp.inlineOtp
  const dialogRef = useRef<HTMLDialogElement>(null)
  const challengeContainer = useRef<HTMLDivElement>(null)

  const [fetchedSiteKey, setFetchedSiteKey] = useState<string | undefined>(undefined)
  const siteKey = initialSiteKey ?? fetchedSiteKey
  const [available, setAvailable] = useState<boolean>(true)
  const [email, setEmail] = useState('')
  const [code, setCode] = useState('')
  const [website, setWebsite] = useState('')
  const [sent, setSent] = useState(false)
  const [reminderOptIn, setReminderOptIn] = useState(false)
  const [scriptReady, setScriptReady] = useState(false)
  const [turnstile, setTurnstile] = useState('')
  const [widgetVersion, setWidgetVersion] = useState(0)
  const [busy, setBusy] = useState(false)
  const [notice, setNotice] = useState('')

  const ready = scriptReady || (typeof window !== 'undefined' && Boolean(widgetApi()))

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open) {
      if (!dialog.open && typeof dialog.showModal === 'function') {
        dialog.showModal()
      }
      if (!initialSiteKey && !skipSessionProbe) {
        let cancelled = false
        void fetch('/api/student/session', { cache: 'no-store' })
          .then(res => (res.ok ? res.json() : null))
          .then((data: { available?: boolean; siteKey?: string } | null) => {
            if (cancelled || !data) return
            if (typeof data.available === 'boolean') setAvailable(data.available)
            if (typeof data.siteKey === 'string' && data.siteKey) setFetchedSiteKey(data.siteKey)
          })
          .catch(() => undefined)
        return () => { cancelled = true }
      }
    } else if (dialog.open) {
      dialog.close()
    }
  }, [open, initialSiteKey, skipSessionProbe])

  useEffect(() => {
    const api = widgetApi()
    if (!open || sent || !ready || !siteKey || !challengeContainer.current || !api) return
    const id = api.render(challengeContainer.current, {
      sitekey: siteKey,
      callback: setTurnstile,
      'expired-callback': () => setTurnstile(''),
      'error-callback': () => setTurnstile(''),
    })
    return () => {
      try {
        api.remove(id)
      } catch {
        // Ignore already-removed Turnstile widget
      }
    }
  }, [open, sent, ready, siteKey, widgetVersion])

  if (!open) return null

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (busy) return
    setBusy(true)
    setNotice('')
    try {
      const payload = sent
        ? { email: email.trim(), code: code.trim() }
        : {
            email: email.trim(),
            ...(turnstile ? { turnstileToken: turnstile } : {}),
            ...(website ? { website } : {}),
            locale,
          }

      const response = await fetch('/api/student/session', {
        method: 'POST',
        cache: 'no-store',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      if (!sent) {
        setTurnstile('')
        setWidgetVersion(v => v + 1)
      }

      if (response.status === 429) {
        setNotice(copy.rateLimited)
        return
      }
      if (response.status === 401) {
        setNotice(copy.invalidCode)
        return
      }
      if (response.status === 503) {
        setNotice(copy.unavailable)
        return
      }
      if (!response.ok) {
        setNotice(copy.error)
        return
      }

      if (!sent) {
        setSent(true)
        return
      }

      if (reminderOptIn && email.trim()) {
        await fetch('/api/student/reminders', {
          method: 'POST',
          cache: 'no-store',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            consent: true,
            email: email.trim(),
            cycleIds: cycleIds.slice(0, 20),
            locale,
          }),
        }).catch(() => undefined)
      }

      if (typeof window !== 'undefined') {
        window.dispatchEvent(new Event('studycn:student-session-changed'))
      }
      setCode('')
      setSent(false)
      setReminderOptIn(false)
      await onAuthenticated()
    } catch {
      setNotice(copy.error)
    } finally {
      setBusy(false)
    }
  }

  return (
    <dialog
      ref={dialogRef}
      className={`${styles.sheet} ${styles.inlineOtpDialog}`}
      data-testid="inline-otp-modal"
      aria-labelledby="inline-otp-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close()
      }}
    >
      <div className={styles.sheetInner}>
        <header className={styles.sheetHeader}>
          <div>
            <h2 id="inline-otp-title">{copy.title}</h2>
            <p className={styles.sheetNote}>{copy.subtitle}</p>
          </div>
          <button
            type="button"
            className={styles.sheetClose}
            onClick={() => dialogRef.current?.close()}
            aria-label={bp.paywall.close}
          >
            ×
          </button>
        </header>

        <div className={styles.sheetBody}>
          {!available && (
            <p role="status" className={styles.m4FitErr}>{copy.unavailable}</p>
          )}

          <form className={styles.inlineOtpForm} onSubmit={handleSubmit}>
            <label className="field">
              <span>{copy.emailLabel}</span>
              <input
                type="email"
                autoComplete="email"
                required
                maxLength={254}
                readOnly={sent}
                value={email}
                onChange={event => setEmail(event.target.value)}
                data-testid="inline-otp-email"
              />
            </label>

            {sent ? (
              <>
                <label className="field">
                  <span>{copy.codeLabel}</span>
                  <input
                    type="text"
                    autoComplete="one-time-code"
                    inputMode="numeric"
                    pattern="[0-9]{8}"
                    required
                    maxLength={8}
                    value={code}
                    onChange={event => setCode(event.target.value)}
                    data-testid="inline-otp-code"
                  />
                </label>

                <div className={styles.inlineOtpReminderBox}>
                  <label className={styles.checkLabel}>
                    <input
                      type="checkbox"
                      checked={reminderOptIn}
                      onChange={event => setReminderOptIn(event.target.checked)}
                      data-testid="inline-otp-reminder-checkbox"
                    />
                    <span>{copy.reminderOptInLabel}</span>
                  </label>
                  <p className={styles.sheetNote}>{copy.reminderOptInHint}</p>
                </div>

                <div className={styles.statusActions}>
                  <Button
                    type="submit"
                    disabled={!/^\d{8}$/.test(code.trim()) || busy}
                    isLoading={busy}
                    data-testid="inline-otp-verify"
                  >
                    {copy.verifyAndContinue}
                  </Button>
                  <Button
                    type="button"
                    variant="secondary"
                    disabled={busy}
                    onClick={() => {
                      setSent(false)
                      setCode('')
                      setNotice('')
                    }}
                  >
                    {copy.changeEmail}
                  </Button>
                </div>
              </>
            ) : (
              <>
                <div className="honeypot" aria-hidden="true">
                  <label htmlFor="inline-otp-website">Website</label>
                  <input
                    id="inline-otp-website"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={website}
                    onChange={event => setWebsite(event.target.value)}
                  />
                </div>
                {siteKey && (
                  <>
                    <Script
                      src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
                      strategy="afterInteractive"
                      onReady={() => setScriptReady(true)}
                    />
                    <div ref={challengeContainer} />
                  </>
                )}
                <div className={styles.statusActions}>
                  <Button
                    type="submit"
                    disabled={!email.trim() || (Boolean(siteKey) && !turnstile) || busy}
                    isLoading={busy}
                    data-testid="inline-otp-send"
                  >
                    {copy.sendCode}
                  </Button>
                </div>
              </>
            )}

            {notice && (
              <p role="alert" className={styles.m4FitErr} data-testid="inline-otp-error">
                {notice}
              </p>
            )}
          </form>
        </div>
      </div>
    </dialog>
  )
}
