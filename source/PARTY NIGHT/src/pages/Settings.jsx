/**
 * Party Night — Settings Screen
 * File: src/pages/Settings.jsx
 */

// At the very top of Settings.jsx
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTheme, ThemeToggle } from '../context/ThemeContext'

const ACCENT_THEMES = [
  { id: 'neon',    label: 'Neon Midnight', color: '#ff2d6b', dark: true  },
  { id: 'ocean',   label: 'Ocean Blue',    color: '#3a86ff', dark: true  },
  { id: 'forest',  label: 'Forest',        color: '#39ff14', dark: true  },
  { id: 'sunset',  label: 'Sunset',        color: '#ff6b35', dark: false },
  { id: 'royal',   label: 'Royal Purple',  color: '#9b5de5', dark: true  },
  { id: 'golden',  label: 'Golden',        color: '#ffd60a', dark: false },
]

export default function Settings() {
  const navigate = useNavigate()
  const { theme, toggleTheme, isDark } = useTheme()

  const bg       = 'var(--bg-base)'
  const surface  = 'var(--bg-surface)'
  const text      = 'var(--text-primary)'
  const muted     = 'var(--text-muted)'
  const border    = 'var(--border-subtle)'

  function Row({ label, sub, children }) {
    return (
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '14px 16px',
        background: surface,
        border: `1px solid ${border}`,
        borderRadius: '12px', marginBottom: '8px', gap: '12px',
      }}>
        <div>
          <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: '14px', color: text }}>{label}</div>
          {sub && <div style={{ fontSize: '11px', color: muted, marginTop: '2px' }}>{sub}</div>}
        </div>
        {children}
      </div>
    )
  }

  function SectionLabel({ children }) {
    return (
      <div style={{ fontSize: '10px', fontWeight: 600, color: muted, letterSpacing: '0.12em', textTransform: 'uppercase', margin: '20px 0 10px' }}>
        {children}
      </div>
    )
  }

  return (
   <div style={{ height: '100%', overflowY: 'auto', WebkitOverflowScrolling: 'touch', touchAction: 'pan-y', background: bg, color: text, fontFamily: "'Inter',sans-serif" }}>
      {/* Header */}
      <header style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0 16px', height: '54px',
        background: 'var(--nav-bg)', backdropFilter: 'blur(12px)',
        borderBottom: `1px solid ${border}`,
        position: 'sticky', top: 0, zIndex: 40,
      }}>
        <button
          onClick={() => navigate(-1)}
          style={{ background: 'none', border: 'none', cursor: 'pointer', color: muted, fontSize: '13px', fontWeight: 600, padding: '8px', minWidth: '48px', minHeight: '48px', fontFamily: "'Inter',sans-serif" }}
        >
          ← Back
        </button>
        <span style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: '14px', color: text, letterSpacing: '0.03em' }}>
          SETTINGS
        </span>
        <div style={{ width: '48px' }} />
      </header>

      <main style={{ padding: `16px 16px calc(60px + env(safe-area-inset-bottom, 0px))`, maxWidth: '480px', margin: '0 auto' }}>

        {/* ── Appearance ── */}
        <SectionLabel>Appearance</SectionLabel>

        <Row label="Dark Mode" sub={isDark ? 'Currently: Dark' : 'Currently: Light'}>
          <ThemeToggle />
        </Row>

        {/* Mode selector tiles */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginBottom: '8px' }}>
          {[
            { id: 'dark',  icon: '🌙', label: 'Dark Mode',  desc: 'Neon on black' },
            { id: 'light', icon: '☀️', label: 'Light Mode', desc: 'Clean & bright' },
          ].map(m => (
            <button
              key={m.id}
              onClick={() => m.id === 'dark' ? (isDark || toggleTheme()) : (isDark && toggleTheme())}
              style={{
                padding: '16px 12px', borderRadius: '12px', cursor: 'pointer', textAlign: 'center',
                background: theme === m.id ? 'var(--neon-pink)15' : surface,
                border: `1.5px solid ${theme === m.id ? 'var(--neon-pink)' : border}`,
                transition: 'all 0.2s',
              }}
            >
              <div style={{ fontSize: '28px', marginBottom: '6px' }}>{m.icon}</div>
              <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: '13px', color: theme === m.id ? 'var(--neon-pink)' : text }}>{m.label}</div>
              <div style={{ fontSize: '11px', color: muted, marginTop: '2px' }}>{m.desc}</div>
            </button>
          ))}
        </div>

        {/* ── Accent colours ── */}
        <SectionLabel>Accent Colour</SectionLabel>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '8px', marginBottom: '8px' }}>
          {ACCENT_THEMES.map(t => {
            const saved = (() => { try { return localStorage.getItem('pn_accent') } catch { return 'neon' } })()
            const active = (saved ?? 'neon') === t.id
            return (
              <button
                key={t.id}
                onClick={() => {
                  try { localStorage.setItem('pn_accent', t.id) } catch {}
                  document.documentElement.style.setProperty('--neon-pink', t.color)
                  // Force re-render hint
                  window.dispatchEvent(new CustomEvent('pn:accent-changed', { detail: t }))
                }}
                style={{
                  padding: '14px 8px', borderRadius: '12px', cursor: 'pointer', textAlign: 'center',
                  background: active ? `${t.color}18` : surface,
                  border: `1.5px solid ${active ? t.color : border}`,
                  transition: 'all 0.2s',
                }}
              >
                <div style={{ width: '24px', height: '24px', borderRadius: '50%', background: t.color, margin: '0 auto 7px', boxShadow: active ? `0 0 12px ${t.color}60` : 'none' }} />
                <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: '11px', color: active ? t.color : text, lineHeight: 1.3 }}>{t.label}</div>
              </button>
            )
          })}
        </div>

        {/* ── Gameplay ── */}
        <SectionLabel>Gameplay</SectionLabel>

        <Row label="Sound effects" sub="Card sounds and feedback">
          <Toggle storageKey="pn_sound" defaultVal={true} />
        </Row>
        <Row label="Vibration" sub="Haptic feedback on correct / pass">
          <Toggle storageKey="pn_vibration" defaultVal={true} />
        </Row>
        <Row label="Motion controls" sub="Tilt to answer in Heads Up mode">
          <Toggle storageKey="pn_motion" defaultVal={true} />
        </Row>
        <Row label="Safe word reminder" sub="Show safe word during adult games">
          <Toggle storageKey="pn_safeword_reminder" defaultVal={true} />
        </Row>

        {/* ── About ── */}
        <SectionLabel>About</SectionLabel>

        <div style={{ background: surface, border: `1px solid ${border}`, borderRadius: '12px', overflow: 'hidden', marginBottom: '8px' }}>
          {[
            { label: 'Version',        value: '1.0.0' },
            { label: 'Games',          value: '13' },
            { label: 'Cards',          value: '500+' },
            { label: 'Made for',       value: '🇰🇪 Kenya' },
          ].map((row, i, arr) => (
            <div key={row.label} style={{
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              padding: '13px 16px',
              borderBottom: i < arr.length - 1 ? `1px solid ${border}` : 'none',
            }}>
              <span style={{ fontSize: '13px', color: muted }}>{row.label}</span>
              <span style={{ fontSize: '13px', fontWeight: 600, color: text }}>{row.value}</span>
            </div>
          ))}
        </div>

        <button
          onClick={() => {
            if (confirm('Clear all saved data and reset the app?')) {
              try { localStorage.clear(); sessionStorage.clear() } catch {}
              window.location.reload()
            }
          }}
          style={{
            width: '100%', height: '48px', borderRadius: '12px',
            background: 'rgba(255,45,107,0.08)', border: '1px solid rgba(255,45,107,0.2)',
            cursor: 'pointer', fontFamily: "'Inter',sans-serif",
            fontWeight: 600, fontSize: '13px', color: 'rgba(255,45,107,0.7)',
          }}
        >
          🗑️ Reset all data
        </button>

      </main>
    </div>
  )
}


