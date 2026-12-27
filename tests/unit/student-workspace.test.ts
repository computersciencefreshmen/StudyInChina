import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { GET, PUT, DELETE } from '@/app/api/student/workspace/route'
import { POST } from '@/app/api/student/session/route'
import { confirmedStudentPreferences, studentWorkspaceSchema } from '@/lib/student-account-schema'

const sample = {
  revision: 0,
  favorites: ['program-open-day'],
  preferences: { degree: 'master', language: 'English', budget: '20000', intake: '2027-autumn' },
}

const store = vi.hoisted(() => ({
  configured: vi.fn(), session: vi.fn(), read: vi.fn(), write: vi.fn(), remove: vi.fn(), send: vi.fn(), verify: vi.fn(),
}))
const security = vi.hoisted(() => ({ challenge: vi.fn() }))

vi.mock('@/lib/student-account', async importOriginal => ({
  ...await importOriginal<typeof import('@/lib/student-account')>(),
  studentWorkspaceConfigured: store.configured,
  loadStudentSession: store.session,
  readStudentWorkspace: store.read,
  writeStudentWorkspace: store.write,
  deleteStudentWorkspace: store.remove,
  verifyStudentCode: store.verify,
  sendStudentCode: store.send,
}))

vi.mock('@/lib/feedback', async importOriginal => ({
  ...await importOriginal<typeof import('@/lib/feedback')>(),
  verifyTurnstileToken: security.challenge,
}))
vi.mock('@/lib/data/load', () => ({ getCatalogData: async () => ({}) }))
vi.mock('@/lib/program-feed', () => ({ getProgramFeedIndex: async () => ({ programs: [], revision: 'test' }) }))
vi.mock('@/lib/unified-programs', () => ({
  unifiedCatalogRevision: () => 'test',
  combineProgramRecords: () => ({ items: [{ program: { id: 'program-open-day' } }], aliases: new Map() }),
}))

function request(method: string, body?: unknown, origin = 'https://atlas.example') {
  return new Request('https://atlas.example/api/student/workspace', {
    method, headers: { origin, 'content-type': 'application/json' },
    body: body === undefined ? undefined : JSON.stringify(body),
  })
}

beforeEach(() => {
  vi.clearAllMocks()
  vi.stubEnv('STUDENT_WORKSPACE_SECRET', 'a'.repeat(32))
  vi.stubEnv('RATE_LIMIT_SALT', 'b'.repeat(32))
  vi.stubEnv('UPSTASH_REDIS_REST_URL', '')
  vi.stubEnv('NEXT_PUBLIC_SITE_URL', 'https://atlas.example')
  vi.stubEnv('NEXT_PUBLIC_TURNSTILE_SITE_KEY', 'challenge-site-key')
  vi.stubEnv('TURNSTILE_SECRET_KEY', 'test')
  store.configured.mockReturnValue(true)
  store.session.mockResolvedValue({ account: 'student-a' })
  store.read.mockResolvedValue(sample)
  store.write.mockImplementation(async (_, next) => ({ ...next, revision: next.revision + 1 }))
  store.remove.mockResolvedValue(1)
})
afterEach(() => vi.unstubAllEnvs())

describe('student workspace data boundary', () => {
  it('only copies confirmed study preferences from the profile', () => {
    expect(confirmedStudentPreferences({
      ...sample.preferences, education: 'bachelor',
    })).toEqual(sample.preferences)
    expect(studentWorkspaceSchema.safeParse({ ...sample, cv: 'SYNTHETIC-CV-MARKER' }).success).toBe(false)
    expect(studentWorkspaceSchema.safeParse({ ...sample, preferences: { ...sample.preferences, name: 'Example' } }).success).toBe(false)
    expect(studentWorkspaceSchema.safeParse({ ...sample, preferences: { ...sample.preferences, field: 'untrusted-free-text' } }).success).toBe(false)
  })

  it('returns local-only availability without a Redis session read', async () => {
    store.configured.mockReturnValue(false)
    const response = await GET(request('GET'))
    expect(await response.json()).toEqual({ available: false })
    expect(response.headers.get('cache-control')).toBe('private, no-store')
    expect(store.session).not.toHaveBeenCalled()
  })

  it('requires same-origin writes, an owned session, and a strict payload', async () => {
    expect((await PUT(request('PUT', sample, 'https://other.example'))).status).toBe(403)
    expect((await PUT(request('PUT', { ...sample, account: 'student-b' }))).status).toBe(400)
    store.session.mockResolvedValueOnce(null)
    expect((await PUT(request('PUT', sample))).status).toBe(401)
    expect(store.write).not.toHaveBeenCalled()
  })

  it('saves only public IDs and returns a revision without writing on another device’s version', async () => {
    const response = await PUT(request('PUT', { ...sample, favorites: ['arbitrary-note', ...sample.favorites, ...sample.favorites] }))
    expect(await response.json()).toEqual({ workspace: { ...sample, revision: 1 } })
    expect(store.write).toHaveBeenCalledWith({ account: 'student-a' }, sample)
    store.write.mockResolvedValueOnce('conflict')
    expect((await PUT(request('PUT', sample))).status).toBe(409)
  })

  it('deletes through the signed-in account and clears browser credentials', async () => {
    const response = await DELETE(request('DELETE'))
    expect(response.status).toBe(200)
    expect(store.remove).toHaveBeenCalledWith({ account: 'student-a' })
    expect(response.headers.get('set-cookie')).toMatch(/Max-Age=0/i)
  })

  it('requires a verified anti-bot challenge before requesting email when TURNSTILE_INTERACTIVE_MODE=required', async () => {
    vi.stubEnv('TURNSTILE_INTERACTIVE_MODE', 'required')
    security.challenge.mockResolvedValue(false)
    const response = await POST(request('POST', { email: 'student@example.com', turnstileToken: 'challenge' }))
    expect(response.status).toBe(403)
    expect(store.send).not.toHaveBeenCalled()
    const missing = await POST(request('POST', { email: 'student@example.com' }))
    expect(missing.status).toBe(403)
    expect(store.send).not.toHaveBeenCalled()
  })

  it('rejects honeypot submissions and allows OTP requests without Turnstile by default', async () => {
    vi.stubEnv('TURNSTILE_INTERACTIVE_MODE', '')
    const spam = await POST(request('POST', { email: 'student@example.com', website: 'https://spam.example' }))
    expect(spam.status).toBe(403)
    expect(store.send).not.toHaveBeenCalled()
    store.send.mockResolvedValueOnce('d'.repeat(43))
    const ok = await POST(request('POST', { email: 'student@example.com' }))
    expect(ok.status).toBe(200)
    expect(await ok.json()).toEqual({ state: 'sent' })
    expect(security.challenge).not.toHaveBeenCalled()
  })

  it('returns opaque HttpOnly authentication only after code verification', async () => {
    store.verify.mockResolvedValueOnce(null).mockResolvedValueOnce('c'.repeat(43))
    const body = { email: ' Student@example.com ', code: '12345678' }
    expect((await POST(request('POST', body))).status).toBe(401)
    const response = await POST(request('POST', body))
    expect(response.status).toBe(200)
    expect(response.headers.get('set-cookie')).toMatch(/HttpOnly/i)
    expect(await response.json()).toEqual({ state: 'authenticated' })
  })
})
