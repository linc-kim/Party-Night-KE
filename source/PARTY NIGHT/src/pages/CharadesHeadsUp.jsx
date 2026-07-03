/**
 * Party Night — Heads Up Charades (+ Reverse Charades)
 * File: src/pages/CharadesHeadsUp.jsx
 *
 * Props:
 * reverse (bool) — if true, group acts, one person guesses
 *
 * Motion controls:
 * Tilt FORWARD (face-down) → CORRECT  → green flash
 * Tilt BACKWARD (face-up)  → PASS     → red flash
 * Keyboard:  ↓ / J = correct,  ↑ / K = pass  (dev/desktop fallback)
 */

import { useState, useEffect, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGame } from '../context/GameContext';
import { useMotionControls, useKeyboardFallback } from '../hooks/useMotionControls';
import { useInfiniteCards } from '../hooks/useInfiniteCards';
import { buildDeck } from '../data/cards-charades';

// ── Sound effects (Web Audio API — Proactive Unlocking Engine) ────────────────
function useSound() {
  const ctx = useRef(null);

  function getCtx() {
  if (!ctx.current) {
    ctx.current = new (window.AudioContext || window.webkitAudioContext)();
  }
  // CRITICAL: Force resume if the browser suspended the context
  if (ctx.current.state === 'suspended') {
    ctx.current.resume();
  }
  return ctx.current;
}

  // Active interaction handshake listener to unlock physical hardware access paths
  useEffect(() => {
    const unlock = () => {
      const context = getCtx();
      if (context) {
        // Run clean tiny buffer setup to unlock hardware access smoothly
        const buffer = context.createBuffer(1, 1, 22050);
        const source = context.createBufferSource();
        source.buffer = buffer;
        source.connect(context.destination);
        source.start(0);
        window.removeEventListener('click', unlock);
        window.removeEventListener('touchstart', unlock);
      }
    };
    window.addEventListener('click', unlock);
    window.addEventListener('touchstart', unlock);
    return () => {
      window.removeEventListener('click', unlock);
      window.removeEventListener('touchstart', unlock);
    };
  }, []);

  function playTone(freq, type, duration, gain = 0.3) {
    try {
      const c = getCtx();
      const osc = c.createOscillator();
      const g = c.createGain();
      osc.connect(g); 
      g.connect(c.destination);
      osc.type = type; 
      osc.frequency.value = freq;
      g.gain.setValueAtTime(gain, c.currentTime);
      g.gain.exponentialRampToValueAtTime(0.00001, c.currentTime + duration);
      osc.start(c.currentTime);
      osc.stop(c.currentTime + duration);
    } catch (e) {
      console.warn("Web Audio Context playback prevented:", e);
    }
  }

  return {
    correct: () => { 
      playTone(523, 'sine', 0.15); 
      setTimeout(() => playTone(784, 'sine', 0.15), 100); 
    },
    pass: () => { 
      playTone(220, 'sawtooth', 0.2, 0.15); 
    },
  };
}

// ── Vibration ─────────────────────────────────────────────────────────────────
function vibrate(pattern) {
  try { navigator.vibrate?.(pattern) } catch {}
}

// ── Flash overlay ─────────────────────────────────────────────────────────────
const FLASH_DURATION = 280

function useFlash() {
  const [flash, setFlash] = useState(null) // 'correct' | 'pass' | null

  const trigger = useCallback((type) => {
    setFlash(type)
    setTimeout(() => setFlash(null), FLASH_DURATION)
  }, [])

  return [flash, trigger]
}

// ── PHASE constants ────────────────────────────────────────────────────────────
const PHASE = {
  PERMISSION:    'permission',
  INTERSTITIAL:  'interstitial',
  COUNTDOWN:     'countdown',
  PLAYING:       'playing',
  ROUND_SUMMARY: 'round_summary',
}

const ROUND_SECONDS = 60

