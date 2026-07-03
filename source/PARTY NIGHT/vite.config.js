// ============================================================
// vite.config.js  —  Party Night PWA
// ============================================================
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  // Absolute base is required for a client-routed SPA: deep links like
  // /play/mafia are served via the SPA fallback (_redirects → /index.html),
  // and a relative base ('./') would break asset URLs on any nested route.
  base: '/',
  plugins: [
    react(),

    VitePWA({
      // ── Registration strategy ────────────────────────────────────────────
      // CHANGED: Set to 'prompt' so your registerSW.js toast triggers correctly!
      registerType: 'prompt',

      // ── Dev mode ─────────────────────────────────────────────────────────
      // Set to true to test the SW locally with `npm run dev`
      devOptions: {
        enabled: false,
        type: 'module',
      },

      // ── Static assets to pre-cache ────────────────────────────────────────
      includeAssets: [
        'favicon.svg',
        'apple-touch-icon.png',
        'icons/icon-72.png',
        'icons/icon-96.png',
        'icons/icon-128.png',
        'icons/icon-144.png',
        'icons/icon-152.png',
        'icons/icon-192.png',
        'icons/icon-384.png',
        'icons/icon-512.png',
        'icons/icon-maskable-192.png',
        'icons/icon-maskable-512.png',
        'icons/logo_icon_512.svg',
        'splash/splash-1125x2436.png',
        'splash/splash-750x1334.png',
        'splash/splash-1242x2208.png',
      ],

      // ── Web App Manifest ─────────────────────────────────────────────────
      manifest: {
        name: 'Party Night',
        short_name: 'PartyNight',
        description: 'The ultimate party game app for Kenya — 12 games, one phone. Play offline, no account needed.',
        start_url: '/?source=pwa',
        scope: '/',
        display: 'standalone',
        display_override: ['standalone', 'fullscreen', 'minimal-ui'],
        background_color: '#0a0a0f',
        theme_color: '#ff2d6b',
        orientation: 'portrait-primary',
        lang: 'en',
        dir: 'ltr',
        categories: ['games', 'entertainment', 'social'],

        icons: [
          // Standard icons
          { src: '/icons/icon-72.png',   sizes: '72x72',   type: 'image/png', purpose: 'any' },
          { src: '/icons/icon-96.png',   sizes: '96x96',   type: 'image/png', purpose: 'any' },
          { src: '/icons/icon-128.png',  sizes: '128x128', type: 'image/png', purpose: 'any' },
          { src: '/icons/icon-144.png',  sizes: '144x144', type: 'image/png', purpose: 'any' },
          { src: '/icons/icon-152.png',  sizes: '152x152', type: 'image/png', purpose: 'any' },
          { src: '/icons/icon-192.png',  sizes: '192x192', type: 'image/png', purpose: 'any' },
          { src: '/icons/icon-384.png',  sizes: '384x384', type: 'image/png', purpose: 'any' },
          { src: '/icons/icon-512.png',  sizes: '512x512', type: 'image/png', purpose: 'any' },
          // Maskable icons (Android adaptive icons — safe area is inner 80%)
          { src: '/icons/icon-maskable-192.png', sizes: '192x192', type: 'image/png', purpose: 'maskable' },
          { src: '/icons/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
          // SVG fallback (modern browsers)
          { src: '/icons/logo_icon_512.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any' },
        ],

        shortcuts: [
          {
            name: 'Truth or Dare',
            short_name: 'T or D',
            description: 'Jump straight into Truth or Dare',
            url: '/setup/truth-dare?source=shortcut',
            icons: [{ src: '/icons/shortcut-tod.png', sizes: '96x96' }],
          },
          {
            name: 'Charades',
            short_name: 'Charades',
            description: 'Start a Charades game',
            url: '/setup/charades?source=shortcut',
            icons: [{ src: '/icons/shortcut-charades.png', sizes: '96x96' }],
          },
        ],

        screenshots: [
          {
            src: '/screenshots/home.png',
            sizes: '390x844',
            type: 'image/png',
            form_factor: 'narrow',
            label: 'Party Night Home Screen',
          },
          {
            src: '/screenshots/gameplay.png',
            sizes: '390x844',
            type: 'image/png',
            form_factor: 'narrow',
            label: 'Truth or Dare gameplay',
          },
        ],
      },

      // ── Workbox / Service Worker config ─────────────────────────────────
      workbox: {
        // Pre-cache all build output
        globPatterns: ['**/*.{js,css,html,ico,png,svg,woff,woff2,ttf,eot}'],

        // Don't cache build files larger than 3MB
        maximumFileSizeToCacheInBytes: 3 * 1024 * 1024,

        // Clean up old caches on SW activation
        cleanupOutdatedCaches: true,

        // CHANGED: Removed manual skipWaiting and clientsClaim. 
        // vite-plugin-pwa manages these under the hood to ensure the 'prompt' flow works seamlessly.

        // ── Runtime caching rules ────────────────────────────────────────
        runtimeCaching: [
          // Google Fonts — CSS
          {
            urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
            handler: 'StaleWhileRevalidate',
            options: {
              cacheName: 'pn-google-fonts-css',
              expiration: { maxEntries: 10, maxAgeSeconds: 60 * 60 * 24 * 365 },
              cacheableResponse: { statuses: [0, 200] },
            },
          },
          // Google Fonts — font files
          {
            urlPattern: /^https:\/\/fonts\.gstatic\.com\/.*/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'pn-google-fonts-files',
              expiration: { maxEntries: 30, maxAgeSeconds: 60 * 60 * 24 * 365 },
              cacheableResponse: { statuses: [0, 200] },
            },
          },
          // App shell (HTML navigations) — network first, fallback to cache
          {
            urlPattern: ({ request }) => request.mode === 'navigate',
            handler: 'NetworkFirst',
            options: {
              cacheName: 'pn-app-shell',
              networkTimeoutSeconds: 5,
              expiration: { maxEntries: 10, maxAgeSeconds: 60 * 60 * 24 * 30 },
              cacheableResponse: { statuses: [0, 200] },
            },
          },
          // CHANGED: Removed the redundant local JS, CSS, and Image runtime blocks.
          // Because they are caught by globPatterns, they are already pre-cached and managed perfectly.
        ],
      },
    }),
  ],

  // ── Build options ───────────────────────────────────────────────────────
  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      output: {
        // Split vendor code for better caching
        manualChunks: {
          react:  ['react', 'react-dom'],
          router: ['react-router-dom'],
        },
      },
    },
  },

  // ── Preview server ──────────────────────────────────────────────────────
  preview: {
    port: 4173,
    strictPort: true,
  },
})