// ============================================================
// GameSettings.jsx
// File: src/pages/GameSettings.jsx
// ============================================================

import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useGame } from '../context/GameContext'
import { GAME_CONFIG } from './PlayerSetup'
import { buildDeck as buildTD }   from '../data/cards-truth-dare'
import { buildDeck as buildWYR }  from '../data/cards-wyr'
import { buildDeck as buildNHIE } from '../data/cards-nhie'
import { buildDeck as buildDD }   from '../data/cards-do-drink'
import { buildDeck as buildDOD }  from '../data/cards-dare-dare'
import { buildDeck as buildK50 }  from '../data/cards-kenya50'
import { buildDeck as buildCH, DECK_LABELS, KENYAN_CATEGORIES } from '../data/cards-charades'

const DECK_BUILDERS = {
  'truth-dare': s => buildTD(s.intensity?.split(' ')[0].toLowerCase() ?? 'medium'),
  'wyr':        s => buildWYR(s.intensity?.split(' ')[0].toLowerCase() ?? 'medium'),
  'nhie':       s => buildNHIE(s.intensity?.split(' ')[0].toLowerCase() ?? 'medium'),
  'do-drink':   s => buildDD(s.intensity?.split(' ')[0].toLowerCase() ?? 'medium'),
  'dare-dare':  s => buildDOD(s.intensity_tier ?? 'hot'),
  'unajua-headsup': s => buildCH('kenyan', s.category !== 'All Categories' ? s.category : null),
  'general-quiz': _s => [],   // QuizPlay handles its own deck loading
  'bible-quiz':   _s => [],   // QuizPlay handles its own deck loading
  '5-second-rule':  _s => [],   // FiveSecondPlay loads its own deck
  'impostor':       _s => [],   // ImpostorPlay loads its own deck
  'charades':   s => buildCH(s.deck ?? 'kenyan'),
  'reverse-charades': s => buildCH(s.deck ?? 'kenyan'),
}

export const PLAY_ROUTES = {
  'truth-dare':       '/play/truth-dare',
  'wyr':              '/play/wyr',
  'nhie':             '/play/nhie',
  'do-drink':         '/play/do-drink',
  'dare-dare':        '/play/dare-dare',
  'kenya50':          '/play/kenya50',
  'charades':         '/play/charades',
  'reverse-charades': '/play/reverse-charades',
  'unajua-headsup':   '/play/unajua-headsup',
  'general-quiz':     '/play/general-quiz',
  'bible-quiz':       '/play/bible-quiz',
  'mafia':            '/play/mafia',
  '5-second-rule':    '/play/5-second-rule',
  'naughty':          '/play/naughty',
  'impostor':         '/play/impostor',
}

function Toggle({ value, onChange, accent }) {
  return (
    <label style={{ position: 'relative', width: '46px', height: '26px', cursor: 'pointer', flexShrink: 0 }}>
      <input
        type="checkbox" checked={value}
        onChange={e => onChange(e.target.checked)}
        style={{ opacity: 0, position: 'absolute', width: 0, height: 0 }}
      />
      <div style={{
        position: 'absolute', inset: 0, borderRadius: '13px',
        background: value ? accent : 'rgba(255,255,255,0.1)',
        border: `1px solid ${value ? accent : 'rgba(255,255,255,0.12)'}`,
        transition: 'all 0.22s',
      }} />
      <div style={{
        position: 'absolute', top: '3px',
        left: value ? '23px' : '3px',
        width: '18px', height: '18px',
        background: '#fff', borderRadius: '50%',
        transition: 'left 0.22s cubic-bezier(0.34,1.56,0.64,1)',
        pointerEvents: 'none',
      }} />
    </label>
  )
}

function SettingRow({ label, sub, children }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '14px 16px', background: 'var(--bg-surface)',
      border: '1px solid var(--border-subtle)', borderRadius: '12px',
      marginBottom: '8px', gap: '12px',
    }}>
      <div>
        <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: '14px', color: 'var(--text-primary)' }}>{label}</div>
        {sub && <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.3)', marginTop: '2px' }}>{sub}</div>}
      </div>
      {children}
    </div>
  )
}

