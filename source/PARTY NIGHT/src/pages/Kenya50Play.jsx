/**
 * Party Night — Kenya at 50
 * File: src/pages/Kenya50Play.jsx
 *
 * Team party game: 50s rounds, team guesses, 500pt win condition.
 * Phases: SETUP → HOW_TO_PLAY → REVEAL → PLAYING → ROUND_END → WIN
 */

import { useState, useEffect, useRef, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { useInfiniteCards } from '../hooks/useInfiniteCards'

// ── Card data ──────────────────────────────────────────────────────────────────
const KENYA50_DECK = [
  // Kenyan Cities & Towns
  { id:'k50-001', word:'Nairobi', category:'Cities & Towns', points:10, difficulty:'easy' },
  { id:'k50-002', word:'Mombasa', category:'Cities & Towns', points:10, difficulty:'easy' },
  { id:'k50-003', word:'Kisumu', category:'Cities & Towns', points:10, difficulty:'easy' },
  { id:'k50-004', word:'Nakuru', category:'Cities & Towns', points:10, difficulty:'easy' },
  { id:'k50-005', word:'Eldoret', category:'Cities & Towns', points:10, difficulty:'easy' },
  { id:'k50-006', word:'Thika', category:'Cities & Towns', points:10, difficulty:'easy' },
  { id:'k50-007', word:'Malindi', category:'Cities & Towns', points:10, difficulty:'medium' },
  { id:'k50-008', word:'Garissa', category:'Cities & Towns', points:10, difficulty:'medium' },
  { id:'k50-009', word:'Machakos', category:'Cities & Towns', points:10, difficulty:'medium' },
  { id:'k50-010', word:'Nyeri', category:'Cities & Towns', points:10, difficulty:'medium' },
  { id:'k50-011', word:'Iten — Home of Champions', category:'Cities & Towns', points:20, difficulty:'hard' },
  { id:'k50-012', word:'Lamu Old Town', category:'Cities & Towns', points:20, difficulty:'hard' },

  // Leaders & Historical Figures
  { id:'k50-020', word:'Jomo Kenyatta', category:'Leaders', points:10, difficulty:'easy' },
  { id:'k50-021', word:'Daniel arap Moi', category:'Leaders', points:10, difficulty:'easy' },
  { id:'k50-022', word:'Raila Odinga', category:'Leaders', points:10, difficulty:'easy' },
  { id:'k50-023', word:'Wangari Maathai', category:'Leaders', points:20, difficulty:'medium' },
  { id:'k50-024', word:'Dedan Kimathi', category:'Leaders', points:20, difficulty:'medium' },
  { id:'k50-025', word:'Oginga Odinga', category:'Leaders', points:20, difficulty:'medium' },
  { id:'k50-026', word:'Tom Mboya', category:'Leaders', points:20, difficulty:'hard' },
  { id:'k50-027', word:'Uhuru Kenyatta', category:'Leaders', points:10, difficulty:'easy' },
  { id:'k50-028', word:'William Ruto', category:'Leaders', points:10, difficulty:'easy' },
  { id:'k50-029', word:'Martha Karua', category:'Leaders', points:10, difficulty:'medium' },

  // Kenyan Slang (Sheng)
  { id:'k50-040', word:'Sema', category:'Sheng', points:10, difficulty:'easy' },
  { id:'k50-041', word:'Poa Kichizi kama ndizi', category:'Sheng', points:20, difficulty:'medium' },
  { id:'k50-042', word:'Mathree', category:'Sheng', points:10, difficulty:'easy' },
  { id:'k50-043', word:'Buda', category:'Sheng', points:10, difficulty:'easy' },
  { id:'k50-044', word:'Fiti', category:'Sheng', points:10, difficulty:'easy' },
  { id:'k50-045', word:'Ngeta', category:'Sheng', points:20, difficulty:'hard' },
  { id:'k50-046', word:'Mchongoano', category:'Sheng', points:20, difficulty:'medium' },
  { id:'k50-047', word:'Kujitengenezea', category:'Sheng', points:20, difficulty:'hard' },
  { id:'k50-048', word:'Sawa Kabisa', category:'Sheng', points:10, difficulty:'easy' },
  { id:'k50-049', word:'Mbona Unataka Drama', category:'Sheng', points:20, difficulty:'medium' },

  // Kenyan Food
  { id:'k50-060', word:'Nyama Choma', category:'Food', points:10, difficulty:'easy' },
  { id:'k50-061', word:'Ugali na Sukuma', category:'Food', points:10, difficulty:'easy' },
  { id:'k50-062', word:'Pilau', category:'Food', points:10, difficulty:'easy' },
  { id:'k50-063', word:'Mandazi', category:'Food', points:10, difficulty:'easy' },
  { id:'k50-064', word:'Mutura', category:'Food', points:20, difficulty:'medium' },
  { id:'k50-065', word:'Githeri Man', category:'Food', points:20, difficulty:'medium' },
  { id:'k50-066', word:'Mursik', category:'Food', points:20, difficulty:'hard' },
  { id:'k50-067', word:'Smokie Pasua', category:'Food', points:10, difficulty:'easy' },
  { id:'k50-068', word:'Chips Masala', category:'Food', points:10, difficulty:'easy' },
  { id:'k50-069', word:'Omena', category:'Food', points:10, difficulty:'medium' },

  // Music Artists
  { id:'k50-080', word:'Sauti Sol', category:'Music', points:10, difficulty:'easy' },
  { id:'k50-081', word:'Bien Aime Barasa', category:'Music', points:10, difficulty:'medium' },
  { id:'k50-082', word:'Khaligraph Jones', category:'Music', points:10, difficulty:'easy' },
  { id:'k50-083', word:'Otile Brown', category:'Music', points:10, difficulty:'easy' },
  { id:'k50-084', word:'Gengetone', category:'Music', points:20, difficulty:'medium' },
  { id:'k50-085', word:'Kayole Superstar', category:'Music', points:20, difficulty:'hard' },
  { id:'k50-086', word:'Nameless', category:'Music', points:20, difficulty:'medium' },
  { id:'k50-087', word:'Ethic Entertainment', category:'Music', points:20, difficulty:'medium' },
  { id:'k50-088', word:'Kansoul', category:'Music', points:20, difficulty:'hard' },
  { id:'k50-089', word:'Timmy TDat', category:'Music', points:10, difficulty:'medium' },

  // Landmarks
  { id:'k50-100', word:'Maasai Mara', category:'Landmarks', points:10, difficulty:'easy' },
  { id:'k50-101', word:'Mount Kenya', category:'Landmarks', points:10, difficulty:'easy' },
  { id:'k50-102', word:'Lake Turkana', category:'Landmarks', points:20, difficulty:'medium' },
  { id:'k50-103', word:'Nairobi National Park', category:'Landmarks', points:10, difficulty:'easy' },
  { id:'k50-104', word:'Hell\'s Gate', category:'Landmarks', points:20, difficulty:'medium' },
  { id:'k50-105', word:'Lake Nakuru', category:'Landmarks', points:10, difficulty:'medium' },
  { id:'k50-106', word:'Amboseli — Kilimanjaro views', category:'Landmarks', points:20, difficulty:'medium' },
  { id:'k50-107', word:'Diani Beach', category:'Landmarks', points:10, difficulty:'easy' },
  { id:'k50-108', word:'Karura Forest', category:'Landmarks', points:20, difficulty:'hard' },
  { id:'k50-109', word:'Rift Valley', category:'Landmarks', points:10, difficulty:'easy' },

  // Sports Legends
  { id:'k50-120', word:'Eliud Kipchoge', category:'Sports', points:10, difficulty:'easy' },
  { id:'k50-121', word:'Catherine Ndereba', category:'Sports', points:20, difficulty:'medium' },
  { id:'k50-122', word:'Harambee Stars', category:'Sports', points:10, difficulty:'easy' },
  { id:'k50-123', word:'Kenya Sevens', category:'Sports', points:10, difficulty:'easy' },
  { id:'k50-124', word:'David Rudisha', category:'Sports', points:20, difficulty:'medium' },
  { id:'k50-125', word:'Tegla Loroupe', category:'Sports', points:20, difficulty:'hard' },
  { id:'k50-126', word:'Kenya vs England — Rugby 7s final', category:'Sports', points:20, difficulty:'hard' },
  { id:'k50-127', word:'Conjestina Achieng', category:'Sports', points:20, difficulty:'hard' },

  // Culture & Traditions
  { id:'k50-140', word:'Harambee', category:'Culture', points:10, difficulty:'easy' },
  { id:'k50-141', word:'Maasai Jumping', category:'Culture', points:10, difficulty:'easy' },
  { id:'k50-142', word:'Luo Nyatiti', category:'Culture', points:20, difficulty:'hard' },
  { id:'k50-143', word:'Kikuyu Circumcision Ceremony', category:'Culture', points:20, difficulty:'hard' },
  { id:'k50-144', word:'Jamhuri Day', category:'Culture', points:10, difficulty:'medium' },
  { id:'k50-145', word:'Madaraka Day', category:'Culture', points:10, difficulty:'medium' },
  { id:'k50-146', word:'Kenyatta Day', category:'Culture', points:20, difficulty:'medium' },
  { id:'k50-147', word:'Safari Rally', category:'Culture', points:20, difficulty:'medium' },
  { id:'k50-148', word:'Nairobi Fashion Week', category:'Culture', points:10, difficulty:'medium' },

  // Wildlife
  { id:'k50-160', word:'Big Five', category:'Wildlife', points:10, difficulty:'easy' },
  { id:'k50-161', word:'Wildebeest Migration', category:'Wildlife', points:10, difficulty:'easy' },
  { id:'k50-162', word:'Flamingos at Lake Bogoria', category:'Wildlife', points:20, difficulty:'medium' },
  { id:'k50-163', word:'Baby elephant orphanage — Sheldrick', category:'Wildlife', points:20, difficulty:'hard' },
  { id:'k50-164', word:'Northern white rhino', category:'Wildlife', points:20, difficulty:'hard' },
]

const ROUND_SECONDS = 50
const WIN_SCORE     = 500

const TEAM_COLORS = [
  { main: '#ff2d6b', rgb: '255,45,107',   bg: 'rgba(255,45,107,0.15)' },
  { main: '#00f5d4', rgb: '0,245,212',    bg: 'rgba(0,245,212,0.12)' },
  { main: '#ffd60a', rgb: '255,214,10',   bg: 'rgba(255,214,10,0.12)' },
  { main: '#9b5de5', rgb: '155,93,229',   bg: 'rgba(155,93,229,0.15)' },
  { main: '#ff6b35', rgb: '255,107,53',   bg: 'rgba(255,107,53,0.12)' },
  { main: '#3a86ff', rgb: '58,134,255',   bg: 'rgba(58,134,255,0.12)' },
]

const PHASE = {
  SETUP:       'setup',
  HOW_TO_PLAY: 'how_to_play',
  REVEAL:      'reveal',
  PLAYING:     'playing',
  ROUND_END:   'round_end',
  WIN:         'win',
}

// ══════════════════════════════════════════════════════════════════════════════
export default function Kenya50Play() {
  const navigate = useNavigate();

  const [phase,       setPhase]       = useState(PHASE.SETUP)
  const [teams,       setTeams]       = useState([
    { id: 1, name: 'Team A', score: 0, color: TEAM_COLORS[0] },
    { id: 2, name: 'Team B', score: 0, color: TEAM_COLORS[1] },
  ])
  const [scoringMode, setScoringMode] = useState('checklist') // 'checklist' | 'live'
  const [activeTeam,  setActiveTeam]  = useState(0)  // index
  const [round,       setRound]       = useState(1)
  const [timeLeft,    setTimeLeft]    = useState(ROUND_SECONDS)
  const [roundPoints, setRoundPoints] = useState(0)
  const [lastResult,  setLastResult]  = useState([]) // [{word, points}]
  const [checked,     setChecked]     = useState([]) // checklist ticks, parallel to lastResult
  const [winner,      setWinner]      = useState(null)
  const [cardFlipped, setCardFlipped] = useState(false)

  const timerRef    = useRef(null)
  const roundLogRef = useRef([])

  const { card, markCorrect, markSkip } = useInfiniteCards(KENYA50_DECK)

  const currentTeam = teams[activeTeam]

  // ── Timer ──────────────────────────────────────────────────────────────────
  function startTimer() {
    clearInterval(timerRef.current)
    setTimeLeft(ROUND_SECONDS)
    timerRef.current = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) { clearInterval(timerRef.current); endRound(); return 0 }
        return t - 1
      })
    }, 1000)
  }

  useEffect(() => () => clearInterval(timerRef.current), [])

  // ── Correct ────────────────────────────────────────────────────────────────
  function handleCorrect() {
    const pts = card?.points ?? 10
    if (scoringMode === 'live') {
      // Live mode: tick immediately, add to score in real time
      roundLogRef.current.push({ word: card?.word ?? '—', category: card?.category ?? '', points: pts, outcome: 'correct' })
      setRoundPoints(p => p + pts)
    } else {
      // Checklist mode: just log the word — scoring happens after round on the checklist
      roundLogRef.current.push({ word: card?.word ?? '—', category: card?.category ?? '', points: pts, outcome: 'seen' })
    }
    markCorrect()
  }

  // ── Skip ───────────────────────────────────────────────────────────────────
  function handleSkip() {
    roundLogRef.current.push({ word: card?.word ?? '—', category: card?.category ?? '', points: card?.points ?? 10, outcome: 'skip' })
    markSkip()
  }

  // ── End round ──────────────────────────────────────────────────────────────
  function endRound() {
    clearInterval(timerRef.current)
    const log = [...roundLogRef.current]
    setLastResult(log)

    if (scoringMode === 'live') {
      // Live: scores already applied during play
      const earned = log.filter(r => r.outcome === 'correct').reduce((s, r) => s + r.points, 0)
      const updated = teams.map((t, i) => i === activeTeam ? { ...t, score: t.score + earned } : t)
      setTeams(updated)
      const winning = updated.find(t => t.score >= WIN_SCORE)
      if (winning) { setWinner(winning); setPhase(PHASE.WIN); return }
      setPhase(PHASE.ROUND_END)
    } else {
      // Checklist mode: pre-tick all non-skipped cards, let user verify
      const initialChecked = log.map(r => r.outcome === 'seen')
      setChecked(initialChecked)
      setPhase(PHASE.ROUND_END)
    }
  }

  // ── Next team ──────────────────────────────────────────────────────────────
  function nextTeam() {
    roundLogRef.current = []
    setRoundPoints(0)
    setCardFlipped(false)
    setChecked([])
    setLastResult([])
    setActiveTeam(i => (i + 1) % teams.length)
    if (activeTeam === teams.length - 1) setRound(r => r + 1)
    setPhase(PHASE.REVEAL)
  }

  // ══════════════════════════════════════════════════════════════════════════
  // SETUP SCREEN
  // ══════════════════════════════════════════════════════════════════════════
  if (phase === PHASE.SETUP) {
    return (
      <SetupScreen
        teams={teams}
        setTeams={setTeams}
        scoringMode={scoringMode}
        setScoringMode={setScoringMode}
        onStart={() => setPhase(PHASE.HOW_TO_PLAY)}
        onLeave={() => navigate('/home')}
      />
    )
  }

  // ══════════════════════════════════════════════════════════════════════════
  // HOW TO PLAY
  // ══════════════════════════════════════════════════════════════════════════
  if (phase === PHASE.HOW_TO_PLAY) {
    return (
      <HowToPlay
        onStart={() => setPhase(PHASE.REVEAL)}
        onLeave={() => navigate('/home')}
      />
    )
  }

  // ══════════════════════════════════════════════════════════════════════════
  // REVEAL — flip card to start
  // ══════════════════════════════════════════════════════════════════════════
  if (phase === PHASE.REVEAL) {
    return (
      <div style={screen('var(--bg-base)')}>
        <LeaveGameBtn onLeave={() => { clearInterval(timerRef.current); navigate('/home') }} />
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', paddingTop: 'calc(env(safe-area-inset-top, 0px) + 32px)', padding: '0 24px', textAlign: 'center' }}>
          <div style={{ fontFamily: "'Inter',sans-serif", fontSize: '11px', fontWeight: 600, color: 'rgba(255,255,255,0.28)', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '12px' }}>
            Round {round} · {currentTeam.name}
          </div>

          {/* Card flip */}
          <div
            onClick={() => {
              if (!cardFlipped) {
                setCardFlipped(true)
              } else {
                setPhase(PHASE.PLAYING)
                startTimer()
              }
            }}
            style={{
              width: 260, height: 160,
              borderRadius: '20px',
              background: cardFlipped
                ? `linear-gradient(135deg, ${currentTeam.color.bg}, #12121a)`
                : `linear-gradient(135deg, ${currentTeam.color.main}40, ${currentTeam.color.main}20)`,
              border: `2px solid ${currentTeam.color.main}${cardFlipped ? '60' : ''}`,
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer', transition: 'all 0.35s ease',
              marginBottom: '28px',
              boxShadow: `0 8px 40px ${currentTeam.color.main}30`,
            }}
          >
            {!cardFlipped ? (
              <>
                <div style={{ fontSize: '40px', marginBottom: '8px' }}>🇰🇪</div>
                <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: '15px', color: 'rgba(255,255,255,0.6)' }}>TAP TO REVEAL</div>
              </>
            ) : (
              <>
                <div style={{ fontSize: '10px', color: 'rgba(255,255,255,0.3)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '6px' }}>{card?.category}</div>
                <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: '20px', color: 'var(--text-primary)', textAlign: 'center', padding: '0 16px', lineHeight: 1.3 }}>{card?.word}</div>
                <div style={{ marginTop: '8px', fontSize: '11px', color: currentTeam.color.main, fontWeight: 700 }}>+{card?.points}pts</div>
              </>
            )}
          </div>

          <h2 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: '24px', color: 'var(--text-primary)', marginBottom: '8px' }}>
            {cardFlipped ? 'Ready to go!' : `${currentTeam.name}'s Turn`}
          </h2>
          <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.38)', marginBottom: '28px', lineHeight: 1.6, maxWidth: 280 }}>
            {cardFlipped
              ? 'Tap below to start the 50-second round!'
              : 'Tap the card — only the Describer should see it.'}
          </p>

          {cardFlipped && (
            <button
              onClick={() => { setPhase(PHASE.PLAYING); startTimer() }}
              style={{ ...btn(currentTeam.color.main), width: '100%' }}
            >
              ▶ START 50 SECONDS!
            </button>
          )}
        </div>

        {/* Team scores */}
        <ScoreStrip teams={teams} activeIdx={activeTeam} />
      </div>
    )
  }

  // ══════════════════════════════════════════════════════════════════════════
  // PLAYING
  // ══════════════════════════════════════════════════════════════════════════
  if (phase === PHASE.PLAYING) {
    const urgent     = timeLeft <= 10
    const timerColor = urgent ? '#ff2d6b' : timeLeft <= 20 ? '#ffd60a' : currentTeam.color.main
    const pct        = (timeLeft / ROUND_SECONDS) * 100

    return (
      <div style={{ ...screen('#07040a'), justifyContent: 'space-between' }}>
        <style>{`
          @keyframes urgentPulse{0%,100%{opacity:1}50%{opacity:0.55}}
          @keyframes cardSlide{0%{opacity:0;transform:translateY(16px)}100%{opacity:1;transform:translateY(0)}}
        `}</style>

        {/* Header */}
        <div style={{ flexShrink: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 16px 8px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{ width: 10, height: 10, borderRadius: '50%', background: currentTeam.color.main }} />
              <span style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: '14px', color: 'rgba(255,255,255,0.7)' }}>{currentTeam.name}</span>
            </div>
            <LeaveGameBtn onLeave={() => { clearInterval(timerRef.current); navigate('/home') }} compact />
            <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: '18px', color: '#39ff14', letterSpacing: '0.04em' }}>
              +{roundPoints}pts
            </div>
          </div>

          {/* Timer bar */}
          <div style={{ height: '6px', background: 'rgba(255,255,255,0.06)' }}>
            <div style={{ height: '100%', width: pct + '%', background: timerColor, boxShadow: `0 0 8px ${timerColor}`, transition: 'width 1s linear, background 0.3s' }} />
          </div>

          {/* Big timer */}
          <div style={{ textAlign: 'center', padding: '10px 0 4px' }}>
            <span style={{
              fontFamily: "'Bebas Neue',sans-serif", fontSize: '72px', lineHeight: 1,
              color: timerColor, transition: 'color 0.3s',
              animation: urgent ? 'urgentPulse 0.8s ease-in-out infinite' : 'none',
              textShadow: urgent ? `0 0 30px ${timerColor}` : 'none',
            }}>{timeLeft}</span>
          </div>
        </div>

        {/* Word */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', paddingTop: 'calc(env(safe-area-inset-top, 0px) + 8px)', padding: '0 24px' }}>
          <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.25)', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '10px' }}>
            {card?.category} · <span style={{ color: currentTeam.color.main }}>{card?.points}pts</span>
          </div>

          <div
            key={card?.id}
            style={{
              fontFamily: "'Syne',sans-serif", fontWeight: 800,
              fontSize: 'clamp(30px, 8vw, 56px)',
              color: 'var(--text-primary)', textAlign: 'center', lineHeight: 1.2,
              letterSpacing: '-0.02em',
              animation: 'cardSlide 0.2s ease both',
            }}
          >
            {card?.word}
          </div>
        </div>

        {/* Buttons */}
        <div style={{ padding: '8px 16px 32px', display: 'flex', gap: '12px', flexShrink: 0 }}>
          <button onClick={handleSkip} style={{
            flex: 1, height: '68px', borderRadius: '16px',
            background: 'rgba(255,107,53,0.1)', border: '2px solid rgba(255,107,53,0.3)',
            fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: '15px',
            color: '#ff6b35', cursor: 'pointer', letterSpacing: '0.04em',
          }}>
            ⏭ SKIP
          </button>
          {scoringMode === 'live' ? (
            <button onClick={handleCorrect} style={{
              flex: 2, height: '68px', borderRadius: '16px',
              background: currentTeam.color.main, border: 'none',
              fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: '18px',
              color: 'var(--bg-base)', cursor: 'pointer', letterSpacing: '0.04em',
              boxShadow: `0 4px 24px rgba(${currentTeam.color.rgb},0.45)`,
            }}>
              ✅ CORRECT!
            </button>
          ) : (
            <button onClick={handleCorrect} style={{
              flex: 2, height: '68px', borderRadius: '16px',
              background: currentTeam.color.main, border: 'none',
              fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: '18px',
              color: 'var(--bg-base)', cursor: 'pointer', letterSpacing: '0.04em',
              boxShadow: `0 4px 24px rgba(${currentTeam.color.rgb},0.45)`,
            }}>
              ▶ NEXT
            </button>
          )}
        </div>
      </div>
    )
  }

  // ══════════════════════════════════════════════════════════════════════════
  // ROUND END — checklist or live summary
  // ══════════════════════════════════════════════════════════════════════════
  if (phase === PHASE.ROUND_END) {
    const seenCards = lastResult.filter(r => r.outcome !== 'skip')
    const skipped   = lastResult.filter(r => r.outcome === 'skip')

    // Checklist: compute earned from ticked items
    const checklistEarned = seenCards.reduce((s, r, i) => s + (checked[lastResult.indexOf(r)] ? r.points : 0), 0)
    const liveEarned      = lastResult.filter(r => r.outcome === 'correct').reduce((s, r) => s + r.points, 0)
    const earned = scoringMode === 'checklist' ? checklistEarned : liveEarned

    function confirmChecklist() {
      const updated = teams.map((t, i) => i === activeTeam ? { ...t, score: t.score + earned } : t)
      setTeams(updated)
      const winning = updated.find(t => t.score >= WIN_SCORE)
      if (winning) { setWinner(winning); setPhase(PHASE.WIN) }
      else nextTeam()
    }

    return (
      <div style={screen('var(--bg-base)')}>
        <LeaveGameBtn onLeave={() => navigate('/home')} />
        <div style={{ flex: 1, padding: '16px 18px 120px', overflowY: 'auto' }}>

          {/* Header */}
          <div style={{ textAlign: 'center', marginBottom: '20px' }}>
            <h2 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: '22px', color: 'var(--text-primary)', marginBottom: '4px' }}>
              {currentTeam.name}'s Round
            </h2>
            <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.35)' }}>
              {scoringMode === 'checklist'
                ? 'Tick every word the team actually got right 👇'
                : `${liveEarned} pts earned this round`}
            </p>
          </div>

          {/* Checklist / Summary */}
          {scoringMode === 'checklist' ? (
            <>
              {seenCards.length === 0 && (
                <div style={{ textAlign: 'center', padding: '32px 0', fontSize: '14px', color: 'rgba(255,255,255,0.3)' }}>
                  No words shown this round 😬
                </div>
              )}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '16px' }}>
                {lastResult.map((r, i) => {
                  if (r.outcome === 'skip') return null
                  const ticked = checked[i] ?? false
                  return (
                    <button
                      key={i}
                      onClick={() => setChecked(c => c.map((v, ci) => ci === i ? !v : v))}
                      style={{
                        display: 'flex', alignItems: 'center', gap: '12px',
                        padding: '13px 14px', borderRadius: '12px',
                        background: ticked ? `${currentTeam.color.bg}` : 'var(--bg-surface)',
                        border: `1.5px solid ${ticked ? currentTeam.color.main + '60' : 'rgba(255,255,255,0.07)'}`,
                        cursor: 'pointer', textAlign: 'left', transition: 'all 0.15s',
                        WebkitTapHighlightColor: 'transparent',
                      }}
                    >
                      {/* Checkbox */}
                      <div style={{
                        width: '24px', height: '24px', borderRadius: '6px', flexShrink: 0,
                        background: ticked ? currentTeam.color.main : 'rgba(255,255,255,0.06)',
                        border: `2px solid ${ticked ? currentTeam.color.main : 'rgba(255,255,255,0.15)'}`,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: '13px', transition: 'all 0.15s',
                      }}>
                        {ticked ? '✓' : ''}
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: '15px', color: ticked ? '#fff' : 'rgba(255,255,255,0.5)' }}>
                          {r.word}
                        </div>
                        <div style={{ fontSize: '10px', color: 'rgba(255,255,255,0.25)', marginTop: '2px' }}>{r.category}</div>
                      </div>
                      <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: '18px', color: ticked ? currentTeam.color.main : 'rgba(255,255,255,0.2)', letterSpacing: '0.04em' }}>
                        +{r.points}
                      </div>
                    </button>
                  )
                })}
              </div>

              {/* Skipped */}
              {skipped.length > 0 && (
                <div style={{ marginBottom: '16px' }}>
                  <div style={{ fontSize: '10px', fontWeight: 600, color: 'rgba(255,255,255,0.2)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '8px' }}>
                    Skipped ({skipped.length})
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                    {skipped.map((r, i) => (
                      <span key={i} style={{ padding: '4px 10px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: '100px', fontSize: '12px', color: 'rgba(255,255,255,0.25)' }}>
                        {r.word}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </>
          ) : (
            // Live mode summary
            <div style={{ display: 'flex', flexDirection: 'column', gap: '7px', marginBottom: '20px' }}>
              {lastResult.map((r, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 14px', borderRadius: '11px', background: 'var(--bg-surface)', border: `1px solid ${r.outcome === 'correct' ? 'rgba(57,255,20,0.15)' : 'rgba(255,255,255,0.05)'}` }}>
                  <span style={{ fontSize: '16px' }}>{r.outcome === 'correct' ? '✅' : '⏭️'}</span>
                  <span style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: '14px', color: r.outcome === 'correct' ? '#fff' : 'rgba(255,255,255,0.35)', flex: 1 }}>{r.word}</span>
                  {r.outcome === 'correct' && <span style={{ fontSize: '11px', fontWeight: 700, color: currentTeam.color.main }}>+{r.points}</span>}
                </div>
              ))}
            </div>
          )}

          <ScoreStrip teams={teams} activeIdx={activeTeam} />
        </div>

        {/* Footer */}
        <div style={{ position: 'fixed', bottom: 0, left: 0, right: 0, padding: '10px 18px 28px', background: 'linear-gradient(to top, #0a0a0f 80%, transparent)', zIndex: 10 }}>
          {/* Total */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px', padding: '10px 14px', background: currentTeam.color.bg, borderRadius: '12px', border: `1px solid ${currentTeam.color.main}40` }}>
            <span style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: '13px', color: 'rgba(255,255,255,0.6)' }}>
              {scoringMode === 'checklist' ? `${checked.filter(Boolean).length} correct` : 'Round total'}
            </span>
            <span style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: '28px', color: currentTeam.color.main, letterSpacing: '0.04em' }}>
              +{earned} pts
            </span>
          </div>
          <button onClick={scoringMode === 'checklist' ? confirmChecklist : nextTeam} style={{ ...btn(teams[(activeTeam + 1) % teams.length].color.main), width: '100%', color: 'var(--bg-base)' }}>
            {scoringMode === 'checklist' ? `CONFIRM & PASS TO ${teams[(activeTeam + 1) % teams.length].name.toUpperCase()} →` : `NEXT: ${teams[(activeTeam + 1) % teams.length].name} →`}
          </button>
        </div>
      </div>
    )
  }

  // ══════════════════════════════════════════════════════════════════════════
  // WIN
  // ══════════════════════════════════════════════════════════════════════════
  if (phase === PHASE.WIN) {
    return <WinScreen winner={winner} teams={teams} onPlayAgain={() => { setTeams(t => t.map(tm => ({ ...tm, score: 0 }))); setRound(1); setActiveTeam(0); setPhase(PHASE.REVEAL) }} onHome={() => navigate('/home')} />
  }

  return null
}

