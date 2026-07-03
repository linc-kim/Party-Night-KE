/**
 * Party Night — Naughty Naughty Do or Drink
 * File: src/pages/NaughtyDoDo.jsx
 *
 * Swipe-card gameplay — same UX as Gameplay.jsx but:
 * - Prominent safe word display at all times
 * - 3-round penalty card handled (sit out UI)
 * - Dark/moody aesthetic
 * - Dare number shown for reference
 */
import { useState, useEffect, useRef, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { useGame } from '../context/GameContext'
import { buildDeck } from '../data/cards-naughty-dodo'

const ACCENT     = '#ff2d6b'
const ACCENT_RGB = '255,45,107'

function SafewordBanner({ word }) {
  const [visible, setVisible] = useState(false)

  return (
    <div
      onClick={() => setVisible(v => !v)}
      style={{
        display: 'flex', alignItems: 'center', gap: '8px',
        padding: '7px 14px', borderRadius: '100px', cursor: 'pointer',
        background: visible ? 'rgba(255,45,107,0.15)' : 'rgba(255,255,255,0.05)',
        border: `1px solid ${visible ? 'rgba(255,45,107,0.35)' : 'rgba(255,255,255,0.08)'}`,
        transition: 'all 0.2s',
        userSelect: 'none',
      }}
    >
      <span style={{ fontSize: '12px' }}>🛑</span>
      <span style={{
        fontFamily: visible ? "'Syne',sans-serif" : "'Inter',sans-serif",
        fontWeight: 700, fontSize: '12px',
        color: visible ? ACCENT : 'rgba(255,255,255,0.35)',
        letterSpacing: visible ? '0.08em' : '0.02em',
      }}>
        {visible ? word : 'Safe word (tap)'}
      </span>
    </div>
  )
}

function PenaltyCard({ playerName, onDone }) {
  const [seconds, setSeconds] = useState(3)

  // visual only countdown
  useEffect(() => {
    const t = setInterval(() => setSeconds(s => s > 0 ? s - 1 : 0), 1000)
    return () => clearInterval(t)
  }, [])

  return (
    <div style={{
      position: 'relative', borderRadius: '22px', overflow: 'hidden',
      background: '#1a0a12', border: `1px solid rgba(${ACCENT_RGB},0.3)`,
      padding: '0',
    }}>
      <div style={{ height: '4px', background: `linear-gradient(90deg, ${ACCENT}, rgba(${ACCENT_RGB},0.3))` }} />
      <div style={{ padding: '28px 22px 22px', textAlign: 'center' }}>
        <div style={{ fontSize: '40px', marginBottom: '12px' }}>⏸</div>
        <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: '22px', color: 'var(--text-primary)', marginBottom: '6px' }}>
          {playerName} sits out
        </div>
        <div style={{ fontSize: '13px', color: 'rgba(255,255,255,0.4)', marginBottom: '20px' }}>
          3 rounds penalty card
        </div>
        <button onClick={onDone} style={{
          width: '100%', height: '48px', borderRadius: '12px',
          background: ACCENT, border: 'none', cursor: 'pointer',
          fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: '14px', color: 'var(--text-primary)',
        }}>
          NEXT PLAYER →
        </button>
      </div>
    </div>
  )
}

