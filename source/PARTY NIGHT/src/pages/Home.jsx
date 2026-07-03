/**
 * Party Night — Home Screen
 * File: src/pages/Home.jsx
 *
 * Drop this into your React/Vite project.
 * Requires: react-router-dom (for <Link>), tailwind optional (uses inline styles + CSS vars)
 *
 * Fonts needed in index.html:
 * <link href="https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=Inter:wght@400;500;600&family=Bebas+Neue&display=swap" rel="stylesheet">
 */
// vite.config.js
import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import InstallBanner from '../components/InstallBanner'

// ─── SVG Logo Components ────────────────────────────────────────────────────

function LogoWordmark({ width = 240 }) {
  const scale = width / 600
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={width}
      height={200 * scale}
      viewBox="0 0 600 200"
      aria-label="Party Night"
      role="img"
    >
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Syne:wght@800&display=swap'); .syne{font-family:'Syne',sans-serif;}`}</style>
      <polygon points="60,72 84,100 60,128 36,100" fill="none" stroke="#00f5d4" strokeWidth="2"/>
      <polygon points="60,82 76,100 60,118 44,100" fill="#00f5d4" opacity="0.15" stroke="#00f5d4" strokeWidth="1.5"/>
      <circle cx="60" cy="100" r="5" fill="#ff2d6b"/>
      <circle cx="60" cy="72" r="3" fill="#ff2d6b"/>
      <circle cx="60" cy="128" r="3" fill="#ff2d6b"/>
      <circle cx="36" cy="100" r="3" fill="#ff2d6b"/>
      <circle cx="84" cy="100" r="3" fill="#ff2d6b"/>
      <text x="105" y="88" className="syne" fontSize="64" fontWeight="800" fill="#ff2d6b" letterSpacing="-1">PARTY</text>
      <text x="105" y="155" className="syne" fontSize="64" fontWeight="800" fill="#ffffff" letterSpacing="-1">NIGHT</text>
    </svg>
  )
}

function LogoHeader() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="140" height="30" viewBox="0 0 220 48" aria-label="Party Night" role="img">
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Syne:wght@800&display=swap'); .syne{font-family:'Syne',sans-serif;}`}</style>
      <polygon points="18,6 32,24 18,42 4,24" fill="none" stroke="#00f5d4" strokeWidth="1.5"/>
      <polygon points="18,13 26,24 18,35 10,24" fill="#00f5d4" opacity="0.15" stroke="#00f5d4" strokeWidth="1"/>
      <circle cx="18" cy="24" r="3.5" fill="#ff2d6b"/>
      <circle cx="18" cy="6" r="2" fill="#ff2d6b"/>
      <circle cx="18" cy="42" r="2" fill="#ff2d6b"/>
      <circle cx="4" cy="24" r="2" fill="#ff2d6b"/>
      <circle cx="32" cy="24" r="2" fill="#ff2d6b"/>
      <text x="44" y="20" className="syne" fontSize="18" fontWeight="800" fill="#ff2d6b">PARTY</text>
      <text x="44" y="40" className="syne" fontSize="18" fontWeight="800" fill="#ffffff">NIGHT</text>
    </svg>
  )
}

// ─── Particle Background ────────────────────────────────────────────────────

function ParticleField() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')

    const resize = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const COLORS = ['#ff2d6b', '#00f5d4', '#9b5de5', '#ffd60a']
    const dots = Array.from({ length: 28 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 2 + 0.5,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      vx: (Math.random() - 0.5) * 0.3,
      vy: -(Math.random() * 0.4 + 0.1),
      opacity: Math.random() * 0.5 + 0.15,
    }))

    let frame
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      dots.forEach(d => {
        ctx.beginPath()
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2)
        ctx.fillStyle = d.color
        ctx.globalAlpha = d.opacity
        ctx.fill()
        d.x += d.vx
        d.y += d.vy
        if (d.y < -4) { d.y = canvas.height + 4; d.x = Math.random() * canvas.width }
        if (d.x < -4) d.x = canvas.width + 4
        if (d.x > canvas.width + 4) d.x = -4
      })
      ctx.globalAlpha = 1
      frame = requestAnimationFrame(draw)
    }
    draw()

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute', inset: 0, width: '100%', height: '100%',
        pointerEvents: 'none', zIndex: 0,
      }}
    />
  )
}

