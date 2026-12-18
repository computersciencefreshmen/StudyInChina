'use client'

import Link from 'next/link'
import { useSyncExternalStore, type ReactNode } from 'react'
import type { LaunchLocale } from '@/i18n/config'
import { isNativeAppShell, shouldHideExternalWebCheckout } from '@/lib/mobile/native-bridge'

const noopSubscribe = () => () => {}

export function useHideExternalWebCheckout(): boolean {
  return useSyncExternalStore(noopSubscribe, shouldHideExternalWebCheckout, () => false)
}

export function useIsNativeAppShell(): boolean {
  return useSyncExternalStore(noopSubscribe, isNativeAppShell, () => false)
}

const NATIVE_COMPANION_COPY: Record<
  LaunchLocale,
  { title: string; body: string; ctaLabel: string }
> = {
  en: {
    title: 'Free mobile companion mode',
    body: 'This app provides full free university & program search, deadline calendars, saved shortlists, and official eligibility checklists. Digital upgrades are not sold in the mobile app; existing pass holders can sign in with their verified email.',
    ctaLabel: 'Open match & eligibility check',
  },
  zh: {
    title: '移动客户端免费伴侣模式',
    body: '移动客户端免费提供完整高校与项目检索、截止日日历、收藏清单与资格自查。移动端应用内不提供付费购买；如已在网页端拥有权益，可使用相同邮箱登录同步。',
    ctaLabel: '前往资格匹配自查',
  },
  ru: {
    title: 'Бесплатный мобильный режим',
    body: 'В мобильном приложении бесплатно доступны поиск вузов и программ, календарь дедлайнов, избранное и чек-листы. Покупки в приложении не проводятся; владельцы активного доступа могут войти по электронной почте для синхронизации.',
    ctaLabel: 'Перейти к подбору программ',
  },
  de: {
    title: 'Kostenloser Mobil-Modus',
    body: 'Die mobile App bietet kostenlose Hochschul- und Studiengangssuche, Fristenkalender, Merklisten und Checklisten. Digitale Upgrades werden in der App nicht verkauft; bestehende Nutzer können sich per E-Mail anmelden.',
    ctaLabel: 'Zur Eignungsprüfung',
  },
  fr: {
    title: 'Mode mobile compagnon gratuit',
    body: 'L’application mobile inclut gratuitement la recherche d’universités et de programmes, le calendrier des échéances, les favoris et les listes officielles. Aucune vente n’a lieu dans l’app ; les détenteurs d’un accès existant peuvent se connecter par e-mail.',
    ctaLabel: 'Ouvrir la vérification d’éligibilité',
  },
  es: {
    title: 'Modo móvil gratuito',
    body: 'La aplicación móvil incluye búsqueda gratuita de universidades y programas, calendario de plazos, favoritos y listas de verificación. No se realizan compras dentro de la app; si ya tienes acceso web, inicia sesión con tu correo.',
    ctaLabel: 'Ir a comprobación de perfil',
  },
}

const NATIVE_VALUE_STRIP_COPY: Record<LaunchLocale, { title: string; body: string }> = {
  en: {
    title: 'Zero Commission · 100% Official Sources',
    body: 'Study in China Atlas provides free verified university & program data, official deadline alerts, and direct portal links with 0% university kickbacks.',
  },
  zh: {
    title: '零佣金立场 · 100% 官方直申信源',
    body: 'Study in China Atlas 免费提供已核验院校与项目目录、官方截止提醒与直申入口，坚持 0% 高校返佣与零商业中介抽成。',
  },
  ru: {
    title: '0 % комиссии · Официальные источники',
    body: 'Каталог Study in China Atlas бесплатно предоставляет проверенные данные о вузах и программах, напоминания о дедлайнах и прямые ссылки на официальные порталы.',
  },
  de: {
    title: '0 % Provision · 100 % offizielle Quellen',
    body: 'Study in China Atlas bietet kostenlos geprüfte Hochschul- und Studiengangsdaten, Fristen-Alerts und direkte Links zu offiziellen Bewerbungsportalen.',
  },
  fr: {
    title: '0 % de commission · 100 % sources officielles',
    body: 'Study in China Atlas propose gratuitement les données vérifiées des universités et programmes, les alertes de délais et les liens directs vers les portails officiels.',
  },
  es: {
    title: '0 % de comisión · 100 % fuentes oficiales',
    body: 'Study in China Atlas ofrece gratis datos verificados de universidades y programas, alertas de plazos y enlaces directos a portales oficiales.',
  },
}

