import { afterEach, describe, expect, it, vi } from 'vitest'
import { cvAcademicExcerpt, cvStudyField } from '@/lib/cv-profile'
import { interpretCv } from '@/lib/cv-minimax'
import { POST } from '@/app/api/cv-analysis/route'
import { consumeFeedbackRateLimit, verifyTurnstileToken } from '@/lib/feedback'

vi.mock('@/lib/feedback', async importOriginal => ({
  ...await importOriginal<typeof import('@/lib/feedback')>(),
  verifyTurnstileToken: vi.fn(),
  consumeFeedbackRateLimit: vi.fn(),
}))

const intakeCv = 'Name: Example Person\nEducation\nBachelor of Engineering, 2020-2024\nAwarded June 2024\nResearch project: robotics, contact test@example.test'
const request = (body: object) => new Request('https://study.example.test/api/cv-analysis', {
  method: 'POST', headers: { Origin: 'https://study.example.test', 'Content-Type': 'application/json' }, body: JSON.stringify(body),
})

afterEach(() => { vi.unstubAllEnvs(); vi.unstubAllGlobals(); vi.resetAllMocks() })

describe('optional CV interpretation', () => {
  it('selects academic context and removes common contact details before preview', () => {
    expect(cvAcademicExcerpt(intakeCv)).toContain('2020-2024')
    expect(cvAcademicExcerpt(intakeCv)).toContain('Awarded June 2024')
    expect(cvAcademicExcerpt(intakeCv)).not.toMatch(/Example Person|test@example.test/u)
  })

  it('uses one recognizable local academic field and leaves divergent fields for the student', () => {
    expect(cvStudyField('Bachelor in Computer Science | Awarded 2024')).toBe('computing-data')
    expect(cvStudyField('Bachelor in Computer Science\nMaster in Chemistry')).toBeUndefined()
  })

  it('only accepts two enum-backed editable fields and avoids re-sending direct contacts', async () => {
    const fetcher = vi.fn<typeof fetch>().mockResolvedValueOnce(Response.json({ content: [{ type: 'text',
      text: '{"education":"bachelor","field":"engineering-technology"}' }] }))
    expect(await interpretCv(intakeCv, 'synthetic-key', 'MiniMax-M3', fetcher)).toEqual({ education: 'bachelor', field: 'engineering-technology' })
    const [url, init] = fetcher.mock.calls[0]
    expect(url).toBe('https://api.minimaxi.com/anthropic/v1/messages')
    expect(init?.body).not.toMatch(/test@example.test|Example Person/u)
    fetcher.mockResolvedValueOnce(Response.json({ content: [{ type: 'text',
      text: '{"education":"bachelor","field":"unknown","admitted":true}' }] }))
    await expect(interpretCv(intakeCv, 'synthetic-key', 'MiniMax-M3', fetcher)).rejects.toThrow()
  })

  it('requires consent and a valid challenge and never calls MiniMax when the shared cap is reached', async () => {
    vi.stubEnv('CV_MINIMAX_API_KEY', 'synthetic-key')
    vi.stubEnv('TURNSTILE_SECRET_KEY', 'synthetic-turnstile')
    vi.stubEnv('RATE_LIMIT_SALT', 'z'.repeat(32))
    const vendor = vi.fn()
    vi.stubGlobal('fetch', vendor)
    const body = { excerpt: intakeCv, consent: true, turnstileToken: 'test' }
    expect((await POST(request({ ...body, consent: false }))).status).toBe(400)
    vi.mocked(verifyTurnstileToken).mockResolvedValueOnce(false).mockResolvedValueOnce(true)
    expect((await POST(request(body))).status).toBe(403)
    vi.mocked(consumeFeedbackRateLimit)
      .mockResolvedValueOnce({ allowed: true, remaining: 4, retryAfterSeconds: 3600 })
      .mockResolvedValueOnce({ allowed: false, remaining: 0, retryAfterSeconds: 935 })
    const denied = await POST(request(body))
    expect(denied.status).toBe(429)
    expect(denied.headers.get('Retry-After')).toBe('935')
    expect(vendor).not.toHaveBeenCalled()
  })

  it('returns only an editable academic proposal to a valid request', async () => {
    vi.stubEnv('CV_MINIMAX_API_KEY', 'synthetic-key')
    vi.stubEnv('TURNSTILE_SECRET_KEY', 'synthetic-turnstile')
    vi.stubEnv('RATE_LIMIT_SALT', 'u'.repeat(32))
    vi.mocked(verifyTurnstileToken).mockResolvedValue(true)
    vi.mocked(consumeFeedbackRateLimit).mockResolvedValue({ allowed: true, remaining: 1, retryAfterSeconds: 3600 })
    const vendor = vi.fn().mockResolvedValue(Response.json({ content: [{ type: 'text',
      text: '{"education":"bachelor","field":"engineering-technology"}' }] }))
    vi.stubGlobal('fetch', vendor)
    const reply = await POST(request({ excerpt: intakeCv, consent: true, turnstileToken: 'test' }))
    expect(reply.status).toBe(200)
    expect(reply.headers.get('Cache-Control')).toBe('no-store')
    expect(await reply.json()).toEqual({ profile: { education: 'bachelor', field: 'engineering-technology' } })
    expect(vendor).toHaveBeenCalledTimes(1)
  })
})
