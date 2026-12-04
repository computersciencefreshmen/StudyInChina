import { z } from 'zod'
import { consumeFeedbackRateLimit, getClientIp, hashClientIp, readFeedbackJson, verifyTurnstileToken } from '@/lib/feedback'
import {
  endStudentSession, sendStudentCode, studentReply, studentSubject, studentWorkspaceConfigured,
  studentWorkspaceOrigin, verifyStudentCode, writeStudentCookie,
} from '@/lib/student-account'

export const runtime = 'nodejs'
export const maxDuration = 30

const email = z.string().trim().max(254).email().transform(value => value.toLowerCase())
const sessionRequest = z.union([
  z.object({ email, turnstileToken: z.string().min(1).max(2_048) }).strict(),
  z.object({ email, code: z.string().regex(/^\d{8}$/) }).strict(),
])

export async function POST(request: Request) {
  if (!studentWorkspaceOrigin(request)) return studentReply({ error: 'forbidden' }, 403)
  if (!studentWorkspaceConfigured()) return studentReply({ error: 'unavailable' }, 503)
  const result = sessionRequest.safeParse(await readFeedbackJson(request).catch(() => null))
  if (!result.success) return studentReply({ error: 'invalid_request' }, 400)
  const input = result.data, subject = studentSubject(input.email)
  try {
    const ip = hashClientIp(getClientIp(request.headers), process.env.RATE_LIMIT_SALT ?? '')
    const perAddress = 'code' in input ? 20 : 4
    const action = 'code' in input ? 'verify' : 'send'
    const limits = [
      consumeFeedbackRateLimit(`student:${action}:ip:${ip}`, { limit: 'code' in input ? 60 : 20 }),
      consumeFeedbackRateLimit(`student:${action}:subject:${subject}`, { limit: perAddress }),
    ]
    const denied = (await Promise.all(limits)).find(limit => !limit.allowed)
    if (denied) return studentReply({ error: 'rate_limited' }, 429, { 'Retry-After': String(denied.retryAfterSeconds) })
    if ('code' in input) {
      const token = await verifyStudentCode(request, subject, input.code)
      if (!token) return studentReply({ error: 'invalid_code' }, 401)
      const response = writeStudentCookie(studentReply({ state: 'authenticated' }), 'challenge', '')
      return writeStudentCookie(response, 'session', token)
    }
    if (!await verifyTurnstileToken(input.turnstileToken, process.env.TURNSTILE_SECRET_KEY ?? '')) {
      return studentReply({ error: 'forbidden' }, 403)
    }
    const total = await consumeFeedbackRateLimit('student:send:global', { limit: 60 })
    if (!total.allowed) return studentReply({ error: 'rate_limited' }, 429, { 'Retry-After': String(total.retryAfterSeconds) })
    const challenge = await sendStudentCode(input.email, subject)
    if (!challenge) return studentReply({ error: 'rate_limited' }, 429, { 'Retry-After': '60' })
    return writeStudentCookie(studentReply({ state: 'sent' }), 'challenge', challenge)
  } catch {
    return studentReply({ error: 'unavailable' }, 503)
  }
}

export async function DELETE(request: Request) {
  if (!studentWorkspaceOrigin(request)) return studentReply({ error: 'forbidden' }, 403)
  try {
    await endStudentSession(request)
    return writeStudentCookie(writeStudentCookie(studentReply({ state: 'signed_out' }), 'session', ''), 'challenge', '')
  } catch {
    return studentReply({ error: 'unavailable' }, 503)
  }
}
