/**
 * Shared shuffle helpers — used by trivia/quiz screens so the same card
 * never repeats back-to-back, and so the "first" and "last" card of the
 * deck isn't always the same on every playthrough.
 */

// Fisher–Yates shuffle (non-mutating)
export function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

/**
 * Builds a sequence of `length` cards drawn from `deck`.
 * - Each "lap" through the deck is freshly shuffled (random opening card).
 * - When a lap runs out, a new shuffled lap begins — but we make sure the
 *   first card of the new lap never matches the last card of the previous
 *   one, so there's no jarring repeat at the seam.
 * - If `length` exceeds the deck size, cards repeat across laps but never
 *   in a fixed/predictable opening or closing position.
 */
export function buildPlaySequence(deck, length) {
  if (!deck || deck.length === 0) return []
  const seq = []
  let bag = shuffle(deck)
  let pos = 0

  for (let i = 0; i < length; i++) {
    if (pos >= bag.length) {
      let next = shuffle(deck)
      const prevLast = seq[seq.length - 1]
      if (next.length > 1 && prevLast && next[0]?.id === prevLast?.id) {
        const swapIdx = 1 + Math.floor(Math.random() * (next.length - 1))
        ;[next[0], next[swapIdx]] = [next[swapIdx], next[0]]
      }
      bag = next
      pos = 0
    }
    seq.push(bag[pos])
    pos++
  }
  return seq
}
