| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| GDS-015 | Statistics Standards | Review | 1.0.0 | Project Owner | 2026-07-03 |

**Purpose:** What per-game statistics may be collected, and the hard privacy/philosophy limits on collection. **This is a deliberately constrained standard** — statistics are a common vector for the solo-engagement optimization the platform rejects.

**Related docs:** PRS-017 (analytics — constrained), PN-KB-002 §2 (anti-solo-engagement), PN-GOV-019 §3 (privacy commitment), PRS FR-PRF-004, GDS-006 E-11.

---

## ⚠ Capability Flag

Statistics collection at meaningful depth is a capability the PRS touches only lightly (FR-PRF-004: owner-visible gameplay history). Anything beyond owner-visible per-account history — especially aggregate behavioral analytics — is **gated by the privacy commitment (OD-5)** and is flagged in GDS-000 §Final Review as needing explicit Project-Owner decision before any game relies on it.

## Mandatory Statistics Rules

| ID | Rule | Source |
|---|---|---|
| ST-01 | While "no data collected" stands, no game transmits/stores statistics off-device beyond what an identified player's own profile shows to themselves. | PN-GOV-019 §3, PRS FR-ANL-001 |
| ST-02 | Permitted stats reinforce group play (games played together, group achievements) — never solo-engagement signals (solo streaks, time-on-app). | PN-KB-002 §2, OOS-07 |
| ST-03 | No statistic exposes shaming data about another player (losses, votes-against, lowest scores) on any shared surface. | PN-KB-006 §5, PRS FR-PRF-005 |
| ST-04 | Statistics never record the *content* of edgier gameplay (which dares were done, which NHIE fingers dropped). | PN-GOV-019 §3 |
| ST-05 | A game lists exactly which stats it collects in its spec (GDS-002 §5.3), each justified against ST-02/03/04. | GDS-002 |

## The Test for Any Proposed Statistic

Before a game collects a statistic, its spec answers: *"Does this serve the group's shared experience, or does it serve a solo-engagement/retention loop?"* Only the former is permitted. A statistic that primarily exists to pull an individual back to the app alone is rejected (PN-KB-002 §2).

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial statistics standards under Directive 006; depth flagged as gated by OD-5. |
