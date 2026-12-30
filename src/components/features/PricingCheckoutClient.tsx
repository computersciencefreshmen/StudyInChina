'use client'

import Link from 'next/link'
import { PlanInquiry, useInquiryOnly } from './PlanAvailability'
import { coverageCopy } from '@/i18n/coverage'
import { planCopy } from '@/i18n/plan-interest'
import { trackGrowth } from '@/lib/growth/client'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { InlineOtpModal } from '@/components/features/InlineOtpModal'
import { NativeCheckoutHide, NativeCompanionPricingNotice } from '@/components/features/NativeComplianceGuards'
import { Button, Card } from '@/components/ui'
import type { LaunchLocale } from '@/i18n/config'
import { getPricingCheckoutCopy, getPricingPageCopy } from '@/i18n/pricing-terms'
import { hasPaidAccess, waitForPaidAccess } from '@/lib/billing/coverage'
import { openPaddleOverlayCheckout } from '@/lib/billing/paddle-client'
import type { BillingCurrency, ProductSku, StudentEntitlementState, UpgradeQuote } from '@/lib/billing/types'
import styles from './PricingCheckout.module.css'

export interface PricingVerifiedCycleOption {
  cycleId: string
  programName: string
  degree: string
  language: string
  deadline: string | null
}

export interface PricingUniversityOption {
  id: string
  slug: string
  name: string
  cityName: string
  verifiedCycles: PricingVerifiedCycleOption[]
}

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
  paddle?: {
    env?: 'sandbox' | 'production' | 'unconfigured'
    clientToken?: string | null
  }
  quote?: UpgradeQuote
  error?: string
}

type PendingCheckout = {
  sku: ProductSku
  targetCycleIds?: string[]
}

function formatMoney(cents: number, currency: BillingCurrency = 'USD'): string {
  const value = (cents / 100).toFixed(2)
  if (currency === 'CNY') return `¥${value}`
  if (currency === 'EUR') return `€${value}`
  if (currency === 'HKD') return `HK$${value}`
  return `$${value}`
}

function formatTemplate(template: string, vars: Record<string, string | number>): string {
  let out = template
  for (const [key, val] of Object.entries(vars)) {
    out = out.replace(`{${key}}`, String(val))
  }
  return out
}

