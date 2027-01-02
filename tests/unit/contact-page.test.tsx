import { fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import ContactPage, { generateMetadata } from '@/app/[locale]/contact/page'
import { ContactForm } from '@/components/features/ContactForm'
import { getMessages } from '@/i18n/messages'
import { cvFeatureCopy } from '@/i18n/student-match'
import { planCopy } from '@/i18n/plan-interest'

const catalogue = vi.hoisted(() => ({ load: vi.fn(), lookup: vi.fn() }))
vi.mock('@/lib/unified-programs', () => {
  catalogue.load()
  return { programForConsultation: catalogue.lookup }
})
vi.mock('@/components/features/ContactForm', async importOriginal => {
  const original = await importOriginal<typeof import('@/components/features/ContactForm')>()
  return { ContactForm: vi.fn(original.ContactForm) }
})
vi.mock('next/script', () => ({ default: () => null }))
vi.mock('@/lib/growth/client', () => ({ trackGrowth: vi.fn() }))

const page = (query: Record<string, string | string[] | undefined>, locale = 'en') =>
  ContactPage({ params: Promise.resolve({ locale }), searchParams: Promise.resolve(query) })
const initialUrl = window.location.href

afterEach(() => {
  window.history.replaceState(null, '', initialUrl)
  vi.clearAllMocks()
  vi.unstubAllGlobals()
  vi.unstubAllEnvs()
})

describe('contact page data boundary', () => {
  it('keeps metadata, general feedback, plans and service-only enquiries independent of the programme feed', async () => {
    const metadata = await generateMetadata({ params: Promise.resolve({ locale: 'en' }) })
    expect(metadata.alternates?.canonical).toBe('/en/contact')
    const general = render(await page({ utm_source: 'private-query' }))
    expect(general.container.querySelector('[name="replyEmail"]')).not.toBeRequired()
    const props = vi.mocked(ContactForm).mock.calls[0][0]
    expect(props.messages).toEqual({ contact: getMessages('en').contact })
    expect(JSON.stringify(props)).not.toContain('private-query')
    general.unmount()

    const plan = render(await page({ plan: 'season' }, 'zh'))
    expect(plan.container.querySelector('textarea')).toHaveValue(planCopy.zh.question)
    expect(plan.container.querySelector('[name="sourceUrl"]')).toBeNull()
    expect(plan.container.querySelector('[name="replyEmail"]')).toBeRequired()
    plan.unmount()

    const service = render(await page({ service: 'school-selection' }, 'fr'))
    expect(service.container.querySelector('h1')).toHaveTextContent(cvFeatureCopy('fr').selection)
    expect(service.container.querySelector('[name="replyEmail"]')).toBeRequired()
    expect(catalogue.load).not.toHaveBeenCalled()
    expect(catalogue.lookup).not.toHaveBeenCalled()
  })

  it('rejects malformed, repeated and conflicting parameters before doing any catalogue work', async () => {
    for (const input of [
      { program: '../bad' }, { program: ['a', 'b'] }, { program: 'a'.repeat(201) },
      { plan: 'season', program: 'sample' }, { plan: 'single', service: 'application-writing' },
      { plan: ['single', 'single'] }, { service: 'unlisted', program: 'sample' },
    ]) {
      await expect(page(input)).rejects.toMatchObject({ digest: 'NEXT_HTTP_ERROR_FALLBACK;404' })
    }
    expect(catalogue.lookup).not.toHaveBeenCalled()
  })

  it('continues to reject validly formatted but unpublished programmes', async () => {
    catalogue.lookup.mockResolvedValueOnce(undefined)
    await expect(page({ program: 'withdrawn' })).rejects.toMatchObject({ digest: 'NEXT_HTTP_ERROR_FALLBACK;404' })
  })

  it('localizes the official programme and preserves its canonical identity', async () => {
    catalogue.lookup.mockResolvedValueOnce({ program: { id: 'p:1', name: { en: 'Economics', zh: '经济学' } } })
    const view = render(await page({ program: 'official-slug' }, 'zh'))
    expect(view.container.querySelector('form strong')).toHaveTextContent('经济学')
    expect(vi.mocked(ContactForm).mock.calls[0][0].program).toEqual({ id: 'p:1', name: '经济学' })
  })

  it('submits a combined service and alias enquiry with only the published ID and no URL query', async () => {
    window.history.replaceState(null, '', '/en/contact?program=old-alias&service=application-writing&private=hidden')
    vi.stubEnv('TURNSTILE_SECRET_KEY', '')
    catalogue.lookup.mockResolvedValueOnce({ collected: { id: 'sicas-43', name: 'Published title', fields: { notes: 'internal' } } })
    const submit = vi.fn().mockResolvedValue(Response.json({ delivered: true }))
    vi.stubGlobal('fetch', submit)
    const view = render(await page({ service: 'application-writing', program: 'old-alias' }))
    const form = screen.getByTestId('contact-form')
    const copy = cvFeatureCopy('en')
    expect(view.container.querySelector('h1')).toHaveTextContent(copy.writing)
    expect(form).toHaveTextContent(copy.requestConsent)
    expect(form).toHaveTextContent(copy.requestSubmit)
    expect(form).toHaveTextContent('Published title')
    expect(screen.getByTestId('contact-fallback-email').getAttribute('href')).toContain('Published%20title')
    expect(vi.mocked(ContactForm).mock.calls[0][0].program).toEqual({ id: 'sicas-43', name: 'Published title' })
    fireEvent.change(form.querySelector('textarea')!, { target: { value: 'My question' } })
    fireEvent.change(form.querySelector('[name="replyEmail"]')!, { target: { value: 'student@example.org' } })
    fireEvent.click(form.querySelector('input[type="checkbox"]')!)
    fireEvent.submit(form)
    expect(await screen.findByTestId('contact-form-status')).toHaveTextContent(copy.requestSent)
    expect(submit).toHaveBeenCalledTimes(1)
    const [url, options] = submit.mock.calls[0]
    expect(url).toBe('/api/feedback')
    expect(JSON.parse(options.body)).toMatchObject({
      category: 'application-writing', recordId: 'sicas-43', message: 'My question',
      replyEmail: 'student@example.org', consent: true, pageUrl: location.origin + location.pathname,
    })
  })
})