// ── Persisted toggle ──────────────────────────────────────────────────────────
function Toggle({ storageKey, defaultVal = true }) {
  const [on, setOn] = useState(() => {
    try {
      const v = localStorage.getItem(storageKey)
      return v === null ? defaultVal : v === 'true'
    } catch {
      return defaultVal
    }
  })

  function toggle() {
    setOn(prev => {
      const next = !prev
      try { localStorage.setItem(storageKey, String(next)) } catch {}
      return next
    })
  }

  return (
    <label style={{ position: 'relative', width: '46px', height: '26px', cursor: 'pointer', flexShrink: 0 }}>
      <input
        type="checkbox"
        checked={on}
        onChange={toggle}
        style={{ opacity: 0, position: 'absolute', width: 0, height: 0 }}
      />
      <div style={{
        position: 'absolute',
        inset: 0,
        borderRadius: '13px',
        background: on ? 'var(--neon-pink)' : 'var(--border-mid)',
        border: `1px solid ${on ? 'var(--neon-pink)' : 'var(--border-strong)'}`,
        transition: 'all 0.22s',
      }} />
      <div style={{
        position: 'absolute',
        top: '3px',
        left: on ? '23px' : '3px',
        width: '18px', height: '18px',
        background: '#fff', borderRadius: '50%',
        transition: 'left 0.22s cubic-bezier(0.34,1.56,0.64,1)',
        pointerEvents: 'none',
      }} />
    </label>
  )
}

