/**
 * Party Night — Consent Gate
 * File: src/pages/ConsentGate.jsx
 *
 * Required before Dare or Dare. Each player must individually confirm.
 * Pass-the-phone flow: one player at a time, screen hidden between confirmations.
 */

import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useGame } from '../context/GameContext'

const ACCENT     = '#ff2d6b'
const ACCENT_RGB = '255,45,107'

const PHASE = { INTRO: 'intro', PLAYER_CONFIRM: 'player_confirm', HIDDEN: 'hidden', ALL_DONE: 'all_done' }

// ─── Hidden screen (between players) ─────────────────────────────────────────
function HiddenScreen({ nextPlayer, onReady }) {
  return (
    <div style={{
      height: '100%', background: '#0a0a0f',
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      overflowY: 'auto', WebkitOverflowScrolling: 'touch', touchAction: 'pan-y',
      paddingTop: `calc(env(safe-area-inset-top, 0px) + 32px)`, padding: `0 24px calc(32px + env(safe-area-inset-bottom, 0px))`, textAlign: 'center',
    }}>
      <div style={{ fontSize: '48px', marginBottom: '20px' }}>🙈</div>
      <h2 style={{
        fontFamily: "'Syne',sans-serif", fontWeight: 800,
        fontSize: '28px', color: '#fff', marginBottom: '10px',
      }}>
        Pass the phone to
      </h2>
      <div style={{
        fontFamily: "'Bebas Neue',sans-serif",
        fontSize: '42px', color: ACCENT, letterSpacing: '0.05em',
        marginBottom: '32px',
      }}>
        {nextPlayer?.name}
      </div>
      <button
        onClick={onReady}
        style={{
          width: '100%', height: '58px', borderRadius: '14px',
          background: 'rgba(255,255,255,0.07)',
          border: '1px solid rgba(255,255,255,0.12)',
          cursor: 'pointer', fontFamily: "'Syne',sans-serif",
          fontWeight: 800, fontSize: '15px', color: '#fff',
          letterSpacing: '0.05em',
        }}
      >
        I HAVE THE PHONE
      </button>
    </div>
  )
}