// ═════════════════════════════════════════════════════════════════════════════
// Main component
// ═════════════════════════════════════════════════════════════════════════════
export default function CharadesHeadsUp({ reverse = false }) {
  const navigate   = useNavigate()
  const { players, settings, endGame, addScore } = useGame()
  const sound      = useSound()

  const accent     = '#00f5d4'
  const deckKey    = settings.deck ?? 'kenyan'
  const baseDeck   = buildDeck(deckKey)

  const { card, markCorrect, markSkip, getStats } = useInfiniteCards(baseDeck)

  const [phase,      setPhase]      = useState(PHASE.PERMISSION)
  const [timeLeft,   setTimeLeft]   = useState(ROUND_SECONDS)
  const [roundScore, setRoundScore] = useState(0)
  const [results,    setResults]    = useState([])  // [{word, outcome}]
  const [playerIdx,  setPlayerIdx]  = useState(0)
  const [flash,      triggerFlash]  = useFlash()

  const timerRef   = useRef(null)
  const resultsRef = useRef([])

  // ── Current actor ────────────────────────────────────────────────────────────
  const actor = players && players.length > 0 
    ? players[playerIdx % players.length] 
    : { name: 'Player' }; 

  // ── CORRECT handler ─────────────────────────────────────────────────────────
  const handleCorrect = useCallback(() => {
    if (phase !== PHASE.PLAYING) return
    sound.correct()
    vibrate(50)
    triggerFlash('correct')
    resultsRef.current.push({ word: card?.word ?? '—', outcome: 'correct' })
    setRoundScore(s => s + 1)
    markCorrect()
  }, [phase, card, markCorrect, sound, triggerFlash])

  // ── PASS handler ─────────────────────────────────────────────────────────────
  const handlePass = useCallback(() => {
    if (phase !== PHASE.PLAYING) return
    sound.pass()
    vibrate([30, 30, 30])
    triggerFlash('pass')
    resultsRef.current.push({ word: card?.word ?? '—', outcome: 'pass' })
    markSkip()
  }, [phase, card, markSkip, sound, triggerFlash])

  // ── Motion controls ──────────────────────────────────────────────────────────
  const { permission, requestPermission, supported, landscape } = useMotionControls({
    onCorrect: handleCorrect,
    onPass:    handlePass,
    enabled:   phase === PHASE.PLAYING && !reverse,
  })

  // Keyboard fallback for desktop / reverse mode buttons
  useKeyboardFallback({
    onCorrect: handleCorrect,
    onPass:    handlePass,
    enabled:   phase === PHASE.PLAYING,
  })

  // ── Timer ────────────────────────────────────────────────────────────────────
  function startTimer() {
    clearInterval(timerRef.current)
    setTimeLeft(ROUND_SECONDS)
    timerRef.current = setInterval(() => {
      // Pause countdown while portrait (landscape required for motion mode)
      if (!reverse && !isLandscape()) return
      setTimeLeft(t => {
        if (t <= 1) {
          clearInterval(timerRef.current)
          endRound()
          return 0
        }
        return t - 1
      })
    }, 1000)
  }

  function isLandscape() {
    if (screen.orientation) return screen.orientation.type.includes('landscape')
    return window.innerWidth > window.innerHeight
  }

  function endRound() {
    clearInterval(timerRef.current)
    const finished = resultsRef.current
    setResults(finished)
    const got = finished.filter(r => r.outcome === 'correct').length
    if (actor?.id) addScore(actor.id, got)
    setPhase(PHASE.ROUND_SUMMARY)
  }

  useEffect(() => () => clearInterval(timerRef.current), [])

  // ── Phase: countdown 3-2-1 ────────────────────────────────────────────────
  function startCountdown() {
    setPhase(PHASE.COUNTDOWN)
    resultsRef.current = []
    setRoundScore(0)
    let n = 3
    const t = setInterval(() => {
      n--
      if (n <= 0) { clearInterval(t); setPhase(PHASE.PLAYING); startTimer() }
    }, 900)
  }

  // ── Next player ──────────────────────────────────────────────────────────────
  function handleNextPlayer() {
    setPlayerIdx(i => i + 1)
    setPhase(PHASE.INTERSTITIAL)
  }

  // ── Render phases ─────────────────────────────────────────────────────────────

  // ── Permission screen (iOS only) ─────────────────────────────────────────────
  if (phase === PHASE.PERMISSION) {
    const needsPermission = supported && permission === 'unknown'

    return (
      <div style={{ ...fullScreen('var(--bg-base)'), justifyContent: 'space-between' }}>
        {/* Header row — safe area + leave btn */}
        <div style={{
          display: 'flex', justifyContent: 'flex-end', alignItems: 'center',
          padding: '12px 16px',
          paddingTop: 'max(12px, env(safe-area-inset-top))',
          flexShrink: 0,
        }}>
          <button onClick={() => { endGame(); navigate('/home') }} style={{
            background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '8px', padding: '8px 14px', cursor: 'pointer',
            fontSize: '12px', fontWeight: 700, color: 'rgba(255,255,255,0.4)',
            fontFamily: "'Inter',sans-serif", letterSpacing: '0.04em',
          }}>
            ✕ LEAVE
          </button>
        </div>

        {/* Center content */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', textAlign: 'center', padding: '0 28px' }}>
          <div style={{ fontSize: '72px', marginBottom: '24px' }}>
            {reverse ? '🔄' : '🎭'}
          </div>
          <h1 style={title(accent)}>
            {reverse ? 'REVERSE\nCHARADES' : 'HEADS UP\nCHARADES'}
          </h1>
          <p style={subtitle}>
            {reverse
              ? 'Group acts it out. One person guesses.'
              : 'Hold the phone to your forehead. Tilt to answer!'}
          </p>

          {!reverse && (
            <div style={{ margin: '24px 0', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <InstructionRow icon="⬇️" color="#39ff14" text="Tilt DOWN (face-down) = CORRECT" />
              <InstructionRow icon="⬆️" color="#ff2d6b" text="Tilt UP (face-up) = PASS" />
              <InstructionRow icon="⏱️" color={accent} text="60 seconds per round" />
            </div>
          )}

          {needsPermission && !reverse && (
            <div style={{ background: 'rgba(255,214,10,0.1)', border: '1px solid rgba(255,214,10,0.3)', borderRadius: '12px', padding: '12px 16px', marginBottom: '16px', fontSize: '13px', color: '#ffd60a', lineHeight: 1.5 }}>
              📱 iPhone requires permission to use the motion sensor.
            </div>
          )}
        </div>

        {/* Bottom CTA — safe area */}
        <div style={{
          padding: '16px 28px',
          paddingBottom: 'max(28px, calc(16px + env(safe-area-inset-bottom, 0px)))',
          flexShrink: 0,
        }}>
          <button
            onClick={async () => {
              if (needsPermission && !reverse) {
                const result = await requestPermission()
                if (result === 'denied') return
              }
              setPhase(PHASE.INTERSTITIAL)
            }}
            style={{ ...primaryBtn(accent, '0,245,212'), padding: '0 24px' }}
          >
            {needsPermission && !reverse ? 'ALLOW MOTION & START' : 'GOT IT — START!'}
          </button>
        </div>
      </div>
    )
  }

  // ── Interstitial — pass phone to actor ───────────────────────────────────────
  if (phase === PHASE.INTERSTITIAL) {
    return (
      <div style={{ ...fullScreen('#050508'), justifyContent: 'center', alignItems: 'center' }}>
        <LeaveBtn onLeave={() => { endGame(); navigate('/home') }} />
        <div style={{ textAlign: 'center', padding: '0 28px' }}>
          <div style={{ fontSize: '56px', marginBottom: '20px' }}>🙈</div>
          <h2 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: '28px', color: 'var(--text-primary)', marginBottom: '10px' }}>
            Pass to {actor?.name}
          </h2>
          <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.38)', marginBottom: '36px', lineHeight: 1.6 }}>
            {reverse
              ? `${actor?.name} reads the word. Everyone else acts it out!`
              : `Hold the phone to your forehead — screen facing out. Don't peek!`}
          </p>
          <button onClick={startCountdown} style={primaryBtn(accent, '0,245,212')}>
            {actor?.name?.toUpperCase()} — I HAVE THE PHONE
          </button>
        </div>
      </div>
    )
  }

  // ── Countdown 3-2-1 ──────────────────────────────────────────────────────────
  if (phase === PHASE.COUNTDOWN) {
    return (
      <div style={{ ...fullScreen('var(--bg-base)'), justifyContent: 'center', alignItems: 'center' }}>
        <CountdownDisplay />
      </div>
    )
  }

  // ── Round summary ────────────────────────────────────────────────────────────
  if (phase === PHASE.ROUND_SUMMARY) {
    const got    = results.filter(r => r.outcome === 'correct').length
    const isLast = playerIdx >= players.length - 1

    return (
      <div style={{ ...fullScreen('var(--bg-base)') }}>
        <LeaveBtn onLeave={() => { endGame(); navigate('/home') }} />
        <div style={{ flex: 1, overflowY: 'auto', paddingTop: 'calc(env(safe-area-inset-top, 0px) + 28px)', padding: '0 18px 100px', maxWidth: 390, margin: '0 auto', width: '100%' }}>
          <div style={{ textAlign: 'center', marginBottom: '28px' }}>
            <div style={{ fontSize: '52px', marginBottom: '12px' }}>{got >= 5 ? '🔥' : got >= 2 ? '✅' : '😬'}</div>
            <h2 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: '28px', color: 'var(--text-primary)', marginBottom: '6px' }}>
              {actor?.name}'s Round
            </h2>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '7px 18px', borderRadius: '100px', background: `rgba(0,245,212,0.12)`, border: `1px solid rgba(0,245,212,0.3)`, fontFamily: "'Bebas Neue',sans-serif", fontSize: '22px', color: accent, letterSpacing: '0.05em' }}>
              +{got} correct
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '28px' }}>
            {results.map((r, i) => (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', gap: '12px',
                padding: '12px 14px', borderRadius: '12px', background: 'var(--bg-surface)',
                border: `1px solid ${r.outcome === 'correct' ? 'rgba(57,255,20,0.2)' : 'rgba(255,255,255,0.05)'}`,
              }}>
                <span style={{ fontSize: '18px' }}>{r.outcome === 'correct' ? '✅' : '⏭️'}</span>
                <span style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: '15px', color: r.outcome === 'correct' ? '#fff' : 'rgba(255,255,255,0.35)', flex: 1 }}>
                  {r.word}
                </span>
                {r.outcome === 'correct' && <span style={{ fontSize: '11px', color: '#39ff14', fontWeight: 700 }}>+1</span>}
              </div>
            ))}
          </div>

          <div style={{ position: 'fixed', bottom: 0, left: 0, right: 0, padding: `14px 18px calc(28px + env(safe-area-inset-bottom, 0px))`, background: 'linear-gradient(to top, #0a0a0f 72%, transparent)', zIndex: 10 }}>
            <button
              onClick={() => isLast ? (endGame(), navigate('/scoreboard')) : handleNextPlayer()}
              style={primaryBtn(accent, '0,245,212')}
            >
              {isLast ? 'SEE FINAL SCORES →' : 'NEXT PLAYER →'}
            </button>
          </div>
        </div>
      </div>
    )
  }

  // ── PLAYING ──────────────────────────────────────────────────────────────────
  const timerPct   = (timeLeft / ROUND_SECONDS) * 100
  const timerColor = timeLeft <= 10 ? '#ff2d6b' : timeLeft <= 20 ? '#ffd60a' : accent
  const urgent     = timeLeft <= 10

  // Landscape prompt — only for non-reverse (motion) mode
  const showLandscapePrompt = !reverse && !landscape

  return (
    <div style={{
      ...fullScreen('var(--bg-base)'),
      justifySelect: 'space-between',
      justifyContent: 'space-between',
      userSelect: 'none', WebkitUserSelect: 'none',
    }}>
      {/* Landscape required overlay */}
      {showLandscapePrompt && (
        <div style={{
          position: 'fixed', inset: 0, zIndex: 200,
          background: 'rgba(10,10,15,0.96)',
          display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center',
          padding: '32px 24px', textAlign: 'center',
          fontFamily: "'Inter',sans-serif",
        }}>
          <div style={{ fontSize: '64px', marginBottom: '20px', animation: 'spin90 1.2s ease-in-out infinite alternate' }}>📱</div>
          <style>{`@keyframes spin90{0%{transform:rotate(0deg)}100%{transform:rotate(90deg)}}`}</style>
          <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: '22px', color: accent, marginBottom: '10px' }}>
            Rotate to Landscape
          </div>
          <div style={{ fontSize: '14px', color: 'rgba(255,255,255,0.5)', lineHeight: 1.6, maxWidth: '280px', marginBottom: '24px' }}>
            Hold the phone <strong style={{ color: '#fff' }}>horizontally</strong> on your forehead. Tilt forward = ✅ Correct, tilt back = ⏭ Pass.
          </div>
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center', padding: '10px 18px', background: 'rgba(0,245,212,0.08)', border: '1px solid rgba(0,245,212,0.2)', borderRadius: '100px', fontSize: '12px', color: accent, fontWeight: 600 }}>
            <span>⏱</span>
            <span>Timer paused until landscape</span>
          </div>
        </div>
      )}
      {/* Flash overlay */}
      {flash && (
        <div style={{
          position: 'fixed', inset: 0, zIndex: 100, pointerEvents: 'none',
          background: flash === 'correct' ? 'rgba(57,255,20,0.25)' : 'rgba(255,45,107,0.25)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          animation: 'flashFade 0.28s ease forwards',
        }}>
          <span style={{ fontSize: '72px' }}>{flash === 'correct' ? '✅' : '❌'}</span>
        </div>
      )}

      <style>{`
        @keyframes flashFade { 0%{opacity:1} 100%{opacity:0} }
        @keyframes urgentPulse { 0%,100%{opacity:1} 50%{opacity:0.6} }
        @keyframes wordIn { 0%{opacity:0;transform:scale(0.92)} 100%{opacity:1;transform:scale(1)} }
      `}</style>

      {/* Top bar: timer + score */}
      <div style={{
        padding: '12px 20px 0',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexShrink: 0,
      }}>
        {/* Timer */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{
            fontFamily: "'Bebas Neue',sans-serif",
            fontSize: '52px', color: timerColor, lineHeight: 1,
            animation: urgent ? 'urgentPulse 0.8s ease-in-out infinite' : 'none',
            transition: 'color 0.3s',
            textShadow: urgent ? `0 0 20px ${timerColor}` : 'none',
          }}>
            {timeLeft}
          </div>
        </div>

        <LeaveBtn onLeave={() => { clearInterval(timerRef.current); endGame(); navigate('/home') }} compact />

        {/* Score */}
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: '36px', color: '#39ff14', lineHeight: 1 }}>
            {roundScore}
          </div>
          <div style={{ fontSize: '10px', color: 'rgba(255,255,255,0.3)', fontWeight: 600, letterSpacing: '0.06em' }}>SCORE</div>
        </div>
      </div>

      {/* Progress bar */}
      <div style={{ height: '4px', background: 'rgba(255,255,255,0.07)', flexShrink: 0 }}>
        <div style={{
          height: '100%', background: timerColor,
          width: timerPct + '%',
          boxShadow: `0 0 8px ${timerColor}`,
          transition: 'width 1s linear, background 0.3s',
        }} />
      </div>

      {/* Category label */}
      <div style={{
        textAlign: 'center', padding: '8px 16px', flexShrink: 0,
        fontSize: '11px', fontWeight: 600, color: 'rgba(255,255,255,0.25)',
        letterSpacing: '0.1em', textTransform: 'uppercase',
      }}>
        {card?.category ?? deckKey}
      </div>

      {/* WORD — the star of the show */}
      <div style={{
        flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '16px 28px',
      }}>
        <div
          key={card?.id}
          style={{
            fontFamily: "'Syne',sans-serif",
            fontWeight: 800,
            fontSize: 'clamp(36px, 10vw, 72px)',
            color: 'var(--text-primary)',
            textAlign: 'center',
            lineHeight: 1.15,
            letterSpacing: '-0.02em',
            animation: 'wordIn 0.18s ease both',
            textShadow: '0 2px 30px rgba(0,0,0,0.5)',
          }}
        >
          {card?.word ?? '—'}
        </div>
      </div>

      {/* Bottom controls */}
      <div style={{ padding: '12px 18px 36px', flexShrink: 0 }}>
        {reverse ? (
          // Reverse charades — buttons only
          <div style={{ display: 'flex', gap: '12px' }}>
            <button onClick={handlePass} style={{
              flex: 1, height: '68px', borderRadius: '16px',
              background: 'rgba(255,45,107,0.12)', border: '2px solid rgba(255,45,107,0.35)',
              fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: '16px',
              color: '#ff2d6b', cursor: 'pointer', letterSpacing: '0.04em',
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '2px',
            }}>
              <span style={{ fontSize: '22px' }}>⏭️</span>
              PASS
            </button>
            <button onClick={handleCorrect} style={{
              flex: 2, height: '68px', borderRadius: '16px',
              background: '#39ff14', border: 'none',
              fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: '18px',
              color: 'var(--bg-base)', cursor: 'pointer', letterSpacing: '0.04em',
              boxShadow: '0 4px 24px rgba(57,255,20,0.45)',
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '2px',
            }}>
              <span style={{ fontSize: '22px' }}>✅</span>
              CORRECT!
            </button>
          </div>
        ) : (
          // Heads up — motion hint
          <div style={{
            display: 'flex', gap: '12px', alignItems: 'stretch',
          }}>
            <MotionHint color="#ff2d6b" icon="⬆️" label={"TILT UP\nto pass"} />
            <div style={{ flex: 1, textAlign: 'center', padding: '8px 0', fontSize: '11px', color: 'rgba(255,255,255,0.2)', lineHeight: 1.5, fontWeight: 600, letterSpacing: '0.04em' }}>
              PHONE ON<br />FOREHEAD
            </div>
            <MotionHint color="#39ff14" icon="⬇️" label={"TILT DOWN\ncorrect"} />
          </div>
        )}
      </div>
    </div>
  )
}

