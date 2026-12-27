import 'server-only'
import { randomUUID } from 'node:crypto'
import { z } from 'zod'
import { redis } from '@/lib/storage/redis'
import { openInquiry, sealInquiry } from '@/lib/student-crypto'
import type { FeedbackRequest } from './schema'

const ttl = 30 * 24 * 60 * 60
const key = () => 'studyinchina:{inbox-' + (process.env.VERCEL_ENV || 'local') + '}:'
const index = () => key() + 'received'
export const inquiryId = z.string().uuid()

function storageSecret() {
  const secret = process.env.STUDENT_WORKSPACE_SECRET
  if (!secret || secret.length < 32 || !process.env.UPSTASH_REDIS_REST_URL?.startsWith('https://')
    || !process.env.UPSTASH_REDIS_REST_TOKEN) throw new Error('inbox_unavailable')
  return secret
}

function safeReference(raw?: string) {
  if (!raw) return
  const url = new URL(raw)
  return url.origin + url.pathname
}

const storedInquiry = z.object({
  id: inquiryId,
  received: z.number().int(),
  category: z.string(),
  recordId: z.string().optional(),
  page: z.string(),
  message: z.string(),
  source: z.string().optional(),
  replyEmail: z.string().email().optional(),
  consent: z.literal(true),
}).strict()

export type InboxMessage = z.infer<typeof storedInquiry>

// The sorted index contains random receipt IDs only. Each encrypted message
// has its own expiry, even if there is no other traffic for the next 30 days.
export async function saveInquiry(feedback: FeedbackRequest) {
  const secret = storageSecret()
  const id = randomUUID()
  const received = Date.now()
  const message = storedInquiry.parse({
    id, received, category: feedback.category, recordId: feedback.recordId,
    page: new URL(feedback.pageUrl).pathname, source: safeReference(feedback.sourceUrl),
    message: feedback.message, replyEmail: feedback.replyEmail, consent: feedback.consent,
  })
  const sealed = sealInquiry(JSON.stringify(message), secret)
  const result = await redis<number>(['EVAL', `
    redis.call('ZREMRANGEBYSCORE', KEYS[1], '-inf', ARGV[1])
    redis.call('SET', KEYS[2], ARGV[5], 'EX', ARGV[2])
    local added = redis.call('ZADD', KEYS[1], ARGV[3], ARGV[4])
    redis.call('EXPIRE', KEYS[1], ARGV[2])
    return added
  `, '2', index(), key() + id, String(received - ttl * 1000), String(ttl), String(received), id, sealed])
  if (result !== 1) throw new Error('inbox_write_failed')
}

function unseal(id: string, sealed: string, secret: string) {
  const raw = openInquiry(sealed, secret)
  if (!raw) throw new Error('inbox_unreadable')
  const value = storedInquiry.parse(JSON.parse(raw))
  if (value.id !== id) throw new Error('inbox_mismatch')
  return value
}

export async function listInquiries(offset = 0) {
  const secret = storageSecret()
  const size = 20
  const ids = await redis<string[]>(['ZREVRANGEBYSCORE', index(), '+inf', String(Date.now() - ttl * 1000 + 1),
    'LIMIT', String(offset), String(size + 1)])
  const page = ids.slice(0, size).map(id => inquiryId.parse(id))
  const sealed = page.length ? await redis<(string | null)[]>(['MGET', ...page.map(id => key() + id)]) : []
  const items = sealed.flatMap((payload, i) => {
    if (!payload) return []
    const { id, category, received, replyEmail, recordId } = unseal(page[i], payload, secret)
    return [{ id, category, received, canReply: Boolean(replyEmail), plan: category === 'plan-inquiry' ? recordId : undefined }]
  })
  return { items, hasMore: ids.length > size }
}

export async function inquiryDetail(id: string) {
  const secret = storageSecret()
  const sealed = await redis<string | null>(['GET', key() + inquiryId.parse(id)])
  return sealed ? unseal(id, sealed, secret) : null
}

export async function removeInquiry(id: string) {
  storageSecret()
  const valid = inquiryId.parse(id)
  await redis(['EVAL', "redis.call('ZREM', KEYS[1], ARGV[1]) return redis.call('DEL', KEYS[2])",
    '2', index(), key() + valid, valid])
}