// ═══════════════════════════════════════════════════════════════════════════
// Sub-screens
// ═══════════════════════════════════════════════════════════════════════════

function SetupScreen({ teams, setTeams, scoringMode, setScoringMode, onStart, onLeave }) {
  const [editingId, setEditingId] = useState(null)

  function addTeam() {
    if (teams.length >= 6) return
    const id = Date.now()
    setTeams(t => [...t, { id, name: `Team ${String.fromCharCode(65 + t.length)}`, score: 0, color: TEAM_COLORS[t.length % TEAM_COLORS.length] }])
  }

  function updateName(id, name) {
    setTeams(t => t.map(tm => tm.id === id ? { ...tm, name } : tm))
  }

  function removeTeam(id) {
    if (teams.length <= 2) return
    setTeams(t => t.filter(tm => tm.id !== id))
  }

  return (
    <div style={screen('var(--bg-base)')}>
      <div style={{ padding: '20px 18px 100px', overflowY: 'auto' }}>
        <button onClick={onLeave} style={leaveStyle}>← HOME</button>

        <div style={{ textAlign: 'center', margin: '20px 0 28px' }}>
          <div style={{ fontSize: '48px', marginBottom: '10px' }}>🇰🇪</div>
          <h1 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: '30px', color: 'var(--text-primary)', letterSpacing: '-0.02em', marginBottom: '6px' }}>KENYA AT 50</h1>
          <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.35)', lineHeight: 1.5 }}>Set up your teams then battle it out!</p>
        </div>

        <div style={{ fontSize: '10px', fontWeight: 600, color: 'rgba(255,255,255,0.28)', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '10px' }}>Teams ({teams.length}/6)</div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '12px' }}>
          {teams.map(team => (
            <div key={team.id} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '12px 14px', background: 'var(--bg-surface)', border: `1.5px solid ${editingId === team.id ? team.color.main : 'rgba(255,255,255,0.07)'}`, borderRadius: '12px', transition: 'border-color 0.2s' }}>
              <div style={{ width: 12, height: 12, borderRadius: '50%', background: team.color.main, flexShrink: 0 }} />
              <input
                value={team.name}
                onFocus={() => setEditingId(team.id)}
                onBlur={() => setEditingId(null)}
                onChange={e => updateName(team.id, e.target.value)}
                maxLength={20}
                style={{ flex: 1, background: 'none', border: 'none', outline: 'none', fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: '15px', color: 'var(--text-primary)', caretColor: team.color.main }}
              />
              {teams.length > 2 && (
                <button onClick={() => removeTeam(team.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(255,255,255,0.25)', fontSize: '18px', padding: '4px', lineHeight: 1 }}>✕</button>
              )}
            </div>
          ))}
        </div>

        {teams.length < 6 && (
          <button onClick={addTeam} style={{ width: '100%', height: '48px', borderRadius: '12px', background: 'rgba(255,255,255,0.05)', border: '1px dashed rgba(255,255,255,0.15)', cursor: 'pointer', fontFamily: "'Inter',sans-serif", fontWeight: 600, fontSize: '13px', color: 'rgba(255,255,255,0.4)', marginBottom: '20px' }}>
            + Add Team
          </button>
        )}

        <div style={{ background: 'rgba(255,214,10,0.05)', border: '1px solid rgba(255,214,10,0.15)', borderRadius: '14px', padding: '14px 16px', marginBottom: '12px' }}>
          <div style={{ fontSize: '11px', fontWeight: 700, color: 'rgba(255,255,255,0.4)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '10px' }}>Scoring Mode</div>
          {[
            { key: 'checklist', icon: '☑️', label: 'Checklist after round', desc: 'All words shown — tick which ones were actually guessed at the end' },
            { key: 'live',      icon: '⚡', label: 'Tap CORRECT as you go', desc: 'Classic mode — tap correct in real time during the 50s' },
          ].map(opt => (
            <button
              key={opt.key}
              onClick={() => setScoringMode(opt.key)}
              style={{
                width: '100%', display: 'flex', alignItems: 'flex-start', gap: '12px',
                padding: '11px 12px', borderRadius: '10px', cursor: 'pointer',
                background: scoringMode === opt.key ? 'rgba(255,214,10,0.1)' : 'rgba(255,255,255,0.03)',
                border: `1.5px solid ${scoringMode === opt.key ? 'rgba(255,214,10,0.45)' : 'rgba(255,255,255,0.07)'}`,
                marginBottom: '7px', textAlign: 'left', transition: 'all 0.15s',
                WebkitTapHighlightColor: 'transparent',
              }}
            >
              <span style={{ fontSize: '18px', flexShrink: 0, marginTop: '1px' }}>{opt.icon}</span>
              <div>
                <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: '13px', color: scoringMode === opt.key ? '#ffd60a' : 'rgba(255,255,255,0.6)', marginBottom: '2px' }}>{opt.label}</div>
                <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.3)', lineHeight: 1.4 }}>{opt.desc}</div>
              </div>
            </button>
          ))}
        </div>

        <div style={{ background: 'rgba(255,214,10,0.08)', border: '1px solid rgba(255,214,10,0.2)', borderRadius: '12px', padding: '12px 14px', fontSize: '12.5px', color: 'rgba(255,214,10,0.75)', lineHeight: 1.5, marginBottom: '8px' }}>
          🏆 First team to <strong style={{ color: '#ffd60a' }}>500 points</strong> wins! · 50 seconds per round · Correct = 10–20pts
        </div>
      </div>

      <div style={{ position: 'fixed', bottom: 0, left: 0, right: 0, padding: '14px 18px 28px', background: 'linear-gradient(to top, #0a0a0f 72%, transparent)', zIndex: 10 }}>
        <button onClick={onStart} style={{ ...btn('#ffd60a'), width: '100%', color: 'var(--bg-base)' }}>
          START GAME →
        </button>
      </div>
    </div>
  )
}

