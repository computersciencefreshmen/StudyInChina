import assert from 'node:assert/strict'
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'
import { gunzipSync } from 'node:zlib'
import { collectSicasBatch, normalizeSicasState, roundRobinSicasSources, sicasRobotsPolicy } from './sicas-collector.mjs'
import { extractNameKeyword, parseDurationYears, parseSicasProgram, parseSicasListing, recoverSicasDegree, sicasProgramIdentity, sourceHash } from './sicas-parser.mjs'
import { schoolCoverageTargets } from './sicas-school-priority.mjs'
import { degreeBackfill, degreeDue, finishDegreeCheck, selectDegreeAndDiscovery } from './sicas-degree-backfill.mjs'
import { sha256, canonicalJson } from '../ingestion/program-catalog-feed.mjs'

const source = (school, id) => ({ id: `sicas-${id}`, provider: 'SICAS', sourceId: String(id), schoolId: `sicas-${school}`,
  schoolName: 'URL-only school label', name: 'URL-only programme label', status: 'link_only', fields: {},
  sourceUrl: `https://www.sicas.com.cn/${school}/Slug/${id}/Slug` })
const page = (name = 'Finance', school = 'Example University') => `<!doctype html><body>
  <div class="sc-info"><h1 class="sc-title">${name}</h1><div class="sc-name">${school}</div>
  <div class="sc-des">The ${name} at ${school} is a 4 Years long program for international students, taught in Chinese.</div></div>
  <aside><div class="sidebar-detail">
    <div class="item"><div class="name">Start Date</div><div class="des">Sep 01 , 2026</div></div>
    <div class="item"><div class="name">Application Deadline</div><div class="des">Jul 30 , 2026</div></div>
    <div class="item"><div class="name">Tuition Fee</div><div class="des">$ 1361 USD/per year</div></div>
    <div class="item"><div class="name">&nbsp;</div><div class="des">￥ 9800 CNY/per year</div></div>
    <div class="item"><div class="name">Teaching Language</div><div class="des">Chinese</div></div>
    <div class="item"><div class="name">Application Fee</div><div class="des">$ 150 USD</div></div>
    <div class="item"><div class="name">Service Fee</div><div class="des">$ 50 USD</div></div>
  </div></aside>
  <div id="require"><div class="cards-text">Foreigners aged between 16 and 5. HSK level 6 or above.</div></div>
  <div id="materials"><div class="cards-text">A. Passport B. Academic transcript</div></div>
  <div id="about-program"><div class="cards-text">Historical programme brochure published in 2015.</div></div>
  <div id="fees"><div class="cards-text">Tuition fee: ￥ 9800 CNY/per year</div></div>
  <div class="similar-programmes">Start Date 2039 Tuition RMB 999999 <div class="sc-name">Wrong University</div></div>
  <script>throw new Error('Scripts must never execute')</script>
</body>`

test('programme identity rejects unsafe hosts/paths and preserves exact numeric source identities', () => {
  assert.deepEqual(sicasProgramIdentity(source(58, 55).sourceUrl), { schoolSourceId: '58', programmeSourceId: '55',
    url: 'https://www.sicas.com.cn/School/58/Slug/55/Slug' })
  for (const url of ['http://www.sicas.com.cn/School/1/A/2/B', 'https://www.sicas.com.cn.evil.test/School/1/A/2/B',
    'https://name:secret@www.sicas.com.cn/School/1/A/2/B', 'https://www.sicas.com.cn:444/School/1/A/2/B',
    'https://www.sicas.com.cn/Account/Login', 'https://www.sicas.com.cn/School/1/A%2fB/2/C']) assert.equal(sicasProgramIdentity(url), null)
})

test('literal fields retain old dates and anomalous source text, ignore related programmes, and never infer degree', () => {
  const html = page(), fetchedAt = '2026-11-17T00:00:00.000Z'
  const row = parseSicasProgram(html, { source: source(58, 55), sourceUrl: sicasProgramIdentity(source(58, 55).sourceUrl).url, fetchedAt })
  assert.equal(row.name, 'Finance'); assert.equal(row.schoolName, 'Example University')
  assert.equal(row.fields.tuition, '￥ 9800 CNY/per year'); assert.equal(row.fields.duration, '4 Years')
  assert.equal(row.fields.degree, undefined); assert.equal(row.admissionYear, null); assert.equal(row.official, false)
  assert.equal(row.fields.requirements, 'Foreigners aged between 16 and 5. HSK level 6 or above.')
  assert.equal(row.fields.startDate, 'Sep 01 , 2026'); assert.equal(row.fields.deadline, 'Jul 30 , 2026')
  assert.equal(row.evidenceHash, sourceHash(html)); assert.deepEqual(row.displayedDates[0].literalYears, ['2026'])
  assert.ok(!Object.values(row.fields).some(value => value.includes('999999')))
  for (const [field, value] of Object.entries(row.fields)) {
    assert.ok(row.fieldEvidence[field].text.includes(value)); assert.equal(row.fieldEvidence[field].evidenceHash, row.evidenceHash)
  }
  assert.equal(parseSicasProgram(html, { source: source(58, 99), sourceUrl: row.sourceUrl, fetchedAt }), null)
})

