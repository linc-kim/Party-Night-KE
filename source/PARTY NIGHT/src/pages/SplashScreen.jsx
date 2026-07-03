/**
 * Party Night — Splash Screen
 * File: src/pages/SplashScreen.jsx
 *
 * Shows for ~2.2 seconds on first launch, then transitions to Home.
 * Skipped instantly if user has visited before (sessionStorage flag).
 */

import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const SPLASH_DURATION = 2400 // ms total
const SEEN_KEY        = 'pn_splash_seen'

export default function SplashScreen() {
  const navigate = useNavigate()
  const [stage, setStage] = useState('hidden') // hidden → logo → tagline → exit

  useEffect(() => {
  // Returning visitor (same session) — skip the splash and go straight in.
  if (sessionStorage.getItem(SEEN_KEY)) {
    navigate('/home', { replace: true });
    return;
  }
  sessionStorage.setItem(SEEN_KEY, '1');

  const t1 = setTimeout(() => setStage('logo'),    100);
  const t2 = setTimeout(() => setStage('tagline'), 900);
  const t3 = setTimeout(() => setStage('exit'),    SPLASH_DURATION - 300);

  // First launch — show the full splash, then enter the app.
  const t4 = setTimeout(() => navigate('/home', { replace: true }), SPLASH_DURATION);

  return () => {
    clearTimeout(t1);
    clearTimeout(t2);
    clearTimeout(t3);
    clearTimeout(t4);
  };
}, [navigate]);
  const exiting = stage === 'exit'

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 9999,
      background: 'var(--bg-base)',
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      opacity: exiting ? 0 : 1,
      transition: 'opacity 0.3s ease',
    }}>
      <style>{`
        @keyframes logoReveal {
          0%   { opacity: 0; transform: scale(0.72) translateY(20px); }
          60%  { opacity: 1; transform: scale(1.04) translateY(-4px); }
          100% { opacity: 1; transform: scale(1)    translateY(0); }
        }
        @keyframes shimmer {
          0%,100% { filter: brightness(1); }
          50%      { filter: brightness(1.35); }
        }
        @keyframes taglineIn {
          0%   { opacity: 0; transform: translateY(10px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes dotsFlow {
          0%,100% { opacity: 0.3; transform: scale(1); }
          50%     { opacity: 1;   transform: scale(1.4); }
        }
      `}</style>

      {/* Ambient glow */}
      <div style={{
        position: 'absolute', top: '30%', left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '320px', height: '320px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(255,45,107,0.22) 0%, transparent 70%)',
        pointerEvents: 'none',
        opacity: stage === 'hidden' ? 0 : 1,
        transition: 'opacity 0.6s ease',
      }} />

      {/* Logo wordmark */}
      {stage !== 'hidden' && (
        <div style={{
          animation: 'logoReveal 0.7s cubic-bezier(0.22,1,0.36,1) both',
          marginBottom: '18px',
        }}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="240" height="80"
            viewBox="0 0 600 200"
            aria-label="Party Night"
            role="img"
            style={{ animation: 'shimmer 3s ease-in-out 1s infinite' }}
          >
            <style>{`.syne{font-family:'Syne',sans-serif;}`}</style>
            <polygon points="60,72 84,100 60,128 36,100" fill="none" stroke="#00f5d4" strokeWidth="2"/>
            <polygon points="60,82 76,100 60,118 44,100" fill="#00f5d4" opacity="0.15" stroke="#00f5d4" strokeWidth="1.5"/>
            <circle cx="60" cy="100" r="5" fill="#ff2d6b"/>
            <circle cx="60" cy="72"  r="3" fill="#ff2d6b"/>
            <circle cx="60" cy="128" r="3" fill="#ff2d6b"/>
            <circle cx="36" cy="100" r="3" fill="#ff2d6b"/>
            <circle cx="84" cy="100" r="3" fill="#ff2d6b"/>
            <text x="105" y="88"  className="syne" fontSize="64" fontWeight="800" fill="#ff2d6b" letterSpacing="-1">PARTY</text>
            <text x="105" y="155" className="syne" fontSize="64" fontWeight="800" fill="#ffffff" letterSpacing="-1">NIGHT</text>
          </svg>
        </div>
      )}

      {/* Tagline */}
      {stage === 'tagline' || stage === 'exit' ? (
        <p style={{
          fontFamily: "'Inter',sans-serif",
          fontSize: '13px', fontWeight: 500,
          color: 'rgba(255,255,255,0.35)',
          letterSpacing: '0.06em',
          textAlign: 'center',
          animation: 'taglineIn 0.45s ease both',
        }}>
          Where every night becomes a legend
        </p>
      ) : <div style={{ height: '20px' }} />}

      {/* Loading dots */}
      <div style={{
        position: 'absolute', bottom: '60px',
        display: 'flex', gap: '7px',
        opacity: stage === 'tagline' ? 1 : 0,
        transition: 'opacity 0.3s ease',
      }}>
        {['#ff2d6b', '#00f5d4', '#9b5de5'].map((color, i) => (
          <div key={color} style={{
            width: '6px', height: '6px', borderRadius: '50%',
            background: color,
            animation: `dotsFlow 1.2s ease-in-out ${i * 0.2}s infinite`,
          }} />
        ))}
      </div>
    </div>
  )
}
