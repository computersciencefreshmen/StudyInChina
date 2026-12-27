import 'server-only'

// Shared by the account store and the private support inbox. Never cache a user response.
export async function redis<T>(command: string[]): Promise<T> {
  const endpoint = process.env.UPSTASH_REDIS_REST_URL?.replace(/\/+$/, '')
  const key = process.env.UPSTASH_REDIS_REST_TOKEN
  if (!endpoint || !key) throw new Error('student_storage_unavailable')
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(command), cache: 'no-store', redirect: 'error', signal: AbortSignal.timeout(5_000),
  })
  if (!response.ok) throw new Error('student_storage_unavailable')
  const payload = await response.json() as { result: T; error?: string }
  if (payload.error || !Object.hasOwn(payload, 'result')) throw new Error('student_storage_unavailable')
  return payload.result
}