test('missing programme fields stay absent and an account/error page cannot become a programme', () => {
  const html = page().replace('<div id="materials"><div class="cards-text">A. Passport B. Academic transcript</div></div>', '')
  const row = parseSicasProgram(html, { source: source(58, 55), sourceUrl: sicasProgramIdentity(source(58, 55).sourceUrl).url })
  assert.equal(row.fields.materials, undefined)
  assert.equal(parseSicasProgram('<h1>Login</h1><p>Finance</p>', { sourceUrl: row.sourceUrl }), null)
})

test('listing entries carry exact programme IDs and a separate receipt instead of silently changing detail facts', () => {
  const rows = parseSicasListing('<div class="item"><div class="detail"><div class="top"><div class="name"><a href="/School/58/A/55/B">Finance</a></div></div></div></div>',
    { sourceUrl: 'https://www.sicas.com.cn/Search/List?degreeId=2', fetchedAt: '2026-11-17T00:00:00Z', rawSha256: 'a'.repeat(64), degreeDisplay: "Bachelor's Degree" })
  assert.equal(rows[0].id, 'sicas-55'); assert.equal(rows[0].degreeDisplay, "Bachelor's Degree")
  assert.equal(rows[0].evidenceHash, 'a'.repeat(64)); assert.match(rows[0].listingSourceUrl, /degreeId=2/)
})

test('degree award comes from the present programme award section, preserves literal text, rejects alternatives and prerequisites', () => {
  const select = html => parseSicasProgram(page().replace('Historical programme brochure published in 2015.', html), {
    sourceUrl: sicasProgramIdentity(source(1, 11).sourceUrl).url }).fieldEvidence.degree
  const evidence = select('<strong>Degree Awarded</strong> <div>Bachelor Degree of Business Administration (BBA) .</div>')
  assert.equal(evidence.text, 'Degree Awarded Bachelor Degree of Business Administration (BBA) .')
  assert.equal(evidence.selector, '#about-program > .cards-text')
  for (const invalid of ['Applicants require a Bachelor Degree.', '<b>Degree Awarded</b> <p>Bachelor or Master</p>',
    '<b>Degree Awarded</b> <p>Bachelor Degree</p> <b>Degree Awarded</b> <p>Master Degree</p>',
    '<b>Degree Awarded</b> <p>Applicants require a Bachelor Degree</p>']) assert.equal(select(invalid), undefined)
})

test('persistent degree repairs deduplicate, borrow spare slots, preserve discovery, and respect source and field retry clocks', async () => {
  const clock = clockFixture(), id = source(1, 11), captured = { ...id, status: 'extracted', evidenceHash: '1'.repeat(64),
    fetchedAt: '2026-11-17T00:00:00Z', fields: { requirements: 'HSK 6' } }
  const pending = degreeBackfill([captured, captured], {}, clock.now())
  assert.deepEqual(Object.keys(pending.awaiting_source_check), ['sicas-11'])
  assert.ok(degreeDue(pending, id.id, clock.now()))
  finishDegreeCheck(pending, captured, clock.now())
  assert.equal(degreeDue(degreeBackfill([captured], pending, clock.now()), id.id, clock.now()), false)
  assert.equal(degreeDue(pending, id.id, clock.now() + 14 * 86400000), true)
  finishDegreeCheck(pending, { ...captured, fields: { degree: 'Bachelor' } }, clock.now())
  assert.equal(degreeDue(pending, id.id, clock.now()), false)
  const repairs = [11, 12, 13].map(id => ({ source: source(1, id) })), discovery = [21, 22, 23, 24].map(id => ({ source: source(2, id) }))
  assert.deepEqual(selectDegreeAndDiscovery(discovery, repairs, 4), [repairs[0], ...discovery.slice(0,3)])
  assert.deepEqual(selectDegreeAndDiscovery([], repairs, 4), repairs)
  assert.deepEqual(selectDegreeAndDiscovery(discovery, repairs, 4, 'sicas-13'), [repairs[2], ...discovery.slice(0,3)])
  assert.deepEqual(selectDegreeAndDiscovery(discovery, repairs, 4, 'sicas-99'), [repairs[0], ...discovery.slice(0,3)])
  await assert.rejects(collectSicasBatch({ repairProgramId: 'https://example.org/invalid' }), /invalid_degree_repair_id/)
  const state = { outcomes: { [id.id]: { status: 'captured', attempts: 1, nextAttemptAt: '2026-12-17T00:00:00Z' } } }
  function fetcher(url) { return Promise.resolve(url.endsWith('/robots.txt') ? new Response(null, {status:404}) : new Response(page())) }
  const first = await collectSicasBatch({ sources: [captured], state, limit: 2, ...clock, fetcher })
  assert.equal(first.summary.captured, 1)
  assert.ok(first.state.fieldBackfill.degree.explicit_degree_missing[id.id] > clock.now())
  const second = await collectSicasBatch({ sources: [captured], state:first.state, limit:2, ...clock, fetcher })
  assert.equal(second.summary.attempted, 0)
  const blocked = await collectSicasBatch({ sources: [captured], state:{ outcomes:{[id.id]:{ status:'unavailable', nextAttemptAt:'2026-12-17T00:00:00Z' }} },
    limit:2, ...clock, fetcher })
  assert.equal(blocked.summary.attempted, 0)
})

