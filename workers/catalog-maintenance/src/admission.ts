import { readBoundedBody } from '../../ingestion/src/body'
import { normalizePlanQuota, quotaAdmission } from './quota'
export { normalizePlanQuota, quotaAdmission, type PlanQuota } from './quota'
import type { PlanQuota } from './quota'
import { control } from './repository'
import { isDailyD1QuotaError } from './backend-errors'
import { nativeReconciliationGate } from './native-reconciliation-guard'
import { hasUrgentMaintenance } from './admission-priority'
import { claimFlashCanary, FlashCanaryError, prepareFlashCanary, type FlashEnrollment } from './flash-canary'
import { isM4Configured, M4_MODEL, m4Audit, m4ProviderBody, type M4Audit, type ModelAudit } from './model-profile'
import { assertModelStateBusinessOpen, assertModelStateCleanupOpen, handleModelStateMigration, ModelStateMigrationError } from './model-state-migration'
import { readBackgroundBudgetGate, BACKGROUND_BUDGET_RETRY_SECONDS } from '../../shared/background-budget'
import { noReplayReason } from './reviewed-terminal-quarantine'
import { legacyModelNoReplayReason } from './legacy-model-guards'
import { archiveModelResponse, ModelResponseEvidenceError } from './model-response-evidence'
import { prepareRuntimeModelGuards, registerRuntimeModelGuards, runtimeModelNoReplayReason } from './runtime-model-guards'
import { MaintenanceError } from './types'
import type { LegacyOfflineFence } from './legacy-offline-state'
import type { DurableState, MaintenanceEnv, ModelRequest, ModelResult } from './types'
import { authorized, canonical, digest, HASH, json, nowIso, record, requestJson } from './util'

type Permit = { token: string; host?: string; lane?: string; expiresAt: number; kind?: 'handoff'|'export';batchId?:string;manifestSha256?:string }
type GateState = { fetches: Permit[]; models: Permit[]; nextHost: Record<string,number>; successes: number; cooldownUntil: number;modelLimit:number;flashCanary?:FlashEnrollment;offlineFence?:LegacyOfflineFence }
type Reservation = { state: 'send_started'|'completed'|'unknown'|'known_failed'; attemptId: string; requestSha256: string; result?: ModelResult;retryable?:boolean;notBefore?:number;attemptCount?:number;modelProfile?:ModelAudit }
const initial = (): GateState => ({fetches:[],models:[],nextHost:{},successes:0,cooldownUntil:0,modelLimit:2})
/** Configuration is an upper bound, never a reset of the durable health ramp.
 * Exact decimal integers avoid malformed values silently raising the ceiling. */
export const modelConcurrencyLimit = (env: Pick<MaintenanceEnv,'MODEL_CONCURRENCY'>): number =>
  /^(?:[1-9]|1[0-6])$/.test(env.MODEL_CONCURRENCY??'') ? Number(env.MODEL_CONCURRENCY) : 4
const healthyModelLimit = (value: number | undefined): number =>
  typeof value==='number'&&Number.isSafeInteger(value)&&value>=1 ? Math.min(16,value) : 2
const offlineFenced = (state: GateState | undefined) => state !== undefined && Object.hasOwn(state, 'offlineFence')
const ENDPOINTS=new Set(['https://api.minimaxi.com/anthropic','https://api.minimax.cn/anthropic','https://api.minimax.io/anthropic'])

export type QuotaTransport = { state: 'configuration_invalid'|'http_error'|'response_rejected'|'unreadable_response'|'network_unavailable'|'received'; httpStatus: number|null;
  reason: 'unsupported_base'|'missing_subscription_key'|'unsupported_model'|'provider_http_error'|'redirect_or_url_mismatch'|'invalid_or_oversized_json'|'provider_transport_failed'|null }
