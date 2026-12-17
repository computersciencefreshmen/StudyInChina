'use client'

import Link from 'next/link'
import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react'
import type { LaunchLocale } from '@/i18n/config'
import { getBillingPlaybookCopy } from '@/i18n/billing-playbook'
import { openPaddleOverlayCheckout } from '@/lib/billing/paddle-client'
import type { BillingCurrency, ProductSku, StudentEntitlementState, UpgradeQuote } from '@/lib/billing/types'
import { Button } from '@/components/ui'
import styles from './StudentMatch.module.css'

type EntitlementsPayload = {
  authenticated: boolean
  subject?: string
  entitlement: StudentEntitlementState | null
  upgradeQuote: UpgradeQuote | null
  slotsRemainingThisWeek: number
}

type CheckoutResponse = {
  provider?: 'paddle' | 'creem' | 'stripe_hk'
  instantUpgrade?: boolean
  checkoutUrl?: string | null
  providerSessionId?: string
  successUrl?: string
  paddle?: {
    env?: 'sandbox' | 'production' | 'unconfigured'
    clientToken?: string | null
  }
  creem?: {
    configured?: boolean
    env?: 'test' | 'production' | 'unconfigured'
  }
  quote?: UpgradeQuote
  error?: string
}

function formatMoney(cents: number, currency: BillingCurrency = 'USD'): string {
  const value = (cents / 100).toFixed(cents % 100 === 0 ? 2 : 2)
  if (currency === 'CNY') return `¥${value}`
  if (currency === 'EUR') return `€${value}`
  if (currency === 'HKD') return `HK$${value}`
  return `$${value}`
}

