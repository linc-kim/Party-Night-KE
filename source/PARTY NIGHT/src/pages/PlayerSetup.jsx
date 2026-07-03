/**
 * Party Night — Player Setup Screen
 * File: src/pages/PlayerSetup.jsx
 *
 * Shared across all 10 games. Reads game config from route params.
 * Usage: <Route path="/setup/:gameId" element={<PlayerSetup />} />
 *
 * Dispatches to GameContext on continue.
 */

import { useState, useRef, useEffect, useCallback } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useGame } from '../context/GameContext'

// ─── Game Config ──────────────────────────────────────────────────────────────

export const GAME_CONFIG = {
  'charades':         { name: 'Charades',            icon: '🎭', accent: '#00f5d4', accentRgb: '0,245,212',   min: 2,  max: 20, intensity: 'Family',   idot: '#39ff14' },
  'unajua-headsup':   { name: 'Unajua? Heads Up',    icon: '🇰🇪', accent: '#ffd60a', accentRgb: '255,214,10', min: 2,  max: 20, intensity: 'Family',   idot: '#39ff14' },
  'reverse-charades': { name: 'Reverse Charades',    icon: '🔄', accent: '#00f5d4', accentRgb: '0,245,212',   min: 3,  max: 20, intensity: 'Family',   idot: '#39ff14' },
  'kenya50':          { name: 'Kenya Quiz',          icon: '🇰🇪', accent: '#ffd60a', accentRgb: '255,214,10', min: 2,  max: 12, intensity: 'Family',   idot: '#39ff14' },
  'mafia':            { name: 'Mafia',               icon: '🕵️', accent: '#9b5de5', accentRgb: '155,93,229', min: 5,  max: 15, intensity: 'Moderate', idot: '#ffd60a' },
  'imposter-ludo':    { name: 'Imposter Ludo',       icon: '🎲', accent: '#4cc9f0', accentRgb: '76,201,240', min: 2,  max: 4,  intensity: 'Moderate', idot: '#ffd60a' },
  'truth-dare':       { name: 'Truth or Dare',       icon: '🫦', accent: '#f72585', accentRgb: '247,37,133', min: 2,  max: 20, intensity: 'Moderate', idot: '#ffd60a' },
  'wyr':              { name: 'Would You Rather',    icon: '⚡', accent: '#9b5de5', accentRgb: '155,93,229', min: 2,  max: 20, intensity: 'Moderate', idot: '#ffd60a' },
  'nhie':             { name: 'Never Have I Ever',   icon: '🤫', accent: '#3a86ff', accentRgb: '58,134,255', min: 3,  max: 20, intensity: 'Moderate', idot: '#ffd60a' },
  'do-drink':         { name: 'Do or Drink',         icon: '🍺', accent: '#ff6b35', accentRgb: '255,107,53', min: 2,  max: 20, intensity: 'Spicy',    idot: '#ff6b35' },
  'dare-dare':        { name: 'Dare or Dare',        icon: '🔥', accent: '#ff2d6b', accentRgb: '255,45,107', min: 2,  max: 20, intensity: '18+',      idot: '#ff2d6b' },
  // Naughty Naughty has its own deck + safe-word UI, so it skips GameSettings
  // and jumps straight into play.
  'naughty':          { name: 'Naughty Naughty',     icon: '😏', accent: '#ff2d6b', accentRgb: '255,45,107', min: 2,  max: 12, intensity: '18+',      idot: '#ff2d6b', nextRoute: '/play/naughty' },
  '5-second-rule':  { name: '5 Second Rule',       icon: '⏱️', accent: '#ffd60a', accentRgb: '255,214,10', min: 2,  max: 20, intensity: 'Family',   idot: '#39ff14' },
  'general-quiz':     { name: 'General Quiz',        icon: '🌍', accent: '#3a86ff', accentRgb: '58,134,255',  min: 2,  max: 12, intensity: 'Family',   idot: '#39ff14' },
  'bible-quiz':       { name: 'Bible Trivia',        icon: '✝️', accent: '#ffd166', accentRgb: '255,209,102',  min: 2,  max: 12, intensity: 'Family',   idot: '#39ff14' },
  'impostor':         { name: 'Impostor',            icon: '🕵️', accent: '#9b5de5', accentRgb: '155,93,229',  min: 3,  max: 10, intensity: 'Moderate', idot: '#ffd60a' },
}

