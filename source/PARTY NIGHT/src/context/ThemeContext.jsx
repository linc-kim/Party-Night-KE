/**
 * Party Night — Theme Context
 * File: src/context/ThemeContext.jsx
 *
 * Provides light / dark mode across the entire app.
 * Persists to localStorage. Applies CSS variables to :root.
 *
 * Usage:
 *   const { theme, toggleTheme, isDark } = useTheme()
 */

import { createContext, useContext, useState, useEffect, useCallback } from 'react'

// ─── Theme token sets ─────────────────────────────────────────────────────────
const THEMES = {
  dark: {
    '--bg-base':        '#0a0a0f',
    '--bg-base-rgb':    '10,10,15',
    '--bg-surface':     '#12121a',
    '--bg-surface-rgb': '18,18,26',
    '--bg-raised':      '#1a1a26',
    '--bg-overlay':     'rgba(10,10,15,0.88)',
    '--text-primary':   '#ffffff',
    '--text-secondary': 'rgba(255,255,255,0.55)',
    '--text-muted':     'rgba(255,255,255,0.28)',
    '--border-subtle':  'rgba(255,255,255,0.06)',
    '--border-mid':     'rgba(255,255,255,0.10)',
    '--border-strong':  'rgba(255,255,255,0.18)',
    '--shadow-card':    '0 20px 60px rgba(0,0,0,0.5)',
    '--nav-bg':         'rgba(10,10,15,0.92)',
    '--card-bg':        '#12121a',
    '--input-bg':       '#12121a',
    '--input-border':   'rgba(255,255,255,0.08)',
    '--scrollbar':      'rgba(255,255,255,0.08)',
    // Keep neon accents the same in both modes
    '--neon-pink':      '#ff2d6b',
    '--neon-cyan':      '#00f5d4',
    '--neon-amber':     '#ffd60a',
    '--neon-purple':    '#9b5de5',
    '--neon-orange':    '#ff6b35',
    '--neon-blue':      '#3a86ff',
    '--neon-green':     '#39ff14',
  },
  light: {
    '--bg-base':        '#f5f5f8',
    '--bg-base-rgb':    '245,245,248',
    '--bg-surface':     '#ffffff',
    '--bg-surface-rgb': '255,255,255',
    '--bg-raised':      '#ebebf0',
    '--bg-overlay':     'rgba(245,245,248,0.92)',
    '--text-primary':   '#0a0a0f',
    '--text-secondary': 'rgba(10,10,15,0.6)',
    '--text-muted':     'rgba(10,10,15,0.38)',
    '--border-subtle':  'rgba(10,10,15,0.07)',
    '--border-mid':     'rgba(10,10,15,0.12)',
    '--border-strong':  'rgba(10,10,15,0.22)',
    '--shadow-card':    '0 8px 32px rgba(0,0,0,0.10)',
    '--nav-bg':         'rgba(245,245,248,0.94)',
    '--card-bg':        '#ffffff',
    '--input-bg':       '#ffffff',
    '--input-border':   'rgba(10,10,15,0.12)',
    '--scrollbar':      'rgba(10,10,15,0.1)',
    // Slightly softened neons for light mode
    '--neon-pink':      '#e8195a',
    '--neon-cyan':      '#00c4aa',
    '--neon-amber':     '#d4a800',
    '--neon-purple':    '#7b42cc',
    '--neon-orange':    '#e55a25',
    '--neon-blue':      '#2563eb',
    '--neon-green':     '#16a34a',
  },
}

// ─── Apply tokens to document ─────────────────────────────────────────────────
function applyTheme(name) {
  const root   = document.documentElement
  const tokens = THEMES[name] ?? THEMES.dark

  Object.entries(tokens).forEach(([key, val]) => {
    root.style.setProperty(key, val)
  })

  // Set body background directly so there's no flash
  document.body.style.background      = tokens['--bg-base']
  document.body.style.color           = tokens['--text-primary']
  document.documentElement.setAttribute('data-theme', name)

  // Update PWA theme-color meta tag
  const meta = document.querySelector('meta[name="theme-color"]')
  if (meta) meta.content = name === 'dark' ? '#ff2d6b' : '#ffffff'
}

// ─── Context ──────────────────────────────────────────────────────────────────
const ThemeContext = createContext(null)

const STORAGE_KEY = 'pn_theme'

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved === 'light' || saved === 'dark') return saved
    } catch {}
    // Default: follow OS preference
    return window.matchMedia?.('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
  })

  // Apply on mount and on change
  useEffect(() => {
    applyTheme(theme)
    try { localStorage.setItem(STORAGE_KEY, theme) } catch {}
  }, [theme])

  // Listen for OS preference changes (only if user hasn't manually set a preference)
  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-color-scheme: light)')
    const handler = (e) => {
      const manual = (() => { try { return localStorage.getItem(STORAGE_KEY) } catch { return null } })()
      if (!manual) setTheme(e.matches ? 'light' : 'dark')
    }
    mq?.addEventListener('change', handler)
    return () => mq?.removeEventListener('change', handler)
  }, [])

  const toggleTheme = useCallback(() => {
    setTheme(t => t === 'dark' ? 'light' : 'dark')
  }, [])

  const setDark  = useCallback(() => setTheme('dark'),  [])
  const setLight = useCallback(() => setTheme('light'), [])

  return (
    <ThemeContext.Provider value={{
      theme,
      isDark:      theme === 'dark',
      isLight:     theme === 'light',
      toggleTheme,
      setDark,
      setLight,
    }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme must be used inside <ThemeProvider>')
  return ctx
}

// ─── Theme toggle button (drop-in anywhere) ───────────────────────────────────
export function ThemeToggle({ size = 36 }) {
  const { isDark, toggleTheme } = useTheme()

  return (
    <button
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Light mode' : 'Dark mode'}
      style={{
        width: size, height: size,
        borderRadius: size / 4,
        background: 'var(--bg-raised)',
        border: '1px solid var(--border-mid)',
        cursor: 'pointer',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: size * 0.5,
        transition: 'background 0.2s, border-color 0.2s, transform 0.15s',
        flexShrink: 0,
      }}
      onPointerDown={e => e.currentTarget.style.transform = 'scale(0.92)'}
      onPointerUp={e => e.currentTarget.style.transform = 'scale(1)'}
      onPointerLeave={e => e.currentTarget.style.transform = 'scale(1)'}
    >
      {isDark ? '☀️' : '🌙'}
    </button>
  )
}

export default ThemeContext
