/**
 * Party Night — App Router
 */
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { GameProvider, useGame } from './context/GameContext'
import { ThemeProvider }         from './context/ThemeContext'

import SplashScreen    from './pages/SplashScreen'
import Home            from './pages/Home'
import Settings        from './pages/Settings'
import PlayerSetup     from './pages/PlayerSetup'
import GameSettings    from './pages/GameSettings'
import Gameplay        from './pages/Gameplay'
import CharadesHeadsUp from './pages/CharadesHeadsUp'
import KenyaTrivia     from './pages/KenyaTrivia'
import Kenya50Play     from './pages/Kenya50Play'
import MafiaPlay       from './pages/MafiaPlay'
import FiveSecondPlay   from './pages/FiveSecondPlay'
import ImpostorPlay     from './pages/ImpostorPlay'
import NaughtyDoDo     from './pages/NaughtyDoDo'
import Scoreboard      from './pages/Scoreboard'
import UnajuaHub       from './pages/UnajuaHub'
import QuizPlay        from './pages/QuizPlay'

function RequirePlayers({ children }) {
  const { players } = useGame()
  if (players.length === 0) return <Navigate to="/home" replace />
  return children
}

function ScrollReset() {
  const { pathname } = useLocation()
  useEffect(() => window.scrollTo(0, 0), [pathname])
  return null
}

function Wrap({ children }) {
  const { pathname } = useLocation()
  return (
    <div key={pathname} className="page" style={{ animation:'pageIn 0.26s cubic-bezier(0.22,1,0.36,1) both' }}>
      <style>{`@keyframes pageIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}`}</style>
      {children}
    </div>
  )
}

// GameWrap: fully locked screen — no scroll, no touch-pan, fixed to viewport.
// Used for all active gameplay routes where the screen must never move.
function GameWrap({ children }) {
  const { pathname } = useLocation()
  return (
    <div key={pathname} className="game-screen" style={{ animation:'pageIn 0.26s cubic-bezier(0.22,1,0.36,1) both' }}>
      <style>{`@keyframes pageIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}`}</style>
      {children}
    </div>
  )
}

function AppRoutes() {
  return (
    <>
      <ScrollReset />
      <Routes>
        <Route path="/"                      element={<SplashScreen />} />
        <Route path="/home"                  element={<Wrap><Home /></Wrap>} />
        <Route path="/settings"              element={<Wrap><Settings /></Wrap>} />
        <Route path="/setup/:gameId"         element={<Wrap><PlayerSetup /></Wrap>} />
        <Route path="/game-settings/:gameId" element={<Wrap><RequirePlayers><GameSettings /></RequirePlayers></Wrap>} />

        {/* Prompt games */}
        <Route path="/play/truth-dare"       element={<GameWrap><RequirePlayers><Gameplay gameId="truth-dare"  /></RequirePlayers></GameWrap>} />
        <Route path="/play/wyr"              element={<GameWrap><RequirePlayers><Gameplay gameId="wyr"         /></RequirePlayers></GameWrap>} />
        <Route path="/play/nhie"             element={<GameWrap><RequirePlayers><Gameplay gameId="nhie"        /></RequirePlayers></GameWrap>} />
        <Route path="/play/do-drink"         element={<GameWrap><RequirePlayers><Gameplay gameId="do-drink"    /></RequirePlayers></GameWrap>} />
        <Route path="/play/dare-dare"        element={<GameWrap><RequirePlayers><Gameplay gameId="dare-dare"   /></RequirePlayers></GameWrap>} />
        <Route path="/play/naughty"          element={<GameWrap><RequirePlayers><NaughtyDoDo /></RequirePlayers></GameWrap>} />

        {/* Charades / Unajua Heads Up */}
        <Route path="/play/charades"         element={<GameWrap><RequirePlayers><CharadesHeadsUp /></RequirePlayers></GameWrap>} />
        <Route path="/play/reverse-charades" element={<GameWrap><RequirePlayers><CharadesHeadsUp reverse /></RequirePlayers></GameWrap>} />
        <Route path="/play/unajua-headsup"   element={<GameWrap><RequirePlayers><CharadesHeadsUp gameId="unajua-headsup" /></RequirePlayers></GameWrap>} />

        {/* Unajua hub + quiz modes */}
        <Route path="/unajua"                element={<Wrap><UnajuaHub /></Wrap>} />
        <Route path="/play/kenya50"          element={<GameWrap><RequirePlayers><KenyaTrivia /></RequirePlayers></GameWrap>} />
        <Route path="/play/general-quiz"     element={<GameWrap><RequirePlayers><QuizPlay gameId="general-quiz" /></RequirePlayers></GameWrap>} />
        <Route path="/play/bible-quiz"       element={<GameWrap><RequirePlayers><QuizPlay gameId="bible-quiz" /></RequirePlayers></GameWrap>} />

        {/* Kenya at 50 team game */}
        <Route path="/play/kenya50-team"     element={<GameWrap><Kenya50Play /></GameWrap>} />

        {/* Mafia + Impostor + 5 Second Rule */}
        <Route path="/play/mafia"            element={<GameWrap><RequirePlayers><MafiaPlay /></RequirePlayers></GameWrap>} />
        <Route path="/play/impostor"         element={<GameWrap><RequirePlayers><ImpostorPlay /></RequirePlayers></GameWrap>} />
        <Route path="/play/5-second-rule"    element={<GameWrap><RequirePlayers><FiveSecondPlay /></RequirePlayers></GameWrap>} />
        <Route path="/play/ludo"             element={<Navigate to="/home" replace />} />
        <Route path="/play/imposter-ludo"    element={<Navigate to="/home" replace />} />

        <Route path="/scoreboard"            element={<Wrap><RequirePlayers><Scoreboard /></RequirePlayers></Wrap>} />
        <Route path="*"                      element={<Navigate to="/home" replace />} />
      </Routes>
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <GameProvider>
          <AppRoutes />
        </GameProvider>
      </ThemeProvider>
    </BrowserRouter>
  )
}
