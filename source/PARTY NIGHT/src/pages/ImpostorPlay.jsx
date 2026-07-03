/**
 * Party Night — Impostor
 *
 * Rules:
 *  - Everyone gets the SAME secret word (Civilians)
 *  - 1–2 Impostors get a SIMILAR but DIFFERENT word — they know they're the Impostor
 *  - Each player gives ONE clue word about their word on a timer
 *  - Group discusses then votes who is the Impostor
 *  - If Impostor is caught → they get one chance to guess the real word (redemption)
 *    Guess correct = Impostor still wins | Guess wrong = Civilians win
 *  - If Impostor survives the vote = Impostor wins
 */

import { useState, useRef, useEffect, useCallback } from 'react'
import { useNavigate }    from 'react-router-dom'
import { useGame }        from '../context/GameContext'
import { buildImpostorDeck } from '../data/cards-impostor'
import { GAME_CONFIG }    from './PlayerSetup'
import { useFeedback }    from '../hooks/useFeedback'

// ─── Constants ────────────────────────────────────────────────────────────────
const DEFAULT_CLUE_SECONDS    = 12   // seconds per clue (fallback if not set in settings)
const DEFAULT_DISCUSS_SECONDS = 90   // group discussion time (fallback if not set in settings)

const ACCENT    = '#9b5de5'
const ACCENT_RGB= '155,93,229'

// ─── Assign roles ─────────────────────────────────────────────────────────────
function assignImpostors(playerCount, numImpostors) {
  const indices = Array.from({ length: playerCount }, (_, i) => i)
  for (let i = indices.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [indices[i], indices[j]] = [indices[j], indices[i]]
  }
  return new Set(indices.slice(0, numImpostors))
}

// ─── Shared helpers ───────────────────────────────────────────────────────────
const S = (bg = 'var(--bg-base)') => ({
  height: '100%', background: bg,
  display: 'flex', flexDirection: 'column',
  alignItems: 'center', justifyContent: 'center',
  padding: '32px 24px', textAlign: 'center',
  fontFamily: "'Inter',sans-serif", color: 'var(--text-primary)',
  width: '100%',
})

function PrimaryBtn({ children, onClick, color = ACCENT, textColor = '#fff', disabled = false }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        width: '100%', height: '58px', borderRadius: '14px',
        background: disabled ? 'rgba(255,255,255,0.06)' : color,
        border: 'none', cursor: disabled ? 'not-allowed' : 'pointer',
        fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: '15px',
        color: disabled ? 'rgba(255,255,255,0.25)' : textColor,
        letterSpacing: '0.05em', opacity: disabled ? 0.5 : 1, transition: 'all 0.2s',
        boxShadow: disabled ? 'none' : `0 4px 20px rgba(${ACCENT_RGB},0.35)`,
      }}
    >
      {children}
    </button>
  )
}

function SecondaryBtn({ children, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        width: '100%', height: '52px', borderRadius: '12px',
        background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)',
        cursor: 'pointer', fontFamily: "'Syne',sans-serif",
        fontWeight: 700, fontSize: '14px', color: 'rgba(255,255,255,0.5)',
        letterSpacing: '0.04em', transition: 'all 0.2s',
      }}
    >
      {children}
    </button>
  )
}

