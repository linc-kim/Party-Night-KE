/**
 * Party Night — Naughty Naughty Consent Gate
 * File: src/pages/NaughtyConsent.jsx
 *
 * DOUBLE LAYER verification:
 *   Layer 1 — Group warning + "Are you sure?"
 *   Layer 2 — "Are you REALLY sure?" with stricter checklist
 *   Layer 3 — Per-player individual confirmation (pass-phone)
 *   → Only then routes to /play/naughty
 */

import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useGame } from '../context/GameContext'

const ACCENT     = '#ff2d6b'
const ACCENT_RGB = '255,45,107'

const LAYER = { ONE: 1, TWO: 2, PLAYER: 3, HIDDEN: 4 }

// ─── Layer 1 — Initial Warning ────────────────────────────────────────────────
function LayerOne({ players, onConfirm, onBack }) {
  return (
    <div style={screen}>
      <div style={{ fontSize: '72px', marginBottom: '4px', filter: 'grayscale(0.3)' }}>😈</div>
      <div style={{ fontSize: '11px', fontWeight: 600, color: 'rgba(255,255,255,0.25)', letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '12px' }}>
        Special Edition
      </div>
      <h1 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: '32px', color: '#fff', letterSpacing: '-0.02em', lineHeight: 1.1, marginBottom: '6px', textAlign: 'center' }}>
        NAUGHTY NAUGHTY<br />DO OR DRINK
      </h1>
      <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.35)', textAlign: 'center', lineHeight: 1.6, marginBottom: '28px', maxWidth: '290px' }}>
        This is the most explicit mode in the app. It contains <strong style={{ color: '#fff' }}>highly intimate, adult-only dares</strong> of a sexual nature.
      </p>

      {/* Warning list */}
      <div style={{ width: '100%', background: `rgba(${ACCENT_RGB},0.06)`, border: `1px solid rgba(${ACCENT_RGB},0.2)`, borderRadius: '14px', padding: '18px 16px', marginBottom: '24px' }}>
        {[
          '🔞  All players must be 18 or older',
          '🤝  All players must give full, sober consent',
          '🛑  A safe word will be set — it can be used at any time, no questions',
          '🔒  This game is for private settings only',
          '✋  Any dare can be skipped. No pressure. Ever.',
        ].map(line => (
          <div key={line} style={{ fontSize: '12.5px', color: 'rgba(255,255,255,0.55)', padding: '7px 0', borderBottom: '1px solid rgba(255,255,255,0.05)', lineHeight: 1.5 }}>
            {line}
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', width: '100%' }}>
        <button onClick={onConfirm} style={primaryBtn(ACCENT, ACCENT_RGB)}>
          YES, WE UNDERSTAND — CONTINUE
        </button>
        <button onClick={onBack} style={ghostBtn}>
          Take me back
        </button>
      </div>
    </div>
  )
}

// ─── Layer 2 — Double Confirm ─────────────────────────────────────────────────
function LayerTwo({ onConfirm, onBack }) {
  const [checks, setChecks] = useState({ age: false, consent: false, private: false, safeword: false })
  const [safeword, setSafeword] = useState('PINEAPPLE')

  const allChecked = Object.values(checks).every(Boolean) && safeword.trim().length >= 3

  const toggle = key => setChecks(p => ({ ...p, [key]: !p[key] }))

  return (
    <div style={screen}>
      <div style={{ fontSize: '48px', marginBottom: '12px' }}>🤔</div>
      <h2 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: '28px', color: '#fff', marginBottom: '6px', textAlign: 'center' }}>
        Are you <em>really</em> sure?
      </h2>
      <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.35)', textAlign: 'center', marginBottom: '28px', lineHeight: 1.5, maxWidth: '270px' }}>
        Tick every box yourself. This is your last chance before individual consent.
      </p>

      {/* Checklist */}
      <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '20px' }}>
        {[
          { key: 'age',      label: 'Every person in this group is 18 years or older' },
          { key: 'consent',  label: 'No one has been pressured or coerced into playing' },
          { key: 'private',  label: 'We are in a private setting — no minors present or nearby' },
          { key: 'safeword', label: 'We will respect the safe word, no exceptions, no guilt' },
        ].map(item => (
          <label key={item.key} onClick={() => toggle(item.key)} style={{
            display: 'flex', alignItems: 'flex-start', gap: '12px',
            padding: '13px 14px', borderRadius: '12px', cursor: 'pointer',
            background: checks[item.key] ? 'rgba(57,255,20,0.07)' : '#12121a',
            border: `1.5px solid ${checks[item.key] ? 'rgba(57,255,20,0.3)' : 'rgba(255,255,255,0.07)'}`,
            transition: 'all 0.2s',
          }}>
            <div style={{
              width: '22px', height: '22px', borderRadius: '6px', flexShrink: 0,
              background: checks[item.key] ? '#39ff14' : 'transparent',
              border: `2px solid ${checks[item.key] ? '#39ff14' : 'rgba(255,255,255,0.2)'}`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              transition: 'all 0.2s', marginTop: '1px',
            }}>
              {checks[item.key] && <span style={{ fontSize: '13px', color: '#000', fontWeight: 900 }}>✓</span>}
            </div>
            <span style={{ fontSize: '13px', color: checks[item.key] ? 'rgba(255,255,255,0.85)' : 'rgba(255,255,255,0.5)', lineHeight: 1.5 }}>
              {item.label}
            </span>
          </label>
        ))}
      </div>

      {/* Safe word */}
      <div style={{ width: '100%', marginBottom: '24px' }}>
        <div style={{ fontSize: '10px', fontWeight: 600, color: 'rgba(255,255,255,0.28)', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '8px' }}>
          Set your safe word
        </div>
        <input
          value={safeword}
          onChange={e => setSafeword(e.target.value.toUpperCase())}
          maxLength={16}
          style={{
            width: '100%', background: '#12121a',
            border: `1px solid rgba(${ACCENT_RGB},0.2)`,
            borderRadius: '12px', padding: '14px 16px',
            color: '#fff', fontFamily: "'Syne',sans-serif",
            fontWeight: 800, fontSize: '20px', letterSpacing: '0.1em',
            textTransform: 'uppercase', outline: 'none', textAlign: 'center',
            caretColor: ACCENT,
          }}
          placeholder="PINEAPPLE"
        />
        <p style={{ fontSize: '11px', color: 'rgba(255,255,255,0.25)', marginTop: '6px', textAlign: 'center', lineHeight: 1.5 }}>
          Say this at any time to skip any dare. No questions. No guilt.
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', width: '100%' }}>
        <button
          onClick={() => allChecked && onConfirm(safeword.trim())}
          disabled={!allChecked}
          style={{
            ...primaryBtn(ACCENT, ACCENT_RGB),
            opacity: allChecked ? 1 : 0.3,
            cursor: allChecked ? 'pointer' : 'not-allowed',
          }}
        >
          {allChecked ? "LET'S GO 😈" : `${4 - Object.values(checks).filter(Boolean).length} boxes left...`}
        </button>
        <button onClick={onBack} style={ghostBtn}>← Go back</button>
      </div>
    </div>
  )
}

