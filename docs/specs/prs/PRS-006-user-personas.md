| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| PRS-006 | User Personas | Review | 1.0.0 | Project Owner | 2026-07-03 |

**Purpose:** Bind the requirements library to the established personas and roles, and assign each a stable ID that user journeys (PRS-007), user stories (PRS-008), and traceability (PRS-020) reference.

**Related docs:** PN-KB-004 (Player Understanding — authoritative persona source), PN-BP-001 §7 (platform roles).

**Note:** Personas are **not re-derived here** — PN-KB-004 owns them. This document assigns requirement-library IDs and notes which requirement families each persona most directly motivates. Platform operator roles (from PN-BP-001 §7) are included because journeys and stories reference them.

---

## 1. Player Personas

| ID | Persona | Source | Primary requirement pull |
|---|---|---|---|
| PER-HOST | The Host — owns the phone, MCs the group, fears public failure | PN-KB-004 §2 | Reliability (NFR-REL), settings integrity (SET), safety flow control (SAF), zero-friction setup (ONB/GST) |
| PER-NEW | The Newcomer — joins mid-session, needs zero-explanation comprehension | PN-KB-004 §2 | Usability (NFR-USE-001), onboarding (ONB), accessibility (A11Y) |
| PER-REG | The Regular — knows the catalog, wants depth | PN-KB-004 §2 | Progression/rewards (PP/ACH), tournaments (TRN), content packs (CNT) |
| PER-SKEP | The Skeptic — hesitant about adult/coercive content, needs a graceful exit | PN-KB-004 §2 | Consent/safe word/skip (SAF), no-shaming (PRF-005), community reputation posture (PN-KB-006 §5) |

## 2. Player Types by Session Mode

Derived from PN-KB-004 §4; used by journeys and stories for context.

| ID | Type | Notes |
|---|---|---|
| PER-GUEST | Guest player — no account, offline or online-anonymous where allowed | The only fully-realized type today; permanently first-class |
| PER-IDENT | Identified player — opted into an account for online/competitive/sync features | Stage 2+; always additive to PER-GUEST |
| PER-COMP | Competitive player — opts into ranked/Party Points play | Stage 3+; a mode PER-REG opts into, not a separate person |
| PER-TOUR | Tournament player — entered into a bracket | Stage 3+ |

## 3. Platform Operator Roles

From PN-BP-001 §7. Distinct from the governance "Project Owner" role (PN-GOV-001 §5), which concerns code/architecture authority, not live-platform operation.

| ID | Role | Scope | Source |
|---|---|---|---|
| ROLE-MOD | Moderator — community conduct; cannot weaken safety rules | Stage 4 | PN-BP-001 §7 |
| ROLE-ADMIN | Administrator — content publishing, live-ops, platform health | Stage 4 | PN-BP-001 §7 |
| ROLE-SUP | Support Staff — resolves player disputes; read-scoped | Stage 3+ | PN-BP-001 §7 |

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial persona ID registry under Directive 005. |