// ─── Hold-to-reveal word card ─────────────────────────────────────────────────
function WordRevealCard({ player, isImpostor, realWord, impostorWord, onAck, feedback, dealIdx = 0, totalPlayers = 1 }) {
  const [held,      setHeld]      = useState(false)
  const [hasViewed, setHasViewed] = useState(false)

  const word    = isImpostor ? impostorWord : realWord
  const color   = isImpostor ? '#ff2d6b'   : ACCENT
  const rgb     = isImpostor ? '255,45,107': ACCENT_RGB

  const reveal = () => {
    setHeld(true)
    if (!hasViewed) feedback?.select()
    setHasViewed(true)
  }

  return (
    <div style={{ ...S(), maxWidth: '420px', margin: '0 auto' }}>
      <style>{`@keyframes wordIn{from{opacity:0;transform:scale(0.8)translateY(8px)}to{opacity:1;transform:scale(1)translateY(0)}}`}</style>

      {/* Deal progress dots — one per player, fills as the phone is passed along */}
      <div style={{ display:'flex', gap:'6px', marginBottom:'18px' }}>
        {Array.from({ length: totalPlayers }, (_, i) => (
          <div key={i} style={{
            width: i === dealIdx ? '20px' : '7px', height:'7px', borderRadius:'4px',
            background: i < dealIdx ? ACCENT : i === dealIdx ? color : 'rgba(255,255,255,0.12)',
            transition:'all 0.25s',
          }}/>
        ))}
      </div>

      <div style={{ fontSize: '28px', marginBottom: '8px' }}>🕵️</div>
      <h2 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: '24px', color: 'var(--text-primary)', marginBottom: '6px' }}>
        {player.name}
      </h2>
      <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.35)', marginBottom: '28px', maxWidth: '280px', lineHeight: 1.5 }}>
        {hasViewed ? 'Hold again to re-read your word. Release to hide.' : 'Hold to reveal your word privately.'}
      </p>

      {/* Hold card */}
      <div
        onMouseDown={reveal}
        onMouseUp={() => setHeld(false)}
        onMouseLeave={() => setHeld(false)}
        onTouchStart={e => { e.preventDefault(); reveal() }}
        onTouchEnd={() => setHeld(false)}
        onTouchCancel={() => setHeld(false)}
        style={{
          width: '100%', maxWidth: '320px', minHeight: '200px',
          borderRadius: '22px', padding: '28px 24px',
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
          background: held ? 'var(--bg-surface)' : 'rgba(255,255,255,0.03)',
          border: `1.5px solid ${held ? `rgba(${rgb},0.45)` : 'rgba(255,255,255,0.08)'}`,
          boxShadow: held ? `0 0 40px rgba(${rgb},0.18)` : 'none',
          cursor: 'pointer', userSelect: 'none', WebkitUserSelect: 'none',
          WebkitTapHighlightColor: 'transparent',
          transition: 'all 0.2s', marginBottom: '28px',
        }}
      >
        {!held ? (
          <>
            <div style={{ fontSize: '48px', marginBottom: '14px' }}>🙈</div>
            <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: '13px', color: 'rgba(255,255,255,0.35)', letterSpacing: '0.1em' }}>
              HOLD TO REVEAL
            </div>
          </>
        ) : (
          <>
            {isImpostor && (
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', padding: '4px 12px', borderRadius: '100px', background: 'rgba(255,45,107,0.12)', border: '1px solid rgba(255,45,107,0.3)', fontSize: '10px', fontWeight: 700, color: '#ff2d6b', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '14px', animation: 'wordIn 0.25s both' }}>
                🕵️ YOU ARE THE IMPOSTOR
              </div>
            )}

            <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: '44px', letterSpacing: '0.04em', color, marginBottom: '10px', lineHeight: 1, animation: 'wordIn 0.25s 0.05s both' }}>
              {word}
            </div>

            {isImpostor && (
              <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)', lineHeight: 1.55, maxWidth: '240px', animation: 'wordIn 0.25s 0.1s both' }}>
                Blend in. Give clues about <strong style={{ color: '#ff2d6b' }}>your word</strong>. If voted out, guess the real word to still win.
              </div>
            )}

            {!isImpostor && (
              <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.35)', letterSpacing: '0.06em', animation: 'wordIn 0.25s 0.1s both' }}>
                Give a clue about this word
              </div>
            )}
          </>
        )}
      </div>

      <div style={{ width: '100%', maxWidth: '320px' }}>
        <PrimaryBtn onClick={() => { feedback?.tap(); onAck() }} disabled={!hasViewed} color='rgba(255,255,255,0.1)' textColor={hasViewed ? 'rgba(255,255,255,0.7)' : 'rgba(255,255,255,0.25)'}>
          {hasViewed ? 'GOT IT — PASS THE PHONE' : 'HOLD ABOVE TO SEE YOUR WORD'}
        </PrimaryBtn>
      </div>
    </div>
  )
}

