/**
 * Party Night — Gameplay (Prompt Games)
 * File: src/pages/Gameplay.jsx
 *
 * Used by: Truth or Dare, WYR, NHIE, Do or Drink, Dare or Dare
 * Reads deck + players + settings from GameContext.
 * Swipe right = done (+1pt) · Swipe left = skip
 */
import { useState, useRef, useEffect, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { useGame } from '../context/GameContext'
import { GAME_CONFIG } from './PlayerSetup'

// ─── Card type badge colours ──────────────────────────────────────────────────
const TYPE_STYLES = {
  truth:  { color: '#3a86ff', rgb: '58,134,255',   label: '🤫 TRUTH' },
  dare:   { color: '#ff2d6b', rgb: '255,45,107',   label: '🎯 DARE'  },
  choice: { color: '#9b5de5', rgb: '155,93,229',   label: '⚡ CHOOSE' },
  nhie:   { color: '#3a86ff', rgb: '58,134,255',   label: '🤫 NEVER' },
}

// Decks that don't carry a per-card `type` get a sensible default badge.
const DEFAULT_TYPE = {
  'truth-dare': 'truth',
  'wyr':        'choice',
  'nhie':       'nhie',
  'do-drink':   'dare',
  'dare-dare':  'dare',
}

// ─── WYR Vote Bar ─────────────────────────────────────────────────────────────
function VoteBar({ card, accentRgb, settings }) {
  const [vote, setVote] = useState(null)
  const [tally, setTally] = useState({ a: 0, b: 0 })

  function handleVote(side) {
    if (vote) return
    setVote(side)
    setTally(t => ({ ...t, [side]: t[side] + 1 }))
  }

  const total = tally.a + tally.b
  const pctA  = total ? Math.round((tally.a / total) * 100) : 50
  const pctB  = 100 - pctA

  return (
    <div>
      <div style={{
        fontFamily: "'Syne',sans-serif", fontWeight: 800,
        fontSize: 'clamp(18px,5vw,24px)', color: 'var(--text-primary)',
        lineHeight: 1.3, letterSpacing: '-0.01em',
        minHeight: '80px', marginBottom: '20px',
      }}>
        {card.text ?? `${card.optionA}  —  OR —  ${card.optionB}`}
      </div>

      {card.optionA && (
        <>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: vote && settings?.voting ? '16px' : '0' }}>
            {[{key:'a', text: card.optionA}, {key:'b', text: card.optionB}].map(opt => (
              <button key={opt.key} onClick={() => handleVote(opt.key)} style={{
                padding: '14px 16px', borderRadius: '12px', cursor: vote ? 'default' : 'pointer',
                background: vote === opt.key ? `rgba(${accentRgb},0.15)` : 'var(--bg-raised)',
                border: `1.5px solid ${vote === opt.key ? `rgba(${accentRgb},0.5)` : 'rgba(255,255,255,0.08)'}`,
                fontFamily: "'Inter',sans-serif", fontWeight: 600,
                fontSize: '13px', color: vote === opt.key ? '#fff' : 'rgba(255,255,255,0.6)',
                textAlign: 'left', lineHeight: 1.4, transition: 'all 0.2s',
              }}>
                {opt.text}
              </button>
            ))}
          </div>

          {/* Results bar */}
          {vote && settings?.voting && (
            <div style={{ marginTop: '12px' }}>
              <div style={{ height: '6px', borderRadius: '3px', background: 'rgba(255,255,255,0.08)', overflow: 'hidden', marginBottom: '6px' }}>
                <div style={{ height: '100%', width: `${pctA}%`, background: `rgba(${accentRgb},1)`, borderRadius: '3px', transition: 'width 0.5s ease' }} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: 'rgba(255,255,255,0.35)', fontWeight: 600 }}>
                <span>A: {pctA}%</span><span>B: {pctB}%</span>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  )
}

// ─── Main ─────────────────────────────────────────────────────────────────────
export default function Gameplay({ gameId }) {
  const navigate = useNavigate()
  const {
    players, playerIndex, settings, cardIndex, currentCard, totalCards,
    progress, round, gameOver, currentPlayer, nextCard, endGame,
  } = useGame()

  const game      = GAME_CONFIG[gameId] ?? {}
  const accent    = game.accent    ?? '#ff2d6b'
  const accentRgb = game.accentRgb ?? '255,45,107'

  // Swipe state
  const cardRef    = useRef(null)
  const dragStart  = useRef(null)
  const currentX   = useRef(0)
  const [animating, setAnimating] = useState(false)
  const [overlayDone, setOverlayDone] = useState(0)
  const [overlaySkip, setOverlaySkip] = useState(0)

  // No deck yet (e.g. direct/back navigation) — send back to settings
  useEffect(() => {
    if (totalCards === 0) {
      navigate(`/game-settings/${gameId}`, { replace: true })
    }
  }, [totalCards, gameId, navigate])

  // Deck exhausted — show final scores
  useEffect(() => {
    if (gameOver) {
      navigate('/scoreboard')
    }
  }, [gameOver, navigate])

  // ── Advance card ────────────────────────────────────────────────────────────
  const advance = useCallback((outcome) => {
    if (animating) return
    setAnimating(true)
    setOverlayDone(0)
    setOverlaySkip(0)

    const card = cardRef.current
    if (card) {
      const exitX   = outcome === 'done' ? '130%' : '-130%'
      const exitRot = outcome === 'done' ? '12deg' : '-12deg'
      card.style.transition = 'transform 0.32s cubic-bezier(0.4,0,1,1), opacity 0.32s'
      card.style.transform  = `translateX(${exitX}) rotate(${exitRot})`
      card.style.opacity    = '0'
    }

    setTimeout(() => {
      nextCard(outcome)
      if (card) {
        card.style.transition = 'none'
        card.style.transform  = ''
        card.style.opacity    = '1'
      }
      setAnimating(false)
    }, 340)
  }, [animating, nextCard])

  // ── Swipe handlers ──────────────────────────────────────────────────────────
  function onPointerDown(e) {
    dragStart.current = e.clientX ?? e.touches?.[0]?.clientX
    currentX.current  = 0
  }

  function onPointerMove(e) {
    if (dragStart.current === null || animating) return
    const x = (e.clientX ?? e.touches?.[0]?.clientX ?? 0) - dragStart.current
    currentX.current = x
    const clamped = Math.max(-140, Math.min(140, x))
    const rot     = clamped * 0.07
    if (cardRef.current) {
      cardRef.current.style.transition = 'none'
      cardRef.current.style.transform  = `translateX(${clamped}px) rotate(${rot}deg)`
    }
    const threshold = 60
    setOverlayDone(x > threshold ? Math.min(1, (x - threshold) / 60) : 0)
    setOverlaySkip(x < -threshold ? Math.min(1, (-x - threshold) / 60) : 0)
  }

  function onPointerUp() {
    if (dragStart.current === null) return
    dragStart.current = null
    setOverlayDone(0); setOverlaySkip(0)

    if (currentX.current > 80)  { advance('done'); return }
    if (currentX.current < -80) { advance('skip'); return }

    if (cardRef.current) {
      cardRef.current.style.transition = 'transform 0.3s cubic-bezier(0.34,1.2,0.64,1)'
      cardRef.current.style.transform  = 'translateX(0) rotate(0deg)'
    }
    currentX.current = 0
  }

  if (!currentCard) return null

  const typeKey   = currentCard.type ?? DEFAULT_TYPE[gameId] ?? 'truth'
  const typeStyle = TYPE_STYLES[typeKey] ?? TYPE_STYLES.truth
  const isWYR     = gameId === 'wyr'

  // Do or Drink "sober mode" swaps the dare text for a non-drinking alternative
  const cardText = (gameId === 'do-drink' && settings.sober && currentCard.soberAlternative)
    ? currentCard.soberAlternative
    : currentCard.text

  return (
    <div className="game-screen" style={{ background: 'var(--bg-base)', display: 'flex', flexDirection: 'column', overflow: 'hidden', fontFamily: "'Inter',sans-serif", color: 'var(--text-primary)' }}>
      <style>{`
        @keyframes pulseBtn { 0%,100%{box-shadow:0 4px 20px rgba(${accentRgb},0.4)} 50%{box-shadow:0 4px 32px rgba(${accentRgb},0.65)} }
        .pulse-btn { animation: pulseBtn 2.5s ease-in-out infinite; }
      `}</style>

      {/* Bg glow */}
      <div style={{
        position: 'absolute', top: '-80px', left: '50%', transform: 'translateX(-50%)',
        width: '300px', height: '300px', borderRadius: '50%',
        background: `radial-gradient(circle, rgba(${accentRgb},0.12) 0%, transparent 70%)`,
        pointerEvents: 'none', zIndex: 0,
      }} />

      {/* Header */}
      <header style={{
        position: 'relative', zIndex: 10, flexShrink: 0,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0 16px',
        paddingTop: 'env(safe-area-inset-top, 0px)',
        minHeight: '54px',
        background: 'var(--bg-overlay)', backdropFilter: 'blur(10px)',
        borderBottom: '1px solid rgba(255,255,255,0.05)',
      }}>
        <button onClick={() => { endGame(); navigate('/home') }} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(255,255,255,0.4)', fontSize: '15px', padding: '8px', minWidth: '44px', minHeight: '44px' }}>⏸</button>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: '13px', color: 'rgba(255,255,255,0.7)', letterSpacing: '0.03em' }}>
            {game.icon} {game.name?.toUpperCase()}
          </div>
          <div style={{ fontSize: '10px', color: 'rgba(255,255,255,0.28)' }}>
            Round {round} · Card {cardIndex + 1} of {totalCards}
          </div>
        </div>
        <button onClick={() => { if (confirm('End game?')) { endGame(); navigate('/scoreboard') } }} style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border-subtle)', borderRadius: '8px', width: 36, height: 36, cursor: 'pointer', color: 'rgba(255,100,100,0.5)', fontSize: '12px' }}>✕</button>
      </header>

      {/* Progress */}
      <div style={{ flexShrink: 0, padding: '0 16px 10px', background: 'var(--bg-overlay)' }}>
        <div style={{ height: '3px', background: 'rgba(255,255,255,0.07)', borderRadius: '2px', overflow: 'hidden', marginBottom: '6px' }}>
          <div style={{ height: '100%', width: `${progress}%`, background: accent, boxShadow: `0 0 8px rgba(${accentRgb},0.6)`, transition: 'width 0.5s ease', borderRadius: '2px' }} />
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span style={{ fontSize: '10px', color: 'rgba(255,255,255,0.28)', fontWeight: 500 }}>{cardIndex + 1} of {totalCards} cards</span>
          <span style={{ fontSize: '10px', color: 'rgba(255,255,255,0.28)', fontWeight: 500 }}>Swipe right when done</span>
        </div>
      </div>

      {/* Player strip */}
      <div style={{ display: 'flex', gap: '8px', padding: '8px 16px 10px', overflowX: 'auto', flexShrink: 0, scrollbarWidth: 'none' }}>
        {players.map((p, i) => (
          <div key={p.id} style={{ flexShrink: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '3px' }}>
            <div style={{
              width: '40px', height: '40px', borderRadius: '50%',
              background: p.color?.bg,
              border: `2px solid ${i === playerIndex ? accent : 'transparent'}`,
              boxShadow: i === playerIndex ? `0 0 12px rgba(${accentRgb},0.45)` : 'none',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: '13px',
              color: p.color?.text,
              transform: i === playerIndex ? 'scale(1.1)' : 'scale(1)',
              transition: 'all 0.3s',
            }}>
              {p.name.slice(0, 2).toUpperCase()}
            </div>
            <span style={{ fontSize: '9px', fontWeight: 600, color: i === playerIndex ? 'rgba(255,255,255,0.8)' : 'rgba(255,255,255,0.25)', letterSpacing: '0.02em' }}>
              {p.name}
            </span>
          </div>
        ))}
      </div>

      {/* Card area */}
      <div style={{
        flex: 1, display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        padding: '8px 20px', position: 'relative', zIndex: 5,
      }}>
        {/* Ghost cards */}
        <div style={{ position: 'relative', width: '100%', maxWidth: '340px' }}>
          <div style={{ position: 'absolute', top: '-10px', left: '6px', right: '6px', bottom: 0, borderRadius: '20px', background: 'var(--bg-surface)', opacity: 0.35, border: '1px solid rgba(255,255,255,0.04)' }} />
          <div style={{ position: 'absolute', top: '-5px', left: '3px', right: '3px', bottom: 0, borderRadius: '20px', background: 'var(--bg-surface)', opacity: 0.6, border: '1px solid rgba(255,255,255,0.04)' }} />

          {/* Main card */}
          <div
            ref={cardRef}
            onMouseDown={onPointerDown} onMouseMove={onPointerMove} onMouseUp={onPointerUp} onMouseLeave={onPointerUp}
            onTouchStart={onPointerDown} onTouchMove={e => { e.preventDefault(); onPointerMove(e) }} onTouchEnd={onPointerUp}
            style={{
              position: 'relative', borderRadius: '22px', overflow: 'hidden',
              background: 'var(--bg-surface)',
              border: `1px solid rgba(${accentRgb},0.2)`,
              boxShadow: `0 20px 60px rgba(0,0,0,0.5), 0 2px 0 rgba(${accentRgb},0.15)`,
              cursor: 'grab', userSelect: 'none', WebkitUserSelect: 'none',
            }}
          >
            {/* Done overlay */}
            <div style={{
              position: 'absolute', inset: 0, borderRadius: '22px', zIndex: 5,
              background: 'rgba(57,255,20,0.15)', border: '2px solid rgba(57,255,20,0.5)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: '28px', color: '#39ff14', letterSpacing: '0.06em',
              opacity: overlayDone, pointerEvents: 'none', transition: 'opacity 0.08s',
            }}>✓ DONE</div>

            {/* Skip overlay */}
            <div style={{
              position: 'absolute', inset: 0, borderRadius: '22px', zIndex: 5,
              background: 'rgba(255,107,53,0.12)', border: '2px solid rgba(255,107,53,0.4)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: '28px', color: '#ff6b35', letterSpacing: '0.06em',
              opacity: overlaySkip, pointerEvents: 'none', transition: 'opacity 0.08s',
            }}>SKIP →</div>

            {/* Stripe */}
            <div style={{ height: '4px', background: `linear-gradient(90deg, ${typeStyle.color}, rgba(${typeStyle.rgb},0.3))` }} />

            <div style={{ padding: '22px 20px 18px' }}>
              {/* Badge row */}
              <div style={{ display:'flex', alignItems:'center', gap:'6px', marginBottom:'16px', flexWrap:'wrap' }}>
                <div style={{
                  display: 'inline-flex', alignItems: 'center', gap: '5px',
                  borderRadius: '100px', padding: '5px 12px',
                  background: `rgba(${typeStyle.rgb},0.12)`,
                  border: `1px solid rgba(${typeStyle.rgb},0.3)`,
                  fontSize: '11px', fontWeight: 700, letterSpacing: '0.06em',
                  color: typeStyle.color, textTransform: 'uppercase',
                }}>
                  {typeStyle.label}
                </div>
                {(gameId === 'do-drink' || gameId === 'dare-dare') && (
                  <div style={{
                    display: 'inline-flex', alignItems: 'center',
                    borderRadius: '100px', padding: '5px 10px',
                    background: 'rgba(255,107,53,0.12)',
                    border: '1px solid rgba(255,107,53,0.4)',
                    fontSize: '10px', fontWeight: 800, letterSpacing: '0.08em',
                    color: '#ff6b35',
                  }}>
                    🔞 18+
                  </div>
                )}
              </div>

              {/* Card text / WYR */}
              {isWYR
                ? <VoteBar card={currentCard} accentRgb={accentRgb} settings={settings} />
                : (
                  <div style={{
                    fontFamily: "'Syne',sans-serif", fontWeight: 800,
                    fontSize: 'clamp(18px,5vw,24px)', color: 'var(--text-primary)',
                    lineHeight: 1.35, letterSpacing: '-0.01em', marginBottom: '20px', minHeight: '80px',
                  }}>
                    {cardText}
                  </div>
                )
              }

              {/* Player row */}
              {!isWYR && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: currentPlayer?.color?.dot ?? accent, flexShrink: 0 }} />
                  <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.35)', fontWeight: 600 }}>It's </span>
                  <span style={{ fontSize: '12px', color: currentPlayer?.color?.text ?? '#fff', fontWeight: 700 }}>{currentPlayer?.name}</span>
                  <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.35)', fontWeight: 600 }}>'s turn</span>
                </div>
              )}
            </div>
          </div>
        </div>

        <p style={{ fontSize: '10px', color: 'rgba(255,255,255,0.18)', textAlign: 'center', marginTop: '16px', letterSpacing: '0.04em' }}>
          Swipe right when done · Swipe left to skip
        </p>
      </div>

      {/* Buttons */}
      <div style={{
        position: 'relative', zIndex: 10, flexShrink: 0,
        padding: `10px 18px calc(32px + env(safe-area-inset-bottom, 0px))`, display: 'flex', gap: '10px',
      }}>
        <button onClick={() => advance('skip')} style={{
          flex: '0 0 90px', height: '58px', borderRadius: '14px',
          background: 'rgba(255,255,255,0.06)',
          border: '1px solid rgba(255,255,255,0.1)',
          cursor: 'pointer', fontFamily: "'Syne',sans-serif",
          fontWeight: 800, fontSize: '13px', color: 'rgba(255,255,255,0.45)', letterSpacing: '0.04em',
        }}>SKIP</button>
        <button onClick={() => advance('done')} className="pulse-btn" style={{
          flex: 1, height: '58px', borderRadius: '14px',
          background: accent, border: 'none', cursor: 'pointer',
          fontFamily: "'Syne',sans-serif", fontWeight: 800,
          fontSize: '16px', color: 'var(--text-primary)', letterSpacing: '0.05em',
        }}>✓ DONE</button>
      </div>
    </div>
  )
}