export function PaywallPricingDrawer({
  open,
  locale,
  activeCycleId,
  reasonCode,
  onClose,
  onRequireOtp,
  onEntitlementChanged,
}: {
  open: boolean
  locale: LaunchLocale
  activeCycleId?: string
  reasonCode?: 'upgrade_required' | 'playbook_slots_full' | 'season_eval_cap_reached' | 'clawback_suspended'
  onClose: () => void
  onRequireOtp?: (pendingSku?: ProductSku) => void
  onEntitlementChanged?: (entitlement: StudentEntitlementState | null) => void
}) {
  const bp = getBillingPlaybookCopy(locale)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const suppressDialogCloseRef = useRef(false)
  const [loading, setLoading] = useState(false)
  const [payload, setPayload] = useState<EntitlementsPayload | null>(null)
  const [busySku, setBusySku] = useState<ProductSku | null>(null)
  const [checkoutUrl, setCheckoutUrl] = useState<string | null>(null)
  const [checkoutMessage, setCheckoutMessage] = useState('')
  const [errorMessage, setErrorMessage] = useState('')

  const [waitlistSku, setWaitlistSku] = useState<'tier3_doc_polish' | 'tier3_1v1_diagnosis'>('tier3_doc_polish')
  const [waitlistEmail, setWaitlistEmail] = useState('')
  const [consentNoGuarantee, setConsentNoGuarantee] = useState(false)
  const [waitlistBusy, setWaitlistBusy] = useState(false)
  const [waitlistDone, setWaitlistDone] = useState(false)
  const [waitlistError, setWaitlistError] = useState('')

  const fetchEntitlements = useCallback(async () => {
    try {
      const response = await fetch('/api/billing/entitlements', { cache: 'no-store' })
      if (!response.ok) return null
      const data = await response.json() as EntitlementsPayload
      setPayload(data)
      return data
    } catch {
      return null
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open) {
      suppressDialogCloseRef.current = false
      if (!dialog.open && typeof dialog.showModal === 'function') {
        dialog.showModal()
      }
      let cancelled = false
      void fetch('/api/billing/entitlements', { cache: 'no-store' })
        .then(res => (res.ok ? res.json() : null))
        .then((data: EntitlementsPayload | null) => {
          if (!cancelled && data) setPayload(data)
        })
        .catch(() => undefined)
      return () => { cancelled = true }
    } else if (dialog.open) {
      dialog.close()
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const onSessionChange = () => {
      void fetchEntitlements().then((data) => {
        if (data?.entitlement) onEntitlementChanged?.(data.entitlement)
      })
    }
    window.addEventListener('studycn:student-session-changed', onSessionChange)
    return () => window.removeEventListener('studycn:student-session-changed', onSessionChange)
  }, [open, fetchEntitlements, onEntitlementChanged])

  if (!open) return null

  const entitlement = payload?.entitlement ?? null
  const quote = payload?.upgradeQuote ?? null
  const slotsRemaining = payload?.slotsRemainingThisWeek ?? 5
  const hasTier1UpgradeCredit = Boolean(quote?.eligible && quote.unusedCreditCents > 0)
  const canCheckoutTier1 = Boolean(activeCycleId)
  const tier2Sku: ProductSku = hasTier1UpgradeCredit ? 'tier2_upgrade_from_t1' : 'tier2_season_pass'

  const reasonBanner = reasonCode === 'playbook_slots_full'
    ? bp.quotaErrors.playbookSlotsFull
    : reasonCode === 'season_eval_cap_reached'
      ? bp.quotaErrors.seasonEvalCapReached
      : reasonCode === 'clawback_suspended'
        ? bp.quotaErrors.clawbackSuspended
        : reasonCode === 'upgrade_required'
          ? bp.quotaErrors.upgradeRequired
          : null

  async function startCheckout(sku: ProductSku) {
    setLoading(true)
    setBusySku(sku)
    setErrorMessage('')
    setCheckoutMessage('')
    setCheckoutUrl(null)
    try {
      const response = await fetch('/api/billing/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        cache: 'no-store',
        body: JSON.stringify({
          sku,
          locale,
          ...(activeCycleId ? { targetCycleIds: [activeCycleId] } : {}),
        }),
      })
      if (response.status === 401) {
        if (onRequireOtp) {
          onRequireOtp(sku)
        } else {
          setErrorMessage(bp.quotaErrors.otpRequired)
        }
        return
      }
      const data = await response.json().catch(() => ({})) as CheckoutResponse
      if (!response.ok) {
        setErrorMessage(bp.inlineOtp.error)
        return
      }
      if (data.instantUpgrade) {
        const refreshed = await fetchEntitlements()
        window.dispatchEvent(new Event('studycn:student-session-changed'))
        onEntitlementChanged?.(refreshed?.entitlement ?? null)
        setCheckoutMessage(bp.paywall.tier2Title)
        onClose()
        return
      }
      if (
        data.provider !== 'creem'
        && data.providerSessionId
        && !data.providerSessionId.startsWith('mock_txn_')
        && data.paddle?.clientToken
        && (data.paddle.env === 'sandbox' || data.paddle.env === 'production')
      ) {
        const dialog = dialogRef.current
        suppressDialogCloseRef.current = true
        if (dialog?.open) {
          dialog.close()
        }
        let settled = false
        const finishOverlay = (refreshSession: boolean) => {
          if (settled) return
          settled = true
          suppressDialogCloseRef.current = false
          if (refreshSession) {
            window.dispatchEvent(new Event('studycn:student-session-changed'))
          }
          onClose()
        }
        const opened = await openPaddleOverlayCheckout({
          transactionId: data.providerSessionId,
          clientToken: data.paddle.clientToken,
          env: data.paddle.env,
          locale,
          successUrl: data.successUrl,
          onCompleted: () => {
            void (async () => {
              let refreshed: EntitlementsPayload | null = null
              for (let attempt = 0; attempt < 5; attempt += 1) {
                refreshed = await fetchEntitlements()
                if (
                  refreshed?.entitlement?.tier === 'tier1_single'
                  || refreshed?.entitlement?.tier === 'tier2_season'
                ) {
                  break
                }
                await new Promise(resolve => setTimeout(resolve, 1200))
              }
              onEntitlementChanged?.(refreshed?.entitlement ?? null)
              finishOverlay(true)
            })()
          },
          onClosed: () => finishOverlay(false),
        })
        if (opened) return
        suppressDialogCloseRef.current = false
        if (dialog && !dialog.open && typeof dialog.showModal === 'function') {
          dialog.showModal()
        }
      }
      if (data.checkoutUrl && /^https?:\/\//u.test(data.checkoutUrl)) {
        setCheckoutUrl(data.checkoutUrl)
        if (typeof window !== 'undefined') {
          if (data.provider === 'creem') {
            window.location.assign(data.checkoutUrl)
          } else {
            window.open(data.checkoutUrl, '_blank', 'noopener,noreferrer')
          }
        }
      } else {
        setErrorMessage(bp.inlineOtp.error)
      }
    } catch {
      setErrorMessage(bp.inlineOtp.error)
    } finally {
      setBusySku(null)
      setLoading(false)
    }
  }

  async function submitWaitlist(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!consentNoGuarantee || waitlistBusy) return
    setWaitlistBusy(true)
    setWaitlistError('')
    try {
      const response = await fetch('/api/billing/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        cache: 'no-store',
        body: JSON.stringify({
          sku: waitlistSku,
          ...(waitlistEmail.trim() ? { email: waitlistEmail.trim() } : {}),
          locale,
          consentNoGuarantee: true,
          ...(activeCycleId ? { targetCycleIds: [activeCycleId] } : {}),
        }),
      })
      if (!response.ok) {
        setWaitlistError(response.status === 429 ? bp.inlineOtp.rateLimited : bp.inlineOtp.error)
        return
      }
      const data = await response.json() as { slotsRemainingThisWeek?: number }
      setWaitlistDone(true)
      if (typeof data.slotsRemainingThisWeek === 'number') {
        setPayload(prev => prev ? { ...prev, slotsRemainingThisWeek: data.slotsRemainingThisWeek! } : prev)
      }
    } catch {
      setWaitlistError(bp.inlineOtp.error)
    } finally {
      setWaitlistBusy(false)
    }
  }

  return (
    <dialog
      ref={dialogRef}
      className={`${styles.sheet} ${styles.paywallDrawer}`}
      data-testid="paywall-drawer"
      aria-labelledby="paywall-drawer-title"
      onClose={() => {
        if (suppressDialogCloseRef.current) return
        onClose()
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close()
      }}
    >
      <div className={styles.sheetInner}>
        <header className={styles.sheetHeader}>
          <div>
            <h2 id="paywall-drawer-title">{bp.paywall.heading}</h2>
            <p className={styles.sheetNote}>{bp.paywall.subheading}</p>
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
          {reasonBanner && (
            <div className={styles.conflictBanner} role="status" data-testid="paywall-reason-banner">
              <p>{reasonBanner}</p>
            </div>
          )}

          <div className={styles.antiAgencyBanner} data-testid="anti-agency-banner">
            <strong>{bp.paywall.antiAgencyBanner}</strong>
          </div>

          {errorMessage && (
            <p role="alert" className={styles.m4FitErr}>{errorMessage}</p>
          )}
          {checkoutMessage && (
            <p role="status" className={styles.advisorMilestone}>{checkoutMessage}</p>
          )}
          {checkoutUrl && (
            <div className={styles.paywallCheckoutLinkBox} role="status">
              <a
                href={checkoutUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="paywall-checkout-link"
                className="atlas-button atlas-button--primary atlas-button--small"
              >
                {bp.paywall.tier2Cta} ↗
              </a>
            </div>
          )}

          <div className={styles.paywallGrid}>
            <article className={styles.paywallTierCard} data-testid="paywall-tier1-card">
              <div className={styles.paywallTierHead}>
                <h3>{bp.paywall.tier1Title}</h3>
                <strong className={styles.paywallPrice}>{bp.paywall.tier1Price}</strong>
                <p className={styles.sheetNote}>{bp.paywall.tier1Period}</p>
              </div>
              <ul className={styles.plainList}>
                {bp.paywall.tier1Features.map((feat, idx) => (
                  <li key={idx}>{feat}</li>
                ))}
              </ul>
              <div className={styles.paywallTierFoot}>
                {canCheckoutTier1 ? (
                  <Button
                    variant="secondary"
                    size="small"
                    isLoading={busySku === 'tier1_single_eval'}
                    disabled={loading || busySku !== null || entitlement?.tier === 'tier2_season'}
                    data-testid="paywall-tier1-cta"
                    onClick={() => void startCheckout('tier1_single_eval')}
                  >
                    {bp.paywall.tier1Cta}
                  </Button>
                ) : (
                  <Link className="atlas-button atlas-button--secondary atlas-button--small" href={`/${locale}/match`}>
                    {bp.paywall.tier1Cta} →
                  </Link>
                )}
              </div>
            </article>

            <article className={`${styles.paywallTierCard} ${styles.paywallTierFeatured}`} data-testid="paywall-tier2-card">
              <div className={styles.paywallTierHead}>
                <h3>{bp.paywall.tier2Title}</h3>
                <strong className={styles.paywallPrice}>{bp.paywall.tier2Price}</strong>
                <p className={styles.sheetNote}>{bp.paywall.tier2Period}</p>
                <p className={styles.paywallPppNote}>{bp.paywall.tier2PppNote}</p>
                {hasTier1UpgradeCredit && quote && (
                  <p className={styles.paywallCreditBadge} data-testid="paywall-upgrade-credit">
                    {bp.paywall.upgradeCreditBadge(formatMoney(quote.unusedCreditCents, quote.targetCurrency))}
                  </p>
                )}
              </div>
              <ul className={styles.plainList}>
                {bp.paywall.tier2Features.map((feat, idx) => (
                  <li key={idx}>{feat}</li>
                ))}
              </ul>
              <div className={styles.paywallTierFoot}>
                <Button
                  size="small"
                  isLoading={busySku === tier2Sku}
                  disabled={loading || busySku !== null}
                  data-testid="paywall-tier2-cta"
                  onClick={() => void startCheckout(tier2Sku)}
                >
                  {hasTier1UpgradeCredit && quote
                    ? bp.paywall.upgradeDeltaCta(formatMoney(quote.deltaCents, quote.targetCurrency))
                    : bp.paywall.tier2Cta}
                </Button>
              </div>
            </article>
          </div>

          <section className={styles.paywallTier3Box} aria-labelledby="paywall-tier3-title" data-testid="paywall-tier3-waitlist">
            <div className={styles.paywallTier3Head}>
              <h3 id="paywall-tier3-title">{bp.paywall.tier3Heading}</h3>
              <span className={styles.advisorVersionTag}>{bp.paywall.tier3SlotsRemaining(slotsRemaining)}</span>
            </div>

            {waitlistDone ? (
              <p role="status" className={styles.advisorMilestone} data-testid="paywall-waitlist-success">
                {bp.paywall.tier3WaitlistSuccess}
              </p>
            ) : (
              <form className={styles.paywallWaitlistForm} onSubmit={submitWaitlist}>
                <div className={styles.paywallRadioGroup}>
                  <label className={styles.checkLabel}>
                    <input
                      type="radio"
                      name="tier3-sku"
                      checked={waitlistSku === 'tier3_doc_polish'}
                      onChange={() => setWaitlistSku('tier3_doc_polish')}
                    />
                    <span>{bp.paywall.tier3SkuPolish}</span>
                  </label>
                  <label className={styles.checkLabel}>
                    <input
                      type="radio"
                      name="tier3-sku"
                      checked={waitlistSku === 'tier3_1v1_diagnosis'}
                      onChange={() => setWaitlistSku('tier3_1v1_diagnosis')}
                    />
                    <span>{bp.paywall.tier3SkuDiagnosis}</span>
                  </label>
                </div>

                <label className="field">
                  <span>{bp.inlineOtp.emailLabel}</span>
                  <input
                    type="email"
                    maxLength={254}
                    value={waitlistEmail}
                    onChange={event => setWaitlistEmail(event.target.value)}
                    placeholder="student@example.com"
                  />
                </label>

                <label className={styles.checkLabel}>
                  <input
                    type="checkbox"
                    checked={consentNoGuarantee}
                    onChange={event => setConsentNoGuarantee(event.target.checked)}
                    data-testid="tier3-no-guarantee-checkbox"
                  />
                  <span>{bp.paywall.tier3NoGuaranteeConsent}</span>
                </label>

                {waitlistError && <p role="alert" className={styles.m4FitErr}>{waitlistError}</p>}

                <div>
                  <Button
                    type="submit"
                    variant="secondary"
                    size="small"
                    disabled={!consentNoGuarantee || waitlistBusy}
                    isLoading={waitlistBusy}
                    data-testid="tier3-waitlist-submit"
                  >
                    {bp.paywall.tier3WaitlistCta}
                  </Button>
                </div>
              </form>
            )}
          </section>
        </div>
      </div>
    </dialog>
  )
}