function HowToPlay({ onStart, onLeave }) {
  const rules = [
    { icon: '🎯', title: 'One Describer per round', desc: 'One player from the active team describes — acts, talks, gestures, does anything.' },
    { icon: '👥', title: 'Team shouts guesses', desc: 'The rest of the team shouts answers. Describer taps ✅ when correct.' },
    { icon: '⏱️', title: '50 seconds per round', desc: 'Get as many cards as possible before time runs out.' },
    { icon: '🇰🇪', title: '10–20 points per card', desc: 'Normal cards = 10pts. Special cultural cards = 20pts.' },
    { icon: '🏆', title: 'First to 500 points wins', desc: 'Teams alternate. Every team gets equal turns.' },
    { icon: '🔄', title: 'Cards never run out', desc: 'Infinite deck — the game goes until someone hits 500.' },
  ]

  return (
    <div style={screen('var(--bg-base)')}>
      <div style={{ padding: '20px 18px 100px', overflowY: 'auto' }}>
        <button onClick={onLeave} style={leaveStyle}>← BACK</button>

        <div style={{ textAlign: 'center', margin: '16px 0 24px' }}>
          <div style={{ fontSize: '40px', marginBottom: '8px' }}>📖</div>
          <h2 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: '26px', color: 'var(--text-primary)' }}>HOW TO PLAY</h2>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '9px', marginBottom: '12px' }}>
          {rules.map(r => (
            <div key={r.title} style={{ display: 'flex', gap: '12px', padding: '13px 14px', background: 'var(--bg-surface)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: '12px' }}>
              <span style={{ fontSize: '22px', flexShrink: 0 }}>{r.icon}</span>
              <div>
                <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: '14px', color: 'var(--text-primary)', marginBottom: '3px' }}>{r.title}</div>
                <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)', lineHeight: 1.5 }}>{r.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ position: 'fixed', bottom: 0, left: 0, right: 0, padding: '14px 18px 28px', background: 'linear-gradient(to top, #0a0a0f 72%, transparent)', zIndex: 10 }}>
        <button onClick={onStart} style={{ ...btn('#ffd60a'), width: '100%', color: 'var(--bg-base)' }}>LET'S PLAY! 🇰🇪</button>
      </div>
    </div>
  )
}

function ScoreStrip({ teams, activeIdx }) {
  return (
    <div style={{ display: 'flex', gap: '8px', padding: '10px 0' }}>
      {teams.map((t, i) => (
        <div key={t.id} style={{ flex: 1, padding: '10px 8px', background: i === activeIdx ? t.color.bg : 'var(--bg-surface)', border: `1px solid ${i === activeIdx ? t.color.main + '50' : 'rgba(255,255,255,0.06)'}`, borderRadius: '10px', textAlign: 'center', transition: 'all 0.3s' }}>
          <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: '24px', color: i === activeIdx ? t.color.main : '#fff', lineHeight: 1 }}>{t.score}</div>
          <div style={{ fontSize: '10px', fontWeight: 600, color: 'rgba(255,255,255,0.35)', marginTop: '2px', letterSpacing: '0.04em', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{t.name}</div>
          {/* Progress to 500 */}
          <div style={{ height: '3px', background: 'rgba(255,255,255,0.08)', borderRadius: '2px', marginTop: '6px', overflow: 'hidden' }}>
            <div style={{ height: '100%', width: Math.min(100, (t.score / WIN_SCORE) * 100) + '%', background: t.color.main, borderRadius: '2px', transition: 'width 0.5s' }} />
          </div>
        </div>
      ))}
    </div>
  )
}

function WinScreen({ winner, teams, onPlayAgain, onHome }) {
  return (
    <div style={{ ...screen('var(--bg-base)'), alignItems: 'center', justifyContent: 'center', textAlign: 'center', paddingTop: 'calc(env(safe-area-inset-top, 0px) + 32px)', padding: '0 24px' }}>
      <div style={{ fontSize: '80px', marginBottom: '16px', animation: 'bounce 1s ease-in-out infinite' }}>🏆</div>
      <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: '60px', color: winner.color.main, letterSpacing: '0.04em', lineHeight: 1, marginBottom: '8px' }}>
        {winner.name.toUpperCase()}
      </div>
      <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: '18px', color: 'var(--text-primary)', marginBottom: '24px' }}>WINS KENYA AT 50! 🇰🇪</div>
      <div style={{ background: winner.color.bg, border: `1px solid ${winner.color.main}50`, borderRadius: '14px', padding: '16px 24px', marginBottom: '32px' }}>
        <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: '52px', color: winner.color.main, lineHeight: 1 }}>{winner.score}</div>
        <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)', fontWeight: 600, letterSpacing: '0.06em' }}>TOTAL POINTS</div>
      </div>
      <div style={{ display: 'flex', gap: '10px', width: '100%' }}>
        <button onClick={onHome} style={{ flex: 1, height: '52px', borderRadius: '12px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', cursor: 'pointer', fontFamily: "'Inter',sans-serif", fontWeight: 600, fontSize: '13px', color: 'rgba(255,255,255,0.5)' }}>🏠 Home</button>
        <button onClick={onPlayAgain} style={{ flex: 1, height: '52px', borderRadius: '12px', background: winner.color.main, border: 'none', cursor: 'pointer', fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: '14px', color: 'var(--bg-base)', letterSpacing: '0.04em' }}>↺ PLAY AGAIN</button>
      </div>
      <style>{`@keyframes bounce{0%,100%{transform:translateY(0)}50%{transform:translateY(-12px)}}`}</style>
    </div>
  )
}