export async function readQuotaProvider(env:MaintenanceEnv,fetcher:typeof fetch=fetch):Promise<{payload:unknown|null;transport:QuotaTransport}> {
  const base=env.MINIMAX_ANTHROPIC_BASE??'https://api.minimax.cn/anthropic'
  const invalidReason=!ENDPOINTS.has(base)?'unsupported_base':!env.MINIMAX_SUBSCRIPTION_KEY?'missing_subscription_key':!isM4Configured(env)?'unsupported_model':null
  if(invalidReason)return{payload:null,transport:{state:'configuration_invalid',httpStatus:null,reason:invalidReason}}
  // Match MiniMax's official CLI regional API origins. Never follow redirects
  // carrying the subscription credential to a website or an unexpected host.
  // https://github.com/MiniMax-AI/cli/blob/main/src/config/schema.ts
  // https://github.com/MiniMax-AI/cli/blob/main/src/client/endpoints.ts
  const endpoint=new URL(base).hostname==='api.minimax.io'?'https://api.minimax.io/v1/token_plan/remains':'https://api.minimax.cn/v1/token_plan/remains'
  const signal=AbortSignal.timeout(20000)
  try {
    // Workers rejects redirect:'error' before sending. Manual mode plus this
    // explicit rejection preserves the credential boundary in its real runtime.
    // https://developers.cloudflare.com/workers/runtime-apis/request/
    const response=await fetcher(endpoint,{method:'GET',redirect:'manual',cache:'no-store',headers:{authorization:`Bearer ${env.MINIMAX_SUBSCRIPTION_KEY}`,accept:'application/json','content-type':'application/json'},signal})
    if(response.status>=300&&response.status<400||response.redirected||(response.url&&response.url!==endpoint))return{payload:null,transport:{state:'response_rejected',httpStatus:response.status,reason:'redirect_or_url_mismatch'}}
    if(!response.ok)return{payload:null,transport:{state:'http_error',httpStatus:response.status,reason:'provider_http_error'}}
    try{return{payload:JSON.parse(new TextDecoder().decode(await readBoundedBody(response,128*1024,signal))) as unknown,transport:{state:'received',httpStatus:response.status,reason:null}}}
    catch{return{payload:null,transport:{state:'unreadable_response',httpStatus:response.status,reason:'invalid_or_oversized_json'}}}
  } catch { return{payload:null,transport:{state:'network_unavailable',httpStatus:null,reason:'provider_transport_failed'}} }
}
export async function fetchPlanQuotaPayload(env:MaintenanceEnv,fetcher:typeof fetch=fetch):Promise<unknown|null> {
  return (await readQuotaProvider(env,fetcher)).payload
}
export async function fetchPlanQuota(env:MaintenanceEnv,fetcher:typeof fetch=fetch):Promise<PlanQuota|null> {
  return normalizePlanQuota(await fetchPlanQuotaPayload(env,fetcher),Date.now(),{model:M4_MODEL,requireModelRow:false})
}
function modelRequest(value:unknown):ModelRequest {
  const raw=record(value)
  if(!raw||!HASH.test(String(raw.reservationKey))||!HASH.test(String(raw.sourceId))||!HASH.test(String(raw.snapshotSha256))||!['primary','independent-review'].includes(String(raw.pass))||!['maintenance','expansion'].includes(String(raw.lane))||typeof raw.payload!=='string'||raw.payload.length>200000||!Array.isArray(raw.universityIds)||!raw.universityIds.length||raw.universityIds.length>295||raw.universityIds.some(id=>typeof id!=='string')||raw.recordIds!==undefined&&(!Array.isArray(raw.recordIds)||raw.recordIds.some(id=>typeof id!=='string'))) throw new Error('invalid_model_request')
  return raw as unknown as ModelRequest
}
export class ModelAdmission {
  private activeOperations = 0
  private runtimeGuardBusy = false
  constructor(private readonly state:DurableState,private readonly env:MaintenanceEnv,private readonly fetcher:typeof fetch=fetch) {}
  private async mutate<T>(fn:(state:GateState)=>T,newAdmission=false):Promise<T> {
    return this.state.storage.transaction(async txn=>{if(newAdmission)await assertModelStateBusinessOpen(txn,this.env);else await assertModelStateCleanupOpen(txn,this.env);const state=await txn.get<GateState>('gate')??initial(); const now=Date.now();if(!offlineFenced(state)){state.fetches=state.fetches.filter(p=>p.expiresAt>now);state.models=state.models.filter(p=>p.expiresAt>now);for(const [host,next]of Object.entries(state.nextHost))if(next<now-60000)delete state.nextHost[host]}const result=fn(state);await txn.put('gate',state);return result})
  }
  async fetch(request:Request):Promise<Response> {
    if(!authorized(request,this.env)) return json({ok:false,error:'unauthorized'},401)
    try {
      const path=new URL(request.url).pathname,raw=record(await requestJson(request,path.startsWith('/model-state-migration/')?12*1024*1024:1024*1024))
      if(!raw) return json({ok:false,error:'invalid_request'},400)
      if(this.runtimeGuardBusy)return json({ok:false,error:'model_capacity_runtime_guard_registration',retryAfter:30},429)
      if(path==='/runtime-model-guards/prepare'||path==='/runtime-model-guards/register'){
        if(this.activeOperations!==0)throw new MaintenanceError('runtime_model_guard_admission_not_idle')
        // Set synchronously before the first await. It covers quota/preflight work,
        // not merely the send permits recorded in durable storage.
        this.runtimeGuardBusy=true
        try{
          await assertModelStateBusinessOpen(this.state.storage,this.env)
          const handler=path.endsWith('/prepare')?prepareRuntimeModelGuards:registerRuntimeModelGuards
          return json(await handler(this.env,this.state.storage,raw,()=>this.activeOperations))
        }finally{this.runtimeGuardBusy=false}
      }
      if(path.startsWith('/model-state-migration/'))return await handleModelStateMigration(this.state.storage,this.env,path,raw,this.activeOperations,Date.now(),()=>this.activeOperations)
      // Count the whole asynchronous operation, including completion writes after
      // a provider response. A freeze stops new admissions but lets these drain.
      this.activeOperations++
      try {
      if(path!=='/fetch/release'&&path!=='/translation/settle'&&path!=='/status')await assertModelStateBusinessOpen(this.state.storage,this.env)
      if(path==='/translation/acquire') return await this.acquireTranslation(raw)
      if(path==='/translation/settle') return await this.settleTranslation(raw)
      if(path==='/fetch/acquire') {
        const host=String(raw.host??'')
        if(!/^[a-z0-9.-]{3,253}$/.test(host)||!host.includes('.')||host.includes('..')) return json({ok:false,error:'invalid_host'},400)
        if(offlineFenced(await this.state.storage.get<GateState>('gate')))return json({ok:false,error:'fetch_capacity_offline_fenced',retryAfter:300},429)
        const permit=await this.mutate(state=>{const now=Date.now();if(offlineFenced(state))return null;if(state.fetches.length>=8||state.fetches.some(p=>p.host===host)||(state.nextHost[host]??0)>now)return null;const next={token:crypto.randomUUID(),host,expiresAt:now+120000};state.fetches.push(next);return next},true)
        return permit?json({ok:true,token:permit.token}):json({ok:false,error:'fetch_capacity_or_host_cooldown',retryAfter:30},429)
      }
      if(path==='/fetch/release') {
        await this.mutate(state=>{const permit=state.fetches.find(p=>p.token===raw.token&&!p.kind);if(permit?.host)state.nextHost[permit.host]=Date.now()+5000;state.fetches=state.fetches.filter(p=>p.token!==raw.token||Boolean(p.kind))})
        return json({ok:true})
      }
      if(path==='/model/run') return await this.run(modelRequest(raw))
      if(path==='/status') { const gate=await this.state.storage.get<GateState>('gate')??initial();return json({ok:true,activeFetches:gate.fetches.filter(p=>p.expiresAt>Date.now()).length,activeModels:gate.models.filter(p=>p.expiresAt>Date.now()).length,healthyResponses:gate.successes,cooldownUntil:gate.cooldownUntil?nowIso(gate.cooldownUntil):null}) }
      return json({ok:false,error:'not_found'},404)
      } finally { this.activeOperations-- }
    } catch(error) {
      if(error instanceof MaintenanceError&&error.code.startsWith('runtime_model_guard_'))return json({ok:false,error:error.code},409)
      if(error instanceof FlashCanaryError)return json({ok:false,error:error.code},409)
      if(error instanceof ModelStateMigrationError)return json({ok:false,error:error.code},409)
      // A database quota failure before admission has not executed a model.
      // Preserve it as bounded waiting work instead of permanently holding it.
      if(isDailyD1QuotaError(error)){
        const next=new Date();next.setUTCHours(24,0,0,0)
        return json({ok:false,error:'quota_backend_wait',retryAfter:Math.max(60,Math.ceil((next.getTime()-Date.now())/1000))},429)
      }
      return json({ok:false,error:'invalid_or_unavailable_admission'},400)
    }
  }
  private async acquireTranslation(raw: Record<string, unknown>): Promise<Response> {
    const hash = raw.requestSha256
    if (typeof hash !== 'string' || !HASH.test(hash)) return json({ error: 'invalid_request' }, 400)
    const cfg = await control(this.env)
    const budget = await readBackgroundBudgetGate(this.env.SNAPSHOTS_BUCKET)
    if (!budget.allowed) return json({ error: 'budget_wait', retryAfter: BACKGROUND_BUDGET_RETRY_SECONDS }, 429)
    if (!cfg?.enabled || this.env.MAINTENANCE_ENABLED !== 'true') return json({ error: 'model_lane_disabled', retryAfter: 900 }, 429)
    if (this.env.TRANSLATION_ADMISSION_ENABLED !== 'true') return json({ error: 'translation_lane_disabled', retryAfter: 900 }, 429)
    if (offlineFenced(await this.state.storage.get<GateState>('gate'))) return json({ error: 'model_capacity_offline_fenced', retryAfter: 300 }, 429)
    const urgent = await hasUrgentMaintenance(this.env, cfg)
    const quota = quotaAdmission(await fetchPlanQuota(this.env, this.fetcher), 'expansion', urgent, false)
    if (!quota.allow) return json({ error: quota.code, retryAfter: quota.retryAfter }, 429)
    return await this.state.storage.transaction(async txn => {
      await assertModelStateBusinessOpen(txn, this.env)
      const key = `translation:${hash}`
      if (await txn.get(key)) return json({ error: 'translation_outcome_protected' }, 409)
      const gate = await txn.get<GateState>('gate') ?? initial(), now = Date.now()
      if (offlineFenced(gate)) return json({ error: 'model_capacity_offline_fenced', retryAfter: 300 }, 429)
      gate.models = gate.models.filter(p => p.expiresAt > now)
      const limit = quota.low ? 1 : Math.min(modelConcurrencyLimit(this.env), healthyModelLimit(gate.modelLimit))
      if (now < gate.cooldownUntil || gate.models.length >= limit ||
        (urgent && gate.models.filter(p => p.lane === 'expansion').length >= Math.max(1, limit - 1))) {
        return json({ error: 'model_capacity', retryAfter: Math.max(30, Math.ceil((gate.cooldownUntil - now) / 1000)) }, 429)
      }
      const permit = crypto.randomUUID()
      gate.models.push({ token: permit, lane: 'expansion', expiresAt: now + 120000 })
      await txn.put(key, permit)
      await txn.put('gate', gate)
      return json({ permit })
    })
  }

