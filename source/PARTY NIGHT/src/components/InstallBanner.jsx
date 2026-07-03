/**
 * Party Night — PWA Install Banner
 * File: src/components/InstallBanner.jsx
 *
 * Handles both platforms:
 *   Android → native install prompt via beforeinstallprompt
 *   iOS     → step-by-step Safari instructions (no native prompt available)
 *
 * Usage — drop anywhere in your component tree, e.g. in Home.jsx:
 *   import InstallBanner from '../components/InstallBanner'
 *   <InstallBanner />
 *
 * It self-hides once installed, dismissed, or already running as PWA.
 */

import { useState, useEffect, useCallback } from 'react'
import { isIOS, isInStandaloneMode } from '../registerSW'

// ─── Persistence ──────────────────────────────────────────────────────────────
const DISMISSED_KEY = 'pn_install_dismissed'
const DISMISS_DAYS  = 7   // show again after 7 days if not installed

function wasDismissedRecently() {
  try {
    const ts = localStorage.getItem(DISMISSED_KEY)
    if (!ts) return false
    return Date.now() - parseInt(ts) < DISMISS_DAYS * 24 * 60 * 60 * 1000
  } catch { return false }
}

function markDismissed() {
  try { localStorage.setItem(DISMISSED_KEY, String(Date.now())) } catch {}
}

// ─── iOS Banner ───────────────────────────────────────────────────────────────
function IOSBanner({ onDismiss }) {
  const [step, setStep] = useState(0)

  const steps = [
    { icon: '📤', text: 'Tap the Share button at the bottom of your screen' },
    { icon: '➕', text: 'Scroll down and tap "Add to Home Screen"' },
    { icon: '✅', text: 'Tap "Add" in the top right — done!' },
  ]

  return (
    <div style={bannerWrap}>
      <style>{BANNER_STYLES}</style>

      {/* Handle bar */}
      <div style={handle} />

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '18px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={appIconStyle}>🎉</div>
          <div>
            <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: '16px', color: '#fff', marginBottom: '2px' }}>
              Install Party Night
            </div>
            <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.35)' }}>
              Add to your Home Screen
            </div>
          </div>
        </div>
        <button onClick={onDismiss} style={closeBtn} aria-label="Dismiss">✕</button>
      </div>

      {/* Step indicator */}
      <div style={{ display: 'flex', gap: '6px', marginBottom: '16px' }}>
        {steps.map((_, i) => (
          <div key={i} style={{
            flex: 1, height: '3px', borderRadius: '2px',
            background: i <= step ? '#ff2d6b' : 'rgba(255,255,255,0.1)',
            transition: 'background 0.3s',
          }} />
        ))}
      </div>

      {/* Current step */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: '14px',
        padding: '16px', borderRadius: '14px',
        background: 'rgba(255,255,255,0.04)',
        border: '1px solid rgba(255,255,255,0.08)',
        marginBottom: '16px',
        animation: 'stepIn 0.25s ease both',
      }} key={step}>
        <span style={{ fontSize: '32px', flexShrink: 0 }}>{steps[step].icon}</span>
        <div>
          <div style={{ fontSize: '11px', fontWeight: 600, color: 'rgba(255,255,255,0.3)', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '4px' }}>
            Step {step + 1} of {steps.length}
          </div>
          <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: '14px', color: '#fff', lineHeight: 1.4 }}>
            {steps[step].text}
          </div>
        </div>
      </div>

      {/* Share arrow hint for step 1 */}
      {step === 0 && (
        <div style={{
          textAlign: 'center', fontSize: '11px',
          color: 'rgba(255,255,255,0.25)', marginBottom: '16px',
          animation: 'bounce 1.5s ease-in-out infinite',
        }}>
          ↓ The Share button is at the bottom of Safari
        </div>
      )}

      {/* Navigation */}
      <div style={{ display: 'flex', gap: '10px' }}>
        {step > 0 && (
          <button
            onClick={() => setStep(s => s - 1)}
            style={{
              flex: 1, height: '50px', borderRadius: '12px',
              background: 'rgba(255,255,255,0.06)',
              border: '1px solid rgba(255,255,255,0.1)',
              cursor: 'pointer', fontFamily: "'Inter',sans-serif",
              fontWeight: 600, fontSize: '13px', color: 'rgba(255,255,255,0.45)',
            }}
          >
            ← Back
          </button>
        )}
        <button
          onClick={() => {
            if (step < steps.length - 1) setStep(s => s + 1)
            else onDismiss()
          }}
          style={{
            flex: 2, height: '50px', borderRadius: '12px',
            background: '#ff2d6b', border: 'none', cursor: 'pointer',
            fontFamily: "'Syne',sans-serif", fontWeight: 800,
            fontSize: '14px', color: '#fff', letterSpacing: '0.04em',
            boxShadow: '0 4px 20px rgba(255,45,107,0.4)',
          }}
        >
          {step < steps.length - 1 ? 'NEXT →' : '🎉 DONE!'}
        </button>
      </div>
    </div>
  )
}

