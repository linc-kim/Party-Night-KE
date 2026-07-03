| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| PRS-003 | Scope | Review | 1.0.0 | Project Owner | 2026-07-03 |

**Purpose:** Define precisely what this requirements library covers, how requirements are phased against the Blueprint's stages, and what is explicitly out of scope.

**Related docs:** PN-BP-001 §2 (stages), §10 (product boundaries), PRS-019 (open decisions that condition scope).

---

## 1. Scope Model: Staged, Not Monolithic

This library specifies the **whole platform**, but every requirement carries a **Stage tag** from the Blueprint's evolution model (PN-BP-001 §2). A requirement's stage tag means: *this requirement becomes mandatory when work on that stage begins; it is specified now so the platform's shape is coherent, but it does not authorize building that stage early.* Stage sequencing itself is governed by PN-BP-001 §2 and §14 Risk 1/6 (Stage 1 completes before Stage 2 begins, unless the Project Owner explicitly decides otherwise via ADR).

| Stage | Name | Requirement posture |
|---|---|---|
| 0 | Offline-First Foundation | Requirements describe the **corrected current product** — including fixing audit-identified defects (unreachable consent gates, dead settings). Mandatory now. |
| 1 | Structural Consolidation | Mandatory now/next — the architecture work that everything later depends on. |
| 2 | Online Multiplayer | Specified; mandatory at Stage 2 entry. |
| 3 | Competitive Ecosystem | Specified; mandatory at Stage 3 entry. Several requirements conditioned on open decisions (PRS-019 §3). |
| 4 | Community & Live Operations | Specified at behavioral level; detail deferred to the future Community/Operations specs (PN-BP-001 §15). |
| 5 | International Expansion | Specified as constraints on *how* expansion happens, not as concrete market requirements. |

## 2. In Scope

- All capability domains in the Blueprint's capability map (PN-BP-001 §4): onboarding, guest play, identity/accounts/authentication, profiles, offline gameplay, online gameplay, multiplayer rooms/invitations/matchmaking, tournaments, Party Points, achievements, content packs, moderation (both content-gating and conduct), Discord integration, notifications, settings, PWA installation, synchronization, administration, analytics (constrained), support (behavioral level).
- Non-functional requirements across performance, responsiveness, reliability, scalability, accessibility, usability, maintainability, portability, security, offline resilience, and browser compatibility (PRS-005).
- Repair requirements for the audit-identified gaps between UI promises and actual behavior (PRS-004 §SET, §SAF; PRS-010).

## 3. Explicitly Conditioned Scope

Requirements in these areas exist but are **conditioned on open Project Owner decisions** (PRS-019 §3) and cannot proceed to implementation until decided:

| Area | Conditioned on |
|---|---|
| Payments / premium tier | OD-1 (business model) — only the boundary constraints from PN-BP-001 §9 are unconditional |
| Real-money or physical tournament prizes | OD-6 (prize posture + legal review, PN-BP-001 §14 Risk 4) |
| Analytics instantiation | OD-5 ("no data collected" stance, PN-GOV-019 §3) |
| Ludo game | OD-3 (finish vs. remove — audit open question) |
| Light theme | OD-4 (finish vs. cut — audit open question) |

## 4. Out of Scope (Non-Goals, at Requirement Level)

Per PN-KB-002 §2 and PN-BP-001 §10, the platform **shall not** include, in any phase covered by this library:

| ID | Exclusion | Source |
|---|---|---|
| OOS-01 | A general-purpose social network: public feeds, follower graphs, or profiles designed for browsing strangers | PN-KB-002 §2, PN-KB-006 §4 |
| OOS-02 | Native Android/iOS applications (thin store-distribution wrappers only ever via Tier 3 ADR) | PN-GOV-001 §3.1 |
| OOS-03 | Real-money peer-to-peer wagering or any gambling mechanic | PN-BP-001 §10 |
| OOS-04 | Ad-network integration or sale of user data | PN-GOV-019 §3, PN-BP-001 §10 |
| OOS-05 | Code-level third-party plugins (content-level packs only) | PN-KB-009 §4 |
| OOS-06 | A standalone chat/messaging product beyond room/party context | PN-BP-001 §10 |
| OOS-07 | Requirements optimizing solo time-on-app (streak mechanics for solo use, solo-retention push notifications, etc.) | PN-KB-002 §2, PN-KB-005 §6 |
| OOS-08 | Mandatory account creation for any core play experience | PN-KB-001 §5 |
| OOS-09 | Guild/clan hierarchies and deep vertical progression systems (deferred, not rejected — PN-KB-009 §2 ordering) | PN-BP-001 §13 |
| OOS-10 | AI-generated content presented undisclosed as curated/human content | PN-KB-009 §6 |

Future ideas that surface during implementation belong in PRS-019 §4 (parking lot) or the Blueprint's §13, never silently added to the mandatory requirement set.

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial version under Directive 005. |