const NATIVE_PATHWAY_STEP4: Record<LaunchLocale, { title: string; description: string }> = {
  en: {
    title: 'Apply direct — 0% agency tax',
    description: 'Use verified official university portals directly and compare transparent DIY resources.',
  },
  zh: {
    title: '官方直申：零佣金、零奖学金抽成',
    description: '直达学校官方网申通道，了解直申与商业中介的差异对比。',
  },
  ru: {
    title: 'Прямая подача без комиссий',
    description: 'Используйте официальные порталы вузов напрямую и избегайте агентских наценок.',
  },
  de: {
    title: 'Direkt bewerben — 0 % Agenturprovision',
    description: 'Nutzen Sie offizielle Hochschulportale direkt ohne Vermittlungsgebühren.',
  },
  fr: {
    title: 'Candidature directe — 0 % de commission',
    description: 'Utilisez directement les portails officiels des universités sans intermédiaire payant.',
  },
  es: {
    title: 'Solicitud directa — 0 % comisión',
    description: 'Usa directamente los portales oficiales universitarios sin comisiones de agencias.',
  },
}

/**
 * Hides web-only pricing/checkout content inside the native mobile app shell
 * while preserving full SSR markup on the web.
 */
export function NativeCheckoutHide({
  children,
  contents = false,
}: {
  children: ReactNode
  contents?: boolean
}) {
  const hide = useHideExternalWebCheckout()
  if (hide) return null
  return (
    <div
      data-native-checkout-hide="true"
      style={contents ? { display: 'contents' } : undefined}
    >
      {children}
    </div>
  )
}

export function NativeCompanionPricingNotice({ locale }: { locale: LaunchLocale }) {
  const hide = useHideExternalWebCheckout()
  if (!hide) return null
  const copy = NATIVE_COMPANION_COPY[locale]
  return (
    <div className="notice" role="note" data-testid="pricing-native-companion" style={{ marginBottom: '1.25rem' }}>
      <p style={{ margin: '0 0 0.4rem' }}><strong>{copy.title}</strong></p>
      <p style={{ margin: '0 0 0.75rem' }}>{copy.body}</p>
      <Link className="atlas-button atlas-button--primary atlas-button--small" href={`/${locale}/match`}>
        {copy.ctaLabel} →
      </Link>
    </div>
  )
}

export function HomeValuePartnerStrip({
  locale,
  valueStrip,
}: {
  locale: LaunchLocale
  valueStrip: {
    title: string
    body: string
    pricingCta: string
    partnersCta: string
  }
}) {
  const hide = useHideExternalWebCheckout()
  const nativeCopy = NATIVE_VALUE_STRIP_COPY[locale]

  if (hide) {
    return (
      <div className="notice" style={{ marginTop: '1rem', display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <strong>{nativeCopy.title}</strong> — <span>{nativeCopy.body}</span>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
          <Link className="text-link" href={`/${locale}/partners`}>{valueStrip.partnersCta} →</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="notice" style={{ marginTop: '1rem', display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center', justifyContent: 'space-between' }}>
      <div>
        <span data-native-checkout-hide="true">
          <strong>{valueStrip.title}</strong> — <span>{valueStrip.body}</span>
        </span>
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
        <Link className="text-link" href={`/${locale}/pricing`} data-native-checkout-hide="true">
          {valueStrip.pricingCta} →
        </Link>
        <Link className="text-link" href={`/${locale}/partners`}>{valueStrip.partnersCta} →</Link>
      </div>
    </div>
  )
}

export function HomePathwayStepLink({
  locale,
  hrefSegment,
  stepNumber,
  title,
  description,
  stepTopClassName,
}: {
  locale: LaunchLocale
  hrefSegment: string
  stepNumber: string
  title: string
  description: string
  stepTopClassName: string
}) {
  const hide = useHideExternalWebCheckout()
  const isPricingStep = hrefSegment === 'pricing'
  const resolvedHref = hide && isPricingStep
    ? `/${locale}/collections/direct-application-vs-agencies`
    : `/${locale}/${hrefSegment}`
  const resolvedTitle = hide && isPricingStep ? NATIVE_PATHWAY_STEP4[locale].title : title
  const resolvedDesc = hide && isPricingStep ? NATIVE_PATHWAY_STEP4[locale].description : description

  return (
    <Link href={resolvedHref}>
      <div className={stepTopClassName}>
        <span>{stepNumber}</span>
        <span aria-hidden="true">↗</span>
      </div>
      <h3>{resolvedTitle}</h3>
      <p>{resolvedDesc}</p>
    </Link>
  )
}
