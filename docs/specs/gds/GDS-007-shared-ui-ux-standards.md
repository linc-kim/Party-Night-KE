| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| GDS-007 | Shared UI & UX Standards | Review | 1.0.0 | Project Owner | 2026-07-03 |

**Purpose:** The interaction and presentation rules every game inherits, so games feel like one platform. Applies the UX philosophy (PN-KB-008) and PRS UX requirements at game-design granularity.

**Related docs:** PN-KB-008 (UX & Design Philosophy), PRS-005 §2 (responsiveness NFRs), PRS-016 (accessibility), GDS-008.

---

## Mandatory UI/UX Rules (every game)

| ID | Rule | Source |
|---|---|---|
| UX-01 | Primary in-game action shall sit in one-handed thumb range on phone viewports. | PN-KB-008 §3 |
| UX-02 | Every control shall give felt feedback (visual/haptic) within 100 ms. | PN-KB-008 §7, PRS NFR-RESP-001 |
| UX-03 | Animation shall communicate game state, never merely decorate, and shall never add latency to a time-pressured moment. | PN-KB-008 §2 |
| UX-04 | Layouts shall respect device safe areas and function 320px–1920px, portrait and landscape where the game uses landscape. | PRS NFR-RESP-002/004 |
| UX-05 | An `Exit`/leave affordance shall be reachable from every game state; destructive exits confirm (PRS NFR-USE-003). | PRS NFR-REL-002 |
| UX-06 | Whose-turn-it-is shall be shown with a non-color signal in addition to color. | GDS-008, PRS FR-A11Y-001 |
| UX-07 | Shared shell chrome (header, progress, player strip, bottom action bar) shall use the shared UI kit, not per-game reimplementations, once that kit exists (retires audit DEBT-002/003). | PN-GOV-005 §6 |
| UX-08 | The game's visual tone shall stay within the platform identity (neon-on-dark, Syne/Bebas/Inter type system). | PN-KB-008 §6 |
| UX-09 | Text a player must read at a glance during timed play shall be legible from across a room (GDS-008). | PN-KB-008 §4 |
| UX-10 | No game shall present a control that has no effect (no silent settings/buttons). | PRS FR-SET-001 |

## Consistency Contract

Games differ in *content and mechanics*, never in *chrome and conventions*. A player who learns "leave is top-left, primary action is bottom, hold-to-reveal means secret info" in one game shall find the same in every game. Divergence from a shared convention requires justification in the game's spec (GDS-002) and fails validation (GDS-028) if unjustified.

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial shared UI/UX standards under Directive 006. |
