import type { Metadata, Viewport } from 'next'
import { Suspense } from 'react'
import { GrowthTracker } from '@/components/features/GrowthTracker'
import { PlanAvailability } from '@/components/features/PlanAvailability'
import { visibleSalesMode } from '@/lib/billing/visible-sales'
import { caseNav, casesHref } from '@/i18n/application-cases'
import { notFound } from 'next/navigation'
import { connection } from 'next/server'
import { PrivacyAnalytics } from '@/components/features/PrivacyAnalytics'
import { SiteFooter } from '@/components/layout'
import { AppHeader } from '@/components/layout/AppHeader'
import { MobileAppShellBridge } from '@/components/layout/MobileAppShellBridge'
import { MobileBottomNav } from '@/components/layout/MobileBottomNav'
import { CraftBrandMark } from '@/components/ui/CraftBrandMark'
import { localeDirection, launchLocales } from '@/i18n/config'
import { collectionsNavLabel } from '@/i18n/collections'
import { getMessages } from '@/i18n/messages'
import { matchNavCopy } from '@/i18n/cv-match-entry'
import { formatDate } from '@/lib/data/format'
import { getCatalogData } from '@/lib/data/load'
import { isContentPreviewEnabled } from '@/lib/data/preview'
import { getDataReleaseDate } from '@/lib/data/release'
import { requireLocale, siteUrl } from '@/lib/site'
import '../globals.css'
import '../feature-styles.css'
import '../city-map.css'
import '../themes.css'
import '../craft.css'
import { THEME_INIT_SCRIPT } from '@/lib/site-themes'

const googleVerification = process.env.GOOGLE_SITE_VERIFICATION?.trim()
const yandexVerification = process.env.YANDEX_SITE_VERIFICATION?.trim()
const bingVerification = process.env.BING_SITE_VERIFICATION?.trim()
const verificationMetadata: Metadata['verification'] =
  googleVerification || yandexVerification || bingVerification
    ? {
        ...(googleVerification ? { google: googleVerification } : {}),
        ...(yandexVerification ? { yandex: yandexVerification } : {}),
        ...(bingVerification ? { other: { 'msvalidate.01': bingVerification } } : {}),
      }
    : undefined

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fcf9f7' },
    { media: '(prefers-color-scheme: dark)', color: '#20201e' },
  ],
}

export const metadata: Metadata = {
  metadataBase: siteUrl,
  applicationName: 'Study in China Atlas',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'Study in China Atlas',
  },
  formatDetection: { email: false, address: false, telephone: false },
  icons: { icon: { url: '/atlas-icon.svg', type: 'image/svg+xml' }, apple: '/atlas-apple-icon.png' },
  ...(verificationMetadata ? { verification: verificationMetadata } : {}),
}

// Public information can share a shell. Pages with filters or personal
// information opt out at the point where they read request state.
export const revalidate = 300

export function generateStaticParams() {
  return launchLocales.map((locale) => ({ locale }))
}