// Where Step 2 (or, for direct-play games, gameplay itself) lives.
export function nextRouteFor(gameId, game) {
  return game.nextRoute ?? `/game-settings/${gameId}`
}

// ─── Player Color Palette ─────────────────────────────────────────────────────

export const PLAYER_COLORS = [
  { bg: 'rgba(255,45,107,0.18)',  border: 'rgba(255,45,107,0.4)',  text: '#ff6b93',  avatar: 'rgba(255,45,107,0.3)',  avatarText: '#ff2d6b' },
  { bg: 'rgba(0,245,212,0.12)',   border: 'rgba(0,245,212,0.35)',  text: '#00f5d4',  avatar: 'rgba(0,245,212,0.2)',   avatarText: '#00c5aa' },
  { bg: 'rgba(155,93,229,0.15)',  border: 'rgba(155,93,229,0.4)',  text: '#b97aee',  avatar: 'rgba(155,93,229,0.25)', avatarText: '#9b5de5' },
  { bg: 'rgba(255,214,10,0.12)',  border: 'rgba(255,214,10,0.35)', text: '#ffd60a',  avatar: 'rgba(255,214,10,0.2)',  avatarText: '#cc9d00' },
  { bg: 'rgba(255,107,53,0.15)',  border: 'rgba(255,107,53,0.4)',  text: '#ff8c5c',  avatar: 'rgba(255,107,53,0.25)', avatarText: '#ff6b35' },
  { bg: 'rgba(58,134,255,0.13)',  border: 'rgba(58,134,255,0.35)', text: '#6aabff',  avatar: 'rgba(58,134,255,0.22)', avatarText: '#3a86ff' },
  { bg: 'rgba(57,255,20,0.1)',    border: 'rgba(57,255,20,0.3)',   text: '#39ff14',  avatar: 'rgba(57,255,20,0.18)',  avatarText: '#22bb0a' },
  { bg: 'rgba(247,37,133,0.13)',  border: 'rgba(247,37,133,0.35)', text: '#f963ac',  avatar: 'rgba(247,37,133,0.22)', avatarText: '#f72585' },
]

const QUICK_NAMES = ['Wanjiru', 'Kamau', 'Aisha', 'Brian', 'Ciku', 'Dennis', 'Fatuma', 'George', 'Hilda', 'James', 'Kendi', 'Linet']

