import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { createServer } from 'node:net'
import { setTimeout as delay } from 'node:timers/promises'
import { resolve } from 'node:path'

// Test the actual production build on loopback with the bundled catalog.
// Remote feed/network availability must not determine whether a PR passes.
const host = '127.0.0.1'
const env = { ...process.env, PROGRAM_FEED_ENABLED: 'false', NEXT_TELEMETRY_DISABLED: '1',
  NEXT_PUBLIC_SITE_URL: 'https://studyinchinaatlas.com', VERCEL_ENV: 'production' }
const reservation = createServer()
reservation.listen(0, host)
await once(reservation, 'listening')
const port = String(reservation.address().port)
await new Promise(done => reservation.close(done))

const start = args => spawn(process.execPath, args, { env, stdio: 'inherit', windowsHide: true })
// NextURL normalizes 127.0.0.1 to localhost. Use that same server origin
// so an internal cache rewrite doesn't become a second HTTP request to
// the protected snapshot path. Keep the audit and listener on IPv4 loopback.
const next = start(['--dns-result-order=ipv4first', resolve('node_modules/next/dist/bin/next'),
  'start', '-H', 'localhost', '-p', port])
let audit
const stop = () => { audit?.kill(); next.kill() }
process.once('SIGINT', stop)
process.once('SIGTERM', stop)
try {
  const end = Date.now() + 60_000
  for (;;) {
    if (next.exitCode !== null || next.signalCode || Date.now() > end) throw Error('Production build did not start')
    const response = await fetch('http://' + host + ':' + port + '/robots.txt', {
      redirect: 'manual', signal: AbortSignal.timeout(2500),
    }).catch(() => undefined)
    await response?.body?.cancel()
    if (response?.ok) break
    await delay(350)
  }
  const full = process.argv.includes('--full')
  audit = start([resolve('node_modules/tsx/dist/cli.mjs'), 'scripts/quality/audit-discovery.ts', '--port', port,
    ...(full ? ['--links'] : ['--journeys-only', '--sample=12'])])
  const [code] = await once(audit, 'exit')
  process.exitCode = code ?? 1
} finally {
  stop()
}
