/**
 * Party Night — Motion Controls Hook
 * File: src/hooks/useMotionControls.js
 *
 * Detects phone tilt for Heads Up charades.
 * ONLY fires when the device is in LANDSCAPE orientation —
 * the phone should be held horizontally on the actor's forehead.
 *
 * Tilt FORWARD (nose down, screen facing the floor)  → onCorrect()
 * Tilt BACKWARD (nose up, screen facing the ceiling) → onPass()
 * Portrait mode                                       → no action (shows "rotate" prompt)
 *
 * ── Why the old version felt lopsided ──────────────────────────────────────
 * `deviceorientation` reports beta/gamma relative to the PORTRAIT reference
 * frame, regardless of how the phone is actually being held. The moment the
 * phone is rotated into landscape, the axis that captures "nose up/down" tilt
 * becomes `gamma`, and which raw sign counts as "forward" flips depending on
 * whether the phone was rotated clockwise (landscape-primary, angle 90) or
 * counter-clockwise (landscape-secondary, angle 270 / -90). The previous
 * implementation always read `beta` with mismatched fixed thresholds
 * (40° forward vs 30° backward) — correct for at best one physical rotation,
 * and asymmetric even then. That's exactly why tilting up felt mushy
 * compared to tilting down: depending on how the player happened to be
 * holding the phone, "up" was either reading the wrong axis, fighting a
 * harsher threshold, or both at once.
 *
 * This version:
 *  1. Reads `screen.orientation.angle` to know exactly which landscape
 *     rotation the phone is in, and picks the matching raw axis + sign so
 *     "forward" and "backward" always mean the same physical motion.
 *  2. Uses ONE symmetric threshold for both directions, so up and down need
 *     equally little effort — pristine, even sensitivity both ways.
 *  3. Auto-calibrates a neutral "flat" offset the instant landscape mode
 *     begins (people rarely hold the phone perfectly vertical against their
 *     forehead), so both tilt directions are measured from where the phone
 *     actually rests, not from a theoretical 0°.
 *  4. Smooths raw sensor noise with a tiny rolling average before comparing
 *     against thresholds, so a twitchy sensor can't fire early, late, or
 *     unevenly between directions.
 *  5. Requires the phone to swing back near neutral before re-arming, so one
 *     big deliberate tilt can't double-fire.
 */

import { useState, useEffect, useRef, useCallback } from 'react'

const TILT_THRESHOLD    = 22   // ° from neutral — identical for both directions
const RELEASE_THRESHOLD = 10   // ° — must fall back under this to re-arm
const COOLDOWN_MS       = 650
const STABLE_WINDOW_MS  = 140  // must hold past threshold this long to fire
const SMOOTHING_SAMPLES = 3    // rolling average window, rejects single-frame jitter
const CALIBRATION_MS    = 350  // time to sample a "neutral" tilt on landscape entry

function getOrientationAngle() {
  if (screen.orientation && typeof screen.orientation.angle === 'number') {
    return screen.orientation.angle
  }
  // Older Safari fallback
  if (typeof window.orientation === 'number') return window.orientation
  return 0
}

function isLandscape() {
  if (screen.orientation) return screen.orientation.type.includes('landscape')
  return window.innerWidth > window.innerHeight
}

/**
 * Returns the raw "tilt" reading (degrees) for whichever landscape rotation
 * the device is currently in, signed so POSITIVE always means "tilting
 * forward / nose down" and NEGATIVE always means "tilting backward / nose
 * up" — regardless of which way the phone was physically rotated into
 * landscape.
 */
function readLandscapeTilt(event) {
  const angle = getOrientationAngle()
  const beta  = event.beta  ?? 0   // front-back tilt, portrait frame
  const gamma = event.gamma ?? 0   // left-right tilt, portrait frame

  // landscape-primary: phone rotated 90° clockwise from portrait.
  // The portrait "gamma" axis becomes the forward/back tilt axis.
  if (angle === 90) return -gamma

  // landscape-secondary: phone rotated 90° counter-clockwise (270°/-90°).
  if (angle === 270 || angle === -90) return gamma

  // Defensive fallback for devices that report landscape via window
  // dimensions without a clean 90/270 angle.
  return beta
}