function LeaveGameBtn({ onLeave, compact = false }) {
  const [confirm, setConfirm] = useState(false)
  if (compact) return (
    <button
      onClick={() => { if (confirm) onLeave(); else { setConfirm(true); setTimeout(() => setConfirm(false), 2000) } }}
      style={{ background: 'rgba(255,45,107,0.08)', border: '1px solid rgba(255,45,107,0.2)', borderRadius: '7px', padding: '5px 10px', cursor: 'pointer', fontSize: '11px', fontWeight: 700, color: confirm ? '#ff2d6b' : 'rgba(255,255,255,0.35)', fontFamily: "'Inter',sans-serif", letterSpacing: '0.04em', transition: 'all 0.2s' }}>
      {confirm ? 'CONFIRM?' : '✕ LEAVE'}
    </button>
  )
  return (
    <button onClick={onLeave} style={leaveStyle}>✕ LEAVE GAME</button>
  )
}

// ── Style helpers ──────────────────────────────────────────────────────────────
function screen(bg) {
  return { height: '100%', background: bg, color: 'var(--text-primary)', display: 'flex', flexDirection: 'column', fontFamily: "'Inter',sans-serif", position: 'relative', overflowX: 'hidden' }
}

function btn(color) {
  return { height: '58px', borderRadius: '14px', background: color, border: 'none', cursor: 'pointer', fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: '16px', color: 'var(--text-primary)', letterSpacing: '0.05em', boxShadow: `0 4px 24px ${color}50` }
}

const leaveStyle = {
  background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.09)', borderRadius: '8px',
  padding: '7px 14px', cursor: 'pointer', fontSize: '11px', fontWeight: 700,
  color: 'rgba(255,255,255,0.35)', fontFamily: "'Inter',sans-serif", letterSpacing: '0.04em', marginBottom: '4px',
}
