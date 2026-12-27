'use client'

import Link from 'next/link'
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { trackGrowth } from '@/lib/growth/client'
import { PlanInquiry, useInquiryOnly } from './PlanAvailability'
import { coverageCopy } from '@/i18n/coverage'
import { hasPaidAccess, waitForPaidAccess } from '@/lib/billing/coverage'
import { planCopy } from '@/i18n/plan-interest'
import type { LaunchLocale } from '@/i18n/config'
import { getBillingPlaybookCopy } from '@/i18n/billing-playbook'
import { openPaddleOverlayCheckout } from '@/lib/billing/paddle-client'
import type { BillingCurrency, ProductSku, StudentEntitlementState, UpgradeQuote } from '@/lib/billing/types'
import { Button } from '@/components/ui'
import { shouldHideExternalWebCheckout } from '@/lib/mobile/native-bridge'
import styles from './StudentMatch.module.css'

type EntitlementsPayload = {
  billing?: { sales?: 'inquiry' | 'live' | 'preview' }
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

const noopSubscribe = () => () => {}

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
  const inquiryOnly = useInquiryOnly() || payload?.billing?.sales === 'inquiry'
  const [busySku, setBusySku] = useState<ProductSku | null>(null)
  const [checkoutUrl, setCheckoutUrl] = useState<string | null>(null)
  const [awaiting, setAwaiting] = useState<{ sku: ProductSku; cycle?: string } | null>(null)
  const [errorMessage, setErrorMessage] = useState('')
  const hideExternalCheckout = useSyncExternalStore(
    noopSubscribe,
    shouldHideExternalWebCheckout,
    () => false,
  )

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
      trackGrowth('pricing_view')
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
  const pending = awaiting && !hasPaidAccess(entitlement, awaiting.sku, awaiting.cycle)
  const singleUnlocked = hasPaidAccess(entitlement, 'tier1_single_eval', activeCycleId)
  const seasonUnlocked = hasPaidAccess(entitlement, 'tier2_season_pass')
  const quote = payload?.upgradeQuote ?? null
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
    if (inquiryOnly || pending || busySku !== null || hasPaidAccess(entitlement, sku, activeCycleId)) return
    setLoading(true)
    setBusySku(sku)
    setErrorMessage('')
    setAwaiting(null)
    setCheckoutUrl(null)
    try {
      const growth = trackGrowth('checkout_start')
      const response = await fetch('/api/billing/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        cache: 'no-store',
        body: JSON.stringify({
          sku,
          locale,
          growth,
          ...(activeCycleId ? { targetCycleIds: [activeCycleId] } : {}),
        }),
      })
      if (response.status === 401) {
        trackGrowth('checkout_auth')
        if (onRequireOtp) {
          onRequireOtp(sku)
        } else {
          setErrorMessage(bp.quotaErrors.otpRequired)
        }
        return
      }
      const data = await response.json().catch(() => ({})) as CheckoutResponse
      if (!response.ok) {
        trackGrowth('checkout_failed')
        setErrorMessage(bp.inlineOtp.error)
        return
      }
      const confirmAccess = async () => {
        setAwaiting({ sku, cycle: activeCycleId })
        const refreshed = await waitForPaidAccess(fetchEntitlements, sku, activeCycleId)
        window.dispatchEvent(new Event('studycn:student-session-changed'))
        suppressDialogCloseRef.current = false
        if (refreshed) {
          setAwaiting(null)
          onEntitlementChanged?.(refreshed.entitlement)
          onClose()
        } else {
          trackGrowth('checkout_pending')
          const dialog = dialogRef.current
          if (dialog && !dialog.open) dialog.showModal?.()
        }
      }
      if (data.instantUpgrade) {
        await confirmAccess()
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
        // Some providers emit closed immediately after completed. That close
        // must not dismiss a still-pending entitlement check.
        let completed = false
        const opened = await openPaddleOverlayCheckout({
          transactionId: data.providerSessionId,
          clientToken: data.paddle.clientToken,
          env: data.paddle.env,
          locale,
          successUrl: data.successUrl,
          onCompleted: () => {
            if (completed) return
            completed = true
            void confirmAccess()
          },
          onClosed: () => {
            if (completed) return
            suppressDialogCloseRef.current = false
            onClose()
          },
        })
        if (opened) {
          trackGrowth('checkout_ready')
          return
        }
        suppressDialogCloseRef.current = false
        if (dialog && !dialog.open && typeof dialog.showModal === 'function') {
          dialog.showModal()
        }
      }
      if (data.checkoutUrl && /^https?:\/\//u.test(data.checkoutUrl)) {
        setCheckoutUrl(data.checkoutUrl)
        trackGrowth('checkout_ready')
        if (typeof window !== 'undefined') {
          if (data.provider === 'creem') {
            window.location.assign(data.checkoutUrl)
          } else {
            window.open(data.checkoutUrl, '_blank', 'noopener,noreferrer')
          }
        }
      } else {
        trackGrowth('checkout_failed')
        setErrorMessage(bp.inlineOtp.error)
      }
    } catch {
      trackGrowth('checkout_failed')
      setErrorMessage(bp.inlineOtp.error)
    } finally {
      setBusySku(null)
      setLoading(false)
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

          {!hideExternalCheckout && inquiryOnly && <p role="note" className={styles.conflictBanner}>{planCopy[locale].notice}</p>}
          {!hideExternalCheckout && !inquiryOnly && (
            <div className={styles.antiAgencyBanner} data-testid="anti-agency-banner">
              <strong>{bp.paywall.antiAgencyBanner}</strong>
            </div>
          )}

          {errorMessage && (
            <p role="alert" className={styles.m4FitErr}>{errorMessage}</p>
          )}
          {pending && (
            <p role="status" className={styles.advisorMilestone}>{planCopy[locale].pending}</p>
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

          {hideExternalCheckout ? (
            <div className={styles.conflictBanner} role="note" data-testid="paywall-native-companion">
              <strong>
                {locale === 'zh'
                  ? '移动客户端免费伴侣模式'
                  : locale === 'ru'
                    ? 'Бесплатный мобильный режим'
                    : locale === 'de'
                      ? 'Kostenloser Mobil-Modus'
                      : locale === 'fr'
                        ? 'Mode mobile compagnon gratuit'
                        : locale === 'es'
                          ? 'Modo móvil gratuito'
                          : 'Free mobile companion mode'}
              </strong>
              <p>
                {locale === 'zh'
                  ? '移动客户端提供完整大学检索、截止日日历、收藏同步与资格自查。如已在官网拥有季票或通行证，请在客户端内使用相同邮箱登录即可同步权益；移动应用内不发起外部网页支付。'
                  : locale === 'ru'
                    ? 'В мобильном приложении доступны бесплатный поиск вузов, календарь дедлайнов, избранное и чек-листы. Для синхронизации уже активного доступа войдите по своей электронной почте.'
                    : locale === 'de'
                      ? 'Die mobile App bietet kostenlose Hochschulsuche, Fristenkalender, Merklisten und Checklisten. Melden Sie sich mit Ihrer E-Mail an, um vorhandene Berechtigungen zu synchronisieren.'
                      : locale === 'fr'
                        ? 'L’application mobile offre gratuitement la recherche d’universités, le calendrier des échéances, les favoris et les listes de contrôle. Connectez-vous avec votre e-mail pour synchroniser un accès existant.'
                        : locale === 'es'
                          ? 'La aplicación móvil incluye búsqueda gratuita de universidades, calendario de plazos, favoritos y listas de verificación. Inicia sesión con tu correo para sincronizar un pase existente.'
                          : 'The mobile app includes full free directory search, deadline calendars, saved shortlists, and eligibility checklists. Sign in with your verified email to sync an existing pass across devices.'}
              </p>
              {!payload?.authenticated && onRequireOtp ? (
                <div className={styles.paywallTierFoot}>
                  <Button
                    variant="secondary"
                    size="small"
                    data-testid="paywall-native-signin-cta"
                    onClick={() => onRequireOtp()}
                  >
                    {locale === 'zh'
                      ? '登录同步已购权益'
                      : locale === 'ru'
                        ? 'Войти для синхронизации'
                        : locale === 'de'
                          ? 'Anmelden zum Synchronisieren'
                          : locale === 'fr'
                            ? 'Se connecter pour synchroniser'
                            : locale === 'es'
                              ? 'Iniciar sesión para sincronizar'
                              : 'Sign in to sync account'}
                  </Button>
                </div>
              ) : null}
            </div>
          ) : (
            <div className={styles.paywallGrid}>
            <article className={styles.paywallTierCard} data-testid="paywall-tier1-card">
              <div className={styles.paywallTierHead}>
                <h3>{bp.paywall.tier1Title}</h3>
                {inquiryOnly && <span className={styles.sheetNote}>{coverageCopy[locale].planned}</span>}
                <strong className={styles.paywallPrice}>{bp.paywall.tier1Price}</strong>
                <p className={styles.sheetNote}>{bp.paywall.tier1Period}</p>
              </div>
              <ul className={styles.plainList}>
                {bp.paywall.tier1Features.map((feat, idx) => (
                  <li key={idx}>{feat}</li>
                ))}
              </ul>
              <div className={styles.paywallTierFoot}>
                {inquiryOnly ? <PlanInquiry locale={locale} plan="single" onOpen={onClose} /> : canCheckoutTier1 ? (
                  <Button
                    variant="secondary"
                    size="small"
                    isLoading={busySku === 'tier1_single_eval'}
                    disabled={loading || busySku !== null || Boolean(pending) || singleUnlocked}
                    data-testid="paywall-tier1-cta"
                    onClick={() => void startCheckout('tier1_single_eval')}
                  >
                    {singleUnlocked ? coverageCopy[locale].unlocked : bp.paywall.tier1Cta}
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
                {inquiryOnly && <span className={styles.sheetNote}>{coverageCopy[locale].planned}</span>}
                <strong className={styles.paywallPrice}>{bp.paywall.tier2Price}</strong>
                <p className={styles.sheetNote}>{bp.paywall.tier2Period}</p>
                {!inquiryOnly && <p className={styles.paywallPppNote}>{bp.paywall.tier2PppNote}</p>}
                {!inquiryOnly && hasTier1UpgradeCredit && quote && (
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
                {inquiryOnly ? <PlanInquiry locale={locale} plan="season" onOpen={onClose} /> : <Button
                  size="small"
                  isLoading={busySku === tier2Sku}
                  disabled={loading || busySku !== null || Boolean(pending) || seasonUnlocked}
                  data-testid="paywall-tier2-cta"
                  onClick={() => void startCheckout(tier2Sku)}
                >
                  {seasonUnlocked ? coverageCopy[locale].unlocked : hasTier1UpgradeCredit && quote
                    ? bp.paywall.upgradeDeltaCta(formatMoney(quote.deltaCents, quote.targetCurrency))
                    : bp.paywall.tier2Cta}
                </Button>}
              </div>
            </article>
            </div>
          )}
        </div>
      </div>
    </dialog>
  )
}