export default function NaughtyDoDo() {
  const navigate  = useNavigate()
  const { players, settings, endGame } = useGame()

  const safeword  = settings.safeword ?? 'PINEAPPLE'
  const deckRef   = useRef(buildDeck())
  const [localIdx, setLocalIdx] = useState(0)
  const [localPlayer, setLocalPlayer] = useState(0)
  const [animating, setAnimating] = useState(false)
  const [overlayDone, setOverlayDone] = useState(0)
  const [overlaySkip, setOverlaySkip] = useState(0)

  const cardRef   = useRef(null)
  const dragStart = useRef(null)
  const currentX  = useRef(0)

  const total   = deckRef.current.length
  const card    = deckRef.current[localIdx % total]
  const player  = players.length > 0 ? players[localPlayer % players.length] : { name: 'Player 1' }
  const progress = (localIdx / total) * 100
  const isPenalty = !!card?.penalty

  const advance = useCallback((outcome) => {
    if (animating) return
    setAnimating(true)
    setOverlayDone(0); setOverlaySkip(0)

    const el = cardRef.current
    if (el) {
      el.style.transition = 'transform 0.32s cubic-bezier(0.4,0,1,1), opacity 0.32s'
      el.style.transform  = `translateX(${outcome === 'done' ? '130%' : '-130%'}) rotate(${outcome === 'done' ? '12' : '-12'}deg)`
      el.style.opacity    = '0'
    }

    setTimeout(() => {
      const nextIdx = localIdx + 1
      if (nextIdx >= total) { endGame(); navigate('/scoreboard'); return }
      setLocalIdx(nextIdx)
      setLocalPlayer(p => (p + 1) % players.length)
      if (el) { el.style.transition = 'none'; el.style.transform = ''; el.style.opacity = '1' }
      setAnimating(false)
    }, 340)
  }, [animating, localIdx, total, players.length])

  function onPointerDown(e) { dragStart.current = e.clientX ?? e.touches?.[0]?.clientX; currentX.current = 0 }
  function onPointerMove(e) {
    if (!dragStart.current || animating) return
    const x = (e.clientX ?? e.touches?.[0]?.clientX ?? 0) - dragStart.current
    currentX.current = x
    const clamped = Math.max(-140, Math.min(140, x))
    if (cardRef.current) { cardRef.current.style.transition = 'none'; cardRef.current.style.transform = `translateX(${clamped}px) rotate(${clamped * 0.07}deg)` }
    const t = 60
    setOverlayDone(x > t ? Math.min(1, (x - t) / 60) : 0)
    setOverlaySkip(x < -t ? Math.min(1, (-x - t) / 60) : 0)
  }
  function onPointerUp() {
    if (!dragStart.current) return
    dragStart.current = null
    setOverlayDone(0); setOverlaySkip(0)
    if (currentX.current > 80) { advance('done'); return }
    if (currentX.current < -80) { advance('skip'); return }
    if (cardRef.current) { cardRef.current.style.transition = 'transform 0.3s cubic-bezier(0.34,1.2,0.64,1)'; cardRef.current.style.transform = '' }
    currentX.current = 0
  }

  return (
    <div style={{ height: '100%', background: '#07040a', display: 'flex', flexDirection: 'column', overflow: 'hidden', fontFamily: "'Inter',sans-serif", color: 'var(--text-primary)' }}>
      <style>{`@keyframes pulseRed{0%,100%{box-shadow:0 4px 20px rgba(255,45,107,0.4)}50%{box-shadow:0 4px 36px rgba(255,45,107,0.7)}}.pulse-red{animation:pulseRed 2.5s ease-in-out infinite}`}</style>

      {/* Ambient glow */}
      <div style={{ position: 'absolute', top: '-100px', left: '50%', transform: 'translateX(-50%)', width: '360px', height: '360px', borderRadius: '50%', background: `radial-gradient(circle, rgba(${ACCENT_RGB},0.14) 0%, transparent 70%)`, pointerEvents: 'none', zIndex: 0 }} />

      {/* Header */}
      <header style={{
        position: 'relative', zIndex: 10, flexShrink: 0,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0 16px', paddingTop: 'env(safe-area-inset-top, 0px)', minHeight: '54px',
        background: 'rgba(7,4,10,0.85)', backdropFilter: 'blur(10px)',
        borderBottom: '1px solid rgba(255,45,107,0.12)',
      }}>
        <button onClick={() => { endGame(); navigate('/home') }} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(255,255,255,0.35)', fontSize: '15px', padding: '8px', minWidth: '44px', minHeight: '44px' }}>⏸</button>

        <SafewordBanner word={safeword} />

        <button onClick={() => { if (confirm('End game?')) { endGame(); navigate('/scoreboard') } }} style={{ background: 'rgba(255,45,107,0.08)', border: '1px solid rgba(255,45,107,0.2)', borderRadius: '8px', width: 36, height: 36, cursor: 'pointer', color: 'rgba(255,100,100,0.6)', fontSize: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>✕</button>
      </header>

      {/* Progress */}
      <div style={{ flexShrink: 0, padding: '8px 16px', background: 'rgba(7,4,10,0.6)' }}>
        <div style={{ height: '3px', background: 'rgba(255,255,255,0.06)', borderRadius: '2px', overflow: 'hidden', marginBottom: '6px' }}>
          <div style={{ height: '100%', width: `${progress}%`, background: ACCENT, boxShadow: `0 0 10px rgba(${ACCENT_RGB},0.7)`, borderRadius: '2px', transition: 'width 0.5s ease' }} />
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span style={{ fontSize: '10px', color: 'rgba(255,255,255,0.25)', fontWeight: 600 }}>
            😈 Dare {localIdx + 1} of {total}
          </span>
          <span style={{ fontSize: '10px', color: 'rgba(255,255,255,0.25)', fontWeight: 600 }}>
            Swipe right when done
          </span>
        </div>
      </div>

      {/* Player strip */}
      <div style={{ display: 'flex', gap: '8px', padding: '8px 16px 10px', overflowX: 'auto', flexShrink: 0, scrollbarWidth: 'none' }}>
        {players.map((p, i) => (
          <div key={p.id} style={{ flexShrink: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '3px' }}>
            <div style={{
              width: '38px', height: '38px', borderRadius: '50%',
              background: p.color?.bg ?? 'rgba(255,45,107,0.2)',
              border: `2px solid ${i === localPlayer % players.length ? ACCENT : 'transparent'}`,
              boxShadow: i === localPlayer % players.length ? `0 0 14px rgba(${ACCENT_RGB},0.5)` : 'none',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: '12px',
              color: p.color?.text ?? '#fff',
              transform: i === localPlayer % players.length ? 'scale(1.1)' : 'scale(1)',
              transition: 'all 0.3s',
            }}>
              {p.name.slice(0, 2).toUpperCase()}
            </div>
            <span style={{ fontSize: '9px', fontWeight: 600, color: i === localPlayer % players.length ? 'rgba(255,255,255,0.8)' : 'rgba(255,255,255,0.2)' }}>
              {p.name}
            </span>
          </div>
        ))}
      </div>

      {/* Card area */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '8px 20px', position: 'relative', zIndex: 5 }}>
        <div style={{ position: 'relative', width: '100%', maxWidth: '340px' }}>
          {/* Ghost cards */}
          <div style={{ position: 'absolute', top: '-10px', left: '6px', right: '6px', bottom: 0, borderRadius: '20px', background: '#1a0a12', opacity: 0.35, border: '1px solid rgba(255,45,107,0.06)' }} />
          <div style={{ position: 'absolute', top: '-5px', left: '3px', right: '3px', bottom: 0, borderRadius: '20px', background: '#1a0a12', opacity: 0.6, border: '1px solid rgba(255,45,107,0.08)' }} />

          {isPenalty ? (
            <PenaltyCard playerName={player?.name} onDone={() => advance('done')} />
          ) : (
            <div
              ref={cardRef}
              onMouseDown={onPointerDown} onMouseMove={onPointerMove} onMouseUp={onPointerUp} onMouseLeave={onPointerUp}
              onTouchStart={onPointerDown} onTouchMove={e => { e.preventDefault(); onPointerMove(e) }} onTouchEnd={onPointerUp}
              style={{
                position: 'relative', borderRadius: '22px', overflow: 'hidden',
                background: '#12050e',
                border: `1px solid rgba(${ACCENT_RGB},0.25)`,
                boxShadow: `0 20px 60px rgba(0,0,0,0.7), 0 2px 0 rgba(${ACCENT_RGB},0.2)`,
                cursor: 'grab', userSelect: 'none', WebkitUserSelect: 'none',
              }}
            >
              {/* Overlays */}
              <div style={{ position: 'absolute', inset: 0, borderRadius: '22px', zIndex: 5, background: 'rgba(57,255,20,0.12)', border: '2px solid rgba(57,255,20,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: '28px', color: '#39ff14', opacity: overlayDone, pointerEvents: 'none' }}>✓ DONE</div>
              <div style={{ position: 'absolute', inset: 0, borderRadius: '22px', zIndex: 5, background: 'rgba(155,93,229,0.12)', border: '2px solid rgba(155,93,229,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: '28px', color: '#9b5de5', opacity: overlaySkip, pointerEvents: 'none' }}>SKIP →</div>

              {/* Top stripe */}
              <div style={{ height: '4px', background: `linear-gradient(90deg, ${ACCENT}, rgba(${ACCENT_RGB},0.2))` }} />

              <div style={{ padding: '22px 20px 20px' }}>
                {/* Badge */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                  <div style={{
                    display: 'inline-flex', alignItems: 'center', gap: '6px',
                    borderRadius: '100px', padding: '5px 12px',
                    background: `rgba(${ACCENT_RGB},0.12)`,
                    border: `1px solid rgba(${ACCENT_RGB},0.3)`,
                    fontSize: '11px', fontWeight: 700, letterSpacing: '0.06em', color: ACCENT,
                  }}>
                    😈 DARE
                  </div>
                  <span style={{ fontSize: '10px', color: 'rgba(255,255,255,0.2)', fontWeight: 600 }}>
                    #{card.number}
                  </span>
                </div>

                {/* Dare text */}
                <div style={{
                  fontFamily: "'Syne',sans-serif", fontWeight: 800,
                  fontSize: 'clamp(17px,4.5vw,22px)',
                  color: 'var(--text-primary)', lineHeight: 1.4,
                  letterSpacing: '-0.01em', marginBottom: '22px',
                  minHeight: '80px',
                }}>
                  {card.text}
                </div>

                {/* Player row */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: player?.color?.dot ?? ACCENT, flexShrink: 0 }} />
                  <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.3)', fontWeight: 600 }}>It's </span>
                  <span style={{ fontSize: '12px', color: player?.color?.text ?? '#fff', fontWeight: 700 }}>{player?.name}</span>
                  <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.3)', fontWeight: 600 }}>'s dare</span>
                </div>
              </div>
            </div>
          )}
        </div>

        <p style={{ fontSize: '10px', color: 'rgba(255,255,255,0.15)', textAlign: 'center', marginTop: '16px', letterSpacing: '0.04em' }}>
          Say <strong style={{ color: 'rgba(255,45,107,0.5)', fontFamily: "'Syne',sans-serif" }}>{safeword}</strong> anytime to skip — no questions
        </p>
      </div>

      {/* Buttons */}
      {!isPenalty && (
        <div style={{ position: 'relative', zIndex: 10, flexShrink: 0, padding: '10px 18px 8px', display: 'flex', gap: '10px' }}>
          <button onClick={() => advance('skip')} style={{
            flex: '0 0 90px', height: '58px', borderRadius: '14px',
            background: 'rgba(155,93,229,0.08)', border: '1px solid rgba(155,93,229,0.2)',
            cursor: 'pointer', fontFamily: "'Syne',sans-serif",
            fontWeight: 800, fontSize: '12px', color: 'rgba(155,93,229,0.6)', letterSpacing: '0.04em',
          }}>SKIP</button>
          <button onClick={() => advance('done')} className="pulse-red" style={{
            flex: 1, height: '58px', borderRadius: '14px',
            background: ACCENT, border: 'none', cursor: 'pointer',
            fontFamily: "'Syne',sans-serif", fontWeight: 800,
            fontSize: '16px', color: 'var(--text-primary)', letterSpacing: '0.05em',
          }}>✓ DONE</button>
        </div>
      )}

      {!isPenalty && (
        <div style={{ width: '100%', display: 'flex', justifyContent: 'center', padding: `0 18px calc(28px + env(safe-area-inset-bottom, 0px))` }}>
          <button
            onClick={() => advance('skip')}
            style={{
              background: 'rgba(255,45,107,0.04)',
              border: '1px dashed rgba(255,45,107,0.18)',
              padding: '6px 14px',
              borderRadius: '20px',
              fontSize: '11px',
              color: 'rgba(255,45,107,0.4)',
              cursor: 'pointer',
              fontFamily: "'Inter', sans-serif"
            }}
          >
            🛡️ Silent Skip (No Questions Asked)
          </button>
        </div>
      )}
    </div>
  )
}