  private async settleTranslation(raw: Record<string, unknown>): Promise<Response> {
    if (typeof raw.requestSha256 !== 'string' || !HASH.test(raw.requestSha256) || typeof raw.permit !== 'string'
      || !['received', 'rate_limited', 'unknown', 'not_sent'].includes(String(raw.outcome))) return json({ error: 'invalid_request' }, 400)
    return this.state.storage.transaction(async txn => {
      await assertModelStateCleanupOpen(txn, this.env)
      const key = `translation:${raw.requestSha256}`
      if (await txn.get(key) !== raw.permit) return json({ error: 'reservation_mismatch' }, 409)
      const gate = await txn.get<GateState>('gate') ?? initial()
      if (offlineFenced(gate)) return json({ error: 'model_capacity_offline_fenced' }, 409)
      gate.models = gate.models.filter(p => p.token !== raw.permit)
      if (raw.outcome === 'rate_limited') {
        const seconds = typeof raw.retrySeconds === 'number' && Number.isFinite(raw.retrySeconds) ? raw.retrySeconds : 60
        gate.cooldownUntil = Math.max(gate.cooldownUntil, Date.now() + Math.max(60, Math.min(3600, seconds)) * 1000)
        gate.modelLimit = Math.max(1, Math.floor(healthyModelLimit(gate.modelLimit) / 2))
        gate.successes = 0
      }
      if (raw.outcome === 'unknown') await txn.put(key, 'unknown')
      else await txn.delete(key)
      await txn.put('gate', gate)
      return json({ settled: true })
    })
  }

