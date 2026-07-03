/**
 * Party Night — Game Context
 * File: src/context/GameContext.jsx
 *
 * Central state for the entire app session.
 * Wrap your app with <GameProvider> in main.jsx.
 */

import { createContext, useContext, useReducer, useCallback, useEffect } from 'react'

// ─── Initial State ────────────────────────────────────────────────────────────

const INITIAL_STATE = {
  // Current game
  gameId: null,           // e.g. 'truth-dare'
  gameName: null,         // e.g. 'Truth or Dare'

  // Players
  players: [],            // [{ id, name, color: { bg, border, text, dot, avatar, avatarText } }]

  // Settings (set on GameSettings screen)
  settings: {},           // { intensity: 'Medium', drinking: false, ... }

  // Active gameplay
  cardIndex: 0,           // current card position in the deck
  playerIndex: 0,         // whose turn it is
  round: 1,               // current round number
  deck: [],               // shuffled card array for this session

  // Scores [{ playerId, score, done, skipped }]
  scores: [],

  // Session flags
  consentGiven: false,    // for 18+ games
  gameStarted: false,
  gameOver: false,
}

// ─── Action Types ─────────────────────────────────────────────────────────────

export const ACTIONS = {
  SET_GAME:        'SET_GAME',
  SET_PLAYERS:     'SET_PLAYERS',
  SET_SETTINGS:    'SET_SETTINGS',
  SET_DECK:        'SET_DECK',
  GIVE_CONSENT:    'GIVE_CONSENT',
  START_GAME:      'START_GAME',
  NEXT_CARD:       'NEXT_CARD',       // payload: { outcome: 'done' | 'skip' }
  NEXT_PLAYER:     'NEXT_PLAYER',
  ADD_SCORE:       'ADD_SCORE',       // payload: { playerId, points }
  END_GAME:        'END_GAME',
  PLAY_AGAIN:      'PLAY_AGAIN',      // same players & settings, new deck
  RESET:           'RESET',           // full reset → home
  HYDRATE_PLAYERS: 'HYDRATE_PLAYERS'  // Hydration state restore action
}

// ─── Reducer ──────────────────────────────────────────────────────────────────

