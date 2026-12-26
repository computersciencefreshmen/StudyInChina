'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import type { LaunchLocale } from '@/i18n/config'
import { getMessages } from '@/i18n/messages'
import { studentWorkspaceCopy } from '@/i18n/student-workspace'
import { InlineOtpModal } from '@/components/features/InlineOtpModal'
import { Badge, Button } from '@/components/ui'
import styles from '@/components/features/StudentMatch.module.css'

export interface HeaderSessionView {
  available?: boolean
  authenticated?: boolean
  tier?: 'anon' | 'otp_free' | 'tier1_single' | 'tier2_season'
  status?: string
  remainingFreeEvals?: number
  siteKey?: string
}

const triggerLabels: Record<LaunchLocale, { signIn: string; account: string }> = {
  en: { signIn: 'Sign in', account: 'Account' },
  zh: { signIn: '登录', account: '账户' },
  ru: { signIn: 'Войти', account: 'Профиль' },
  de: { signIn: 'Anmelden', account: 'Konto' },
  fr: { signIn: 'Connexion', account: 'Compte' },
  es: { signIn: 'Acceder', account: 'Cuenta' },
}

const dialogCopy: Record<LaunchLocale, {
  loading: string
  signedInTitle: string
  signedInStatus: string
  tierLabel: string
  remainingEvalsLabel: string
  remainingPaidEvalsLabel: string
  quickLinksTitle: string
  matchLink: string
  favoritesLink: string
  pricingLink: string
  localTitle: string
  localBody: string
  signOutError: string
  close: string
}> = {
  en: {
    loading: 'Checking your account session…',
    signedInTitle: 'Student account',
    signedInStatus: 'Signed in',
    tierLabel: 'Current plan',
    remainingEvalsLabel: 'Remaining free AI evaluations',
    remainingPaidEvalsLabel: 'Remaining AI evaluations',
    quickLinksTitle: 'Quick links',
    matchLink: 'AI Match',
    favoritesLink: 'Saved shortlist',
    pricingLink: 'Plans & pricing',
    localTitle: 'Local-device shortlist mode',
    localBody: 'Your saved programs and match preferences stay on this device without requiring an account.',
    signOutError: 'Could not sign out right now. Please try again.',
    close: 'Close',
  },
  zh: {
    loading: '正在检查登录状态…',
    signedInTitle: '学生账户',
    signedInStatus: '已登录',
    tierLabel: '当前方案',
    remainingEvalsLabel: '剩余免费 AI 评估次数',
    remainingPaidEvalsLabel: '剩余 AI 评估次数',
    quickLinksTitle: '快捷入口',
    matchLink: 'AI 选校匹配',
    favoritesLink: '我的收藏清单',
    pricingLink: '方案与价格',
    localTitle: '本机清单模式',
    localBody: '当前站点以本机模式保存收藏与匹配偏好，无需注册登录即可正常浏览和筛选。',
    signOutError: '暂时无法退出登录，请稍后重试。',
    close: '关闭',
  },
  ru: {
    loading: 'Проверяем сессию аккаунта…',
    signedInTitle: 'Аккаунт абитуриента',
    signedInStatus: 'Вход выполнен',
    tierLabel: 'Текущий тариф',
    remainingEvalsLabel: 'Оставшиеся бесплатные AI-оценки',
    remainingPaidEvalsLabel: 'Оставшиеся AI-оценки',
    quickLinksTitle: 'Быстрые переходы',
    matchLink: 'AI-подбор',
    favoritesLink: 'Сохранённое',
    pricingLink: 'Тарифы и планы',
    localTitle: 'Локальный режим списка',
    localBody: 'Избранные программы и настройки подбора сохраняются на этом устройстве без регистрации.',
    signOutError: 'Не удалось выйти из аккаунта. Попробуйте позже.',
    close: 'Закрыть',
  },
  de: {
    loading: 'Sitzung wird geprüft…',
    signedInTitle: 'Studierendenkonto',
    signedInStatus: 'Angemeldet',
    tierLabel: 'Aktueller Tarif',
    remainingEvalsLabel: 'Verbleibende kostenlose AI-Prüfungen',
    remainingPaidEvalsLabel: 'Verbleibende AI-Prüfungen',
    quickLinksTitle: 'Direktzugriff',
    matchLink: 'AI-Matching',
    favoritesLink: 'Merkliste',
    pricingLink: 'Pakete & Preise',
    localTitle: 'Lokaler Merklisten-Modus',
    localBody: 'Ihre gemerkten Programme und Suchfilter bleiben ohne Konto direkt auf diesem Gerät gespeichert.',
    signOutError: 'Abmeldung derzeit nicht möglich. Bitte erneut versuchen.',
    close: 'Schließen',
  },
  fr: {
    loading: 'Vérification de votre session…',
    signedInTitle: 'Compte étudiant',
    signedInStatus: 'Connecté',
    tierLabel: 'Formule actuelle',
    remainingEvalsLabel: 'Évaluations IA gratuites restantes',
    remainingPaidEvalsLabel: 'Évaluations IA restantes',
    quickLinksTitle: 'Accès rapides',
    matchLink: 'Matching IA',
    favoritesLink: 'Ma sélection',
    pricingLink: 'Offres et tarifs',
    localTitle: 'Mode local sur cet appareil',
    localBody: 'Vos programmes enregistrés et préférences restent sur cet appareil sans compte requis.',
    signOutError: 'Déconnexion impossible pour le moment. Réessayez.',
    close: 'Fermer',
  },
  es: {
    loading: 'Comprobando tu sesión…',
    signedInTitle: 'Cuenta de estudiante',
    signedInStatus: 'Sesión iniciada',
    tierLabel: 'Plan actual',
    remainingEvalsLabel: 'Evaluaciones IA gratuitas restantes',
    remainingPaidEvalsLabel: 'Evaluaciones IA restantes',
    quickLinksTitle: 'Accesos rápidos',
    matchLink: 'Emparejamiento IA',
    favoritesLink: 'Lista guardada',
    pricingLink: 'Planes y precios',
    localTitle: 'Modo local en este dispositivo',
    localBody: 'Tus programas guardados y preferencias permanecen en este dispositivo sin necesidad de cuenta.',
    signOutError: 'No se pudo cerrar sesión ahora. Inténtalo de nuevo.',
    close: 'Cerrar',
  },
}

