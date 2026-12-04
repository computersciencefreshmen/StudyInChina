import assert from 'node:assert/strict'
import test from 'node:test'
import { normalizePlanQuota, quotaAdmission } from '../src/quota'
import { readQuotaProvider } from '../src/admission'
import { makeEnv } from './fixture'

const now = Date.parse('2026-12-03T16:00:00Z'), hour = 3600000
const row = (model: string, patch: Record<string, unknown> = {}) => ({ model_name: model,
  current_interval_status: 1, current_interval_remaining_percent: 99, start_time: now - hour, end_time: now + 4 * hour,
  current_weekly_status: 3, ...patch })
const payload = (...rows: unknown[]) => ({ base_resp: { status_code: 0 }, model_remains: rows })

test('the verified legacy Token Plan account shape remains compatible with M4 without inventing weekly quota', () => {
  const value = normalizePlanQuota(payload(row('general'), { model_name: 'unrelated-non-M-model' }), now)
  assert.ok(value); assert.equal(value.fiveHourRemaining, 99); assert.equal(value.weeklyUnlimited, true)
  assert.equal(value.weeklyRemaining, null); assert.equal(value.weeklyStart, null); assert.equal(value.weeklyReset, null)
  assert.equal(quotaAdmission(value, 'maintenance', false, false, now).allow, true)
  assert.equal(normalizePlanQuota(payload(row('general')), now, { model: 'MiniMax-M4', requireModelRow: true }), null)
})

test('an explicit M4 bucket overrides a more generous legacy general bucket', () => {
  const value = normalizePlanQuota(payload(row('general'), row('MiniMax-M4', { current_interval_remaining_percent: 4 })), now)
  assert.ok(value); assert.equal(value.fiveHourRemaining, 4)
  assert.equal(quotaAdmission(value, 'expansion', false, false, now).allow, false)
})

for (const rows of [
  [row('MiniMax-M4'), row('MiniMax-M4')],
  [row('MiniMax-M4', { current_interval_remaining_percent: '99' })],
  [row('MiniMax-M4', { end_time: now - 1 })],
  [row('MiniMax-M4', { current_weekly_status: undefined })],
]) test('invalid or duplicate explicit M4 rows cannot silently fall back to general: ' + JSON.stringify(rows), () => {
  assert.equal(normalizePlanQuota(payload(row('general'), ...rows), now), null)
})

for (const rows of [
  [row('general'), row('general')],
  [{ model_name: 'MiniMax-M3' }],
  [],
  [row('MiniMax-M4', { current_interval_status: 3, current_interval_total_count: 0,
    current_interval_remaining_percent: undefined, start_time: undefined, end_time: undefined,
    current_weekly_status: 1, current_weekly_remaining_percent: 90, weekly_start_time: now - 24 * hour, weekly_end_time: now + 6 * 24 * hour })],
]) test('absent compatible applicable windows hold without invented five-hour data: ' + JSON.stringify(rows), () => {
  assert.equal(normalizePlanQuota(payload(...rows), now), null)
  assert.equal(quotaAdmission(null, 'maintenance', false, false, now).allow, false)
})

test('M4 preserves the five-percent stop and finite urgent-maintenance reservation', () => {
  for (const percent of [0, 5]) {
    const value = normalizePlanQuota(payload(row('general', { current_interval_remaining_percent: percent })), now)
    assert.equal(quotaAdmission(value, 'expansion', false, false, now).allow, false)
  }
  const value = normalizePlanQuota(payload(row('MiniMax-M4', { current_interval_remaining_percent: 15 })), now)
  assert.equal(quotaAdmission(value, 'expansion', true, false, now).code, 'maintenance_quota_reserved')
  assert.equal(quotaAdmission(value, 'maintenance', true, false, now).allow, true)
})

test('old configured model names cannot start new quota/provider work after the M4 cutover', async () => {
  const f = makeEnv()
  try {
    let calls = 0
    for (const model of ['MiniMax-M3', 'MiniMax-M3.1-Flash', '', 'unknown']) {
      const result = await readQuotaProvider({ ...f.env, MINIMAX_MODEL: model }, async () => { calls++; throw Error('unexpected network') })
      assert.equal(result.transport.reason, 'unsupported_model')
    }
    assert.equal(calls, 0)
  } finally { f.db.sqlite.close() }
})
