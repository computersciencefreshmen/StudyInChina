import { act, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { ContactForm } from '@/components/features/ContactForm'
import { getMessages } from '@/i18n/messages'
import { planCopy } from '@/i18n/plan-interest'

vi.mock('next/script', () => ({ default: () => null }))
vi.mock('@/lib/growth/client', () => ({ trackGrowth: vi.fn() }))

describe('contact retry from an in-app navigation', () => {
  afterEach(() => vi.unstubAllGlobals())

  it('keeps a preview receipt and incomplete response distinct from a received question', async () => {
    vi.stubGlobal('fetch', vi.fn()
      .mockResolvedValueOnce(Response.json({ ok: true, stored: true, delivered: false }, {
        status: 202, headers: { 'X-Atlas-Receipt': 'simulation' },
      }))
      .mockResolvedValueOnce(Response.json({ ok: true }, { status: 202 })))
    render(<ContactForm messages={getMessages('en')} locale="en" />)
    const form = screen.getByTestId('contact-form')
    const draft = form.querySelector('textarea')!
    fireEvent.change(draft, { target: { value: 'Check my deadline.' } })
    fireEvent.click(form.querySelector('input[type=checkbox]')!)
    fireEvent.submit(form)
    expect(await screen.findByTestId('contact-preview-status')).toHaveTextContent('not been sent')
    expect(screen.queryByTestId('contact-form-status')).toBeNull()
    expect(draft).toHaveValue('Check my deadline.')
    fireEvent.submit(form)
    await screen.findByRole('alert')
    expect(screen.queryByTestId('contact-form-status')).toBeNull()
    expect(draft).toHaveValue('Check my deadline.')
  })

  it('retains the question but replaces the single-use challenge even on a failed delivery', async () => {
    type Handlers = { callback: (token: string) => void; 'expired-callback': () => void }
    const handlers: Handlers[] = []
    const widget = {
      render: vi.fn((_target: HTMLElement, options: Handlers) => String(handlers.push(options))),
      remove: vi.fn(),
    }
    vi.stubGlobal('turnstile', widget)
    const submit = vi.fn().mockResolvedValueOnce(new Response(null, { status: 502 }))
      .mockResolvedValueOnce(Response.json({ ok: true, delivered: false, stored: true }, { status: 202 }))
    vi.stubGlobal('fetch', submit)
    const view = render(<ContactForm messages={getMessages('en')} locale="en" plan="single" challengeSiteKey="example" />)
    const form = screen.getByTestId('contact-form')
    const send = form.querySelector('button[type="submit"]')
    expect(send).toBeDisabled()
    expect(widget.render).toHaveBeenCalledTimes(1)
    const draft = form.querySelector('textarea')!
    fireEvent.change(draft, { target: { value: 'Does this cover my program?' } })
    fireEvent.change(form.querySelector('input[name=replyEmail]')!, { target: { value: 'demo@example.org' } })
    fireEvent.click(form.querySelector('input[type=checkbox]')!)
    act(() => handlers[0].callback('captcha-one'))
    expect(send).toBeEnabled()
    fireEvent.submit(form)
    await screen.findByRole('alert')
    expect(draft).toHaveValue('Does this cover my program?')
    expect(widget.remove).toHaveBeenCalledWith('1')
    expect(send).toBeDisabled()
    act(() => handlers[0].callback('late-response'))
    expect(send).toBeDisabled()
    act(() => handlers[1].callback('captcha-two'))
    fireEvent.submit(form)
    await waitFor(() => expect(screen.getByTestId('contact-form-status')).toHaveTextContent(planCopy.en.sent))
    expect(submit.mock.calls.map(([, init]) => JSON.parse(init.body).turnstileToken)).toEqual(['captcha-one', 'captcha-two'])
    expect(draft).toHaveValue(planCopy.en.question)
    view.unmount()
    expect(widget.remove).toHaveBeenCalledWith('3')
  })
})
