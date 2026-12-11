'use client'

import { useId, useRef, useState, type FormEvent } from 'react'
import { Badge, Button, Card, SectionHeading } from '@/components/ui'
import { certaintyTiersCopyByLocale } from '@/i18n/certainty-tiers'
import type { LaunchLocale } from '@/i18n/config'
import { CERTAINTY_TIERS, type CertaintyTierId } from '@/lib/billing/certainty-tiers'
import styles from './CertaintyTiersSection.module.css'

export function CertaintyTiersSection({ locale }: { locale: LaunchLocale }) {
  const id = useId()
  const copy = certaintyTiersCopyByLocale[locale] ?? certaintyTiersCopyByLocale.en
  const emailInputRef = useRef<HTMLInputElement>(null)

  const [selectedTierId, setSelectedTierId] = useState<CertaintyTierId>('certainty_csc_review')
  const [email, setEmail] = useState('')
  const [targetTrackOrPrograms, setTargetTrackOrPrograms] = useState('')
  const [notes, setNotes] = useState('')
  const [consentNoGuarantee, setConsentNoGuarantee] = useState(false)
  const [website, setWebsite] = useState('')
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [checkoutUrl, setCheckoutUrl] = useState<string | null>(null)

  function handleSelectTier(tierId: CertaintyTierId) {
    setSelectedTierId(tierId)
    setStatus('idle')
    setCheckoutUrl(null)
    emailInputRef.current?.focus()
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!consentNoGuarantee || !email.trim()) {
      setStatus('error')
      return
    }

    setStatus('submitting')
    setCheckoutUrl(null)

    try {
      const response = await fetch('/api/certainty/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          tierId: selectedTierId,
          email: email.trim(),
          locale,
          targetTrackOrPrograms: targetTrackOrPrograms.trim(),
          notes: notes.trim(),
          consentNoGuarantee: true,
          website,
        }),
      })

      if (!response.ok) {
        setStatus('error')
        return
      }

      const payload = (await response.json()) as {
        ok?: boolean
        checkoutUrl?: string | null
      }
      setCheckoutUrl(typeof payload.checkoutUrl === 'string' ? payload.checkoutUrl : null)
      setStatus('success')
      setNotes('')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section
      className="atlas-container atlas-section section-block--tight"
      id="certainty-tiers"
      data-testid="certainty-tiers-section"
    >
      <SectionHeading
        eyebrow={copy.eyebrow}
        title={copy.title}
        description={copy.description}
        level={2}
      />

      <div
        className={styles.complianceBanner}
        role="note"
        data-testid="certainty-compliance-banner"
      >
        <p className={styles.complianceTitle}>{copy.complianceTitle}</p>
        <p className={styles.complianceLead}>{copy.complianceNoGuarantee}</p>
        <p className={styles.complianceBody}>{copy.complianceOfficialFree}</p>
      </div>

      <div className={styles.tiersGrid}>
        {CERTAINTY_TIERS.map((tier) => {
          const tierCopy = copy.tiers[tier.id]
          const isSelected = selectedTierId === tier.id
          return (
            <Card
              key={tier.id}
              accent={tier.featured ? 'jade' : 'none'}
              className={`${styles.tierCard} ${isSelected ? styles.tierCardSelected : ''}`}
              data-testid={`certainty-tier-${tier.id}`}
            >
              <div>
                <Badge tone={tier.featured ? 'jade' : 'neutral'}>{tierCopy.badge}</Badge>
                <h3 className="atlas-card__title" style={{ marginTop: '0.55rem' }}>
                  {tierCopy.title}
                </h3>
                <p className={styles.price}>{tier.priceDisplay}</p>
                <p className={styles.cadence}>{tierCopy.cadenceLabel}</p>
                <p className={styles.summary}>{tierCopy.summary}</p>
                <ul className="legal-list" style={{ paddingInlineStart: '1.1rem' }}>
                  {tierCopy.deliverables.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="atlas-card__footer">
                <Button
                  type="button"
                  variant={tier.featured || isSelected ? 'primary' : 'secondary'}
                  size="small"
                  fullWidth
                  data-testid={`certainty-tier-cta-${tier.id}`}
                  onClick={() => handleSelectTier(tier.id)}
                >
                  {tierCopy.ctaLabel}
                </Button>
              </div>
            </Card>
          )
        })}
      </div>

      <div className={styles.formPanel} id="certainty-inquiry-form">
        {status === 'success' ? (
          <div className={styles.successBox} role="status" data-testid="certainty-inquiry-success">
            <p style={{ margin: 0 }}>{copy.form.successMessage}</p>
            <div className={styles.actions}>
              {checkoutUrl ? (
                <a
                  href={checkoutUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="atlas-button atlas-button--primary atlas-button--small"
                >
                  {copy.form.checkoutLinkLabel} ↗
                </a>
              ) : null}
              <Button
                type="button"
                variant="secondary"
                size="small"
                onClick={() => {
                  setStatus('idle')
                  setConsentNoGuarantee(false)
                }}
              >
                {copy.form.closeLabel}
              </Button>
            </div>
          </div>
        ) : (
          <form className={styles.form} onSubmit={handleSubmit} data-testid="certainty-inquiry-form">
            <div className={styles.honeypot} aria-hidden="true">
              <label htmlFor={`${id}-website`}>Website</label>
              <input
                id={`${id}-website`}
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
              />
            </div>

            <div className={styles.row}>
              <div className={styles.field}>
                <label htmlFor={`${id}-tier`}>{copy.form.selectedLabel}</label>
                <select
                  id={`${id}-tier`}
                  value={selectedTierId}
                  onChange={(e) => setSelectedTierId(e.target.value as CertaintyTierId)}
                >
                  {CERTAINTY_TIERS.map((tier) => (
                    <option key={tier.id} value={tier.id}>
                      {copy.tiers[tier.id].title} ({tier.priceDisplay})
                    </option>
                  ))}
                </select>
              </div>
              <div className={styles.field}>
                <label htmlFor={`${id}-email`}>{copy.form.emailLabel}</label>
                <input
                  ref={emailInputRef}
                  id={`${id}-email`}
                  type="email"
                  required
                  placeholder={copy.form.emailPlaceholder}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div className={styles.field}>
              <label htmlFor={`${id}-target`}>{copy.form.targetLabel}</label>
              <input
                id={`${id}-target`}
                type="text"
                maxLength={300}
                placeholder={copy.form.targetPlaceholder}
                value={targetTrackOrPrograms}
                onChange={(e) => setTargetTrackOrPrograms(e.target.value)}
              />
            </div>

            <div className={styles.field}>
              <label htmlFor={`${id}-notes`}>{copy.form.notesLabel}</label>
              <textarea
                id={`${id}-notes`}
                rows={3}
                maxLength={1500}
                placeholder={copy.form.notesPlaceholder}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>

            <label className={styles.consentRow} htmlFor={`${id}-consent-no-guarantee`}>
              <input
                id={`${id}-consent-no-guarantee`}
                type="checkbox"
                checked={consentNoGuarantee}
                onChange={(e) => setConsentNoGuarantee(e.target.checked)}
                data-testid="certainty-no-guarantee-checkbox"
              />
              <span>{copy.form.consentNoGuaranteeLabel}</span>
            </label>

            {!consentNoGuarantee ? (
              <p className={styles.hint}>{copy.form.consentRequiredHint}</p>
            ) : null}

            <div className={styles.actions}>
              <Button
                type="submit"
                variant="primary"
                size="medium"
                disabled={!consentNoGuarantee || status === 'submitting'}
                data-testid="certainty-submit-button"
              >
                {status === 'submitting' ? copy.form.submittingLabel : copy.form.submitLabel}
              </Button>
            </div>

            {status === 'error' ? (
              <p className={styles.errorText} role="alert">
                {copy.form.errorMessage}
              </p>
            ) : null}
          </form>
        )}
      </div>
    </section>
  )
}
