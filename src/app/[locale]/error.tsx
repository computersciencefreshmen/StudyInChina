'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

function resolveLocalePrefix(pathname: string | null): 'zh' | 'ru' | 'de' | 'fr' | 'es' | 'en' {
  const seg = pathname?.split('/').filter(Boolean)[0]
  if (seg === 'zh' || seg === 'ru' || seg === 'de' || seg === 'fr' || seg === 'es') {
    return seg
  }
  return 'en'
}

const COPY = {
  en: {
    eyebrow: 'Connection or Render Interruption',
    title: 'This view could not finish loading',
    body: 'A temporary network or data hiccup interrupted this page. Retry cleanly or return to the main directory.',
    retry: 'Retry page',
    home: 'Back to Home',
  },
  zh: {
    eyebrow: '页面加载中断',
    title: '当前页面未能顺利加载完成',
    body: '网络波动或瞬时请求超时导致页面中断，您可以点击重试或返回首页目录继续浏览。',
    retry: '重新加载',
    home: '返回首页',
  },
  ru: {
    eyebrow: 'Сбой загрузки страницы',
    title: 'Не удалось завершить загрузку страницы',
    body: 'Произошёл временный сбой сети или данных. Попробуйте обновить страницу или вернитесь на главную.',
    retry: 'Повторить',
    home: 'На главную',
  },
  de: {
    eyebrow: 'Ladeunterbrechung',
    title: 'Diese Ansicht konnte nicht geladen werden',
    body: 'Eine vorübergehende Netzwerkstörung hat das Laden unterbrochen. Bitte erneut versuchen oder zur Startseite zurückkehren.',
    retry: 'Erneut versuchen',
    home: 'Zur Startseite',
  },
  fr: {
    eyebrow: 'Interruption de chargement',
    title: 'Cette page n’a pas pu se charger',
    body: 'Une coupure réseau temporaire a interrompu l’affichage. Réessayez ou revenez à l’accueil.',
    retry: 'Réessayer',
    home: 'Accueil',
  },
  es: {
    eyebrow: 'Interrupción de carga',
    title: 'No se pudo completar la carga de esta vista',
    body: 'Una interrupción temporal de red detuvo la carga. Vuelve a intentarlo o regresa al inicio.',
    retry: 'Reintentar',
    home: 'Volver al inicio',
  },
} as const

export default function LocaleErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  const pathname = usePathname()
  const locale = resolveLocalePrefix(pathname)
  const copy = COPY[locale]

  useEffect(() => {
    if (error) {
      // Keep client diagnostics non-fatal in browser/WebView consoles.
      console.error('LocaleErrorPage:', error.message)
    }
  }, [error])

  return (
    <section className="atlas-container atlas-section" data-testid="locale-error-recovery">
      <div className="atlas-card" style={{ maxWidth: '38rem', marginInline: 'auto' }}>
        <p className="atlas-eyebrow">{copy.eyebrow}</p>
        <h1 className="atlas-card__title" style={{ marginTop: '0.35rem' }}>
          {copy.title}
        </h1>
        <p className="atlas-card__description" style={{ marginTop: '0.75rem' }}>
          {copy.body}
        </p>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.75rem',
            marginTop: '1.35rem',
          }}
        >
          <button
            type="button"
            className="atlas-button atlas-button--primary"
            onClick={() => reset()}
            data-testid="locale-error-retry"
          >
            {copy.retry}
          </button>
          <Link href={`/${locale}`} className="atlas-button atlas-button--secondary">
            {copy.home}
          </Link>
        </div>
      </div>
    </section>
  )
}