// ─── Clue Timer ───────────────────────────────────────────────────────────────
function CluePhase({ players, card, impostorIndices, clueSeconds, onDone, feedback }) {
  const [idx,   setIdx]   = useState(0)
  const [secs,  setSecs]  = useState(clueSeconds)
  const [clues, setClues] = useState([])
  const [input, setInput] = useState('')
  const [given, setGiven] = useState(false)
  const [paused, setPaused] = useState(false)
  const timerRef          = useRef(null)
  const inputRef          = useRef(null)

  useEffect(() => {
    setSecs(clueSeconds); setGiven(false); setInput(''); setPaused(false)
    setTimeout(() => inputRef.current?.focus(), 100)
  }, [idx])

  useEffect(() => {
    if (given || paused) { clearInterval(timerRef.current); return }
    timerRef.current = setInterval(() => {
      setSecs(s => {
        if (s <= 1) {
          clearInterval(timerRef.current)
          submitClue(input || '…')
          return 0
        }
        if (s <= 4) feedback?.urgentTick()
        return s - 1
      })
    }, 1000)
    return () => clearInterval(timerRef.current)
  }, [idx, given, paused])

  function submitClue(clue = input.trim() || '…') {
    clearInterval(timerRef.current)
    setGiven(true)
    feedback?.submit()
    const newClues = [...clues, { playerId: players[idx].id, name: players[idx].name, clue }]
    setClues(newClues)
    setTimeout(() => {
      if (idx + 1 >= players.length) {
        onDone(newClues)
      } else {
        setIdx(i => i + 1)
      }
    }, 800)
  }

  const p      = players[idx]
  const pct    = (secs / clueSeconds) * 100
  const col    = secs <= 4 ? '#ff2d6b' : secs <= 8 ? '#ffd60a' : ACCENT
  const urgent = secs <= 4

  return (
    <div style={{ height: '100%', background: 'var(--bg-base)', fontFamily: "'Inter',sans-serif", color: 'var(--text-primary)', display: 'flex', flexDirection: 'column' }}>
      {/* Header with pause button */}
      <div style={{ paddingTop: 'calc(env(safe-area-inset-top, 0px) + 20px)', padding: '0 18px', paddingBottom: '0', display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
        <div style={{ flex: 1, textAlign: 'center' }}>
          <div style={{ fontSize: '10px', fontWeight: 600, color: 'rgba(255,255,255,0.28)', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '4px' }}>
            Clue Round — {idx + 1} of {players.length}
          </div>
          <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.2)' }}>
            Everyone: one word clue about your word
          </div>
        </div>
        <button
          onClick={() => setPaused(p => !p)}
          style={{ width: '36px', height: '36px', borderRadius: '10px', background: paused ? `rgba(${ACCENT_RGB},0.15)` : 'rgba(255,255,255,0.06)', border: `1px solid ${paused ? `rgba(${ACCENT_RGB},0.4)` : 'rgba(255,255,255,0.1)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '16px', cursor: 'pointer', flexShrink: 0, transition: 'all 0.2s' }}
          aria-label={paused ? 'Resume timer' : 'Pause timer'}
        >
          {paused ? '▶' : '⏸'}
        </button>
      </div>

      {/* Paused overlay banner */}
      {paused && (
        <div style={{ margin: '10px 18px 0', padding: '10px 14px', background: `rgba(${ACCENT_RGB},0.08)`, border: `1px solid rgba(${ACCENT_RGB},0.25)`, borderRadius: '10px', textAlign: 'center', fontSize: '12px', fontWeight: 600, color: ACCENT, letterSpacing: '0.06em' }}>
          ⏸ TIMER PAUSED — tap ▶ to resume
        </div>
      )}

      {/* Timer arc */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
        {/* Circular timer */}
        <svg width="120" height="120" viewBox="0 0 120 120" style={{ marginBottom: '20px' }}>
          <circle cx="60" cy="60" r="52" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="6"/>
          <circle cx="60" cy="60" r="52" fill="none" stroke={col} strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={`${(pct/100) * 2*Math.PI*52} ${2*Math.PI*52}`}
            transform="rotate(-90 60 60)"
            style={{ transition: 'stroke-dasharray 1s linear, stroke 0.3s' }}
          />
          <text x="60" y="60" textAnchor="middle" dominantBaseline="central"
            fontFamily="'Bebas Neue',sans-serif" fontSize="40" fontWeight="800"
            fill={col} style={{ transition: 'fill 0.3s' }}>
            {secs}
          </text>
        </svg>

        {/* Player */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
          <div style={{ width: '44px', height: '44px', borderRadius: '50%', background: p.color?.bg ?? `rgba(${ACCENT_RGB},0.2)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: '14px', color: p.color?.text ?? '#fff', border: `2px solid ${ACCENT}`, flexShrink: 0 }}>
            {p.name.slice(0,2).toUpperCase()}
          </div>
          <div>
            <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: '18px', color: 'var(--text-primary)' }}>{p.name}</div>
            <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.35)' }}>Give one clue word now</div>
          </div>
        </div>

        {/* Clue input */}
        {!given ? (
          <>
            <input
              ref={inputRef}
              value={input}
              onChange={e => setInput(e.target.value.replace(/\s/g,'').slice(0,20))}
              onKeyDown={e => e.key==='Enter' && input.trim() && submitClue()}
              placeholder="One word…"
              maxLength={20}
              style={{
                width: '100%', maxWidth: '320px', height: '56px',
                background: 'var(--bg-surface)', border: `1.5px solid ${urgent ? '#ff2d6b' : `rgba(${ACCENT_RGB},0.3)`}`,
                borderRadius: '14px', padding: '0 16px',
                fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: '22px',
                color: 'var(--text-primary)', textAlign: 'center', outline: 'none',
                marginBottom: '14px', transition: 'border-color 0.3s',
              }}
            />
            <div style={{ width: '100%', maxWidth: '320px' }}>
              <PrimaryBtn onClick={() => submitClue()} disabled={!input.trim()}>
                SUBMIT CLUE ✓
              </PrimaryBtn>
            </div>
          </>
        ) : (
          <div style={{ padding: '16px 24px', background: `rgba(${ACCENT_RGB},0.08)`, border: `1px solid rgba(${ACCENT_RGB},0.25)`, borderRadius: '14px', animation: 'wordIn 0.3s both' }}>
            <div style={{ fontSize: '28px', fontFamily: "'Bebas Neue',sans-serif", letterSpacing: '0.05em', color: ACCENT }}>{clues[clues.length-1]?.clue}</div>
            <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.35)', marginTop: '4px' }}>Clue submitted ✓</div>
          </div>
        )}

        {/* Previous clues */}
        {clues.length > 0 && (
          <div style={{ width: '100%', maxWidth: '320px', marginTop: '20px' }}>
            <div style={{ fontSize: '10px', fontWeight: 600, color: 'rgba(255,255,255,0.2)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '8px' }}>Clues so far</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
              {clues.map((c,i) => (
                <div key={i} style={{ padding: '5px 10px', background: 'var(--bg-surface)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '100px', fontSize: '12px', fontWeight: 600, color: 'rgba(255,255,255,0.55)' }}>
                  <span style={{ color: 'rgba(255,255,255,0.3)', marginRight: '4px' }}>{c.name}:</span>{c.clue}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

// ─── Discussion Phase ─────────────────────────────────────────────────────────
function DiscussPhase({ players, clues, card, discussSeconds, onVote, feedback }) {
  const [secs,    setSecs]    = useState(discussSeconds)
  const [running, setRunning] = useState(true)
  const timerRef              = useRef(null)
  const timeUp                = secs === 0

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setSecs(s => {
        if (s <= 1) { clearInterval(timerRef.current); setRunning(false); feedback?.suspense(); return 0 }
        if (s <= 6) feedback?.tick()
        return s - 1
      })
    }, 1000)
    return () => clearInterval(timerRef.current)
  }, [])

  const mins = Math.floor(secs/60), rem = secs%60
  const col  = secs<20 ? '#ff2d6b' : secs<45 ? '#ffd60a' : ACCENT

  return (
    <div style={{ height:'100%', overflowY:'auto', WebkitOverflowScrolling:'touch', overscrollBehaviorY:'contain', touchAction:'pan-y', background:'var(--bg-base)', fontFamily:"'Inter',sans-serif", color:'var(--text-primary)', paddingTop:'calc(env(safe-area-inset-top, 0px) + 24px)', padding:'0 18px 100px' }}>
      <style>{`@keyframes clueRowIn{from{opacity:0;transform:translateX(-8px)}to{opacity:1;transform:translateX(0)}} @keyframes timeUpPulse{0%,100%{opacity:1}50%{opacity:0.55}}`}</style>
      <div style={{ textAlign:'center', marginBottom:'24px' }}>
        <div style={{ fontSize:'32px', marginBottom:'10px' }}>🗣️</div>
        <h2 style={{ fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:'22px', marginBottom:'6px' }}>Discuss!</h2>
        <p style={{ fontSize:'12px', color:'rgba(255,255,255,0.35)', marginBottom:'16px' }}>
          Who gave suspicious clues? Who is the Impostor?
        </p>
        <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:'60px', color:col, lineHeight:1, letterSpacing:'0.04em', transition:'color 0.3s', animation: timeUp ? 'timeUpPulse 1s ease-in-out infinite' : 'none' }}>
          {timeUp ? "TIME'S UP" : `${mins}:${rem<10?`0${rem}`:rem}`}
        </div>
        {!timeUp && (
          <button onClick={() => { setRunning(r => !r); running ? clearInterval(timerRef.current) : (timerRef.current = setInterval(() => setSecs(s => s>0?s-1:0), 1000)) }} style={{ marginTop:'8px', background:'rgba(255,255,255,0.05)', border:'1px solid rgba(255,255,255,0.1)', borderRadius:'100px', padding:'5px 14px', cursor:'pointer', fontSize:'11px', color:'rgba(255,255,255,0.4)', fontWeight:600 }}>
            {running ? '⏸ Pause' : '▶ Resume'}
          </button>
        )}
      </div>

      {/* Clue board */}
      <div style={{ background:'var(--bg-surface)', border:'1px solid rgba(255,255,255,0.07)', borderRadius:'16px', padding:'14px', marginBottom:'20px' }}>
        <div style={{ fontSize:'10px', fontWeight:600, color:'rgba(255,255,255,0.28)', letterSpacing:'0.1em', textTransform:'uppercase', marginBottom:'12px' }}>All Clues</div>
        {clues.map((c,i) => (
          <div key={i} style={{ display:'flex', alignItems:'center', gap:'10px', padding:'8px 0', borderBottom: i<clues.length-1 ? '1px solid rgba(255,255,255,0.05)' : 'none', animation:`clueRowIn 0.3s ${i*0.05}s both` }}>
            <span style={{ fontFamily:"'Inter',sans-serif", fontWeight:600, fontSize:'12px', color:'rgba(255,255,255,0.4)', width:'80px', flexShrink:0 }}>{c.name}</span>
            <span style={{ fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:'16px', color:'var(--text-primary)' }}>{c.clue}</span>
          </div>
        ))}
      </div>

      <div style={{ position:'fixed', bottom:0, left:0, right:0, padding:'14px 18px' ,paddingBottom:'calc(28px + env(safe-area-inset-bottom,0px))', background:'linear-gradient(to top, var(--bg-base) 72%, transparent)', zIndex:10 }}>
        <PrimaryBtn onClick={() => { feedback?.tap(); onVote() }} color={timeUp ? '#ff2d6b' : ACCENT}>
          {timeUp ? "TIME'S UP — START THE VOTE ⚖️" : 'START THE VOTE ⚖️'}
        </PrimaryBtn>
      </div>
    </div>
  )
}

// ─── Vote Phase ───────────────────────────────────────────────────────────────
function VotePhase({ players, clues, card, onResult, feedback }) {
  const [selected, setSelected] = useState(null)
  const [votes,    setVotes]    = useState({})  // voterId → targetId
  const [screen,   setScreen]   = useState('vote') // vote | tally

  const voterIdx  = useRef(0)
  const curVoter  = players[voterIdx.current]

  // Private voting: pass phone to each player
  function castVote(targetId) {
    feedback?.confirm()
    const newVotes = { ...votes, [curVoter.id]: targetId }
    setVotes(newVotes)
    if (voterIdx.current + 1 >= players.length) {
      setScreen('tally')
    } else {
      voterIdx.current += 1
      setSelected(null)
    }
  }

  if (screen === 'vote') {
    return (
      <div style={{ height:'100%', overflowY:'auto', WebkitOverflowScrolling:'touch', overscrollBehaviorY:'contain', touchAction:'pan-y', background:'var(--bg-base)', fontFamily:"'Inter',sans-serif", color:'var(--text-primary)', paddingTop:'calc(env(safe-area-inset-top, 0px) + 24px)', padding:'0 18px 110px' }}>
        <div style={{ textAlign:'center', marginBottom:'20px' }}>
          <div style={{ fontSize:'10px', fontWeight:600, color:'rgba(255,255,255,0.28)', letterSpacing:'0.12em', textTransform:'uppercase', marginBottom:'8px' }}>
            Private Vote — {voterIdx.current+1}/{players.length}
          </div>
          <h2 style={{ fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:'20px', marginBottom:'4px' }}>
            {curVoter.name}
          </h2>
          <p style={{ fontSize:'12px', color:'rgba(255,255,255,0.35)' }}>Who do you think is the Impostor?</p>
        </div>

        <div style={{ display:'flex', flexDirection:'column', gap:'7px', marginBottom:'20px' }}>
          {players.filter(p => p.id !== curVoter.id).map(p => (
            <button key={p.id} onClick={() => { feedback?.tap(); setSelected(p.id) }} style={{
              display:'flex', alignItems:'center', gap:'12px',
              padding:'13px 14px', borderRadius:'12px',
              background: selected===p.id ? `rgba(${ACCENT_RGB},0.12)` : 'var(--bg-surface)',
              border:`1.5px solid ${selected===p.id ? `rgba(${ACCENT_RGB},0.5)` : 'rgba(255,255,255,0.06)'}`,
              cursor:'pointer', textAlign:'left', transition:'all 0.15s', WebkitTapHighlightColor:'transparent',
            }}>
              <div style={{ width:'40px', height:'40px', borderRadius:'50%', background:p.color?.bg??'rgba(255,255,255,0.1)', display:'flex', alignItems:'center', justifyContent:'center', fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:'13px', color:p.color?.text??'#fff', flexShrink:0, border:`2px solid ${selected===p.id ? ACCENT : 'transparent'}`, transition:'border-color 0.15s' }}>
                {p.name.slice(0,2).toUpperCase()}
              </div>
              <span style={{ fontFamily:"'Syne',sans-serif", fontWeight:700, fontSize:'15px', color: selected===p.id ? 'var(--text-primary)' : 'rgba(255,255,255,0.65)', flex:1 }}>{p.name}</span>
              {selected===p.id && <span style={{ fontSize:'18px' }}>🎯</span>}
            </button>
          ))}
        </div>

        <div style={{ position:'fixed', bottom:0, left:0, right:0, padding:'14px 18px' ,paddingBottom:'calc(28px + env(safe-area-inset-bottom,0px))', background:`linear-gradient(to top, var(--bg-base) 72%, transparent)`, zIndex:10 }}>
          <PrimaryBtn onClick={() => selected && castVote(selected)} disabled={!selected}>
            CAST VOTE →
          </PrimaryBtn>
        </div>
      </div>
    )
  }

  // Tally screen
  const tally = players.reduce((acc, p) => {
    const count = Object.values(votes).filter(v => v===p.id).length
    return { ...acc, [p.id]: count }
  }, {})

  const maxVotes  = Math.max(...Object.values(tally))
  const suspects  = players.filter(p => tally[p.id]===maxVotes)
  const eliminated = suspects.length === 1 ? suspects[0] : null  // tie = no elimination

  return (
    <div style={{ height:'100%', overflowY:'auto', WebkitOverflowScrolling:'touch', overscrollBehaviorY:'contain', touchAction:'pan-y', background:'var(--bg-base)', fontFamily:"'Inter',sans-serif", color:'var(--text-primary)', padding:'24px 18px 110px' }}>
      <div style={{ textAlign:'center', marginBottom:'24px' }}>
        <div style={{ fontSize:'28px', marginBottom:'8px' }}>📊</div>
        <h2 style={{ fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:'22px', marginBottom:'4px' }}>Vote Results</h2>
        {!eliminated && <p style={{ fontSize:'12px', color:'rgba(255,255,255,0.35)' }}>Tie — no one eliminated</p>}
      </div>

      <div style={{ display:'flex', flexDirection:'column', gap:'8px', marginBottom:'24px' }}>
        {players
          .slice()
          .sort((a,b) => (tally[b.id]??0) - (tally[a.id]??0))
          .map(p => {
            const v   = tally[p.id] ?? 0
            const pct = players.length > 1 ? (v/(players.length-1))*100 : 0
            const isTop = v===maxVotes && eliminated?.id===p.id
            return (
              <div key={p.id} style={{ background:'var(--bg-surface)', border:`1.5px solid ${isTop ? 'rgba(255,45,107,0.4)' : 'rgba(255,255,255,0.06)'}`, borderRadius:'12px', padding:'12px 14px' }}>
                <div style={{ display:'flex', alignItems:'center', gap:'10px', marginBottom:'6px' }}>
                  <div style={{ width:'34px', height:'34px', borderRadius:'50%', background:p.color?.bg??'rgba(255,255,255,0.1)', display:'flex', alignItems:'center', justifyContent:'center', fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:'11px', color:p.color?.text??'#fff', flexShrink:0 }}>
                    {p.name.slice(0,2).toUpperCase()}
                  </div>
                  <span style={{ fontFamily:"'Syne',sans-serif", fontWeight:700, fontSize:'14px', flex:1 }}>{p.name}</span>
                  <span style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:'22px', color: isTop?'#ff2d6b':ACCENT, letterSpacing:'0.04em' }}>{v} vote{v!==1?'s':''}</span>
                </div>
                <div style={{ height:'5px', borderRadius:'3px', background:'rgba(255,255,255,0.06)', overflow:'hidden' }}>
                  <div style={{ height:'100%', width:`${pct}%`, background: isTop?'#ff2d6b':ACCENT, borderRadius:'3px', transition:'width 0.8s ease' }}/>
                </div>
              </div>
            )
          })
        }
      </div>

      {eliminated && (
        <div style={{ padding:'14px', background:'rgba(255,45,107,0.08)', border:'1px solid rgba(255,45,107,0.25)', borderRadius:'12px', textAlign:'center', marginBottom:'20px', fontSize:'14px', color:'rgba(255,255,255,0.6)' }}>
          🎯 <strong style={{ color:'var(--text-primary)' }}>{eliminated.name}</strong> has been accused. Time to reveal…
        </div>
      )}

      <div style={{ position:'fixed', bottom:0, left:0, right:0, padding:'14px 18px' ,paddingBottom:'calc(28px + env(safe-area-inset-bottom,0px))', background:`linear-gradient(to top, var(--bg-base) 72%, transparent)`, zIndex:10 }}>
        <PrimaryBtn onClick={() => onResult(eliminated)} color={eliminated ? '#ff2d6b' : ACCENT}>
          {eliminated ? `REVEAL — Is ${eliminated.name} the Impostor?` : 'REVEAL — Tie, No Elimination'}
        </PrimaryBtn>
      </div>
    </div>
  )
}

// ─── Redemption — caught Impostor guesses the real word ──────────────────────
function RedemptionPhase({ impostor, realWord, onGuess, feedback }) {
  const [guess, setGuess] = useState('')
  const inputRef          = useRef(null)

  useEffect(() => { setTimeout(() => inputRef.current?.focus(), 300) }, [])

  function lockIn() {
    if (!guess.trim()) return
    feedback?.confirm()
    onGuess(guess.trim())
  }

  return (
    <div style={{ ...S('#1a0010'), maxWidth:'420px', margin:'0 auto', gap:0 }}>
      <div style={{ fontSize:'60px', marginBottom:'16px' }}>🎲</div>
      <h2 style={{ fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:'24px', color:'#ff2d6b', marginBottom:'8px' }}>
        Last Chance, {impostor.name}!
      </h2>
      <p style={{ fontSize:'13px', color:'rgba(255,255,255,0.45)', marginBottom:'28px', lineHeight:1.6, maxWidth:'280px' }}>
        You've been caught. But guess the <strong style={{ color:'#fff' }}>real word</strong> correctly and you still win!
      </p>

      <input
        ref={inputRef}
        value={guess}
        onChange={e => setGuess(e.target.value)}
        onKeyDown={e => e.key==='Enter' && lockIn()}
        placeholder="Guess the real word…"
        style={{
          width:'100%', maxWidth:'320px', height:'56px',
          background:'rgba(255,255,255,0.06)', border:'1.5px solid rgba(255,45,107,0.35)',
          borderRadius:'14px', padding:'0 16px',
          fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:'20px',
          color:'#fff', textAlign:'center', outline:'none', marginBottom:'16px',
        }}
      />

      <div style={{ width:'100%', maxWidth:'320px' }}>
        <PrimaryBtn onClick={lockIn} disabled={!guess.trim()} color='#ff2d6b'>
          LOCK IN MY GUESS →
        </PrimaryBtn>
      </div>
    </div>
  )
}

// ─── Win Screen ───────────────────────────────────────────────────────────────
function WinScreen({ result, players, impostorIndices, card, roundNo, civilianWins, impostorWins, onNextRound, onEndSession }) {
  const isMafiaWin = result==='impostor_win' || result==='impostor_redemption' || result==='tie_no_elim'
  const msg = {
    impostor_win:        { title:'IMPOSTOR WINS', sub:'The Impostor stayed hidden!', emoji:'🕵️', color:'#ff2d6b' },
    impostor_redemption: { title:'IMPOSTOR WINS', sub:'Correctly guessed the real word!', emoji:'🧠', color:'#9b5de5' },
    civilian_win:        { title:'CIVILIANS WIN', sub:'The Impostor was caught!', emoji:'🏆', color:'#39ff14' },
    tie_no_elim:         { title:'TIE — NO VOTE', sub:'Nobody eliminated — Impostor escapes!', emoji:'🤝', color:'#ffd60a' },
  }[result]
  const glowRgb = isMafiaWin ? '255,45,107' : result === 'tie_no_elim' ? '255,214,10' : '57,255,20'
  return (
    <div style={{ ...S(), width:'100%', paddingBottom:'calc(32px + env(safe-area-inset-bottom))' }}>
      <style>{`
        @keyframes winEmojiIn{0%{opacity:0;transform:scale(0.4) rotate(-15deg)}60%{transform:scale(1.15) rotate(5deg)}100%{opacity:1;transform:scale(1) rotate(0)}}
        @keyframes winTitleIn{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}
        @keyframes roleRowIn{from{opacity:0;transform:translateX(-10px)}to{opacity:1;transform:translateX(0)}}
        @keyframes glowPulse{0%,100%{box-shadow:0 0 0 rgba(${glowRgb},0)}50%{box-shadow:0 0 32px rgba(${glowRgb},0.35)}}
      `}</style>
      <div style={{ fontSize:'64px', marginBottom:'10px', animation:'winEmojiIn 0.5s cubic-bezier(0.34,1.56,0.64,1) both' }}>{msg.emoji}</div>
      <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:'44px', letterSpacing:'0.06em', color:msg.color, marginBottom:'4px', animation:'winTitleIn 0.4s 0.1s both' }}>{msg.title}</div>
      <p style={{ fontSize:'13px', color:'rgba(255,255,255,0.4)', marginBottom:'16px', animation:'winTitleIn 0.4s 0.16s both' }}>{msg.sub}</p>
      <div style={{ display:'flex', gap:'10px', marginBottom:'16px', animation:'winTitleIn 0.4s 0.18s both' }}>
        <div style={{ flex:1, padding:'10px', background:'rgba(57,255,20,0.08)', border:'1px solid rgba(57,255,20,0.2)', borderRadius:'12px', textAlign:'center' }}>
          <div style={{ fontSize:'9px', fontWeight:600, color:'#39ff14', letterSpacing:'0.08em', marginBottom:'3px' }}>CIVILIANS</div>
          <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:'28px', color:'#39ff14', lineHeight:1 }}>{civilianWins}</div>
        </div>
        <div style={{ display:'flex', alignItems:'center', fontSize:'9px', color:'rgba(255,255,255,0.22)', fontWeight:700, whiteSpace:'nowrap' }}>RND {roundNo}</div>
        <div style={{ flex:1, padding:'10px', background:'rgba(255,45,107,0.08)', border:'1px solid rgba(255,45,107,0.2)', borderRadius:'12px', textAlign:'center' }}>
          <div style={{ fontSize:'9px', fontWeight:600, color:'#ff2d6b', letterSpacing:'0.08em', marginBottom:'3px' }}>IMPOSTOR</div>
          <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:'28px', color:'#ff2d6b', lineHeight:1 }}>{impostorWins}</div>
        </div>
      </div>
      <div style={{ width:'100%', maxWidth:'340px', background:'var(--bg-surface)', border:`1px solid rgba(${ACCENT_RGB},0.15)`, borderRadius:'16px', padding:'12px', marginBottom:'12px', animation:'winTitleIn 0.4s 0.2s both, glowPulse 2.4s 0.6s ease-in-out 2' }}>
        <div style={{ fontSize:'9px', fontWeight:600, color:'rgba(255,255,255,0.28)', letterSpacing:'0.1em', textTransform:'uppercase', marginBottom:'8px' }}>The Words</div>
        <div style={{ display:'flex', gap:'8px' }}>
          <div style={{ flex:1, padding:'9px', background:`rgba(${ACCENT_RGB},0.08)`, border:`1px solid rgba(${ACCENT_RGB},0.2)`, borderRadius:'10px', textAlign:'center' }}>
            <div style={{ fontSize:'8px', fontWeight:600, color:ACCENT, letterSpacing:'0.08em', marginBottom:'3px' }}>REAL WORD</div>
            <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:'20px', color:ACCENT }}>{card.word}</div>
          </div>
          <div style={{ flex:1, padding:'9px', background:'rgba(255,45,107,0.08)', border:'1px solid rgba(255,45,107,0.2)', borderRadius:'10px', textAlign:'center' }}>
            <div style={{ fontSize:'8px', fontWeight:600, color:'#ff2d6b', letterSpacing:'0.08em', marginBottom:'3px' }}>IMPOSTOR SAW</div>
            <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:'20px', color:'#ff2d6b' }}>{card.impostorWord}</div>
          </div>
        </div>
      </div>
      <div style={{ width:'100%', maxWidth:'340px', background:'var(--bg-surface)', border:'1px solid rgba(255,255,255,0.06)', borderRadius:'14px', padding:'10px', marginBottom:'16px', textAlign:'left', animation:'winTitleIn 0.4s 0.26s both' }}>
        <div style={{ fontSize:'9px', fontWeight:600, color:'rgba(255,255,255,0.25)', letterSpacing:'0.1em', textTransform:'uppercase', marginBottom:'8px' }}>Roles This Round</div>
        {players.map((p,i) => {
          const isImp = impostorIndices.has(i)
          return (
            <div key={p.id} style={{ display:'flex', alignItems:'center', gap:'7px', padding:'5px 0', borderBottom:'1px solid rgba(255,255,255,0.04)', animation:`roleRowIn 0.3s ${0.3 + i*0.06}s both` }}>
              <div style={{ width:'24px', height:'24px', borderRadius:'50%', background:p.color?.bg??'rgba(255,255,255,0.1)', display:'flex', alignItems:'center', justifyContent:'center', fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:'9px', color:p.color?.text??'#fff', flexShrink:0 }}>
                {p.name.slice(0,2).toUpperCase()}
              </div>
              <span style={{ fontFamily:"'Syne',sans-serif", fontWeight:700, fontSize:'12px', flex:1 }}>{p.name}</span>
              {isImp
                ? <span style={{ fontSize:'10px', fontWeight:700, color:'#ff2d6b', background:'rgba(255,45,107,0.1)', padding:'2px 7px', borderRadius:'100px' }}>🕵️ Impostor</span>
                : <span style={{ fontSize:'10px', fontWeight:700, color:ACCENT, background:`rgba(${ACCENT_RGB},0.08)`, padding:'2px 7px', borderRadius:'100px' }}>👥 Civilian</span>
              }
            </div>
          )
        })}
      </div>
      <div style={{ display:'flex', gap:'10px', width:'100%', maxWidth:'340px' }}>
        <SecondaryBtn onClick={onEndSession}>🏠 End</SecondaryBtn>
        <button onClick={onNextRound} style={{ flex:2, height:'52px', borderRadius:'12px', background:msg.color, border:'none', cursor:'pointer', fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:'15px', color: isMafiaWin?'#fff':'#000', letterSpacing:'0.04em' }}>
          ▶ NEXT ROUND
        </button>
      </div>
    </div>
  )
}

