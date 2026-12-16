import { execFileSync, spawnSync } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { programWithdrawalReason } from '../../src/lib/program-publication-policy.mjs'
import { loadProgramFeed, preserveScopedFields, sanitizeProgram, writeProgramFeed } from '../ingestion/program-catalog-feed.mjs'
import { recoverSicasDegree } from './sicas-parser.mjs'

function batchGitJson(repoDir, specs) {
  if (!specs.length) return []
  const input = specs.join('\n') + '\n'
  const res = spawnSync('git', ['-C', repoDir, 'cat-file', '--batch'], { input, maxBuffer: 256 * 1024 * 1024 })
  if (res.status !== 0) throw new Error(`git_cat_file_failed:${res.stderr?.toString('utf8') || res.status}`)
  const buf = res.stdout
  const out = []
  let offset = 0
  for (let i = 0; i < specs.length; i++) {
    const nl = buf.indexOf(10, offset)
    if (nl < 0) throw new Error(`git_cat_file_truncated:${specs[i]}`)
    const header = buf.slice(offset, nl).toString('utf8')
    offset = nl + 1
    if (header.endsWith(' missing')) throw new Error(`git_object_missing:${specs[i]}`)
    const size = Number(header.split(' ')[2])
    const body = buf.slice(offset, offset + size).toString('utf8')
    offset += size + 1
    out.push(JSON.parse(body))
  }
  return out
}

export function readFeedFromGitRef(repoDir, gitRef) {
  const root = resolve(repoDir)
  const manifest = JSON.parse(execFileSync('git', ['-C', root, 'show', `${gitRef}:manifest.json`], {
    maxBuffer: 20 * 1024 * 1024,
    encoding: 'utf8',
  }))
  const shards = batchGitJson(root, manifest.indexShards.map(shard => `${gitRef}:${shard.path}`))
  const records = []
  const detailSpecs = []
  const detailPositions = []
  for (const shard of shards) {
    for (const row of shard.programs) {
      if (row.status === 'extracted' && row.detail?.path) {
        detailPositions.push(records.length)
        detailSpecs.push(`${gitRef}:${row.detail.path}`)
        records.push(null)
      } else {
        records.push(row)
      }
    }
  }
  for (let start = 0; start < detailSpecs.length; start += 2000) {
    const batch = batchGitJson(root, detailSpecs.slice(start, start + 2000))
    for (let j = 0; j < batch.length; j++) {
      records[detailPositions[start + j]] = batch[j]
    }
  }
  const state = JSON.parse(execFileSync('git', ['-C', root, 'show', `${gitRef}:${manifest.state.path}`], {
    maxBuffer: 20 * 1024 * 1024,
    encoding: 'utf8',
  }))
  let vercelConfig = null
  try {
    vercelConfig = execFileSync('git', ['-C', root, 'show', `${gitRef}:vercel.json`], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] })
  } catch { /* optional */ }
  return { manifest, records, state, vercelConfig }
}

export function recoverRecordDegree(record) {
  if (!record || record.provider !== 'SICAS' || record.status !== 'extracted') return { record, recovered: null }
  if (record.fields?.degree?.trim() || programWithdrawalReason(record)) return { record, recovered: null }
  const recovered = recoverSicasDegree(record)
  if (!recovered) return { record, recovered: null }

  const updated = structuredClone(record)
  updated.fields = { ...updated.fields, degree: recovered.degree }
  updated.fieldEvidence = {
    ...(updated.fieldEvidence || {}),
    degree: {
      text: recovered.evidenceText,
      selector: recovered.selector,
      sourceUrl: record.sourceUrl,
      evidenceHash: record.evidenceHash,
      fetchedAt: record.fetchedAt,
      ...(record.archiveSha256 && record.archiveSha256 === record.evidenceHash ? { archiveSha256: record.archiveSha256 } : {}),
    },
  }

  const sanitized = sanitizeProgram(updated, { requireFieldEvidence: true })
  if (!preserveScopedFields(record, structuredClone(sanitized))) {
    throw new Error(`degree_recovery_scope_failed:${record.id}`)
  }
  return { record: sanitized, recovered }
}

