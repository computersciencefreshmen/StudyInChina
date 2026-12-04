import assert from 'node:assert/strict'
import test from 'node:test'
import { seed, setControls } from '../src/repository'
import { canonical, digest, gateRequest } from '../src/util'
import { providerBody, FLASH_MODEL } from '../src/flash-canary'
import { isM4Configured, m4Audit, m4ProviderBody, M4_MODEL, M4_MAX_TOKENS } from '../src/model-profile'
import { validateMigratedRequest } from '../src/legacy-offline-state'
import type { ModelRequest } from '../src/types'
import { makeEnv, quotaResponse, seedInput, TEST_GUARDS } from './fixture'

async function fixture() {
  const calls: Array<{ url: string; body: string }> = [], mode = { model: M4_MODEL as string | undefined, lost: false }
  const f = makeEnv(async (url, init) => {
    calls.push({ url: String(url), body: String(init?.body ?? '') })
    if (String(url).includes('token_plan')) return quotaResponse()
    if (mode.lost) throw Error('mock sent request with lost reply')
    return Response.json({ ...(mode.model === undefined ? {} : { model: mode.model }),
      content: [{ type: 'text', text: '{"programs":[]}' }], stop_reason: 'end_turn', usage: { input_tokens: 3, output_tokens: 5 } })
  })
  await seed(f.env, seedInput())
  await setControls(f.env, { expectedRevision: 0, legacyGuardSha256: TEST_GUARDS, enabled: true, modelsEnabled: true, canaryUniversityIds: ['uni-000'] })
  f.db.sqlite.prepare('UPDATE maintenance_sources SET raw_sha256=?,canonical_sha256=?').run('d'.repeat(64), 'e'.repeat(64))
  const input: ModelRequest = { reservationKey: await digest('m4 migration request'), sourceId: await digest('https://test.edu.cn/catalog'),
    universityIds: ['uni-000'], snapshotSha256: 'd'.repeat(64), pass: 'primary', payload: 'untrusted official facts only', lane: 'maintenance', recordIds: [] }
  return { ...f, calls, mode, input, run: () => gateRequest(f.env, '/model/run', input) }
}

for (const pass of ['primary', 'independent-review'] as const) test('new ' + pass + ' sends only M4 adaptive low and preserves real model identity', async () => {
  const f = await fixture()
  try {
    f.input.pass = pass
    const response = await f.run(), result = await response.json()
    assert.equal(response.status, 200, JSON.stringify(result))
    const sent = f.calls.filter(v => v.body)
    assert.equal(sent.length, 1)
    const wire = JSON.parse(sent[0].body)
    assert.equal(wire.model, M4_MODEL); assert.equal(wire.max_tokens, M4_MAX_TOKENS)
    assert.deepEqual(wire.thinking, { type: 'adaptive' }); assert.deepEqual(wire.output_config, { effort: 'low' })
    assert.equal(wire.temperature, undefined)
    assert.equal(result.modelProfile.version, 2)
    assert.equal(result.modelProfile.providerRequestSha256, await digest(sent[0].body))
    assert.equal(result.modelProfile.responseModel, M4_MODEL)
    const row = f.db.sqlite.prepare('SELECT model,status,output_key FROM maintenance_model_attempts').get()!
    assert.equal(row.model, M4_MODEL); assert.equal(row.status, 'completed')
    const artifact = JSON.parse(await (await f.bucket.get(String(row.output_key)))!.text())
    assert.equal(artifact.model, M4_MODEL); assert.equal(artifact.modelProfile.version, 2)
    for (const bytes of f.bucket.objects.values()) {
      const text = new TextDecoder().decode(bytes)
      assert.equal(text.includes(f.env.MINIMAX_SUBSCRIPTION_KEY!), false)
      assert.equal(text.includes(f.env.MAINTENANCE_ADMIN_TOKEN!), false)
    }
  } finally { f.db.sqlite.close() }
})

test('old completed output stays unchanged without new quota/provider work or a fabricated M4 profile', async () => {
  const f = await fixture()
  try {
    const result = { attemptId: 'old-m3-completed', output: { programs: [] }, artifactKey: 'immutable-m3-output', artifactSha256: 'f'.repeat(64), reused: false }
    const before = { state: 'completed', attemptId: result.attemptId, requestSha256: await digest(f.input.payload), result }
    await f.storage.put('request:' + f.input.reservationKey, before)
    const response = await f.run(), value = await response.json()
    assert.equal(response.status, 200); assert.equal(value.reused, true)
    assert.equal(value.artifactKey, result.artifactKey); assert.equal(value.modelProfile, undefined)
    assert.deepEqual(await f.storage.get('request:' + f.input.reservationKey), before)
    assert.equal(f.calls.length, 0)
  } finally { f.db.sqlite.close() }
})

for (const state of ['unknown', 'send_started', 'known_failed'] as const) test('historical ' + state + ' is never rekeyed or replayed by M4', async () => {
  const f = await fixture()
  try {
    const before = { state, attemptId: 'historical-' + state, requestSha256: await digest(f.input.payload), retryable: false }
    await f.storage.put('request:' + f.input.reservationKey, before)
    assert.equal((await (await f.run()).json()).error, 'prior_model_outcome_requires_review')
    assert.deepEqual(await f.storage.get('request:' + f.input.reservationKey), before)
    assert.equal(f.calls.length, 0)
    assert.equal(f.db.sqlite.prepare('SELECT COUNT(*) n FROM maintenance_model_attempts').get()!.n, 0)
  } finally { f.db.sqlite.close() }
})

