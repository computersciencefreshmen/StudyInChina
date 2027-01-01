'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import type { LaunchLocale } from '@/i18n/config'
import { getBillingPlaybookCopy } from '@/i18n/billing-playbook'
import { localize } from '@/lib/data/format'
import type { RealityCheckSummary } from '@/lib/data/types'
import type { PublicRealityCheck } from './public-reality-check'
import { Button } from '@/components/ui'
import { InlineOtpModal } from './InlineOtpModal'
import { useHideExternalWebCheckout } from './NativeComplianceGuards'
import { PaywallPricingDrawer } from './PaywallPricingDrawer'
import styles from './StudentMatch.module.css'

const NATIVE_LOCKED_NOTE: Record<LaunchLocale, string> = {
  en: 'Deep local insights unlock automatically when signed in with an existing web pass.',
  zh: '使用已开通通行证的邮箱登录后，将自动同步解锁深度本地洞察。',
  ru: 'Подробные заметки автоматически открываются после входа в аккаунт с активным доступом.',
  de: 'Detaillierte Hinweise werden nach Anmeldung mit einem bestehenden Web-Zugang automatisch freigeschaltet.',
  fr: 'Les conseils détaillés se débloquent automatiquement après connexion avec un accès web existant.',
  es: 'Los detalles avanzados se desbloquean automáticamente al iniciar sesión con un pase web existente.',
}

function approxUsd(cny: number): number {
  return Math.round(cny / 7.15)
}

