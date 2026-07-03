/**
 * Party Night — Service Worker Registration
 * File: src/registerSW.js
 *
 * Import this once in main.jsx:
 *   import './registerSW'
 *
 * Handles:
 *  - SW registration (production only)
 *  - Update detection → "New version available" toast
 *  - Online/offline status banners
 *  - Install prompt (Android "Add to Home Screen")
 *  - iOS install instructions (Safari doesn't support beforeinstallprompt)
 *  - SW version query
 */

// ─── Only register in production ─────────────────────────────────────────────
if (!('serviceWorker' in navigator)) {
  console.warn('[PWA] Service Workers not supported in this browser.')
} else if (import.meta.env.PROD) {
  registerServiceWorker()
} else {
  console.log('[PWA] SW registration skipped in dev mode.')
}

// ─── Registration ─────────────────────────────────────────────────────────────
async function registerServiceWorker() {
  try {
    const registration = await navigator.serviceWorker.register('/sw.js', {
      scope: '/',
      updateViaCache: 'none',  // always check network for SW updates
    })

    console.log('[PWA] Service Worker registered. Scope:', registration.scope)

    // ── Check for updates every 60 seconds while app is open ───────────────
    const UPDATE_INTERVAL = 60 * 1000
    setInterval(() => registration.update(), UPDATE_INTERVAL)

    // ── Detect when a new SW is waiting ────────────────────────────────────
    if (registration.waiting) {
      // SW was already waiting when we loaded (page was refreshed)
      onNewVersionWaiting(registration.waiting)
    }

    registration.addEventListener('updatefound', () => {
      const newWorker = registration.installing
      if (!newWorker) return

      newWorker.addEventListener('statechange', () => {
        if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
          // A new SW installed while the old one is still in control
          onNewVersionWaiting(newWorker)
        }
      })
    })

    // ── Reload after SW takes control ───────────────────────────────────────
    let refreshing = false
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (!refreshing) {
        refreshing = true
        window.location.reload()
      }
    })

    // ── Query SW version ────────────────────────────────────────────────────
    querySWVersion(registration)

  } catch (err) {
    console.error('[PWA] Service Worker registration failed:', err)
  }
}

// ─── Update notification ──────────────────────────────────────────────────────
function onNewVersionWaiting(worker) {
  console.log('[PWA] New version available.')

  const toast = createUpdateToast(() => {
    // Tell the waiting SW to skip waiting and take control
    worker.postMessage({ type: 'SKIP_WAITING' })
  })

  document.body.appendChild(toast)

  // Auto-show with animation
  requestAnimationFrame(() => {
    requestAnimationFrame(() => toast.classList.add('pn-toast-visible'))
  })
}

function createUpdateToast(onUpdate) {
  injectToastStyles()

  const toast = document.createElement('div')
  toast.className = 'pn-update-toast'
  toast.setAttribute('role', 'alert')
  toast.setAttribute('aria-live', 'polite')

  toast.innerHTML = `
    <div class="pn-toast-icon">🎉</div>
    <div class="pn-toast-body">
      <div class="pn-toast-title">Update ready!</div>
      <div class="pn-toast-sub">New version of Party Night available</div>
    </div>
    <button class="pn-toast-btn" aria-label="Update now">Update</button>
    <button class="pn-toast-close" aria-label="Dismiss">✕</button>
  `

  toast.querySelector('.pn-toast-btn').addEventListener('click', () => {
    dismissToast(toast)
    onUpdate()
  })

  toast.querySelector('.pn-toast-close').addEventListener('click', () => {
    dismissToast(toast)
  })

  // Auto-dismiss after 30s
  setTimeout(() => dismissToast(toast), 30000)

  return toast
}

function dismissToast(toast) {
  toast.classList.remove('pn-toast-visible')
  setTimeout(() => toast.remove(), 400)
}

// ─── Online / Offline banners ─────────────────────────────────────────────────
let offlineBanner = null

function showOfflineBanner() {
  if (offlineBanner) return
  injectToastStyles()

  offlineBanner = document.createElement('div')
  offlineBanner.className = 'pn-offline-banner'
  offlineBanner.setAttribute('role', 'status')
  offlineBanner.innerHTML = `
    <span>📵</span>
    <span>You're offline — Party Night still works!</span>
  `
  document.body.appendChild(offlineBanner)
  requestAnimationFrame(() => {
    requestAnimationFrame(() => offlineBanner.classList.add('pn-banner-visible'))
  })
}

function hideOfflineBanner() {
  if (!offlineBanner) return
  offlineBanner.classList.remove('pn-banner-visible')
  setTimeout(() => {
    offlineBanner?.remove()
    offlineBanner = null
    showOnlineToast()
  }, 400)
}

function showOnlineToast() {
  const toast = document.createElement('div')
  toast.className = 'pn-online-toast'
  toast.setAttribute('role', 'status')
  toast.innerHTML = `<span>✅</span> <span>Back online!</span>`
  document.body.appendChild(toast)
  requestAnimationFrame(() => {
    requestAnimationFrame(() => toast.classList.add('pn-toast-visible'))
  })
  setTimeout(() => {
    toast.classList.remove('pn-toast-visible')
    setTimeout(() => toast.remove(), 400)
  }, 3000)
}

window.addEventListener('online',  hideOfflineBanner)
window.addEventListener('offline', showOfflineBanner)

// Show immediately if already offline on load
if (!navigator.onLine) showOfflineBanner()

// ─── Android Install Prompt ───────────────────────────────────────────────────
// Chrome on Android fires `beforeinstallprompt`. We defer it and show our own UI.
let deferredInstallPrompt = null

