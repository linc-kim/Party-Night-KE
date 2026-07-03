/**
 * Party Night — Infinite Card System
 * File: src/hooks/useInfiniteCards.js
 *
 * Provides an endless stream of cards that:
 *  - Never shows a dead-end "no more cards" state
 *  - Reshuffles automatically when deck runs out
 *  - Avoids repeating the last N cards
 *  - Injects dynamically varied cards on each reshuffle cycle
 *
 * Usage:
 *   const { card, next, markCorrect, markSkip, stats } = useInfiniteCards(baseDeck, settings)
 */

import { useState, useRef, useCallback, useMemo } from 'react'

// ── Card variation generators ──────────────────────────────────────────────────
// Each generator takes an existing card and returns a slightly reworded variant.

const VARIATION_TEMPLATES = {
  truth: [
    t => `Truth: ${t}`,
    t => `Be honest — ${t.toLowerCase()}`,
    t => `No lying: ${t}`,
    t => `Real talk — ${t.toLowerCase()}`,
    t => t,
  ],
  dare: [
    t => `Dare: ${t}`,
    t => `You have to — ${t.toLowerCase()}`,
    t => `No skipping: ${t}`,
    t => t,
  ],
  nhie: [
    t => t,
    t => t.replace('Never have I ever', 'Put a finger down if you have ever'),
    t => t.replace('Never have I ever', "I bet someone here has"),
  ],
  choice: [
    t => t,
    t => t.replace('Would you rather', 'Honestly though — would you rather'),
    t => t.replace('Would you rather', 'No sitting on the fence:'),
  ],
  default: [t => t],
}

function varyCard(card, cycleNum) {
  if (cycleNum === 0) return card  // first cycle — original text
  const templates = VARIATION_TEMPLATES[card.type] ?? VARIATION_TEMPLATES.default
  const template  = templates[cycleNum % templates.length]
  return { ...card, text: template(card.text) }
}

// ── Fisher-Yates shuffle ───────────────────────────────────────────────────────
function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

// ── Main hook ──────────────────────────────────────────────────────────────────
export function useInfiniteCards(baseDeck = [], { avoidLast = 12 } = {}) {
  // Internal queue of cards ready to show
  const queueRef    = useRef([])
  const cycleRef    = useRef(0)          // how many times we've reshuffled
  const recentRef   = useRef([])         // ids of recently shown cards (avoid repeats)
  const statsRef    = useRef({ correct: 0, skipped: 0, total: 0, cycle: 0 })

  const [currentCard, setCurrentCard] = useState(() => {
    if (!baseDeck.length) return null
    queueRef.current = shuffle(baseDeck)
    return queueRef.current.shift()
  })

  // ── Refill queue when running low ────────────────────────────────────────────
  const refill = useCallback(() => {
    cycleRef.current++
    statsRef.current.cycle = cycleRef.current

    // Vary cards slightly on each cycle to prevent fatigue
    const varied = baseDeck.map(c => varyCard(c, cycleRef.current))

    // Filter out recently seen cards if pool is large enough
    const pool = varied.length > avoidLast * 1.5
      ? varied.filter(c => !recentRef.current.includes(c.id))
      : varied

    queueRef.current = shuffle(pool.length ? pool : varied)
  }, [baseDeck, avoidLast])

  // ── Advance to next card ──────────────────────────────────────────────────────
  const advance = useCallback((outcome) => {
    const prev = currentCard
    if (prev) {
      // Track recent
      recentRef.current = [...recentRef.current.slice(-(avoidLast - 1)), prev.id]
      // Update stats
      statsRef.current.total++
      if (outcome === 'correct') statsRef.current.correct++
      if (outcome === 'skip')    statsRef.current.skipped++
    }

    // Refill queue if almost empty
    if (queueRef.current.length < 3) refill()

    const next = queueRef.current.shift()
    setCurrentCard(next ?? baseDeck[0])  // absolute fallback
  }, [currentCard, refill, avoidLast, baseDeck])

  const markCorrect = useCallback(() => advance('correct'), [advance])
  const markSkip    = useCallback(() => advance('skip'),    [advance])
  const markPass    = markSkip

  // Stats snapshot (re-renders won't fire for ref changes — call getStats() manually)
  const getStats = useCallback(() => ({ ...statsRef.current }), [])

  return {
    card:       currentCard,
    next:       advance,
    markCorrect,
    markSkip,
    markPass,
    getStats,
    cycle:      cycleRef.current,
    queueSize:  queueRef.current.length,
  }
}