test('school round-robin is deterministic and stable source IDs are deduplicated', () => {
  const a = source(1, 11), b = source(1, 12), c = source(2, 21), d = source(2, 22)
  assert.deepEqual(roundRobinSicasSources([d, b, a, c, a]).map(row => row.id), ['sicas-11', 'sicas-21', 'sicas-12', 'sicas-22'])
})

test('robots uses the actual research user agent, allows the longest matching rule, and honors crawl delay', () => {
  const policy = sicasRobotsPolicy('User-agent: Googlebot\nAllow: /\nUser-agent: *\nDisallow: /School/\nAllow: /School/58/\nCrawl-delay: 2')
  assert.equal(policy.allows('https://www.sicas.com.cn/School/1/A/2/B'), false)
  assert.equal(policy.allows('https://www.sicas.com.cn/School/58/A/2/B'), true)
  assert.equal(policy.delayMs, 2000)
})

function clockFixture() {
  let time = Date.parse('2026-11-17T00:00:00.000Z')
  return { now: () => time, sleeper: async ms => { time += ms }, advance: ms => { time += ms } }
}

test('cloud priority reads exact school identities, favors zero and least recently attempted; archive is required before parsing', async () => {
  const clock = clockFixture(), sources = [1, 2, 3, 4].map(i => ({ ...source(i, i), schoolName: `School ${i}` }))
  const universities = sources.map((s, i) => ({ id: `uni-${i + 1}`, name: { en: s.schoolName } }))
  const snapshot = { format: 'studyinchina.school-program-coverage', version: 1, evaluatedOn: '2026-11-17',
    scopeRegistrySha256: '1'.repeat(64), inputCatalogSha256: '2'.repeat(64),
    schools: universities.map((u, i) => ({ universityId: u.id, currentProgramCount: [5, 0, 0, 1][i] })) }
  snapshot.sha256 = sha256(canonicalJson(snapshot))
  const targets = schoolCoverageTargets(snapshot, universities, sources, '2026-11-17')
  assert.equal(targets.size, 4)
  assert.throws(() => schoolCoverageTargets({ ...snapshot, sha256: '3'.repeat(64) }, universities, sources, '2026-11-17'))
  const ambiguous = schoolCoverageTargets(snapshot, [...universities, { id: 'other', name: { en: 'School 1' } }], sources, '2026-11-17')
  assert.equal(ambiguous.has('sicas-1'), false)
  const evidenceWrites = []
  const result = await collectSicasBatch({ sources, schoolTargets: targets, limit: 2, ...clock,
    state: { cursor: 1, outcomes: { 'sicas-2': { status: 'retry', fetchedAt: '2026-10-01T00:00:00Z' } } },
    fetcher: async url => new Response(url.endsWith('/robots.txt') ? null : page(), { status: url.endsWith('/robots.txt') ? 404 : 200 }),
    archive: async (body, hash, url) => { assert.equal(sourceHash(body), hash); evidenceWrites.push(url) } })
  assert.deepEqual(result.records.map(r => r.id), ['sicas-3'])
  assert.equal(evidenceWrites.length, 1)
  assert.equal(result.records[0].archiveSha256, result.records[0].evidenceHash)
  const failed = await collectSicasBatch({ sources: [sources[0]], ...clock,
    archive: async () => { throw Error('archive failed') },
    fetcher: async url => new Response(url.endsWith('/robots.txt') ? null : page(), { status: url.endsWith('/robots.txt') ? 404 : 200 }) })
  assert.deepEqual(failed.records, [])
  assert.equal(failed.state.outcomes['sicas-1'].errorCode, 'private_archive_unavailable')
  assert.equal(failed.summary.archiveUnavailable, true)
})

