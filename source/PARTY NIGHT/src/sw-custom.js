/**
 * Party Night — Custom Service Worker
 * File: public/sw-custom.js
 *
 * This file is injected into the Workbox-generated SW via
 * vite-plugin-pwa's `injectManifest` strategy.
 *
 * For projects using `generateSW` strategy (default), add this logic
 * to workbox.importScripts in vite.config.js, or switch to injectManifest.
 *
 * If using generateSW (simpler), this file documents what Workbox handles
 * automatically plus the custom logic you need to add manually.
 */

// ─── Cache names ──────────────────────────────────────────────────────────────
const CACHE_VERSION  = 'v1.0.0'
const CACHE_STATIC   = `pn-static-${CACHE_VERSION}`
const CACHE_DYNAMIC  = `pn-dynamic-${CACHE_VERSION}`
const CACHE_FONTS    = `pn-fonts-${CACHE_VERSION}`
const CACHE_IMAGES   = `pn-images-${CACHE_VERSION}`

// Everything needed for the app to work completely offline
const PRECACHE_URLS = [
  '/',
  '/index.html',
  '/manifest.webmanifest',
  '/icons/icon-192.png',
  '/icons/icon-512.png',
  '/icons/logo_icon_512.svg',
  '/offline.html',
]

const OFFLINE_FALLBACK_PAGE = '/offline.html'

// ─── Install — precache shell ─────────────────────────────────────────────────
self.addEventListener('install', event => {
  console.log('[SW] Installing Party Night Service Worker', CACHE_VERSION)

  event.waitUntil(
    caches.open(CACHE_STATIC).then(cache => {
      console.log('[SW] Pre-caching app shell')
      return cache.addAll(PRECACHE_URLS)
    }).then(() => {
      // Skip the waiting phase — become active immediately
      return self.skipWaiting()
    })
  )
})

// ─── Activate — clean old caches ─────────────────────────────────────────────
self.addEventListener('activate', event => {
  console.log('[SW] Activating Party Night Service Worker', CACHE_VERSION)

  const CURRENT_CACHES = [CACHE_STATIC, CACHE_DYNAMIC, CACHE_FONTS, CACHE_IMAGES]

  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames
          .filter(name => !CURRENT_CACHES.includes(name))
          .map(name => {
            console.log('[SW] Deleting old cache:', name)
            return caches.delete(name)
          })
      )
    }).then(() => {
      // Take control of all open tabs immediately
      return self.clients.claim()
    })
  )
})

// ─── Fetch — routing strategies ───────────────────────────────────────────────
self.addEventListener('fetch', event => {
  const { request } = event
  const url = new URL(request.url)

  // Only handle same-origin and known CDN requests
  if (!isHandledRequest(url, request)) return

  // ── Strategy routing ────────────────────────────────────────────────────

  // 1. Google Fonts CSS — Stale While Revalidate
  if (url.hostname === 'fonts.googleapis.com') {
    event.respondWith(staleWhileRevalidate(request, CACHE_FONTS))
    return
  }

  // 2. Google Fonts files — Cache First (fonts never change)
  if (url.hostname === 'fonts.gstatic.com') {
    event.respondWith(cacheFirst(request, CACHE_FONTS))
    return
  }

  // 3. Images — Cache First, 30-day TTL
  if (isImageRequest(request)) {
    event.respondWith(cacheFirst(request, CACHE_IMAGES))
    return
  }

  // 4. JS/CSS bundles — Stale While Revalidate (hashed filenames so always fresh)
  if (isStaticAsset(url)) {
    event.respondWith(staleWhileRevalidate(request, CACHE_STATIC))
    return
  }

  // 5. HTML navigations — Network First, fallback to cached shell, then offline page
  if (request.mode === 'navigate') {
    event.respondWith(networkFirstWithOfflineFallback(request))
    return
  }

  // 6. Everything else — Network First
  event.respondWith(networkFirst(request, CACHE_DYNAMIC))
})

// ─── Caching strategies ───────────────────────────────────────────────────────

/** Cache First: serve from cache if available, otherwise fetch and cache. */
async function cacheFirst(request, cacheName) {
  const cached = await caches.match(request)
  if (cached) return cached

  try {
    const response = await fetch(request)
    if (isCacheable(response)) {
      const cache = await caches.open(cacheName)
      cache.put(request, response.clone())
    }
    return response
  } catch {
    return new Response('Offline', { status: 503 })
  }
}