// ─── Game Data ──────────────────────────────────────────────────────────────

const CATEGORIES = [
  {
    label: '🎭 Group & Action Games',
    games: [
      {
        id: 'charades',
        icon: '🎭',
        name: 'Charades',
        desc: 'Act it out — team guesses the word',
        intensity: 'Family',
        intensityColor: '#39ff14',
        players: '4–20',
        accent: '#00f5d4',
        route: '/setup/charades',
      },
      {
        id: 'reverse-charades',
        icon: '🔄',
        name: 'Reverse Charades',
        desc: 'Whole group acts — one person guesses',
        intensity: 'Family',
        intensityColor: '#39ff14',
        players: '4–20',
        accent: '#00f5d4',
        route: '/setup/reverse-charades',
      },
      {
        id: 'kenya50-team',
        icon: '🇰🇪',
        name: 'Kenya at 50',
        desc: 'Team word race — describe Kenyan slang & culture before the 50s clock runs out',
        intensity: 'Family',
        intensityColor: '#39ff14',
        players: '2+ teams',
        accent: '#ffd60a',
        route: '/play/kenya50-team',
      },
      {
        id: 'unajua',
        icon: '🧠',
        name: 'Unajua?',
        desc: 'Kenyan culture heads up · Kenya Quiz · General Trivia · Bible — 4 games in one hub',
        intensity: 'Family',
        intensityColor: '#39ff14',
        players: '2+',
        accent: '#ffd60a',
        route: '/unajua',
      },
      {
        id: 'mafia',
        icon: '🕵️',
        name: 'Mafia',
        desc: 'Social deduction — find the killers',
        intensity: 'Moderate',
        intensityColor: '#ffd60a',
        players: '5–15',
        accent: '#9b5de5',
        route: '/setup/mafia',
      },
      {
        id: 'impostor',
        icon: '🕵️',
        name: 'Impostor',
        desc: 'Everyone gets the same word — except the Impostor. Give clues, spot the fake, vote them out.',
        intensity: 'Moderate',
        intensityColor: '#ffd60a',
        players: '3–10',
        accent: '#9b5de5',
        route: '/setup/impostor',
      },
    ],
  },
  {
    label: '🃏 Party Pack',
    games: [
      {
        id: '5-second-rule',
        icon: '⏱️',
        name: '5 Second Rule',
        desc: 'Name 3 things in 5 seconds — sounds easy until the clock starts ticking!',
        intensity: 'Family',
        intensityColor: '#39ff14',
        players: '2–20',
        accent: '#ffd60a',
        route: '/setup/5-second-rule',
      },
      {
        id: 'truth-dare',
        icon: '🫦',
        name: 'Truth or Dare',
        desc: 'The classic — confess or perform',
        intensity: 'Moderate',
        intensityColor: '#ffd60a',
        players: '2–20',
        accent: '#f72585',
        route: '/setup/truth-dare',
      },
      {
        id: 'wyr',
        icon: '⚡',
        name: 'Would You Rather',
        desc: 'Two options — no right answers',
        intensity: 'Moderate',
        intensityColor: '#ffd60a',
        players: '2+',
        accent: '#9b5de5',
        route: '/setup/wyr',
      },
      {
        id: 'nhie',
        icon: '🤫',
        name: 'Never Have I Ever',
        desc: 'Put a finger down if you have...',
        intensity: 'Moderate',
        intensityColor: '#ffd60a',
        players: '3–20',
        accent: '#3a86ff',
        route: '/setup/nhie',
      },
      {
        id: 'do-drink',
        icon: '🍺',
        name: 'Do or Drink',
        desc: 'Do the dare — or take a sip',
        intensity: 'Spicy',
        intensityColor: '#ff6b35',
        players: '2–20',
        accent: '#ff6b35',
        route: '/setup/do-drink',
      },
      {
        id: 'dare-dare',
        icon: '🔥',
        name: 'Dare or Dare',
        desc: 'No mercy. No truth. Adults only 🔞',
        intensity: '18+',
        intensityColor: '#ff2d6b',
        players: '2–20',
        accent: '#ff2d6b',
        route: '/setup/dare-dare',
        adult: true,
      },
      {
        id: 'naughty',
        icon: '😏',
        name: 'Naughty Naughty',
        desc: 'Do or drink, with a safe word — adults only, no judgement',
        intensity: '18+',
        intensityColor: '#ff2d6b',
        players: '2–12',
        accent: '#ff2d6b',
        route: '/setup/naughty',
        adult: true,
      },
    ],
  },
]

