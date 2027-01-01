import assert from 'node:assert/strict'
import test from 'node:test'
import { verifyPublishedPrograms } from './program-publication-readback.mjs'

const revision = 'a'.repeat(64), feedRevision = 'b'.repeat(64)
const timestamp = '2026-11-18T03:29:00Z'
const program = 'example-major', school = 'example-university'
const html = size => `<main data-program-revision="${revision}" data-public-program-count="${size}">`

function fixture() {
  return {
    '/api/v1/programs?view=all': { meta: { revision, total: 8 }, data: [{ slug: program, university: { slug: school } }] },
    '/api/minimax/catalogue': { revision, feedRevision, publicPrograms: 8 },
    '/en': html(8),
    [`/api/v1/programs/${program}?view=all`]: { meta: { revision, canonicalSlug: program } },
    [`/en/programs/${program}`]: html(1),
    [`/api/v1/programs?view=all&institution=${school}`]: { meta: { revision, total: 2 } },
    [`/en/universities/${school}`]: html(2),
  }
}
const verify = pages => verifyPublishedPrograms(feedRevision, path => pages[path], () => timestamp)

test('reads every production page and API directly from the canonical host', async t => {
  const pages = fixture()
  const requests = t.mock.method(globalThis, 'fetch', async (input, options) => {
    const url = new URL(input)
    assert.equal(url.origin, 'https://studyinchinaatlas.com')
    assert.equal(options.redirect, 'error')
    const result = pages[url.pathname + url.search]
    return typeof result === 'string' ? new Response(result) : Response.json(result)
  })
  const receipt = await verifyPublishedPrograms(feedRevision)
  assert.equal(receipt.revision, revision)
  assert.equal(requests.mock.callCount(), Object.keys(pages).length)
})

test('records an exact-version receipt for a linked major and university', async () => {
  assert.deepEqual(await verify(fixture()), {
    verifiedAt: timestamp, revision, feedRevision, publicPrograms: 8, sampledProgram: program, sampledSchool: school,
  })
})

test('rejects a stale home, a mismatched university count, or another detail', async () => {
  for (const [path, response] of [
    ['/en', html(7)],
    [`/en/universities/${school}`, html(3)],
    [`/api/v1/programs/${program}?view=all`, { meta: { revision, canonicalSlug: 'other-major' } }],
  ]) {
    await assert.rejects(verify({ ...fixture(), [path]: response }), /mismatch/)
  }
})

test('does not issue a receipt when the list only contains an unbound record', async () => {
  const pages = fixture()
  pages['/api/v1/programs?view=all'].data = [{ university: { slug: school } }]
  await assert.rejects(verify(pages), /no_bound_university_sample/)
})

test('retry updates the homepage but skips the full list while either version is stale', async () => {
  for (const stale of ['stats', 'home']) {
    const pages = fixture(), calls = []
    if (stale === 'stats') pages['/api/minimax/catalogue'].feedRevision = 'd'.repeat(64)
    else pages['/en'] = html(7)
    await assert.rejects(verifyPublishedPrograms(feedRevision, async path => {
      calls.push(path)
      return pages[path]
    }, () => timestamp, true), /version_or_total_mismatch/)
    assert.deepEqual(calls.sort(), ['/api/minimax/catalogue', '/en'])
  }
})

test('a matching retry still checks all seven surfaces and rejects a stale list or school', async () => {
  const pages = fixture(), calls = []
  const retry = () => verifyPublishedPrograms(feedRevision, async path => {
    calls.push(path)
    return pages[path]
  }, () => timestamp, true)
  assert.deepEqual(await retry(), await verify(fixture()))
  assert.deepEqual(calls.sort(), Object.keys(pages).sort())
  pages['/api/v1/programs?view=all'].meta.revision = 'c'.repeat(64)
  await assert.rejects(retry(), /list_mismatch/)
  pages['/api/v1/programs?view=all'].meta.revision = revision
  pages['/api/v1/programs?view=all'].meta.total = 7
  await assert.rejects(retry(), /list_mismatch/)
  pages['/api/v1/programs?view=all'].meta.total = 8
  pages[`/en/universities/${school}`] = html(1)
  await assert.rejects(retry(), /detail_or_school_mismatch/)
})
