import { afterEach, describe, expect, it, vi } from 'vitest'
import { CV_EXCERPT_MAX, cvAcademicExcerpt, cvAnalysisExcerpt, cvAnalysisExcerptWithMeta, cvStudyField } from '@/lib/cv-profile'
import { evaluateProgramFit, interpretCv, interpretCvDeep } from '@/lib/cv-minimax'
import { POST } from '@/app/api/cv-analysis/route'
import { POST as FIT_POST } from '@/app/api/cv-program-fit/route'
import { consumeFeedbackRateLimit, verifyTurnstileToken } from '@/lib/feedback'

vi.mock('@/lib/data/load', () => ({ getCatalogData: async () => ({ sources: [], cities: [], universities: [], programs: [], admissionCycles: [], scholarships: [] }) }))
vi.mock('@/lib/student-matching-data', () => ({
  studentMatchCatalog: vi.fn(() => [{
    id: 'p-sjtu', slug: 'sjtu-ai', cycleId: 'cycle-sjtu-2027', name: 'Artificial Intelligence', university: 'Shanghai Jiao Tong University',
    year: '2027', track: 'Chinese', round: 'round-1', qsRank: 45, bestRank: 45,
    education: { value: ['High school diploma required.'], url: 'https://isc.sjtu.edu.cn/2027' },
    language: { value: ['Chinese'], url: 'https://isc.sjtu.edu.cn/2027' },
    budget: { value: 50000, url: 'https://isc.sjtu.edu.cn/2027' },
    intake: { value: '2027-autumn', url: 'https://isc.sjtu.edu.cn/2027' },
    languageConditions: { value: ['HSK 5 200+'], url: 'https://isc.sjtu.edu.cn/2027' },
    applicationState: 'open',
  }]),
}))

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

  it('extracts deep CV insights with MiniMax-M4 adaptive low effort and exposes them when mode=deep', async () => {
    const deepJson = JSON.stringify({
      education: 'bachelor',
      field: 'engineering-technology',
      focusKeywords: ['robotics', 'automation'],
      strengths: ['Completed BEng with robotics research project'],
      gapsToVerify: ['Confirm HSK or English score validity'],
      summary: 'Engineering bachelor graduate focused on robotics.',
    })
    const fetcher = vi.fn<typeof fetch>().mockResolvedValueOnce(completedReply(deepJson))
    const out = await interpretCvDeep(intakeCv, 'synthetic-key', 'en', fetcher)
    expect(out.profile).toEqual({ education: 'bachelor', field: 'engineering-technology' })
    expect(out.insights.focusKeywords).toEqual(['robotics', 'automation'])
    const sent = JSON.parse(String(fetcher.mock.calls[0][1]?.body))
    expect(sent).toMatchObject({
      model: 'MiniMax-M4',
      thinking: { type: 'adaptive' },
      output_config: { effort: 'low' },
      stream: false,
      max_tokens: 8_192,
    })

    vi.stubEnv('CV_MINIMAX_API_KEY', 'synthetic-key')
    vi.stubEnv('TURNSTILE_SECRET_KEY', 'synthetic-turnstile')
    vi.stubEnv('RATE_LIMIT_SALT', 'u'.repeat(32))
    vi.mocked(verifyTurnstileToken).mockResolvedValue(true)
    vi.mocked(consumeFeedbackRateLimit).mockResolvedValue({ allowed: true, remaining: 29, retryAfterSeconds: 3600 })
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(completedReply(deepJson)))
    const reply = await POST(request({ excerpt: intakeCv, consent: true, turnstileToken: 'test', mode: 'deep', locale: 'en' }))
    expect(reply.status).toBe(200)
    const body = await reply.json()
    expect(body.insights.focusKeywords).toEqual(['robotics', 'automation'])
    expect(vi.mocked(consumeFeedbackRateLimit)).toHaveBeenCalledWith('cv-analysis:global', { limit: 300 })
  })

  it('evaluates single-cycle program fit via MiniMax-M4 using authoritative server catalog facts', async () => {
    const fitJson = JSON.stringify({
      fitVerdict: 'moderate',
      headline: 'Strong academic alignment; verify HSK 5 score and CSCA before applying.',
      advantages: ['Target field matches Artificial Intelligence directly.'],
      risks: ['HSK 5 200+ is required for this Chinese-taught track.'],
      actionPlan: ['Register for HSK 5 and check CSCA exam dates.'],
      questionsForAdmissions: ['Confirm whether provisional transcripts are accepted for round 1.'],
    })
    const fitFetcher = vi.fn<typeof fetch>().mockResolvedValueOnce(completedReply(`\`\`\`json\n${fitJson}\n\`\`\``))
    const direct = await evaluateProgramFit({
      locale: 'en',
      profile: { education: 'bachelor', language: 'Chinese', budget: '60000', intake: '2027-autumn', field: 'computing-data' },
      academicExcerpt: intakeCv,
      opportunity: {
        id: 'p-sjtu', slug: 'sjtu-ai', cycleId: 'cycle-sjtu-2027', name: 'Artificial Intelligence', university: 'Shanghai Jiao Tong University',
        year: '2027', track: 'Chinese', round: 'round-1', qsRank: 45,
        education: { value: ['High school diploma required.'], url: 'https://isc.sjtu.edu.cn/2027' },
        language: { value: ['Chinese'], url: 'https://isc.sjtu.edu.cn/2027' },
        budget: { value: 50000, url: 'https://isc.sjtu.edu.cn/2027' },
        intake: { value: '2027-autumn', url: 'https://isc.sjtu.edu.cn/2027' },
        languageConditions: { value: ['HSK 5 200+'], url: 'https://isc.sjtu.edu.cn/2027' },
      },
    }, 'synthetic-key', fitFetcher)
    expect(direct.fitVerdict).toBe('moderate')
    expect(JSON.parse(String(fitFetcher.mock.calls[0][1]?.body))).toMatchObject({
      model: 'MiniMax-M4',
      thinking: { type: 'adaptive' },
      output_config: { effort: 'low' },
      stream: false,
      max_tokens: 8_192,
    })

    vi.stubEnv('CV_MINIMAX_API_KEY', 'synthetic-key')
    vi.stubEnv('RATE_LIMIT_SALT', 'f'.repeat(32))
    vi.mocked(consumeFeedbackRateLimit).mockResolvedValue({ allowed: true, remaining: 39, retryAfterSeconds: 3600 })
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(completedReply(fitJson)))
    const fitReq = new Request('https://study.example.test/api/cv-program-fit', {
      method: 'POST',
      headers: { Origin: 'https://study.example.test', 'Content-Type': 'application/json' },
      body: JSON.stringify({
        locale: 'en',
        cycleId: 'cycle-sjtu-2027',
        consent: true,
        profile: { education: 'bachelor', language: 'Chinese', budget: '60000', intake: '2027-autumn' },
      }),
    })
    const res = await FIT_POST(fitReq)
    expect(res.status).toBe(200)
    const data = await res.json()
    expect(data.model).toBe('MiniMax-M4')
    expect(data.evaluation.fitVerdict).toBe('moderate')

    // Tolerant normalization clips extra items and strips unknown fields instead of failing 503.
    const noisyFit = await evaluateProgramFit({
      locale: 'zh',
      profile: { education: 'secondary', language: 'Chinese', budget: '50000', intake: '2027-autumn' },
      opportunity: {
        id: 'p-sjtu', slug: 'sjtu-ai', cycleId: 'cycle-sjtu-2027', name: 'Artificial Intelligence', university: 'Shanghai Jiao Tong University',
        year: '2027', track: 'Chinese', round: 'round-1',
        education: null, language: null, budget: null, intake: null, languageConditions: null,
      },
    }, 'synthetic-key', vi.fn<typeof fetch>().mockResolvedValueOnce(completedReply(JSON.stringify({
      fitVerdict: 'MODERATE',
      headline: '  背景匹配，需核实语言与统考成绩  ',
      advantages: ['1', '2', '3', '4', '5-clipped'],
      risks: ['r1'],
      actionPlan: ['a1'],
      questionsForAdmissions: ['q1', 'q2', 'q3', 'q4-clipped'],
      extraNote: 'ignored',
    }))))
    expect(noisyFit.fitVerdict).toBe('moderate')
    expect(noisyFit.advantages).toEqual(['1', '2', '3', '4'])
    expect(noisyFit.questionsForAdmissions).toEqual(['q1', 'q2', 'q3'])
  })
})