export default async function LocaleLayout({ children, params }: Readonly<{ children: React.ReactNode; params: Promise<{ locale: string }> }>) {
  if (isContentPreviewEnabled(process.env)) await connection()
  const locale = requireLocale((await params).locale)
  if (!locale) notFound()
  const messages = getMessages(locale)
  const catalog = await getCatalogData()
  const releaseDate = formatDate(getDataReleaseDate(catalog), locale, '—')
  const releaseLabel = `${messages.shell.dataRelease}: ${releaseDate}`
  const toolsFooterLabel = ({
    en: 'Decision tools',
    zh: '申请决策工具',
    ru: 'Инструменты',
    de: 'Entscheidungshilfen',
    fr: 'Outils de décision',
    es: 'Herramientas',
  })[locale]
  const partnerFooterLabel = ({
    en: 'For Universities & Partners',
    zh: '高校与机构合作',
    ru: 'Для вузов и партнёров',
    de: 'Für Hochschulen & Partner',
    fr: 'Universités & Partenaires',
    es: 'Universidades y socios',
  })[locale]
  const seaCountryLinks = [
    {
      label: ({
        en: 'Thailand track (EN)',
        zh: '泰国自费通道 (EN)',
        ru: 'Таиланд (EN)',
        de: 'Thailand-Track (EN)',
        fr: 'Parcours Thaïlande (EN)',
        es: 'Guía Tailandia (EN)',
      })[locale],
      href: '/en/countries/thailand',
    },
    {
      label: ({
        en: 'Vietnam track (EN)',
        zh: '越南自费通道 (EN)',
        ru: 'Вьетнам (EN)',
        de: 'Vietnam-Track (EN)',
        fr: 'Parcours Vietnam (EN)',
        es: 'Guía Vietnam (EN)',
      })[locale],
      href: '/en/countries/vietnam',
    },
    {
      label: ({
        en: 'Indonesia track (EN)',
        zh: '印尼自费通道 (EN)',
        ru: 'Индонезия (EN)',
        de: 'Indonesien-Track (EN)',
        fr: 'Parcours Indonésie (EN)',
        es: 'Guía Indonesia (EN)',
      })[locale],
      href: '/en/countries/indonesia',
    },
  ]

  return <html lang={locale} dir={localeDirection(locale)} data-theme="craft" data-design="craft" suppressHydrationWarning>
    <head><script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} /></head>
    <body className="atlas-public">
      <AppHeader locale={locale} />
      <main id="main-content" className="atlas-main" tabIndex={-1}>
        <PlanAvailability inquiryOnly={await visibleSalesMode(locale) === 'inquiry'}>{children}</PlanAvailability>
      </main>
      <SiteFooter
        locale={locale}
        homeHref={`/${locale}`}
        brandName={messages.brand}
        brandMark={<CraftBrandMark />}
        description={messages.footer.project}
        creator={{ prefix: messages.shell.creatorPrefix, label: 'Henry Yang', href: 'https://yanghanyu2023.wixsite.com/henry' }}
        columns={[
          { title: messages.shell.footerExplore, links: [
            { label: matchNavCopy(locale).navLabel, href: `/${locale}/match` },
            { label: toolsFooterLabel, href: `/${locale}/tools` },
            { label: caseNav[locale], href: casesHref(locale) },
            { label: messages.nav.universities, href: `/${locale}/universities` },
            { label: messages.nav.programs, href: `/${locale}/programs` },
            { label: messages.nav.scholarships, href: `/${locale}/scholarships` },
            { label: 'CSC 2027', href: `/${locale}/collections/csc-2027-deadlines` },
            { label: messages.nav.cities, href: `/${locale}/cities` },
            { label: collectionsNavLabel(locale), href: `/${locale}/collections` },
            { label: messages.nav.favorites, href: `/${locale}/favorites` },
          ] },
          { title: messages.shell.footerProject, links: [
            { label: messages.nav.guides, href: `/${locale}/guides` },
            ...seaCountryLinks,
            { label: messages.footer.pricing, href: `/${locale}/pricing` },
            { label: partnerFooterLabel, href: `/${locale}/partners` },
            { label: messages.nav.about, href: `/${locale}/about` },
            { label: messages.nav.contact, href: `/${locale}/contact` },
            { label: 'GitHub', href: 'https://github.com/computersciencefreshmen/StudyInChina', external: true },
          ] },
        ]}
        legalLinks={[
          { label: messages.footer.terms, href: `/${locale}/terms` },
          { label: messages.footer.privacy, href: `/${locale}/privacy` },
          {
            label:
              locale === 'zh'
                ? '退款政策'
                : locale === 'ru'
                  ? 'Политика возврата'
                  : locale === 'de'
                    ? 'Rückerstattungsrichtlinie'
                    : locale === 'fr'
                      ? 'Politique de remboursement'
                      : locale === 'es'
                        ? 'Política de reembolso'
                        : 'Refund Policy',
            href: `/${locale}/refund`,
          },
          {
            label:
              locale === 'zh'
                ? '账号与数据删除'
                : locale === 'ru'
                  ? 'Удаление аккаунта'
                  : locale === 'de'
                    ? 'Kontolöschung'
                    : locale === 'fr'
                      ? 'Suppression du compte'
                      : locale === 'es'
                        ? 'Eliminar cuenta'
                        : 'Account Deletion',
            href: `/${locale}/account-deletion`,
          },
          { label: messages.footer.disclaimer, href: `/${locale}/disclaimer` },
          { label: messages.footer.dataPolicy, href: `/${locale}/data-policy` },
          { label: messages.footer.updates, href: `/${locale}/updates` },
        ]}
        disclaimer={messages.common.authoritativeNotice}
        updatedLabel={releaseLabel}
      />
      <MobileBottomNav locale={locale} />
      <MobileAppShellBridge />
      <Suspense fallback={null}><GrowthTracker locale={locale} /></Suspense>
      <Suspense fallback={null}><PrivacyAnalytics /></Suspense>
    </body>
  </html>
}
