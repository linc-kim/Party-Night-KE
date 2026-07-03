/**
 * Party Night — Unajua? Hub
 * 4 game modes inside one cultural quiz experience
 */
import { useNavigate } from 'react-router-dom'
import { useGame }     from '../context/GameContext'

const ACCENT = '#ffd60a'

const MODES = [
  {
    id:       'unajua-headsup',
    emoji:    '🇰🇪',
    name:     'Unajua?',
    tagline:  'Kenyan Heads Up',
    desc:     'Describe Kenyan celebs, places, slang & culture — your team guesses before time runs out.',
    color:    '#ffd60a',
    rgb:      '255,214,10',
    badge:    'Group · 4-20p',
    route:    '/setup/unajua-headsup',
  },
  {
    id:       'kenya50',
    emoji:    '📜',
    name:     'Kenya Quiz',
    tagline:  'Trivia about Kenya',
    desc:     'History, geography, sports, food & politics. How well do you know the country?',
    color:    '#06d6a0',
    rgb:      '6,214,160',
    badge:    '2–12p',
    route:    '/setup/kenya50',
  },
  {
    id:       'general-quiz',
    emoji:    '🌍',
    name:     'General Quiz',
    tagline:  'Universal trivia',
    desc:     'Science, geography, pop culture, history & sports — all contexts, all fun.',
    color:    '#3a86ff',
    rgb:      '58,134,255',
    badge:    '2–12p',
    route:    '/setup/general-quiz',
  },
  {
    id:       'bible-quiz',
    emoji:    '✝️',
    name:     'Bible Trivia',
    tagline:  'Old & New Testament',
    desc:     'Test your scripture knowledge — Old Testament, New Testament & general Bible questions.',
    color:    '#9b5de5',
    rgb:      '155,93,229',
    badge:    '2–12p',
    route:    '/setup/bible-quiz',
  },
]

export default function UnajuaHub() {
  const navigate = useNavigate()
  const { endGame } = useGame()

  return (
    <div style={{ height: '100%', background: 'var(--bg-base)', color: 'var(--text-primary)', fontFamily: "'Inter',sans-serif", display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <header style={{
        position: 'sticky', top: 0, zIndex: 20,
        background: 'var(--bg-overlay)', backdropFilter: 'blur(12px)',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
        display: 'flex', alignItems: 'center', padding: '0 16px',
        paddingTop: 'env(safe-area-inset-top, 0px)',
        minHeight: '54px', gap: '12px',
        flexShrink: 0,
      }}>
        <button onClick={() => navigate('/home')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(255,255,255,0.4)', fontSize: '14px', padding: '8px', minWidth: '44px', minHeight: '44px' }}>
          ←
        </button>
        <div>
          <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: '16px', color: 'var(--text-primary)', letterSpacing: '-0.01em' }}>Unajua? 🇰🇪</div>
          <div style={{ fontSize: '10px', color: 'rgba(255,255,255,0.3)', letterSpacing: '0.04em' }}>Pick your game mode</div>
        </div>
      </header>

      {/* Hero */}
      <div style={{ padding: '28px 20px 0', textAlign: 'center' }}>
        <div style={{ fontSize: '52px', marginBottom: '12px' }}>🧠</div>
        <h1 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: '28px', color: 'var(--text-primary)', marginBottom: '6px', letterSpacing: '-0.02em' }}>
          Unajua?
        </h1>
        <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.4)', lineHeight: 1.6, maxWidth: '300px', margin: '0 auto 28px' }}>
          "Do you know?" — 4 quiz formats, from Kenyan culture to scripture to world trivia.
        </p>
      </div>

      {/* Mode cards */}
      <div style={{ padding: `0 16px calc(100px + env(safe-area-inset-bottom, 0px))`, display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {MODES.map(m => (
          <button
            key={m.id}
            onClick={() => { endGame(); navigate(m.route) }}
            style={{
              display: 'flex', alignItems: 'center', gap: '16px',
              padding: '18px 16px', borderRadius: '18px',
              background: 'var(--bg-surface)',
              border: `1.5px solid rgba(${m.rgb},0.2)`,
              cursor: 'pointer', textAlign: 'left',
              WebkitTapHighlightColor: 'transparent',
              transition: 'border-color 0.2s, box-shadow 0.2s',
              boxShadow: `0 4px 24px rgba(${m.rgb},0.07)`,
            }}
          >
            {/* Icon */}
            <div style={{
              width: '52px', height: '52px', borderRadius: '14px', flexShrink: 0,
              background: `rgba(${m.rgb},0.12)`,
              border: `1.5px solid rgba(${m.rgb},0.25)`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '26px',
            }}>
              {m.emoji}
            </div>

            {/* Text */}
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: '16px', color: 'var(--text-primary)', marginBottom: '2px' }}>
                {m.name}
              </div>
              <div style={{ fontSize: '11px', fontWeight: 600, color: m.color, letterSpacing: '0.03em', marginBottom: '5px' }}>
                {m.tagline}
              </div>
              <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)', lineHeight: 1.45 }}>
                {m.desc}
              </div>
              <div style={{ marginTop: '8px', display: 'inline-block', padding: '3px 9px', background: `rgba(${m.rgb},0.1)`, border: `1px solid rgba(${m.rgb},0.2)`, borderRadius: '100px', fontSize: '10px', fontWeight: 700, color: m.color, letterSpacing: '0.04em' }}>
                {m.badge}
              </div>
            </div>

            {/* Arrow */}
            <div style={{ color: `rgba(${m.rgb},0.5)`, fontSize: '18px', flexShrink: 0 }}>→</div>
          </button>
        ))}
      </div>
    </div>
  )
}
