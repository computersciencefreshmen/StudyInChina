'use client'

import { RoundedSelect } from '@/components/ui/RoundedSelect'

import { FormEvent, useEffect, useRef, useState } from 'react'
import { planCopy, type PlanId } from '@/i18n/plan-interest'
import { trackGrowth } from '@/lib/growth/client'
import Script from 'next/script'
import { Button } from '@/components/ui'
import type { Messages } from '@/i18n/messages'
import type { ApplicationService } from '@/i18n/program-consultation'
import type { LaunchLocale } from '@/i18n/config'
import { getContactChannelCopy } from '@/i18n/contact-channels'
import { getContactFallbackChannels, type ContactFallbackChannels } from '@/lib/feedback/channels'

type FeedbackChallenge = {
  render(target: HTMLElement, options: {
    sitekey: string
    callback: (token: string) => void
    'expired-callback': () => void
    'error-callback': () => void
  }): string
  remove(id: string): void
}

// Use the same explicit script as the sign-in page. An implicit scan only
// runs on the first page load, not every client-side navigation to Contact.
function feedbackChallenge() {
  return (window as Window & { turnstile?: FeedbackChallenge }).turnstile
}

export function ContactForm({
  messages,
  siteKey,
  challengeSiteKey,
  program,
  plan,
  service,
  locale = 'en',
  channels,
}: {
  messages: Pick<Messages, 'contact'>
  siteKey?: string
  challengeSiteKey?: string
  program?: { id: string; name: string }
  plan?: PlanId
  service?: {
    category: ApplicationService
    label: string
    requestConsent: string
    requestSubmit: string
    requestSent: string
  }
  locale?: LaunchLocale
  channels?: ContactFallbackChannels
}) {
  const [state, setState] = useState<'idle' | 'sending' | 'success' | 'stored' | 'simulation' | 'error'>('idle')
  const activeSiteKey = challengeSiteKey?.trim() || siteKey?.trim() || ''
  const hasTurnstile = Boolean(activeSiteKey)
  const [scriptReady, setReady] = useState(false)
  const [challengeVersion, setChallengeVersion] = useState(0)
  const [challenge, setChallenge] = useState('')
  const challengeContainer = useRef<HTMLDivElement>(null)
  const ready = scriptReady || (typeof window !== 'undefined' && Boolean(feedbackChallenge()))
  useEffect(() => {
    const api = feedbackChallenge()
    if (!ready || !api || !activeSiteKey || !challengeContainer.current) return
    let active = true
    const widget = api.render(challengeContainer.current, {
      sitekey: activeSiteKey,
      callback(value) { if (active) setChallenge(value) },
      'expired-callback'() { if (active) setChallenge('') },
      'error-callback'() {
        if (!active) return
        setChallenge('')
        setState('error')
      },
    })
    return () => {
      active = false
      api.remove(widget)
    }
  }, [ready, activeSiteKey, challengeVersion])
  const channelCopy = getContactChannelCopy(locale)
  const fallbackChannels = channels ?? getContactFallbackChannels(undefined, program?.name ?? service?.label)

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const values = new FormData(form)
    if (state === 'sending') return
    const token = challenge
    if (hasTurnstile && !token) {
      setState('error')
      return
    }
    setState('sending')
    try {
      const category = plan ? 'plan-inquiry' : service?.category ?? (program ? 'program-inquiry' : values.get('category'))
      const growth = trackGrowth('contact_start')
      const response = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          category,
          growth,
          recordId: plan ?? program?.id,
          message: values.get('message'),
          sourceUrl: values.get('sourceUrl') || undefined,
          replyEmail: values.get('replyEmail') || undefined,
          pageUrl: window.location.origin + window.location.pathname,
          consent: values.get('consent') === 'on',
          turnstileToken: token,
          website: values.get('website') || '',
        }),
      })
      if (!response.ok) throw new Error('feedback failed')
      if (response.headers.get('X-Atlas-Receipt') === 'simulation') {
        setState('simulation')
        return
      }
      const payload = (await response.json().catch(() => ({}))) as { delivered?: boolean; stored?: boolean }
      if (payload.delivered !== true && payload.stored !== true) throw new Error('no_receipt')
      setState(payload.stored && payload.delivered === false ? 'stored' : 'success')
      form.reset()
    } catch {
      trackGrowth('contact_failed')
      setState('error')
    } finally {
      // Validation can consume a token even if subsequent delivery fails.
      // Keep the student's draft, but obtain a fresh challenge before retry.
      if (hasTurnstile) {
        setChallenge('')
        setChallengeVersion(value => value + 1)
      }
    }
  }

  return (
    <form className="form-stack" onSubmit={submit} data-testid="contact-form">
      {plan ? <strong id="plan-inquiry">{planCopy[locale][plan]}</strong> : program ? (
        <p><strong>{program.name}</strong></p>
      ) : !service ? (
        <div className="field">
          <label htmlFor="feedback-category">{messages.contact.category}</label>
          <RoundedSelect id="feedback-category" name="category" required defaultValue="incorrect-data">
            <option value="incorrect-data">{messages.contact.incorrect}</option>
            <option value="broken-link">{messages.contact.broken}</option>
            <option value="suggest-program">{messages.contact.suggest}</option>
            <option value="other">{messages.contact.other}</option>
          </RoundedSelect>
        </div>
      ) : null}
      <div className="field">
        <label htmlFor="feedback-message">{messages.contact.message}</label>
        <textarea id="feedback-message" name="message" required maxLength={2000} defaultValue={plan ? planCopy[locale].question : ''} />
      </div>
      {!plan && <div className="field">
        <label htmlFor="feedback-source">{messages.contact.source}</label>
        <input id="feedback-source" name="sourceUrl" type="url" inputMode="url" placeholder="https://" />
      </div>}
      <div className="field">
        <label htmlFor="feedback-email">{messages.contact.email}</label>
        <input
          id="feedback-email"
          name="replyEmail"
          type="email"
          autoComplete="email"
          required={Boolean(program || service || plan)}
        />
      </div>
      <div className="honeypot" aria-hidden="true">
        <label htmlFor="feedback-website">Website</label>
        <input id="feedback-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <p>{planCopy[locale].inbox}</p>
      <label className="checkbox-field">
        <input name="consent" type="checkbox" required />
        <span>{plan ? planCopy[locale].consent : service?.requestConsent ?? messages.contact.consent}</span>
      </label>
      {hasTurnstile ? (
        <>
          <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
            strategy="afterInteractive" onReady={() => setReady(true)} onError={() => setState('error')} />
          <div ref={challengeContainer} />
        </>
      ) : null}
      <Button type="submit" disabled={hasTurnstile && !challenge} isLoading={state === 'sending'} loadingLabel={messages.contact.sending}>
        {service?.requestSubmit ?? messages.contact.submit}
      </Button>
      {state === 'simulation' ? (
        <p className="form-status" role="status" data-testid="contact-preview-status">
          {channelCopy.simulationNotice}
        </p>
      ) : null}
      {state === 'success' ? (
        <p className="form-status form-status--success" role="status" data-testid="contact-form-status">
          {plan ? planCopy[locale].sent : service?.requestSent ?? messages.contact.success}
        </p>
      ) : null}
      {state === 'stored' ? (
        <p className="form-status form-status--success" role="status" data-testid="contact-form-status">
          {plan ? planCopy[locale].sent : service?.requestSent ?? channelCopy.storedNotice}
        </p>
      ) : null}
      {state === 'error' ? (
        <p className="form-status form-status--error" role="alert" data-testid="contact-form-error">
          {messages.contact.error}
        </p>
      ) : null}
      <div className="notice" data-testid="contact-form-fallback-channels">
        <p>{channelCopy.formFallbackHint}</p>
        <div className="record-card__actions">
          <a className="text-link" href={fallbackChannels.mailtoHref} data-testid="contact-fallback-email">
            {channelCopy.emailAction} ({fallbackChannels.email})
          </a>
          {fallbackChannels.whatsappConfiguredDirect ? (
            <a
              className="text-link"
              href={fallbackChannels.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="contact-fallback-whatsapp"
            >
              {channelCopy.whatsappAction} ↗
            </a>
          ) : null}
        </div>
      </div>
    </form>
  )
}
