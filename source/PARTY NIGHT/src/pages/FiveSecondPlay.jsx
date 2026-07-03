/**
 * Party Night — 5 Second Rule
 * Name 3 things in the category in 5 seconds!
 * Inspired by the Ellen DeGeneres Show.
 */
import { useState, useRef, useEffect, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { useGame }     from '../context/GameContext'
import { build5SecondDeck, ALL_5S_CATEGORIES } from '../data/cards-5second'
import { GAME_CONFIG } from './PlayerSetup'

// ─── Palette ──────────────────────────────────────────────────────────────────
const ACCENT     = '#ffd60a'
const ACCENT_RGB = '255,214,10'
const DANGER     = '#ff2d6b'

// ─── Animated countdown ring ──────────────────────────────────────────────────
function CountdownRing({ secs, total = 5, size = 160 }) {
  const r    = (size/2) - 10
  const circ = 2 * Math.PI * r
  const pct  = secs / total
  const col  = secs <= 1 ? DANGER : secs <= 2 ? '#ff6b35' : secs <= 3 ? '#ffd60a' : '#39ff14'

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ filter:`drop-shadow(0 0 ${secs<=2?16:8}px ${col}80)`, transition:'filter 0.3s' }}>
      {/* Background track */}
      <circle cx={size/2} cy={size/2} r={r} fill="none"
        stroke="rgba(255,255,255,0.08)" strokeWidth="8"/>
      {/* Countdown arc */}
      <circle cx={size/2} cy={size/2} r={r} fill="none"
        stroke={col} strokeWidth="8" strokeLinecap="round"
        strokeDasharray={`${pct * circ} ${circ}`}
        transform={`rotate(-90 ${size/2} ${size/2})`}
        style={{ transition:'stroke-dasharray 0.9s linear, stroke 0.3s' }}/>
      {/* Number */}
      <text x={size/2} y={size/2}
        textAnchor="middle" dominantBaseline="central"
        fontFamily="'Bebas Neue',sans-serif" fontSize={size*0.42}
        fontWeight="800" fill={col}
        style={{ transition:'fill 0.3s' }}>
        {secs}
      </text>
    </svg>
  )
}

// ─── Tick dots ────────────────────────────────────────────────────────────────
// For short, classic rounds (≤12s) we show one dot per second — the
// at-a-glance "almost out of time" feel the game is known for. Beyond that,
// individual dots stop being readable (and would wrap into a cluttered grid
// on a phone screen), so longer rounds get a slim countdown bar instead.
function TickDots({ secs, total = 5 }) {
  if (total > 12) {
    const pct = total > 0 ? (secs / total) * 100 : 0
    return (
      <div style={{ width:'100%', maxWidth:'260px', height:'10px', borderRadius:'6px', background:'rgba(255,255,255,0.08)', overflow:'hidden' }}>
        <div style={{
          height:'100%', width:`${pct}%`, borderRadius:'6px',
          background: ACCENT, boxShadow:`0 0 10px ${ACCENT}80`,
          transition:'width 0.9s linear',
        }}/>
      </div>
    )
  }

  const dot = total <= 6 ? 14 : 11
  const gap = total <= 6 ? 10 : 7
  return (
    <div style={{ display:'flex', gap:`${gap}px`, justifyContent:'center', flexWrap:'wrap', maxWidth:'320px' }}>
      {Array.from({ length: total }, (_, i) => (
        <div key={i} style={{
          width:`${dot}px`, height:`${dot}px`, borderRadius:'50%',
          background: i < secs ? ACCENT : 'rgba(255,255,255,0.1)',
          boxShadow: i < secs ? `0 0 8px ${ACCENT}80` : 'none',
          transition:'all 0.2s',
        }}/>
      ))}
    </div>
  )
}

