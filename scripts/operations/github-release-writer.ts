import { createHash, randomUUID } from 'node:crypto'
import { mkdir, open, readFile, realpath } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { deploymentWriterStateSchema, deploymentWriterCommandSchema, deploymentOutcomeSchema, type DeploymentRegistry, type DeploymentWriterCommand, type DeploymentMachineRequest } from '../../src/lib/admin/deployment-release-contract'

const PROJECT = 'prj_AgYJcsuat4kmLiinlvcBbZsYY3cg', OWNER = 'team_o5qghzfTOk24QwoYANzJ8hNH', ALIAS = 'studyinchina.vercel.app'
const CANONICAL = 'studyinchinaatlas.com'
const DEFAULT_TELEMETRY_HOST = 'studyinchina-catalog-api.13022037121.workers.dev'
const HOSTS = [ALIAS, CANONICAL] as const
type Host = typeof HOSTS[number]
type Mode = 'promote' | 'compensate'
type AliasTargets = Record<Host, string>
const WITHDRAWN = 'dpl_CJMi3PjUjKSeL7oRFRgNvDyC5vqf'
const digest = (value: unknown) => createHash('sha256').update(JSON.stringify(value)).digest('hex')
export type PromotionMetadata = { id: string; projectId: string; ownerId: string; readyState: string; target: string; url: string; createdAt: number; commitSha: string | null }
export type PromotionAlias = { projectId: string; deploymentId: string }
export type GithubWriterClients = {
  writer: (method: 'GET' | 'PUT', payload?: DeploymentMachineRequest) => Promise<unknown>
  metadata: (idOrHost: string) => Promise<PromotionMetadata>
  alias: (host: Host) => Promise<PromotionAlias>
  assignAlias?: (id: string, host: Host) => Promise<AliasAssignmentResponse>
}
export type AliasAssignmentResponse={outcome:'accepted'|'rejected'|'unknown';httpStatus:number|null;oldDeploymentId?:string|null}
export type AliasAttemptReceipt = AliasAssignmentResponse & { commandId: string; mode: Mode; alias: Host; targetId: string; readbackRequired: true }
export type PromotionOperation = { command: DeploymentWriterCommand; registry: DeploymentRegistry; target: PromotionMetadata; previous: PromotionMetadata; canonicalPrevious: PromotionMetadata }