// ── Sub-components ─────────────────────────────────────────────────────────────

function LeaveBtn({ onLeave, compact = false }) {
  const [confirm, setConfirm] = useState(false)

  if (compact) return (
    <button
      onClick={() => { setConfirm(true); setTimeout(() => setConfirm(false), 2000) }}
      onDoubleClick={onLeave}
      style={{
        background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)',
        borderRadius: '8px', padding: '6px 10px', cursor: 'pointer',
        fontSize: '11px', fontWeight: 700, color: confirm ? '#ff2d6b' : 'rgba(255,255,255,0.35)',
        fontFamily: "'Inter',sans-serif", letterSpacing: '0.04em', transition: 'all 0.2s',
      }}
    >
      {confirm ? 'TAP AGAIN' : '✕ LEAVE'}
    </button>
  )

  return (
    <button onClick={onLeave} style={{
      position: 'absolute', top: 'max(16px, env(safe-area-inset-top))', right: '16px', zIndex: 20,
      background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)',
      borderRadius: '8px', padding: '8px 14px', cursor: 'pointer',
      fontSize: '12px', fontWeight: 700, color: 'rgba(255,255,255,0.4)',
      fontFamily: "'Inter',sans-serif", letterSpacing: '0.04em',
    }}>
      ✕ LEAVE
    </button>
  )
}