// ─── Scoreboard row ───────────────────────────────────────────────────────────
function ScoreBar({ players, scores, current }) {
  const max = Math.max(...players.map(p => scores[p.id] ?? 0), 1)
  return (
    <div style={{ display:'flex', gap:'6px', padding:'0 16px 12px', overflowX:'auto', scrollbarWidth:'none' }}>
      {players.map((p, i) => {
        const s = scores[p.id] ?? 0
        const isActive = i === current
        return (
          <div key={p.id} style={{ flexShrink:0, display:'flex', flexDirection:'column', alignItems:'center', gap:'4px', minWidth:'52px' }}>
            <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:'18px', color: isActive ? ACCENT : 'var(--text-primary)', letterSpacing:'0.04em', transition:'color 0.3s' }}>
              {s}
            </div>
            <div style={{
              width:'40px', height:'40px', borderRadius:'50%',
              background: p.color?.bg ?? 'rgba(255,255,255,0.1)',
              border:`2.5px solid ${isActive ? ACCENT : 'transparent'}`,
              boxShadow: isActive ? `0 0 12px ${ACCENT}60` : 'none',
              display:'flex', alignItems:'center', justifyContent:'center',
              fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:'12px',
              color: p.color?.text ?? '#fff', transition:'all 0.3s',
            }}>
              {p.name.slice(0,2).toUpperCase()}
            </div>
            <div style={{ fontSize:'9px', fontWeight:600, color: isActive ? ACCENT : 'rgba(255,255,255,0.35)', letterSpacing:'0.02em', maxWidth:'50px', textAlign:'center', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>
              {p.name}
            </div>
          </div>
        )
      })}
    </div>
  )
}

