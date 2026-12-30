import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'

const PROJECT = 'prj_AgYJcsuat4kmLiinlvcBbZsYY3cg'
const TEAM = 'team_o5qghzfTOk24QwoYANzJ8hNH'
const ALIAS = 'studyinchina.vercel.app'
const DEFAULT_TELEMETRY_HOST = 'studyinchina-catalog-api.13022037121.workers.dev'

// Never forward a provider message, failed URL, command reason or response body to Actions.
class PublishingCheckError extends Error {
  constructor(code, details = {}) {
    super(code)
    this.details = details
  }
}

/** GET-only credential check. Raw provider responses and credentials never leave this function. */
export async function checkPublishingAuthentication(environment = process.env, transport = fetch) {
  const admin = environment.ADMIN_TELEMETRY_TOKEN, vercel = environment.VERCEL_TOKEN
  // The host is an independent deployment pin. A URL change alone must never
  // move the credential; the old deployment remains the compatible default.
  const host = environment.ADMIN_TELEMETRY_TOKEN_HOST || DEFAULT_TELEMETRY_HOST
  const telemetry = `https://${host}/internal/v1/admin-telemetry`
  if (!admin || admin.length < 32 || !vercel || vercel.length < 20
    || !/^studyinchina-catalog-api\.[a-z0-9-]+\.workers\.dev$/u.test(host)
    || environment.ADMIN_TELEMETRY_URL !== telemetry) {
    throw new PublishingCheckError('publishing_credentials_missing_or_target_invalid')
  }
  const read = async (service, url, token) => {
    let response
    try {
      response = await transport(url, { method: 'GET', redirect: 'error', cache: 'no-store',
        headers: { Authorization: `Bearer ${token}` }, signal: AbortSignal.timeout(15000) })
      if (!response.ok || !response.body || Number(response.headers.get('content-length')) > 512 * 1024) throw new Error()
      const reader = response.body.getReader(), chunks = []; let bytes = 0
      try {
        for (;;) {
          const item = await reader.read(); if (item.done) break
          bytes += item.value.byteLength
          if (bytes > 512 * 1024) { await reader.cancel(); throw new Error() }
          chunks.push(item.value)
        }
      } finally { reader.releaseLock() }
      return JSON.parse(Buffer.concat(chunks).toString('utf8'))
    } catch {
      throw new PublishingCheckError('publishing_authenticated_read_failed', {
        service, httpStatus: Number.isInteger(response?.status) ? response.status : null,
      })
    }
  }
  const api = path => `https://api.vercel.com${path}?teamId=${TEAM}`
  const project = await read('project', api(`/v9/projects/${PROJECT}`), vercel)
  if (project.id !== PROJECT || project.accountId !== TEAM) throw new PublishingCheckError('publishing_project_ownership_mismatch')
  const alias = await read('alias', api(`/v4/aliases/${ALIAS}`), vercel)
  const writer = await read('writer', new URL('/internal/v1/admin-releases?writer=1', telemetry).href, admin)
  const registry = writer?.state?.registry
  const command = writer?.state?.command
  const status = !command ? null : ['pending', 'claimed', 'completed', 'failed', 'uncertain', 'rejected'].includes(command.status)
    ? command.status : 'invalid'
  const checks = {
    aliasValid: alias?.projectId === PROJECT && /^dpl_[A-Za-z0-9]+$/u.test(alias.deploymentId ?? ''),
    controlEnabled: writer?.controlEnabled === true,
    registryPresent: Boolean(registry),
    projectMatches: registry?.projectId === PROJECT,
    aliasMatches: registry?.alias === ALIAS,
    deploymentMatches: Boolean(registry?.currentId) && registry.currentId === alias?.deploymentId,
    revisionValid: Number.isSafeInteger(registry?.revision) && registry.revision >= 0,
    commandValid: status !== 'invalid',
  }
  if (!Object.values(checks).every(Boolean)) {
    const deploymentId = value => typeof value === 'string' && /^dpl_[A-Za-z0-9]{24,32}$/u.test(value) ? value : null
    const versions = Array.isArray(registry?.versions) ? registry.versions : []
    throw new PublishingCheckError('publishing_registry_or_live_alias_mismatch', {
      ...checks, commandStatus: status, versions: versions.length,
      revision: checks.revisionValid ? registry.revision : null,
      registeredId: checks.projectMatches && checks.aliasMatches ? deploymentId(registry.currentId) : null,
      observedId: checks.aliasValid ? deploymentId(alias.deploymentId) : null,
      observedRegistered: checks.aliasValid && versions.some(entry => entry?.id === alias.deploymentId),
      priorOutcomeMatches: command?.result?.actualCurrentId === registry?.currentId && status === 'completed',
    })
  }
  return { authenticatedReadsPassed: true, checkedAt: new Date().toISOString(), projectId: PROJECT, ownerId: TEAM,
    deploymentId: alias.deploymentId, controlEnabled: true, revision: writer.state.registry.revision,
    commandStatus: writer.state.command?.status ?? null, cloudMutations: 0,
    limitation: 'Read-only credential verification does not authorize or perform a deployment, alias change, or CI override.' }
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  checkPublishingAuthentication().then(value => console.log(JSON.stringify(value))).catch(error => {
    const failure = error instanceof PublishingCheckError ? { code: error.message, ...error.details } : { code: 'publishing_check_failed' }
    console.error(JSON.stringify({ ...failure, cloudMutations: 0 }))
    process.exitCode = 1
  })
}