function InstructionRow({ icon, color, text }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: '12px',
      padding: '11px 14px', background: 'var(--bg-surface)',
      border: `1px solid ${color}25`, borderRadius: '12px',
    }}>
      <span style={{ fontSize: '22px', flexShrink: 0 }}>{icon}</span>
      <span style={{ fontSize: '13px', fontWeight: 600, color: 'rgba(255,255,255,0.6)' }}>{text}</span>
    </div>
  )
}

function CountdownDisplay() {
  const [n, setN] = useState(3)
  useEffect(() => {
    const t = setInterval(() => setN(p => Math.max(0, p - 1)), 900)
    return () => clearInterval(t)
  }, [])

  return (
    <div style={{ textAlign: 'center', animation: 'wordIn 0.3s ease' }} key={n}>
      <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: '140px', color: 'var(--text-primary)', lineHeight: 1, textShadow: '0 0 60px rgba(0,245,212,0.4)' }}>
        {n || 'GO!'}
      </div>
    </div>
  )
}

function MotionHint({ color, icon, label }) {
  return (
    <div style={{
      flex: 1, padding: '10px 8px',
      background: `${color}12`,
      border: `1px solid ${color}30`,
      borderRadius: '12px',
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '4px',
      fontSize: '10px', fontWeight: 700, color,
      fontFamily: "'Inter',sans-serif", letterSpacing: '0.04em', textAlign: 'center',
      whiteSpace: 'pre-line', lineHeight: 1.3,
    }}>
      <span style={{ fontSize: '20px' }}>{icon}</span>
      <span>{label}</span>
    </div>
  )
}

// ── Shared style helpers ───────────────────────────────────────────────────────
function fullScreen(bg) {
  return {
    height: '100%',
    background: bg, color: 'var(--text-primary)',
    display: 'flex', flexDirection: 'column',
  }
}

function title(color) {
  return {
    fontFamily: "'Syne',sans-serif", fontWeight: 800,
    fontSize: '38px', color: 'var(--text-primary)', letterSpacing: '-0.02em',
    lineHeight: 1.1, marginBottom: '12px', whiteSpace: 'pre-line',
  }
}

const subtitle = {
  fontSize: '14px', color: 'rgba(255,255,255,0.38)',
  lineHeight: 1.6, marginBottom: '28px',
}

function primaryBtn(accent, rgb) {
  return {
    width: '100%', height: '60px', borderRadius: '14px',
    background: accent, border: 'none', cursor: 'pointer',
    fontFamily: "'Syne',sans-serif", fontWeight: 800,
    fontSize: '16px', color: 'var(--bg-base)', letterSpacing: '0.05em',
    boxShadow: `0 4px 24px rgba(${rgb},0.4)`,
  }
}