// ─── Main ─────────────────────────────────────────────────────────────────────
export default function FiveSecondPlay() {
  const navigate    = useNavigate()
  const { players, settings, addScore, endGame } = useGame()

  const category    = settings.category ?? 'mixed'
  const roundsTotal = parseInt(settings.rounds ?? players.length * 3)
  const roundSeconds = Math.max(3, parseInt(settings.roundSeconds ?? 5))

  const [deck]          = useState(() => build5SecondDeck(category))
  const [cardIdx,   setCardIdx]   = useState(0)
  const [playerIdx, setPlayerIdx] = useState(0)
  const [scores,    setScores]    = useState(() => Object.fromEntries(players.map(p => [p.id, 0])))
  const [phase,     setPhase]     = useState('ready')  // ready | countdown | judge | reveal | end
  const [secs,      setSecs]      = useState(roundSeconds)
  const [flashOut,  setFlashOut]  = useState(false)
  const [result,    setResult]    = useState(null)     // 'got_it' | 'missed'
  const timerRef                  = useRef(null)

  const player  = players[playerIdx % players.length]
  const card    = deck[cardIdx % deck.length]
  const roundNo = cardIdx + 1
  const isEnd   = cardIdx >= roundsTotal

  // ── Start countdown ──────────────────────────────────────────────────────────
  const startCountdown = useCallback(() => {
    setPhase('countdown')
    setSecs(roundSeconds)
    timerRef.current = setInterval(() => {
      setSecs(s => {
        if (s <= 1) {
          clearInterval(timerRef.current)
          setPhase('judge')
          return 0
        }
        return s - 1
      })
    }, 1000)
  }, [roundSeconds])

  useEffect(() => () => clearInterval(timerRef.current), [])

  // ── Judge result ─────────────────────────────────────────────────────────────
  function judge(outcome) {
    setResult(outcome)
    if (outcome === 'got_it') {
      addScore(player.id, 1)
      setScores(prev => ({ ...prev, [player.id]: (prev[player.id] ?? 0) + 1 }))
    }
    setPhase('reveal')
  }

  // ── Advance ──────────────────────────────────────────────────────────────────
  function advance() {
    const next = cardIdx + 1
    if (next >= roundsTotal) { setPhase('end'); return }
    setFlashOut(true)
    setTimeout(() => {
      setCardIdx(next)
      setPlayerIdx(i => (i + 1) % players.length)
      setResult(null)
      setFlashOut(false)
      setPhase('ready')
    }, 300)
  }

  // ─── END SCREEN ──────────────────────────────────────────────────────────────
  if (phase === 'end' || isEnd) {
    const sorted  = [...players].sort((a,b) => (scores[b.id]??0) - (scores[a.id]??0))
    const winner  = sorted[0]
    return (
      <div style={{ height:'100%', background:'var(--bg-base)', fontFamily:"'Inter',sans-serif", color:'var(--text-primary)', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', paddingTop:'calc(env(safe-area-inset-top, 0px) + 32px)', padding:'0 24px', textAlign:'center' }}>
        <style>{`@keyframes popIn{from{opacity:0;transform:scale(0.6)}to{opacity:1;transform:scale(1)}}`}</style>
        <div style={{ fontSize:'64px', marginBottom:'14px', animation:'popIn 0.5s cubic-bezier(0.34,1.56,0.64,1) both' }}>🏆</div>
        <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:'48px', letterSpacing:'0.06em', color:ACCENT, marginBottom:'4px' }}>
          {winner?.name} WINS!
        </div>
        <div style={{ fontSize:'13px', color:'rgba(255,255,255,0.35)', marginBottom:'28px' }}>
          {scores[winner?.id] ?? 0} points · {roundsTotal} rounds played
        </div>

        <div style={{ width:'100%', maxWidth:'340px', background:'var(--bg-surface)', border:'1px solid rgba(255,255,255,0.07)', borderRadius:'16px', padding:'16px', marginBottom:'28px' }}>
          <div style={{ fontSize:'10px', fontWeight:600, color:'rgba(255,255,255,0.25)', letterSpacing:'0.1em', textTransform:'uppercase', marginBottom:'12px' }}>Final Scores</div>
          {sorted.map((p, i) => (
            <div key={p.id} style={{ display:'flex', alignItems:'center', gap:'10px', padding:'8px 0', borderBottom: i<sorted.length-1?'1px solid rgba(255,255,255,0.05)':undefined }}>
              <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:'22px', color:i===0?ACCENT:'rgba(255,255,255,0.3)', width:'24px', textAlign:'center' }}>{i+1}</div>
              <div style={{ width:'34px', height:'34px', borderRadius:'50%', background:p.color?.bg, display:'flex', alignItems:'center', justifyContent:'center', fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:'11px', color:p.color?.text, flexShrink:0 }}>{p.name.slice(0,2).toUpperCase()}</div>
              <span style={{ fontFamily:"'Syne',sans-serif", fontWeight:700, fontSize:'14px', flex:1 }}>{p.name}</span>
              <span style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:'22px', color: i===0?ACCENT:'rgba(255,255,255,0.5)', letterSpacing:'0.04em' }}>{scores[p.id]??0} pts</span>
            </div>
          ))}
        </div>

        <div style={{ display:'flex', gap:'10px', width:'100%', maxWidth:'340px' }}>
          <button onClick={() => { endGame(); navigate('/home') }} style={{ flex:1, height:'52px', borderRadius:'12px', background:'rgba(255,255,255,0.06)', border:'1px solid rgba(255,255,255,0.1)', cursor:'pointer', fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:'13px', color:'rgba(255,255,255,0.5)' }}>🏠 Home</button>
          <button onClick={() => window.location.reload()} style={{ flex:1, height:'52px', borderRadius:'12px', background:ACCENT, border:'none', cursor:'pointer', fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:'14px', color:'#0a0a0f', letterSpacing:'0.04em' }}>↺ PLAY AGAIN</button>
        </div>
      </div>
    )
  }

  // ─── MAIN GAME SCREEN ────────────────────────────────────────────────────────
  return (
    <div style={{ height:'100%', background:'var(--bg-base)', fontFamily:"'Inter',sans-serif", color:'var(--text-primary)', display:'flex', flexDirection:'column', opacity: flashOut ? 0 : 1, transition:'opacity 0.25s' }}>
      <style>{`
        @keyframes pulseAccent{0%,100%{box-shadow:0 4px 24px rgba(${ACCENT_RGB},0.4)}50%{box-shadow:0 4px 36px rgba(${ACCENT_RGB},0.7)}}
        @keyframes shakeRed{0%{transform:translateX(0)}20%{transform:translateX(-8px)}40%{transform:translateX(8px)}60%{transform:translateX(-5px)}80%{transform:translateX(5px)}100%{transform:translateX(0)}}
        @keyframes popSlide{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}
      `}</style>

      {/* Header */}
      <header style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'0 16px', paddingTop:'env(safe-area-inset-top, 0px)', minHeight:'50px', background:'rgba(var(--bg-base-rgb,10,10,15),0.88)', backdropFilter:'blur(10px)', borderBottom:'1px solid rgba(255,255,255,0.06)', flexShrink:0, position:'sticky', top:0, zIndex:20 }}>
        <button onClick={() => { if(confirm('Leave game?')) { endGame(); navigate('/home') } }} style={{ background:'none', border:'none', cursor:'pointer', color:'rgba(255,255,255,0.4)', fontSize:'13px', fontWeight:500, padding:'8px', minWidth:'44px', minHeight:'44px' }}>← Exit</button>
        <div style={{ textAlign:'center' }}>
          <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:'13px', color:'rgba(255,255,255,0.7)', letterSpacing:'0.03em' }}>⏱ 5 SECOND RULE</div>
          <div style={{ fontSize:'10px', color:'rgba(255,255,255,0.28)' }}>Round {roundNo} of {roundsTotal}</div>
        </div>
        <div style={{ width:'44px' }}/>
      </header>

      {/* Progress bar */}
      <div style={{ height:'3px', background:'rgba(255,255,255,0.06)', flexShrink:0 }}>
        <div style={{ height:'100%', background:ACCENT, width:`${(roundNo/roundsTotal)*100}%`, boxShadow:`0 0 8px ${ACCENT}80`, transition:'width 0.5s ease' }}/>
      </div>

      {/* Player score strip */}
      <ScoreBar players={players} scores={scores} current={playerIdx % players.length} />

      {/* Main area */}
      <div style={{ flex:1, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', padding:'16px 24px', textAlign:'center' }}>

        {/* Hot seat label */}
        <div style={{ display:'flex', alignItems:'center', gap:'10px', marginBottom:'20px', animation:'popSlide 0.3s both' }}>
          <div style={{ width:'44px', height:'44px', borderRadius:'50%', background:player.color?.bg??`rgba(${ACCENT_RGB},0.2)`, display:'flex', alignItems:'center', justifyContent:'center', fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:'14px', color:player.color?.text??'#fff', border:`2.5px solid ${ACCENT}`, boxShadow:`0 0 14px ${ACCENT}50` }}>
            {player.name.slice(0,2).toUpperCase()}
          </div>
          <div style={{ textAlign:'left' }}>
            <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:'18px', color:'var(--text-primary)' }}>{player.name}</div>
            <div style={{ fontSize:'11px', color:'rgba(255,255,255,0.35)' }}>in the Hot Seat 🔥</div>
          </div>
        </div>

        {/* Question card */}
        <div style={{
          width:'100%', maxWidth:'360px', borderRadius:'22px', overflow:'hidden', marginBottom:'24px',
          background:'var(--bg-surface)',
          border:`1.5px solid ${phase==='countdown' ? `rgba(${ACCENT_RGB},0.5)` : 'rgba(255,255,255,0.08)'}`,
          boxShadow: phase==='countdown' ? `0 0 40px rgba(${ACCENT_RGB},0.18)` : '0 8px 40px rgba(0,0,0,0.3)',
          transition:'border-color 0.3s, box-shadow 0.3s',
          animation: phase==='reveal' && result==='missed' ? 'shakeRed 0.4s both' : 'popSlide 0.35s both',
        }}>
          {/* Category stripe */}
          <div style={{ height:'4px', background:`linear-gradient(90deg, ${ACCENT}, rgba(${ACCENT_RGB},0.3))` }}/>
          <div style={{ padding:'20px 20px 18px' }}>
            <div style={{ display:'inline-flex', alignItems:'center', gap:'5px', padding:'4px 12px', borderRadius:'100px', background:`rgba(${ACCENT_RGB},0.1)`, border:`1px solid rgba(${ACCENT_RGB},0.25)`, fontSize:'10px', fontWeight:700, color:ACCENT, letterSpacing:'0.07em', textTransform:'uppercase', marginBottom:'14px' }}>
              {card.category}
            </div>
            <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:'12px', color:'rgba(255,255,255,0.45)', letterSpacing:'0.06em', textTransform:'uppercase', marginBottom:'6px' }}>
              NAME 3…
            </div>
            <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:'clamp(18px,5vw,24px)', color:'var(--text-primary)', lineHeight:1.3, letterSpacing:'-0.01em' }}>
              {card.prompt}
            </div>
          </div>
        </div>

        {/* READY phase */}
        {phase === 'ready' && (
          <div style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:'14px', width:'100%', maxWidth:'340px', animation:'popSlide 0.3s both' }}>
            <div style={{ fontSize:'12px', color:'rgba(255,255,255,0.35)', letterSpacing:'0.04em' }}>
              Read the question out loud, then tap START!
            </div>
            <button
              onClick={startCountdown}
              style={{ width:'100%', height:'64px', borderRadius:'16px', background:ACCENT, border:'none', cursor:'pointer', fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:'20px', color:'#0a0a0f', letterSpacing:'0.05em', animation:'pulseAccent 2s ease-in-out infinite' }}
            >
              ▶ START TIMER!
            </button>
          </div>
        )}

        {/* COUNTDOWN phase */}
        {phase === 'countdown' && (
          <div style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:'20px', animation:'popSlide 0.2s both' }}>
            <CountdownRing secs={secs} total={roundSeconds} size={160}/>
            <TickDots secs={secs} total={roundSeconds}/>
            <div style={{ fontSize:'12px', color:'rgba(255,255,255,0.3)', letterSpacing:'0.08em', textTransform:'uppercase' }}>
              {secs > 0 ? 'SPEAK FAST!' : '⏰ TIME\'S UP!'}
            </div>
          </div>
        )}

        {/* JUDGE phase */}
        {phase === 'judge' && (
          <div style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:'14px', width:'100%', maxWidth:'340px', animation:'popSlide 0.3s both' }}>
            <div style={{ fontSize:'14px', color:'rgba(255,255,255,0.55)', marginBottom:'4px' }}>
              Did <strong style={{ color:'var(--text-primary)' }}>{player.name}</strong> name 3 things?
            </div>
            <div style={{ display:'flex', gap:'10px', width:'100%' }}>
              <button onClick={() => judge('missed')} style={{ flex:1, height:'68px', borderRadius:'14px', background:'rgba(255,45,107,0.1)', border:'2px solid rgba(255,45,107,0.3)', cursor:'pointer', fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:'22px', color:DANGER, letterSpacing:'0.02em', transition:'all 0.15s' }}>
                ✕<br/><span style={{ fontSize:'11px' }}>MISSED</span>
              </button>
              <button onClick={() => judge('got_it')} style={{ flex:1, height:'68px', borderRadius:'14px', background:'rgba(57,255,20,0.12)', border:'2px solid rgba(57,255,20,0.4)', cursor:'pointer', fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:'22px', color:'#39ff14', letterSpacing:'0.02em', transition:'all 0.15s' }}>
                ✓<br/><span style={{ fontSize:'11px' }}>GOT IT!</span>
              </button>
            </div>
          </div>
        )}

        {/* REVEAL phase */}
        {phase === 'reveal' && (
          <div style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:'16px', width:'100%', maxWidth:'340px', animation:'popSlide 0.3s both' }}>
            {result === 'got_it' ? (
              <div style={{ padding:'16px 24px', background:'rgba(57,255,20,0.1)', border:'1.5px solid rgba(57,255,20,0.3)', borderRadius:'16px', textAlign:'center', width:'100%' }}>
                <div style={{ fontSize:'36px', marginBottom:'4px' }}>🎉</div>
                <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:'30px', color:'#39ff14', letterSpacing:'0.06em' }}>GOT IT! +1 POINT</div>
                <div style={{ fontSize:'12px', color:'rgba(255,255,255,0.4)', marginTop:'4px' }}>{player.name} is on fire! 🔥</div>
              </div>
            ) : (
              <div style={{ padding:'16px 24px', background:'rgba(255,45,107,0.08)', border:'1.5px solid rgba(255,45,107,0.25)', borderRadius:'16px', textAlign:'center', width:'100%' }}>
                <div style={{ fontSize:'36px', marginBottom:'4px' }}>😬</div>
                <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:'30px', color:DANGER, letterSpacing:'0.06em' }}>TIME'S UP! NO POINT</div>
                <div style={{ fontSize:'12px', color:'rgba(255,255,255,0.4)', marginTop:'4px' }}>Better luck next time, {player.name}!</div>
              </div>
            )}
            <button onClick={advance} style={{ width:'100%', height:'58px', borderRadius:'14px', background:ACCENT, border:'none', cursor:'pointer', fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:'16px', color:'#0a0a0f', letterSpacing:'0.05em', boxShadow:`0 4px 20px rgba(${ACCENT_RGB},0.4)` }}>
              {cardIdx + 1 >= roundsTotal ? 'SEE FINAL SCORES →' : 'NEXT PLAYER →'}
            </button>
          </div>
        )}
      </div>

      {/* Floating category pills at bottom */}
      {phase === 'ready' && (
        <div style={{ padding:`0 16px calc(28px + env(safe-area-inset-bottom, 0px))`, textAlign:'center' }}>
          <div style={{ fontSize:'10px', color:'rgba(255,255,255,0.2)', letterSpacing:'0.08em', textTransform:'uppercase', marginBottom:'4px' }}>
            Current category
          </div>
          <div style={{ display:'inline-flex', alignItems:'center', gap:'6px', padding:'5px 14px', background:`rgba(${ACCENT_RGB},0.08)`, border:`1px solid rgba(${ACCENT_RGB},0.2)`, borderRadius:'100px', fontSize:'12px', fontWeight:600, color:`rgba(${ACCENT_RGB},0.8)` }}>
            {card.category}
          </div>
        </div>
      )}
    </div>
  )
}
