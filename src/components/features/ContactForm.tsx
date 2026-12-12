'use client'

import { RoundedSelect } from '@/components/ui/RoundedSelect'

import { FormEvent, useState } from 'react'
import Script from 'next/script'
import { Button } from '@/components/ui'
import type { Messages } from '@/i18n/messages'
import type { ApplicationService } from '@/i18n/program-consultation'
import type { LaunchLocale } from '@/i18n/config'
import { getContactChannelCopy } from '@/i18n/contact-channels'
import { cvFeatureCopy } from '@/i18n/student-match'
import { getContactFallbackChannels, type ContactFallbackChannels } from '@/lib/feedback/channels'

export function ContactForm({
  messages,
  siteKey,
  challengeSiteKey,
  program,
  service,
  locale = 'en',
  channels,
}: {
  messages: Messages
  siteKey?: string
  challengeSiteKey?: string
  program?: { id: string; name: string }
  service?: { category: ApplicationService; label: string }
  locale?: LaunchLocale
  channels?: ContactFallbackChannels
}) {
  const [state, setState] = useState<'idle' | 'sending' | 'success' | 'stored' | 'error'>('idle')
  const activeSiteKey = challengeSiteKey?.trim() || siteKey?.trim() || ''
  const hasTurnstile = Boolean(activeSiteKey)
  const copy = service ? cvFeatureCopy(locale) : null
  const channelCopy = getContactChannelCopy(locale)
  const fallbackChannels = channels ?? getContactFallbackChannels(undefined, program?.name ?? service?.label)

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const values = new FormData(form)
    const token = String(values.get('cf-turnstile-response') || '').trim()
    if (hasTurnstile && !token) {
      setState('error')
      return
    }
    setState('sending')
    try {
      const category = service?.category ?? (program ? 'program-inquiry' : values.get('category'))
      const response = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          category,
          recordId: program?.id,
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
      const payload = (await response.json().catch(() => ({}))) as { delivered?: boolean; stored?: boolean }
      setState(payload.stored && payload.delivered === false ? 'stored' : 'success')
      form.reset()
    } catch {
      setState('error')
    }
  }

  return (
    <form className="form-stack" onSubmit={submit} data-testid="contact-form">
      {program ? (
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
        <textarea id="feedback-message" name="message" required maxLength={2000} />
      </div>
      <div className="field">
        <label htmlFor="feedback-source">{messages.contact.source}</label>
        <input id="feedback-source" name="sourceUrl" type="url" inputMode="url" placeholder="https://" />
      </div>
      <div className="field">
        <label htmlFor="feedback-email">{messages.contact.email}</label>
        <input
          id="feedback-email"
          name="replyEmail"
          type="email"
          autoComplete="email"
          required={Boolean(program || service)}
        />
      </div>
      <div className="honeypot" aria-hidden="true">
        <label htmlFor="feedback-website">Website</label>
        <input id="feedback-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <label className="checkbox-field">
        <input name="consent" type="checkbox" required />
        <span>{copy?.requestConsent ?? messages.contact.consent}</span>
      </label>
      {hasTurnstile ? (
        <>
          <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" strategy="afterInteractive" />
          <div className="cf-turnstile" data-sitekey={activeSiteKey} data-theme="light" />
        </>
      ) : null}
      <Button type="submit" isLoading={state === 'sending'} loadingLabel={messages.contact.sending}>
        {copy?.requestSubmit ?? messages.contact.submit}
      </Button>
      {state === 'success' ? (
        <p className="form-status form-status--success" role="status" data-testid="contact-form-status">
          {copy?.requestSent ?? messages.contact.success}
        </p>
      ) : null}
      {state === 'stored' ? (
        <p className="form-status form-status--success" role="status" data-testid="contact-form-status">
          {copy?.requestSent ?? channelCopy.storedNotice}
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
