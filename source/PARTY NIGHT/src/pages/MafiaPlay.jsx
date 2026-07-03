/**
 * Party Night — Mafia
 *
 * Phases:
 *   DEAL      → Hold-to-reveal role cards (each player privately)
 *   NIGHT     → Mafia pick elimination target (pass-phone)
 *   DEATH     → Eliminated player sees "you were killed" screen
 *   DAY       → Discussion timer + nomination
 *   VOTE      → All LIVING players except nominated vote
 *   ELIMINATE → Show day-vote result
 *   WIN       → Game over
 */

import { useState, useEffect, useRef } from 'react'
import { useNavigate }                  from 'react-router-dom'
import { useGame }                      from '../context/GameContext'

// ─── Role config ──────────────────────────────────────────────────────────────
const ROLES = {
  mafia:     { label:'Mafia',      emoji:'🔪', color:'#ff2d6b', rgb:'255,45,107', team:'mafia',   desc:'Kill one villager each night. Stay hidden. Win by equalling the village.' },
  godfather: { label:'Godfather',  emoji:'🎩', color:'#9b5de5', rgb:'155,93,229', team:'mafia',   desc:'You lead the Mafia. You appear innocent to the Detective.' },
  doctor:    { label:'Doctor',     emoji:'🏥', color:'#39ff14', rgb:'57,255,20',  team:'village', desc:'Each night choose one player to protect from being killed.' },
  detective: { label:'Detective',  emoji:'🔍', color:'#3a86ff', rgb:'58,134,255', team:'village', desc:'Each night investigate one player. Learn if they are Mafia.' },
  villager:  { label:'Villager',   emoji:'🏘️', color:'rgba(255,255,255,0.7)', rgb:'255,255,255', team:'village', desc:'Find and eliminate all Mafia members before they outnumber you.' },
  mayor:     { label:'Mayor',      emoji:'🎖️', color:'#ffd60a', rgb:'255,214,10', team:'village', desc:'Your vote counts twice during the day elimination vote.' },
}

const PHASE = { DEAL:'deal', NIGHT:'night', DEATH:'death', DAY:'day', VOTE:'vote', ELIMINATE:'eliminate', WIN:'win' }

function assignRoles(count) {
  const mafia = Math.max(1, Math.floor(count / 4))
  const roles = []
  if (count >= 8) roles.push('godfather'); else roles.push(...Array(mafia).fill('mafia'))
  if (count >= 6) roles.push('doctor')
  if (count >= 7) roles.push('detective')
  if (count >= 10) roles.push('mayor')
  while (roles.length < count) roles.push('villager')
  for (let i = roles.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [roles[i], roles[j]] = [roles[j], roles[i]]
  }
  return roles
}

// ─── Shared styles ────────────────────────────────────────────────────────────
const screen = (bg = 'var(--bg-base)') => ({
  height:'100%', background:bg,
  display:'flex', flexDirection:'column',
  alignItems:'center', justifyContent:'center',
  paddingTop:'calc(env(safe-area-inset-top, 0px) + 32px)', padding:'0 24px', textAlign:'center',
  fontFamily:"'Inter',sans-serif", color:'var(--text-primary)',
})

function Btn({ children, onClick, color='#ff2d6b', textColor='#fff', disabled=false, outline=false, style={} }) {
  return (
    <button onClick={onClick} disabled={disabled} style={{
      width:'100%', height:'58px', borderRadius:'14px',
      background: outline ? 'rgba(255,255,255,0.06)' : disabled ? 'rgba(255,255,255,0.05)' : color,
      border: outline ? '1px solid rgba(255,255,255,0.12)' : 'none',
      cursor: disabled ? 'not-allowed' : 'pointer',
      fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:'15px',
      color: disabled ? 'rgba(255,255,255,0.2)' : outline ? 'rgba(255,255,255,0.5)' : textColor,
      letterSpacing:'0.05em', opacity: disabled ? 0.5 : 1, transition:'all 0.2s',
      boxShadow: disabled||outline ? 'none' : `0 4px 20px rgba(${color.replace('#','')},0.35)`,
      ...style,
    }}>
      {children}
    </button>
  )
}