// ─── Game Card ──────────────────────────────────────────────────────────────

function GameCard({ game, onClick }) {
  const [pressed, setPressed] = useState(false)

  return (
    <button
      onPointerDown={() => setPressed(true)}
      onPointerUp={() => { setPressed(false); onClick() }}
      onPointerLeave={() => setPressed(false)}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        width: '100%',
        background: 'var(--bg-surface)',
        border: `1px solid ${game.accent}30`,
        borderLeft: `3px solid ${game.accent}`,
        borderRadius: '12px',
        padding: '14px 14px 12px',
        cursor: 'pointer',
        textAlign: 'left',
        transform: pressed ? 'scale(0.97)' : 'scale(1)',
        transition: 'transform 0.15s ease, border-color 0.2s ease, box-shadow 0.2s ease',
        boxShadow: pressed ? `0 0 16px ${game.accent}30` : 'none',
        position: 'relative',
        overflow: 'hidden',
        WebkitTapHighlightColor: 'transparent',
        minHeight: '100px',
      }}
    >
      {/* Adult badge */}
      {game.adult && (
        <span style={{
          position: 'absolute', top: 8, right: 8,
          fontSize: '10px', fontFamily: "'Inter', sans-serif", fontWeight: 600,
          background: '#ff2d6b22', color: '#ff2d6b',
          border: '1px solid #ff2d6b44',
          borderRadius: '4px', padding: '2px 5px', letterSpacing: '0.03em',
        }}>
          🔞 18+
        </span>
      )}

      {/* Glow effect for adult card */}
      {game.adult && (
        <div style={{
          position: 'absolute', inset: 0,
          background: `radial-gradient(circle at 80% 50%, ${game.accent}08 0%, transparent 70%)`,
          pointerEvents: 'none',
          animation: 'pulseGlow 2s ease-in-out infinite',
        }} />
      )}

      <div style={{ fontSize: '24px', marginBottom: '8px', lineHeight: 1 }}>{game.icon}</div>

      <div style={{
        fontFamily: "'Syne', sans-serif", fontWeight: 800,
        fontSize: '15px', color: 'var(--text-primary)', lineHeight: 1.2, marginBottom: '4px',
        letterSpacing: '-0.01em',
      }}>
        {game.name}
      </div>

      <div style={{
        fontFamily: "'Inter', sans-serif", fontWeight: 400,
        fontSize: '11.5px', color: 'rgba(255,255,255,0.5)',
        lineHeight: 1.4, marginBottom: '10px', flex: 1,
      }}>
        {game.desc}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          <span style={{
            width: '6px', height: '6px', borderRadius: '50%',
            background: game.intensityColor, display: 'inline-block', flexShrink: 0,
          }} />
          <span style={{
            fontFamily: "'Inter', sans-serif", fontWeight: 500,
            fontSize: '10px', color: 'rgba(255,255,255,0.45)', letterSpacing: '0.02em',
          }}>
            {game.intensity} · {game.players}{/^[\d–-]+$/.test(game.players) ? 'p' : ''}
          </span>
        </div>
        <span style={{
          fontFamily: "'Bebas Neue', sans-serif",
          fontSize: '13px', color: game.accent, letterSpacing: '0.05em',
        }}>
          PLAY →
        </span>
      </div>
    </button>
  )
}

// ─── Category Divider ────────────────────────────────────────────────────────

function CategoryDivider({ label }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: '12px',
      margin: '24px 0 14px',
    }}>
      <div style={{ flex: 1, height: '1px', background: 'rgba(255,255,255,0.08)' }} />
      <span style={{
        fontFamily: "'Inter', sans-serif", fontWeight: 600,
        fontSize: '11px', color: 'rgba(255,255,255,0.35)',
        textTransform: 'uppercase', letterSpacing: '0.12em', whiteSpace: 'nowrap',
      }}>
        {label}
      </span>
      <div style={{ flex: 1, height: '1px', background: 'rgba(255,255,255,0.08)' }} />
    </div>
  )
}