export function headerAccountLabel(locale: LaunchLocale, signedIn: boolean): string {
  return signedIn ? triggerLabels[locale].account : triggerLabels[locale].signIn
}

export function HeaderAccountTrigger({
  locale,
  signedIn,
  onOpen,
}: {
  locale: LaunchLocale
  signedIn: boolean
  onOpen: () => void
}) {
  const label = headerAccountLabel(locale, signedIn)

  function handleClick() {
    if (typeof document !== 'undefined') {
      document.querySelectorAll('details.atlas-site-header__mobile-menu[open]').forEach((el) => {
        if ('open' in el) (el as HTMLDetailsElement).open = false
        el.removeAttribute('open')
      })
    }
    onOpen()
  }

  return (
    <button
      type="button"
      className="atlas-site-header__shortlist"
      data-testid="header-account-button"
      title={label}
      aria-label={label}
      onClick={handleClick}
    >
      <span aria-hidden="true">{signedIn ? '●' : '○'}</span>
      <span>{label}</span>
    </button>
  )
}

function tierBadgeLabel(locale: LaunchLocale, tier: HeaderSessionView['tier']): string {
  const badges = studentWorkspaceCopy(locale).tierBadges
  if (tier === 'tier2_season') return badges.tier2Season
  if (tier === 'tier1_single') return badges.tier1Single
  return badges.otpFree
}