// ─── Hold-to-Reveal Role Card ─────────────────────────────────────────────────
function RoleCard({ player, onAck }) {
  const r = ROLES[player.role]
  const [held,      setHeld]      = useState(false)
  const [hasViewed, setHasViewed] = useState(false)

  return (
    <div style={{ ...screen(), width:'100%', maxWidth:'420px', margin:'0 auto' }}>
      <style>{`@keyframes roleIn{from{opacity:0;transform:scale(0.85)}to{opacity:1;transform:scale(1)}}`}</style>
      <h2 style={{ fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:'26px', color:'var(--text-primary)', marginBottom:'6px' }}>
        {player.name}
      </h2>
      <p style={{ fontSize:'13px', color:'rgba(255,255,255,0.35)', marginBottom:'28px', maxWidth:'300px', lineHeight:1.5 }}>
        {hasViewed
          ? 'Hold again to re-check your role. Release to hide.'
          : 'Hold the card to reveal your role — no one else should see!'}
      </p>

      {/* Hold card */}
      <div
        onMouseDown={() => { setHeld(true); setHasViewed(true) }}
        onMouseUp={() => setHeld(false)}
        onMouseLeave={() => setHeld(false)}
        onTouchStart={e => { e.preventDefault(); setHeld(true); setHasViewed(true) }}
        onTouchEnd={() => setHeld(false)}
        onTouchCancel={() => setHeld(false)}
        style={{
          width:'100%', maxWidth:'320px', minHeight:'230px',
          borderRadius:'22px', padding:'28px 24px',
          display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center',
          background: held ? 'var(--bg-surface)' : 'rgba(255,255,255,0.03)',
          border:`1.5px solid ${held ? `rgba(${r.rgb},0.4)` : 'rgba(255,255,255,0.08)'}`,
          boxShadow: held ? `0 0 40px rgba(${r.rgb},0.18)` : 'none',
          cursor:'pointer', userSelect:'none', WebkitUserSelect:'none',
          WebkitTapHighlightColor:'transparent',
          transition:'all 0.18s', marginBottom:'28px',
        }}
      >
        {!held ? (
          <>
            <div style={{ fontSize:'52px', marginBottom:'14px' }}>🙈</div>
            <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:'14px', color:'rgba(255,255,255,0.35)', letterSpacing:'0.1em' }}>
              HOLD TO REVEAL
            </div>
          </>
        ) : (
          <>
            <div style={{ fontSize:'64px', marginBottom:'14px', animation:'roleIn 0.25s both' }}>{r.emoji}</div>
            <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:'42px', letterSpacing:'0.06em', color:r.color, marginBottom:'8px', animation:'roleIn 0.25s 0.05s both' }}>
              {r.label}
            </div>
            <div style={{
              display:'inline-block', padding:'4px 12px', borderRadius:'100px', marginBottom:'14px',
              background: r.team==='mafia' ? 'rgba(255,45,107,0.12)' : 'rgba(57,255,20,0.1)',
              border:`1px solid ${r.team==='mafia' ? 'rgba(255,45,107,0.3)' : 'rgba(57,255,20,0.25)'}`,
              fontSize:'11px', fontWeight:700, color: r.team==='mafia' ? '#ff2d6b' : '#39ff14', letterSpacing:'0.08em', textTransform:'uppercase',
            }}>
              {r.team==='mafia' ? '💀 Mafia Team' : '🏘️ Village Team'}
            </div>
            <div style={{ fontSize:'12.5px', color:'rgba(255,255,255,0.55)', lineHeight:1.55, animation:'roleIn 0.25s 0.1s both', textAlign:'center' }}>
              {r.desc}
            </div>
          </>
        )}
      </div>

      <Btn onClick={onAck} disabled={!hasViewed} color='rgba(255,255,255,0.1)' outline>
        {hasViewed ? 'GOT IT — PASS THE PHONE' : 'HOLD ABOVE TO VIEW YOUR ROLE'}
      </Btn>
    </div>
  )
}