// ─── Per-player confirm ───────────────────────────────────────────────────────
function PlayerConfirm({ player, playerIndex, total, onConfirm, onDecline }) {
  const [checked, setChecked] = useState(false)

  return (
    <div style={{
      height: '100%', background: '#0a0a0f',
      display: 'flex', flexDirection: 'column',
      overflowY: 'auto', WebkitOverflowScrolling: 'touch', touchAction: 'pan-y',
      paddingTop: `calc(env(safe-area-inset-top, 0px) + 32px)`, padding: `0 22px calc(40px + env(safe-area-inset-bottom, 0px))`, fontFamily: "'Inter',sans-serif",
    }}>
      {/* Progress dots */}
      <div style={{ display: 'flex', gap: '6px', justifyContent: 'center', marginBottom: '32px' }}>
        {Array.from({ length: total }).map((_, i) => (
          <div key={i} style={{
            width: '8px', height: '8px', borderRadius: '50%',
            background: i < playerIndex ? '#39ff14' : i === playerIndex ? ACCENT : 'rgba(255,255,255,0.1)',
            transition: 'background 0.3s',
          }} />
        ))}
      </div>

      <div style={{ textAlign: 'center', marginBottom: '32px' }}>
        <div style={{
          width: '72px', height: '72px', borderRadius: '50%',
          background: player?.color?.bg ?? `rgba(${ACCENT_RGB},0.2)`,
          border: `2px solid ${ACCENT}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: '24px',
          color: ACCENT, margin: '0 auto 16px',
        }}>
          {player?.name?.slice(0, 2).toUpperCase()}
        </div>
        <h2 style={{
          fontFamily: "'Syne',sans-serif", fontWeight: 800,
          fontSize: '28px', color: '#fff', marginBottom: '6px',
        }}>
          {player?.name}
        </h2>
        <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.35)' }}>
          Please read and confirm below
        </p>
      </div>

      {/* Warning card */}
      <div style={{
        background: `rgba(${ACCENT_RGB},0.07)`,
        border: `1px solid rgba(${ACCENT_RGB},0.2)`,
        borderRadius: '14px', padding: '20px 18px',
        marginBottom: '20px',
      }}>
        <div style={{
          fontFamily: "'Syne',sans-serif", fontWeight: 800,
          fontSize: '14px', color: ACCENT, marginBottom: '12px',
          letterSpacing: '0.04em',
        }}>
          🔞 ADULT CONTENT WARNING
        </div>
        <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.55)', lineHeight: 1.6, marginBottom: '10px' }}>
          Dare or Dare contains <strong style={{ color: '#fff' }}>explicit adult dares</strong> of an intimate and personal nature. Content is designed for consenting adults in a private setting.
        </p>
        <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.55)', lineHeight: 1.6 }}>
          A <strong style={{ color: '#fff' }}>safe word</strong> is set in settings. Any player may use it at any time to skip a dare — no questions, no penalty.
        </p>
      </div>

      {/* Checkbox */}
      <label style={{
        display: 'flex', alignItems: 'flex-start', gap: '12px',
        padding: '14px 16px', borderRadius: '12px',
        background: checked ? 'rgba(57,255,20,0.06)' : '#12121a',
        border: `1px solid ${checked ? 'rgba(57,255,20,0.25)' : 'rgba(255,255,255,0.08)'}`,
        cursor: 'pointer', marginBottom: '28px',
        transition: 'all 0.2s ease',
      }}>
        <div
          onClick={() => setChecked(!checked)}
          style={{
            width: '22px', height: '22px', borderRadius: '6px',
            border: `2px solid ${checked ? '#39ff14' : 'rgba(255,255,255,0.2)'}`,
            background: checked ? '#39ff14' : 'transparent',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            flexShrink: 0, marginTop: '1px',
            transition: 'all 0.2s', cursor: 'pointer',
          }}
        >
          {checked && <span style={{ fontSize: '13px', color: '#0a0a0f', fontWeight: 900 }}>✓</span>}
        </div>
        <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.6)', lineHeight: 1.5 }}>
          I confirm I am <strong style={{ color: '#fff' }}>18 years or older</strong> and I consent to participate in this game in a safe, private setting with other consenting adults.
        </span>
      </label>

      {/* Buttons */}
      <div style={{ display: 'flex', gap: '10px', marginTop: 'auto' }}>
        <button
          onClick={onDecline}
          style={{
            flex: 1, height: '52px', borderRadius: '12px',
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.08)',
            cursor: 'pointer', fontFamily: "'Inter',sans-serif",
            fontWeight: 600, fontSize: '14px', color: 'rgba(255,255,255,0.4)',
          }}
        >
          I'm out
        </button>
        <button
          onClick={onConfirm}
          disabled={!checked}
          style={{
            flex: 2, height: '52px', borderRadius: '12px',
            background: checked ? ACCENT : 'rgba(255,255,255,0.06)',
            border: 'none', cursor: checked ? 'pointer' : 'not-allowed',
            fontFamily: "'Syne',sans-serif", fontWeight: 800,
            fontSize: '15px', color: checked ? '#fff' : 'rgba(255,255,255,0.2)',
            letterSpacing: '0.04em',
            boxShadow: checked ? `0 4px 20px rgba(${ACCENT_RGB},0.4)` : 'none',
            transition: 'all 0.2s',
            opacity: checked ? 1 : 0.5,
          }}
        >
          I CONFIRM ✓
        </button>
      </div>
    </div>
  )
}

// ─── Main ─────────────────────────────────────────────────────────────────────
export default function ConsentGate() {
  const navigate = useNavigate()
  const { players, giveConsent } = useGame()

  const [phase,       setPhase]       = useState(PHASE.INTRO)
  const [playerIndex, setPlayerIndex] = useState(0)
  const [declined,    setDeclined]    = useState([])

  const currentPlayer = players[playerIndex]

  function handleConfirm() {
    const next = playerIndex + 1
    if (next >= players.length) {
      giveConsent()
      navigate('/settings/dare-dare')
    } else {
      setPlayerIndex(next)
      setPhase(PHASE.HIDDEN)
    }
  }

  function handleDecline() {
    setDeclined(d => [...d, currentPlayer?.name])
    const next = playerIndex + 1
    if (next >= players.length) {
      // Not enough players consented
      navigate('/home')
    } else {
      setPlayerIndex(next)
      setPhase(PHASE.HIDDEN)
    }
  }

  // ── Intro ──────────────────────────────────────────────────────────────────
  if (phase === PHASE.INTRO) {
    return (
      <div style={{
        height: '100%', background: '#0a0a0f',
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        overflowY: 'auto', WebkitOverflowScrolling: 'touch', touchAction: 'pan-y',
        paddingTop: `calc(env(safe-area-inset-top, 0px) + 32px)`, padding: `0 24px calc(32px + env(safe-area-inset-bottom, 0px))`, textAlign: 'center',
        fontFamily: "'Inter',sans-serif",
      }}>
        <div style={{ fontSize: '64px', marginBottom: '20px' }}>🔞</div>
        <h1 style={{
          fontFamily: "'Syne',sans-serif", fontWeight: 800,
          fontSize: '34px', color: '#fff', letterSpacing: '-0.02em',
          lineHeight: 1.1, marginBottom: '12px',
        }}>
          DARE OR DARE
        </h1>
        <p style={{
          fontSize: '14px', color: 'rgba(255,255,255,0.4)',
          lineHeight: 1.6, marginBottom: '32px', maxWidth: '290px',
        }}>
          This game contains explicit adult content. Each player must individually confirm consent before the game begins.
        </p>
        <div style={{
          width: '100%', background: '#12121a',
          border: '1px solid rgba(255,255,255,0.07)',
          borderRadius: '14px', padding: '16px 18px',
          marginBottom: '32px', textAlign: 'left',
        }}>
          {players.map((p, i) => (
            <div key={p.id} style={{
              display: 'flex', alignItems: 'center', gap: '10px',
              padding: '8px 0',
              borderBottom: i < players.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none',
            }}>
              <div style={{
                width: '32px', height: '32px', borderRadius: '50%',
                background: p.color?.bg ?? 'rgba(255,45,107,0.15)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: '11px',
                color: p.color?.text ?? ACCENT,
              }}>
                {p.name.slice(0, 2).toUpperCase()}
              </div>
              <span style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: '14px', color: '#fff' }}>
                {p.name}
              </span>
              <span style={{ marginLeft: 'auto', fontSize: '11px', color: 'rgba(255,255,255,0.25)' }}>
                awaiting consent
              </span>
            </div>
          ))}
        </div>
        <button
          onClick={() => setPhase(PHASE.PLAYER_CONFIRM)}
          style={{
            width: '100%', height: '60px', borderRadius: '14px',
            background: ACCENT, border: 'none', cursor: 'pointer',
            fontFamily: "'Syne',sans-serif", fontWeight: 800,
            fontSize: '16px', color: '#fff', letterSpacing: '0.05em',
            boxShadow: `0 4px 24px rgba(${ACCENT_RGB},0.4)`,
          }}
        >
          BEGIN CONSENT FLOW →
        </button>
        <button
          onClick={() => navigate('/home')}
          style={{
            marginTop: '12px', background: 'none', border: 'none',
            cursor: 'pointer', fontSize: '13px',
            color: 'rgba(255,255,255,0.3)', fontWeight: 500,
          }}
        >
          Go back
        </button>
      </div>
    )
  }

  if (phase === PHASE.HIDDEN) {
    return (
      <HiddenScreen
        nextPlayer={players[playerIndex]}
        onReady={() => setPhase(PHASE.PLAYER_CONFIRM)}
      />
    )
  }

  if (phase === PHASE.PLAYER_CONFIRM) {
    return (
      <PlayerConfirm
        player={currentPlayer}
        playerIndex={playerIndex}
        total={players.length}
        onConfirm={handleConfirm}
        onDecline={handleDecline}
      />
    )
  }

  return null
}