function Stepper({ value, onChange, min, max, step = 1 }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '10px', overflow: 'hidden' }}>
      <button onClick={() => onChange(Math.max(min, value - step))} disabled={value <= min}
        style={{ width: 36, height: 36, background: 'none', border: 'none', color: 'rgba(255,255,255,0.6)', fontSize: 18, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>−</button>
      <div style={{ minWidth: 32, textAlign: 'center', fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: 16, color: 'var(--text-primary)', borderLeft: '1px solid rgba(255,255,255,0.08)', borderRight: '1px solid rgba(255,255,255,0.08)', lineHeight: '36px' }}>{value}</div>
      <button onClick={() => onChange(Math.min(max, value + step))} disabled={value >= max}
        style={{ width: 36, height: 36, background: 'none', border: 'none', color: 'rgba(255,255,255,0.6)', fontSize: 18, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>+</button>
    </div>
  )
}

export default function GameSettings() {
  const { gameId }  = useParams()
  const navigate    = useNavigate()
  const { players, setSettings, setDeck, startGame, setGame } = useGame()

  const game   = GAME_CONFIG[gameId]
  const accent = game?.accent ?? '#ff2d6b'

  // Kenya50 uses label-style category options ('Mixed 🎲', 'History', ...)
  // while Impostor / 5-Second-Rule / Quiz games use lowercase value-style
  // options ('mixed', 'kenya', ...). Initialize per-game so the <select>
  // always has a matching <option>, otherwise React renders a blank select.
  const defaultCategory = gameId === 'kenya50' ? 'Mixed 🎲' : gameId === 'unajua-headsup' ? 'All Categories' : 'mixed'

  const [cfg, setCfg] = useState({
    intensity:  'Medium 🟡',
    timer:      '60s',
    rounds:     3,
    questions:  10,
    lives:      5,
    drinking:   false,
    voting:     true,
    sober:      false,
    narrator:   true,
    deck:       'Kenyan Edition 🇰🇪',
    category:   defaultCategory,
    difficulty: 'Random Mix',
    discussion: 5,
    safeword:   'PINEAPPLE',
    intensity_tier: 'hot',
    impostors:      1,
    clueSeconds:    12,
    discussSeconds: 90,
    roundSeconds:   5,
    helpMode:       'hint',
  })

  const set = (k, v) => setCfg(p => ({ ...p, [k]: v }))

  function handleStart() {
    // IMPORTANT: setGame's reducer resets settings to {} as part of starting
    // a fresh session for the chosen game. setSettings must run AFTER setGame,
    // never before — otherwise every setting the player just chose (timer
    // lengths, categories, difficulty, etc.) gets wiped out before gameplay
    // ever reads it, and every game silently falls back to its hardcoded
    // defaults regardless of what was picked here.
    setGame(gameId, game?.name)
    setSettings(cfg)
    const builder = DECK_BUILDERS[gameId]
    if (builder) setDeck(builder(cfg))
    startGame()
    navigate(PLAY_ROUTES[gameId] ?? '/')
  }

  const SELECT_STYLE = {
    background: 'rgba(255,255,255,0.07)', border: '1px solid var(--border-mid)',
    borderRadius: '8px', padding: '6px 10px', color: 'var(--text-primary)',
    fontFamily: "'Inter',sans-serif", fontSize: '13px', outline: 'none', cursor: 'pointer',
  }

  return (
    <div style={{ height: '100%', background: 'var(--bg-base)', fontFamily: "'Inter',sans-serif", color: 'var(--text-primary)', display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <header style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0 16px',
        paddingTop: 'env(safe-area-inset-top, 0px)',
        minHeight: '54px',
        background: 'var(--bg-overlay)', backdropFilter: 'blur(10px)',
        borderBottom: '1px solid rgba(255,255,255,0.05)',
        position: 'sticky', top: 0, zIndex: 40,
        flexShrink: 0,
      }}>
        <button onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(255,255,255,0.45)', fontSize: '13px', fontWeight: 500, padding: '8px', minWidth: '48px', minHeight: '48px' }}>← Back</button>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: '13px', color: 'rgba(255,255,255,0.7)', letterSpacing: '0.03em' }}>
            {game?.icon} {game?.name?.toUpperCase()}
          </div>
          <div style={{ fontSize: '10px', color: 'rgba(255,255,255,0.28)' }}>Step 2 of 2 — Settings</div>
        </div>
        <button onClick={() => navigate('/home')} style={{ width: 38, height: 38, background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border-subtle)', borderRadius: '8px', cursor: 'pointer', fontSize: '15px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>🏠</button>
      </header>

      <main style={{ flex: 1, overflowY: 'auto', padding: '24px 18px 120px', maxWidth: '480px', margin: '0 auto', width: '100%' }}>
        {/* Players pill row */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '24px' }}>
          {players.map(p => (
            <span key={p.id} style={{
              display: 'inline-flex', alignItems: 'center', gap: '5px',
              padding: '4px 10px', borderRadius: '100px',
              background: p.color?.bg, border: `1px solid ${p.color?.border}`,
              color: p.color?.text, fontSize: '12px', fontWeight: 600,
            }}>{p.name}</span>
          ))}
        </div>

        {/* Settings — shown conditionally per game */}
        <div style={{ fontSize: '10px', fontWeight: 600, color: 'rgba(255,255,255,0.28)', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '10px' }}>Game settings</div>

        {/* Intensity (prompt games) */}
        {['truth-dare','wyr','nhie','do-drink'].includes(gameId) && (
          <SettingRow label="Intensity" sub="How spicy are the cards?">
            <select style={SELECT_STYLE} value={cfg.intensity} onChange={e => set('intensity', e.target.value)}>
              {['Tame 🟢','Medium 🟡','Spicy 🔴'].map(o => <option key={o}>{o}</option>)}
            </select>
          </SettingRow>
        )}

        {/* Dare or Dare intensity tiles */}
        {gameId === 'dare-dare' && (
          <>
            <div style={{ fontSize: '10px', fontWeight: 600, color: 'rgba(255,255,255,0.28)', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '10px' }}>Intensity level</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '8px', marginBottom: '16px' }}>
              {[{id:'hot',e:'🌶️',n:'Hot',s:'Flirty & fun'},{id:'scorching',e:'🔥',n:'Scorching',s:'Bold & daring'},{id:'inferno',e:'💀',n:'Inferno',s:'No limits'}].map(t => (
                <button key={t.id} onClick={() => set('intensity_tier', t.id)} style={{
                  padding: '14px 8px', borderRadius: '12px', cursor: 'pointer', textAlign: 'center',
                  background: cfg.intensity_tier === t.id ? `rgba(${accent.slice(1).match(/.{2}/g).map(h=>parseInt(h,16)).join(',')},0.1)` : 'var(--bg-surface)',
                  border: `1.5px solid ${cfg.intensity_tier === t.id ? accent : 'rgba(255,255,255,0.08)'}`,
                  transition: 'all 0.18s',
                }}>
                  <div style={{ fontSize: '22px', marginBottom: '6px' }}>{t.e}</div>
                  <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: '13px', color: cfg.intensity_tier === t.id ? accent : '#fff' }}>{t.n}</div>
                  <div style={{ fontSize: '10px', color: 'rgba(255,255,255,0.3)', marginTop: '2px' }}>{t.s}</div>
                </button>
              ))}
            </div>
            <SettingRow label="Safe word" sub="Say it anytime to skip — no penalty">
              <input value={cfg.safeword} onChange={e => set('safeword', e.target.value.toUpperCase())}
                style={{ ...SELECT_STYLE, fontFamily: "'Syne',sans-serif", fontWeight: 800, letterSpacing: '0.06em', textTransform: 'uppercase', width: '120px', textAlign: 'center' }}
              />
            </SettingRow>
          </>
        )}

        {/* Timer (charades) */}
        {['charades','reverse-charades'].includes(gameId) && (
          <>
            <SettingRow label="Word deck" sub="Which category of words?">
              <select style={SELECT_STYLE} value={cfg.deck} onChange={e => set('deck', e.target.value)}>
                {Object.values(DECK_LABELS).map(o=><option key={o}>{o}</option>)}
              </select>
            </SettingRow>
            <SettingRow label="Timer" sub="Seconds per turn">
              <select style={SELECT_STYLE} value={cfg.timer} onChange={e => set('timer', e.target.value)}>
                {['30s','45s','60s','90s','120s'].map(o=><option key={o}>{o}</option>)}
              </select>
            </SettingRow>
            <SettingRow label="Rounds per team" sub="">
              <Stepper value={cfg.rounds} onChange={v=>set('rounds',v)} min={1} max={10} />
            </SettingRow>
          </>
        )}

        {/* Unajua Heads Up */}
        {gameId === 'unajua-headsup' && (
          <>
            <SettingRow label="Word category" sub="Focus on a specific theme, or mix it all up">
              <select style={SELECT_STYLE} value={cfg.category} onChange={e => set('category', e.target.value)}>
                <option>All Categories</option>
                {KENYAN_CATEGORIES.map(c => <option key={c}>{c}</option>)}
              </select>
            </SettingRow>
            <SettingRow label="Timer" sub="Seconds per turn">
              <select style={SELECT_STYLE} value={cfg.timer} onChange={e => set('timer', e.target.value)}>
                {['30s','45s','60s','90s','120s'].map(o=><option key={o}>{o}</option>)}
              </select>
            </SettingRow>
            <SettingRow label="Rounds per team" sub="">
              <Stepper value={cfg.rounds} onChange={v=>set('rounds',v)} min={1} max={10} />
            </SettingRow>
          </>
        )}

        {/* Kenya50 */}
        {gameId === 'kenya50' && (
          <>
            <SettingRow label="Category" sub="Which topic to focus on?">
              <select style={SELECT_STYLE} value={cfg.category} onChange={e=>set('category',e.target.value)}>
                {['Mixed 🎲','History','Geography','Pop Culture','Sports','Food & Culture','Politics'].map(o=><option key={o}>{o}</option>)}
              </select>
            </SettingRow>
            <SettingRow label="Difficulty" sub="Easy = 1pt · Hard = 3pts">
              <select style={SELECT_STYLE} value={cfg.difficulty} onChange={e=>set('difficulty',e.target.value)}>
                {['Easy','Medium','Hard','Random Mix'].map(o=><option key={o}>{o}</option>)}
              </select>
            </SettingRow>
            <SettingRow label="Questions per player" sub="">
              <Stepper value={cfg.questions} onChange={v=>set('questions',v)} min={3} max={20} />
            </SettingRow>
            <SettingRow label="30s timer" sub="Time limit per question">
              <Toggle value={cfg.timer !== false} onChange={v=>set('timer',v)} accent={accent} />
            </SettingRow>
          </>
        )}

        {/* NHIE lives */}
        {gameId === 'nhie' && (
          <SettingRow label="Fingers (lives)" sub="Per player">
            <Stepper value={cfg.lives} onChange={v=>set('lives',v)} min={3} max={10} />
          </SettingRow>
        )}

        {/* Mafia */}
        {gameId === 'mafia' && (
          <>
            <SettingRow label="Discussion time" sub="Minutes per day phase">
              <Stepper value={cfg.discussion} onChange={v=>set('discussion',v)} min={2} max={10} />
            </SettingRow>
            <SettingRow label="Narrator prompts" sub="Show narration text on screen">
              <Toggle value={cfg.narrator} onChange={v=>set('narrator',v)} accent={accent} />
            </SettingRow>
          </>
        )}

        {gameId === '5-second-rule' && (
          <>
            <SettingRow label="Rounds" sub={`${cfg.rounds ?? players.length * 3} rounds total`}>
              <Stepper value={cfg.rounds ?? players.length * 3} onChange={v=>set('rounds',v)} min={players.length} max={players.length * 6} step={players.length} />
            </SettingRow>
            <SettingRow label="Category" sub="Question pack">
              <select style={SELECT_STYLE} value={cfg.category ?? 'mixed'} onChange={e=>set('category',e.target.value)}>
                {['mixed','ellen_classics','kenya','funny_odd','party','everyday','food','animals','celebs','sports','pop_culture','rapid_fire','home','this_or_that'].map(c=>(
                  <option key={c} value={c}>{c==='mixed' ? '🎲 Mixed (All)' : c.replace(/_/g,' ').replace(/\b\w/g,l=>l.toUpperCase())}</option>
                ))}
              </select>
            </SettingRow>
            <SettingRow label="Seconds per round" sub="How long players get to answer">
              <Stepper value={cfg.roundSeconds ?? 5} onChange={v=>set('roundSeconds',v)} min={3} max={45} />
            </SettingRow>
          </>
        )}

        {/* Impostor */}
        {gameId === 'impostor' && (
          <>
            <SettingRow label="Number of Impostors" sub="How many players get the fake word">
              <Stepper value={cfg.impostors ?? 1} onChange={v=>set('impostors',v)} min={1} max={2} />
            </SettingRow>
            <SettingRow label="Category" sub="Word pack to use">
              <select style={SELECT_STYLE} value={cfg.category ?? 'mixed'} onChange={e=>set('category',e.target.value)}>
                {['mixed','kenyan_culture','food_drink','places','jobs','pop_culture','everyday_life'].map(c=>(
                  <option key={c} value={c}>{c==='mixed' ? '🎲 Mixed' : c.replace(/_/g,' ').replace(/\b\w/g,l=>l.toUpperCase())}</option>
                ))}
              </select>
            </SettingRow>
            <SettingRow label="Seconds per clue" sub="Time each player gets to give their clue">
              <Stepper value={cfg.clueSeconds ?? 12} onChange={v=>set('clueSeconds',v)} min={5} max={30} step={1} />
            </SettingRow>
            <SettingRow label="Discussion time" sub="Seconds for group discussion before voting">
              <Stepper value={cfg.discussSeconds ?? 90} onChange={v=>set('discussSeconds',v)} min={30} max={240} step={15} />
            </SettingRow>
          </>
        )}

        {/* General Quiz / Bible Trivia */}
        {['general-quiz','bible-quiz'].includes(gameId) && (
          <>
            <SettingRow label="Questions" sub="How many questions to play">
              <Stepper value={cfg.questions} onChange={v=>set('questions',v)} min={5} max={30} />
            </SettingRow>
            <SettingRow label="Difficulty" sub="Easy = 1pt · Medium = 2pts · Hard = 3pts">
              <select style={SELECT_STYLE} value={cfg.difficulty} onChange={e=>set('difficulty',e.target.value)}>
                {['Easy','Medium','Hard','Random Mix'].map(o=><option key={o}>{o}</option>)}
              </select>
            </SettingRow>
            <SettingRow label="30s timer" sub="Time limit per question">
              <Toggle value={cfg.timer !== false} onChange={v=>set('timer',v)} accent={accent} />
            </SettingRow>
            <div style={{ fontSize: '10px', fontWeight: 600, color: 'rgba(255,255,255,0.28)', letterSpacing: '0.12em', textTransform: 'uppercase', margin: '18px 0 10px' }}>Stuck on a question?</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: '8px', marginBottom: '8px' }}>
              {[
                { id: 'hint',   e: '💡', n: 'Hint',          s: 'A nudge, not the answer' },
                { id: 'reveal', e: '👁️', n: 'Reveal Answer', s: 'Show the full answer' },
              ].map(t => (
                <button key={t.id} onClick={() => set('helpMode', t.id)} style={{
                  padding: '14px 10px', borderRadius: '12px', cursor: 'pointer', textAlign: 'center',
                  background: (cfg.helpMode ?? 'hint') === t.id ? `rgba(${accent.replace('#','').match(/.{2}/g).map(h=>parseInt(h,16)).join(',')},0.1)` : 'var(--bg-surface)',
                  border: `1.5px solid ${(cfg.helpMode ?? 'hint') === t.id ? accent : 'rgba(255,255,255,0.08)'}`,
                  transition: 'all 0.18s',
                }}>
                  <div style={{ fontSize: '20px', marginBottom: '6px' }}>{t.e}</div>
                  <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: '13px', color: (cfg.helpMode ?? 'hint') === t.id ? accent : '#fff' }}>{t.n}</div>
                  <div style={{ fontSize: '10px', color: 'rgba(255,255,255,0.3)', marginTop: '2px' }}>{t.s}</div>
                </button>
              ))}
            </div>
          </>
        )}

        {/* Drinking toggle (where applicable) */}
        {['truth-dare','nhie','do-drink','dare-dare'].includes(gameId) && (
          <SettingRow label="Drinking rules" sub={gameId === 'nhie' ? 'Put a finger down = sip' : 'Skip = take a drink'}>
            <Toggle value={cfg.drinking} onChange={v=>set('drinking',v)} accent={accent} />
          </SettingRow>
        )}

        {/* WYR voting */}
        {gameId === 'wyr' && (
          <SettingRow label="Show vote results" sub="Display % bar after each vote">
            <Toggle value={cfg.voting} onChange={v=>set('voting',v)} accent={accent} />
          </SettingRow>
        )}

        {/* Do or Drink sober mode */}
        {gameId === 'do-drink' && (
          <SettingRow label="Sober mode" sub="Replace drink with a truth reveal">
            <Toggle value={cfg.sober} onChange={v=>set('sober',v)} accent={accent} />
          </SettingRow>
        )}
      </main>

      {/* Bottom CTA */}
      <div style={{
        position: 'fixed', bottom: 0, left: 0, right: 0,
        padding: `14px 18px calc(28px + env(safe-area-inset-bottom, 0px))`,
        background: 'linear-gradient(to top, #0a0a0f 72%, transparent)',
        zIndex: 50,
      }}>
        <button
          onClick={handleStart}
          style={{
            width: '100%', height: '60px', borderRadius: '14px',
            background: accent, border: 'none', cursor: 'pointer',
            fontFamily: "'Syne',sans-serif", fontWeight: 800,
            fontSize: '17px', color: 'var(--text-primary)', letterSpacing: '0.06em',
            boxShadow: `0 4px 28px rgba(${accent.replace('#','').match(/.{2}/g).map(h=>parseInt(h,16)).join(',')},0.45)`,
          }}
        >
          START GAME →
        </button>
      </div>
    </div>
  )
}