export function HeaderAccountModal({
  open,
  locale,
  onClose,
  onSessionChange,
}: {
  open: boolean
  locale: LaunchLocale
  onClose: () => void
  onSessionChange: (authenticated: boolean) => void
}) {
  if (!open) return null
  return (
    <HeaderAccountModalContent
      locale={locale}
      onClose={onClose}
      onSessionChange={onSessionChange}
    />
  )
}

function HeaderAccountModalContent({
  locale,
  onClose,
  onSessionChange,
}: {
  locale: LaunchLocale
  onClose: () => void
  onSessionChange: (authenticated: boolean) => void
}) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [loading, setLoading] = useState(true)
  const [session, setSession] = useState<HeaderSessionView | null>(null)
  const [signingOut, setSigningOut] = useState(false)
  const [error, setError] = useState('')
  const copy = dialogCopy[locale]
  const wsCopy = studentWorkspaceCopy(locale)
  const messages = getMessages(locale)

  useEffect(() => {
    let cancelled = false
    void (async () => {
      try {
        const res = await fetch('/api/student/session', { cache: 'no-store' })
        const data = res && res.ok ? (await res.json()) as HeaderSessionView : null
        if (cancelled) return
        setSession(data ?? { available: false, authenticated: false })
        if (data && typeof data.authenticated === 'boolean') {
          onSessionChange(data.authenticated)
        }
      } catch {
        if (!cancelled) setSession({ available: false, authenticated: false })
      } finally {
        if (!cancelled) setLoading(false)
      }
    })()
    return () => {
      cancelled = true
    }
  }, [onSessionChange])

  const shouldShowOtpModal = Boolean(
    !loading && session && session.available !== false && !session.authenticated,
  )

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (!shouldShowOtpModal) {
      if (!dialog.open && typeof dialog.showModal === 'function') {
        dialog.showModal()
      }
    } else if (dialog.open && typeof dialog.close === 'function') {
      dialog.close()
    }
  }, [shouldShowOtpModal, loading, session])

  if (shouldShowOtpModal) {
    return (
      <InlineOtpModal
        open={true}
        locale={locale}
        siteKey={session?.siteKey}
        skipSessionProbe={true}
        onClose={onClose}
        onAuthenticated={async () => {
          onSessionChange(true)
          try {
            const response = await fetch('/api/student/session', { cache: 'no-store' })
            const next = response.ok ? (await response.json() as HeaderSessionView) : null
            setSession(next ?? { available: true, authenticated: true, tier: 'otp_free' })
          } catch {
            setSession({ available: true, authenticated: true, tier: 'otp_free' })
          }
        }}
      />
    )
  }

  async function handleSignOut() {
    if (signingOut) return
    setSigningOut(true)
    setError('')
    try {
      const response = await fetch('/api/student/session', {
        method: 'DELETE',
        cache: 'no-store',
      })
      if (!response.ok) {
        setError(copy.signOutError)
        return
      }
      onSessionChange(false)
      if (typeof window !== 'undefined') {
        window.dispatchEvent(
          new CustomEvent('studycn:student-session-changed', { detail: { authenticated: false } }),
        )
      }
      onClose()
    } catch {
      setError(copy.signOutError)
    } finally {
      setSigningOut(false)
    }
  }

  const isAuthenticated = Boolean(session?.authenticated)
  const isPaidTier = session?.tier === 'tier1_single' || session?.tier === 'tier2_season'
  const evalLabel = isPaidTier ? copy.remainingPaidEvalsLabel : copy.remainingEvalsLabel

  return (
    <dialog
      ref={dialogRef}
      className={`${styles.sheet} ${styles.headerAccountDialog}`}
      data-testid="header-account-dialog"
      aria-labelledby="header-account-dialog-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          if (typeof event.currentTarget.close === 'function') event.currentTarget.close()
          onClose()
        }
      }}
    >
      <div className={styles.sheetInner}>
        <header className={`${styles.sheetHeader} ${styles.inlineOtpHeader}`}>
          <div className={styles.inlineOtpHeaderCopy}>
            <span className={styles.inlineOtpEyebrow}>
              <span aria-hidden="true">✦</span>
              <span>{messages.brand}</span>
            </span>
            <h2 id="header-account-dialog-title">
              {loading ? triggerLabels[locale].account : isAuthenticated ? copy.signedInTitle : copy.localTitle}
            </h2>
          </div>
          <button
            type="button"
            className={styles.sheetClose}
            onClick={() => {
              if (dialogRef.current?.open && typeof dialogRef.current.close === 'function') {
                dialogRef.current.close()
              }
              onClose()
            }}
            aria-label={copy.close}
          >
            ×
          </button>
        </header>

        <div className={`${styles.sheetBody} ${styles.inlineOtpBody}`}>
          {loading ? (
            <p role="status" className={styles.sheetNote}>{copy.loading}</p>
          ) : isAuthenticated ? (
            <>
              <div className={styles.headerAccountStatusRow}>
                <Badge tone="jade" dot>{copy.signedInStatus}</Badge>
                <Badge tone={session?.tier === 'tier2_season' ? 'gold' : 'blue'}>
                  {tierBadgeLabel(locale, session?.tier)}
                </Badge>
              </div>

              <dl className={styles.headerAccountSummary}>
                <div className={styles.headerAccountSummaryCard}>
                  <dt>{copy.tierLabel}</dt>
                  <dd>{tierBadgeLabel(locale, session?.tier)}</dd>
                </div>
                {typeof session?.remainingFreeEvals === 'number' ? (
                  <div className={styles.headerAccountSummaryCard}>
                    <dt>{evalLabel}</dt>
                    <dd>{session.remainingFreeEvals}</dd>
                  </div>
                ) : null}
              </dl>

              <div className={styles.headerAccountLinksSection}>
                <p className={styles.headerAccountLinksTitle}>{copy.quickLinksTitle}</p>
                <div className={styles.headerAccountLinksGrid}>
                  <Link className={styles.headerAccountLinkCard} href={`/${locale}/match`} onClick={onClose}>
                    <span>{copy.matchLink}</span>
                    <span className={styles.headerAccountLinkArrow} aria-hidden="true">→</span>
                  </Link>
                  <Link className={styles.headerAccountLinkCard} href={`/${locale}/favorites`} onClick={onClose}>
                    <span>{copy.favoritesLink}</span>
                    <span className={styles.headerAccountLinkArrow} aria-hidden="true">→</span>
                  </Link>
                  <Link
                    className={styles.headerAccountLinkCard}
                    href={`/${locale}/pricing`}
                    data-native-checkout-hide="true"
                    onClick={onClose}
                  >
                    <span>{copy.pricingLink}</span>
                    <span className={styles.headerAccountLinkArrow} aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>

              {error ? <p role="alert" className={styles.inlineOtpError}>{error}</p> : null}

              <div className={styles.headerAccountFooter}>
                <Button
                  type="button"
                  variant="ghost"
                  isLoading={signingOut}
                  onClick={() => void handleSignOut()}
                  data-testid="header-account-signout"
                >
                  {wsCopy.signOut}
                </Button>
              </div>
            </>
          ) : (
            <>
              <div className={styles.headerAccountLocalCard}>
                <p>{copy.localBody}</p>
              </div>
              <div className={styles.headerAccountLinksSection}>
                <p className={styles.headerAccountLinksTitle}>{copy.quickLinksTitle}</p>
                <div className={styles.headerAccountLinksGrid}>
                  <Link className={styles.headerAccountLinkCard} href={`/${locale}/favorites`} onClick={onClose}>
                    <span>{copy.favoritesLink}</span>
                    <span className={styles.headerAccountLinkArrow} aria-hidden="true">→</span>
                  </Link>
                  <Link className={styles.headerAccountLinkCard} href={`/${locale}/match`} onClick={onClose}>
                    <span>{copy.matchLink}</span>
                    <span className={styles.headerAccountLinkArrow} aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </dialog>
  )
}