function reducer(state, { type, payload }) {
  switch (type) {

    // Resets settings/scores/deck for a fresh game session. Callers MUST
    // dispatch this BEFORE setSettings (see GameSettings.jsx handleStart) —
    // if setSettings runs first, this wipes it out and every chosen setting
    // silently reverts to hardcoded defaults in gameplay.
    case ACTIONS.SET_GAME:
      return {
        ...state,
        gameId: payload.gameId,
        gameName: payload.gameName,
        settings: {},
        scores: [],
        cardIndex: 0,
        playerIndex: 0,
        round: 1,
        deck: [],
        consentGiven: false,
        gameStarted: false,
        gameOver: false,
      }

    case ACTIONS.SET_PLAYERS: {
      const players = payload.map((p, i) => ({ ...p, id: p.id ?? `player-${i}` }))
      const scores = players.map(p => ({ playerId: p.id, score: 0, done: 0, skipped: 0 }))
      
      // Persist backup copy to sessionStorage
      try {
        sessionStorage.setItem('pn_stored_players', JSON.stringify(players))
      } catch (e) {
        console.error(e)
      }

      return { ...state, players, scores }
    }

    case ACTIONS.HYDRATE_PLAYERS: {
      const scores = payload.map(p => ({ playerId: p.id, score: 0, done: 0, skipped: 0 }))
      return { ...state, players: payload, scores }
    }

    case ACTIONS.SET_SETTINGS:
      return { ...state, settings: { ...state.settings, ...payload } }

    case ACTIONS.SET_DECK:
      return { ...state, deck: payload }

    case ACTIONS.START_GAME:
      return { ...state, gameStarted: true, gameOver: false, cardIndex: 0, playerIndex: 0 }

    case ACTIONS.NEXT_CARD: {
      const { outcome } = payload
      const playerId = state.players[state.playerIndex]?.id
      const nextCardIndex = state.cardIndex + 1
      const nextPlayerIndex = (state.playerIndex + 1) % state.players.length
      const nextRound = nextCardIndex > 0 && nextPlayerIndex === 0
        ? state.round + 1
        : state.round

      const updatedScores = state.scores.map(s => {
        if (s.playerId !== playerId) return s
        return {
          ...s,
          score:   outcome === 'done' ? s.score + 1 : s.score,
          done:    outcome === 'done' ? s.done + 1 : s.done,
          skipped: outcome === 'skip' ? s.skipped + 1 : s.skipped,
        }
      })

      const isOver = nextCardIndex >= state.deck.length

      return {
        ...state,
        cardIndex: isOver ? state.cardIndex : nextCardIndex,
        playerIndex: nextPlayerIndex,
        round: nextRound,
        scores: updatedScores,
        gameOver: isOver,
      }
    }

    case ACTIONS.ADD_SCORE: {
      const { playerId, points } = payload
      return {
        ...state,
        scores: state.scores.map(s =>
          s.playerId === playerId ? { ...s, score: s.score + points } : s
        ),
      }
    }

    case ACTIONS.END_GAME:
      return { ...state, gameOver: true }

    case ACTIONS.PLAY_AGAIN:
      return {
        ...state,
        cardIndex: 0,
        playerIndex: 0,
        round: 1,
        deck: shuffle([...state.deck]),
        scores: state.players.map(p => ({ playerId: p.id, score: 0, done: 0, skipped: 0 })),
        gameOver: false,
        gameStarted: true,
      }

    case ACTIONS.RESET:
      try { sessionStorage.removeItem('pn_stored_players') } catch {}
      return INITIAL_STATE

    default:
      return state
  }
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

// ─── Context ──────────────────────────────────────────────────────────────────

const GameContext = createContext(null)

// Lazily restore players from sessionStorage on first render. This runs
// synchronously before any route guard (RequirePlayers) checks state, so a
// page refresh on /play/* or /game-settings/* doesn't bounce the user home.
function initState() {
  try {
    const recovered = sessionStorage.getItem('pn_stored_players')
    if (recovered) {
      const players = JSON.parse(recovered)
      if (Array.isArray(players) && players.length > 0) {
        const scores = players.map(p => ({ playerId: p.id, score: 0, done: 0, skipped: 0 }))
        return { ...INITIAL_STATE, players, scores }
      }
    }
  } catch (e) {
    console.error('Failed to hydrate stored players:', e)
  }
  return INITIAL_STATE
}

export function GameProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, undefined, initState)

  // Convenience selectors
  const currentPlayer = state.players[state.playerIndex] ?? null
  const currentCard   = state.deck[state.cardIndex] ?? null
  const totalCards    = state.deck.length
  const progress      = totalCards > 0 ? (state.cardIndex / totalCards) * 100 : 0

  // Sorted leaderboard: highest score first
  const leaderboard = [...state.scores]
    .map(s => ({
      ...s,
      player: state.players.find(p => p.id === s.playerId),
    }))
    .sort((a, b) => b.score - a.score)

  // Action creators
  const setGame = useCallback((gameId, gameName) => {
    dispatch({ type: ACTIONS.SET_GAME, payload: { gameId, gameName } })
  }, [])

  const setPlayers = useCallback((players) => {
    dispatch({ type: ACTIONS.SET_PLAYERS, payload: players })
  }, [])

  const setSettings = useCallback((settings) => {
    dispatch({ type: ACTIONS.SET_SETTINGS, payload: settings })
  }, [])

  const setDeck = useCallback((cards) => {
    dispatch({ type: ACTIONS.SET_DECK, payload: shuffle(cards) })
  }, [])

  const giveConsent = useCallback(() => {
    dispatch({ type: ACTIONS.GIVE_CONSENT })
  }, [])

  const startGame = useCallback(() => {
    dispatch({ type: ACTIONS.START_GAME })
  }, [])

  const nextCard = useCallback((outcome = 'done') => {
    dispatch({ type: ACTIONS.NEXT_CARD, payload: { outcome } })
  }, [])

  const addScore = useCallback((playerId, points) => {
    dispatch({ type: ACTIONS.ADD_SCORE, payload: { playerId, points } })
  }, [])

  const endGame = useCallback(() => {
    dispatch({ type: ACTIONS.END_GAME })
  }, [])

  const playAgain = useCallback(() => {
    dispatch({ type: ACTIONS.PLAY_AGAIN })
  }, [])

  const reset = useCallback(() => {
    dispatch({ type: ACTIONS.RESET })
  }, [])

  return (
    <GameContext.Provider value={{
      // State
      ...state,
      // Derived
      currentPlayer,
      currentCard,
      totalCards,
      progress,
      leaderboard,
      // Actions
      setGame,
      setPlayers,
      setSettings,
      setDeck,
      giveConsent,
      startGame,
      nextCard,
      addScore,
      endGame,
      playAgain,
      reset,
      // Raw dispatch for one-offs
      dispatch,
    }}>
      {children}
    </GameContext.Provider>
  )
}

export function useGame() {
  const ctx = useContext(GameContext)
  if (!ctx) throw new Error('useGame must be used inside <GameProvider>')
  return ctx
}

export default GameContext