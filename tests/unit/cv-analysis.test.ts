import { afterEach, describe, expect, it, vi } from 'vitest'
import { CV_EXCERPT_MAX, cvAcademicExcerpt, cvAnalysisExcerpt, cvAnalysisExcerptWithMeta, cvStudyField } from '@/lib/cv-profile'
import { interpretCv } from '@/lib/cv-minimax'
import { POST } from '@/app/api/cv-analysis/route'
import { consumeFeedbackRateLimit, verifyTurnstileToken } from '@/lib/feedback'

vi.mock('@/lib/feedback', async importOriginal => ({
  ...await importOriginal<typeof import('@/lib/feedback')>(),
  verifyTurnstileToken: vi.fn(),
  consumeFeedbackRateLimit: vi.fn(),
}))

const intakeCv = 'Name: Example Person\nEducation\nBachelor of Engineering, 2020-2024\nAwarded June 2024\nResearch project: robotics, contact test@example.test'
const proposal = '{"education":"bachelor","field":"engineering-technology"}'
const completedReply = (answer = proposal) => Response.json({
  model: 'MiniMax-M4',
  stop_reason: 'end_turn',
  content: [{ type: 'thinking', thinking: 'Provider reasoning' }, { type: 'text', text: answer }],
})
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

  it('retains the text within recognized multilingual education headings for optional model review', () => {
    const cv = [
      'Formation académique',
      'École nationale des sciences appliquées',
      'Systèmes électriques, 2020 à 2024',
      'Work experience',
      'Maintained client records',
    ].join('\n')
    expect(cvAcademicExcerpt(cv)).toBe('')
    expect(cvAnalysisExcerpt(cv)).toBe('Formation académique\nÉcole nationale des sciences appliquées\nSystèmes électriques, 2020 à 2024')
  })

  it('makes a bounded editable fallback when local academic signals are absent', () => {
    const cv = [
      'Full name: Hidden Person',
      '• Passport No.: AB012345',
      'Paseo de Ejemplo, número privado',
      '身份证号码：123456789012345678',
      'Mail at hello@example.test',
      'Circuit design and factory automation',
      ...Array.from({ length: 12 }, (_, index) => 'note' + index + 'x'.repeat(400)),
    ].join('\n')
    const excerpt = cvAnalysisExcerpt(cv)
    expect(cvAcademicExcerpt(cv)).toBe('')
    expect(excerpt).toContain('Circuit design and factory automation')
    expect(excerpt).not.toMatch(/Hidden Person|AB012345|123456789012345678|hello@example\.test/u)
    expect(excerpt.length).toBeLessThanOrEqual(CV_EXCERPT_MAX)
    expect(cvAnalysisExcerptWithMeta(cv).weakFallback).toBe(true)
    expect(cvAnalysisExcerptWithMeta(intakeCv).weakFallback).toBe(false)
    expect(cvAnalysisExcerpt('Full name: Hidden Person\nPassport number: AB012345\nhello@example.test')).toBe('')
  })

  it('only accepts two enum-backed editable fields and avoids re-sending direct contacts', async () => {
    const fetcher = vi.fn<typeof fetch>().mockResolvedValueOnce(completedReply())
    expect(await interpretCv(intakeCv, 'synthetic-key', fetcher)).toEqual({ education: 'bachelor', field: 'engineering-technology' })
    const [url, init] = fetcher.mock.calls[0]
    expect(url).toBe('https://api.minimax.cn/anthropic/v1/messages')
    expect(init?.body).not.toMatch(/test@example.test|Example Person/u)
    const payload = JSON.parse(String(init?.body))
    expect(payload).toMatchObject({ model: 'MiniMax-M4', output_config: { effort: 'low' }, max_tokens: 2_048 })
    expect(payload).not.toHaveProperty('thinking')
    fetcher.mockResolvedValueOnce(completedReply('{"education":"bachelor","field":"unknown","admitted":true}'))
    await expect(interpretCv(intakeCv, 'synthetic-key', fetcher)).rejects.toThrow()
  })

  it.each([
    ['MiniMax-M3', 'end_turn'],
    ['MiniMax-M4', 'max_tokens'],
  ])('does not use a %s response with stop reason %s', async (model, stop_reason) => {
    const fetcher = vi.fn<typeof fetch>().mockResolvedValue(Response.json({
      model, stop_reason, content: [{ type: 'text', text: proposal }],
    }))
    await expect(interpretCv(intakeCv, 'synthetic-key', fetcher)).rejects.toThrow('cv_provider_result_invalid')
    expect(fetcher).toHaveBeenCalledTimes(1)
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
    vi.stubEnv('CV_MINIMAX_MODEL', 'MiniMax-M3')
    vi.stubEnv('TURNSTILE_SECRET_KEY', 'synthetic-turnstile')
    vi.stubEnv('RATE_LIMIT_SALT', 'u'.repeat(32))
    vi.mocked(verifyTurnstileToken).mockResolvedValue(true)
    vi.mocked(consumeFeedbackRateLimit).mockResolvedValue({ allowed: true, remaining: 1, retryAfterSeconds: 3600 })
    const vendor = vi.fn().mockResolvedValue(completedReply())
    vi.stubGlobal('fetch', vendor)
    const reply = await POST(request({ excerpt: intakeCv, consent: true, turnstileToken: 'test' }))
    expect(reply.status).toBe(200)
    expect(reply.headers.get('Cache-Control')).toBe('no-store')
    expect(await reply.json()).toEqual({ profile: { education: 'bachelor', field: 'engineering-technology' } })
    expect(vendor).toHaveBeenCalledTimes(1)
    expect(JSON.parse(String(vendor.mock.calls[0][1].body)).model).toBe('MiniMax-M4')
  })

  it('uses only an explicitly allowed MiniMax regional host for the student key', async () => {
    vi.stubEnv('CV_MINIMAX_REGION', 'global')
    const fetcher = vi.fn<typeof fetch>().mockResolvedValueOnce(completedReply())
    await interpretCv(intakeCv, 'synthetic-key', fetcher)
    expect(fetcher.mock.calls[0][0]).toBe('https://api.minimax.io/anthropic/v1/messages')
    vi.stubEnv('CV_MINIMAX_REGION', 'https://unexpected.example')
    await expect(interpretCv(intakeCv, 'synthetic-key', fetcher)).rejects.toThrow('cv_provider_configuration_invalid')
    expect(fetcher).toHaveBeenCalledTimes(1)
  })
})