  private async run(input:ModelRequest):Promise<Response> {
    if(offlineFenced(await this.state.storage.get<GateState>('gate')))return json({ok:false,error:'model_capacity_offline_fenced',retryAfter:300},429)
    const budget=await readBackgroundBudgetGate(this.env.SNAPSHOTS_BUCKET)
    if(!budget.allowed)return json({ok:false,error:'budget_wait',code:budget.code,retryAfter:BACKGROUND_BUDGET_RETRY_SECONDS},429)
    const cfg=await control(this.env)
    if(this.env.MAINTENANCE_ENABLED!=='true'||!cfg?.enabled||!cfg.models_enabled||!cfg.seed_complete||!HASH.test(cfg.legacy_guard_sha256)) return json({ok:false,error:'model_lane_disabled'},409)
    if(!(await nativeReconciliationGate(this.env)).ready)return json({ok:false,error:'native_head_reconciliation_required'},409)
    const base=this.env.MINIMAX_ANTHROPIC_BASE??'https://api.minimax.cn/anthropic'
    if(!ENDPOINTS.has(base)||!isM4Configured(this.env)||!this.env.MINIMAX_SUBSCRIPTION_KEY) return json({ok:false,error:'subscription_configuration_invalid'},409)
    const source=await this.env.PIPELINE_DB.prepare('SELECT source_id,raw_sha256,canonical_sha256,snapshot_key FROM maintenance_sources WHERE source_id=? AND enabled=1').bind(input.sourceId).first<{source_id:string;raw_sha256:string|null;canonical_sha256:string|null;snapshot_key:string|null}>()
    const schools=(await this.env.PIPELINE_DB.prepare('SELECT x.university_id FROM maintenance_source_schools x JOIN maintenance_schools u ON u.university_id=x.university_id WHERE x.source_id=? AND u.scope_sha256=(SELECT scope_sha256 FROM maintenance_control WHERE singleton=1)').bind(input.sourceId).all<{university_id:string}>()).results??[]
    if(!source||input.universityIds.some(id=>!schools.some(s=>s.university_id===id))) return json({ok:false,error:'model_scope_not_seeded'},409)
    if(source.raw_sha256&&source.raw_sha256!==input.snapshotSha256)return json({ok:false,error:'source_snapshot_superseded'},409)
    const runtimeReplay=await runtimeModelNoReplayReason(this.env,input)
    if(runtimeReplay)return json({ok:false,error:runtimeReplay,replayAllowed:false},409)
    const legacyReplay=await legacyModelNoReplayReason(this.env,input,source)
    if(legacyReplay==='legacy_model_replay_protected')return json({ok:false,error:legacyReplay,replayAllowed:false},409)
    const noReplay=await noReplayReason(this.env,input,source)
    if(noReplay)return json({ok:false,error:noReplay,replayAllowed:false},409)
    if(legacyReplay)return json({ok:false,error:legacyReplay,replayAllowed:false},409)
    const canary=JSON.parse(cfg.canary_json) as string[]
    if(canary.length&&input.universityIds.some(id=>!canary.includes(id)))return json({ok:false,error:'outside_canary_scope'},409)
    const guardedRecordIds=new Set(input.recordIds??[])
    if(guardedRecordIds.size>80)return json({ok:false,error:'record_scope_too_large'},409)
    if(guardedRecordIds.size){
      const targets=(await this.env.PIPELINE_DB.prepare(`SELECT target_json FROM maintenance_record_targets WHERE active=1 AND record_id IN(${[...guardedRecordIds].map(()=>'?').join(',')})`).bind(...guardedRecordIds).all<{target_json:string}>()).results??[]
      for(const target of targets){const value=record(JSON.parse(target.target_json));if(value?.entityType==='admission-cycle'){const parent=record(value.identity)?.programId;if(typeof parent!=='string'||!parent.trim())return json({ok:false,error:'record_parent_scope_unproven'},409);guardedRecordIds.add(parent)}}
    }
    // Apply the same conservative scope filters in SQL before fetching guards.
    // NULL school/record guards remain global; snapshot aliases still match
    // independently of source ID, and parent record IDs are already expanded.
    const guards=(await this.env.PIPELINE_DB.prepare(`SELECT * FROM maintenance_legacy_guards
      WHERE (university_id IS NULL OR university_id IN(SELECT value FROM json_each(?)))
        AND (snapshot_sha256 IS NULL OR snapshot_sha256=?)
        AND (source_id IS NULL OR source_id=? OR snapshot_sha256=?)
        AND (source_id IS NOT NULL OR record_id IS NULL OR record_id IN(SELECT value FROM json_each(?)))`)
      .bind(JSON.stringify(input.universityIds),input.snapshotSha256,input.sourceId,input.snapshotSha256,JSON.stringify([...guardedRecordIds])).all<{university_id:string|null;record_id:string|null;source_id:string|null;snapshot_sha256:string|null}>()).results??[]
    // A source-wide extraction can overlap a prior record-level request. The
    // exact old source/snapshot therefore stays reserved even when a new caller
    // omits record IDs. Hashless parent guards remain stronger across snapshots.
    if(guards.some(g=>(g.university_id===null||input.universityIds.includes(g.university_id))&&(!g.snapshot_sha256||g.snapshot_sha256===input.snapshotSha256)&&(g.source_id!==null||g.record_id===null||guardedRecordIds.has(g.record_id)))) return json({ok:false,error:'legacy_scope_stop_or_reservation'},409)
    const requestSha256=await digest(input.payload),key=`request:${input.reservationKey}`
    const prior=await this.state.storage.get<Reservation>(key)
    if(prior) {
      if(prior.requestSha256!==requestSha256) return json({ok:false,error:'reservation_content_conflict'},409)
      if(prior.state==='completed'&&prior.result) return json({ok:true,...prior.result,reused:true})
      if(prior.state!=='known_failed'||!prior.retryable)return json({ok:false,error:'prior_model_outcome_requires_review'},409)
    }
    // Existing Flash enrollments remain scope fences; no new Flash plan is sent.
    const flash=await prepareFlashCanary(this.state.storage,this.env,input)
    if(flash)return json({ok:false,error:'legacy_flash_configuration_conflict'},409)
    const wireBytes=JSON.stringify(m4ProviderBody(input.payload)),audit=await m4Audit(wireBytes),auditFields={modelProfile:audit}
    if(prior&&(prior.modelProfile?.profileSha256??null)!==audit.profileSha256)return json({ok:false,error:'reservation_model_profile_conflict'},409)
    if(prior&&(prior.notBefore??0)>Date.now())return json({ok:false,error:'model_http_429',retryAfter:Math.ceil(((prior.notBefore??0)-Date.now())/1000)},429)
    // Quota queries do not execute a model. Every admission refreshes the official
    // shared account windows; unrelated applications may consume the same plan.
    const quota=await fetchPlanQuota(this.env,this.fetcher)
    const urgent=await hasUrgentMaintenance(this.env,cfg)
    const admission=quotaAdmission(quota,input.lane,urgent,this.env.MINIMAX_CREDIT_FALLBACK_DISABLED==='true')
    if(!admission.allow) return json({ok:false,error:admission.code,retryAfter:admission.retryAfter},429)
    const token=crypto.randomUUID(),attemptId=crypto.randomUUID()
    const accepted=await this.state.storage.transaction(async txn=>{
      await assertModelStateBusinessOpen(txn,this.env)
      const current=await txn.get<Reservation>(key)
      if(current&&(current.state!=='known_failed'||!current.retryable||(current.notBefore??0)>Date.now()||current.requestSha256!==requestSha256))return false
      const gate=await txn.get<GateState>('gate')??initial(),now=Date.now();gate.models=gate.models.filter(p=>p.expiresAt>now)
      if(offlineFenced(gate))return false
      const target=admission.low?1:Math.min(modelConcurrencyLimit(this.env),healthyModelLimit(gate.modelLimit))
      const expansionLimit=urgent?Math.max(1,target-1):target
      if(gate.cooldownUntil>now||gate.models.length>=target||input.lane==='expansion'&&gate.models.filter(p=>p.lane==='expansion').length>=expansionLimit)return false
      // Registration is exclusive with this whole operation; recheck the permanent
      // registry at the final admission boundary as well as before preflight.
      if(await runtimeModelNoReplayReason(this.env,input))throw new MaintenanceError('runtime_model_guard_replay_protected')
      await claimFlashCanary(txn,gate,input,null,undefined,attemptId)
      gate.models.push({token,lane:input.lane,expiresAt:now+120000})
      await txn.put('gate',gate);await txn.put<Reservation>(key,{state:'send_started',attemptId,requestSha256,attemptCount:(current?.attemptCount??0)+1,...auditFields});return true
    })
    if(!accepted)return json({ok:false,error:'model_capacity_or_reserved',retryAfter:30},429)
    let sent=false,responseUsage:unknown=undefined
    try {
      await this.env.PIPELINE_DB.prepare("INSERT INTO maintenance_model_attempts(reservation_key,attempt_id,source_id,snapshot_sha256,pass,request_sha256,model,status,started_at,quota_json) VALUES(?,?,?,?,?,?,?,'send_started',?,?)").bind(input.reservationKey,attemptId,input.sourceId,input.snapshotSha256,input.pass,requestSha256,M4_MODEL,nowIso(),JSON.stringify(audit?{...quota,modelProfile:audit}:quota)).run()
      // The durable send_started reservation precedes the network request. A crash
      // or lost reply never authorizes a replay of this semantic request.
      const fresh=await control(this.env)
      if(!fresh?.models_enabled||!fresh.enabled||!(await nativeReconciliationGate(this.env)).ready) {
        await this.state.storage.put<Reservation>(key,{state:'known_failed',attemptId,requestSha256,retryable:true,notBefore:Date.now()+60000,attemptCount:(prior?.attemptCount??0)+1,...auditFields})
        await this.completeAttempt(input.reservationKey,attemptId,'known_failed','stopped_before_send')
        return json({ok:false,error:'model_waiting_control',retryAfter:60},429)
      }
      const signal=AbortSignal.timeout(90000)
      sent=true
      const endpoint=`${base}/v1/messages`
      // Native workerd fetch rejects a Durable Object as its `this` receiver.
      // Calling a local function preserves the global-fetch invocation shape.
      const fetcher=this.fetcher
      const response=await fetcher(endpoint,{method:'POST',redirect:'manual',signal,headers:{authorization:`Bearer ${this.env.MINIMAX_SUBSCRIPTION_KEY}`,'content-type':'application/json','anthropic-version':'2023-06-01'},body:wireBytes})
      // A sent request with an unexpected response stays protected by the
      // existing unknown-outcome reservation; it never authorizes a replay.
      if(response.status>=300&&response.status<400||response.redirected||(response.url&&response.url!==endpoint)){await response.body?.cancel().catch(()=>undefined);throw new Error('model_redirect_rejected')}
      // Save and read back the whole HTTP body before parsing model output.
      // Evidence failure still retains the sent reservation as unknown.
      const received=await archiveModelResponse(this.env,response,input,attemptId,requestSha256,M4_MODEL,signal,audit)
      responseUsage=received.usage
      const recorded=await this.env.PIPELINE_DB.prepare("UPDATE maintenance_model_attempts SET usage_json=? WHERE reservation_key=? AND attempt_id=? AND status='send_started'").bind(JSON.stringify(responseUsage),input.reservationKey,attemptId).run()
      if(recorded.meta?.changes!==1)throw new Error('model_response_record_unconfirmed')
      const body=received.body??{}
      if(!response.ok) {
        const retryable=response.status===429,count=(prior?.attemptCount??0)+1,retryHeader=response.headers.get('retry-after'),requestedDelay=retryHeader?/^\d+$/.test(retryHeader)?Number(retryHeader):Math.ceil((Date.parse(retryHeader)-Date.now())/1000):0
        const delay=Math.max(60,Math.min(3600,Number.isFinite(requestedDelay)&&requestedDelay>0?requestedDelay:60*2**Math.min(count-1,6)))
        await this.state.storage.put<Reservation>(key,{state:'known_failed',attemptId,requestSha256,retryable,notBefore:Date.now()+delay*1000,attemptCount:count,...auditFields})
        await this.completeAttempt(input.reservationKey,attemptId,'known_failed',`model_http_${response.status}`,responseUsage)
        if(retryable){await this.mutate(gate=>{gate.cooldownUntil=Date.now()+delay*1000;gate.successes=0;gate.modelLimit=Math.max(1,Math.floor(Math.min(modelConcurrencyLimit(this.env),healthyModelLimit(gate.modelLimit))/2))});return json({ok:false,error:'model_http_429',retryAfter:delay},429)}
        return json({ok:false,error:`model_http_${response.status}`},409)
      }
      if(!received.body)return await this.rejectReceivedOutput(key,input.reservationKey,attemptId,requestSha256,(prior?.attemptCount??0)+1,auditFields,'model_response_invalid',responseUsage)
      if(body.model!==M4_MODEL)throw new Error('provider_model_unconfirmed')
      const content=Array.isArray(body.content)?body.content.map(record).filter(p=>p?.type==='text').map(p=>p?.text).filter(p=>typeof p==='string').join(''):''
      if(body.stop_reason==='max_tokens')return await this.rejectReceivedOutput(key,input.reservationKey,attemptId,requestSha256,(prior?.attemptCount??0)+1,auditFields,'model_output_truncated',responseUsage)
      if(!content)return await this.rejectReceivedOutput(key,input.reservationKey,attemptId,requestSha256,(prior?.attemptCount??0)+1,auditFields,'model_output_invalid',responseUsage)
      let output:unknown
      try{output=JSON.parse(content.trim().replace(/^```(?:json)?\s*|\s*```$/g,'')) as unknown}catch{return await this.rejectReceivedOutput(key,input.reservationKey,attemptId,requestSha256,(prior?.attemptCount??0)+1,auditFields,'model_output_invalid',responseUsage)}
      const completedAudit:M4Audit={...audit,responseModel:M4_MODEL},completedAuditFields={modelProfile:completedAudit}
      const artifact=canonical({attemptId,reservationKey:input.reservationKey,requestSha256,sourceId:input.sourceId,snapshotSha256:input.snapshotSha256,pass:input.pass,model:M4_MODEL,...completedAuditFields,output,usage:body.usage??null,providerResponse:received.reference,completedAt:nowIso()})
      const artifactSha256=await digest(artifact),artifactKey=`maintenance/models/${input.reservationKey}/${artifactSha256}.json`
      await this.env.SNAPSHOTS_BUCKET.put(artifactKey,artifact,{httpMetadata:{contentType:'application/json'}})
      const result:ModelResult={attemptId,output,artifactKey,artifactSha256,reused:false,...completedAuditFields}
      await this.env.PIPELINE_DB.prepare("UPDATE maintenance_model_attempts SET status='completed',completed_at=?,output_key=?,output_sha256=?,usage_json=? WHERE reservation_key=? AND attempt_id=? AND status='send_started'").bind(nowIso(),artifactKey,artifactSha256,JSON.stringify(responseUsage),input.reservationKey,attemptId).run()
      await this.state.storage.put<Reservation>(key,{state:'completed',attemptId,requestSha256,result,...completedAuditFields})
      await this.mutate(gate=>{gate.successes++;if(gate.successes>=8){gate.modelLimit=Math.min(modelConcurrencyLimit(this.env),healthyModelLimit(gate.modelLimit)+1);gate.successes=0}})
      return json({ok:true,...result})
    } catch(error) {
      const state=sent?'unknown':'known_failed'
      await this.state.storage.put<Reservation>(key,{state,attemptId,requestSha256,retryable:!sent,notBefore:Date.now()+60000,attemptCount:(prior?.attemptCount??0)+1,...auditFields})
      await this.completeAttempt(input.reservationKey,attemptId,state,sent?error instanceof ModelResponseEvidenceError?'model_response_evidence_unconfirmed':'model_outcome_unknown':'model_not_sent',responseUsage).catch(()=>undefined)
      return sent?json({ok:false,error:'model_outcome_unknown'},409):json({ok:false,error:'model_not_sent',retryAfter:60},429)
    } finally { await this.mutate(gate=>{gate.models=gate.models.filter(p=>p.token!==token)}) }
  }
  private async rejectReceivedOutput(key:string,reservationKey:string,attemptId:string,requestSha256:string,attemptCount:number,auditFields:{modelProfile?:ModelAudit},code:string,usage:unknown){
    await this.state.storage.put<Reservation>(key,{state:'known_failed',attemptId,requestSha256,retryable:false,attemptCount,...auditFields})
    await this.completeAttempt(reservationKey,attemptId,'known_failed',code,usage)
    return json({ok:false,error:code},409)
  }
  private async completeAttempt(key:string,attemptId:string,status:'known_failed'|'unknown',code:string,usage?:unknown) {
    await this.env.PIPELINE_DB.prepare('UPDATE maintenance_model_attempts SET status=?,completed_at=?,error_code=?,usage_json=COALESCE(?,usage_json) WHERE reservation_key=? AND attempt_id=?').bind(status,nowIso(),code,usage===undefined?null:JSON.stringify(usage??null),key,attemptId).run()
  }
}