export function RealityCheckCard({
  locale,
  summary,
  isTier2Unlocked = false,
  activeCycleId,
  onOpenPaywall,
}: {
  locale: LaunchLocale
  summary: PublicRealityCheck | RealityCheckSummary
  isTier2Unlocked?: boolean
  activeCycleId?: string
  onOpenPaywall?: () => void
}) {
  const bp = getBillingPlaybookCopy(locale)
  const rc = bp.realityCheck
  const hideExternalCheckout = useHideExternalWebCheckout()
  const [localPaywallOpen, setLocalPaywallOpen] = useState(false)

  const insights = isTier2Unlocked && 'tier2Insights' in summary ? summary.tier2Insights : undefined
  const usdMin = approxUsd(summary.monthlyLivingCostCny.min)
  const usdMax = approxUsd(summary.monthlyLivingCostCny.max)
  const dormStars = `${'★'.repeat(summary.dormReality.rating)}${'☆'.repeat(5 - summary.dormReality.rating)}`
  const englishStars = `${'★'.repeat(summary.englishClassroomScore)}${'☆'.repeat(5 - summary.englishClassroomScore)}`

  function handleUnlockClick() {
    if (onOpenPaywall) {
      onOpenPaywall()
      return
    }
    setLocalPaywallOpen(true)
  }

  return (
    <section
      className={styles.realityCheckCard}
      data-testid="reality-check-card"
      data-layer="community-digest"
      aria-label={rc.badgeLabel}
    >
      <div className={styles.realityCheckHeader}>
        <span className={styles.realityCheckBadge}>{rc.badgeLabel}</span>
        <h3 className={styles.realityCheckTitle}>{rc.teaserHeading}</h3>
      </div>

      <dl className={styles.realityCheckGrid}>
        <div className={styles.realityCheckItem}>
          <dt>{rc.livingCostLabel}</dt>
          <dd>
            <strong>
              ¥{summary.monthlyLivingCostCny.min.toLocaleString('en-US')}–¥{summary.monthlyLivingCostCny.max.toLocaleString('en-US')}
              {' '}
              <span className={styles.realityCheckUsd}>(~${usdMin}–${usdMax})</span>
            </strong>
            <p>{localize(summary.monthlyLivingCostCny.breakdown, locale)}</p>
          </dd>
        </div>

        <div className={styles.realityCheckItem}>
          <dt>{rc.dormRealityLabel}</dt>
          <dd>
            <strong aria-label={`${summary.dormReality.rating}/5`}>{dormStars} ({summary.dormReality.rating}/5)</strong>
            <p>{localize(summary.dormReality.summary, locale)}</p>
            {summary.dormReality.offCampusRisk && (
              <p className={styles.realityCheckOffCampusFlag} data-testid="reality-check-offcampus-warning">
                {rc.offCampusWarning}
              </p>
            )}
          </dd>
        </div>

        <div className={styles.realityCheckItem}>
          <dt>{rc.englishFriendlyLabel}</dt>
          <dd>
            <strong aria-label={`${summary.englishClassroomScore}/5`}>{englishStars} ({summary.englishClassroomScore}/5)</strong>
          </dd>
        </div>

        <div className={styles.realityCheckItem}>
          <dt>{rc.watchOutLabel}</dt>
          <dd>
            <p>{localize(summary.headlineWatchOut, locale)}</p>
          </dd>
        </div>
      </dl>

      {insights ? (
        <div className={styles.realityCheckDeep} data-testid="reality-check-tier2-unlocked">
          <dl className={styles.realityCheckDeepList}>
            <div>
              <dt>{rc.dormWindowLabel}</dt>
              <dd>{localize(insights.dormBookingWindow, locale)}</dd>
            </div>
            <div>
              <dt>{rc.supervisorNormsLabel}</dt>
              <dd>{localize(insights.supervisorOutreachNorms, locale)}</dd>
            </div>
            <div>
              <dt>{rc.scholarshipTrapLabel}</dt>
              <dd>{localize(insights.scholarshipRenewalTrap, locale)}</dd>
            </div>
            <div>
              <dt>{rc.adminBottlenecksLabel}</dt>
              <dd>{localize(insights.adminBottlenecks, locale)}</dd>
            </div>
          </dl>
        </div>
      ) : (
        <div className={styles.realityCheckLocked} data-testid="reality-check-tier2-locked">
          <div className={styles.realityCheckBlurPreview} aria-hidden="true">
            <p><strong>{rc.dormWindowLabel}</strong> — •••••• •••••• ••••••</p>
            <p><strong>{rc.supervisorNormsLabel}</strong> — •••••• •••••• ••••••</p>
            <p><strong>{rc.scholarshipTrapLabel}</strong> — •••••• •••••• ••••••</p>
          </div>
          <div className={styles.realityCheckLockOverlay}>
            <p>{hideExternalCheckout ? NATIVE_LOCKED_NOTE[locale] : rc.tier2LockedHeading}</p>
            {!hideExternalCheckout && (
              <Button
                size="small"
                variant="primary"
                data-testid="reality-check-unlock-cta"
                onClick={handleUnlockClick}
              >
                {rc.tier2LockedCta}
              </Button>
            )}
          </div>
        </div>
      )}

      <p className={styles.realityCheckFooter}>
        {rc.communitySourcesNote(summary.communitySourcesCount, summary.updatedAt)}
      </p>

      {!insights && !onOpenPaywall && localPaywallOpen && (
        <RealityCheckPaywall locale={locale} activeCycleId={activeCycleId} onClose={() => setLocalPaywallOpen(false)} />
      )}
    </section>
  )
}

function RealityCheckPaywall({ locale, activeCycleId, onClose }: {
  locale: LaunchLocale
  activeCycleId?: string
  onClose: () => void
}) {
  const router = useRouter()
  const [otp, setOtp] = useState(false)
  // A new session may already have a pass. Refresh the server's entitlement
  // check on login and activation, never unlock from a client event alone.
  if (otp) return <InlineOtpModal
    open
    locale={locale}
    cycleIds={activeCycleId ? [activeCycleId] : []}
    onClose={onClose}
    onAuthenticated={() => {
      setOtp(false)
      router.refresh()
    }}
  />
  return <PaywallPricingDrawer
    open
    locale={locale}
    activeCycleId={activeCycleId}
    onClose={onClose}
    onRequireOtp={() => setOtp(true)}
    onEntitlementChanged={(ent) => {
      if (ent?.tier === 'tier2_season' && ent.status === 'active') {
        onClose()
        router.refresh()
      }
    }}
  />
}