/** Stale While Revalidate: serve from cache immediately, update in background. */
async function staleWhileRevalidate(request, cacheName) {
  const cache = await caches.open(cacheName)
  const cached = await cache.match(request)

  const fetchPromise = fetch(request).then(response => {
    if (isCacheable(response)) {
      cache.put(request, response.clone())
    }
    return response
  }).catch(() => cached)

  return cached ?? fetchPromise
}

/** Network First: try network, fall back to cache. */
async function networkFirst(request, cacheName, timeoutMs = 5000) {
  try {
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), timeoutMs)
    const response = await fetch(request, { signal: controller.signal })
    clearTimeout(timeout)

    if (isCacheable(response)) {
      const cache = await caches.open(cacheName)
      cache.put(request, response.clone())
    }
    return response
  } catch {
    const cached = await caches.match(request)
    return cached ?? new Response('Offline', { status: 503 })
  }
}

/** Network First for navigation: falls back to app shell (/), then offline.html. */
async function networkFirstWithOfflineFallback(request) {
  try {
    const response = await fetch(request)
    if (isCacheable(response)) {
      const cache = await caches.open(CACHE_STATIC)
      cache.put(request, response.clone())
    }
    return response
  } catch {
    // Try exact URL in cache
    const cached = await caches.match(request)
    if (cached) return cached

    // Fall back to app shell (index.html handles all routes via React Router)
    const shell = await caches.match('/index.html') ?? await caches.match('/')
    if (shell) return shell

    // Last resort — offline page
    const offline = await caches.match(OFFLINE_FALLBACK_PAGE)
    return offline ?? new Response('<h1>You are offline</h1>', {
      headers: { 'Content-Type': 'text/html' }
    })
  }
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function isCacheable(response) {
  return response && response.status === 200 && response.type !== 'opaque'
}

function isImageRequest(request) {
  return request.destination === 'image' ||
    /\.(png|jpg|jpeg|gif|svg|webp|ico)(\?.*)?$/.test(new URL(request.url).pathname)
}

function isStaticAsset(url) {
  return /\.(js|css|woff|woff2|ttf|eot)(\?.*)?$/.test(url.pathname)
}

function isHandledRequest(url, request) {
  // Skip non-GET requests
  if (request.method !== 'GET') return false
  // Skip chrome-extension, ws:, data: etc
  if (!['http:', 'https:'].includes(url.protocol)) return false
  return true
}

// ─── Background Sync ─────────────────────────────────────────────────────────
// Queues failed requests (e.g. future analytics/score sync) for retry when online.
self.addEventListener('sync', event => {
  console.log('[SW] Background sync:', event.tag)

  if (event.tag === 'pn-sync-scores') {
    event.waitUntil(syncScores())
  }
})

async function syncScores() {
  // Placeholder — implement when you add a backend score API
  console.log('[SW] Syncing scores in background...')
}

// ─── Push Notifications ───────────────────────────────────────────────────────
// Ready for future "rematch challenge" or "new game mode" pushes.
self.addEventListener('push', event => {
  if (!event.data) return

  let data
  try { data = event.data.json() }
  catch { data = { title: 'Party Night', body: event.data.text(), icon: '/icons/icon-192.png' } }

  const options = {
    body:       data.body   ?? 'You have a new notification',
    icon:       data.icon   ?? '/icons/icon-192.png',
    badge:      data.badge  ?? '/icons/icon-96.png',
    image:      data.image,
    data:       data.url    ?? '/',
    tag:        data.tag    ?? 'pn-notification',
    renotify:   !!data.tag,
    vibrate:    [100, 50, 100],
    actions:    data.actions ?? [],
    timestamp:  data.timestamp ?? Date.now(),
  }

  event.waitUntil(
    self.registration.showNotification(data.title ?? 'Party Night 🎉', options)
  )
})

self.addEventListener('notificationclick', event => {
  event.notification.close()
  const url = event.notification.data ?? '/'

  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then(clientList => {
      // Focus existing window if open
      for (const client of clientList) {
        if (client.url === url && 'focus' in client) {
          return client.focus()
        }
      }
      // Open new window
      if (clients.openWindow) return clients.openWindow(url)
    })
  )
})

// ─── Message handling (from app) ─────────────────────────────────────────────
self.addEventListener('message', event => {
  const { type } = event.data ?? {}

  switch (type) {
    case 'SKIP_WAITING':
      // Called by registerSW.js when user confirms update
      self.skipWaiting()
      break

    case 'GET_VERSION':
      event.ports[0]?.postMessage({ version: CACHE_VERSION })
      break

    case 'CLEAR_CACHE':
      caches.keys().then(keys => Promise.all(keys.map(k => caches.delete(k))))
        .then(() => event.ports[0]?.postMessage({ ok: true }))
      break
  }
})
