/**
 * Party Night — Shared Feedback Hook
 * File: src/hooks/useFeedback.js
 *
 * Lightweight Web Audio tones + vibration patterns for satisfying, snappy
 * in-game feedback (clue submitted, vote cast, suspenseful reveal, win/lose).
 * Mirrors the proven unlock/playTone approach already used in the Heads Up
 * Charades sound engine, generalized for reuse across games.
 */

import { useRef, useEffect } from 'react'

export function useFeedback() {
  const ctx = useRef(null)

  function getCtx() {
    if (!ctx.current) {
      ctx.current = new (window.AudioContext || window.webkitAudioContext)()
    }
    if (ctx.current.state === 'suspended') ctx.current.resume()
    return ctx.current
  }

  // Unlock audio on first user interaction (required by mobile browsers)
  useEffect(() => {
    const unlock = () => {
      const context = getCtx()
      if (context) {
        const buffer = context.createBuffer(1, 1, 22050)
        const source = context.createBufferSource()
        source.buffer = buffer
        source.connect(context.destination)
        source.start(0)
        window.removeEventListener('click', unlock)
        window.removeEventListener('touchstart', unlock)
      }
    }
    window.addEventListener('click', unlock)
    window.addEventListener('touchstart', unlock)
    return () => {
      window.removeEventListener('click', unlock)
      window.removeEventListener('touchstart', unlock)
    }
  }, [])

  function playTone(freq, type, duration, gain = 0.25) {
    try {
      const c = getCtx()
      const osc = c.createOscillator()
      const g = c.createGain()
      osc.connect(g)
      g.connect(c.destination)
      osc.type = type
      osc.frequency.value = freq
      g.gain.setValueAtTime(gain, c.currentTime)
      g.gain.exponentialRampToValueAtTime(0.00001, c.currentTime + duration)
      osc.start(c.currentTime)
      osc.stop(c.currentTime + duration)
    } catch (e) {
      console.warn('Web Audio playback prevented:', e)
    }
  }

  function vibrate(pattern) {
    try { navigator.vibrate?.(pattern) } catch {}
  }

  return {
    tap:        () => { playTone(660, 'sine', 0.08, 0.15) },
    submit:     () => { playTone(523, 'sine', 0.12); setTimeout(() => playTone(659, 'sine', 0.12), 90) },
    select:     () => { playTone(440, 'triangle', 0.08, 0.18); vibrate(15) },
    confirm:    () => { playTone(523, 'sine', 0.1); setTimeout(() => playTone(784, 'sine', 0.18), 100); vibrate(30) },
    suspense:   () => { playTone(196, 'sawtooth', 0.4, 0.1) },
    win:        () => { [523,659,784,1046].forEach((f,i) => setTimeout(() => playTone(f, 'sine', 0.22), i*100)); vibrate([0,40,40,40,40,80]) },
    lose:       () => { [330,277].forEach((f,i) => setTimeout(() => playTone(f, 'sawtooth', 0.3, 0.15), i*140)); vibrate([0,60,30,60]) },
    tick:       () => { playTone(880, 'square', 0.04, 0.06) },
    urgentTick: () => { playTone(1100, 'square', 0.06, 0.12); vibrate(10) },
  }
}