test('batch returns literal records, retains prior outcomes, spaces starts, and caps total requests including robots', async () => {
  const clock = clockFixture(), starts = [], inputs = []
  const result = await collectSicasBatch({ sources: [source(1, 11), source(2, 21), source(1, 12)], limit: 3, ...clock,
    state: { outcomes: { 'sicas-99': { status: 'unavailable', attempts: 1, nextAttemptAt: '2026-12-17T00:00:00Z' } } },
    fetcher: async (url, init) => {
      starts.push(clock.now()); inputs.push({ url, init })
      return new Response(url.endsWith('/robots.txt') ? null : page(), { status: url.endsWith('/robots.txt') ? 404 : 200 })
    } })
  assert.equal(result.records.length, 2); assert.equal(result.summary.requests, 3)
  assert.deepEqual(result.records.map(row => row.id).sort(), ['sicas-11', 'sicas-21'])
  assert.equal(result.state.outcomes['sicas-99'].status, 'unavailable')
  assert.ok(starts.slice(1).every((time, i) => time - starts[i] >= 750))
  assert.ok(result.summary.maxInFlight <= 2)
  assert.ok(inputs.every(row => row.init.method === 'GET' && row.init.redirect === 'manual' && !row.init.headers.Cookie))
  assert.equal(result.summary.modelCalls, 0); assert.equal(result.summary.officialVerificationPerformed, false)
  assert.ok(result.receipts.every(row => !('rawBodyPath' in row) && !('html' in row)))
})

test('a 429 stops the provider, saves cooldown, and a resumed batch performs zero requests during cooldown', async () => {
  const clock = clockFixture()
  const result = await collectSicasBatch({ sources: [source(1, 11), source(2, 21), source(3, 31)], limit: 5, ...clock,
    fetcher: async url => new Response(null, { status: url.endsWith('/robots.txt') ? 404 : 429, headers: { 'retry-after': '3600' } }) })
  assert.equal(result.summary.stoppedHost, true)
  assert.equal(result.state.hosts['www.sicas.com.cn'].reason, 'http_429')
  assert.ok(Object.values(result.state.outcomes).some(row => row.status === 'blocked'))
  const resumed = await collectSicasBatch({ sources: [source(1, 11)], state: result.state, ...clock,
    fetcher: async () => { throw new Error('No request is permitted in cooldown') } })
  assert.equal(resumed.summary.requests, 0)
  assert.deepEqual(resumed.state.outcomes, result.state.outcomes)
})

test('robots HTML redirects are not followed; a robots disallow never sends a detail request', async () => {
  for (const robots of [new Response(null, { status: 302, headers: { location: 'https://www.sicas.com.cn/School/1/A/11/B' } }),
    new Response('User-agent: *\nDisallow: /', { status: 200, headers: { 'content-type': 'text/plain' } })]) {
    const urls = [], clock = clockFixture()
    const result = await collectSicasBatch({ sources: [source(1, 11)], ...clock, fetcher: async url => { urls.push(url); return robots } })
    assert.deepEqual(urls, ['https://www.sicas.com.cn/robots.txt'])
    assert.equal(result.records.length, 0)
  }
})

test('404 is a slow retry and malformed state cannot inject arbitrary properties or hosts', async () => {
  const clock = clockFixture()
  const result = await collectSicasBatch({ sources: [source(1, 11)], ...clock,
    fetcher: async () => new Response(null, { status: 404 }) })
  assert.equal(result.state.outcomes['sicas-11'].status, 'unavailable')
  assert.ok(Date.parse(result.state.outcomes['sicas-11'].nextAttemptAt) - clock.now() >= 7 * 86400000)
  const clean = normalizeSicasState({ cursor: -1, secret: 'not copied', hosts: { 'evil.test': { blockedUntil: '2099-01-01T00:00:00Z' } },
    outcomes: { bad: { status: 'captured' }, 'sicas-2': { status: 'retry', attempts: 2, secret: 'not copied', errorCode: 'network_error' } } })
  assert.equal(clean.secret, undefined); assert.equal(clean.outcomes['sicas-2'].secret, undefined)
  assert.deepEqual(clean.hosts, {}); assert.equal(clean.cursor, 0)
})

test('zero budget and an expired deadline never start even a robots request', async () => {
  const clock = clockFixture(), fetcher = async () => { throw new Error('No request is allowed') }
  for (const options of [{ limit: 0 }, { deadlineAt: clock.now() - 1 }]) {
    const result = await collectSicasBatch({ sources: [source(1, 11)], ...clock, fetcher, ...options })
    assert.equal(result.summary.requests, 0)
  }
})