// ─── Android Banner ───────────────────────────────────────────────────────────
function AndroidBanner({ onInstall, onDismiss }) {
  const [installing, setInstalling] = useState(false)

  async function handleInstall() {
    setInstalling(true)
    const accepted = await window.__pn_installPWA?.()
    if (!accepted) setInstalling(false)
    // If accepted, window reloads — no further action needed
  }

  return (
    <div style={{ ...bannerWrap, padding: '18px 18px 24px' }}>
      <style>{BANNER_STYLES}</style>

      <div style={handle} />

      <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '18px' }}>
        <div style={appIconStyle}>🎉</div>
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: '17px', color: '#fff', marginBottom: '2px' }}>
            Party Night
          </div>
          <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.35)' }}>
            Install for the best experience
          </div>
        </div>
        <button onClick={onDismiss} style={closeBtn} aria-label="Dismiss">✕</button>
      </div>

      {/* Feature pills */}
      <div style={{ display: 'flex', gap: '7px', flexWrap: 'wrap', marginBottom: '18px' }}>
        {['Works offline', 'No browser chrome', 'Fast launch', 'Home screen icon'].map(f => (
          <span key={f} style={{
            padding: '4px 10px', borderRadius: '100px',
            background: 'rgba(255,255,255,0.06)',
            border: '1px solid rgba(255,255,255,0.1)',
            fontSize: '11px', fontWeight: 600,
            color: 'rgba(255,255,255,0.5)',
          }}>
            ✓ {f}
          </span>
        ))}
      </div>

      <button
        onClick={handleInstall}
        disabled={installing}
        style={{
          width: '100%', height: '56px', borderRadius: '14px',
          background: '#ff2d6b', border: 'none',
          cursor: installing ? 'wait' : 'pointer',
          fontFamily: "'Syne',sans-serif", fontWeight: 800,
          fontSize: '15px', color: '#fff', letterSpacing: '0.05em',
          boxShadow: '0 4px 24px rgba(255,45,107,0.4)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
          opacity: installing ? 0.7 : 1, transition: 'opacity 0.2s',
        }}
      >
        {installing ? (
          <>
            <span style={{ animation: 'spin 0.6s linear infinite', display: 'inline-block' }}>⟳</span>
            Installing...
          </>
        ) : (
          <>📲 ADD TO HOME SCREEN</>
        )}
      </button>

      <button
        onClick={onDismiss}
        style={{
          width: '100%', marginTop: '10px', background: 'none', border: 'none',
          cursor: 'pointer', fontSize: '12px', color: 'rgba(255,255,255,0.25)',
          fontWeight: 500, padding: '6px',
        }}
      >
        Maybe later
      </button>
    </div>
  )
}