// ─── Main ─────────────────────────────────────────────────────────────────────
export default function ImpostorPlay() {
  const navigate    = useNavigate()
  const { players, settings, endGame } = useGame()
  const game        = GAME_CONFIG['impostor'] ?? {}
  const feedback    = useFeedback()

  const numImpostors = Math.max(1, parseInt(settings.impostors ?? 1))
  const category     = settings.category ?? 'mixed'
  const clueSeconds    = Math.max(5, parseInt(settings.clueSeconds ?? DEFAULT_CLUE_SECONDS))
  const discussSeconds = Math.max(15, parseInt(settings.discussSeconds ?? DEFAULT_DISCUSS_SECONDS))

  // Stable across renders — deck never shuffled mid-game session
  const [deck]           = useState(() => buildImpostorDeck(category))
  const [cardIdx,        setCardIdx]         = useState(0)
  const [impostorIndices, setImpostorIndices] = useState(() => assignImpostors(players.length, numImpostors))

  // Multi-round score tracking
  const [roundNo,       setRoundNo]       = useState(1)
  const [civilianWins,  setCivilianWins]  = useState(0)
  const [impostorWins,  setImpostorWins]  = useState(0)

  const [phase,    setPhase]    = useState('deal')
  const [dealIdx,  setDealIdx]  = useState(0)
  const [clues,    setClues]    = useState([])
  const [voteElim, setVoteElim] = useState(null)
  const [result,   setResult]   = useState(null)

  const card = deck[cardIdx % deck.length]

  // Fire win/lose sting + update score the moment a result is decided
  useEffect(() => {
    if (!result) return
    const isImpostorWin = result === 'impostor_win' || result === 'impostor_redemption' || result === 'tie_no_elim'
    if (isImpostorWin) { feedback.lose(); setImpostorWins(w => w + 1) }
    else               { feedback.win();  setCivilianWins(w => w + 1) }
  }, [result])

  // ── Next Round ───────────────────────────────────────────────────────────────
  // New word, fresh roles, all per-round state reset — scores kept across rounds
  function nextRound() {
    feedback.tap()
    setCardIdx(i => i + 1)
    setImpostorIndices(assignImpostors(players.length, numImpostors))
    setRoundNo(r => r + 1)
    setDealIdx(0)
    setClues([])
    setVoteElim(null)
    setResult(null)
    setPhase('deal')
  }

  // ── End Session ──────────────────────────────────────────────────────────────
  function endSession() {
    endGame()
    navigate('/home')
  }

  // ── DEAL ────────────────────────────────────────────────────────────────────
  if (phase === 'deal') {
    return (
      <WordRevealCard
        player={players[dealIdx]}
        isImpostor={impostorIndices.has(dealIdx)}
        realWord={card.word}
        impostorWord={card.impostorWord}
        feedback={feedback}
        dealIdx={dealIdx}
        totalPlayers={players.length}
        onAck={() => {
          if (dealIdx + 1 >= players.length) setPhase('clues')
          else setDealIdx(i => i + 1)
        }}
      />
    )
  }

  // ── CLUES ────────────────────────────────────────────────────────────────────
  if (phase === 'clues') {
    return (
      <CluePhase
        players={players}
        card={card}
        impostorIndices={impostorIndices}
        clueSeconds={clueSeconds}
        feedback={feedback}
        onDone={allClues => { setClues(allClues); setPhase('discuss') }}
      />
    )
  }

  // ── DISCUSS ──────────────────────────────────────────────────────────────────
  if (phase === 'discuss') {
    return (
      <DiscussPhase
        players={players}
        clues={clues}
        card={card}
        discussSeconds={discussSeconds}
        feedback={feedback}
        onVote={() => setPhase('vote')}
      />
    )
  }

  // ── VOTE ─────────────────────────────────────────────────────────────────────
  if (phase === 'vote') {
    return (
      <VotePhase
        players={players}
        clues={clues}
        card={card}
        feedback={feedback}
        onResult={eliminated => {
          setVoteElim(eliminated)
          feedback.suspense()
          if (!eliminated) {
            // Tie — Impostor wins
            setResult('tie_no_elim')
            setPhase('win')
            return
          }
          const elimIdx = players.indexOf(eliminated)
          if (impostorIndices.has(elimIdx)) {
            // Correct! Give impostor redemption chance
            setPhase('redemption')
          } else {
            // Wrong person eliminated — Impostor wins
            setResult('impostor_win')
            setPhase('win')
          }
        }}
      />
    )
  }

  // ── REDEMPTION ───────────────────────────────────────────────────────────────
  if (phase === 'redemption') {
    const impostorPlayer = voteElim  // the caught impostor
    return (
      <RedemptionPhase
        impostor={impostorPlayer}
        realWord={card.word}
        feedback={feedback}
        onGuess={guess => {
          const correct = guess.toLowerCase().trim() === card.word.toLowerCase().trim()
          setResult(correct ? 'impostor_redemption' : 'civilian_win')
          setPhase('win')
        }}
      />
    )
  }

  // ── WIN ──────────────────────────────────────────────────────────────────────
  if (phase === 'win') {
    return (
      <WinScreen
        result={result}
        players={players}
        impostorIndices={impostorIndices}
        card={card}
        roundNo={roundNo}
        civilianWins={civilianWins}
        impostorWins={impostorWins}
        onNextRound={nextRound}
        onEndSession={endSession}
      />
    )
  }

  return null
}