test('two slow detail responses can overlap while request starts remain spaced', { timeout: 2000 }, async () => {
  const clock = clockFixture(), pending = [], starts = []
  const result = await collectSicasBatch({ sources: [source(1, 11), source(2, 21)], limit: 3, ...clock,
    fetcher: async url => {
      starts.push(clock.now())
      if (url.endsWith('/robots.txt')) return new Response(null, { status: 404 })
      return new Promise(resolve => {
        pending.push(resolve)
        if (pending.length === 2) for (const done of pending) done(new Response(page(), { status: 200 }))
      })
    } })
  assert.equal(result.summary.maxInFlight, 2); assert.equal(result.records.length, 2)
  assert.ok(starts.slice(1).every((time, index) => time - starts[index] >= 750))
})

test('detail redirects are not followed and failure output never exposes exception contents', async () => {
  const clock = clockFixture(), urls = []
  const redirected = await collectSicasBatch({ sources: [source(1, 11)], ...clock,
    fetcher: async url => { urls.push(url); return new Response(null, { status: url.endsWith('/robots.txt') ? 404 : 302,
      headers: { location: 'https://evil.test/private' } }) } })
  assert.equal(urls.length, 2); assert.equal(redirected.state.outcomes['sicas-11'].errorCode, 'redirect_not_followed')
  const failed = await collectSicasBatch({ sources: [source(1, 11)], ...clock,
    fetcher: async url => { if (url.endsWith('/robots.txt')) return new Response(null, { status: 404 }); throw new Error('arbitrary private exception content') } })
  assert.equal(failed.state.outcomes['sicas-11'].errorCode, 'network_error')
  assert.ok(!JSON.stringify(failed).includes('arbitrary private'))
})

test('explicitProgrammeAward handles missing spaces, colons without spaces, and lead-in prose', () => {
  const extract = html => parseSicasProgram(page().replace('Historical programme brochure published in 2015.', html), {
    sourceUrl: sicasProgramIdentity(source(1, 11).sourceUrl).url, fetchedAt: '2026-11-17T00:00:00Z' })
  for (const snippet of [
    '<p>DegreeAwarded BachelorDegreeofEngineering.</p>',
    '<p>Diploma AwardedBachelor of Engineering</p>',
    '<p>Degree Awarded:Bachelor of Medicine</p>',
    '<p>Degree Awarded Students who satisfy all the conditions will be awarded a Bachelor’s degree in Engineering.</p>',
  ]) {
    const row = extract(snippet)
    assert.equal(row.fields.degree, 'Bachelor')
    assert.ok(row.fieldEvidence.degree.text.includes('Bachelor'))
    assert.equal(row.fieldEvidence.degree.selector, '#about-program > .cards-text')
  }
})

test('recoverSicasDegree respects priority order, avoids prerequisite and verb traps, and leaves genuinely unknown records null', () => {
  assert.deepEqual(recoverSicasDegree({ fields: { degree: 'Master' } }).degree, 'Master')
  assert.equal(recoverSicasDegree({ fields: { description: 'Degree Awarded Qualified student will be grantedMaster Degree ofPetroleum Engineering.' } }).reason, 'description_award_heading')
  assert.equal(recoverSicasDegree({ fields: { requirements: 'Applicants for the doctoral program must hold a master degree.' } }).degree, 'Doctorate')
  // Prerequisite must not be confused for the awarded degree; verb "master" and further-study must be ignored
  const masterViaPrereq = recoverSicasDegree({
    name: 'Applied Computer Science',
    fields: { requirements: "Applicants must hold a Bachelor's degree or equivalent.", duration: '2.5 Years', description: 'Students will master core engineering skills and may pursue doctoral study.' },
  })
  assert.equal(masterViaPrereq.degree, 'Master')
  assert.equal(masterViaPrereq.reason, 'prereq_bachelor_duration_to_master')
  const bachelorViaPrereq = recoverSicasDegree({
    name: 'Finance',
    fields: { requirements: 'Applicant should be a senior high school graduate.', duration: '4 Years', description: 'Further study: Master in Finance.' },
  })
  assert.equal(bachelorViaPrereq.degree, 'Bachelor')
  assert.equal(bachelorViaPrereq.reason, 'prereq_high_school_duration_to_bachelor')
  // Stale boilerplate on 1-Year Chinese language course must not classify it as Master
  const shortLang = recoverSicasDegree({
    name: 'Long-term Chinese Language Course',
    fields: { duration: '1 Year', requirements: 'Senior middle school education', description: 'Students who pass the master thesis defense will be awarded a Master degree.' },
  })
  assert.equal(shortLang.degree, 'Non-Degree')
  assert.equal(shortLang.reason, 'duration_language_training_to_non_degree')
  // Multi-track requirements ambiguity must not guess one degree
  assert.equal(recoverSicasDegree({ name: 'Physics', fields: { requirements: "Master's applicant: Has a bachelor's degree. Doctoral applicant: Holds a master's degree.", duration: '3 Years' } }), null)
  // Name keyword fallback (guard against normal words like Med/Bed and Foundation/Pre-Med)
  assert.equal(recoverSicasDegree({ name: 'MBBS', fields: {} }).degree, 'Bachelor')
  assert.equal(recoverSicasDegree({ name: 'Ph.D. in Data Science', fields: {} }).degree, 'Doctorate')
  assert.equal(recoverSicasDegree({ name: 'Pre-Med Foundation', fields: {} }), null)
  assert.equal(recoverSicasDegree({ name: 'Bed Studies', fields: {} }), null)
  assert.equal(recoverSicasDegree({ name: 'Preparatory Engineering', fields: {} }), null)
  // Statement negation & alternative degree rejection
  assert.equal(recoverSicasDegree({ name: 'Law', fields: { description: "Applicants may be awarded a Bachelor's degree or Master's degree." } }), null)
  assert.equal(recoverSicasDegree({ name: 'Law', fields: { description: "Students cannot be awarded a Bachelor's degree." } }), null)
  // Plural prerequisite holders/graduates
  assert.equal(recoverSicasDegree({ name: 'AI', fields: { requirements: "Bachelor's degree holders with HSK 4.", duration: '2 Years' } }).degree, 'Master')
  assert.equal(recoverSicasDegree({ name: 'AI', fields: { requirements: "Master's degree holders may apply.", duration: '4 Years' } }).degree, 'Doctorate')
  assert.equal(recoverSicasDegree({ name: 'AI', fields: { requirements: 'High school graduates may apply.', duration: '4 Years' } }).degree, 'Bachelor')
  // Unrecoverable stays null
  assert.equal(recoverSicasDegree({ name: 'Economics', fields: { requirements: 'With age 18 through 35.', duration: '4 Years', description: 'updating......' } }), null)
})