// ─── Main export ──────────────────────────────────────────────────────────────
export default function InstallBanner() {
  const [show,    setShow]    = useState(false)
  const [variant, setVariant] = useState(null) // 'ios' | 'android'

  useEffect(() => {
    // Don't show if already installed as PWA
    if (isInStandaloneMode()) return

    // Don't show if dismissed recently
    if (wasDismissedRecently()) return

    // iOS — show after a short delay so it doesn't block first load
    if (isIOS()) {
      const t = setTimeout(() => {
        setVariant('ios')
        setShow(true)
      }, 4000)
      return () => clearTimeout(t)
    }

    // Android — wait for the install event
    const onAvailable = () => {
      if (!wasDismissedRecently()) {
        setVariant('android')
        setShow(true)
      }
    }

    // Already available (fired before component mounted)
    if (window.__pn_installPWA) onAvailable()

    window.addEventListener('pn:install-available', onAvailable)
    return () => window.removeEventListener('pn:install-available', onAvailable)
  }, [])

  // Hide after successful install
  useEffect(() => {
    const onInstalled = () => setShow(false)
    window.addEventListener('pn:installed', onInstalled)
    return () => window.removeEventListener('pn:installed', onInstalled)
  }, [])

  const handleDismiss = useCallback(() => {
    setShow(false)
    markDismissed()
  }, [])

  if (!show || !variant) return null

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={handleDismiss}
        style={{
          position: 'fixed', inset: 0, zIndex: 998,
          background: 'rgba(0,0,0,0.6)',
          backdropFilter: 'blur(4px)',
          animation: 'fadeIn 0.25s ease',
        }}
      />

      {/* Sheet */}
      {variant === 'ios'
        ? <IOSBanner     onDismiss={handleDismiss} />
        : <AndroidBanner onDismiss={handleDismiss} onInstall={() => setShow(false)} />
      }
    </>
  )
}

// ─── Shared styles ────────────────────────────────────────────────────────────
const bannerWrap = {
  position: 'fixed',
  bottom: 0, left: 0, right: 0,
  zIndex: 999,
  background: '#12121a',
  borderTop: '1px solid rgba(255,255,255,0.08)',
  borderRadius: '24px 24px 0 0',
  padding: '12px 18px 28px',
  paddingBottom: 'calc(28px + env(safe-area-inset-bottom))',
  animation: 'slideUp 0.35s cubic-bezier(0.34,1.2,0.64,1)',
  fontFamily: "'Inter',sans-serif",
  color: '#fff',
  maxWidth: '480px',
  margin: '0 auto',
}

const handle = {
  width: '36px', height: '4px',
  background: 'rgba(255,255,255,0.15)',
  borderRadius: '2px',
  margin: '0 auto 18px',
}

const appIconStyle = {
  width: '52px', height: '52px',
  borderRadius: '14px',
  background: 'linear-gradient(135deg, rgba(255,45,107,0.3), rgba(155,93,229,0.3))',
  border: '1px solid rgba(255,45,107,0.3)',
  display: 'flex', alignItems: 'center', justifyContent: 'center',
  fontSize: '28px', flexShrink: 0,
}

const closeBtn = {
  background: 'rgba(255,255,255,0.06)',
  border: '1px solid rgba(255,255,255,0.1)',
  borderRadius: '8px', width: '32px', height: '32px',
  cursor: 'pointer', color: 'rgba(255,255,255,0.4)',
  fontSize: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center',
  flexShrink: 0,
}

const BANNER_STYLES = `
  @keyframes slideUp {
    from { transform: translateY(100%); opacity: 0; }
    to   { transform: translateY(0);    opacity: 1; }
  }
  @keyframes fadeIn {
    from { opacity: 0; }
    to   { opacity: 1; }
  }
  @keyframes stepIn {
    from { opacity: 0; transform: translateX(8px); }
    to   { opacity: 1; transform: translateX(0); }
  }
  @keyframes bounce {
    0%,100% { transform: translateY(0); }
    50%      { transform: translateY(4px); }
  }
  @keyframes spin {
    to { transform: rotate(360deg); }
  }
`