for (const legacyProfile of [undefined, { version: 1, model: FLASH_MODEL, thinking: { type: 'adaptive' }, effort: 'low', maxTokens: 8192,
  profileSha256: '1'.repeat(64), providerRequestSha256: '2'.repeat(64), canaryId: 'old-flash', canaryManifestSha256: '3'.repeat(64) }]) {
  test('retryable historical failure cannot change its original model/profile', async () => {
    const f = await fixture()
    try {
      const before = { state: 'known_failed', attemptId: 'old-retryable', requestSha256: await digest(f.input.payload), retryable: true,
        notBefore: 0, ...(legacyProfile ? { modelProfile: legacyProfile } : {}) }
      await f.storage.put('request:' + f.input.reservationKey, before)
      assert.equal((await (await f.run()).json()).error, 'reservation_model_profile_conflict')
      assert.deepEqual(await f.storage.get('request:' + f.input.reservationKey), before)
      assert.equal(f.calls.length, 0)
    } finally { f.db.sqlite.close() }
  })
}

for (const flag of ['', '{}', '{"version":1,"id":"old-trial"}']) test('legacy Flash flag cannot override M4: ' + JSON.stringify(flag), async () => {
  const f = await fixture()
  try {
    f.env.MINIMAX_FLASH_CANARY = flag
    assert.equal(isM4Configured(f.env), false)
    assert.equal((await (await f.run()).json()).error, 'subscription_configuration_invalid')
    assert.equal(f.calls.length, 0)
    assert.equal(f.storage.values.has('request:' + f.input.reservationKey), false)
    await assert.rejects(() => setControls(f.env, { expectedRevision: 1, legacyGuardSha256: TEST_GUARDS,
      enabled: true, modelsEnabled: true, canaryUniversityIds: ['uni-000'] }), /subscription_model_configuration_unavailable/)
  } finally { f.db.sqlite.close() }
})

for (const reported of [undefined, 'MiniMax-M3', FLASH_MODEL]) test('unconfirmed provider model ' + String(reported) + ' stays unknown', async () => {
  const f = await fixture()
  try {
    f.mode.model = reported
    assert.equal((await (await f.run()).json()).error, 'model_outcome_unknown')
    assert.equal((await f.storage.get<{ state: string }>('request:' + f.input.reservationKey))?.state, 'unknown')
    const count = f.calls.length
    assert.equal((await (await f.run()).json()).error, 'prior_model_outcome_requires_review')
    assert.equal(f.calls.length, count)
    assert.equal(f.db.sqlite.prepare('SELECT model,status FROM maintenance_model_attempts').get()!.model, M4_MODEL)
  } finally { f.db.sqlite.close() }
})

test('lost M4 transport remains permanently unknown', async () => {
  const f = await fixture()
  try {
    f.mode.lost = true
    assert.equal((await (await f.run()).json()).error, 'model_outcome_unknown')
    const before = canonical(await f.storage.get('request:' + f.input.reservationKey)), count = f.calls.length
    await f.run()
    assert.equal(canonical(await f.storage.get('request:' + f.input.reservationKey)), before); assert.equal(f.calls.length, count)
  } finally { f.db.sqlite.close() }
})

test('old M3/Flash wire builders retain historical bytes and cannot be selected by the M4 sender', () => {
  assert.deepEqual(providerBody('legacy', false), { model: 'MiniMax-M3', max_tokens: 8192, temperature: 0, thinking: { type: 'disabled' },
    system: m4ProviderBody('legacy').system, messages: [{ role: 'user', content: 'legacy' }] })
  const old = providerBody('legacy', true)
  assert.equal(old.model, FLASH_MODEL); assert.equal(old.max_tokens, 8192)
  assert.deepEqual(old.output_config, { effort: 'low' }); assert.notDeepEqual(old, m4ProviderBody('legacy'))
})

test('M4 v2 audit states round-trip through migration without rewriting legacy v1 or inventing a model', async () => {
  const audit = await m4Audit(JSON.stringify(m4ProviderBody('migration')))
  for (const state of ['unknown', 'known_failed', 'send_started', 'completed']) {
    const value = { state, attemptId: 'm4-' + state, requestSha256: 'a'.repeat(64), modelProfile: audit }
    const before = canonical(value); validateMigratedRequest(value, true); assert.equal(canonical(value), before)
  }
  const value = { state: 'completed', attemptId: 'm4-completed', requestSha256: 'a'.repeat(64), modelProfile: { ...audit, responseModel: M4_MODEL },
    result: { attemptId: 'm4-completed', output: {}, artifactKey: 'key', artifactSha256: 'b'.repeat(64), reused: false, modelProfile: { ...audit, responseModel: M4_MODEL } } }
  validateMigratedRequest(value, true)
  for (const changed of [{ model: 'MiniMax-M3' }, { thinking: { type: 'disabled' } }, { maxTokens: 8192 }, { responseModel: FLASH_MODEL }, { extra: 'untrusted' }]) {
    assert.throws(() => validateMigratedRequest({ ...value, modelProfile: { ...audit, ...changed } }, true), /legacy_offline_state_invalid/)
  }
})