// ─── Night Phase — Mafia selects elimination target ───────────────────────────
function NightPhase({ assigned, alive, night, onEliminate, doctorId }) {
  const mafia        = assigned.filter(p => ['mafia','godfather'].includes(p.role))
  const [step,       setStep]      = useState('sleep')      // sleep | mafia | pick | done
  const [target,     setTarget]    = useState(null)
  const [protected_, setProtected] = useState(doctorId)     // doctor's save this night

  const hasDoctor    = alive.some(p => p.role === 'doctor')
  const hasDoctorAlive = alive.find(p => p.role === 'doctor')

  const targets = alive.filter(p => !['mafia','godfather'].includes(p.role))

  // Narrator steps
  const steps = [
    { key:'sleep', icon:'😴', title:'Everyone close your eyes', body:'Put your heads down. Night falls over the village.' },
    { key:'mafia', icon:'🔪', title:'Mafia — wake up', body:'Mafia members, open your eyes and silently agree on a target. Then tap their name below.' },
    ...(hasDoctorAlive && night > 1 ? [{ key:'doctor', icon:'🏥', title:'Doctor — wake up', body:'Doctor, open your eyes. Tap who you want to protect tonight, then close your eyes.' }] : []),
    { key:'done',  icon:'☀️', title:'Everyone — wake up', body:'Open your eyes. The night is over.' },
  ]

  const stepIdx = steps.findIndex(s => s.key === step)
  const cur     = steps[stepIdx] ?? steps[0]
  const isLast  = stepIdx === steps.length - 1

  function next() {
    if (isLast) {
      // Determine if eliminated player was saved by doctor
      const killed = (protected_ === target) ? null : target
      onEliminate(killed)
    } else {
      setStep(steps[stepIdx + 1].key)
    }
  }

  return (
    <div style={{ height:'100%', background:'#040408', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', paddingTop:'calc(env(safe-area-inset-top, 0px) + 32px)', padding:'0 20px', textAlign:'center', fontFamily:"'Inter',sans-serif" }}>
      <div style={{ fontSize:'60px', marginBottom:'20px', transition:'all 0.4s' }}>{cur.icon}</div>
      <div style={{ fontSize:'10px', fontWeight:600, color:'rgba(255,255,255,0.2)', letterSpacing:'0.14em', textTransform:'uppercase', marginBottom:'12px' }}>
        🌙 Night {night} — Narrator
      </div>
      <h2 style={{ fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:'clamp(20px,5vw,26px)', color:'#fff', lineHeight:1.3, maxWidth:'300px', marginBottom:'12px', letterSpacing:'-0.01em' }}>
        {cur.title}
      </h2>
      <p style={{ fontSize:'13px', color:'rgba(255,255,255,0.4)', maxWidth:'280px', lineHeight:1.6, marginBottom:'28px' }}>
        {cur.body}
      </p>

      {/* Mafia pick target */}
      {step === 'mafia' && (
        <div style={{ width:'100%', maxWidth:'340px', marginBottom:'20px' }}>
          <div style={{ fontSize:'10px', fontWeight:600, color:'rgba(255,45,107,0.5)', letterSpacing:'0.1em', textTransform:'uppercase', marginBottom:'10px' }}>
            Choose tonight's victim
          </div>
          {targets.map(p => (
            <button key={p.id} onClick={() => setTarget(p.id)} style={{
              display:'flex', alignItems:'center', gap:'12px', width:'100%',
              padding:'12px 14px', borderRadius:'12px', marginBottom:'7px',
              background: target===p.id ? 'rgba(255,45,107,0.15)' : 'rgba(255,255,255,0.04)',
              border:`1.5px solid ${target===p.id ? 'rgba(255,45,107,0.5)' : 'rgba(255,255,255,0.07)'}`,
              cursor:'pointer', textAlign:'left', transition:'all 0.15s',
              WebkitTapHighlightColor:'transparent',
            }}>
              <div style={{ width:'36px', height:'36px', borderRadius:'50%', background:p.color?.bg??'rgba(255,255,255,0.1)', display:'flex', alignItems:'center', justifyContent:'center', fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:'12px', color:p.color?.text??'#fff', flexShrink:0 }}>
                {p.name.slice(0,2).toUpperCase()}
              </div>
              <span style={{ fontFamily:"'Syne',sans-serif", fontWeight:700, fontSize:'14px', color: target===p.id ? '#fff' : 'rgba(255,255,255,0.6)', flex:1 }}>{p.name}</span>
              {target===p.id && <span style={{ fontSize:'16px' }}>🎯</span>}
            </button>
          ))}
        </div>
      )}

      {/* Doctor protect */}
      {step === 'doctor' && (
        <div style={{ width:'100%', maxWidth:'340px', marginBottom:'20px' }}>
          <div style={{ fontSize:'10px', fontWeight:600, color:'rgba(57,255,20,0.5)', letterSpacing:'0.1em', textTransform:'uppercase', marginBottom:'10px' }}>
            Protect one player tonight
          </div>
          {alive.map(p => (
            <button key={p.id} onClick={() => setProtected(p.id)} style={{
              display:'flex', alignItems:'center', gap:'12px', width:'100%',
              padding:'12px 14px', borderRadius:'12px', marginBottom:'7px',
              background: protected_===p.id ? 'rgba(57,255,20,0.1)' : 'rgba(255,255,255,0.04)',
              border:`1.5px solid ${protected_===p.id ? 'rgba(57,255,20,0.4)' : 'rgba(255,255,255,0.07)'}`,
              cursor:'pointer', textAlign:'left', transition:'all 0.15s',
            }}>
              <div style={{ width:'36px', height:'36px', borderRadius:'50%', background:p.color?.bg??'rgba(255,255,255,0.1)', display:'flex', alignItems:'center', justifyContent:'center', fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:'12px', color:p.color?.text??'#fff', flexShrink:0 }}>
                {p.name.slice(0,2).toUpperCase()}
              </div>
              <span style={{ fontFamily:"'Syne',sans-serif", fontWeight:700, fontSize:'14px', color: protected_===p.id ? '#fff' : 'rgba(255,255,255,0.6)', flex:1 }}>{p.name}</span>
              {protected_===p.id && <span style={{ fontSize:'16px' }}>🛡️</span>}
            </button>
          ))}
        </div>
      )}

      {/* Step dots */}
      <div style={{ display:'flex', gap:'6px', marginBottom:'28px' }}>
        {steps.map((_, i) => (
          <div key={i} style={{ width:'8px', height:'8px', borderRadius:'50%', background: i<=stepIdx ? '#fff' : 'rgba(255,255,255,0.15)', transition:'background 0.3s' }}/>
        ))}
      </div>

      <div style={{ width:'100%', maxWidth:'340px', display:'flex', gap:'10px' }}>
        {stepIdx > 0 && (
          <button onClick={() => setStep(steps[stepIdx-1].key)} style={{ flex:1, height:'52px', borderRadius:'12px', background:'rgba(255,255,255,0.06)', border:'1px solid rgba(255,255,255,0.1)', cursor:'pointer', fontFamily:"'Inter',sans-serif", fontWeight:600, fontSize:'13px', color:'rgba(255,255,255,0.4)' }}>← Back</button>
        )}
        <button
          onClick={next}
          disabled={step==='mafia' && !target}
          style={{ flex:2, height:'52px', borderRadius:'12px', background: isLast ? '#ffd60a' : 'rgba(255,255,255,0.1)', border:'none', cursor: step==='mafia'&&!target ? 'not-allowed' : 'pointer', fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:'14px', color: isLast ? '#0a0a0f' : '#fff', letterSpacing:'0.04em', opacity: step==='mafia'&&!target ? 0.4 : 1, transition:'all 0.2s' }}
        >
          {isLast ? '☀️ BEGIN DAY' : 'NEXT →'}
        </button>
      </div>
    </div>
  )
}

// ─── Death Screen — shown to the killed player ────────────────────────────────
function DeathScreen({ player, onAck }) {
  return (
    <div style={{ height:'100%', background:'#080408', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', paddingTop:'calc(env(safe-area-inset-top, 0px) + 32px)', padding:'0 24px', textAlign:'center', fontFamily:"'Inter',sans-serif" }}>
      <div style={{ fontSize:'72px', marginBottom:'20px', animation:'deathIn 0.6s cubic-bezier(0.34,1.56,0.64,1) both' }}>💀</div>
      <style>{`@keyframes deathIn{from{opacity:0;transform:scale(0.5)}to{opacity:1;transform:scale(1)}} @keyframes fadeRed{0%,100%{opacity:0.4}50%{opacity:0.8}}`}</style>
      <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:'44px', letterSpacing:'0.06em', color:'#ff2d6b', marginBottom:'8px', animation:'deathIn 0.6s 0.1s both' }}>
        YOU WERE KILLED
      </div>
      <div style={{ fontSize:'20px', color:'rgba(255,255,255,0.5)', marginBottom:'28px' }}>
        {player.name}
      </div>
      <div style={{ background:'rgba(255,45,107,0.08)', border:'1px solid rgba(255,45,107,0.2)', borderRadius:'14px', padding:'16px 20px', marginBottom:'36px', maxWidth:'300px' }}>
        <div style={{ fontSize:'13px', color:'rgba(255,255,255,0.45)', lineHeight:1.6 }}>
          The Mafia eliminated you during the night. You are now <strong style={{ color:'#ff2d6b' }}>dead</strong> — you may watch but cannot vote or be nominated.
        </div>
      </div>
      <div style={{ fontSize:'11px', color:'rgba(255,255,255,0.2)', marginBottom:'20px', letterSpacing:'0.08em', textTransform:'uppercase' }}>
        Pass phone to narrator or next player
      </div>
      <button onClick={onAck} style={{ width:'100%', maxWidth:'320px', height:'52px', borderRadius:'14px', background:'rgba(255,255,255,0.06)', border:'1px solid rgba(255,255,255,0.1)', cursor:'pointer', fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:'14px', color:'rgba(255,255,255,0.45)', letterSpacing:'0.05em' }}>
        I UNDERSTAND — CONTINUE
      </button>
    </div>
  )
}

// ─── Day Phase ────────────────────────────────────────────────────────────────
function DayPhase({ alive, dead, nightResult, discussion, night, onNominate }) {
  const [seconds,   setSeconds]   = useState(discussion * 60)
  const [running,   setRunning]   = useState(true)
  const [nominated, setNominated] = useState(null)
  const timerRef = useRef(null)

  useEffect(() => {
    if (!running) return
    timerRef.current = setInterval(() => setSeconds(s => { if (s<=1){ clearInterval(timerRef.current); setRunning(false); return 0 } return s-1 }), 1000)
    return () => clearInterval(timerRef.current)
  }, [running])

  const mins = Math.floor(seconds/60), secs = seconds%60
  const col  = seconds<30 ? '#ff2d6b' : seconds<60 ? '#ffd60a' : '#39ff14'

  return (
    <div style={{ height:'100%', overflowY:'auto', WebkitOverflowScrolling:'touch', overscrollBehaviorY:'contain', touchAction:'pan-y', background:'var(--bg-base)', fontFamily:"'Inter',sans-serif", color:'var(--text-primary)', paddingTop:'calc(env(safe-area-inset-top, 0px) + 24px)', padding:'0 18px 120px' }}>
      {/* Night result banner */}
      {nightResult && (
        <div style={{ padding:'12px 14px', background:'rgba(255,45,107,0.08)', border:'1px solid rgba(255,45,107,0.2)', borderRadius:'12px', marginBottom:'18px', textAlign:'center', fontSize:'13px', color:'rgba(255,255,255,0.6)', lineHeight:1.5 }}>
          {nightResult.saved
            ? '🛡️ The Doctor saved someone last night — no one was killed!'
            : <>💀 <strong style={{ color:'var(--text-primary)' }}>{nightResult.name}</strong> was killed during the night.</>}
        </div>
      )}

      {/* Timer */}
      <div style={{ textAlign:'center', marginBottom:'20px' }}>
        <div style={{ fontSize:'10px', fontWeight:600, color:'rgba(255,255,255,0.28)', letterSpacing:'0.12em', textTransform:'uppercase', marginBottom:'6px' }}>
          ☀️ Day {night} — Discuss &amp; Vote
        </div>
        <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:'68px', color:col, lineHeight:1, letterSpacing:'0.04em', transition:'color 0.3s' }}>
          {mins}:{secs<10?`0${secs}`:secs}
        </div>
        <button onClick={() => setRunning(r => !r)} style={{ marginTop:'8px', background:'rgba(255,255,255,0.05)', border:'1px solid rgba(255,255,255,0.1)', borderRadius:'100px', padding:'5px 14px', cursor:'pointer', fontSize:'11px', color:'rgba(255,255,255,0.4)', fontWeight:600 }}>
          {running ? '⏸ Pause' : '▶ Resume'}
        </button>
      </div>

      {/* Dead players — crossed out, greyed */}
      {dead.length > 0 && (
        <div style={{ marginBottom:'14px' }}>
          <div style={{ fontSize:'10px', fontWeight:600, color:'rgba(255,255,255,0.2)', letterSpacing:'0.1em', textTransform:'uppercase', marginBottom:'8px' }}>☠️ Eliminated</div>
          {dead.map(p => (
            <div key={p.id} style={{ display:'flex', alignItems:'center', gap:'10px', padding:'10px 14px', borderRadius:'10px', background:'rgba(255,255,255,0.02)', border:'1px solid rgba(255,255,255,0.04)', marginBottom:'5px', opacity:0.4 }}>
              <div style={{ width:'32px', height:'32px', borderRadius:'50%', background:'rgba(255,255,255,0.08)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'11px', fontWeight:700, color:'rgba(255,255,255,0.3)', flexShrink:0 }}>
                {p.name.slice(0,2).toUpperCase()}
              </div>
              <span style={{ fontFamily:"'Syne',sans-serif", fontWeight:700, fontSize:'14px', color:'rgba(255,255,255,0.35)', textDecoration:'line-through', flex:1 }}>{p.name}</span>
              <span style={{ fontSize:'10px', color:'rgba(255,255,255,0.2)', fontWeight:600 }}>DEAD</span>
            </div>
          ))}
        </div>
      )}

      {/* Alive — can be nominated */}
      <div style={{ fontSize:'10px', fontWeight:600, color:'rgba(255,255,255,0.28)', letterSpacing:'0.1em', textTransform:'uppercase', marginBottom:'8px' }}>
        Nominate for elimination
      </div>
      {alive.map(p => (
        <button key={p.id} onClick={() => setNominated(p.id===nominated ? null : p.id)} style={{
          display:'flex', alignItems:'center', gap:'12px', width:'100%',
          padding:'13px 14px', borderRadius:'12px', marginBottom:'7px',
          background: nominated===p.id ? 'rgba(255,45,107,0.1)' : 'var(--bg-surface)',
          border:`1.5px solid ${nominated===p.id ? 'rgba(255,45,107,0.4)' : 'rgba(255,255,255,0.06)'}`,
          cursor:'pointer', textAlign:'left', transition:'all 0.15s',
          WebkitTapHighlightColor:'transparent',
        }}>
          <div style={{ width:'40px', height:'40px', borderRadius:'50%', background:p.color?.bg??'rgba(255,255,255,0.1)', display:'flex', alignItems:'center', justifyContent:'center', fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:'13px', color:p.color?.text??'#fff', flexShrink:0, border: nominated===p.id ? '2px solid #ff2d6b' : '2px solid transparent', transition:'border-color 0.15s' }}>
            {p.name.slice(0,2).toUpperCase()}
          </div>
          <span style={{ fontFamily:"'Syne',sans-serif", fontWeight:700, fontSize:'15px', color: nominated===p.id ? '#fff' : 'rgba(255,255,255,0.7)', flex:1 }}>{p.name}</span>
          {nominated===p.id && <span style={{ fontSize:'18px' }}>🎯</span>}
        </button>
      ))}

      <div style={{ position:'fixed', bottom:0, left:0, right:0, padding:'14px 18px' ,paddingBottom:'calc(28px + env(safe-area-inset-bottom,0px))', background:'linear-gradient(to top, var(--bg-base) 72%, transparent)', zIndex:10 }}>
        <button onClick={() => nominated && onNominate(nominated)} disabled={!nominated} style={{ width:'100%', height:'58px', borderRadius:'14px', background: nominated ? '#ff2d6b' : 'rgba(255,255,255,0.06)', border:'none', cursor: nominated ? 'pointer' : 'not-allowed', fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:'16px', color: nominated ? '#fff' : 'rgba(255,255,255,0.2)', letterSpacing:'0.05em', boxShadow: nominated ? '0 4px 24px rgba(255,45,107,0.4)' : 'none', opacity: nominated ? 1 : 0.5, transition:'all 0.2s' }}>
          PUT TO A VOTE →
        </button>
      </div>
    </div>
  )
}

// ─── Vote Phase — only LIVING players vote (not the nominated) ────────────────
function VotePhase({ alive, dead, nominated, onResult }) {
  const nom          = alive.find(p => p.id===nominated)
  const voters       = alive.filter(p => p.id!==nominated)
  const [votes,      setVotes] = useState({})
  const votedCount   = Object.keys(votes).length
  const allVoted     = votedCount >= voters.length
  const guiltyVotes  = Object.values(votes).filter(v => v==='guilty').length

  // Mayor gets double vote
  const mayorId      = alive.find(p => p.role==='mayor')?.id
  const weightedGuilty = voters.reduce((s,p) => {
    if (votes[p.id]==='guilty') return s + (p.id===mayorId ? 2 : 1)
    return s
  }, 0)
  const totalWeight  = voters.reduce((s,p) => s + (p.id===mayorId ? 2 : 1), 0)
  const eliminated   = weightedGuilty > totalWeight / 2

  return (
    <div style={{ height:'100%', overflowY:'auto', WebkitOverflowScrolling:'touch', overscrollBehaviorY:'contain', touchAction:'pan-y', background:'var(--bg-base)', fontFamily:"'Inter',sans-serif", color:'var(--text-primary)', paddingTop:'calc(env(safe-area-inset-top, 0px) + 24px)', padding:'0 18px 120px' }}>
      <div style={{ textAlign:'center', marginBottom:'24px' }}>
        <div style={{ fontSize:'28px', marginBottom:'8px' }}>⚖️</div>
        <h2 style={{ fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:'22px', color:'var(--text-primary)', marginBottom:'4px' }}>The Vote</h2>
        <p style={{ fontSize:'13px', color:'rgba(255,255,255,0.35)' }}>
          Is <strong style={{ color:'var(--text-primary)' }}>{nom?.name}</strong> Mafia?
        </p>
      </div>

      {/* Dead — shown crossed out but not voting */}
      {dead.length > 0 && (
        <div style={{ marginBottom:'14px' }}>
          <div style={{ fontSize:'9px', fontWeight:600, color:'rgba(255,255,255,0.2)', letterSpacing:'0.1em', textTransform:'uppercase', marginBottom:'6px' }}>Dead — cannot vote</div>
          <div style={{ display:'flex', flexWrap:'wrap', gap:'6px', marginBottom:'10px' }}>
            {dead.map(p => (
              <span key={p.id} style={{ padding:'4px 10px', background:'rgba(255,255,255,0.03)', border:'1px solid rgba(255,255,255,0.05)', borderRadius:'100px', fontSize:'11px', color:'rgba(255,255,255,0.2)', textDecoration:'line-through' }}>
                {p.name}
              </span>
            ))}
          </div>
        </div>
      )}

      <div style={{ fontSize:'10px', fontWeight:600, color:'rgba(255,255,255,0.28)', letterSpacing:'0.1em', textTransform:'uppercase', marginBottom:'10px' }}>Voters</div>

      <div style={{ display:'flex', flexDirection:'column', gap:'8px', marginBottom:'20px' }}>
        {voters.map(p => {
          const v = votes[p.id]
          const isMayor = p.id===mayorId
          return (
            <div key={p.id} style={{ display:'flex', alignItems:'center', gap:'10px', padding:'12px 14px', borderRadius:'12px', background:'var(--bg-surface)', border:'1px solid rgba(255,255,255,0.06)' }}>
              <div style={{ width:'34px', height:'34px', borderRadius:'50%', background:p.color?.bg, display:'flex', alignItems:'center', justifyContent:'center', fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:'11px', color:p.color?.text, flexShrink:0 }}>
                {p.name.slice(0,2).toUpperCase()}
              </div>
              <span style={{ fontFamily:"'Syne',sans-serif", fontWeight:700, fontSize:'13px', flex:1 }}>
                {p.name}{isMayor && <span style={{ fontSize:'10px', color:'#ffd60a', marginLeft:'6px' }}>×2 vote</span>}
              </span>
              <div style={{ display:'flex', gap:'6px' }}>
                {['guilty','innocent'].map(side => (
                  <button key={side} onClick={() => setVotes(prev => ({ ...prev, [p.id]: side }))} style={{ padding:'6px 11px', borderRadius:'8px', cursor:'pointer', background: v===side ? (side==='guilty' ? '#ff2d6b' : '#39ff14') : 'rgba(255,255,255,0.06)', border:`1px solid ${v===side ? (side==='guilty' ? '#ff2d6b' : '#39ff14') : 'rgba(255,255,255,0.1)'}`, fontFamily:"'Inter',sans-serif", fontWeight:700, fontSize:'11px', color: v===side ? (side==='guilty' ? '#fff' : '#000') : 'rgba(255,255,255,0.4)', transition:'all 0.15s', WebkitTapHighlightColor:'transparent' }}>
                    {side==='guilty' ? '👎' : '👍'}
                  </button>
                ))}
              </div>
            </div>
          )
        })}
      </div>

      {allVoted && (
        <div style={{ padding:'14px', background: eliminated ? 'rgba(255,45,107,0.08)' : 'rgba(57,255,20,0.08)', border:`1px solid ${eliminated ? 'rgba(255,45,107,0.25)' : 'rgba(57,255,20,0.25)'}`, borderRadius:'12px', textAlign:'center', marginBottom:'14px' }}>
          <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:'26px', color: eliminated ? '#ff2d6b' : '#39ff14', letterSpacing:'0.05em' }}>
            {weightedGuilty} guilty · {totalWeight-weightedGuilty} innocent
          </div>
          <div style={{ fontSize:'12px', color:'rgba(255,255,255,0.4)' }}>{eliminated ? `${nom?.name} is eliminated!` : `${nom?.name} survives.`}</div>
        </div>
      )}

      <div style={{ position:'fixed', bottom:0, left:0, right:0, padding:'14px 18px' ,paddingBottom:'calc(28px + env(safe-area-inset-bottom,0px))', background:'linear-gradient(to top, var(--bg-base) 72%, transparent)', zIndex:10 }}>
        <button onClick={() => allVoted && onResult(eliminated)} disabled={!allVoted} style={{ width:'100%', height:'58px', borderRadius:'14px', background: allVoted ? (eliminated ? '#ff2d6b' : '#39ff14') : 'rgba(255,255,255,0.06)', border:'none', cursor: allVoted ? 'pointer' : 'not-allowed', fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:'15px', color: allVoted ? (eliminated ? '#fff' : '#000') : 'rgba(255,255,255,0.2)', letterSpacing:'0.05em', opacity: allVoted?1:0.4, transition:'all 0.2s' }}>
          {!allVoted ? `Waiting for ${voters.length - votedCount} more vote${voters.length-votedCount!==1?'s':''}…`
            : eliminated ? `ELIMINATE ${nom?.name?.toUpperCase()} →`
            : `${nom?.name?.toUpperCase()} SURVIVES →`}
        </button>
      </div>
    </div>
  )
}