// The Worker tracks the original stable alias. Bind the other host's independent
// rollback target to the same immutable pending/claimed command before any POST.
export function promotionReason(sha: string, previous: PromotionMetadata) {
  return `GitHub promotion ${sha} with ${CANONICAL} from ${previous.id} proof ${digest(previous)}`
}
async function aliasTargets(clients: GithubWriterClients): Promise<AliasTargets> {
  const [stable, canonical] = await Promise.all(HOSTS.map(host => clients.alias(host)))
  if (stable.projectId !== PROJECT || canonical.projectId !== PROJECT) throw new Error('release_ownership_invalid')
  return { [ALIAS]: stable.deploymentId, [CANONICAL]: canonical.deploymentId }
}
function baseline(operation: PromotionOperation): AliasTargets {
  return { [ALIAS]: operation.previous.id, [CANONICAL]: operation.canonicalPrevious.id }
}
function qualify(metadata: PromotionMetadata, idOrHost: string) {
  if (!/^dpl_[a-zA-Z0-9]{8,100}$/.test(metadata.id) || metadata.id === WITHDRAWN || metadata.projectId !== PROJECT || metadata.ownerId !== OWNER || !/^studyinchina-[a-z0-9-]+\.vercel\.app$/.test(metadata.url) || metadata.id !== idOrHost && metadata.url !== idOrHost) throw new Error('release_ownership_invalid')
  if (metadata.readyState !== 'READY' || metadata.target !== 'production' || !Number.isSafeInteger(metadata.createdAt) || metadata.createdAt <= 0) throw new Error('release_not_ready')
}
async function currentWriter(clients: GithubWriterClients) {
  const raw = await clients.writer('GET') as { state?: unknown; controlEnabled?: unknown; registrySha256?: unknown }
  if (raw?.controlEnabled === false) throw new Error('release_control_disabled')
  if (raw?.state === null) throw new Error('release_registry_missing')
  if (raw?.controlEnabled !== true || typeof raw.registrySha256 !== 'string') throw new Error('release_writer_unavailable')
  const state = deploymentWriterStateSchema.parse(raw.state)
  if (digest(state.registry) !== raw.registrySha256 || state.registry.projectId !== PROJECT || state.registry.alias !== ALIAS) throw new Error('release_registry_invalid')
  return { state, registrySha256: raw.registrySha256 }
}
async function makeRoom(clients: GithubWriterClients, initial: Awaited<ReturnType<typeof currentWriter>>) {
  if (initial.state.registry.versions.length < 20) return initial
  const beforeCompaction = initial.state.registry
  let rejection: unknown
  try {
    await clients.writer('PUT', { action: 'compact-registry', expectedCurrentId: beforeCompaction.currentId,
      expectedRevision: beforeCompaction.revision, expectedRegistrySha256: initial.registrySha256 })
  } catch (error) {
    rejection = error
    // Metadata-only compaction can have committed before its reply was lost.
    // Never resend it; confirm the one permitted transition with a fresh read.
  }
  const compacted = await currentWriter(clients), registry = compacted.state.registry
  if (compacted.registrySha256 === initial.registrySha256 &&
    (rejection instanceof ResponseFailure || (rejection instanceof Error && workerErrors.has(rejection.message)))) {
    throw rejection
  }
  const oldest = beforeCompaction.versions.filter(value => value.id !== beforeCompaction.currentId)
    .sort((left, right) => Date.parse(left.createdAt) - Date.parse(right.createdAt) || Date.parse(left.registeredAt) - Date.parse(right.registeredAt)
      || (left.id < right.id ? -1 : left.id > right.id ? 1 : 0))[0]
  const retainedIds = new Set(registry.versions.map(value => value.id))
  const removed = beforeCompaction.versions.filter(value => !retainedIds.has(value.id))
  if (registry.currentId !== beforeCompaction.currentId || registry.revision !== beforeCompaction.revision + 1 || registry.observedAt !== beforeCompaction.observedAt
    || compacted.state.command && ['pending', 'claimed', 'uncertain'].includes(compacted.state.command.status)
    || compacted.state.recentCommands.some(command => ['pending', 'claimed', 'uncertain'].includes(command.status))
    || registry.versions.length !== 19 || removed.length !== 1 || removed[0].id !== oldest.id
    || registry.versions.some(value => !beforeCompaction.versions.some(old => old.id === value.id && digest(old) === digest(value)))) throw new Error('release_compaction_unconfirmed')
  return compacted
}