test('parseSicasListing binds sicas-<id> and fieldEvidence.degree for degreeId 1..4', () => {
  const html = '<div class="item"><div class="detail"><div class="top"><div class="name"><a href="/School/58/U/55/P">Clinical Medicine</a></div></div></div></div>'
  for (const [degreeId, expected] of [['1', 'Non-Degree'], ['2', 'Bachelor'], ['3', 'Master'], ['4', 'Doctorate']]) {
    const listingUrl = `https://www.sicas.com.cn/Search/List?degreeId=${degreeId}&page=2`
    const rows = parseSicasListing(html, {
      sourceUrl: listingUrl,
      fetchedAt: '2026-12-01T00:00:00Z',
      rawSha256: 'b'.repeat(64),
    })
    assert.equal(rows.length, 1)
    assert.equal(rows[0].id, 'sicas-55')
    assert.equal(rows[0].degree, expected)
    assert.equal(rows[0].fieldEvidence.degree.selector, '.item .detail .top .name > a')
    assert.equal(rows[0].fieldEvidence.degree.sourceUrl, listingUrl)
    assert.equal(rows[0].fieldEvidence.degree.evidenceHash, 'b'.repeat(64))
    assert.ok(rows[0].fieldEvidence.degree.text.includes(expected))
  }
})

