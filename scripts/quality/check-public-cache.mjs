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
  const variant = async path => {
    await read(path)
    const entry = await read(path)
    assert.equal(entry.cache, 'HIT', path)
    assert.match(entry.control, /s-maxage=60\b/, path)
    assert.equal(entry.cookie, null, path)
    if (path.includes('?')) assert.match(entry.body, /name="robots" content="noindex/, path)
    assert.doesNotMatch(entry.body, /(?:href|action)="[^"]*catalog-snapshot\//, path)
    return entry.body
  }
  const filtered = await variant('/en/programs?degree=master')
  assert.match(filtered, /name="robots" content="noindex/)
  assert.match(filtered, /href="\/en\/match\?degree=master"/)
  const fields = await read('/en/programs?utm_source=google&q=&degree=master&sort=default')
  await privateResponse('/en/programs?utm_source=unknown-campaign&degree=master')
  assert.equal(fields.cache, 'HIT')
  assert.equal(fields.body, filtered)
  const next = await variant('/en/programs?degree=master&page=2')
  const slugs = body => body.split('data-program-preview=').slice(1).map(row => row.match(/href="\/en\/programs\/([^"?]+)"/)?.[1])
  const firstIDs = new Set(slugs(filtered))
  assert.equal(firstIDs.size, 24)
  assert.equal(slugs(next).length, 24)
  assert.ok(slugs(next).every(slug => slug && !firstIDs.has(slug)))
  assert.match(await variant('/en/programs?degree=bachelor'), /href="\/en\/match\?degree=bachelor"/)
  await variant('/en/programs?page=2')
  await variant('/de/programs?discipline=computing-data')
  await variant('/en/programs?language=English&applicationState=open')
  await variant('/en/programs?q=&sort=default')
  const reset = await privateResponse('/en/programs?degree=master&revision=old&page=2')
  assert.match(reset, /data-catalog-reset/)
  const active = filtered.match(/data-page-revision="(\d{4}-\d{2}-\d{2}\.[a-f0-9]{64})"/)?.[1]
  assert.doesNotMatch(filtered, /<a\b[^>]*href="[^"]*revision=/)
  assert.ok(active, 'The web pager needs a dated programme revision')
  const liveNext = await privateResponse('/en/programs?degree=master&revision=' + active + '&page=2')
  assert.deepEqual(slugs(liveNext), slugs(next))
  assert.doesNotMatch(liveNext, /data-catalog-reset/)
  const retired = '2000-01-01.' + active.split('.')[1]
  const expired = '/en/programs?degree=master&revision=' + retired
  async function redirected(path, cold = false) {
    const response = await fetch(base + path, { redirect: 'manual' })
    assert.equal(response.status, 308, path)
    const destination = new URL(response.headers.get('location'), base)
    assert.equal(destination.origin, base)
    assert.equal(destination.hash, '#catalog-reset')
    assert.equal(destination.pathname, '/en/programs')
    for (const key of ['revision', 'partialPage']) assert.equal(destination.searchParams.has(key), false)
    const landing = destination.pathname + destination.search
    if (cold) await privateResponse(landing)
    return variant(landing)
  }
  const expiredFirst = await redirected(expired + '&page=75&partialPage=8')
  assert.deepEqual(slugs(expiredFirst), slugs(filtered))
  assert.match(expiredFirst, /id="catalog-reset"/)
  assert.match(expiredFirst, /name="robots" content="noindex/)
  assert.equal(expiredFirst, filtered)
  // The Next router may embed its bootstrap URL in a script. All rendered
  // links, forms, and content must refer only to the new admission day.
  assert.ok(!expiredFirst.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, '').includes(retired))
  const otherOld = await redirected('/en/programs?revision=2001-01-01.' + 'b'.repeat(64) + '&degree=master')
  assert.equal(otherOld, expiredFirst)
  assert.doesNotMatch((await read('/en/programs?degree=master')).body, /data-catalog-reset/)
  await privateResponse(expired, { headers: { cookie: '__Host-studyin-student-session=test' } })
  await privateResponse(expired + '&q=computer')
  const mixed = await redirected(expired + '&language=English&tuition=under-20000', true)
  assert.match(mixed, /id="catalog-reset"/)
  assert.match(mixed, /href="\/en\/match\?degree=master&amp;language=English"/)
  const school = '/en/programs?institution=tsinghua-university'
  const firstVisit = await privateResponse(school)
  const schoolFirst = await variant(school)
  assert.deepEqual(slugs(firstVisit), slugs(schoolFirst))
  assert.match(schoolFirst, /name="robots" content="noindex/)
  assert.doesNotMatch(schoolFirst, /data-catalog-reset/)
  assert.ok(slugs(schoolFirst).length > 0)
  const schoolReset = await redirected(school + '&page=30&revision=' + retired)
  assert.match(schoolReset, /id="catalog-reset"/)
  assert.deepEqual(slugs(schoolReset), slugs(schoolFirst))
  await privateResponse(school + '&page=2')
  await privateResponse(school + '&degree=master')
  await variant(school + '&degree=master')
  await privateResponse('/en/scholarships/exp-csc-type-a-bilateral')
  await variant('/en/scholarships/exp-csc-type-a-bilateral')
  await privateResponse('/en/scholarships/exp-csc-type-a-bilateral', { headers: { cookie: 'studyin-student-session=test' } })
  await privateResponse(school, { headers: { cookie: 'studyin-student-session=test' } })
  for (const query of ['q=engineering', 'degree=master&degree=bachelor', 'page=5', 'institution=school', 'unknown=1']) {
    await privateResponse('/en/programs?' + query)
  }
  await privateResponse('/en/programs?degree=master', { headers: { cookie: '__Host-studyin-student-session=test' } })
  await privateResponse('/en/programs?degree=master', { headers: { authorization: 'Bearer test' } })
  await privateResponse('/en/contact?plan=single')
  const filteredNavigation = await read('/en/programs?degree=master&_rsc=probe', { headers: { rsc: '1' } })
  assert.match(filteredNavigation.type, /text\/x-component/)
  assert.equal(filteredNavigation.cache, 'HIT')
  assert.match(filteredNavigation.body, /degree=master/)
  await privateResponse('/en/programs?q=arts&_rsc=probe', { headers: { rsc: '1' } })
  await privateResponse('/en/programs', { headers: { cookie: '__Host-studyin-student-session=test' } })
  await privateResponse('/en', { headers: { authorization: 'Bearer test' } })
  const clean = await read('/en/programs')
  assert.equal(clean.cache, 'HIT')
  assert.match(clean.type, /text\/html/)
  assert.doesNotMatch(clean.body, /name="robots" content="noindex/)
  await read('/en/catalog-snapshot/2026-01-01/programs', undefined, 404)
  for (const path of ['/en/universities/tsinghua-university', '/zh/universities/xiamen-university',
    '/en/programs/fudan-university-chinese-language-program']) {
    const shared = await variant(path)
    const expected = new URL(path, base)
    const canonical = shared.match(/rel="canonical" href="([^"]+)"/)?.[1]
    assert.equal(new URL(canonical).pathname, expected.pathname)
    assert.doesNotMatch(shared, /tier2Insights|(?:href|action)="[^"]*catalog-snapshot\//)
    const privateBody = await privateResponse(path, { headers: { cookie: '__Host-studyin-student-session=invalid' } })
    assert.doesNotMatch(privateBody, /tier2Insights/)
    for (const pattern of [/<title>.*?<\/title>/g, /<link rel="(?:canonical|alternate)"[^>]+>/g,
      /<meta name="robots"[^>]+>/g, /<script type="application\/ld\+json">.*?<\/script>/g,
      /<h1\b[^>]*>.*?<\/h1>/g]) {
      assert.deepEqual(shared.match(pattern), privateBody.match(pattern), path + ' ' + pattern)
    }
    await privateResponse(path, { headers: { authorization: 'Bearer test' } })
    await privateResponse(path + '?unknown=1')
    const navigation = await read(path + '?_rsc=probe', { headers: { rsc: '1' } })
    assert.match(navigation.type, /text\/x-component/)
    assert.doesNotMatch(navigation.body, /tier2Insights/)
    assert.equal((await read(path)).cache, 'HIT')
  }
  for (const path of ['/en/favorites', '/en/notifications', '/en/match', '/en/pricing',
    '/en/programs/tsinghua-university-computer-science-bachelor', '/api/student/session', '/api/billing/entitlements']) {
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