export function useMotionControls({ onCorrect, onPass, enabled = true }) {
  const [permission, setPermission] = useState(
    typeof DeviceOrientationEvent !== 'undefined' &&
    typeof DeviceOrientationEvent.requestPermission === 'function'
      ? 'unknown'   // iOS 13+ — must ask
      : 'granted'   // Android / desktop
  )
  const [landscape, setLandscape] = useState(isLandscape)

  const lastTriggerRef   = useRef(0)
  const holdTimerRef     = useRef(null)
  const holdDirectionRef = useRef(null)
  const armedRef         = useRef(true)    // re-arm gate (must return to neutral)
  const samplesRef       = useRef([])      // rolling smoothing buffer
  const neutralRef       = useRef(0)       // calibrated "flat" offset
  const calibratingRef   = useRef(false)
  const calibSamplesRef  = useRef([])

  // Track orientation changes
  useEffect(() => {
    function update() { setLandscape(isLandscape()) }
    window.addEventListener('orientationchange', update)
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('orientationchange', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  // Whenever we (re-)enter landscape while enabled, recalibrate neutral tilt.
  useEffect(() => {
    if (!enabled || permission !== 'granted' || !landscape) return
    calibratingRef.current  = true
    calibSamplesRef.current = []
    samplesRef.current      = []
    armedRef.current        = true
    holdDirectionRef.current = null
    clearTimeout(holdTimerRef.current)

    const calibDone = setTimeout(() => {
      const samples = calibSamplesRef.current
      neutralRef.current = samples.length
        ? samples.reduce((a, b) => a + b, 0) / samples.length
        : 0
      calibratingRef.current = false
    }, CALIBRATION_MS)

    return () => clearTimeout(calibDone)
  }, [enabled, permission, landscape])

  const requestPermission = useCallback(async () => {
    if (
      typeof DeviceOrientationEvent !== 'undefined' &&
      typeof DeviceOrientationEvent.requestPermission === 'function'
    ) {
      try {
        const result = await DeviceOrientationEvent.requestPermission()
        setPermission(result === 'granted' ? 'granted' : 'denied')
        return result
      } catch (err) {
        setPermission('denied')
        return 'denied'
      }
    }
    setPermission('granted')
    return 'granted'
  }, [])

  useEffect(() => {
    // Motion only active when: enabled + permission granted + LANDSCAPE
    if (!enabled || permission !== 'granted' || !landscape) return

    function handleOrientation(e) {
      // Double-check orientation on every event (some devices lag on resize)
      if (!isLandscape()) return

      const raw = readLandscapeTilt(e)

      // During the brief calibration window, just collect samples for the
      // neutral offset — don't evaluate gestures yet.
      if (calibratingRef.current) {
        calibSamplesRef.current.push(raw)
        return
      }

      // Rolling average smoothing to reject single-frame sensor jitter.
      samplesRef.current.push(raw)
      if (samplesRef.current.length > SMOOTHING_SAMPLES) samplesRef.current.shift()
      const smoothed = samplesRef.current.reduce((a, b) => a + b, 0) / samplesRef.current.length

      const tilt = smoothed - neutralRef.current

      // Re-arm logic: once a gesture fires, require the phone to return
      // close to neutral before it can fire again — prevents one big tilt
      // from being read as several rapid-fire triggers.
      if (!armedRef.current) {
        if (Math.abs(tilt) < RELEASE_THRESHOLD) armedRef.current = true
        return
      }

      const direction =
        tilt >  TILT_THRESHOLD ? 'correct' :   // forward / nose down
        tilt < -TILT_THRESHOLD ? 'pass'    :   // backward / nose up
        null

      if (!direction) {
        clearTimeout(holdTimerRef.current)
        holdDirectionRef.current = null
        return
      }
      if (holdDirectionRef.current === direction) return

      holdDirectionRef.current = direction
      clearTimeout(holdTimerRef.current)
      holdTimerRef.current = setTimeout(() => {
        const now = Date.now()
        if (now - lastTriggerRef.current < COOLDOWN_MS) return
        lastTriggerRef.current = now
        armedRef.current = false
        if (direction === 'correct') onCorrect?.()
        if (direction === 'pass')    onPass?.()
        holdDirectionRef.current = null
      }, STABLE_WINDOW_MS)
    }

    window.addEventListener('deviceorientation', handleOrientation, true)
    return () => {
      window.removeEventListener('deviceorientation', handleOrientation, true)
      clearTimeout(holdTimerRef.current)
    }
  }, [enabled, permission, landscape, onCorrect, onPass])

  return {
    permission,
    requestPermission,
    landscape,
    supported: typeof DeviceOrientationEvent !== 'undefined',
  }
}

export function useKeyboardFallback({ onCorrect, onPass, enabled = true }) {
  useEffect(() => {
    if (!enabled) return
    function handleKey(e) {
      if (e.key === 'ArrowDown' || e.key === 'j' || e.key === 'J') onCorrect?.()
      if (e.key === 'ArrowUp'   || e.key === 'k' || e.key === 'K') onPass?.()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [enabled, onCorrect, onPass])
}