test('collector skips withdrawn blacklist, avoids infinite unchanged degree rechecks, handles non-plain-text robots, and hydrates via listing', async () => {
  const clock = clockFixture()
  const withdrawn = { ...source(352, 27165), name: 'Test 123' }
  const cleanHtml = page('Finance', 'Example University')
  const cleanHash = sourceHash(cleanHtml)
  const capturedNoDegree = {
    ...source(58, 55),
    name: 'Finance',
    schoolName: 'Example University',
    status: 'extracted',
    fetchedAt: '2026-11-01T00:00:00Z',
    evidenceHash: cleanHash,
    fields: { duration: '4 Years', tuition: '￥ 9800 CNY/per year' },
    fieldEvidence: {
      duration: { text: 'The Finance at Example University is a 4 Years long program for international students, taught in Chinese.', selector: '.sc-info .sc-des' },
      tuition: { text: 'Tuition Fee ￥ 9800 CNY/per year', selector: '.sidebar-detail > .item:nth-child(4) > .des' },
    },
  }

  // Non-plain-text 200 HTML /robots.txt triggers escalating robots_unavailable without detail requests
  const robotsHtmlResult = await collectSicasBatch({
    sources: [source(1, 11)],
    ...clock,
    fetcher: async () => new Response('<html><body>Error</body></html>', { status: 200, headers: { 'content-type': 'text/html' } }),
  })
  assert.equal(robotsHtmlResult.summary.robotsUnavailable, true)
  assert.equal(robotsHtmlResult.summary.attempted, 0)
  assert.equal(robotsHtmlResult.state.hosts['www.sicas.com.cn'].reason, 'robots_unavailable')

  // Blacklisted withdrawn record is never fetched; unchanged evidenceHash backs off after second check
  const fetchedUrls = []
  const fetcher = async url => {
    fetchedUrls.push(url)
    if (url.endsWith('/robots.txt')) return new Response(null, { status: 404 })
    if (url.includes('/Search/List?degreeId=2')) {
      return new Response('<div class="item"><div class="detail"><div class="top"><div class="name"><a href="/School/58/Slug/55/Slug">Finance</a></div></div></div></div>', { status: 200 })
    }
    return new Response(cleanHtml, { status: 200 })
  }

  const run1 = await collectSicasBatch({ sources: [withdrawn, capturedNoDegree], limit: 5, ...clock, fetcher })
  assert.equal(run1.summary.withdrawnSkipped, 1)
  assert.ok(!fetchedUrls.some(u => u.includes('27165')))
  assert.equal(run1.summary.captured, 1)
  // First check records checked_hashes and schedules +14d
  assert.equal(run1.state.fieldBackfill.degree.checked_hashes['sicas-55'], cleanHash)

  clock.advance(15 * 86400000)
  const run2 = await collectSicasBatch({ sources: [capturedNoDegree], state: run1.state, limit: 5, ...clock, fetcher })
  assert.equal(run2.summary.captured, 1)
  assert.equal(run2.summary.unchangedRechecks, 1)
  assert.equal(run2.state.fieldBackfill.degree.unchanged_degree_missing['sicas-55'], cleanHash)

  // Third run 15 days later must NOT re-queue unchanged evidenceHash
  clock.advance(15 * 86400000)
  const run3 = await collectSicasBatch({ sources: [capturedNoDegree], state: run2.state, limit: 5, ...clock, fetcher })
  assert.equal(run3.summary.attempted, 0)

  // Listing hydration restores degree + fieldEvidence.degree
  const hydrated = await collectSicasBatch({
    sources: [capturedNoDegree],
    state: run3.state,
    limit: 5,
    listingHydration: true,
    listingPages: ['https://www.sicas.com.cn/Search/List?degreeId=2&page=1'],
    ...clock,
    fetcher,
  })
  assert.equal(hydrated.summary.listingHydrated, 1)
  assert.equal(hydrated.records[0].fields.degree, 'Bachelor')
  assert.ok(hydrated.records[0].fieldEvidence.degree.text.includes('Bachelor'))
})

test('listingHydration caps records at limit and updates same-batch worker records in place without stale duplicates', async () => {
  const clock = clockFixture()
  const baseHtml = page('Finance', 'Example University')
  const baseHash = sourceHash(baseHtml)
  const makeCaptured = id => ({
    ...source(58, id),
    name: `Finance ${id}`,
    schoolName: 'Example University',
    status: 'extracted',
    fetchedAt: '2026-11-01T00:00:00Z',
    evidenceHash: baseHash,
    fields: { duration: '4 Years' },
    fieldEvidence: { duration: { text: 'The Finance at Example University is a 4 Years long program for international students, taught in Chinese.', selector: '.sc-info .sc-des' } },
  })
  const manyListingHtml = [55, 56, 57, 58].map(id => `<div class="item"><div class="detail"><div class="top"><div class="name"><a href="/School/58/S/${id}/P">Finance ${id}</a></div></div></div></div>`).join('')

  // 1) Limit enforcement: limit=2 (1 robots + 1 listing) must never return > 2 records even if 4 match
  const capped = await collectSicasBatch({
    sources: [55, 56, 57, 58].map(makeCaptured),
    state: {
      outcomes: Object.fromEntries([55, 56, 57, 58].map(id => [`sicas-${id}`, { status: 'captured', nextAttemptAt: '2027-01-01T00:00:00Z' }])),
      fieldBackfill: { degree: { explicit_degree_missing: Object.fromEntries([55, 56, 57, 58].map(id => [`sicas-${id}`, Date.parse('2027-01-01T00:00:00Z')])) } },
    },
    limit: 2,
    listingHydration: true,
    listingPages: ['https://www.sicas.com.cn/Search/List?degreeId=2&page=1'],
    ...clock,
    fetcher: async url => url.endsWith('/robots.txt')
      ? new Response(null, { status: 404 })
      : new Response(manyListingHtml, { status: 200 }),
  })
  assert.ok(capped.records.length <= 2)

  // 2) Same-batch worker() + listingHydration updates pushed T_new record in place without pushing duplicate T_old
  const freshWorkerSource = { ...source(58, 55), status: 'link_only', fields: {} }
  const sameBatch = await collectSicasBatch({
    sources: [freshWorkerSource],
    limit: 4,
    listingHydration: true,
    listingPages: ['https://www.sicas.com.cn/Search/List?degreeId=2&page=1'],
    ...clock,
    fetcher: async url => {
      if (url.endsWith('/robots.txt')) return new Response(null, { status: 404 })
      if (url.includes('/Search/List')) return new Response(manyListingHtml, { status: 200 })
      return new Response(baseHtml, { status: 200 })
    },
  })
  assert.equal(sameBatch.records.length, 1)
  assert.equal(sameBatch.records[0].id, 'sicas-55')
  assert.equal(sameBatch.records[0].fields.degree, 'Bachelor')
  assert.equal(sameBatch.records[0].fetchedAt, sameBatch.state.outcomes['sicas-55'].fetchedAt)
})

