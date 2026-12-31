import { notFound } from 'next/navigation'
import { FavoritesView } from '@/components/features/FavoritesView'
import { LinkButton, PageHero } from '@/components/ui'
import { cvMatchEntry } from '@/i18n/cv-match-entry'
import { getMessages } from '@/i18n/messages'
import { pageMetadata, requireLocale } from '@/lib/site'

export const dynamic = 'force-dynamic'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const locale = requireLocale((await params).locale) || 'en'
  const messages = getMessages(locale)
  return {
    ...pageMetadata(locale, messages.favorites.title, messages.favorites.intro, 'favorites'),
    robots: { index: false, follow: true },
  }
}

export default async function FavoritesPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const locale = requireLocale((await params).locale)
  if (!locale) notFound()
  const messages = getMessages(locale)

  return <>
    <PageHero
      variant="compact"
      eyebrow={messages.common.compare}
      title={messages.favorites.title}
      description={messages.favorites.intro}
      actions={<LinkButton href={`/${locale}/match`} variant="secondary">{cvMatchEntry(locale).title} →</LinkButton>}
    />
    <section className="atlas-container atlas-section">
      <FavoritesView locale={locale} messages={messages} />
    </section>
  </>
}
