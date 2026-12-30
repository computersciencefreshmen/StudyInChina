import { createHash } from 'node:crypto'
import { mkdtemp,rm,writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { tmpdir } from 'node:os'
import { describe,expect,it,vi } from 'vitest'
import {
  assignGithubAlias, createVercelAliasClients, currentGithubAliasTarget, environmentClients, finishGithubPromotion,
  githubAliasMutationStatus, promotionReason, reconcileGithubRegistry, releaseDiagnostic, reserveGithubPromotion,
  type GithubWriterClients, type PromotionOperation, type AliasAttemptReceipt,
} from '../../scripts/operations/github-release-writer'
import { deploymentWriterCommandSchema, type DeploymentWriterState } from '../../src/lib/admin/deployment-release-contract'

const project='prj_AgYJcsuat4kmLiinlvcBbZsYY3cg',owner='team_o5qghzfTOk24QwoYANzJ8hNH',alias='studyinchina.vercel.app',time='2026-10-25T00:00:00.000Z'
const canonical = 'studyinchinaatlas.com'
function fixture(){
  const previous={id:'dpl_previous123',projectId:project,ownerId:owner,readyState:'READY',target:'production',url:'studyinchina-previous.vercel.app',createdAt:Date.parse(time),commitSha:'a'.repeat(40)},target={...previous,id:'dpl_target12345',url:'studyinchina-target.vercel.app',commitSha:'b'.repeat(40)}
  const canonicalPrevious = { ...previous, id: 'dpl_canonical123', url: 'studyinchina-canonical.vercel.app', commitSha: 'd'.repeat(40) }
  const registry:PromotionOperation['registry']={version:1,revision:1,observedAt:time,projectId:project,alias,currentId:previous.id,versions:[previous,target].map(value=>({id:value.id,projectId:project,ready:true,deploymentUrl:`https://${value.url}/`,createdAt:time,registeredAt:time,commitSha:value.commitSha,proofSha256:'c'.repeat(64)}))}
  const hash = createHash('sha256').update(JSON.stringify(registry)).digest('hex')
  const command = deploymentWriterCommandSchema.parse({
    commandId: '11111111-1111-4111-8111-111111111111', action: 'deployment-promotion', status: 'claimed',
    targetId: target.id, expectedCurrentId: previous.id, expectedRevision: 1, expectedRegistrySha256: hash,
    reason: promotionReason(target.commitSha, canonicalPrevious), requestedAt: time, updatedAt: time, result: null,
  })
  const operation = { command, registry, target, previous, canonicalPrevious }
  const assignments = { [alias]: previous.id, [canonical]: canonicalPrevious.id }
  const clients: GithubWriterClients = {
    writer: vi.fn<GithubWriterClients['writer']>(async (_, payload) => payload?.action === 'result'
      ? { ok: true, result: { ...command, result: payload.result, status: payload.result.outcome } }
      : { controlEnabled: true, registrySha256: hash, state: { version: 1, registry, command, recentCommands: [] } }),
    metadata: vi.fn(async id => id === target.id ? target : id === canonicalPrevious.id ? canonicalPrevious : previous),
    alias: vi.fn<GithubWriterClients['alias']>(async host => ({ projectId: project, deploymentId: assignments[host] })),
    assignAlias: vi.fn<NonNullable<GithubWriterClients['assignAlias']>>(async (id, host) => {
      const oldDeploymentId = assignments[host]
      assignments[host] = id
      return { outcome: 'accepted', httpStatus: 200, oldDeploymentId }
    }),
  }
  const receipts:AliasAttemptReceipt[]=[],hooks={beforeSend:vi.fn(async()=>{}),saveResult:vi.fn(async(receipt:AliasAttemptReceipt)=>{receipts.push(receipt)})}
  return { operation, clients, hooks, receipts, assignments }
}

function reservationFixture(count=20,registered=false){
  const f=fixture(),previous=f.operation.registry.versions[0],target=f.operation.registry.versions[1]
  const state:DeploymentWriterState={version:1,registry:{...f.operation.registry,versions:[previous,...Array.from({length:count-1},(_,index)=>({...previous,
    id:`dpl_history${String(index).padStart(8,'0')}`,deploymentUrl:`https://studyinchina-history-${index}.vercel.app/`,
    registeredAt:new Date(Date.parse(time)-(index+1)*86_400_000).toISOString()}))]},command:null,recentCommands:[]}
  if(registered)state.registry.versions[state.registry.versions.length-1]=target
  const clients:GithubWriterClients={...f.clients,metadata:vi.fn(async id=>id===f.operation.target.url?f.operation.target:f.clients.metadata(id)),
    writer:vi.fn(async(method,payload)=>{
      if(method==='GET')return{controlEnabled:true,registrySha256:createHash('sha256').update(JSON.stringify(state.registry)).digest('hex'),state:structuredClone(state)}
      if(payload?.action==='compact-registry'){
        const oldest=state.registry.versions.filter(value=>value.id!==state.registry.currentId).sort((a,b)=>Date.parse(a.createdAt)-Date.parse(b.createdAt)||Date.parse(a.registeredAt)-Date.parse(b.registeredAt)||(a.id<b.id?-1:a.id>b.id?1:0))[0]
        state.registry={...state.registry,revision:state.registry.revision+1,versions:state.registry.versions.filter(value=>value.id!==oldest.id)}
        return{ok:true}
      }
      if(payload?.action==='sync-registry'){state.registry={...payload.registry,revision:payload.registry.revision+1};return{ok:true}}
      if(payload?.action==='reserve-promotion'){
        const request=payload.request
        state.command=deploymentWriterCommandSchema.parse({commandId:request.commandId,targetId:request.targetId,expectedCurrentId:request.expectedCurrentId,
          expectedRevision:request.expectedRevision,expectedRegistrySha256:request.expectedRegistrySha256,reason:request.reason,
          action:'deployment-promotion',status:'pending',requestedAt:time,updatedAt:time,result:null})
        return{ok:true,result:state.command}
      }
      if(payload?.action==='claim'){state.command={...state.command!,status:'claimed'};return{ok:true,result:state.command}}
      throw new Error('unexpected request')
    })}
  return{...f,clients,state}
}

function driftFixture() {
  const f = reservationFixture()
  const { previous, target, command } = f.operation
  f.assignments[alias] = target.id
  f.state.command = { ...command, status: 'completed', targetId: previous.id, expectedCurrentId: 'dpl_older12345',
    result: { outcome: 'completed', actualPreviousId: 'dpl_older12345', actualCurrentId: previous.id,
      readbackAt: time, error: null, proofSha256: 'a'.repeat(64) } }
  return { ...f, pins: { registeredId: previous.id, observedId: target.id, revision: 1, commitSha: 'b'.repeat(40) } }
}

describe('operator reconciliation of an observed deployment', () => {
  it('makes room and records the verified deployment without moving either domain or changing command history', async () => {
    const f = driftFixture()
    const before = structuredClone(f.state.command)
    await expect(reconcileGithubRegistry(f.clients, f.pins)).resolves.toMatchObject({ revision: 3, aliasWrites: 0 })
    expect(f.state.registry.currentId).toBe(f.pins.observedId)
    expect(f.state.registry.versions).toHaveLength(20)
    expect(f.state.command).toEqual(before)
    expect(f.clients.assignAlias).not.toHaveBeenCalled()
    await expect(reconcileGithubRegistry(f.clients, f.pins)).rejects.toThrow()
  })

  it.each(['registry', 'revision', 'observed', 'commit', 'pending', 'recent', 'withdrawn'] as const)(
    'blocks a mismatched or unsafe %s before any metadata write', async fault => {
      const f = driftFixture()
      if (fault === 'registry') f.pins.registeredId = 'dpl_wrong12345'
      if (fault === 'revision') f.pins.revision++
      if (fault === 'observed') f.assignments[alias] = f.pins.registeredId
      if (fault === 'commit') f.pins.commitSha = 'f'.repeat(40)
      if (fault === 'pending') f.state.command!.status = 'pending'
      if (fault === 'recent') f.state.recentCommands = [f.operation.command]
      if (fault === 'withdrawn') f.pins.observedId = 'dpl_CJMi3PjUjKSeL7oRFRgNvDyC5vqf'
      await expect(reconcileGithubRegistry(f.clients, f.pins)).rejects.toThrow()
      expect(vi.mocked(f.clients.writer).mock.calls.every(([method]) => method === 'GET')).toBe(true)
      expect(f.clients.assignAlias).not.toHaveBeenCalled()
    })

  it('stops on alias movement after compaction and never resends a lost sync response', async () => {
    for (const moved of [true, false]) {
      const f = driftFixture()
      const writer = f.clients.writer
      let syncs = 0
      f.clients.writer = async (method, payload) => {
        const result = await writer(method, payload)
        if (moved && payload?.action === 'compact-registry') f.assignments[alias] = f.pins.registeredId
        if (payload?.action === 'sync-registry') {
          syncs++
          throw new Error('lost reply')
        }
        return result
      }
      const check = expect(reconcileGithubRegistry(f.clients, f.pins))
      if (moved) await check.rejects.toThrow('release_current_changed')
      else await check.resolves.toMatchObject({ revision: 3 })
      expect(syncs).toBe(moved ? 0 : 1)
    }
  })
})

describe('bounded hot-registry capacity during promotion reservation',()=>{
  it('requests one server-selected archive with exact CAS then re-reads before registering a 21st deployment',async()=>{
    const f=reservationFixture(),before=structuredClone(f.state.registry),expectedHash=createHash('sha256').update(JSON.stringify(before)).digest('hex')
    const operation=await reserveGithubPromotion(f.clients,`https://${f.operation.target.url}`,'b'.repeat(40),Date.parse(time))
    const writes=vi.mocked(f.clients.writer).mock.calls.filter(([method])=>method==='PUT').map(([,payload])=>payload!)
    expect(writes[0]).toEqual({action:'compact-registry',expectedCurrentId:before.currentId,expectedRevision:before.revision,expectedRegistrySha256:expectedHash})
    expect(writes.filter(value=>value.action==='compact-registry')).toHaveLength(1)
    expect(operation.registry.versions).toHaveLength(20)
    expect(operation.registry.currentId).toBe(before.currentId)
    expect(operation.registry.versions.some(value=>value.id===f.operation.target.id)).toBe(true)
    expect(f.clients.assignAlias).not.toHaveBeenCalled()
  })
  it('reports a verified receipt conflict when compaction left the registry unchanged',async()=>{
    const f=reservationFixture(),writer=f.clients.writer
    f.clients.writer=vi.fn(async(method,payload)=>{
      if(payload?.action==='compact-registry') throw new Error('release_receipt_conflict')
      return writer(method,payload)
    })
    await expect(reserveGithubPromotion(f.clients,`https://${f.operation.target.url}`,'b'.repeat(40),Date.parse(time))).rejects.toThrow('release_receipt_conflict')
    expect(vi.mocked(f.clients.writer).mock.calls.filter(([method])=>method==='PUT')).toHaveLength(1)
  })
  it('recovers a lost compaction response by one state read, without repeating the metadata action',async()=>{
    const f=reservationFixture(),writer=f.clients.writer
    f.clients.writer=vi.fn(async(method,payload)=>{const result=await writer(method,payload);if(payload?.action==='compact-registry')throw new Error('reply lost after commit');return result})
    await expect(reserveGithubPromotion(f.clients,`https://${f.operation.target.url}`,'b'.repeat(40),Date.parse(time))).resolves.toMatchObject({previous:{id:f.operation.previous.id}})
    expect(vi.mocked(f.clients.writer).mock.calls.filter(([,payload])=>payload?.action==='compact-registry')).toHaveLength(1)
  })
  it('matches server numeric-time and codepoint ordering for equivalent ISO precision and mixed-case IDs',async()=>{
    const f=reservationFixture()
    Object.assign(f.state.registry.versions[1],{id:'dpl_AAAAAAAA',createdAt:'2026-10-24T00:00:00Z',registeredAt:'2026-10-24T00:00:00.000Z'})
    Object.assign(f.state.registry.versions[2],{id:'dpl_aaaaaaaa',createdAt:'2026-10-24T00:00:00.000Z',registeredAt:'2026-10-24T00:00:00Z'})
    const operation=await reserveGithubPromotion(f.clients,`https://${f.operation.target.url}`,'b'.repeat(40),Date.parse(time))
    expect(operation.registry.versions.some(value=>value.id==='dpl_AAAAAAAA')).toBe(false)
    expect(operation.registry.versions.some(value=>value.id==='dpl_aaaaaaaa')).toBe(true)
  })
  it.each(['no-capacity','wrong-revision','changed-observation','changed-current','wrong-archive','rewritten-history','busy','recent-unknown'] as const)('stops before registration when compaction readback has %s',async fault=>{
    const f=reservationFixture(),writer=f.clients.writer,before=structuredClone(f.state.registry)
    f.clients.writer=vi.fn(async(method,payload)=>{const result=await writer(method,payload);if(payload?.action==='compact-registry'){
      if(fault==='no-capacity')f.state.registry=before
      if(fault==='wrong-revision')f.state.registry.revision++
      if(fault==='changed-observation')f.state.registry.observedAt='2026-10-26T00:00:00.000Z'
      if(fault==='changed-current')f.state.registry.currentId=f.state.registry.versions[1].id
      if(fault==='wrong-archive')f.state.registry.versions=before.versions.filter(value=>value.id!==before.versions[1].id)
      if(fault==='rewritten-history')f.state.registry.versions[1].proofSha256='f'.repeat(64)
      if(fault==='busy')f.state.command=f.operation.command
      if(fault==='recent-unknown')f.state.recentCommands=[{...f.operation.command,status:'uncertain'}]
    }return result})
    await expect(reserveGithubPromotion(f.clients,`https://${f.operation.target.url}`,'b'.repeat(40),Date.parse(time))).rejects.toThrow('release_compaction_unconfirmed')
    expect(vi.mocked(f.clients.writer).mock.calls.some(([,payload])=>payload?.action==='sync-registry'||payload?.action==='reserve-promotion')).toBe(false)
    expect(f.clients.assignAlias).not.toHaveBeenCalled()
  })
  it('does not archive when capacity is available or the exact target is already in the hot registry',async()=>{
    for(const f of [reservationFixture(19),reservationFixture(20,true)]){
      await reserveGithubPromotion(f.clients,`https://${f.operation.target.url}`,'b'.repeat(40),Date.parse(time))
      expect(vi.mocked(f.clients.writer).mock.calls.some(([,payload])=>payload?.action==='compact-registry')).toBe(false)
    }
  })
})
describe('fixed-project REST alias transport',()=>{
  it('reads the fixed alias then qualifies its immutable deployment without using account/user APIs',async()=>{
    const f=fixture(),calls:string[]=[],fetcher=vi.fn(async(input:RequestInfo|URL)=>{const url=new URL(String(input));calls.push(url.href);expect(url.searchParams.get('teamId')).toBe(owner);return Response.json(url.pathname.startsWith('/v4/aliases/')?{alias,projectId:project,deploymentId:f.operation.previous.id}:f.operation.previous)})
    expect(await currentGithubAliasTarget(createVercelAliasClients('unit-token',fetcher))).toBe(f.operation.previous.url)
    expect(calls.map(value=>new URL(value).pathname)).toEqual([`/v4/aliases/${alias}`,`/v13/deployments/${f.operation.previous.id}`]);expect(calls.join(' ')).not.toMatch(/\/user|\/account/)
    await expect(currentGithubAliasTarget({...f.clients,metadata:async()=>({...f.operation.previous,ownerId:'team_wrong'})})).rejects.toThrow('release_ownership_invalid')
  })
  it('posts only the fixed alias body and team to the selected deployment, with no redirects or retries',async()=>{
    const fetcher=vi.fn(async(input:RequestInfo|URL,init?:RequestInit)=>{const url=new URL(String(input));expect(url.pathname).toBe('/v2/deployments/dpl_target12345/aliases');expect(url.searchParams.get('teamId')).toBe(owner);expect(init?.method).toBe('POST');expect(init?.redirect).toBe('error');expect(JSON.parse(String(init?.body))).toEqual({alias});return Response.json({alias,uid:'alias_uid',oldDeploymentId:'dpl_previous123'})})
    expect(await createVercelAliasClients('unit-token',fetcher).assignAlias('dpl_target12345',alias)).toMatchObject({outcome:'accepted',httpStatus:200});expect(fetcher).toHaveBeenCalledTimes(1)
  })
  it.each([403,409,500])('does not confuse HTTP %s rejection/unknown with assignment success',async status=>{
    const fetcher=vi.fn(async()=>new Response('provider failure',{status})),result=await createVercelAliasClients('unit-token',fetcher).assignAlias('dpl_target12345',alias)
    expect(result.outcome).toBe(status===500?'unknown':'rejected');expect(fetcher).toHaveBeenCalledTimes(1)
  })
  it('treats timeouts, malformed success and explicit error payloads as unknown without retry',async()=>{
    for(const response of [async()=>{throw new Error('lost response')},async()=>new Response('not json'),async()=>Response.json({alias,uid:'uid',error:{code:'partial_error'}})]){
      const fetcher=vi.fn(response);expect((await createVercelAliasClients('unit-token',fetcher).assignAlias('dpl_target12345',alias)).outcome).toBe('unknown');expect(fetcher).toHaveBeenCalledTimes(1)
    }
  })
})
describe('common writer guarded REST assignment',()=>{
  it('checks fresh target ownership and claim immediately before durable send reservation and POST',async()=>{
    const f=fixture();await assignGithubAlias(f.clients,f.operation,'promote',f.hooks)
    expect(f.clients.metadata).toHaveBeenCalledWith(f.operation.target.id);expect(f.hooks.beforeSend).toHaveBeenCalledTimes(2);expect(f.receipts[0]).toMatchObject({outcome:'accepted',readbackRequired:true,targetId:f.operation.target.id})
    expect(vi.mocked(f.hooks.beforeSend).mock.invocationCallOrder[0]).toBeLessThan(vi.mocked(f.clients.assignAlias!).mock.invocationCallOrder[0])
    expect(vi.mocked(f.clients.alias).mock.invocationCallOrder[0]).toBeLessThan(vi.mocked(f.hooks.beforeSend).mock.invocationCallOrder[0])
  })
  it('does not POST after a lost claim, wrong owner or failed immutable send marker',async()=>{
    for(const mode of ['claim','owner','marker']){const f=fixture();if(mode==='claim')f.clients.writer=async()=>({controlEnabled:false});if(mode==='owner')f.clients.metadata=async()=>({...f.operation.target,projectId:'prj_wrong'});if(mode==='marker')f.hooks.beforeSend=vi.fn(async()=>{throw new Error('EEXIST')});await expect(assignGithubAlias(f.clients,f.operation,'promote',f.hooks)).rejects.toThrow();expect(f.clients.assignAlias).not.toHaveBeenCalled()}
  })
  it('registers the canonical baseline in the immutable claim and restores a split baseline in reverse order', async () => {
    const f = reservationFixture(19)
    const operation = await reserveGithubPromotion(f.clients, 'https://' + f.operation.target.url, 'b'.repeat(40), Date.parse(time))
    expect(operation.command.reason).toContain(canonical + ' from ' + operation.canonicalPrevious.id)
    await assignGithubAlias(f.clients, operation, 'promote', f.hooks)
    expect(f.assignments).toEqual({ [alias]: operation.target.id, [canonical]: operation.target.id })
    await assignGithubAlias(f.clients, operation, 'compensate', f.hooks, new Set([alias, canonical]))
    expect(f.receipts.map(item => [item.alias, item.targetId])).toEqual([
      [alias, operation.target.id], [canonical, operation.target.id],
      [canonical, operation.canonicalPrevious.id], [alias, operation.previous.id],
    ])
    expect(f.assignments).toEqual({ [alias]: operation.previous.id, [canonical]: operation.canonicalPrevious.id })
  })
  it('never sends to unrelated hosts or follows redirects on the custom domain', async () => {
    const fetcher = vi.fn(async () => Response.json({ alias: canonical, projectId: project, deploymentId: 'dpl_canonical123', redirect: 'other.invalid' }))
    const api = createVercelAliasClients('test', fetcher)
    await expect(api.assignAlias('dpl_target12345', 'other.invalid' as typeof canonical)).rejects.toThrow('release_input_invalid')
    expect(fetcher).not.toHaveBeenCalled()
    await expect(api.alias(canonical)).rejects.toThrow('release_ownership_invalid')
  })
  it('checks the project, owner, readiness and production status of a distinct custom domain before registration', async () => {
    for (const fault of [{ projectId: 'other' }, { ownerId: 'other' }, { target: 'preview' }, { readyState: 'ERROR' }]) {
      const f = reservationFixture(19)
      Object.assign(f.operation.canonicalPrevious, fault)
      await expect(reserveGithubPromotion(f.clients, 'https://' + f.operation.target.url, 'b'.repeat(40))).rejects.toThrow()
      expect(f.clients.writer).toHaveBeenCalledTimes(1)
      expect(f.clients.assignAlias).not.toHaveBeenCalled()
    }
  })
  it('rejects a changed rollback baseline or a lost claim on the second POST', async () => {
    const tampered = fixture()
    tampered.operation.canonicalPrevious.id = 'dpl_unrelated123'
    await expect(assignGithubAlias(tampered.clients, tampered.operation, 'promote', tampered.hooks)).rejects.toThrow('release_operation_invalid')
    expect(tampered.clients.assignAlias).not.toHaveBeenCalled()
    const f = fixture()
    f.hooks.saveResult.mockImplementationOnce(async () => { f.clients.writer = async () => ({ controlEnabled: false }) })
    await expect(assignGithubAlias(f.clients, f.operation, 'promote', f.hooks)).rejects.toThrow('release_control_disabled')
    expect(f.clients.assignAlias).toHaveBeenCalledTimes(1)
    expect(f.assignments[canonical]).toBe(f.operation.canonicalPrevious.id)
  })
  it('compensates only the accepted first write after the custom domain was rejected', async () => {
    const f = fixture()
    const post = f.clients.assignAlias!
    f.clients.assignAlias = vi.fn<NonNullable<GithubWriterClients['assignAlias']>>(async (id, host) =>
      host === canonical ? { outcome: 'rejected', httpStatus: 403 } : post(id, host))
    await expect(assignGithubAlias(f.clients, f.operation, 'promote', f.hooks)).rejects.toThrow('release_alias_assignment_rejected')
    await assignGithubAlias(f.clients, f.operation, 'compensate', f.hooks, new Set([alias]))
    expect(vi.mocked(f.clients.assignAlias).mock.calls).toEqual([
      [f.operation.target.id, alias], [f.operation.target.id, canonical], [f.operation.previous.id, alias],
    ])
    expect((await finishGithubPromotion(f.clients, f.operation, 'failed')).outcome).toBe('failed')
  })
  it('never overwrites an external move, including one that points at the candidate', async () => {
    const f = fixture()
    f.hooks.saveResult.mockImplementationOnce(async () => { f.assignments[canonical] = f.operation.target.id })
    await expect(assignGithubAlias(f.clients, f.operation, 'promote', f.hooks)).rejects.toThrow('release_current_changed')
    await expect(assignGithubAlias(f.clients, f.operation, 'compensate', f.hooks, new Set([alias]))).rejects.toThrow('release_current_changed')
    expect(f.clients.assignAlias).toHaveBeenCalledTimes(1)
  })
  it('does not reassign or compensate a canonical domain that already served this candidate', async () => {
    const f = reservationFixture(19)
    f.assignments[canonical] = f.operation.target.id
    const operation = await reserveGithubPromotion(f.clients, 'https://' + f.operation.target.url, 'b'.repeat(40))
    await assignGithubAlias(f.clients, operation, 'promote', f.hooks)
    await assignGithubAlias(f.clients, operation, 'compensate', f.hooks, new Set([alias]))
    expect(f.receipts.map(receipt => receipt.alias)).toEqual([alias, alias])
    expect(f.assignments[canonical]).toBe(f.operation.target.id)
  })
  it('only completes when both readbacks prove the requested transition', async () => {
    const f = fixture()
    f.assignments[alias] = f.operation.target.id
    expect((await finishGithubPromotion(f.clients, f.operation, 'completed')).outcome).toBe('uncertain')
    f.assignments[canonical] = f.operation.target.id
    expect((await finishGithubPromotion(f.clients, f.operation, 'completed')).outcome).toBe('completed')
    f.assignments[alias] = f.operation.previous.id
    expect((await finishGithubPromotion(f.clients, f.operation, 'failed')).outcome).toBe('uncertain')
  })
  it('marks a provider old-target race as unknown', async () => {
    const f = fixture()
    f.clients.assignAlias = async () => ({ outcome: 'accepted', httpStatus: 200, oldDeploymentId: 'dpl_unexpected123' })
    await expect(assignGithubAlias(f.clients, f.operation, 'promote', f.hooks)).rejects.toThrow('release_alias_mutation_unknown')
    expect(f.receipts[0].outcome).toBe('unknown')
  })
  it.each([alias, canonical] as const)('keeps a crash or unknown send pending on %s even after a stale readback', async host => {
    const directory = await mkdtemp(join(tmpdir(), 'studyinchina-alias-marker-'))
    try {
      const f = fixture()
      const attempt = { commandId: f.operation.command.commandId, targetId: f.operation.target.id, alias: host, mode: 'promote' }
      const suffix = host === alias ? 'promote.json' : 'promote-canonical.json'
      await writeFile(join(directory, 'alias-attempt-' + suffix), JSON.stringify(attempt))
      expect(await githubAliasMutationStatus(directory, f.operation)).toBe('pending')
      for (const fault of [{ outcome: 'unknown' }, { outcome: 'accepted', alias: 'unrelated.invalid' }, { outcome: 'rejected', commandId: 'wrong' }]) {
        await writeFile(join(directory, 'alias-result-' + suffix), JSON.stringify({ ...attempt, ...fault }))
        expect(await githubAliasMutationStatus(directory, f.operation)).toBe('pending')
      }
      await writeFile(join(directory, 'alias-result-' + suffix), JSON.stringify({ ...attempt, outcome: 'rejected' }))
      expect(await githubAliasMutationStatus(directory, f.operation)).toBe('safe')
    } finally { await rm(directory, { recursive: true, force: true }) }
  })
  it('reports only known failure codes and HTTP statuses, even for private Worker responses', async () => {
    const environment = { NODE_ENV: 'test', ADMIN_TELEMETRY_URL: 'https://studyinchina-catalog-api.example.workers.dev/internal/v1/admin-telemetry',
      ADMIN_TELEMETRY_TOKEN_HOST: 'studyinchina-catalog-api.example.workers.dev',
      ADMIN_TELEMETRY_TOKEN: 'private-token'.repeat(4), VERCEL_TOKEN: 'private-vercel' } as NodeJS.ProcessEnv
    for (const code of ['release_registry_stale', 'private-secret', 'release_conflict\n::warning::private']) {
      const clients = environmentClients(environment, async () => Response.json({ error: code, details: environment }, { status: 409 }))
      expect(await clients.writer('GET').catch(releaseDiagnostic)).toBe(code === 'release_registry_stale' ? 'worker HTTP 409 release_registry_stale' : 'worker HTTP 409')
    }
    expect(releaseDiagnostic(new Error('release_writer_busy'))).toBe('release_writer_busy')
    expect(releaseDiagnostic(new Error('release_writer_busy\nprivate'))).toBe('release_unexpected_failure')
  })
  it('sends credentials only to the legacy default or the independently pinned Worker', async () => {
    const env: NodeJS.ProcessEnv = { NODE_ENV: 'test', ADMIN_TELEMETRY_TOKEN: 'test-only'.repeat(5), VERCEL_TOKEN: 'test-only' }
    const original = 'studyinchina-catalog-api.13022037121.workers.dev'
    const migrated = 'studyinchina-catalog-api.yanghanyu2023.workers.dev'
    const fetcher = vi.fn(async () => Response.json({}))
    env.ADMIN_TELEMETRY_URL = 'https://' + migrated + '/internal/v1/admin-telemetry'
    expect(() => environmentClients(env, fetcher)).toThrow('release_telemetry_pin_mismatch')
    expect(() => environmentClients({ ...env, ADMIN_TELEMETRY_TOKEN_HOST: original }, fetcher)).toThrow('release_telemetry_pin_mismatch')
    expect(fetcher).not.toHaveBeenCalled()
    await environmentClients({ ...env, ADMIN_TELEMETRY_TOKEN_HOST: migrated }, fetcher).writer('GET')
    env.ADMIN_TELEMETRY_URL = 'https://' + original + '/internal/v1/admin-telemetry'
    await environmentClients(env, fetcher).writer('GET')
    expect(fetcher).toHaveBeenCalledTimes(2)
  })
})
