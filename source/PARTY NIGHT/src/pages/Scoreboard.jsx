/**
 * Party Night — Scoreboard
 * File: src/pages/Scoreboard.jsx
 *
 * Reads leaderboard from GameContext.
 * Confetti on mount. Play Again or go home.
 */

import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { useGame } from '../context/GameContext'
import { GAME_CONFIG } from './PlayerSetup'
import { PLAY_ROUTES } from './GameSettings'

export default function Scoreboard() {
  const navigate = useNavigate()
  const { gameId, gameName, leaderboard, players, playAgain, reset } = useGame()

  const game      = GAME_CONFIG[gameId] ?? {}
  const accent    = game.accent    ?? '#ff2d6b'
  const accentRgb = game.accentRgb ?? '255,45,107'

  const winner    = leaderboard?.[0] ?? { name: 'Player', score: 0 };
const maxScore  = winner?.score ?? 1;
  const canvasRef = useRef(null)

  // ── Confetti ─────────────────────────────────────────────────────────────────
  useEffect(() => {
  const canvas = canvasRef.current;
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  canvas.width  = canvas.offsetWidth;
  canvas.height = canvas.offsetHeight;

  const COLORS = [accent, '#00f5d4', '#ffd60a', '#9b5de5', '#ffffff', '#ff6b35'];
  let particles = Array.from({ length: 90 }, () => ({
    x: Math.random() * canvas.width,
    y: -20 - Math.random() * 120,
    w: Math.random() * 6 + 4,
    h: Math.random() * 6 + 4,
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
    speed: Math.random() * 3 + 2,
    opacity: Math.random() * 0.5 + 0.5
  }));

  let animationFrameId;

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      ctx.fillStyle = p.color;
      ctx.globalAlpha = p.opacity;
      ctx.fillRect(p.x, p.y, p.w, p.h);
      
      // Update coordinates
      p.y += p.speed;
      if (p.y > canvas.height) {
        p.y = -10;
        p.x = Math.random() * canvas.width;
      }
    });
    ctx.globalAlpha = 1.0;
    animationFrameId = requestAnimationFrame(draw);
  }

  // Start loop
  draw();

  // CRITICAL: Cleanup to prevent memory leaks and unexpected background CPU utilization
  return () => {
    cancelAnimationFrame(animationFrameId);
  };
}, [accent]);
  const RANK_EMOJI   = ['🥇', '🥈', '🥉', '4️⃣', '5️⃣', '6️⃣', '7️⃣', '8️⃣']
  const RANK_COLORS  = [accent, '#c0c0c0', '#cd7f32', 'rgba(255,255,255,0.3)']

  return (
    <div style={{ height: '100%', background: 'var(--bg-base)', fontFamily: "'Inter',sans-serif", color: 'var(--text-primary)', position: 'relative', overflow: 'hidden' }}>
      <style>{`
        @keyframes crownBounce { 0%,100%{transform:translateY(0)rotate(-4deg)} 50%{transform:translateY(-7px)rotate(4deg)} }
        @keyframes nameReveal { 0%{opacity:0;transform:scale(0.88)translateY(8px)} 100%{opacity:1;transform:scale(1)translateY(0)} }
        @keyframes rowIn { 0%{opacity:0;transform:translateX(-12px)} 100%{opacity:1;transform:translateX(0)} }
      `}</style>

      <canvas ref={canvasRef} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 0 }} />

      {/* Top glow */}
      <div style={{ position: 'absolute', top: '-120px', left: '50%', transform: 'translateX(-50%)', width: '380px', height: '380px', borderRadius: '50%', background: `radial-gradient(circle, rgba(${accentRgb},0.18) 0%, transparent 65%)`, pointerEvents: 'none', zIndex: 0 }} />

      {/* Header */}
      <header style={{
        position: 'relative', zIndex: 10,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0 16px', paddingTop: 'env(safe-area-inset-top, 0px)', minHeight: '54px',
        background: 'rgba(var(--bg-base-rgb,10,10,15),0.7)', backdropFilter: 'blur(10px)',
        borderBottom: '1px solid rgba(255,255,255,0.05)',
      }}>
        <button onClick={() => { navigator.clipboard?.writeText(`${winner?.player?.name} won ${gameName ?? 'Party Night'}! 🏆`) }} style={{ width: 38, height: 38, background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-subtle)', borderRadius: '8px', cursor: 'pointer', fontSize: '15px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>📤</button>
        <span style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: '13px', color: 'rgba(255,255,255,0.7)', letterSpacing: '0.05em' }}>
          {game.icon} {game.name?.toUpperCase() ?? 'GAME OVER'}
        </span>
        <button onClick={() => { reset(); navigate('/home') }} style={{ width: 38, height: 38, background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-subtle)', borderRadius: '8px', cursor: 'pointer', fontSize: '15px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>🏠</button>
      </header>

      {/* Scroll content */}
      <div style={{ position: 'relative', zIndex: 5, padding: '0 16px 130px', maxWidth: '480px', margin: '0 auto', overflowY: 'auto' }}>

        {/* Winner podium */}
        <div style={{ textAlign: 'center', padding: '28px 0 22px' }}>
          <div style={{ fontSize: '44px', display: 'inline-block', marginBottom: '-4px', animation: 'crownBounce 2s ease-in-out infinite' }}>👑</div>
          <div style={{
            fontFamily: "'Bebas Neue',sans-serif",
            fontSize: '54px', letterSpacing: '0.04em', lineHeight: 1,
            background: `linear-gradient(135deg, #fff 40%, rgba(${accentRgb},0.8))`,
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            animation: 'nameReveal 0.6s cubic-bezier(0.34,1.2,0.64,1) 0.2s both',
          }}>
            {winner?.player?.name ?? '—'}
          </div>
          <div style={{ fontSize: '13px', color: 'rgba(255,255,255,0.35)', fontWeight: 500, marginBottom: '12px' }}>Wins the round</div>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '6px',
            padding: '8px 20px', borderRadius: '100px',
            background: `rgba(${accentRgb},0.1)`, border: `1px solid rgba(${accentRgb},0.3)`,
            fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: '15px', color: accent,
          }}>
            🏆 {winner?.score ?? 0} point{winner?.score !== 1 ? 's' : ''}
          </div>
        </div>

        {/* Stats strip */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '8px', marginBottom: '20px' }}>
          {[
            { v: leaderboard.reduce((s,r)=>s+r.done,0),    l: 'Completed', c: '#39ff14' },
            { v: leaderboard.reduce((s,r)=>s+r.skipped,0), l: 'Skipped',   c: '#ff6b35' },
            { v: players.length,                            l: 'Players',   c: accent },
          ].map(s => (
            <div key={s.l} style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', borderRadius: '12px', padding: '14px 8px', textAlign: 'center' }}>
              <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: '30px', color: s.c, lineHeight: 1 }}>{s.v}</div>
              <div style={{ fontSize: '10px', color: 'rgba(255,255,255,0.28)', marginTop: '4px', fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase' }}>{s.l}</div>
            </div>
          ))}
        </div>

        {/* Leaderboard */}
        <div style={{ fontSize: '10px', fontWeight: 600, color: 'rgba(255,255,255,0.28)', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '10px' }}>Leaderboard</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '24px' }}>
          {leaderboard.map((row, i) => {
            const pct   = maxScore > 0 ? Math.round((row.score / maxScore) * 100) : 0
            const rCol  = RANK_COLORS[Math.min(i, RANK_COLORS.length - 1)]
            const p     = row.player
            return (
              <div key={row.playerId} style={{
                display: 'flex', alignItems: 'center', gap: '12px',
                padding: '12px 14px', borderRadius: '13px',
                background: i === 0 ? `linear-gradient(135deg, rgba(${accentRgb},0.1) 0%, #12121a 60%)` : 'var(--bg-surface)',
                border: `1px solid ${i === 0 ? `rgba(${accentRgb},0.25)` : 'rgba(255,255,255,0.05)'}`,
                position: 'relative', overflow: 'hidden',
                animation: `rowIn 0.4s cubic-bezier(0.34,1.2,0.64,1) ${i * 0.08}s both`,
              }}>
                {/* Fill bar */}
                <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: `${pct}%`, background: `rgba(${accentRgb},0.05)`, borderRadius: '13px 0 0 13px', transition: 'width 0.8s ease', pointerEvents: 'none' }} />

                <span style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: '22px', color: rCol, minWidth: '28px', textAlign: 'center', flexShrink: 0 }}>
                  {RANK_EMOJI[i]}
                </span>

                <div style={{
                  width: '40px', height: '40px', borderRadius: '50%',
                  background: p?.color?.bg ?? 'var(--bg-raised)',
                  border: `2px solid ${i === 0 ? accent : 'transparent'}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: '13px',
                  color: p?.color?.text ?? '#fff', flexShrink: 0,
                }}>
                  {p?.name?.slice(0, 2).toUpperCase() ?? '??'}
                </div>

                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: '15px', color: 'var(--text-primary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {p?.name ?? 'Unknown'}
                  </div>
                  <div style={{ display: 'flex', gap: '10px', marginTop: '2px' }}>
                    <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.3)', fontWeight: 500 }}>✓ {row.done} done</span>
                    <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.3)', fontWeight: 500 }}>↩ {row.skipped} skip</span>
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '3px', flexShrink: 0 }}>
                  <span style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: '28px', color: rCol, letterSpacing: '0.03em' }}>{row.score}</span>
                  <span style={{
                    fontSize: '10px', fontWeight: 700, letterSpacing: '0.03em',
                    padding: '2px 6px', borderRadius: '4px',
                    background: i === 0 ? `rgba(${accentRgb},0.15)` : 'rgba(255,255,255,0.06)',
                    color: i === 0 ? accent : 'rgba(255,255,255,0.35)',
                  }}>{pct}%</span>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Bottom actions */}
      <div style={{
        position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 10,
        padding: '12px 16px 28px',
        background: 'linear-gradient(to top, #0a0a0f 72%, transparent)',
        maxWidth: '480px', margin: '0 auto',
      }}>
        <button
          onClick={() => { playAgain(); navigate(PLAY_ROUTES[gameId] ?? '/home') }}
          style={{
            width: '100%', height: '58px', borderRadius: '14px',
            background: accent, border: 'none', cursor: 'pointer',
            fontFamily: "'Syne',sans-serif", fontWeight: 800,
            fontSize: '16px', color: 'var(--text-primary)', letterSpacing: '0.05em',
            boxShadow: `0 4px 24px rgba(${accentRgb},0.45)`,
            marginBottom: '9px', display: 'block',
          }}
        >
          ↺ PLAY AGAIN
        </button>
        <div style={{ display: 'flex', gap: '9px' }}>
          <button onClick={() => navigate('/home')} style={{
            flex: 1, height: '48px', borderRadius: '12px',
            background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.09)',
            cursor: 'pointer', fontFamily: "'Inter',sans-serif",
            fontWeight: 600, fontSize: '13px', color: 'rgba(255,255,255,0.5)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '5px',
          }}>🎮 Change Game</button>
          <button onClick={() => { reset(); navigate('/home') }} style={{
            flex: 1, height: '48px', borderRadius: '12px',
            background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.09)',
            cursor: 'pointer', fontFamily: "'Inter',sans-serif",
            fontWeight: 600, fontSize: '13px', color: 'rgba(255,255,255,0.5)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '5px',
          }}>🏠 Home</button>
        </div>
      </div>
    </div>
  )
}