// ─── Player Chip ──────────────────────────────────────────────────────────────
function PlayerChip({ player, onRemove }) {
  const [removing, setRemoving] = useState(false)
  const initials = player.name.slice(0, 2).toUpperCase()

  const handleRemove = () => {
    setRemoving(true)
    setTimeout(() => onRemove(player.id), 180)
  }

  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '7px',
        borderRadius: '100px',
        padding: '7px 6px 7px 12px',
        fontSize: '13px',
        fontWeight: 600,
        background: player.color.bg,
        border: `1px solid ${player.color.border}`,
        color: player.color.text,
        animation: removing
          ? 'chipOut 0.18s ease forwards'
          : 'chipIn 0.22s cubic-bezier(0.34,1.56,0.64,1) forwards',
        fontFamily: "'Inter', sans-serif",
      }}
    >
      {/* Avatar */}
      <div style={{
        width: '20px', height: '20px',
        borderRadius: '50%',
        background: player.color.avatar,
        color: player.color.avatarText,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '10px', fontWeight: 700, flexShrink: 0,
      }}>
        {initials}
      </div>

      <span style={{ maxWidth: '100px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
        {player.name}
      </span>

      <button
        onClick={handleRemove}
        aria-label={`Remove ${player.name}`}
        style={{
          width: '24px', height: '24px',
          borderRadius: '50%',
          background: 'rgba(0,0,0,0.2)',
          border: 'none',
          cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          flexShrink: 0,
          fontSize: '13px',
          color: 'inherit',
          opacity: 0.7,
          transition: 'opacity 0.15s',
        }}
        onMouseEnter={e => e.currentTarget.style.opacity = 1}
        onMouseLeave={e => e.currentTarget.style.opacity = 0.7}
      >
        ✕
      </button>
    </div>
  )
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function PlayerSetup() {
  const { gameId } = useParams()
  const navigate = useNavigate()
  const { setPlayers: setGamePlayers, setGame } = useGame()
  const inputRef = useRef(null)

  const game = GAME_CONFIG[gameId] ?? GAME_CONFIG['truth-dare']

  const [players, setPlayers] = useState([])
  const [inputVal, setInputVal] = useState('')
  const [colorIdx, setColorIdx] = useState(0)
  const [duplicateError, setDuplicateError] = useState(false)

  const count = players.length
  const canContinue = count >= game.min && count <= game.max
  const atMax = count >= game.max

  // Status message
  const statusMsg = (() => {
    if (canContinue) return { type: 'ok', icon: '✅', text: `${count} player${count !== 1 ? 's' : ''} ready — let's go!` }
    if (count < game.min) {
      const needed = game.min - count
      return { type: 'warn', icon: '⚠️', text: `Need ${needed} more player${needed !== 1 ? 's' : ''} (min ${game.min})` }
    }
    return { type: 'warn', icon: '⚠️', text: `Maximum ${game.max} players for ${game.name}` }
  })()

  const addPlayer = useCallback(() => {
    const name = inputVal.trim()
    if (!name || atMax) return

    if (players.find(p => p.name.toLowerCase() === name.toLowerCase())) {
      setDuplicateError(true)
      setTimeout(() => setDuplicateError(false), 900)
      setInputVal('')
      return
    }

    const color = PLAYER_COLORS[colorIdx % PLAYER_COLORS.length]
    setPlayers(prev => [...prev, { name, color, id: Date.now() + Math.random() }])
    setColorIdx(c => c + 1)
    setInputVal('')
    inputRef.current?.focus()
  }, [inputVal, players, colorIdx, atMax])

  const removePlayer = useCallback((id) => {
    setPlayers(prev => prev.filter(p => p.id !== id))
  }, [])

  const quickAdd = useCallback((name) => {
    if (players.find(p => p.name === name) || atMax) return
    const color = PLAYER_COLORS[colorIdx % PLAYER_COLORS.length]
    setPlayers(prev => [...prev, { name, color, id: Date.now() + Math.random() }])
    setColorIdx(c => c + 1)
    inputRef.current?.focus()
  }, [players, colorIdx, atMax])

  const handleContinue = () => {
    if (!canContinue) return
    setGamePlayers(players)
    setGame(gameId, game.name)
    navigate(nextRouteFor(gameId, game))
  }

  // Focus input on mount
  useEffect(() => {
    setTimeout(() => inputRef.current?.focus(), 300)
  }, [])

  return (
    <div style={{ height: '100%', background: 'var(--bg-base)', display: 'flex', flexDirection: 'column', fontFamily: "'Inter', sans-serif" }}>
      <style>{`
        @keyframes chipIn {
          0%   { opacity: 0; transform: scale(0.7) translateY(4px); }
          100% { opacity: 1; transform: scale(1) translateY(0); }
        }
        @keyframes chipOut {
          0%   { opacity: 1; transform: scale(1); }
          100% { opacity: 0; transform: scale(0.7); }
        }
        .quick-btn:hover {
          background: rgba(255,255,255,0.08) !important;
          border-color: rgba(255,255,255,0.15) !important;
          color: rgba(255,255,255,0.7) !important;
        }
        .input-shake { animation: shake 0.35s ease; }
        @keyframes shake {
          0%,100% { transform: translateX(0); }
          25%      { transform: translateX(-6px); }
          75%      { transform: translateX(6px); }
        }
      `}</style>

      {/* Header */}
      <header style={{
        position: 'sticky', top: 0, zIndex: 40,
        background: 'var(--bg-overlay)',
        backdropFilter: 'blur(10px)',
        borderBottom: '1px solid rgba(255,255,255,0.05)',
        padding: '0 16px',
        paddingTop: 'env(safe-area-inset-top, 0px)',
        minHeight: '52px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <button
          onClick={() => navigate('/home')}
          style={{
            display: 'flex', alignItems: 'center', gap: '5px',
            background: 'none', border: 'none', cursor: 'pointer',
            color: 'rgba(255,255,255,0.5)',
            fontFamily: "'Inter', sans-serif", fontSize: '13px', fontWeight: 500,
            padding: '8px', margin: '-8px',
            minWidth: '48px', minHeight: '48px', borderRadius: '8px',
          }}
        >
          ← Back
        </button>

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2px' }}>
          <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '13px', color: 'rgba(255,255,255,0.7)', letterSpacing: '0.03em' }}>
            {game.icon} {game.name.toUpperCase()}
          </span>
          <span style={{ fontSize: '10px', color: 'rgba(255,255,255,0.3)', letterSpacing: '0.04em', fontWeight: 500 }}>
            Step 1 of 2 — Players
          </span>
        </div>

        <button
          onClick={() => navigate('/home')}
          aria-label="Go home"
          style={{
            background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border-subtle)',
            borderRadius: '8px', width: '38px', height: '38px',
            cursor: 'pointer', fontSize: '16px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}
        >
          🏠
        </button>
      </header>

      {/* Content */}
      <main style={{ flex: 1, padding: '28px 20px 120px', maxWidth: '480px', margin: '0 auto', width: '100%' }}>

        {/* Title */}
        <div style={{ marginBottom: '28px' }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '6px',
            background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '20px', padding: '4px 12px 4px 8px',
            marginBottom: '12px', fontSize: '11px',
            color: 'rgba(255,255,255,0.45)', fontWeight: 500, letterSpacing: '0.03em',
          }}>
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: game.idot, display: 'inline-block' }} />
            {game.icon} {game.name}
          </div>
          <h1 style={{
            fontFamily: "'Syne', sans-serif", fontWeight: 800,
            fontSize: '36px', color: 'var(--text-primary)',
            lineHeight: 1.05, letterSpacing: '-0.02em', marginBottom: '6px',
          }}>
            WHO'S<br />PLAYING?
          </h1>
          <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.35)', lineHeight: 1.5 }}>
            Add everyone who's joining this round.
          </p>
        </div>

        {/* Input row */}
        <div style={{ marginBottom: '8px' }}>
          <div style={{ fontSize: '11px', fontWeight: 600, color: 'rgba(255,255,255,0.3)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '10px' }}>
            Add a player
          </div>
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            <input
              ref={inputRef}
              value={inputVal}
              onChange={e => setInputVal(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && addPlayer()}
              placeholder="Enter name..."
              maxLength={18}
              autoComplete="off"
              autoCorrect="off"
              spellCheck={false}
              className={duplicateError ? 'input-shake' : ''}
              style={{
                flex: 1,
                background: 'var(--bg-surface)',
                border: `1px solid ${duplicateError ? '#ff3333' : 'rgba(255,255,255,0.08)'}`,
                borderRadius: '12px',
                padding: '0 16px', height: '52px',
                color: 'var(--text-primary)',
                fontFamily: "'Inter', sans-serif",
                fontSize: '15px', fontWeight: 500,
                outline: 'none',
                caretColor: game.accent,
                transition: 'border-color 0.2s, box-shadow 0.2s',
              }}
              onFocus={e => { e.target.style.borderColor = game.accent; e.target.style.boxShadow = `0 0 0 3px rgba(${game.accentRgb},0.12)` }}
              onBlur={e => { if (!duplicateError) { e.target.style.borderColor = 'rgba(255,255,255,0.08)'; e.target.style.boxShadow = 'none' } }}
            />
            <button
              onClick={addPlayer}
              disabled={!inputVal.trim() || atMax}
              aria-label="Add player"
              style={{
                width: '52px', height: '52px',
                borderRadius: '12px',
                background: game.accent,
                border: 'none', cursor: 'pointer',
                fontSize: '26px', color: 'var(--text-primary)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0,
                transition: 'transform 0.12s ease, opacity 0.12s',
                opacity: (!inputVal.trim() || atMax) ? 0.3 : 1,
                fontWeight: 300, lineHeight: 1,
              }}
            >
              +
            </button>
          </div>
        </div>

        {/* Count bar */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', margin: '12px 0 16px' }}>
          <span style={{ fontSize: '12px', fontWeight: 500, color: 'rgba(255,255,255,0.35)', letterSpacing: '0.02em' }}>
            {count === 0 ? 'No players yet' : `${count} player${count !== 1 ? 's' : ''} added`}
          </span>
          {/* Dot indicators for small max counts */}
          {game.max <= 8 && (
            <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
              {Array.from({ length: game.max }).map((_, i) => (
                <span key={i} style={{
                  width: '8px', height: '8px', borderRadius: '50%',
                  background: i < count ? game.accent : 'rgba(255,255,255,0.1)',
                  transition: 'background 0.2s, transform 0.2s',
                  transform: i < count ? 'scale(1.1)' : 'scale(1)',
                  display: 'inline-block',
                }} />
              ))}
            </div>
          )}
        </div>

        {/* Status message */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: '8px',
          padding: '12px 14px', borderRadius: '10px', marginBottom: '20px',
          fontSize: '12.5px', fontWeight: 500, lineHeight: 1.4,
          background: statusMsg.type === 'ok' ? 'rgba(57,255,20,0.08)' : 'rgba(255,214,10,0.08)',
          border: `1px solid ${statusMsg.type === 'ok' ? 'rgba(57,255,20,0.2)' : 'rgba(255,214,10,0.2)'}`,
          color: statusMsg.type === 'ok' ? 'rgba(57,255,20,0.75)' : 'rgba(255,214,10,0.7)',
          transition: 'all 0.3s ease',
        }}>
          <span>{statusMsg.icon}</span>
          <span>{statusMsg.text}</span>
        </div>

        {/* Players section */}
        <div style={{ marginBottom: '24px' }}>
          <div style={{ fontSize: '11px', fontWeight: 600, color: 'rgba(255,255,255,0.3)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '12px' }}>
            Players in this game
          </div>

          {count === 0 ? (
            <div style={{
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px',
              padding: '28px 20px',
              border: '1px dashed rgba(255,255,255,0.08)',
              borderRadius: '14px', textAlign: 'center',
            }}>
              <span style={{ fontSize: '32px', opacity: 0.3 }}>👥</span>
              <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.25)', lineHeight: 1.5 }}>
                No players yet.<br />Add names above to get started.
              </p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {players.map(p => (
                <PlayerChip key={p.id} player={p} onRemove={removePlayer} />
              ))}
            </div>
          )}
        </div>

        {/* Quick add */}
        <div>
          <div style={{ fontSize: '11px', fontWeight: 600, color: 'rgba(255,255,255,0.2)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '10px' }}>
            Quick add
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '7px' }}>
            {QUICK_NAMES.map(name => {
              const used = !!players.find(p => p.name === name)
              return (
                <button
                  key={name}
                  className="quick-btn"
                  onClick={() => quickAdd(name)}
                  disabled={used || atMax}
                  style={{
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: '100px',
                    padding: '6px 12px',
                    fontSize: '12px', fontWeight: 500,
                    color: 'rgba(255,255,255,0.4)',
                    cursor: used || atMax ? 'not-allowed' : 'pointer',
                    opacity: used || atMax ? 0.3 : 1,
                    fontFamily: "'Inter', sans-serif",
                    transition: 'all 0.15s',
                  }}
                >
                  {name}
                </button>
              )
            })}
          </div>
        </div>
      </main>

      {/* Fixed bottom CTA */}
      <div style={{
        position: 'fixed', bottom: 0, left: 0, right: 0,
        padding: `16px 20px calc(28px + env(safe-area-inset-bottom, 0px))`,
        background: 'linear-gradient(to top, #0a0a0f 70%, transparent)',
        zIndex: 50,
      }}>
        <button
          onClick={handleContinue}
          disabled={!canContinue}
          style={{
            width: '100%', height: '58px',
            borderRadius: '14px',
            background: game.accent,
            border: 'none', cursor: canContinue ? 'pointer' : 'not-allowed',
            fontFamily: "'Syne', sans-serif",
            fontWeight: 800, fontSize: '16px',
            color: 'var(--text-primary)', letterSpacing: '0.04em',
            opacity: canContinue ? 1 : 0.25,
            boxShadow: canContinue ? `0 4px 24px rgba(${game.accentRgb},0.4)` : 'none',
            transition: 'opacity 0.2s, box-shadow 0.2s, transform 0.15s',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
          }}
          onPointerDown={e => canContinue && (e.currentTarget.style.transform = 'scale(0.98)')}
          onPointerUp={e => (e.currentTarget.style.transform = 'scale(1)')}
          onPointerLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
        >
          CONTINUE
          {count > 0 && (
            <span style={{
              display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
              width: '22px', height: '22px',
              background: 'rgba(255,255,255,0.2)',
              borderRadius: '50%',
              fontFamily: "'Inter', sans-serif",
              fontSize: '11px', fontWeight: 700,
            }}>
              {count}
            </span>
          )}
        </button>
      </div>
    </div>
  )
}