// ─── Main ─────────────────────────────────────────────────────────────────────
export default function MafiaPlay() {
  const navigate  = useNavigate()
  const { players, settings, endGame } = useGame()

  const [roles]    = useState(() => assignRoles(players.length))
  const [assigned] = useState(() => players.map((p,i) => ({ ...p, role: roles[i] })))

  const [alive,      setAlive]      = useState(assigned)
  const [dead,       setDead]       = useState([])           // eliminated players
  const [phase,      setPhase]      = useState(PHASE.DEAL)
  const [dealIdx,    setDealIdx]    = useState(0)
  const [night,      setNight]      = useState(1)
  const [nightKill,  setNightKill]  = useState(null)         // id killed at night (or null if saved)
  const [deathIdx,   setDeathIdx]   = useState(0)            // which dead player to show DEATH screen to
  const [nominated,  setNominated]  = useState(null)
  const [lastElim,   setLastElim]   = useState(null)
  const [nightResult,setNightResult]= useState(null)
  const [winner,     setWinner]     = useState(null)

  const discussion = settings.discussion ?? 5

  function checkWin(aliveList) {
    const m = aliveList.filter(p => ['mafia','godfather'].includes(p.role)).length
    const v = aliveList.filter(p => !['mafia','godfather'].includes(p.role)).length
    if (m===0) return 'village'
    if (m>=v)  return 'mafia'
    return null
  }

  // ── DEAL ────────────────────────────────────────────────────────────────────
  if (phase === PHASE.DEAL) {
    if (dealIdx < assigned.length) {
      return (
        <>
          <style>{`@keyframes roleIn{0%{opacity:0;transform:scale(0.85)}100%{opacity:1;transform:scale(1)}}`}</style>
          <RoleCard
            player={assigned[dealIdx]}
            onAck={() => {
              if (dealIdx+1 >= assigned.length) setPhase(PHASE.NIGHT)
              else setDealIdx(i => i+1)
            }}
          />
        </>
      )
    }
  }

  // ── NIGHT ────────────────────────────────────────────────────────────────────
  if (phase === PHASE.NIGHT) {
    return (
      <NightPhase
        assigned={assigned}
        alive={alive}
        night={night}
        doctorId={null}
        onEliminate={killedId => {
          setNightKill(killedId)
          if (killedId) {
            // Show DEATH screen to killed player first
            setDeathIdx(0)
            setPhase(PHASE.DEATH)
          } else {
            // Doctor saved — no death screen, go to day
            setNightResult({ saved: true })
            setPhase(PHASE.DAY)
          }
        }}
      />
    )
  }

  // ── DEATH — show to killed player ────────────────────────────────────────────
  if (phase === PHASE.DEATH) {
    const killedPlayer = assigned.find(p => p.id === nightKill)
    if (!killedPlayer) { setPhase(PHASE.DAY); return null }

    function confirmDeath() {
      // Remove from alive, add to dead
      const newAlive = alive.filter(p => p.id !== nightKill)
      const newDead  = [...dead, killedPlayer]
      setAlive(newAlive)
      setDead(newDead)
      setNightResult({ saved: false, name: killedPlayer.name })
      const w = checkWin(newAlive)
      if (w) { setWinner(w); setPhase(PHASE.WIN) }
      else setPhase(PHASE.DAY)
    }

    return <DeathScreen player={killedPlayer} onAck={confirmDeath} />
  }

  // ── DAY ──────────────────────────────────────────────────────────────────────
  if (phase === PHASE.DAY) {
    return (
      <DayPhase
        alive={alive} dead={dead}
        nightResult={nightResult} discussion={discussion} night={night}
        onNominate={id => { setNominated(id); setPhase(PHASE.VOTE) }}
      />
    )
  }

  // ── VOTE ─────────────────────────────────────────────────────────────────────
  if (phase === PHASE.VOTE) {
    return (
      <VotePhase
        alive={alive} dead={dead} nominated={nominated}
        onResult={eliminated => {
          if (eliminated) {
            const elim     = alive.find(p => p.id===nominated)
            const newAlive = alive.filter(p => p.id!==nominated)
            const newDead  = [...dead, elim]
            setLastElim(elim)
            setAlive(newAlive)
            setDead(newDead)
            const w = checkWin(newAlive)
            if (w) { setWinner(w); setPhase(PHASE.WIN) }
            else setPhase(PHASE.ELIMINATE)
          } else {
            setLastElim(null)
            setPhase(PHASE.ELIMINATE)
          }
          setNominated(null)
        }}
      />
    )
  }

  // ── ELIMINATE SUMMARY ────────────────────────────────────────────────────────
  if (phase === PHASE.ELIMINATE) {
    const elim = lastElim
    const role = elim ? ROLES[elim.role] : null
    return (
      <div style={{ ...screen(), width:'100%' }}>
        <div style={{ fontSize:'56px', marginBottom:'16px' }}>{elim ? role?.emoji : '🤝'}</div>
        <h2 style={{ fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:'26px', color:'var(--text-primary)', marginBottom:'6px' }}>
          {elim ? `${elim.name} was eliminated` : 'No one was eliminated'}
        </h2>
        {elim && (
          <div style={{ display:'inline-block', padding:'5px 14px', borderRadius:'100px', background:`rgba(${role?.rgb},0.12)`, border:`1px solid rgba(${role?.rgb},0.3)`, color:role?.color, fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:'14px', marginBottom:'20px', letterSpacing:'0.04em' }}>
            {role?.label} — {role?.team==='mafia' ? '🔪 Mafia' : '🏘️ Village'}
          </div>
        )}
        <p style={{ fontSize:'13px', color:'rgba(255,255,255,0.35)', marginBottom:'32px' }}>
          {alive.filter(p => ['mafia','godfather'].includes(p.role)).length} Mafia · {alive.filter(p => !['mafia','godfather'].includes(p.role)).length} Village remaining
          {dead.length > 0 && ` · ${dead.length} eliminated`}
        </p>

        {/* Dead list */}
        {dead.length > 0 && (
          <div style={{ width:'100%', maxWidth:'320px', background:'var(--bg-surface)', borderRadius:'12px', padding:'12px 14px', marginBottom:'24px' }}>
            <div style={{ fontSize:'9px', fontWeight:600, color:'rgba(255,255,255,0.2)', letterSpacing:'0.1em', textTransform:'uppercase', marginBottom:'8px' }}>☠️ Eliminated so far</div>
            {dead.map(p => (
              <div key={p.id} style={{ display:'flex', alignItems:'center', gap:'8px', padding:'5px 0', opacity:0.5 }}>
                <span style={{ fontSize:'13px' }}>{ROLES[p.role].emoji}</span>
                <span style={{ fontFamily:"'Syne',sans-serif", fontWeight:700, fontSize:'13px', textDecoration:'line-through', color:'rgba(255,255,255,0.4)' }}>{p.name}</span>
              </div>
            ))}
          </div>
        )}

        <div style={{ width:'100%', maxWidth:'320px' }}>
          <Btn onClick={() => { setNight(n => n+1); setNightResult(null); setPhase(PHASE.NIGHT) }} color='#9b5de5'>
            🌙 BEGIN NIGHT {night+1}
          </Btn>
        </div>
      </div>
    )
  }

  // ── WIN ──────────────────────────────────────────────────────────────────────
  if (phase === PHASE.WIN) {
    const isMafiaWin = winner==='mafia'
    return (
      <div style={{ ...screen(), width:'100%' }}>
        <div style={{ fontSize:'64px', marginBottom:'16px' }}>{isMafiaWin ? '🔪' : '🏘️'}</div>
        <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:'52px', letterSpacing:'0.06em', color: isMafiaWin ? '#ff2d6b' : '#39ff14', marginBottom:'6px' }}>
          {isMafiaWin ? 'MAFIA WINS' : 'VILLAGE WINS'}
        </div>
        <p style={{ fontSize:'13px', color:'rgba(255,255,255,0.35)', marginBottom:'32px' }}>
          {isMafiaWin ? 'The Mafia has taken control of the village.' : 'All Mafia members have been eliminated.'}
        </p>

        <div style={{ width:'100%', maxWidth:'340px', background:'var(--bg-surface)', border:'1px solid rgba(255,255,255,0.07)', borderRadius:'14px', padding:'16px', marginBottom:'28px', textAlign:'left' }}>
          <div style={{ fontSize:'10px', fontWeight:600, color:'rgba(255,255,255,0.3)', letterSpacing:'0.1em', textTransform:'uppercase', marginBottom:'12px' }}>Full Role Reveal</div>
          {assigned.map(p => {
            const r       = ROLES[p.role]
            const isDead  = dead.find(d => d.id===p.id)
            return (
              <div key={p.id} style={{ display:'flex', alignItems:'center', gap:'10px', padding:'8px 0', borderBottom:'1px solid rgba(255,255,255,0.05)', opacity: isDead ? 0.4 : 1 }}>
                <span style={{ fontSize:'18px' }}>{r.emoji}</span>
                <span style={{ fontFamily:"'Syne',sans-serif", fontWeight:700, fontSize:'14px', flex:1, textDecoration: isDead?'line-through':undefined }}>{p.name}</span>
                <span style={{ fontSize:'12px', fontWeight:600, color:r.color }}>{r.label}</span>
                {isDead && <span style={{ fontSize:'9px', color:'rgba(255,255,255,0.2)', fontWeight:600 }}>DEAD</span>}
              </div>
            )
          })}
        </div>

        <div style={{ display:'flex', gap:'10px', width:'100%', maxWidth:'340px' }}>
          <button onClick={() => { endGame(); navigate('/home') }} style={{ flex:1, height:'52px', borderRadius:'12px', background:'rgba(255,255,255,0.06)', border:'1px solid rgba(255,255,255,0.1)', cursor:'pointer', fontFamily:"'Inter',sans-serif", fontWeight:600, fontSize:'13px', color:'rgba(255,255,255,0.5)' }}>🏠 Home</button>
          <button onClick={() => window.location.reload()} style={{ flex:1, height:'52px', borderRadius:'12px', background: isMafiaWin ? '#ff2d6b' : '#39ff14', border:'none', cursor:'pointer', fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:'14px', color: isMafiaWin ? '#fff' : '#000', letterSpacing:'0.04em' }}>↺ PLAY AGAIN</button>
        </div>
      </div>
    )
  }

  return null
}
