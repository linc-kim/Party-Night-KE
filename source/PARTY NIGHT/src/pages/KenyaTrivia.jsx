/**
 * Party Night — Kenya at 50 Trivia Screen
 * File: src/pages/KenyaTrivia.jsx
 */

import { useState, useEffect, useRef, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { useGame } from '../context/GameContext'
import { buildDeck, getPoints } from '../data/cards-kenya50'
import { buildPlaySequence } from '../utils/cardSequence'

const ACCENT     = '#ffd60a'
const ACCENT_RGB = '255,214,10'

const CATEGORY_ICONS = {
  history:      '📜',
  geography:    '🗺️',
  pop_culture:  '🎵',
  sports:       '🏃',
  food_culture: '🍽️',
  politics:     '🏛️',
}

const DIFF_COLORS = { easy: '#39ff14', medium: '#ffd60a', hard: '#ff2d6b' }
const DIFF_LABELS = { easy: 'Easy  +1pt', medium: 'Medium  +2pts', hard: 'Hard  +3pts' }

// ─── Timer Arc ────────────────────────────────────────────────────────────────
function TimerArc({ seconds, total }) {
  const r    = 20
  const circ = 2 * Math.PI * r
  const pct  = seconds / total
  const fill = circ * pct
  const col  = seconds <= 5 ? '#ff2d6b' : seconds <= 10 ? '#ffd60a' : ACCENT

  return (
    <svg width="56" height="56" viewBox="0 0 56 56">
      <circle cx="28" cy="28" r={r} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="4" />
      <circle cx="28" cy="28" r={r} fill="none" stroke={col} strokeWidth="4"
        strokeLinecap="round"
        strokeDasharray={`${fill} ${circ}`}
        transform="rotate(-90 28 28)"
        style={{ transition: 'stroke-dasharray 1s linear, stroke 0.3s' }}
      />
      <text x="28" y="28" textAnchor="middle" dominantBaseline="central"
        fontFamily="'Syne',sans-serif" fontWeight="800" fontSize="14" fill={col}>
        {seconds}
      </text>
    </svg>
  )
}

// ─── Reveal Overlay ───────────────────────────────────────────────────────────
function RevealOverlay({ card, wasCorrect, onNext, playerName, points }) {
  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 100,
      background: 'rgba(var(--bg-base-rgb,10,10,15),0.96)',
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      padding: '32px 24px', textAlign: 'center',
      animation: 'fadeIn 0.22s ease both',
    }}>
      <div style={{ fontSize: '56px', marginBottom: '16px' }}>
        {wasCorrect ? '🎉' : '😬'}
      </div>

      <div style={{
        fontFamily: "'Syne', sans-serif", fontWeight: 800,
        fontSize: '22px', color: wasCorrect ? '#39ff14' : '#ff2d6b',
        marginBottom: '8px', letterSpacing: '-0.01em',
      }}>
        {wasCorrect ? `+${points} Point${points !== 1 ? 's' : ''}!` : 'Not quite!'}
      </div>

      <div style={{ fontSize: '13px', color: 'rgba(255,255,255,0.4)', marginBottom: '28px' }}>
        {wasCorrect ? `${playerName} got it!` : `Better luck next time, ${playerName}`}
      </div>

      {/* Answer */}
      <div style={{
        width: '100%', background: 'var(--bg-surface)',
        border: '1px solid var(--border-subtle)',
        borderRadius: '14px', padding: '18px 20px',
        marginBottom: card.funFact ? '12px' : '32px',
      }}>
        <div style={{ fontSize: '10px', fontWeight: 600, color: 'rgba(255,255,255,0.28)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '8px' }}>
          Answer
        </div>
        <div style={{
          fontFamily: "'Syne', sans-serif", fontWeight: 800,
          fontSize: '17px', color: 'var(--text-primary)', lineHeight: 1.3,
        }}>
          {card.answer}
        </div>
      </div>

      {/* Fun fact */}
      {card.funFact && (
        <div style={{
          width: '100%', background: 'rgba(255,214,10,0.08)',
          border: '1px solid rgba(255,214,10,0.2)',
          borderRadius: '12px', padding: '14px 16px',
          marginBottom: '32px', textAlign: 'left',
        }}>
          <div style={{ fontSize: '10px', fontWeight: 600, color: '#ffd60a', letterSpacing: '0.1em', marginBottom: '6px' }}>
            💡 FUN FACT
          </div>
          <div style={{ fontSize: '12.5px', color: 'rgba(255,255,255,0.55)', lineHeight: 1.5 }}>
            {card.funFact}
          </div>
        </div>
      )}

      <button
        onClick={onNext}
        style={{
          width: '100%', height: '58px', borderRadius: '14px',
          background: ACCENT, border: 'none', cursor: 'pointer',
          fontFamily: "'Syne', sans-serif", fontWeight: 800,
          fontSize: '16px', color: 'var(--bg-base)', letterSpacing: '0.05em',
          boxShadow: `0 4px 24px rgba(${ACCENT_RGB},0.4)`,
        }}
      >
        NEXT QUESTION →
      </button>
    </div>
  )
}

