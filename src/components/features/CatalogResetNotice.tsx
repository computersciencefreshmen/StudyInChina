import type { LaunchLocale } from '@/i18n/config'
import styles from './CatalogResetNotice.module.css'

const message = {
  en: 'This page link is out of date. Your filters are still applied. Showing the first page of current results.',
  zh: '原来的分页链接已失效。筛选条件已保留，当前显示最新结果的第一页。',
  ru: 'Ссылка на страницу устарела. Мы сохранили фильтры и открыли первую страницу актуальных результатов.',
  de: 'Der Seitenlink ist abgelaufen. Ihre Filter bleiben aktiv. Hier sehen Sie die erste Seite der aktuellen Ergebnisse.',
  fr: 'Ce lien a expiré. Vos filtres sont conservés. Voici la première page des résultats actuels.',
  es: 'El enlace ha caducado. Conservamos tus filtros y mostramos la primera página de los resultados actuales.',
} satisfies Record<LaunchLocale, string>

export function CatalogResetNotice({ locale, fragment = false }: { locale: LaunchLocale; fragment?: boolean }) {
  // A fragment never enters a CDN cache key. Direct visits and visitors
  // redirected from old links get the same HTML, including without JS.
  if (fragment) return <p id="catalog-reset" role="status" className={`notice ${styles.fromOldLink}`}>{message[locale]}</p>
  return <p role="status" className="notice" data-catalog-reset>{message[locale]}</p>
}