// Operator-only recovery for out-of-band movement. Never called by reserve.
// Only change the observation in the writer. No Vercel write or command claim.
export async function reconcileGithubRegistry(clients: Omit<GithubWriterClients, 'assignAlias'>,
  pins: { registeredId: string; revision: number; observedId: string; commitSha: string }) {
  const { registeredId, revision, observedId, commitSha } = pins
  if (![registeredId, observedId].every(id => /^dpl_[a-zA-Z0-9]{8,100}$/.test(id) && id !== WITHDRAWN)
    || registeredId === observedId || !Number.isSafeInteger(revision) || revision < 0
    || !/^[a-f0-9]{40}$/.test(commitSha)) throw new Error('release_input_invalid')
  const initial = await currentWriter(clients)
  const { registry, command, recentCommands } = initial.state
  if (registry.revision !== revision || registry.currentId !== registeredId ||
    command?.status !== 'completed' || command.targetId !== registeredId || command.result?.actualCurrentId !== registeredId ||
    command.result.outcome !== 'completed' || recentCommands.some(c => ['pending', 'claimed', 'uncertain'].includes(c.status))) {
    throw new Error('release_registry_invalid')
  }
  const observe = async () => {
    const actual = await clients.alias(ALIAS)
    if (actual.projectId !== PROJECT || actual.deploymentId !== observedId) throw new Error('release_current_changed')
    const deployment = await clients.metadata(observedId)
    qualify(deployment, observedId)
    if (deployment.commitSha !== commitSha) throw new Error('release_commit_mismatch')
    return deployment
  }
  const target = await observe()
  const existing = registry.versions.find(v => v.id === observedId)
  const createdAt = new Date(target.createdAt).toISOString()
  const deploymentUrl = `https://${target.url}/`
  if (existing && (existing.commitSha !== commitSha || existing.createdAt !== createdAt || existing.deploymentUrl !== deploymentUrl)) {
    throw new Error('release_registration_conflict')
  }
  const prepared = existing ? initial : await makeRoom(clients, initial)
  const fresh = await currentWriter(clients)
  if (digest(fresh.state) !== digest(prepared.state) || digest(fresh.state.command) !== digest(command) ||
    digest(await observe()) !== digest(target)) throw new Error('release_current_changed')
  const observedAt = new Date().toISOString()
  const versions = [...fresh.state.registry.versions]
  if (!existing) versions.push({ id: observedId, projectId: PROJECT, ready: true, deploymentUrl, createdAt,
    registeredAt: observedAt, commitSha, proofSha256: digest({ operation: 'reconcile-observation-v1', pins, target, observedAt }) })
  const next = { ...fresh.state.registry, currentId: observedId, versions, observedAt }
  // An interrupted reply may still have committed. Check the exact transition once.
  let failure: unknown
  try { await clients.writer('PUT', { action: 'sync-registry', registry: next }) }
  catch (error) { failure = error }
  const after = await currentWriter(clients)
  if (digest(after.state) !== digest({ ...fresh.state, registry: { ...next, revision: next.revision + 1 } }) ||
    digest(await observe()) !== digest(target)) throw failure ?? new Error('release_current_changed')
  return { registeredId, observedId, commitSha, revision: after.state.registry.revision, aliasWrites: 0 }
}

