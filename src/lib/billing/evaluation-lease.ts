import 'server-only'
import { randomUUID } from 'node:crypto'
import { redis } from '../storage/redis'

// The API routes time out after 60 s. Keep the lease longer than a request,
// including the 42 s provider deadline, but always expire it after a crash.
const LEASE_MS = 75_000
const localOwners = new Map<string, string>()

export type EvaluationLease = {
  keys: string[]
  token: string
  expiresAt: number
  distributed: boolean
}

const reserve = `
  for _, key in ipairs(KEYS) do
    if redis.call('EXISTS', key) == 1 then return 0 end
  end
  for _, key in ipairs(KEYS) do redis.call('SET', key, ARGV[1], 'PX', ARGV[2]) end
  return 1`

const release = `
  for _, key in ipairs(KEYS) do
    if redis.call('GET', key) == ARGV[1] then redis.call('DEL', key) end
  end
  return 1`

function runScript(script: string, { keys, token }: EvaluationLease, ...args: string[]) {
  return redis<number>(['EVAL', script, String(keys.length), ...keys, token, ...args])
}

export async function ownsEvaluationLease(lease: EvaluationLease) {
  // Leave room for the SQL driver's 8 s timeout if the store is separate.
  if (Date.now() + 10_000 >= lease.expiresAt) return false
  if (!lease.distributed) return lease.keys.every(key => localOwners.get(key) === lease.token)
  return (await runScript(`
    for _, key in ipairs(KEYS) do
      if redis.call('GET', key) ~= ARGV[1] or redis.call('PTTL', key) < 10000 then return 0 end
    end
    return 1`, lease)) === 1
}

export async function withEvaluationLease<T>(
  identities: string[],
  deliver: (lease: EvaluationLease) => Promise<T>,
): Promise<T | null> {
  const distributed = Boolean(process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN)
  const lease = {
    token: randomUUID(), distributed, expiresAt: Date.now() + LEASE_MS,
    keys: identities.map(id => `studyinchina:delivery:v1:${id}`),
  }
  if (distributed) {
    const held = await runScript(reserve, lease, String(LEASE_MS))
    if (held === 0) return null
    if (held !== 1) throw new Error('student_storage_unavailable')
  } else {
    if (process.env.NODE_ENV === 'production') throw new Error('student_storage_unavailable')
    // Local development only. Bound waiting and serialize quick concurrent requests.
    for (let attempt = 0; lease.keys.some(key => localOwners.has(key)); attempt++) {
      if (attempt >= 20) return null
      await new Promise(resolve => setTimeout(resolve, 5))
    }
    for (const key of lease.keys) localOwners.set(key, lease.token)
  }

  try {
    return await deliver(lease)
  } finally {
    if (distributed) {
      // A cleanup outage must not turn a committed response into an error.
      await runScript(release, lease).catch(() => undefined)
    } else {
      for (const key of lease.keys) if (localOwners.get(key) === lease.token) localOwners.delete(key)
    }
  }
}