export function PricingCheckoutClient({
  locale,
  universities,
}: {
  locale: LaunchLocale
  universities: PricingUniversityOption[]
}) {
  const copy = getPricingPageCopy(locale, universities.length)
  const checkoutCopy = getPricingCheckoutCopy(locale, universities.length)
  const coverage = coverageCopy[locale]
  const eligible = universities.filter(item => item.verifiedCycles.length)
  const cycles = eligible.reduce((count, item) => count + item.verifiedCycles.length, 0)
  const { freeTier, paywall } = copy

  const selectorDialogRef = useRef<HTMLDialogElement>(null)
  const pendingCheckoutRef = useRef<PendingCheckout | null>(null)
  const checkoutInFlightRef = useRef(false)

  const [entitlements, setEntitlements] = useState<EntitlementsPayload | null>(null)
  const [selectorOpen, setSelectorOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [verifiedOnly, setVerifiedOnly] = useState(false)
  const [selectedUniversityId, setSelectedUniversityId] = useState<string>(() => universities[0]?.id ?? '')
  const [selectedCycleId, setSelectedCycleId] = useState<string>(() => universities[0]?.verifiedCycles[0]?.cycleId ?? '')

  const [otpOpen, setOtpOpen] = useState(false)
  const [otpCycleIds, setOtpCycleIds] = useState<string[]>([])

  const [busySku, setBusySku] = useState<ProductSku | null>(null)
  const [errorMessage, setErrorMessage] = useState('')
  const [checkoutUrl, setCheckoutUrl] = useState<string | null>(null)
  const [checkoutSuccessKind, setCheckoutSuccessKind] = useState<'paddle' | 'instant' | 'pending' | null>(null)
  const inquiryOnly = useInquiryOnly() || entitlements?.billing?.sales === 'inquiry'
  const plans = planCopy[locale]

  const fetchEntitlements = useCallback(async (): Promise<EntitlementsPayload | null> => {
    try {
      const response = await fetch('/api/billing/entitlements', { cache: 'no-store' })
      if (!response || !response.ok) return null
      const data = await response.json() as EntitlementsPayload
      setEntitlements(data)
      return data
    } catch {
      return null
    }
  }, [])

  useEffect(() => {
    let cancelled = false
    void fetch('/api/billing/entitlements', { cache: 'no-store' })
      .then((res) => (res && res.ok ? res.json() : null))
      .then((data: EntitlementsPayload | null) => {
        if (!cancelled && data) setEntitlements(data)
      })
      .catch(() => undefined)

    const onSessionChange = () => {
      void fetchEntitlements()
    }
    window.addEventListener('studycn:student-session-changed', onSessionChange)
    return () => {
      cancelled = true
      window.removeEventListener('studycn:student-session-changed', onSessionChange)
    }
  }, [fetchEntitlements])

  useEffect(() => {
    const dialog = selectorDialogRef.current
    if (!dialog) return
    if (selectorOpen) {
      if (typeof dialog.showModal === 'function') {
        if (!dialog.open) dialog.showModal()
      } else {
        dialog.setAttribute('open', '')
      }
    } else if (typeof dialog.close === 'function') {
      if (dialog.open) dialog.close()
    } else {
      dialog.removeAttribute('open')
    }
  }, [selectorOpen])

  const closeSelectorDialog = () => {
    const dialog = selectorDialogRef.current
    if (dialog) {
      if (typeof dialog.close === 'function') {
        if (dialog.open) dialog.close()
      } else {
        dialog.removeAttribute('open')
      }
    }
    setSelectorOpen(false)
  }

  const filteredUniversities = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return universities.filter((uni) => {
      if (verifiedOnly && uni.verifiedCycles.length === 0) return false
      if (!q) return true
      return uni.name.toLowerCase().includes(q) || uni.cityName.toLowerCase().includes(q)
    })
  }, [universities, searchQuery, verifiedOnly])

  const selectedUniversity = useMemo(() => {
    return filteredUniversities.find((u) => u.id === selectedUniversityId) ?? filteredUniversities[0] ?? null
  }, [filteredUniversities, selectedUniversityId])

  const activeCycle = useMemo(() => {
    if (!selectedUniversity || selectedUniversity.verifiedCycles.length === 0) return null
    return selectedUniversity.verifiedCycles.find((c) => c.cycleId === selectedCycleId)
      ?? selectedUniversity.verifiedCycles[0]
      ?? null
  }, [selectedUniversity, selectedCycleId])

  const selectUniversity = (uni: PricingUniversityOption) => {
    setSelectedUniversityId(uni.id)
    setSelectedCycleId(uni.verifiedCycles[0]?.cycleId ?? '')
  }

  const entitlement = entitlements?.entitlement ?? null
  const quote = entitlements?.upgradeQuote ?? null
  const hasActiveSeasonPass = hasPaidAccess(entitlement, 'tier2_season_pass')
  const hasTier1UpgradeCredit = Boolean(quote?.eligible && quote.unusedCreditCents > 0)
  const tier2Sku: ProductSku = hasTier1UpgradeCredit ? 'tier2_upgrade_from_t1' : 'tier2_season_pass'

  async function confirmAccess(sku: ProductSku, target: string | undefined, kind: 'instant' | 'paddle') {
    setCheckoutSuccessKind('pending')
    const settled = await waitForPaidAccess(fetchEntitlements, sku, target)
    window.dispatchEvent(new Event('studycn:student-session-changed'))
    if (!settled) trackGrowth('checkout_pending')
    else setCheckoutSuccessKind(kind)
  }

  const startCheckout = async (sku: ProductSku, targetCycleIds?: string[]) => {
    if (checkoutInFlightRef.current || inquiryOnly || checkoutSuccessKind === 'pending'
      || hasPaidAccess(entitlement, sku, targetCycleIds?.[0])) return
    checkoutInFlightRef.current = true
    setBusySku(sku)
    setErrorMessage('')
    setCheckoutUrl(null)
    setCheckoutSuccessKind(null)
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
          ...(targetCycleIds && targetCycleIds.length > 0 ? { targetCycleIds } : {}),
        }),
      })

      if (response.status === 401) {
        trackGrowth('checkout_auth')
        closeSelectorDialog()
        pendingCheckoutRef.current = { sku, targetCycleIds }
        setOtpCycleIds(targetCycleIds ?? [])
        setOtpOpen(true)
        return
      }

      const data = await response.json().catch(() => ({})) as CheckoutResponse
      if (!response.ok) {
        trackGrowth('checkout_failed')
        closeSelectorDialog()
        setErrorMessage(checkoutCopy.checkoutErrorGeneric)
        return
      }

      if (data.instantUpgrade) {
        closeSelectorDialog()
        await confirmAccess(sku, targetCycleIds?.[0], 'instant')
        return
      }

      if (
        data.provider !== 'creem'
        && data.providerSessionId
        && !data.providerSessionId.startsWith('mock_txn_')
        && data.paddle?.clientToken
        && (data.paddle.env === 'sandbox' || data.paddle.env === 'production')
      ) {
        closeSelectorDialog()
        const opened = await openPaddleOverlayCheckout({
          transactionId: data.providerSessionId,
          clientToken: data.paddle.clientToken,
          env: data.paddle.env,
          locale,
          onCompleted: () => { void confirmAccess(sku, targetCycleIds?.[0], 'paddle') },
          onClosed: () => undefined,
        })
        if (opened) {
          trackGrowth('checkout_ready')
          return
        }
      }

      if (data.checkoutUrl && /^https?:\/\//u.test(data.checkoutUrl)) {
        closeSelectorDialog()
        trackGrowth('checkout_ready')
        setCheckoutUrl(data.checkoutUrl)
        if (typeof window !== 'undefined') {
          if (data.provider === 'creem') {
            window.location.assign(data.checkoutUrl)
          } else {
            window.open(data.checkoutUrl, '_blank', 'noopener,noreferrer')
          }
        }
        return
      }

      trackGrowth('checkout_failed')
      closeSelectorDialog()
      setErrorMessage(checkoutCopy.checkoutErrorGeneric)
    } catch {
      trackGrowth('checkout_failed')
      closeSelectorDialog()
      setErrorMessage(checkoutCopy.checkoutErrorGeneric)
    } finally {
      checkoutInFlightRef.current = false
      setBusySku(null)
    }
  }

  const handleOpenSelector = () => {
    trackGrowth('coverage_check')
    setErrorMessage('')
    if (!selectedUniversity && universities[0]) {
      selectUniversity(universities[0])
    }
    setSelectorOpen(true)
  }

  const handleOtpClose = () => {
    pendingCheckoutRef.current = null
    setOtpCycleIds([])
    setOtpOpen(false)
  }

  const handleOtpAuthenticated = async () => {
    const pending = pendingCheckoutRef.current
    pendingCheckoutRef.current = null
    setOtpCycleIds([])
    setOtpOpen(false)

    if (!pending) return

    const refreshed = await fetchEntitlements()
    if (hasPaidAccess(refreshed?.entitlement, pending.sku, pending.targetCycleIds?.[0])) {
      return
    }

    if (pending.sku === 'tier2_season_pass' || pending.sku === 'tier2_upgrade_from_t1') {
      const resolvedSku: ProductSku = refreshed?.upgradeQuote?.eligible && refreshed.upgradeQuote.unusedCreditCents > 0
        ? 'tier2_upgrade_from_t1'
        : 'tier2_season_pass'
      await startCheckout(resolvedSku, pending.targetCycleIds)
      return
    }

    await startCheckout(pending.sku, pending.targetCycleIds)
  }

  const handleFilterToActiveCycles = () => {
    setVerifiedOnly(true)
    setSearchQuery('')
    const firstActive = universities.find((u) => u.verifiedCycles.length > 0)
    if (firstActive) {
      selectUniversity(firstActive)
    }
  }

  const handleSwitchToSeasonPass = () => {
    closeSelectorDialog()
    void startCheckout(tier2Sku)
  }

  const paidUntilFormatted = entitlement?.paidUntil
    ? entitlement.paidUntil.slice(0, 10)
    : null

  return (
    <div className={styles.pricingSection}>
      <NativeCompanionPricingNotice locale={locale} />

      <NativeCheckoutHide>
        <div className={styles.coverage} data-testid="pricing-coverage" data-public-schools={universities.length}
          data-supported-schools={eligible.length} data-supported-cycles={cycles}>
          <div>
            <h2>{coverage.heading}</h2>
            <p>{coverage.counts(universities.length, eligible.length, cycles)}</p>
            <p>{coverage.note}</p>
          </div>
          <Button variant="secondary" size="medium" onClick={handleOpenSelector} data-testid="check-coverage">{plans.choose}</Button>
        </div>
        {!inquiryOnly && <div className={styles.antiAgencyBanner} data-testid="pricing-anti-agency-banner">
          <strong>{paywall.antiAgencyBanner}</strong>
        </div>}
      </NativeCheckoutHide>

      {checkoutSuccessKind === 'pending' && <p className={styles.statusBanner} role="status">{plans.pending}</p>}
      {checkoutSuccessKind && checkoutSuccessKind !== 'pending' && (
        <div
          className={styles.statusBanner}
          role="status"
          data-testid="pricing-checkout-success"
        >
          <div className={styles.statusBannerHead}>
            <h2>{checkoutCopy.checkoutSuccessTitle}</h2>
          </div>
          <p>
            {checkoutSuccessKind === 'instant'
              ? checkoutCopy.checkoutSuccessInstantBody
              : checkoutCopy.checkoutSuccessBody}
          </p>
          <div className={styles.statusActions}>
            <Link className="atlas-button atlas-button--primary atlas-button--small" href={`/${locale}/match`}>
              {checkoutCopy.checkoutSuccessMatchCta} →
            </Link>
            <Link className="atlas-button atlas-button--secondary atlas-button--small" href={`/${locale}/universities`}>
              {checkoutCopy.checkoutSuccessUniversitiesCta} →
            </Link>
          </div>
        </div>
      )}

      {errorMessage && (
        <div className={`${styles.statusBanner} ${styles.statusBannerError}`} role="alert" data-testid="pricing-checkout-error">
          <p>{errorMessage}</p>
        </div>
      )}

      {checkoutUrl && (
        <div className={styles.statusBanner} role="status">
          <div className={styles.statusActions}>
            <a
              href={checkoutUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="pricing-checkout-link"
              className="atlas-button atlas-button--primary atlas-button--small"
            >
              {checkoutCopy.checkoutFallbackLinkLabel} ↗
            </a>
          </div>
        </div>
      )}

      <div className={styles.pricingGrid}>
        <Card className={styles.tierCard}>
          <div className={styles.tierHeader}>
            <p className={`${styles.tierEyebrow} ${styles.tierEyebrowMuted}`}>{freeTier.badge}</p>
            <h2 className={styles.tierTitle}>{freeTier.title}</h2>
            <p className={styles.tierPrice}>{freeTier.price}</p>
            <p className={styles.tierPeriod}>{freeTier.period}</p>
          </div>
          <ul className={styles.featureList}>
            {freeTier.features.map((feat, idx) => (
              <li key={idx}>{feat}</li>
            ))}
          </ul>
          <div className={styles.tierFooter}>
            <Link className="atlas-button atlas-button--secondary atlas-button--medium" href={`/${locale}/match`}>
              {freeTier.cta} →
            </Link>
          </div>
        </Card>

        <NativeCheckoutHide contents>
          <Card accent="vermilion" className={styles.tierCard}>
            <div className={styles.tierHeader}>
              <p className={`${styles.tierEyebrow} ${styles.tierEyebrowVermilion}`}>{inquiryOnly ? coverage.planned : paywall.tier1Period}</p>
              <h2 className={styles.tierTitle}>{paywall.tier1Title}</h2>
              <p className={styles.tierPrice}>{paywall.tier1Price}</p>
              <p className={styles.tierPeriod}>{paywall.tier1Period}</p>
            </div>
            <ul className={styles.featureList}>
              {paywall.tier1Features.map((feat, idx) => (
                <li key={idx}>{feat}</li>
              ))}
            </ul>
            <div className={styles.tierFooter}>
              <Button
                variant="secondary"
                size="medium"
                fullWidth
                disabled={hasActiveSeasonPass || busySku !== null || checkoutSuccessKind === 'pending'}
                isLoading={busySku === 'tier1_single_eval'}
                loadingLabel={checkoutCopy.processingCheckout}
                data-testid="pricing-tier1-cta"
                onClick={handleOpenSelector}
              >
                {inquiryOnly ? plans.choose : paywall.tier1Cta}
              </Button>
              {inquiryOnly && !hasActiveSeasonPass && <PlanInquiry locale={locale} plan="single" />}
              {hasActiveSeasonPass && (
                <p className={styles.tierHint}>{checkoutCopy.tier1IncludedInSeason}</p>
              )}
            </div>
          </Card>

          <Card accent="jade" className={`${styles.tierCard} ${styles.tierCardFeatured}`}>
            <div className={styles.tierHeader}>
              <p className={styles.tierEyebrow}>{inquiryOnly ? coverage.planned : copy.featuredBadge}</p>
              <h2 className={styles.tierTitle}>{paywall.tier2Title}</h2>
              <p className={styles.tierPrice}>{paywall.tier2Price}</p>
              <p className={styles.tierPeriod}>{paywall.tier2Period}</p>
              {!inquiryOnly && <p className={styles.pppNote}>{paywall.tier2PppNote}</p>}
              {!inquiryOnly && hasTier1UpgradeCredit && quote && !hasActiveSeasonPass && (
                <p className={styles.creditBadge} data-testid="pricing-upgrade-credit">
                  {paywall.upgradeCreditBadge(formatMoney(quote.unusedCreditCents, quote.targetCurrency))}
                </p>
              )}
              {hasActiveSeasonPass && (
                <p className={styles.activePassBadge} data-testid="pricing-tier2-active">
                  {paidUntilFormatted
                    ? `${checkoutCopy.tier2ActiveBadge} · ${formatTemplate(checkoutCopy.tier2ActiveUntilTemplate, { date: paidUntilFormatted })}`
                    : checkoutCopy.tier2ActiveBadge}
                </p>
              )}
            </div>
            <ul className={styles.featureList}>
              {paywall.tier2Features.map((feat, idx) => (
                <li key={idx}>{feat}</li>
              ))}
            </ul>
            <div className={styles.tierFooter}>
              {hasActiveSeasonPass ? (
                <Link className="atlas-button atlas-button--primary atlas-button--medium atlas-button--full" href={`/${locale}/match`}>
                  {checkoutCopy.tier2ActiveCta} →
                </Link>
              ) : inquiryOnly ? <PlanInquiry locale={locale} plan="season" /> : (
                <Button
                  variant="primary"
                  size="medium"
                  fullWidth
                  disabled={busySku !== null || checkoutSuccessKind === 'pending'}
                  isLoading={busySku === tier2Sku}
                  loadingLabel={checkoutCopy.processingCheckout}
                  data-testid="pricing-tier2-cta"
                  onClick={() => void startCheckout(tier2Sku)}
                >
                  {hasTier1UpgradeCredit && quote
                    ? paywall.upgradeDeltaCta(formatMoney(quote.deltaCents, quote.targetCurrency))
                    : paywall.tier2Cta}
                </Button>
              )}
            </div>
          </Card>
        </NativeCheckoutHide>
      </div>

      {selectorOpen && (
        <dialog
          ref={selectorDialogRef}
          className={styles.selectorDialog}
          data-testid="pricing-school-selector"
          aria-labelledby="pricing-selector-title"
          onClose={() => setSelectorOpen(false)}
          onClick={(event) => {
            if (event.target === event.currentTarget) closeSelectorDialog()
          }}
        >
          <div className={styles.selectorInner}>
            <header className={styles.selectorHeader}>
              <div className={styles.selectorHeaderCopy}>
                <p className={`${styles.tierEyebrow} ${styles.tierEyebrowVermilion}`}>{checkoutCopy.selectorEyebrow}</p>
                <h2 id="pricing-selector-title">{checkoutCopy.selectorTitle}</h2>
                <p className={styles.selectorSubtitle}>{inquiryOnly ? plans.notice : checkoutCopy.selectorSubtitle}</p>
              </div>
              <button
                type="button"
                className={styles.selectorClose}
                onClick={closeSelectorDialog}
                aria-label={checkoutCopy.selectorClose}
              >
                ×
              </button>
            </header>

            <div className={styles.selectorBody}>
              <div className={styles.searchControls}>
                <label className={styles.searchLabel}>
                  <span>{checkoutCopy.searchLabel}</span>
                  <input
                    type="search"
                    className={styles.searchInput}
                    value={searchQuery}
                    onChange={(event) => setSearchQuery(event.target.value)}
                    placeholder={checkoutCopy.searchPlaceholder}
                    data-testid="pricing-school-search"
                  />
                </label>

                <div className={styles.filterRow}>
                  <label className={styles.checkboxLabel}>
                    <input
                      type="checkbox"
                      checked={verifiedOnly}
                      onChange={(event) => setVerifiedOnly(event.target.checked)}
                      data-testid="pricing-school-verified-only"
                    />
                    <span>{checkoutCopy.verifiedOnlyLabel}</span>
                  </label>
                  <span className={styles.countPill}>
                    {formatTemplate(checkoutCopy.universityCountTemplate, { count: filteredUniversities.length })}
                  </span>
                </div>
              </div>

              <div className={styles.universityList} role="group" aria-label={checkoutCopy.searchLabel}>
                {filteredUniversities.length === 0 ? (
                  <p className={styles.emptySearch}>{checkoutCopy.noMatchingUniversities}</p>
                ) : (
                  filteredUniversities.map((uni) => {
                    const isSelected = selectedUniversity?.id === uni.id
                    const cycleCount = uni.verifiedCycles.length
                    const cycleBadge = cycleCount === 0
                      ? checkoutCopy.directoryOnlyBadge
                      : formatTemplate(
                          cycleCount === 1 ? checkoutCopy.verifiedCycleSingularTemplate : checkoutCopy.verifiedCyclesTemplate,
                          { count: cycleCount },
                        )
                    return (
                      <button
                        key={uni.id}
                        type="button"
                        className={styles.universityOption}
                        aria-pressed={isSelected}
                        data-university-slug={uni.slug}
                        onClick={() => selectUniversity(uni)}
                      >
                        <span className={styles.universityOptionMeta}>
                          <strong>{uni.name}</strong>
                          {uni.cityName && <span>{uni.cityName}</span>}
                        </span>
                        <span className={cycleCount > 0 ? styles.cycleBadgeVerified : styles.cycleBadgeDirectory}>
                          {cycleBadge}
                        </span>
                      </button>
                    )
                  })
                )}
              </div>

              {selectedUniversity && selectedUniversity.verifiedCycles.length > 0 && (
                <div className={styles.cyclePanel}>
                  <label className={styles.searchLabel}>
                    <span>{checkoutCopy.cycleSelectLabel}</span>
                    <select
                      className={styles.cycleSelect}
                      value={activeCycle?.cycleId ?? ''}
                      onChange={(event) => setSelectedCycleId(event.target.value)}
                      data-testid="pricing-cycle-select"
                    >
                      {selectedUniversity.verifiedCycles.map((cycle) => {
                        const metaParts = [
                          cycle.degree,
                          cycle.language,
                          cycle.deadline
                            ? `${checkoutCopy.deadlinePrefix}: ${cycle.deadline}`
                            : checkoutCopy.deadlineOpenLabel,
                        ].filter(Boolean)
                        return (
                          <option key={cycle.cycleId} value={cycle.cycleId}>
                            {cycle.programName} ({metaParts.join(' · ')})
                          </option>
                        )
                      })}
                    </select>
                  </label>
                  {activeCycle && (
                    <div className={styles.cycleSummary}>
                      <span>{selectedUniversity.name}</span>
                      <span>·</span>
                      <span>{activeCycle.degree}</span>
                      {activeCycle.language && (
                        <>
                          <span>·</span>
                          <span>{activeCycle.language}</span>
                        </>
                      )}
                      <span>·</span>
                      <span>
                        {activeCycle.deadline
                          ? `${checkoutCopy.deadlinePrefix}: ${activeCycle.deadline}`
                          : checkoutCopy.deadlineOpenLabel}
                      </span>
                    </div>
                  )}
                </div>
              )}

              {selectedUniversity && selectedUniversity.verifiedCycles.length === 0 && (
                <div className={styles.noCyclesNotice} role="note" data-testid="pricing-school-no-cycles-notice">
                  <strong>{checkoutCopy.noCyclesTitle}</strong>
                  <p>{checkoutCopy.noCyclesNotice}</p>
                  <div className={styles.noCyclesActions}>
                    <Button
                      type="button"
                      variant="secondary"
                      size="small"
                      data-testid="pricing-school-filter-active"
                      onClick={handleFilterToActiveCycles}
                    >
                      {checkoutCopy.filterToActiveAction}
                    </Button>
                    {!inquiryOnly && <Button
                      type="button"
                      variant="primary"
                      size="small"
                      disabled={busySku !== null}
                      data-testid="pricing-school-switch-season"
                      onClick={handleSwitchToSeasonPass}
                    >
                      {checkoutCopy.switchToSeasonPassAction}
                    </Button>}
                    <Link
                      className="text-link"
                      href={`/${locale}/universities/${selectedUniversity.slug}`}
                    >
                      {checkoutCopy.openDirectoryAction} →
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <footer className={styles.selectorFooter}>
              <Button
                type="button"
                variant="secondary"
                size="small"
                onClick={closeSelectorDialog}
              >
                {checkoutCopy.cancelLabel}
              </Button>
              {inquiryOnly ? <PlanInquiry locale={locale} plan="single" onOpen={closeSelectorDialog} /> : <Button
                type="button"
                variant="primary"
                size="small"
                disabled={!activeCycle || busySku !== null || checkoutSuccessKind === 'pending'
                  || hasPaidAccess(entitlement, 'tier1_single_eval', activeCycle?.cycleId)}
                isLoading={busySku === 'tier1_single_eval'}
                loadingLabel={checkoutCopy.processingCheckout}
                data-testid="pricing-tier1-confirm-checkout"
                onClick={() => {
                  if (!activeCycle) return
                  void startCheckout('tier1_single_eval', [activeCycle.cycleId])
                }}
              >
                {hasPaidAccess(entitlement, 'tier1_single_eval', activeCycle?.cycleId)
                  ? coverage.unlocked : checkoutCopy.confirmCheckoutCta}
              </Button>}
            </footer>
          </div>
        </dialog>
      )}

      <InlineOtpModal
        open={otpOpen}
        locale={locale}
        cycleIds={otpCycleIds}
        title={checkoutCopy.otpCheckoutTitle}
        subtitle={checkoutCopy.otpCheckoutSubtitle}
        onClose={handleOtpClose}
        onAuthenticated={handleOtpAuthenticated}
      />
    </div>
  )
}