// ─── Main ─────────────────────────────────────────────────────────────────────
export default function KenyaTrivia() {
  const navigate  = useNavigate()
  const { players, settings, addScore, endGame } = useGame()

  const timerOn    = settings.timer !== false
  const timerSecs  = 30
  const totalQs    = parseInt(settings.questions ?? 10)
  const helpMode   = settings.helpMode === 'reveal' ? 'reveal' : 'hint'

  const deckRef    = useRef(buildPlaySequence(buildDeck(settings.category ?? 'mixed', settings.difficulty ?? 'mixed'), totalQs))
  const [qIndex,   setQIndex]   = useState(0)
  const [pIndex,   setPIndex]   = useState(0)
  const [seconds,  setSeconds]  = useState(timerSecs)
  const [hintUsed, setHintUsed] = useState(false)
  const [answerShown, setAnswerShown] = useState(false)
  const [reveal,   setReveal]   = useState(null) // { wasCorrect }
  const [done,     setDone]     = useState(false)
  const timerRef   = useRef(null)

  const card    = deckRef.current[qIndex]
  // Always protect index selectors inside your handler buttons:
const player = players && players.length > 0 ? players[pIndex % players.length] : { name: 'Player' };
  const pts     = getPoints(card?.difficulty ?? 'easy')
  const progress = ((qIndex) / totalQs) * 100

  // ── Timer ──────────────────────────────────────────────────────────────────
  const stopTimer = useCallback(() => clearInterval(timerRef.current), [])

  const startTimer = useCallback(() => {
    if (!timerOn) return
    stopTimer()
    setSeconds(timerSecs)
    timerRef.current = setInterval(() => {
      setSeconds(p => {
        if (p <= 1) { clearInterval(timerRef.current); handleAnswer(false, true); return 0 }
        return p - 1
      })
    }, 1000)
  }, [timerOn])

  useEffect(() => { startTimer() }, [qIndex])
  useEffect(() => () => stopTimer(), [])

  function handleAnswer(correct, timedOut = false) {
    stopTimer()
    if (correct) addScore(player.id, pts)
    setReveal({ wasCorrect: correct && !timedOut })
  }

  function handleNext() {
    setReveal(null)
    setHintUsed(false)
    setAnswerShown(false)
    const nextQ = qIndex + 1
    if (nextQ >= totalQs) {
      endGame()
      navigate('/scoreboard')
      return
    }
    setQIndex(nextQ)
    setPIndex((pIndex + 1) % players.length)
  }

  if (!card) return null

  return (
    <div style={{ height: '100%', background: 'var(--bg-base)', fontFamily: "'Inter', sans-serif", color: 'var(--text-primary)' }}>
      <style>{`
        @keyframes fadeIn { from{opacity:0} to{opacity:1} }
        @keyframes slideUp { from{opacity:0;transform:translateY(16px)} to{opacity:1;transform:translateY(0)} }
      `}</style>

      {reveal && (
        <RevealOverlay
          card={card} wasCorrect={reveal.wasCorrect}
          onNext={handleNext} playerName={player?.name}
          points={pts}
        />
      )}

      {/* Header */}
      <header style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0 16px', paddingTop: 'env(safe-area-inset-top, 0px)', minHeight: '54px',
        background: 'var(--bg-overlay)', backdropFilter: 'blur(10px)',
        borderBottom: '1px solid rgba(255,255,255,0.05)',
        position: 'sticky', top: 0, zIndex: 10,
      }}>
        <button onClick={() => navigate('/home')} style={{
          background: 'none', border: 'none', cursor: 'pointer',
          color: 'rgba(255,255,255,0.4)', fontSize: '13px', fontWeight: 500,
          padding: '8px', minWidth: '48px', minHeight: '48px',
        }}>← Exit</button>

        <div style={{ textAlign: 'center' }}>
          <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: '13px', color: 'rgba(255,255,255,0.7)', letterSpacing: '0.03em' }}>
            🇰🇪 KENYA AT 50
          </div>
          <div style={{ fontSize: '10px', color: 'rgba(255,255,255,0.28)', letterSpacing: '0.04em' }}>
            Q{qIndex + 1} of {totalQs}
          </div>
        </div>

        {timerOn
          ? <TimerArc seconds={seconds} total={timerSecs} />
          : <div style={{ width: '48px' }} />
        }
      </header>

      {/* Progress bar */}
      <div style={{ height: '3px', background: 'rgba(255,255,255,0.06)' }}>
        <div style={{
          height: '100%', background: ACCENT,
          width: `${progress}%`,
          boxShadow: `0 0 8px rgba(${ACCENT_RGB},0.6)`,
          transition: 'width 0.5s ease',
        }} />
      </div>

      {/* Content */}
      <main style={{ padding: `24px 18px calc(100px + env(safe-area-inset-bottom, 0px))`, overflowY: 'auto', WebkitOverflowScrolling: 'touch', overscrollBehaviorY: 'contain', touchAction: 'pan-y', flex: 1 }}>

        {/* Current player */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: '10px',
          padding: '10px 14px', borderRadius: '12px',
          background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)',
          marginBottom: '20px',
        }}>
          <div style={{
            width: '36px', height: '36px', borderRadius: '50%',
            background: player?.color?.bg ?? 'rgba(255,214,10,0.2)',
            border: `2px solid ${ACCENT}`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: '13px',
            color: ACCENT, flexShrink: 0,
          }}>
            {player?.name?.slice(0, 2).toUpperCase()}
          </div>
          <div>
            <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: '13px', color: 'var(--text-primary)' }}>
              {player?.name}'s question
            </div>
            <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.3)' }}>
              Answer correctly to earn points
            </div>
          </div>
        </div>

        {/* Category + difficulty badge */}
        <div style={{ display: 'flex', gap: '8px', marginBottom: '16px', flexWrap: 'wrap' }}>
          <span style={{
            display: 'inline-flex', alignItems: 'center', gap: '5px',
            background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '100px', padding: '4px 10px',
            fontSize: '11px', fontWeight: 600, color: 'rgba(255,255,255,0.45)',
          }}>
            {CATEGORY_ICONS[card.category]} {card.category.replace('_', ' ')}
          </span>
          <span style={{
            display: 'inline-flex', alignItems: 'center', gap: '5px',
            background: `${DIFF_COLORS[card.difficulty]}14`,
            border: `1px solid ${DIFF_COLORS[card.difficulty]}30`,
            borderRadius: '100px', padding: '4px 10px',
            fontSize: '11px', fontWeight: 700, color: DIFF_COLORS[card.difficulty],
            letterSpacing: '0.03em',
          }}>
            {DIFF_LABELS[card.difficulty]}
          </span>
        </div>

        {/* Question */}
        <div style={{
          background: 'var(--bg-surface)',
          border: `1px solid rgba(${ACCENT_RGB},0.15)`,
          borderLeft: `3px solid ${ACCENT}`,
          borderRadius: '16px', padding: '22px 18px',
          marginBottom: '20px',
          animation: 'slideUp 0.35s ease both',
        }}>
          <div style={{
            fontFamily: "'Syne',sans-serif", fontWeight: 800,
            fontSize: 'clamp(17px,4.5vw,22px)',
            color: 'var(--text-primary)', lineHeight: 1.35, letterSpacing: '-0.01em',
          }}>
            {card.question}
          </div>
        </div>

        {/* Help — hint OR reveal answer, depending on settings */}
        {(helpMode === 'reveal' || card.hint) && (
          <div style={{ marginBottom: '20px' }}>
            {!hintUsed ? (
              <button
                onClick={() => setHintUsed(true)}
                style={{
                  width: '100%', padding: '12px',
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px dashed rgba(255,255,255,0.12)',
                  borderRadius: '12px', cursor: 'pointer',
                  fontFamily: "'Inter',sans-serif", fontSize: '13px',
                  fontWeight: 600, color: 'rgba(255,255,255,0.35)',
                  letterSpacing: '0.03em',
                }}
              >
                {helpMode === 'reveal' ? '👁️ Reveal answer' : '💡 Show hint'}{' '}
                <span style={{ color: 'rgba(255,255,255,0.2)', fontSize: '11px' }}>(no penalty)</span>
              </button>
            ) : (
              <div style={{
                padding: '12px 14px', borderRadius: '12px',
                background: 'rgba(255,214,10,0.07)',
                border: '1px solid rgba(255,214,10,0.2)',
                fontSize: '13px', color: 'rgba(255,214,10,0.8)',
                lineHeight: 1.5, animation: 'fadeIn 0.2s ease',
              }}>
                {helpMode === 'reveal' ? <>👁️ {card.answer}</> : <>💡 {card.hint}</>}
              </div>
            )}
          </div>
        )}

        {/* Tap-to-reveal — shown in hint mode (host judges before pressing) */}
        {helpMode === 'hint' && (
          <>
            <button
              onClick={() => setAnswerShown(s => !s)}
              style={{
                display: 'block', width: '100%', background: 'none', border: 'none',
                cursor: 'pointer', padding: '6px 0 12px', textAlign: 'center',
              }}
            >
              <span style={{
                fontSize: '11px',
                color: answerShown ? ACCENT : 'rgba(255,255,255,0.25)',
                letterSpacing: '0.04em', fontWeight: 600, textTransform: 'uppercase',
                borderBottom: `1px dashed ${answerShown ? `rgba(${ACCENT_RGB},0.4)` : 'rgba(255,255,255,0.15)'}`,
                paddingBottom: '2px', transition: 'color 0.2s, border-color 0.2s',
              }}>
                {answerShown ? '🙈 Hide answer' : 'Did they get it right? · 👁️ Tap to reveal answer'}
              </span>
            </button>

            {answerShown && (
              <div style={{
                marginBottom: '14px', padding: '12px 14px', borderRadius: '12px',
                background: `rgba(${ACCENT_RGB},0.07)`,
                border: `1px solid rgba(${ACCENT_RGB},0.2)`,
                fontSize: '13px', color: `rgba(${ACCENT_RGB},0.9)`,
                lineHeight: 1.5, animation: 'fadeIn 0.2s ease', textAlign: 'center',
              }}>
                <div style={{ fontSize: '10px', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '6px', opacity: 0.7 }}>Answer</div>
                <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: '16px', color: 'var(--text-primary)' }}>{card.answer}</div>
              </div>
            )}
          </>
        )}

        {/* Judge buttons */}
        {helpMode === 'hint' && (
          <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.25)', textAlign: 'center', marginBottom: '12px', letterSpacing: '0.04em', fontWeight: 600, textTransform: 'uppercase' }}>
            Did they get it right?
          </div>
        )}

        <div style={{ display: 'flex', gap: '10px' }}>
          <button
            onClick={() => handleAnswer(false)}
            style={{
              flex: 1, height: '58px', borderRadius: '14px',
              background: 'rgba(255,45,107,0.1)',
              border: '1px solid rgba(255,45,107,0.25)',
              cursor: 'pointer', fontFamily: "'Syne',sans-serif",
              fontWeight: 800, fontSize: '15px', color: '#ff2d6b',
              letterSpacing: '0.04em',
            }}
          >
            ✕ WRONG
          </button>
          <button
            onClick={() => handleAnswer(true)}
            style={{
              flex: 1, height: '58px', borderRadius: '14px',
              background: ACCENT, border: 'none', cursor: 'pointer',
              fontFamily: "'Syne',sans-serif", fontWeight: 800,
              fontSize: '15px', color: 'var(--bg-base)', letterSpacing: '0.04em',
              boxShadow: `0 4px 20px rgba(${ACCENT_RGB},0.4)`,
            }}
          >
            ✓ CORRECT
          </button>
        </div>
      </main>
    </div>
  )
}