test('collector archives HTTP 200 detail HTML as gzip when RUNNER_TEMP and SICAS_RAW_DIR are set', async () => {
  const clock = clockFixture()
  const runnerTemp = mkdtempSync(join(tmpdir(), 'sic-sicas-raw-'))
  const rawDir = join(runnerTemp, 'raw')
  const html = page('Finance', 'Example University')
  try {
    const result = await collectSicasBatch({
      sources: [source(58, 55)],
      limit: 2,
      environment: { RUNNER_TEMP: runnerTemp, SICAS_RAW_DIR: rawDir },
      ...clock,
      fetcher: async url => new Response(url.endsWith('/robots.txt') ? null : html, { status: url.endsWith('/robots.txt') ? 404 : 200 }),
    })
    assert.equal(result.summary.captured, 1)
    const gzPath = join(rawDir, `${sourceHash(html)}.html.gz`)
    assert.equal(existsSync(gzPath), true)
    assert.equal(gunzipSync(readFileSync(gzPath)).toString('utf8'), html)
  } finally {
    rmSync(runnerTemp, { recursive: true, force: true })
  }
})

test('parseDurationYears returns upper bound for duration ranges and handles foundation/preparatory titles safely', () => {
  assert.equal(parseDurationYears('1 - 4 Years'), 4)
  assert.equal(parseDurationYears('2-4 Years'), 4)
  assert.equal(parseDurationYears('1 to 4 Years'), 4)
  assert.equal(parseDurationYears('1 year to 4 years'), 4)
  assert.equal(parseDurationYears('6 - 12 Months'), 1)
  assert.equal(parseDurationYears('12-24 Months'), 2)
  assert.equal(parseDurationYears('1 - 2 Semesters'), 1)
  assert.equal(parseDurationYears('4-8 Semesters'), 4)
  assert.equal(parseDurationYears('2 - 4 Weeks'), 4 / 52)
  assert.equal(parseDurationYears('N/A'), null)

  for (const title of [
    'Preparatory Course for Bachelor Programs',
    "Preparatory Classes and Bachelor's Programs",
    'Foundation Program for Bachelor of Engineering',
    'Pre-Master Program',
    'Pre-Med Foundation',
    'Pre-University Program',
    'Bridging Program for Master Studies',
  ]) {
    assert.equal(extractNameKeyword(title), null)
  }

  assert.equal(recoverSicasDegree({
    name: "Preparatory Classes and Bachelor's Programs",
    fields: { duration: '1 - 4 Years', requirements: 'Senior high school graduate.' },
  }), null)
  assert.equal(recoverSicasDegree({
    name: 'Preparatory Course for Bachelor Programs',
    fields: { duration: '1 - 4 Years', requirements: 'High school graduate' },
  }), null)
  assert.equal(recoverSicasDegree({
    name: 'Foundation Program for Bachelor of Engineering',
    fields: { duration: '4 Years', requirements: 'High school diploma' },
  }), null)
  assert.equal(recoverSicasDegree({
    name: 'Pre-Master Program',
    fields: { duration: '1.5 Years', requirements: "Applicants must hold a Bachelor's degree." },
  }), null)

  const preMasterShort = recoverSicasDegree({
    name: 'Pre-Master Program',
    fields: { duration: '1 Year', requirements: "Applicants must hold a Bachelor's degree." },
  })
  assert.equal(preMasterShort?.degree, 'Non-Degree')

  const foundationShort = recoverSicasDegree({
    name: 'Foundation Program',
    fields: { duration: '1 Year', requirements: 'Senior high school graduate', description: 'This program is a Bachelor program.' },
  })
  assert.equal(foundationShort?.degree, 'Non-Degree')

  const prepShort = recoverSicasDegree({
    name: 'Preparatory Course for Bachelor Programs',
    fields: { duration: '1 Year', description: 'This program is a Bachelor program.' },
  })
  assert.equal(prepShort?.degree, 'Non-Degree')
})
