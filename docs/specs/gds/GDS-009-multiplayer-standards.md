| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| GDS-009 | Multiplayer Standards | Review | 1.0.0 | Project Owner | 2026-07-03 |

**Purpose:** The design rules for online multiplayer games — rooms, membership, reconnect, host migration, and the leak-safety of private information. Stage 2+.

**Related docs:** PRS-012 (multiplayer requirements), PN-BP-001 §9 (offline/online), PN-KB-003 §4 (multiplayer principles), GDS-006 E-07 (Room Engine).

---

## Mandatory Multiplayer Rules

| ID | Rule | Source |
|---|---|---|
| MP-01 | Online multiplayer runs the *same* transport-agnostic game logic as offline; no parallel reimplementation. | PRS FR-PLT-006, FR-MPS-001 |
| MP-02 | Online mechanics adapt the proven local social patterns (turn-taking, private reveal, pass-the-phone pacing), never a generic shared-screen lobby template. | PN-KB-003 §4, PRS FR-ROM-004 |
| MP-03 | Room-scoped state is visible only to that room's participants; private information (roles/words) reaches only the entitled player. | PRS FR-ROM-003, FR-MPS-002, NFR-SEC-005 |
| MP-04 | A disconnect enters a bounded reconnect grace window; the player may rejoin as the same participant, not be silently dropped. | PRS FR-ROM-005, GDS-004 §3 |
| MP-05 | Anything of competitive value is server-authoritative; clients are display-only for those values. | PN-GOV-001 §3.5, PRS FR-ONL-006 |
| MP-06 | Every online game's spec states its offline behavior too (even if "unavailable, acceptably additive"). | PRS FR-ONL-005 |

## Host Migration — Capability Flag

**Host migration** (seamless transfer of the "host/authority" role when the hosting participant leaves) is a design rule this framework *anticipates* for robust online play, but it is **a capability not currently specified in the PRS or Blueprint.** Design rule (to apply *if/when* the capability is approved): a game's online session shall survive the host leaving by migrating authority (to the server as arbiter, or to another participant for host-only affordances) rather than ending the match. Until approved, individual online game specs shall mark host migration as *pending capability* and shall not depend on it. **This gap is recorded in GDS-000 §Final Review and recommended for a PRS addition + Project-Owner decision.**

## Reconnect vs. Host Migration (distinction)

- **Reconnect** (MP-04) is in the PRS (FR-ROM-005): a *player* returning after a drop.
- **Host migration** is *not* in the PRS: preserving the *session's authority* when the *host* drops. These are different problems; conflating them is a design error.

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial multiplayer standards under Directive 006; host-migration capability gap flagged. |