export async function reserveGithubPromotion(clients: GithubWriterClients, deploymentUrl: string, deploymentSha: string, now = Date.now()): Promise<PromotionOperation> {
  if (!/^https:\/\/studyinchina-[a-z0-9-]+\.vercel\.app\/?$/.test(deploymentUrl) || !/^[a-f0-9]{40}$/.test(deploymentSha)) throw new Error('release_input_invalid')
  let initial = await currentWriter(clients)
  if (initial.state.command && ['pending', 'claimed', 'uncertain'].includes(initial.state.command.status)) throw new Error('release_writer_busy')
  const target = await clients.metadata(new URL(deploymentUrl).hostname)
  qualify(target, new URL(deploymentUrl).hostname)
  if (target.commitSha !== deploymentSha) throw new Error('release_commit_mismatch')
  const before = await aliasTargets(clients)
  if (before[ALIAS] !== initial.state.registry.currentId) throw new Error('release_registry_alias_mismatch')
  if (target.id === before[ALIAS]) throw new Error('release_target_already_current')
  const previous = await clients.metadata(before[ALIAS]); qualify(previous, before[ALIAS])
  const canonicalPrevious = before[CANONICAL] === previous.id ? previous : await clients.metadata(before[CANONICAL])
  qualify(canonicalPrevious, before[CANONICAL])
  if (!initial.state.registry.versions.some(version => version.id === previous.id && version.deploymentUrl === `https://${previous.url}/`)) throw new Error('release_previous_unregistered')
  const version = initial.state.registry.versions.find(value => value.id === target.id)
  if (version && (version.deploymentUrl !== `https://${target.url}/` || version.commitSha !== target.commitSha || version.createdAt !== new Date(target.createdAt).toISOString())) throw new Error('release_registration_conflict')
  if (!version) initial = await makeRoom(clients, initial)
  const stamp = new Date(now).toISOString()
  const proofSha256 = digest({ operation: 'github-ready-production-registration-v1', target, deploymentSha })
  const versions = version ? initial.state.registry.versions : [...initial.state.registry.versions, { id: target.id, projectId: PROJECT, ready: true as const,
    deploymentUrl: `https://${target.url}/`, createdAt: new Date(target.createdAt).toISOString(), registeredAt: stamp, commitSha: target.commitSha, proofSha256 }]
  if (versions.length > 20) throw new Error('release_registration_limit')
  // This updates metadata only. A competing writer invalidates the following CAS;
  // no alias mutation is admitted until this exact promotion is claimed.
  await clients.writer('PUT', { action: 'sync-registry', registry: { ...initial.state.registry, versions, observedAt: stamp } })
  const latest = await currentWriter(clients)
  if (latest.state.registry.currentId !== previous.id || latest.state.command && ['pending', 'claimed', 'uncertain'].includes(latest.state.command.status)) throw new Error('release_current_changed')
  const reason = promotionReason(deploymentSha, canonicalPrevious)
  const commandId = randomUUID()
  const reservedRaw = await clients.writer('PUT', { action: 'reserve-promotion', request: { commandId, kind: 'deployment', targetId: target.id,
    expectedCurrentId: previous.id, expectedRevision: latest.state.registry.revision, expectedRegistrySha256: latest.registrySha256, reason } }) as { ok?: unknown; result?: unknown }
  if (reservedRaw.ok !== true) throw new Error('release_reservation_invalid')
  const reserved = deploymentWriterCommandSchema.parse(reservedRaw.result)
  if (reserved.commandId !== commandId || reserved.reason !== reason || reserved.expectedRevision !== latest.state.registry.revision || reserved.action !== 'deployment-promotion' || reserved.status !== 'pending' || reserved.targetId !== target.id || reserved.expectedCurrentId !== previous.id || reserved.expectedRegistrySha256 !== latest.registrySha256) throw new Error('release_reservation_invalid')
  const claimedRaw = await clients.writer('PUT', { action: 'claim', commandId: reserved.commandId }) as { ok?: unknown; result?: unknown }
  if (claimedRaw.ok !== true) throw new Error('release_claim_invalid')
  const command = deploymentWriterCommandSchema.parse(claimedRaw.result)
  if (digest(command) !== digest({ ...reserved, status: 'claimed', updatedAt: command.updatedAt })) throw new Error('release_claim_invalid')
  return { command, registry: latest.state.registry, target, previous, canonicalPrevious }
}
export async function guardGithubAliasMutation(clients: GithubWriterClients, operation: PromotionOperation, mode: Mode, expected?: AliasTargets) {
  const { target, previous, canonicalPrevious, command } = operation
  if (command.action !== 'deployment-promotion' || command.targetId !== target.id || command.expectedCurrentId !== previous.id ||
    !target.commitSha || command.reason !== promotionReason(target.commitSha, canonicalPrevious) ||
    digest(operation.registry) !== command.expectedRegistrySha256) throw new Error('release_operation_invalid')
  const writer = await currentWriter(clients)
  if (writer.state.command?.commandId !== operation.command.commandId || writer.state.command.status !== 'claimed' || digest(writer.state.command) !== digest(operation.command) || digest(writer.state.registry) !== operation.command.expectedRegistrySha256) throw new Error('release_claim_lost')
  const actual = await aliasTargets(clients)
  const initial = baseline(operation)
  const required = expected ?? (mode === 'promote' ? initial : null)
  if (HOSTS.some(host => required ? actual[host] !== required[host] : ![initial[host], target.id].includes(actual[host]))) throw new Error('release_current_changed')
  return { mutationRequired: mode === 'promote' || HOSTS.some(host => actual[host] !== initial[host]), actual }
}
export async function finishGithubPromotion(clients: GithubWriterClients, operation: PromotionOperation, requestedOutcome: 'completed' | 'failed' | 'uncertain', now = Date.now()) {
  let actual: AliasTargets | null = null
  try { actual = await aliasTargets(clients) } catch { /* Keep the writer blocked when readback is unavailable. */ }
  const initial = baseline(operation)
  const outcome = actual && requestedOutcome === 'completed' && HOSTS.every(host => actual[host] === operation.target.id) ? 'completed'
    : actual && requestedOutcome === 'failed' && HOSTS.every(host => actual[host] === initial[host]) ? 'failed' : 'uncertain'
  const result = deploymentOutcomeSchema.parse({ outcome, actualPreviousId: operation.previous.id,
    actualCurrentId: actual?.[ALIAS] ?? null, readbackAt: new Date(now).toISOString(),
    error: outcome === 'completed' ? null : outcome === 'failed' ? 'assignment_failed' : 'outcome_unknown',
    proofSha256: digest({ commandId: operation.command.commandId, expectedPrevious: initial, target: operation.target.id, actual, requestedOutcome, outcome, readbackAt: new Date(now).toISOString() }) })
  const response = await clients.writer('PUT', { action: 'result', commandId: operation.command.commandId, result }) as { ok?: unknown; result?: unknown }
  const acknowledged = deploymentWriterCommandSchema.parse(response.result)
  if (response.ok !== true || digest(acknowledged) !== digest({ ...operation.command, status: outcome, result, updatedAt: acknowledged.updatedAt })) throw new Error('release_acknowledgment_invalid')
  return result
}
const workerErrors = new Set([
  'release_backend_unavailable', 'release_control_disabled', 'release_command_closed', 'release_command_not_found',
  'release_conflict', 'release_not_available', 'release_receipt_conflict', 'release_registration_missing',
  'release_registry_stale', 'release_writer_busy', 'release_compaction_not_required', 'forbidden', 'invalid_request',
])
const safeErrors = new Set([
  ...workerErrors, 'release_acknowledgment_invalid', 'release_alias_assignment_rejected', 'release_alias_mutation_unknown',
  'release_arguments_invalid', 'release_claim_invalid', 'release_claim_lost', 'release_commit_mismatch',
  'release_compaction_unconfirmed', 'release_credentials_unavailable', 'release_current_changed', 'release_input_invalid',
  'release_not_ready', 'release_operation_invalid', 'release_outcome_uncertain', 'release_ownership_invalid',
  'release_previous_unregistered', 'release_registration_conflict', 'release_registration_limit', 'release_registry_invalid',
  'release_registry_missing', 'release_registry_alias_mismatch', 'release_reservation_invalid', 'release_target_already_current',
  'release_telemetry_pin_mismatch', 'release_transport_unavailable', 'release_writer_unavailable',
])
class ResponseFailure extends Error {}
export function releaseDiagnostic(error: unknown) {
  if (error instanceof ResponseFailure) return error.message
  if (error instanceof Error && safeErrors.has(error.message)) return error.message
  if (error instanceof Error && error.name === 'ZodError') return 'release_response_invalid'
  return 'release_unexpected_failure'
}
async function boundedJson(response: Response, source: 'worker' | 'vercel' = 'vercel') {
  if (!response.ok) {
    let detail = ''
    if (source === 'worker') {
      try {
        const body = await boundedBody(response)
        if (workerErrors.has(body?.error)) detail = ' ' + body.error
      } catch { /* Never emit a raw error body. */ }
    }
    throw new ResponseFailure(source + ' HTTP ' + response.status + detail)
  }
  return boundedBody(response)
}
async function boundedBody(response: Response) {
  if (!response.body || Number(response.headers.get('content-length')) > 512 * 1024) throw new Error('release_transport_unavailable')
  const reader = response.body.getReader(), chunks: Uint8Array[] = []
  let length = 0
  try {
    for (;;) { const { done, value } = await reader.read(); if (done) break; length += value.byteLength; if (length > 512 * 1024) { await reader.cancel(); throw new Error('release_transport_unavailable') } chunks.push(value) }
  } finally { reader.releaseLock() }
  return JSON.parse(Buffer.concat(chunks).toString('utf8'))
}
export function createVercelAliasClients(vercelToken:string|undefined,fetcher:typeof fetch=fetch):Pick<GithubWriterClients,'metadata'|'alias'>&{assignAlias:NonNullable<GithubWriterClients['assignAlias']>}{
  if(!vercelToken)throw new Error('release_credentials_unavailable')
  const vercel=(path:string)=>{const url=new URL(path,'https://api.vercel.com');url.searchParams.set('teamId',OWNER);return url}
  const read=async(path:string)=>boundedJson(await fetcher(vercel(path),{headers:{Authorization:`Bearer ${vercelToken}`},cache:'no-store',redirect:'error',signal:AbortSignal.timeout(15_000)}))
  return{
    alias: async host => {
      if (!HOSTS.includes(host)) throw new Error('release_input_invalid')
      const raw = await read(`/v4/aliases/${host}`)
      if (raw.alias !== host || raw.projectId !== PROJECT || raw.redirect != null || raw.deletedAt != null ||
        !/^dpl_[a-zA-Z0-9]{8,100}$/.test(raw.deploymentId)) throw new Error('release_ownership_invalid')
      return { projectId: raw.projectId, deploymentId: raw.deploymentId }
    },
    metadata:async id=>{if(!/^(?:dpl_[a-zA-Z0-9]{8,100}|studyinchina-[a-z0-9-]+\.vercel\.app)$/.test(id))throw new Error('release_input_invalid');const raw=await read(`/v13/deployments/${id}`);return{id:String(raw.id||''),projectId:String(raw.projectId||''),ownerId:String(raw.ownerId||''),readyState:String(raw.readyState||''),target:String(raw.target||''),url:String(raw.url||''),createdAt:Number(raw.createdAt??raw.created),commitSha:typeof raw.meta?.githubCommitSha==='string'?raw.meta.githubCommitSha:null}},
    assignAlias:async (id, host)=>{
      if(!HOSTS.includes(host)||!/^dpl_[a-zA-Z0-9]{8,100}$/.test(id)||id===WITHDRAWN)throw new Error('release_input_invalid')
      let httpStatus:number|null=null
      try{
        const response=await fetcher(vercel(`/v2/deployments/${id}/aliases`),{method:'POST',headers:{Authorization:`Bearer ${vercelToken}`,'Content-Type':'application/json'},body:JSON.stringify({alias:host}),cache:'no-store',redirect:'error',signal:AbortSignal.timeout(15_000)})
        httpStatus=response.status
        if([400,401,403,404,409,422,429].includes(httpStatus)){await response.body?.cancel();return{outcome:'rejected',httpStatus}}
        const raw=await boundedJson(response)
        if (raw.oldDeploymentId != null && !/^dpl_[a-zA-Z0-9]{8,100}$/.test(raw.oldDeploymentId)) return { outcome: 'unknown', httpStatus }
        return{outcome:httpStatus===200&&raw.error==null&&raw.alias===host&&typeof raw.uid==='string'&&raw.uid?'accepted':'unknown',httpStatus,oldDeploymentId:raw.oldDeploymentId??null}
      }catch{return{outcome:'unknown',httpStatus}}
    },
  }
}
export async function currentGithubAliasTarget(clients:Pick<GithubWriterClients,'metadata'|'alias'>):Promise<string>{
  const alias=await clients.alias(ALIAS);if(alias.projectId!==PROJECT)throw new Error('release_ownership_invalid')
  const metadata=await clients.metadata(alias.deploymentId);qualify(metadata,alias.deploymentId)
  return metadata.url
}
type ReceiptHooks = {
  beforeSend: (alias: Host, targetId: string) => Promise<void>
  saveResult: (receipt: AliasAttemptReceipt) => Promise<void>
}
export async function assignGithubAlias(clients: GithubWriterClients, operation: PromotionOperation, mode: Mode,
  hooks: ReceiptHooks, promoted: ReadonlySet<Host> = new Set()) {
  if (!['promote', 'compensate'].includes(mode) || !clients.assignAlias) throw new Error('release_operation_invalid')
  // Compensate only accepted writes from this command. A third party can move
  // a host to our candidate too, so observing its target alone is insufficient.
  const expected = baseline(operation)
  if (mode === 'compensate') {
    for (const host of promoted) expected[host] = operation.target.id
  }
  for (const host of mode === 'promote' ? HOSTS : [...HOSTS].reverse()) {
    const original = host === ALIAS ? operation.previous : operation.canonicalPrevious
    const target = mode === 'promote' ? operation.target : original
    if (expected[host] === target.id) continue
    qualify(target, target.id)
    const fresh = await clients.metadata(target.id)
    qualify(fresh, target.id)
    if (fresh.url !== target.url || fresh.createdAt !== target.createdAt || fresh.commitSha !== target.commitSha) throw new Error('release_registration_conflict')
    // Both host IDs and the exact Worker claim must still agree before *each* send.
    await guardGithubAliasMutation(clients, operation, mode, expected)
    await hooks.beforeSend(host, target.id)
    let response: AliasAssignmentResponse
    try { response = await clients.assignAlias(target.id, host) } catch { response = { outcome: 'unknown', httpStatus: null } }
    if (response.outcome === 'accepted' && response.oldDeploymentId && response.oldDeploymentId !== expected[host]) {
      response = { ...response, outcome: 'unknown' }
    }
    await hooks.saveResult({ ...response, commandId: operation.command.commandId, mode, alias: host, targetId: target.id, readbackRequired: true })
    if (response.outcome !== 'accepted') throw new Error(response.outcome === 'unknown' ? 'release_alias_mutation_unknown' : 'release_alias_assignment_rejected')
    expected[host] = target.id
  }
  await guardGithubAliasMutation(clients, operation, mode, expected)
}
export function environmentClients(environment:NodeJS.ProcessEnv=process.env,fetcher:typeof fetch=fetch): GithubWriterClients {
  const token = environment.ADMIN_TELEMETRY_TOKEN, vercelToken = environment.VERCEL_TOKEN
  const host = environment.ADMIN_TELEMETRY_TOKEN_HOST || DEFAULT_TELEMETRY_HOST
  if (!token || token.length < 32 || !vercelToken) throw new Error('release_credentials_unavailable')
  if (!/^studyinchina-catalog-api\.[a-z0-9-]+\.workers\.dev$/.test(host) ||
    environment.ADMIN_TELEMETRY_URL !== `https://${host}/internal/v1/admin-telemetry`) throw new Error('release_telemetry_pin_mismatch')
  const endpoint = new URL(`https://${host}/internal/v1/admin-releases`)
  const read = async (url: URL, bearer: string, method: 'GET' | 'PUT' = 'GET', body?: unknown) => boundedJson(await fetcher(url, { method,
    headers: { Authorization: `Bearer ${bearer}`, ...(body ? { 'Content-Type': 'application/json' } : {}) }, body: body ? JSON.stringify(body) : undefined,
    cache: 'no-store', redirect: 'error', signal: AbortSignal.timeout(15_000) }), 'worker')
  return { writer: (method, body) => { const url = new URL(endpoint); if (method === 'GET') url.searchParams.set('writer', '1'); return read(url, token, method, body) },
    ...createVercelAliasClients(vercelToken,fetcher) }
}
async function saveImmutable(path: string, value: unknown) {
  await mkdir(dirname(path), { recursive: true })
  const file = await open(path, 'wx')
  try { await file.writeFile(JSON.stringify(value, null, 2) + '\n'); await file.sync() } finally { await file.close() }
}
function marker(directory: string, host: Host, mode: Mode, kind: 'attempt' | 'result') {
  return resolve(directory, `alias-${kind}-${mode}${host === CANONICAL ? '-canonical' : ''}.json`)
}

