import 'server-only'
import { createCipheriv, createDecipheriv, createHmac, hkdfSync, randomBytes, timingSafeEqual } from 'node:crypto'

const DEV_SECRET_SYMBOL = Symbol.for('studyinchina.studentCrypto.devSecret')
const HKDF_SALT = Buffer.from('studyinchina:student-crypto:v1', 'utf8')
const B64URL_PATTERN = /^[A-Za-z0-9_-]+$/
const ANON_COOKIE_VALUE_PATTERN = /^[A-Za-z0-9_-]{32}\.[A-Za-z0-9_-]{43}$/
const UNSUBSCRIBE_TOKEN_PATTERN = /^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]{43}$/

export function resolveWorkspaceSigningSecret(): string | null {
  const workspaceSecret = process.env.STUDENT_WORKSPACE_SECRET
  if (workspaceSecret && workspaceSecret.length >= 32) return workspaceSecret

  const rateLimitSalt = process.env.RATE_LIMIT_SALT
  if (rateLimitSalt && rateLimitSalt.length >= 32) return rateLimitSalt

  if (process.env.NODE_ENV === 'production') return null

  const store = globalThis as typeof globalThis & { [DEV_SECRET_SYMBOL]?: string }
  if (!store[DEV_SECRET_SYMBOL]) {
    store[DEV_SECRET_SYMBOL] = randomBytes(32).toString('base64url')
  }
  return store[DEV_SECRET_SYMBOL]
}

function resolveRequiredSecret(secret?: string): string | null {
  if (secret !== undefined) {
    return secret.length > 0 ? secret : null
  }
  return resolveWorkspaceSigningSecret()
}

function deriveKey(secret: string, purpose: string): Buffer {
  return Buffer.from(
    hkdfSync(
      'sha256',
      Buffer.from(secret, 'utf8'),
      HKDF_SALT,
      Buffer.from(purpose, 'utf8'),
      32,
    ),
  )
}

export function encryptStudentEmail(email: string, secret?: string): string {
  return sealText(email, 'email-aes-256-gcm', secret)
}

export function sealInquiry(value: string, secret: string) {
  return sealText(value, 'support-inbox-v1', secret)
}

function sealText(value: string, purpose: string, secret?: string): string {
  const resolved = resolveRequiredSecret(secret)
  if (!resolved) {
    throw new Error('student_crypto_unavailable')
  }
  const normalized = value.trim()
  if (!normalized) {
    throw new Error('invalid_student_email')
  }

  const key = deriveKey(resolved, purpose)
  const iv = randomBytes(12)
  const cipher = createCipheriv('aes-256-gcm', key, iv)
  const ciphertext = Buffer.concat([cipher.update(normalized, 'utf8'), cipher.final()])
  const tag = cipher.getAuthTag()
  return `v1:${iv.toString('base64url')}:${tag.toString('base64url')}:${ciphertext.toString('base64url')}`
}

export function decryptStudentEmail(payload: string, secret?: string): string | null {
  return openText(payload, 'email-aes-256-gcm', secret)
}

export function openInquiry(payload: string, secret: string) {
  return openText(payload, 'support-inbox-v1', secret)
}

function openText(payload: string, purpose: string, secret?: string): string | null {
  if (typeof payload !== 'string') return null
  const resolved = resolveRequiredSecret(secret)
  if (!resolved) return null

  const parts = payload.split(':')
  if (parts.length !== 4 || parts[0] !== 'v1') return null
  const [, ivB64, tagB64, ctB64] = parts
  if (!B64URL_PATTERN.test(ivB64) || !B64URL_PATTERN.test(tagB64) || !B64URL_PATTERN.test(ctB64)) {
    return null
  }

  const iv = Buffer.from(ivB64, 'base64url')
  const tag = Buffer.from(tagB64, 'base64url')
  const ciphertext = Buffer.from(ctB64, 'base64url')
  if (iv.length !== 12 || tag.length !== 16 || ciphertext.length === 0) {
    return null
  }

  try {
    const key = deriveKey(resolved, purpose)
    const decipher = createDecipheriv('aes-256-gcm', key, iv)
    decipher.setAuthTag(tag)
    const plaintext = Buffer.concat([decipher.update(ciphertext), decipher.final()]).toString('utf8')
    return plaintext.length > 0 ? plaintext : null
  } catch {
    return null
  }
}

export function createUnsubscribeToken(subject: string, secret?: string): string {
  const resolved = resolveRequiredSecret(secret)
  if (!resolved) {
    throw new Error('student_crypto_unavailable')
  }
  const normalized = subject.trim()
  if (!normalized) {
    throw new Error('invalid_unsubscribe_subject')
  }

  const key = deriveKey(resolved, 'reminder-unsubscribe')
  const payload = Buffer.from(normalized, 'utf8').toString('base64url')
  const signature = createHmac('sha256', key).update(payload).digest('base64url')
  return `${payload}.${signature}`
}

export function verifyUnsubscribeToken(token: string, secret?: string): string | null {
  if (typeof token !== 'string' || !UNSUBSCRIBE_TOKEN_PATTERN.test(token)) return null
  const resolved = resolveRequiredSecret(secret)
  if (!resolved) return null

  const dotIndex = token.indexOf('.')
  if (dotIndex <= 0) return null
  const payload = token.slice(0, dotIndex)
  const signature = token.slice(dotIndex + 1)

  const key = deriveKey(resolved, 'reminder-unsubscribe')
  const expected = createHmac('sha256', key).update(payload).digest()
  const actual = Buffer.from(signature, 'base64url')
  if (expected.length !== actual.length || !timingSafeEqual(expected, actual)) {
    return null
  }

  const decoded = Buffer.from(payload, 'base64url').toString('utf8')
  if (!decoded || Buffer.from(decoded, 'utf8').toString('base64url') !== payload) {
    return null
  }
  return decoded
}

export function anonCookieName(): string {
  return process.env.NODE_ENV === 'production' ? '__Host-studyin-anon' : 'studyin-anon'
}

export function createSignedAnonId(secret?: string): { anonId: string; cookieValue: string } {
  const resolved = resolveRequiredSecret(secret)
  if (!resolved) {
    throw new Error('student_crypto_unavailable')
  }

  const anonId = randomBytes(24).toString('base64url')
  const key = deriveKey(resolved, 'anon-cookie')
  const signature = createHmac('sha256', key).update(anonId).digest('base64url')
  return { anonId, cookieValue: `${anonId}.${signature}` }
}

export function verifySignedAnonCookie(cookieValue: string, secret?: string): string | null {
  if (typeof cookieValue !== 'string' || !ANON_COOKIE_VALUE_PATTERN.test(cookieValue)) return null
  const resolved = resolveRequiredSecret(secret)
  if (!resolved) return null

  const dotIndex = cookieValue.indexOf('.')
  if (dotIndex <= 0) return null
  const anonId = cookieValue.slice(0, dotIndex)
  const signature = cookieValue.slice(dotIndex + 1)

  const key = deriveKey(resolved, 'anon-cookie')
  const expected = createHmac('sha256', key).update(anonId).digest()
  const actual = Buffer.from(signature, 'base64url')
  if (expected.length !== actual.length || !timingSafeEqual(expected, actual)) {
    return null
  }
  return anonId
}
