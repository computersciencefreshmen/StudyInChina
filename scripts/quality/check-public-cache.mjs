// Run against a local production build without a live programme feed.
// This tests the Next.js route cache. Only a deployment can prove a CDN HIT.
import assert from 'node:assert/strict'
import { createServer } from 'node:http'
import { once } from 'node:events'
import { setTimeout as delay } from 'node:timers/promises'
import next from 'next'

process.env.PROGRAM_FEED_ENABLED = 'false'
const app = next({ dev: false, dir: process.cwd() })
await app.prepare()
const server = createServer(app.getRequestHandler())
server.listen(0, '127.0.0.1')
await once(server, 'listening')
const base = `http://127.0.0.1:${server.address().port}`

async function read(path, options, status = 200) {
  const init = { redirect: 'manual', ...options }
  let response = await fetch(base + path, init)
  // Next redirects a synthetic RSC probe to the validated transport hash.
  if (options?.headers?.rsc && response.status === 307) {
    const location = new URL(response.headers.get('location'), base)
    assert.equal(location.origin, base)
    assert.equal(location.pathname, new URL(path, base).pathname)
    assert.ok(location.searchParams.has('_rsc'))
    response = await fetch(location, init)
  }
  const body = await response.text()
  assert.equal(response.status, status, path)
  return {
    body,
    type: response.headers.get('content-type'),
    cache: response.headers.get('x-nextjs-cache'),
    control: response.headers.get('cache-control') ?? '',
    cookie: response.headers.get('set-cookie'),
  }
}

async function privateResponse(path, options, status) {
  const response = await read(path, options, status)
  assert.match(response.control, /no-store/, path)
  assert.doesNotMatch(response.control, /s-maxage|\bpublic\b/, path)
  assert.notEqual(response.cache, 'HIT', path)
  return response.body
}

try {
  for (const path of ['/en', '/en/about', '/en/contact', '/en/programs', '/zh/programs', '/ru/cities', '/fr/universities', '/es/scholarships', '/de/programs']) {
    const first = await read(path)
    let second = await read(path)
    // A previous run can have left a stale entry revalidating in the background.
    for (let attempt = 0; second.cache === 'STALE' && attempt < 20; attempt++) {
      await delay(250)
      second = await read(path)
    }
    assert.equal(second.cache, 'HIT', path)
    assert.match(second.control, path.endsWith('/about') ? /s-maxage=300\b/ : /s-maxage=60\b/, path)
    assert.equal(second.cookie, null, path)
    assert.ok(second.body.includes(`<html lang="${path.slice(1, 3)}"`), path)
    const canonical = second.body.match(/rel="canonical" href="([^"]+)"/)?.[1]
    assert.ok(canonical, path)
    assert.equal(new URL(canonical).pathname, path)
    assert.doesNotMatch(second.body, /(?:href|action)="[^"]*catalog-snapshot\//, path)
    console.log(path, first.cache, second.cache)
  }

  const navigation = await read('/en/programs?_rsc=probe', { headers: { rsc: '1' } })
  assert.match(navigation.type, /text\/x-component/)
  assert.equal(navigation.cache, 'HIT')
  const filtered = await privateResponse('/en/programs?degree=master')
  assert.match(filtered, /name="robots" content="noindex/)
  assert.match(filtered, /href="\/en\/match\?degree=master"/)
  await privateResponse('/en/programs?page=2')
  await privateResponse('/en/contact?plan=single')
  await privateResponse('/en/programs?degree=master&_rsc=probe', { headers: { rsc: '1' } })
  await privateResponse('/en/programs', { headers: { cookie: '__Host-studyin-student-session=test' } })
  await privateResponse('/en', { headers: { authorization: 'Bearer test' } })
  const clean = await read('/en/programs')
  assert.equal(clean.cache, 'HIT')
  assert.match(clean.type, /text\/html/)
  assert.doesNotMatch(clean.body, /name="robots" content="noindex/)
  await read('/en/catalog-snapshot/2026-01-01/programs', undefined, 404)
  for (const path of ['/en/favorites', '/en/notifications', '/en/match', '/en/pricing',
    '/en/universities/tsinghua-university', '/api/student/session', '/api/billing/entitlements']) {
    await privateResponse(path)
  }
  for (const path of ['/api/student-match', '/api/billing/checkout']) {
    await privateResponse(path, { method: 'POST', headers: { origin: 'https://invalid.example' } }, 403)
  }
  console.log('Verified public HTML, navigation, filter isolation and private responses.')
} catch (error) {
  // Next registers process-level listeners. Surface any assertion failure to CI.
  process.exitCode = 1
  throw error
} finally {
  server.close()
  await app.close()
}
