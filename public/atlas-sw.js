/* global self, caches */

const CACHE_PREFIX = 'studycn-offline-shell:'
const CACHE = `${CACHE_PREFIX}v1`
const SHELL = '/saved-offline.html'
const SHELL_ASSETS = [SHELL, '/saved-offline.css', '/saved-offline.js']
const LOCALE = /^\/(en|zh|ru|de|fr|es)(?:\/favorites)?\/?$/

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE)
    await cache.addAll(SHELL_ASSETS.map((path) => new Request(path, {
      cache: 'reload', credentials: 'omit', redirect: 'error',
    })))
    await self.skipWaiting()
  })())
})

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const names = await caches.keys()
    await Promise.all(names.filter((name) => name.startsWith(CACHE_PREFIX) && name !== CACHE)
      .map((name) => caches.delete(name)))
    await self.clients.claim()
  })())
})

async function fromShell(path) {
  const cache = await caches.open(CACHE)
  return (await cache.match(path)) ?? Response.error()
}

self.addEventListener('fetch', (event) => {
  const { request } = event
  const url = new URL(request.url)
  if (request.method !== 'GET' || url.origin !== self.location.origin) return

  // Cache neither Next.js app responses nor account, CV, API, or contact requests.
  if (url.pathname === SHELL && request.mode === 'navigate') {
    event.respondWith(fromShell(SHELL))
  } else if (!url.search && (url.pathname === '/saved-offline.js' || url.pathname === '/saved-offline.css')) {
    event.respondWith(fromShell(url.pathname))
  } else if (request.mode === 'navigate' && (url.pathname === '/' || LOCALE.test(url.pathname))) {
    event.respondWith(fetch(request).catch(() => fromShell(SHELL)))
  }
})
