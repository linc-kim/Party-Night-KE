| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| PRS-013 | Community Requirements | Review | 1.0.0 | Project Owner | 2026-07-03 |

**Purpose:** Functional requirements for community (`COM`), Discord integration (`DSC`), and community-conduct moderation (`MODC`). Behavioral level; the future Community Specification (PN-BP-001 §15) owns operational detail.

**Related docs:** PN-KB-006 (Community & Social Systems), PN-BP-001 §4 (Discord/Moderation), PN-GOV-019 §4 (UGC security). Note: in-app content/age gating is **not** here — it lives in PRS-004 §9 (SAF) because it is a safety, not a community, concern (PN-BP-001 §4 distinguishes the two).

---

## 1. Community (COM) — Stage 4

| ID | Requirement | Stage | Pri | Trace |
|---|---|---|---|---|
| FR-COM-001 | No in-app feature shall be gated behind community (Discord) membership; the core app shall be fully usable by a player who never engages the community. | 4 | C | PN-KB-006 §1, PN-KB-001 §5 |
| FR-COM-002 | Community-facing surfaces shall support content-pack requests and feedback without requiring an account for the core-play parts of the experience. | 4 | M | PN-KB-006 §1 |
| FR-COM-003 | Any social-presence feature (who is online among known contacts, who is in this room) shall serve an actual gathering and shall not constitute a general-audience social feed. | 3 | C | PN-KB-006 §4, OOS-01 |

## 2. Discord Integration (DSC) — Stage 4

| ID | Requirement | Stage | Pri | Trace |
|---|---|---|---|---|
| FR-DSC-001 | Discord shall be presented as the official community hub and shall be reachable from the app, without being a prerequisite to any gameplay. | 4 | H | PN-KB-006 §1 |
| FR-DSC-002 | Any Discord integration shall not transmit player data beyond what the player explicitly initiates/consents to, consistent with the privacy commitment. | 4 | C | PN-GOV-019 §3 |

## 3. Community Conduct Moderation (MODC) — Stage 4

| ID | Requirement | Stage | Pri | Trace |
|---|---|---|---|---|
| FR-MODC-001 | Where user-generated content exists (display names, and any future UGC), it shall be sanitized and subject to moderation before exposure to other players. | 2/4 | C | PN-GOV-019 §4, PN-KB-006 §3 |
| FR-MODC-002 | A reporting mechanism shall exist for conduct violations in community and any in-app social surfaces. | 4 | H | PN-KB-006 §3 |
| FR-MODC-003 | Conduct moderation (MODC) and in-app safety gating (SAF, PRS-004 §9) shall remain distinct tracks with distinct authority; a conduct moderator shall not be able to alter safety-gating rules. | 4 | C | PN-BP-001 §7, FR-ADM-005 |
| FR-MODC-004 | Moderation tooling investment shall scale with actual community size rather than being built speculatively ahead of need. | 4 | M | PN-KB-006 §2, PN-BP-001 §14 Risk 5 |
| FR-MODC-005 | Any reputation system, if built, shall weight positive-sum behavior at least as heavily as competitive skill and shall not publicly broadcast "loser" status. | 4 | C | PN-KB-006 §5 |

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial community requirements under Directive 005. |