// A complete, matching marker pair is the only evidence of a definite POST
// outcome. An ambiguous send on either host blocks compensation on both.
async function readJournal(directory: string, operation: PromotionOperation) {
  const promoted = new Set<Host>()
  for (const mode of ['promote', 'compensate'] as const) {
    for (const host of HOSTS) {
      const file = marker(directory, host, mode, 'attempt')
      let attempt
      try {
        attempt = JSON.parse(await readFile(file, 'utf8'))
      } catch (error) {
        if ((error as NodeJS.ErrnoException).code !== 'ENOENT') throw error
        continue
      }
      const result = JSON.parse(await readFile(marker(directory, host, mode, 'result'), 'utf8'))
      const target = mode === 'promote' ? operation.target.id : baseline(operation)[host]
      if ([attempt, result].some(item => item.commandId !== operation.command.commandId || item.targetId !== target ||
        item.alias !== host || item.mode !== mode) || !['accepted', 'rejected'].includes(result.outcome)) {
        throw new Error('release_alias_mutation_unknown')
      }
      if (result.outcome === 'accepted') {
        if (mode === 'promote') promoted.add(host)
        else if (!promoted.delete(host)) throw new Error('release_alias_mutation_unknown')
      }
    }
  }
  return promoted
}
export async function githubAliasMutationStatus(directory: string, operation: PromotionOperation): Promise<'safe' | 'pending'> {
  try { await readJournal(directory, operation); return 'safe' } catch { return 'pending' }
}
async function main() {
  const args = process.argv.slice(2), action = args[0], parameter = args[1]
  if (args.length > 2 || !['reserve', 'guard', 'finish','assign','current-target','mutation-status'].includes(action) || ['reserve','current-target','mutation-status'].includes(action) && parameter || ['guard','assign'].includes(action) && !['promote', 'compensate'].includes(parameter) || action === 'finish' && !['completed', 'failed', 'uncertain'].includes(parameter)) throw new Error('release_arguments_invalid')
  if(action==='current-target'){process.stdout.write(await currentGithubAliasTarget(createVercelAliasClients(process.env.VERCEL_TOKEN))+'\n');return}
  const root = await realpath(process.cwd()), directory = resolve(root, '.github-release-writer')
  const clients = environmentClients()
  if (action === 'reserve') {
    const operation = await reserveGithubPromotion(clients, process.env.DEPLOYMENT_URL || '', process.env.DEPLOYMENT_SHA || '')
    await saveImmutable(resolve(directory, 'operation.json'), operation)
    return
  }
  const operation: PromotionOperation = JSON.parse(await readFile(resolve(directory, 'operation.json'), 'utf8'))
  if (action === 'mutation-status') {
    process.stdout.write(await githubAliasMutationStatus(directory, operation) + '\n')
    return
  }
  const promoted = parameter === 'uncertain' ? new Set<Host>() : await readJournal(directory, operation)
  if (action === 'assign') {
    const mode = parameter as Mode
    await assignGithubAlias(clients, operation, mode, {
      beforeSend: (host, targetId) => saveImmutable(marker(directory, host, mode, 'attempt'), {
        format: 'studyinchina.alias-attempt', version: 1, commandId: operation.command.commandId,
        mode, targetId, alias: host, state: 'send_started', startedAt: new Date().toISOString(),
      }),
      saveResult: receipt => saveImmutable(marker(directory, receipt.alias, mode, 'result'), receipt),
    }, promoted)
    return
  }
  if (action === 'guard') {
    const mode = parameter as Mode
    const expected = baseline(operation)
    if (mode === 'compensate') for (const host of promoted) expected[host] = operation.target.id
    const guard = await guardGithubAliasMutation(clients, operation, mode, expected)
    await saveImmutable(resolve(directory, `guard-${mode}.json`), { commandId: operation.command.commandId, checkedAt: new Date().toISOString(), ...guard })
    return
  }
  if ((parameter === 'completed' && HOSTS.some(host => baseline(operation)[host] !== operation.target.id && !promoted.has(host))) ||
      (parameter === 'failed' && promoted.size > 0)) throw new Error('release_alias_mutation_unknown')
  const result = await finishGithubPromotion(clients, operation, parameter as 'completed' | 'failed' | 'uncertain')
  await saveImmutable(resolve(directory, 'result.json'), result)
  if (result.outcome === 'uncertain') throw new Error('release_outcome_uncertain')
}
if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) main().catch(error => {
  const stage = ['reserve', 'guard', 'finish', 'assign', 'current-target', 'mutation-status'].includes(process.argv[2]) ? process.argv[2] : 'input'
  console.error(`Release writer blocked during ${stage} (${releaseDiagnostic(error)}). Inspect the private command and both host receipts before retrying.`)
  process.exitCode = 1
})
