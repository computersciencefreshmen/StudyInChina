import { getTodayDate } from '@/lib/data/freshness'
import { applicationServices, consultationLabels } from '@/i18n/program-consultation'
import { getContactChannelCopy } from '@/i18n/contact-channels'
import { planCopy } from '@/i18n/plan-interest'
import { cvFeatureCopy } from '@/i18n/student-match'
import { notFound } from 'next/navigation'
import { Card, PageHero } from '@/components/ui'
import { ContactForm } from '@/components/features/ContactForm'
import { getMessages } from '@/i18n/messages'
import { pageMetadata, requireLocale } from '@/lib/site'
import { getContactFallbackChannels } from '@/lib/feedback/channels'
import { feedbackChallengeSiteKey } from '@/lib/feedback/security'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const locale = requireLocale((await params).locale) || 'en'
  const m = getMessages(locale)
  return pageMetadata(locale, m.contact.title, m.contact.intro, 'contact')
}

export default async function ContactPage({ params, searchParams }: {
  params: Promise<{ locale: string }>
  searchParams: Promise<{ program?: string | string[]; service?: string | string[]; plan?: string | string[] }>
}) {
  const locale = requireLocale((await params).locale)
  if (!locale) notFound()
  const { program: ref, service: requestedService, plan } = await searchParams
  if (plan !== undefined && ((plan !== 'single' && plan !== 'season') || ref !== undefined || requestedService !== undefined)) notFound()
  const category = applicationServices.find(service => service === requestedService)
  if (requestedService !== undefined && !category) notFound()
  let program: { id: string; name: string } | undefined
  if (ref !== undefined) {
    if (typeof ref !== 'string' || !/^[a-z0-9][a-z0-9:_-]{0,199}$/.test(ref)) notFound()
    // General feedback, pricing and service-only enquiries need neither the
    // programme feed nor the title translation infrastructure.
    const [{ programForConsultation }, { collectedDisplayName, officialDisplayName }] = await Promise.all([
      import('@/lib/unified-programs'), import('@/lib/program-display-name'),
    ])
    const result = await programForConsultation(ref, getTodayDate())
    if (!result) notFound()
    program = result.collected
      ? { id: result.collected.id, name: await collectedDisplayName(result.collected, locale) }
      : { id: result.program.id, name: await officialDisplayName(result.program, result.university, locale) }
  }
  const planTitle = plan && planCopy[locale][plan]
  const messages = getMessages(locale)
  const channelCopy = getContactChannelCopy(locale)
  const copy = category && cvFeatureCopy(locale)
  const service = category && copy && {
    category, label: category === 'application-writing' ? copy.writing : copy.selection,
    requestConsent: copy.requestConsent, requestSubmit: copy.requestSubmit, requestSent: copy.requestSent,
  }
  const channels = getContactFallbackChannels(process.env, program?.name ?? service?.label ?? planTitle)
  const challengeSiteKey = feedbackChallengeSiteKey()

  return <>
    <PageHero
      variant="compact"
      eyebrow={messages.nav.contact}
      title={planTitle ?? service?.label ?? (program ? consultationLabels[locale] : messages.contact.title)}
      description={plan ? planCopy[locale].intro : copy ? copy.serviceDetail : program?.name || messages.contact.intro}
    />
    <section className="atlas-container atlas-section contact-layout">
      <Card accent="vermilion">
        <ContactForm
          key={plan ?? program?.id ?? service?.category ?? 'general'}
          plan={plan}
          messages={{ contact: messages.contact }}
          program={program}
          service={service || undefined}
          locale={locale}
          challengeSiteKey={challengeSiteKey}
          channels={channels}
        />
      </Card>
      <aside className="detail-aside">
        <Card accent="jade" data-testid="contact-fallback-channels">
          <h2 className="atlas-card__title">{channelCopy.heading}</h2>
          <p>{channelCopy.helper}</p>
          <dl className="legal-list" style={{ margin: 0, gap: '0.75rem' }}>
            <div style={{ borderInlineStart: '2px solid var(--atlas-paper-deep)', paddingInlineStart: '0.75rem', minWidth: 0 }}>
              <dt style={{ color: 'var(--atlas-muted)', fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                {channelCopy.emailLabel}
              </dt>
              <dd style={{ margin: '0.2rem 0 0', fontWeight: 700, fontSize: '0.9rem', lineHeight: 1.5, overflowWrap: 'break-word' }}>
                <a className="text-link" href={channels.mailtoHref}>
                  {channels.email}
                </a>
              </dd>
            </div>
            {channels.whatsappConfiguredDirect ? (
              <div style={{ borderInlineStart: '2px solid var(--atlas-paper-deep)', paddingInlineStart: '0.75rem', minWidth: 0 }}>
                <dt style={{ color: 'var(--atlas-muted)', fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  {channelCopy.whatsappLabel}
                </dt>
                <dd style={{ margin: '0.2rem 0 0', fontWeight: 700, fontSize: '0.9rem', lineHeight: 1.5, overflowWrap: 'break-word' }}>
                  <a className="text-link" href={channels.whatsappUrl} target="_blank" rel="noopener noreferrer">
                    {channelCopy.whatsappAction} ↗
                  </a>
                </dd>
              </div>
            ) : null}
          </dl>
          {channels.whatsappConfiguredDirect ? (
            <p className="atlas-card__description">{channelCopy.whatsappShareHint}</p>
          ) : null}
        </Card>
        <Card accent="jade">
          <h2 className="atlas-card__title">{messages.contact.privacyTitle}</h2>
          <p>{messages.contact.sensitiveNotice}</p>
          {!program && <p className="atlas-card__description">{messages.contact.sourceSuggestion}</p>}
        </Card>
        <Card>
          <h2 className="atlas-card__title">Henry Yang</h2>
          <p>{messages.about.creatorText}</p>
          <a className="text-link" href="https://yanghanyu2023.wixsite.com/henry" target="_blank" rel="noreferrer">
            {messages.contact.creatorWebsite} ↗
          </a>
        </Card>
      </aside>
    </section>
  </>
}