window.addEventListener('beforeinstallprompt', event => {
  event.preventDefault()
  deferredInstallPrompt = event
  console.log('[PWA] Install prompt available')

  // Expose on window so any component can trigger it
  window.__pn_installPWA = showInstallPrompt
  window.dispatchEvent(new CustomEvent('pn:install-available'))
})

window.addEventListener('appinstalled', () => {
  console.log('[PWA] App installed!')
  deferredInstallPrompt = null
  window.__pn_installPWA = null
  window.dispatchEvent(new CustomEvent('pn:installed'))
})

async function showInstallPrompt() {
  if (!deferredInstallPrompt) return false

  deferredInstallPrompt.prompt()
  const { outcome } = await deferredInstallPrompt.userChoice
  console.log('[PWA] Install outcome:', outcome)
  deferredInstallPrompt = null
  return outcome === 'accepted'
}

// ─── iOS Install Instructions ─────────────────────────────────────────────────
// Safari doesn't fire `beforeinstallprompt`. Show instructions instead.
function isIOS() {
  return /iphone|ipad|ipod/i.test(navigator.userAgent) &&
    !(window.navigator.standalone)  // already installed
}

function isInStandaloneMode() {
  return window.navigator.standalone === true ||
    window.matchMedia('(display-mode: standalone)').matches
}

if (isIOS() && !isInStandaloneMode()) {
  // Expose so Home component can show the iOS install banner
  window.__pn_isIOS = true
  window.dispatchEvent(new CustomEvent('pn:ios-install-available'))
}

// ─── SW Version query ─────────────────────────────────────────────────────────
function querySWVersion(registration) {
  if (!registration.active) return

  const { port1, port2 } = new MessageChannel()
  port1.onmessage = ({ data }) => {
    console.log('[PWA] SW version:', data.version)
    window.__pn_swVersion = data.version
  }
  registration.active.postMessage({ type: 'GET_VERSION' }, [port2])
}

// ─── Styles ───────────────────────────────────────────────────────────────────
function injectToastStyles() {
  if (document.getElementById('pn-sw-styles')) return

  const style = document.createElement('style')
  style.id = 'pn-sw-styles'
  style.textContent = `
    /* Update toast */
    .pn-update-toast {
      position: fixed;
      bottom: 80px;
      left: 50%;
      transform: translateX(-50%) translateY(20px);
      opacity: 0;
      transition: opacity 0.3s ease, transform 0.3s ease;
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 12px 14px 12px 14px;
      background: #1a1a28;
      border: 1px solid rgba(76,201,240,0.3);
      border-radius: 16px;
      box-shadow: 0 8px 32px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.04) inset;
      z-index: 9999;
      max-width: calc(100vw - 40px);
      width: 340px;
      font-family: 'Inter', sans-serif;
    }

    .pn-update-toast.pn-toast-visible {
      opacity: 1;
      transform: translateX(-50%) translateY(0);
    }

    .pn-toast-icon {
      font-size: 24px;
      flex-shrink: 0;
    }

    .pn-toast-body {
      flex: 1;
      min-width: 0;
    }

    .pn-toast-title {
      font-weight: 700;
      font-size: 13px;
      color: #ffffff;
      margin-bottom: 2px;
    }

    .pn-toast-sub {
      font-size: 11px;
      color: rgba(255,255,255,0.4);
    }

    .pn-toast-btn {
      padding: 7px 14px;
      border-radius: 10px;
      background: #4cc9f0;
      border: none;
      cursor: pointer;
      font-family: 'Syne', sans-serif;
      font-weight: 800;
      font-size: 12px;
      color: #0a0a0f;
      flex-shrink: 0;
      letter-spacing: 0.03em;
      transition: opacity 0.15s;
    }

    .pn-toast-btn:hover { opacity: 0.85; }

    .pn-toast-close {
      background: none;
      border: none;
      cursor: pointer;
      color: rgba(255,255,255,0.3);
      font-size: 14px;
      padding: 4px;
      flex-shrink: 0;
      line-height: 1;
    }

    /* Offline banner */
    .pn-offline-banner {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      transform: translateY(-100%);
      opacity: 0;
      transition: transform 0.3s ease, opacity 0.3s ease;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      padding: 10px 16px;
      background: #1a1a28;
      border-bottom: 1px solid rgba(255,107,53,0.3);
      font-family: 'Inter', sans-serif;
      font-size: 13px;
      font-weight: 600;
      color: rgba(255,255,255,0.7);
      z-index: 9999;
      /* Respect iOS notch */
      padding-top: calc(10px + env(safe-area-inset-top));
    }

    .pn-offline-banner.pn-banner-visible {
      transform: translateY(0);
      opacity: 1;
    }

    /* Back online toast */
    .pn-online-toast {
      position: fixed;
      bottom: 80px;
      left: 50%;
      transform: translateX(-50%) translateY(10px);
      opacity: 0;
      transition: opacity 0.25s ease, transform 0.25s ease;
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 10px 18px;
      background: rgba(57,255,20,0.12);
      border: 1px solid rgba(57,255,20,0.3);
      border-radius: 100px;
      font-family: 'Inter', sans-serif;
      font-size: 13px;
      font-weight: 600;
      color: #39ff14;
      z-index: 9999;
      white-space: nowrap;
    }

    .pn-online-toast.pn-toast-visible {
      opacity: 1;
      transform: translateX(-50%) translateY(0);
    }
  `
  document.head.appendChild(style)
}

// ─── Exported utilities for React components ──────────────────────────────────
export {
  showInstallPrompt,
  isIOS,
  isInStandaloneMode,
}