export function recoverFeedDegrees(records) {
  const stats = {
    totalRecords: records.length,
    sicasExtracted: 0,
    withdrawnSkipped: 0,
    beforePresent: 0,
    beforeMissing: 0,
    recoveredTotal: 0,
    recoveredByRule: {},
    recoveredByDegree: {},
    afterPresent: 0,
    remainingMissing: 0,
  }
  const updatedRecords = []
  const recoveredIds = []

  for (const record of records) {
    if (record.provider === 'SICAS' && record.status === 'extracted') {
      stats.sicasExtracted++
      if (programWithdrawalReason(record)) {
        stats.withdrawnSkipped++
        updatedRecords.push(record)
        continue
      }
      if (record.fields?.degree?.trim()) {
        stats.beforePresent++
        stats.afterPresent++
        updatedRecords.push(record)
        continue
      }
      stats.beforeMissing++
      const { record: next, recovered } = recoverRecordDegree(record)
      if (recovered) {
        stats.recoveredTotal++
        stats.afterPresent++
        stats.recoveredByRule[recovered.reason] = (stats.recoveredByRule[recovered.reason] || 0) + 1
        stats.recoveredByDegree[recovered.degree] = (stats.recoveredByDegree[recovered.degree] || 0) + 1
        recoveredIds.push(record.id)
      } else {
        stats.remainingMissing++
      }
      updatedRecords.push(next)
    } else {
      updatedRecords.push(record)
    }
  }

  return { records: updatedRecords, stats, recoveredIds }
}

export function runDegreeRecovery({ feedDir, gitRef, repoDir = '.', outDir, dryRun = false, apply = false, generatedAt } = {}) {
  if (!feedDir && !gitRef) throw new Error('degree_recovery_source_required')
  const loaded = feedDir ? loadProgramFeed(resolve(feedDir)) : readFeedFromGitRef(repoDir, gitRef)
  const { records, stats, recoveredIds } = recoverFeedDegrees(loaded.records)
  const nextState = structuredClone(loaded.state)
  if (nextState.fieldBackfill?.degree) {
    for (const id of recoveredIds) {
      delete nextState.fieldBackfill.degree.awaiting_source_check?.[id]
      delete nextState.fieldBackfill.degree.explicit_degree_missing?.[id]
      delete nextState.fieldBackfill.degree.checked_hashes?.[id]
      delete nextState.fieldBackfill.degree.unchanged_degree_missing?.[id]
    }
  }
  if (nextState.monitor && stats.recoveredTotal > 0) {
    nextState.monitor = { ...nextState.monitor, eligibleWindowsWithoutGrowth: 0, reason: null, grew: true }
  }

  const shouldWrite = !dryRun && Boolean(apply || outDir)
  let manifest = loaded.manifest
  let targetDir = null

  if (shouldWrite) {
    targetDir = resolve(outDir || feedDir)
    mkdirSync(targetDir, { recursive: true })
    if (!existsSync(join(targetDir, 'vercel.json'))) {
      const vercelBody = loaded.vercelConfig
        || (feedDir && existsSync(join(resolve(feedDir), 'vercel.json')) ? readFileSync(join(resolve(feedDir), 'vercel.json'), 'utf8') : null)
        || (JSON.stringify({ git: { deploymentEnabled: false } }) + '\n')
      writeFileSync(join(targetDir, 'vercel.json'), vercelBody)
    }
    manifest = writeProgramFeed(targetDir, {
      records,
      state: nextState,
      receipts: [],
      generatedAt: generatedAt || new Date().toISOString(),
      publicIndex: true,
    })
    loadProgramFeed(targetDir)
  }

  return {
    stats,
    written: shouldWrite,
    targetDir,
    manifestRevision: manifest.revision,
    publication: manifest.publication || null,
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const args = process.argv.slice(2)
  const option = flag => {
    const idx = args.indexOf(flag)
    return idx >= 0 && args[idx + 1] && !args[idx + 1].startsWith('--') ? args[idx + 1] : undefined
  }
  const feedDir = option('--feed-dir')
  const gitRef = option('--git-ref')
  const repoDir = option('--repo') || '.'
  const outDir = option('--out-dir')
  const apply = args.includes('--apply')
  const dryRun = args.includes('--dry-run') || (!apply && !outDir)

  if (!feedDir && !gitRef) {
    throw new Error('Usage: node scripts/harvest/sicas-degree-recovery.mjs (--feed-dir <dir> | --git-ref <ref>) [--repo <dir>] [--out-dir <dir>] [--dry-run | --apply]')
  }

  const result = runDegreeRecovery({ feedDir, gitRef, repoDir, outDir, dryRun, apply })
  const output = args.includes('--verbose')
    ? result
    : {
        stats: result.stats,
        written: result.written,
        targetDir: result.targetDir,
        manifestRevision: result.manifestRevision,
        publication: result.publication ? {
          revision: result.publication.revision,
          visibleCount: result.publication.visibleCount,
          withdrawnCount: result.publication.withdrawnIds?.length ?? 0,
          shardCount: result.publication.indexShards?.length ?? 0,
          quality: result.publication.quality,
        } : null,
      }
  console.log(JSON.stringify(output, null, 2))
}