// ─── Bottom Nav ──────────────────────────────────────────────────────────────

// ─── Install Drawer ───────────────────────────────────────────────────────────
function BottomNav({ active, navigate, onInstall }) {
  const tabs = [
    { key: 'home',     icon: '🏠', label: 'Home' },
    { key: 'games',    icon: '🎮', label: 'Games' },
    { key: 'install',  icon: '📲', label: 'Install' },
    { key: 'settings', icon: '⚙️', label: 'Settings' },
  ]
  function handleTab(key) {
    if (key === 'home')     window.scrollTo({ top: 0, behavior: 'smooth' })
    else if (key === 'games')    document.getElementById('games-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    else if (key === 'install')  onInstall?.()
    else if (key === 'settings') navigate('/settings')
  }
  return (
    <nav style={{
      position: 'fixed', bottom: 0, left: 0, right: 0,
      background: 'var(--nav-bg,rgba(10,10,15,0.92))',
      backdropFilter: 'blur(12px)',
      borderTop: '1px solid rgba(255,255,255,0.06)',
      display: 'flex', justifyContent: 'space-around', alignItems: 'center',
      height: '60px', paddingBottom: 'env(safe-area-inset-bottom)', zIndex: 100,
    }}>
      {tabs.map(t => (
        <button key={t.key} onClick={() => handleTab(t.key)} style={{
          display: 'flex', flexDirection: 'column', alignItems: 'center',
          gap: '3px', background: 'none', border: 'none', cursor: 'pointer',
          padding: '8px 14px', minWidth: '56px', minHeight: '48px',
          WebkitTapHighlightColor: 'transparent',
        }}>
          <span style={{ fontSize: '17px', lineHeight: 1 }}>{t.icon}</span>
          <span style={{
            fontFamily: "'Inter', sans-serif", fontWeight: 500, fontSize: '9px',
            color: t.key === active ? '#ff2d6b' : 'var(--text-muted)', letterSpacing: '0.03em',
          }}>{t.label}</span>
        </button>
      ))}
    </nav>
  )
}

function InstallDrawer({ onClose }) {
  const [tab, setTab] = useState('android')
  const steps = {
    android: [
      { icon: '🌐', text: 'Open Party Night in Chrome on your Android phone' },
      { icon: '⋮',  text: 'Tap the 3-dot menu (⋮) in the top-right corner' },
      { icon: '📲', text: 'Tap "Add to Home screen"' },
      { icon: '✏️', text: 'Name it "Party Night" then tap Add' },
      { icon: '🎉', text: 'Party Night icon appears on your home screen — play offline anytime!' },
    ],
    iphone: [
      { icon: '🌐', text: 'Open Party Night in Safari on your iPhone (must be Safari)' },
      { icon: '📤', text: 'Tap the Share button (□↑) at the bottom of Safari' },
      { icon: '📲', text: 'Scroll down and tap "Add to Home Screen"' },
      { icon: '✏️', text: 'Name it "Party Night" then tap Add in the top right' },
      { icon: '🎉', text: 'Party Night appears on your home screen like a real app!' },
    ],
  }
  return (
    <div style={{ position:'fixed', inset:0, zIndex:200, display:'flex', flexDirection:'column', justifyContent:'flex-end' }} onClick={onClose}>
      <div onClick={e => e.stopPropagation()} style={{
        background:'var(--bg-surface)', borderRadius:'24px 24px 0 0',
        padding:'20px 20px 40px', maxHeight:'85vh', overflowY:'auto',
        WebkitOverflowScrolling:'touch', overscrollBehaviorY:'contain', touchAction:'pan-y',
        boxShadow:'0 -8px 40px rgba(0,0,0,0.5)', animation:'slideUp 0.3s ease both',
      }}>
        {/* Handle */}
        <div style={{ width:'40px', height:'4px', borderRadius:'2px', background:'rgba(255,255,255,0.12)', margin:'0 auto 20px' }}/>

        <h2 style={{ fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:'20px', color:'var(--text-primary)', marginBottom:'6px', textAlign:'center' }}>
          📲 Add to Home Screen
        </h2>
        <p style={{ fontSize:'12px', color:'var(--text-secondary)', textAlign:'center', marginBottom:'20px' }}>
          Play Party Night like a real app — no app store needed!
        </p>

        {/* OS toggle */}
        <div style={{ display:'flex', gap:'8px', marginBottom:'20px' }}>
          {[{ key:'android', label:'🤖 Android (Chrome)', color:'#3a86ff' }, { key:'iphone', label:'🍎 iPhone (Safari)', color:'#9b5de5' }].map(os => (
            <button key={os.key} onClick={() => setTab(os.key)} style={{
              flex:1, padding:'10px 8px', borderRadius:'12px', cursor:'pointer',
              background: tab === os.key ? `rgba(${os.key==='android'?'58,134,255':'155,93,229'},0.15)` : 'rgba(255,255,255,0.04)',
              border:`1.5px solid ${tab === os.key ? os.color : 'rgba(255,255,255,0.08)'}`,
              fontFamily:"'Syne',sans-serif", fontWeight:700, fontSize:'12px',
              color: tab === os.key ? os.color : 'var(--text-secondary)',
              WebkitTapHighlightColor:'transparent',
            }}>{os.label}</button>
          ))}
        </div>

        {/* Steps */}
        <div style={{ display:'flex', flexDirection:'column', gap:'10px', marginBottom:'20px' }}>
          {steps[tab].map((s, i) => (
            <div key={i} style={{ display:'flex', alignItems:'flex-start', gap:'14px', padding:'12px 14px', borderRadius:'12px', background:'var(--bg-raised)' }}>
              <div style={{ width:'32px', height:'32px', borderRadius:'8px', background:'rgba(255,255,255,0.06)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'17px', flexShrink:0 }}>
                {s.icon}
              </div>
              <div>
                <div style={{ fontSize:'10px', fontWeight:700, color:'var(--text-muted)', letterSpacing:'0.08em', marginBottom:'3px' }}>STEP {i+1}</div>
                <div style={{ fontSize:'13px', color:'var(--text-primary)', lineHeight:1.45 }}>{s.text}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Tip */}
        <div style={{ padding:'12px 14px', borderRadius:'12px', background:'rgba(57,255,20,0.06)', border:'1px solid rgba(57,255,20,0.15)' }}>
          <div style={{ fontSize:'12px', color:'#39ff14', lineHeight:1.5 }}>
            ✅ Works offline · No account needed · Free forever · Updates automatically
          </div>
        </div>

        <button onClick={onClose} style={{ width:'100%', marginTop:'16px', height:'52px', borderRadius:'14px', background:'rgba(255,255,255,0.06)', border:'1px solid rgba(255,255,255,0.1)', cursor:'pointer', fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:'14px', color:'var(--text-secondary)' }}>
          Close
        </button>
      </div>
    </div>
  )
}

// ─── Home Screen ─────────────────────────────────────────────────────────────

export default function Home() {
  const navigate = useNavigate()
  const [logoVisible, setLogoVisible] = useState(false)
  const [showInstall, setShowInstall]  = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setLogoVisible(true), 80)
    return () => clearTimeout(t)
  }, [])

  const handlePlay = (game) => {
    navigate(game.route)
  }

  return (
    <div style={{
      height: '100%',
      background: 'var(--bg-base)',
      position: 'relative',
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden',
    }}>
      {/* CSS for animations */}
      <style>{`
        @keyframes logoReveal {
          0%   { opacity: 0; transform: scale(0.92) translateY(8px); }
          60%  { opacity: 1; transform: scale(1.02) translateY(-2px); }
          100% { opacity: 1; transform: scale(1) translateY(0); }
        }
        @keyframes shimmer {
          0%   { filter: brightness(1); }
          50%  { filter: brightness(1.25); }
          100% { filter: brightness(1); }
        }
        @keyframes pulseGlow {
          0%, 100% { opacity: 0.6; }
          50%       { opacity: 1; }
        }
        @keyframes taglineFade {
          0%   { opacity: 0; transform: translateY(6px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .logo-animated {
          animation: logoReveal 0.65s cubic-bezier(0.22, 1, 0.36, 1) forwards,
                     shimmer 4s ease-in-out 1.2s infinite;
        }
        .tagline-animated {
          opacity: 0;
          animation: taglineFade 0.5s ease-out 0.5s forwards;
        }
      `}</style>

      {/* Particle field */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
        <ParticleField />
      </div>

      {/* Top Nav */}
      <header style={{
        position: 'sticky', top: 0, zIndex: 50,
        background: 'rgba(var(--bg-base-rgb,10,10,15),0.85)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        borderBottom: '1px solid rgba(255,45,107,0.15)',
        padding: '0 20px',
        height: '52px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        paddingTop: 'env(safe-area-inset-top)',
      }}>
        <LogoHeader />
        <button
          onClick={() => navigate('/settings')}
          style={{
          background: 'none', border: 'none', cursor: 'pointer',
          fontSize: '20px', color: 'rgba(255,255,255,0.5)',
          padding: '8px', minWidth: '48px', minHeight: '48px',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          WebkitTapHighlightColor: 'transparent',
        }}
          aria-label="Settings"
        >
          ⚙️
        </button>
      </header>

      {/* Scrollable content */}
      <main style={{
        position: 'relative', zIndex: 1,
        flex: 1,
        overflowY: 'auto',
        WebkitOverflowScrolling: 'touch',
        overscrollBehaviorY: 'contain',
        touchAction: 'pan-y',
        padding: '32px 16px calc(80px + env(safe-area-inset-bottom, 0px))',
        maxWidth: '480px', margin: '0 auto',
        width: '100%',
      }}>
        {/* Hero wordmark */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '8px' }}>
          <div className={logoVisible ? 'logo-animated' : ''} style={{ opacity: 0 }}>
            <LogoWordmark width={220} />
          </div>
          <p className="tagline-animated" style={{
            fontFamily: "'Inter', sans-serif", fontWeight: 400,
            fontSize: '13px', color: 'rgba(255,255,255,0.35)',
            letterSpacing: '0.04em', textAlign: 'center',
            marginTop: '-4px',
          }}>
            Where every night becomes a legend
          </p>
        </div>

        {/* Quick-start CTA */}
        <div style={{
          background: 'linear-gradient(135deg, #ff2d6b18 0%, #9b5de518 100%)',
          border: '1px solid #ff2d6b30',
          borderRadius: '12px',
          padding: '14px 16px',
          marginTop: '20px',
          marginBottom: '4px',
          display: 'flex', alignItems: 'center', gap: '12px',
        }}>
          <span style={{ fontSize: '28px', flexShrink: 0 }}>🎉</span>
          <div>
            <div style={{
              fontFamily: "'Syne', sans-serif", fontWeight: 700,
              fontSize: '13px', color: 'var(--text-primary)', marginBottom: '2px',
            }}>
              13 games · One phone · Zero setup
            </div>
            <div style={{
              fontFamily: "'Inter', sans-serif", fontSize: '11px',
              color: 'rgba(255,255,255,0.4)',
            }}>
              No accounts · No internet required to play · 100% free
            </div>
          </div>
        </div>

        {/* Game categories */}
        <div id="games-section" />
        {CATEGORIES.map((cat) => (
          <div key={cat.label}>
            <CategoryDivider label={cat.label} />
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
              gap: '10px',
            }}>
              {cat.games.map(game => (
                <GameCard
                  key={game.id}
                  game={game}
                  onClick={() => handlePlay(game)}
                />
              ))}
            </div>
          </div>
        ))}

        {/* Footer note */}
        <p style={{
          fontFamily: "'Inter', sans-serif", fontSize: '10.5px',
          color: 'rgba(255,255,255,0.2)', textAlign: 'center',
          marginTop: '28px', letterSpacing: '0.03em',
        }}>
          No data collected · Offline-ready PWA · Made for Kenya 🇰🇪
        </p>
      </main> 

      {/* Render bottom navigation */}
      <BottomNav active="home" navigate={navigate} onInstall={() => setShowInstall(true)} />

      {/* "Add to home screen" prompt */}
      <InstallBanner />

      {/* Install instructions drawer */}
      {showInstall && <InstallDrawer onClose={() => setShowInstall(false)} />}
    </div>
  )
}