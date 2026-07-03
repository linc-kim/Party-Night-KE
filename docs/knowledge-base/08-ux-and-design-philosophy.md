| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| PN-KB-008 | UX & Design Philosophy | Active | 1.0.0 | Project Owner | 2026-07-03 |

**Purpose:** How Party Night should look, move, sound, and respond — and why, specifically for a shared-device party context rather than a generic mobile app context.

**Related docs:** PN-KB-002 (Product Philosophy — identity), PN-KB-003 §3, §5 (UX and Accessibility Core Principles), PN-GOV-004 §3 (enforceable accessibility/responsiveness baseline).

---

## 1. Responsiveness

A party has more than one kind of device in the room — a phone doing the actual gameplay, but sometimes also a tablet propped up as a shared team display (the pattern Kenya at 50 already gestures at). Responsive design for Party Night is not just "doesn't visually break on a desktop browser" — it means designing for the specific, real ways a group physically arranges devices during play, which is a narrower and more concrete brief than general responsive-web best practice.

## 2. Animation Philosophy

Motion always communicates game state — a card resolving, a timer approaching zero, a correct/incorrect result — never purely decorative. The existing spring-and-scale micro-interactions (chip entry, card-swipe rotation with a commit threshold) are the reference quality bar for future work. One hard rule: **an animation must never add latency to a time-pressured moment.** A 5-Second-Rule round cannot afford a slow transition between states; if a choice has to be made between "looks polished" and "keeps pace with a ticking countdown," the countdown wins, every time.

## 3. Interaction Philosophy

Touch-first, single-hand operable, thumb-reachable primary actions. This follows directly from how the app is actually used: standing up, walking around a room, phone passed hand to hand, frequently operated one-handed while the other hand is holding a drink or a plate. Precision gestures (small targets, multi-finger gestures, drag-and-drop requiring steady hands) are treated as a design smell for this product specifically, even where they'd be unremarkable in a different kind of app.

## 4. Accessibility Philosophy

Restated from PN-KB-003 §5 with the design-specific implication: accessibility here is not abstract WCAG compliance for its own sake, it's the literal question "can the person across the room read this word on a phone screen from three feet away" (charades legibility) and "can someone who doesn't perceive color the way most people do still tell whose turn it is" (color, shape, and position must always be redundant signals, never color alone). The enforceable baseline lives in PN-GOV-004 §3; this is why it exists.

## 5. Audio Philosophy

Sound and haptics (the existing `useFeedback` tone-and-vibration system) exist to add satisfaction and confirm an action landed — never to carry information nothing else conveys. Party environments are loud and unpredictable; an audio-only cue will fail exactly when it matters most. Audio and haptic feedback are always an enhancement layer paired with a visual equivalent, never the sole channel for anything a player needs to know.

## 6. Visual Identity Philosophy

Neon-on-dark, high-energy, nightlife-coded — deliberately not the friendly-rounded-pastel aesthetic common to casual mobile games (PN-KB-002 §5). The visual identity should evoke "the lights are low, the music's on" even when the app is being used in bright daylight on a road trip — the identity is about the emotional register of a night out, not a literal lighting condition. This is a permanent brand commitment, not a currently-fashionable style choice to be revisited on a redesign cycle.

## 7. Micro-Interaction Philosophy

Every tap should produce a felt response within roughly 100ms — a press state, a haptic tick, a color shift. This is what makes a phone being passed around a circle of people feel alive and responsive rather than laggy or uncertain, which matters more for this product than for almost any other kind of app: the entire group is often watching the screen at the moment of interaction, not just the person holding it. A sluggish or ambiguous tap response is a public, shared failure in a way it wouldn't be for a private single-user app.

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial UX & Design Philosophy adopted under Directive 003. |