// ─── Layer 3 — Hidden screen (pass phone) ────────────────────────────────────
function HiddenScreen({ nextPlayer, onReady }) {
  return (
    <div style={{ ...screen, background: '#050508' }}>
      <div style={{ fontSize: '48px', marginBottom: '20px' }}>🙈</div>
      <h2 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: '28px', color: '#fff', marginBottom: '10px', textAlign: 'center' }}>
        Pass the phone to
      </h2>
      <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: '48px', color: ACCENT, letterSpacing: '0.05em', marginBottom: '36px' }}>
        {nextPlayer?.name}
      </div>
      <button onClick={onReady} style={{ ...ghostBtn, fontSize: '14px', padding: '14px 24px', borderRadius: '12px', width: '100%' }}>
        I have the phone — ready
      </button>
    </div>
  )
}

// ─── Layer 3 — Per-player confirm ────────────────────────────────────────────
function PlayerConfirm({ player, playerIndex, total, safeword, onConfirm, onDecline }) {
  const [checked, setChecked] = useState(false)
  const [revealed, setRevealed] = useState(false)

  return (
    <div style={screen}>
      {/* Progress dots */}
      <div style={{ display: 'flex', gap: '6px', justifyContent: 'center', marginBottom: '24px' }}>
        {Array.from({ length: total }).map((_, i) => (
          <div key={i} style={{
            width: '8px', height: '8px', borderRadius: '50%',
            background: i < playerIndex ? '#39ff14' : i === playerIndex ? ACCENT : 'rgba(255,255,255,0.1)',
            transition: 'background 0.3s',
          }} />
        ))}
      </div>

      <div style={{
        width: '72px', height: '72px', borderRadius: '50%',
        background: player?.color?.bg ?? `rgba(${ACCENT_RGB},0.2)`,
        border: `2px solid ${ACCENT}`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: '24px',
        color: ACCENT, marginBottom: '14px',
      }}>
        {player?.name?.slice(0, 2).toUpperCase()}
      </div>

      <h2 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: '26px', color: '#fff', marginBottom: '4px' }}>
        {player?.name}
      </h2>
      <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.3)', marginBottom: '24px' }}>
        Only you can see this screen
      </p>

      {/* Content warning */}
      <div style={{ width: '100%', background: `rgba(${ACCENT_RGB},0.06)`, border: `1px solid rgba(${ACCENT_RGB},0.18)`, borderRadius: '12px', padding: '14px 16px', marginBottom: '16px' }}>
        <p style={{ fontSize: '12.5px', color: 'rgba(255,255,255,0.5)', lineHeight: 1.6 }}>
          You're about to play <strong style={{ color: '#fff' }}>Naughty Naughty Do or Drink</strong> — the most explicit game in this app. Dares are highly intimate.
        </p>
        <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.35)', lineHeight: 1.6, marginTop: '8px' }}>
          Safe word: <strong style={{ color: ACCENT, fontFamily: "'Syne',sans-serif", letterSpacing: '0.06em' }}>{safeword}</strong>
          {' '}— say it anytime to skip. Zero judgment.
        </p>
      </div>

      {/* Checkbox */}
      <label onClick={() => setChecked(!checked)} style={{
        display: 'flex', alignItems: 'flex-start', gap: '12px',
        padding: '14px', borderRadius: '12px', cursor: 'pointer', width: '100%',
        background: checked ? 'rgba(57,255,20,0.06)' : '#12121a',
        border: `1.5px solid ${checked ? 'rgba(57,255,20,0.25)' : 'rgba(255,255,255,0.07)'}`,
        marginBottom: '24px', transition: 'all 0.2s',
      }}>
        <div style={{
          width: '22px', height: '22px', borderRadius: '6px', flexShrink: 0,
          background: checked ? '#39ff14' : 'transparent',
          border: `2px solid ${checked ? '#39ff14' : 'rgba(255,255,255,0.2)'}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          transition: 'all 0.2s', marginTop: '1px',
        }}>
          {checked && <span style={{ fontSize: '13px', color: '#000', fontWeight: 900 }}>✓</span>}
        </div>
        <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.6)', lineHeight: 1.5 }}>
          I am <strong style={{ color: '#fff' }}>18+</strong>, sober, and I freely consent to participate. I know I can say the safe word at any time.
        </span>
      </label>

      <div style={{ display: 'flex', gap: '10px', width: '100%' }}>
        <button onClick={onDecline} style={{ ...ghostBtn, flex: 1 }}>I'm out</button>
        <button
          onClick={onConfirm}
          disabled={!checked}
          style={{
            flex: 2, height: '54px', borderRadius: '12px',
            background: checked ? ACCENT : 'rgba(255,255,255,0.06)',
            border: 'none', cursor: checked ? 'pointer' : 'not-allowed',
            fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: '14px',
            color: checked ? '#fff' : 'rgba(255,255,255,0.2)', letterSpacing: '0.04em',
            opacity: checked ? 1 : 0.4, transition: 'all 0.2s',
            boxShadow: checked ? `0 4px 20px rgba(${ACCENT_RGB},0.4)` : 'none',
          }}
        >
          I CONFIRM 😈
        </button>
      </div>
    </div>
  )
}

// ─── Main ─────────────────────────────────────────────────────────────────────
export default function NaughtyConsent() {
  const navigate  = useNavigate()
  const { players, giveConsent, setSettings } = useGame()

  const [layer,       setLayer]       = useState(LAYER.ONE)
  const [playerIndex, setPlayerIndex] = useState(0)
  const [safeword,    setSafeword]    = useState('PINEAPPLE')

  const currentPlayer = players[playerIndex]

  function handleLayerOneConfirm() { setLayer(LAYER.TWO) }

  function handleLayerTwoConfirm(sw) {
    setSafeword(sw)
    setSettings({ safeword: sw, intensity_tier: 'all' })
    setLayer(LAYER.PLAYER)
  }

  function handlePlayerConfirm() {
    const next = playerIndex + 1
    if (next >= players.length) {
      giveConsent()
      navigate('/play/naughty')
    } else {
      setPlayerIndex(next)
      setLayer(LAYER.HIDDEN)
    }
  }

  function handlePlayerDecline() {
    // Player opts out — remove from game and continue
    const next = playerIndex + 1
    if (next >= players.length) {
      if (playerIndex === 0) { navigate('/home'); return }
      giveConsent()
      navigate('/play/naughty')
    } else {
      setPlayerIndex(next)
      setLayer(LAYER.HIDDEN)
    }
  }

  if (layer === LAYER.ONE)    return <LayerOne players={players} onConfirm={handleLayerOneConfirm} onBack={() => navigate(-1)} />
  if (layer === LAYER.TWO)    return <LayerTwo onConfirm={handleLayerTwoConfirm} onBack={() => setLayer(LAYER.ONE)} />
  if (layer === LAYER.HIDDEN) return <HiddenScreen nextPlayer={players[playerIndex]} onReady={() => setLayer(LAYER.PLAYER)} />
  if (layer === LAYER.PLAYER) return <PlayerConfirm player={currentPlayer} playerIndex={playerIndex} total={players.length} safeword={safeword} onConfirm={handlePlayerConfirm} onDecline={handlePlayerDecline} />
  return null
}

// ─── Shared styles ────────────────────────────────────────────────────────────
const screen = {
  height: '100%', background: '#0a0a0f',
  display: 'flex', flexDirection: 'column',
  alignItems: 'center', justifyContent: 'center',
  overflowY: 'auto', WebkitOverflowScrolling: 'touch', touchAction: 'pan-y',
  paddingTop: `calc(env(safe-area-inset-top, 0px) + 32px)`, padding: `0 22px calc(48px + env(safe-area-inset-bottom, 0px))`, fontFamily: "'Inter',sans-serif", color: '#fff',
}

const primaryBtn = (accent, rgb) => ({
  width: '100%', height: '58px', borderRadius: '14px',
  background: accent, border: 'none', cursor: 'pointer',
  fontFamily: "'Syne',sans-serif", fontWeight: 800,
  fontSize: '15px', color: '#fff', letterSpacing: '0.05em',
  boxShadow: `0 4px 24px rgba(${rgb},0.4)`,
})

const ghostBtn = {
  width: '100%', height: '48px', borderRadius: '12px',
  background: 'rgba(255,255,255,0.05)',
  border: '1px solid rgba(255,255,255,0.09)',
  cursor: 'pointer', fontFamily: "'Inter',sans-serif",
  fontWeight: 600, fontSize: '13px', color: 'rgba(255,255,255,0.4)',
}
