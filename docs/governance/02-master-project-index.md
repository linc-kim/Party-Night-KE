| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| PN-GOV-002 | Master Project Index | Active | 1.6.0 | Project Owner | 2026-07-03 |

**Purpose:** The single entry point to every governing document, decision, and specification in the Party Night project. If it isn't reachable from this index, treat it as informal and non-authoritative.

**Related docs:** All documents below inherit their authority from PN-GOV-001 (Constitution). Reading order for new sessions is defined in PN-GOV-006 §1 and PN-GOV-020 §5 — this index is step one of that order.

---

## 1. How to Use This Index

- This document is updated in the same session as any status change, creation, or archival of a governed document (PN-GOV-003 §7).
- Status values: `Draft`, `Review`, `Active`, `Deprecated`, `Archived` (PN-GOV-003 §4).
- "Not yet created" entries below are placeholders for documents this suite anticipates but that don't exist yet — their presence here is intentional, not an error.

## 2. Governance Suite (`docs/governance/`)

| Doc ID | Title | File | Status | Version |
|---|---|---|---|---|
| PN-GOV-001 | Project Constitution | `01-project-constitution.md` | Active | 1.0.0 |
| PN-GOV-002 | Master Project Index | `02-master-project-index.md` | Active | 1.0.0 |
| PN-GOV-003 | Documentation Standards | `03-documentation-standards.md` | Active | 1.0.0 |
| PN-GOV-004 | Engineering Standards | `04-engineering-standards.md` | Active | 1.0.0 |
| PN-GOV-005 | Coding Standards | `05-coding-standards.md` | Active | 1.0.0 |
| PN-GOV-006 | AI Collaboration Guide | `06-ai-collaboration-guide.md` | Active | 1.0.0 |
| PN-GOV-007 | ADR Template | `07-adr-template.md` | Active | 1.0.0 |
| PN-GOV-008 | Decision Log | `08-decision-log.md` | Active | 1.0.0 |
| PN-GOV-009 | Changelog | `09-changelog.md` | Active | 1.0.0 |
| PN-GOV-010 | Risk Register | `10-risk-register.md` | Active | 1.0.0 |
| PN-GOV-011 | Definition of Done | `11-definition-of-done.md` | Active | 1.0.0 |
| PN-GOV-012 | Git & Branching Strategy | `12-git-branching-strategy.md` | Active | 1.0.0 |
| PN-GOV-013 | Project Directory Structure | `13-project-directory-structure.md` | Active | 1.0.0 |
| PN-GOV-014 | Versioning Strategy | `14-versioning-strategy.md` | Active | 1.0.0 |
| PN-GOV-015 | Review & Approval Workflow | `15-review-approval-workflow.md` | Active | 1.0.0 |
| PN-GOV-016 | Technical Debt Policy | `16-technical-debt-policy.md` | Active | 1.0.0 |
| PN-GOV-017 | Testing Philosophy | `17-testing-philosophy.md` | Active | 1.0.0 |
| PN-GOV-018 | Deployment Governance | `18-deployment-governance.md` | Active | 1.0.0 |
| PN-GOV-019 | Security Governance | `19-security-governance.md` | Active | 1.0.0 |
| PN-GOV-020 | Project Memory & Knowledge Management Guide | `20-project-memory-knowledge-management.md` | Active | 1.0.0 |

All twenty adopted together under **ADR-0001** and **DEC-0001** (2026-07-03).

## 2a. Knowledge Base (`docs/knowledge-base/`)

Established under Directive 003 / ADR-0002. Distinct document class (`PN-KB-`) from governance (`PN-GOV-`) — permanent philosophy, vision, and product understanding rather than process/rules. Relationship to the Constitution is defined in PN-GOV-001 §6a and PN-KB-000 §3.

| Doc ID | Title | File | Status | Version |
|---|---|---|---|---|
| PN-KB-000 | Knowledge Base Index | `00-knowledge-base-index.md` | Active | 1.0.0 |
| PN-KB-001 | Vision | `01-vision.md` | Active | 1.0.0 |
| PN-KB-002 | Product Philosophy | `02-product-philosophy.md` | Active | 1.0.0 |
| PN-KB-003 | Core Principles | `03-core-principles.md` | Active | 1.0.0 |
| PN-KB-004 | Player Understanding | `04-player-understanding.md` | Active | 1.0.0 |
| PN-KB-005 | Platform Knowledge | `05-platform-knowledge.md` | Active | 1.0.0 |
| PN-KB-006 | Community & Social Systems | `06-community-and-social-systems.md` | Active | 1.0.0 |
| PN-KB-007 | Technical Philosophy | `07-technical-philosophy.md` | Active | 1.0.0 |
| PN-KB-008 | UX & Design Philosophy | `08-ux-and-design-philosophy.md` | Active | 1.0.0 |
| PN-KB-009 | Future Vision | `09-future-vision.md` | Active | 1.0.0 |

All ten adopted together under **ADR-0002** and **DEC-0004** (2026-07-03). Full spec-traceability mapping (which KB doc informs which future spec) is in PN-KB-000 §4.

## 2b. Platform Blueprint (`docs/blueprint/`)

Established under Directive 004 / ADR-0003. Positioned explicitly between the Knowledge Base (why) and future Specifications (how) — models the platform's layers, capabilities, dependencies, and evolution without implementation detail. Relationship to governance/KB defined in PN-GOV-003 §10 and the Blueprint's own position statement.

| Doc ID | Title | File | Status | Version |
|---|---|---|---|---|
| PN-BP-001 | Platform Blueprint | `01-platform-blueprint.md` | Active | 1.0.0 |

Adopted under **ADR-0003** and **DEC-0005** (2026-07-03). Its own Final Review section documents three tensions surfaced (and resolved, with reasoning shown) against existing Governance/Knowledge Base content — see PN-BP-001's closing section, not repeated here.

## 2c. Product Requirements Specification (`docs/specs/prs/`)

The project's first formal specification, established under Directive 005 / ADR-0004 / DEC-0006. A modular library of 21 interdependent documents (`PRS-000` through `PRS-020`) translating the Knowledge Base and Blueprint into atomic, testable, traceable requirements. Sits below the Blueprint (what shape) and above the not-yet-written implementation specs (how). **Status: all documents at `Review`, awaiting Project Owner sign-off before becoming `Active`/binding** (PN-GOV-006 §2).

| Range | Contents |
|---|---|
| PRS-000..003 | Index & Final Review, Executive Summary, Vision, Scope |
| PRS-004..005 | Functional (platform core, 46 reqs), Non-Functional (40 reqs) |
| PRS-006..008 | Personas, Journeys, User Stories (24) |
| PRS-009..017 | Domain catalogs: Platform, Offline, Online, Multiplayer, Community, Progression, Content, Accessibility, Analytics |
| PRS-018..020 | Acceptance Criteria, Risks/Assumptions/Open-Decisions, Traceability Matrix |

~169 atomic requirements total. PRS-000 §3 holds the Final Review: one documented governance conflict (spec naming, resolved via ADR-0004), duplicate/gap analysis, and recommended future specs. Seven open Project-Owner decisions (OD-1..7) are catalogued in PRS-019 §3 and block their dependent requirements until resolved.

## 2d. Game Design Specification Framework (`docs/specs/gds/`)

The universal design language every current and future game inherits, established under Directive 006 / ADR-0005 / DEC-0007. A modular library of 30 framework documents (`GDS-000`–`GDS-029`). Sits below the PRS (what the platform must do) and above the not-yet-written individual game specs (`GDS-1NN`, how each game plays). **Status: all at `Review`, awaiting Project Owner sign-off.**

| Range | Contents |
|---|---|
| GDS-000..004 | Index & Final Review, Philosophy, Universal Template, Game Lifecycle, Player Lifecycle |
| GDS-005..006 | Shared Mechanics Catalogue (13 active + 7 future), Shared Engines Catalogue (13, maturity-labeled) |
| GDS-007..013 | UI/UX, Accessibility, Multiplayer, Offline, Online, Competitive, Tournament standards |
| GDS-014..018 | Scoring, Statistics, Match History, Party Points, Achievements |
| GDS-019..021 | AI Opponents, Spectator, Replay — **new-capability standards, flagged beyond-PRS** |
| GDS-022..027 | Content Packs, Localization, Difficulty, Game Taxonomy, Mechanic Taxonomy, Dependency Matrix |
| GDS-028..029 | Validation Checklist, Traceability Matrix |

Centerpiece: the Universal Template (GDS-002) every game spec fills, gated by the Validation Checklist (GDS-028). GDS-000 §4 Final Review surfaces **seven new open decisions (OD-8..14)** — AI opponents (⚠ tension with anti-solo-engagement), spectating, recorded replay, drawing games, real-time/sports, host migration, strategy games — each requiring Project-Owner decision before any game may depend on it. No individual game spec written, per directive.

## 2e. Game Economy Specification (`docs/specs/ges/`)

The economic layer — progression, rewards, entitlements, access, tournaments, seasons, promotions, admin economy controls, and commerce policy — established under Directive 007 / ADR-0006 / DEC-0008. A modular library of 22 documents (`GES-000`–`GES-021`). Entirely additive and Stage-3; lives wholly on the competitive/online side of the casual/offline firewall. **Status: all at `Review`, awaiting Project Owner sign-off.**

Two load-bearing ideas: (1) **entitlement-driven access (GES-013)** — the platform asks "what entitlements does this player hold," never "did they pay," so the business model is configurable policy (GES-014) that never touches game logic and the offline-free core is structurally protected; (2) **the casual/offline economy firewall** — no economy pressure ever crosses into casual/offline play. **No prices, subscriptions, or purchase models are hardcoded anywhere** (Directive 007 mandate).

| Range | Contents |
|---|---|
| GES-000..001 | Index & Final Review, Economy Philosophy |
| GES-002..006 | Party Points, XP/Levels *(optional, OD-15)*, Achievements, Badges/Titles, Progression |
| GES-007..009 | Daily *(flagged OD-16)*, Weekly, Seasonal |
| GES-010..012 | Tournament Rewards, Reward Distribution, Leaderboards |
| GES-013..014 | **Entitlement System (canonical access model)**, Commerce & Access Policies |
| GES-015..020 | Promotions, Referral, Anti-Abuse, Balancing, Admin Controls, Analytics |
| GES-021 | Traceability Matrix |

GES-000 §4 Final Review surfaces **five new open decisions (OD-15..19)** — XP/levels (prefer omit), daily challenges (prefer omit), leaderboard scope, prestige, PP expiry — plus flags new TAS needs (economy ledger, entitlement/policy engines, anti-fraud) and a large new Admin economy console (GES-019) for the future Admin Platform Spec. No prices/model hardcoded; no TAS/payment/game-spec written, per directive.

## 2f. AI Session Continuity System (`docs/ai/`)

The onboarding/navigation/living-state layer, established under Directive 008 / ADR-0007 / DEC-0009. Ten documents (`AI-000`–`AI-009`) that let a fresh Claude session onboard from the repository — not conversation history. **Deliberately content-free about product/rules — it points to authoritative homes rather than restating them** (`PN-GOV-006` remains authoritative for AI rules; `PN-GOV-020` for the knowledge taxonomy). **This category is `Active`** (it's operational tooling, not a spec awaiting sign-off).

Onboarding critical path = 3 short docs: **AI-001** (onboarding) → **AI-002** (living Project State) → **AI-003** (task-specific reading order), + the **AI-009** pre-work checklist. Its genuinely-new content: AI-002 (live snapshot updated every milestone), AI-004 (handoff template), AI-009 (recovery procedure), AI-003 (task-segmented reading). AI-000 §3 estimates ~1–2 orders of magnitude context reduction vs. replaying conversation history.

**Every future session should start here** (AI-001), per AI-000 §3.5 and the root `README.md` pointer.

## 3. Architecture Decision Records (`docs/adr/`)

Index maintained at [`docs/adr/README.md`](../adr/README.md). Currently: 7 Accepted ADRs (ADR-0001 governance suite; ADR-0002 Knowledge Base; ADR-0003 Platform Blueprint; ADR-0004 numbered spec libraries; ADR-0005 GDS framework; ADR-0006 GES library; ADR-0007 AI continuity system).

## 4. Living Registers (embedded within governance docs, tracked here for visibility)

| Register | Location | Current size |
|---|---|---|
| Decision Log | PN-GOV-008 | 9 entries |
| Risk Register | PN-GOV-010 | 9 risks (all seeded from the engineering audit) |
| Technical Debt Register | PN-GOV-016 §5 | 12 items (all seeded from the engineering audit) |
| Changelog | PN-GOV-009 | 1 baseline entry (`0.9.0-legacy`) + Unreleased |

## 5. Specifications (`docs/specs/`)

| Spec | Status | Notes |
|---|---|---|
| Product Requirements Specification (PRS-000..020) | **Review** — see §2c | Realizes the "PRD" role from the original roadmap as a 21-doc modular library. Awaiting Project Owner sign-off to become `Active`. |
| Technical Architecture Specification | Not yet created | The concrete system design for the multiplayer/backend platform — must comply with PN-GOV-001 §3.5 (server-authoritative) and PN-GOV-019 §5 (security baseline) from first draft. Recommended next per PRS-000 §3.5. |
| Game Design Specification | Not yet created | Per-game rules, balance, UX intent; owns the exact consent re-confirmation window PRS-004 §9 defers to it. |
| Anticipated further specs | Not yet created | Game Economy, Security, Design System, Admin Platform, Community, Testing, Operations, Deployment — mapped in PRS-020 §3 and PN-BP-001 §15, authored as their stages approach. |

Each, once drafted, is added to this index and follows PN-GOV-003's lifecycle (`Draft → Review → Active`) with Tier 3 approval per PN-GOV-006 §5 before reaching `Active`.

## 6. Historical / Reference Documents

| Document | Location | Status | Notes |
|---|---|---|---|
| Engineering Audit | `PARTY-NIGHT-ENGINEERING-AUDIT.md` (project root) | Frozen historical record | Snapshot as of 2026-07-03; do not treat as current-state truth without re-verifying against live code (PN-GOV-020 §1) |

## 7. Quick-Reference: "Where Do I Look For..."

| Question | Document |
|---|---|
| What are the non-negotiable rules? | PN-GOV-001 |
| Why does Party Night exist / what's it for? | PN-KB-001, PN-KB-002 |
| Who are we building this for? | PN-KB-004 |
| What games/mechanics/systems exist or are planned? | PN-KB-005 |
| Why is a technical/design rule the way it is (the reasoning, not just the rule)? | PN-KB-003, PN-KB-007, PN-KB-008 |
| How is the platform organized — layers, capabilities, dependencies? | PN-BP-001 |
| Is a new capability in scope, and what does it depend on before it can be built? | PN-BP-001 §4, §8, §10, §13 |
| How do I write/name/version a document? | PN-GOV-003 |
| What's the architecture supposed to look like? | PN-GOV-004, PN-GOV-013 |
| How do I write code here? | PN-GOV-005 |
| How should an AI session behave on this project? | PN-GOV-006 |
| How do I record a decision? | PN-GOV-007 (heavyweight) / PN-GOV-008 (lightweight) |
| What's known to be risky right now? | PN-GOV-010 |
| Is this task actually finished? | PN-GOV-011 |
| How do I branch/commit/tag? | PN-GOV-012 |
| What does a version number mean? | PN-GOV-014 |
| Who needs to approve this? | PN-GOV-015 |
| Is this a bug or accepted debt? | PN-GOV-016 |
| What tests does this need? | PN-GOV-017 |
| How does this get deployed safely? | PN-GOV-018 |
| Is this a security concern? | PN-GOV-019 |
| Where does this piece of knowledge belong? | PN-GOV-020 |

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial index adopted under Directive 002, cataloging all 20 governance documents, ADR-0001, and placeholders for future specs. |
| 1.1.0 | 2026-07-03 | Added §2a cataloging the 10-document Knowledge Base (PN-KB-000..009), updated ADR/Decision Log counts, added Knowledge Base entries to the quick-reference table, under Directive 003 / ADR-0002. |
| 1.2.0 | 2026-07-03 | Added §2b cataloging the Platform Blueprint (PN-BP-001), updated ADR/Decision Log counts, added Blueprint entries to the quick-reference table, under Directive 004 / ADR-0003. |
| 1.3.0 | 2026-07-03 | Added §2c cataloging the 21-document PRS library (Review status); updated ADR count to 4, Decision Log to 6; refreshed §5 to show PRS realized and TAS recommended next, under Directive 005 / ADR-0004. |
| 1.4.0 | 2026-07-03 | Added §2d cataloging the 30-document GDS framework (Review status); updated ADR count to 5, Decision Log to 7; noted 7 new open decisions OD-8..14, under Directive 006 / ADR-0005. |
| 1.5.0 | 2026-07-03 | Added §2e cataloging the 22-document GES library (Review status); updated ADR count to 6, Decision Log to 8; noted 5 new open decisions OD-15..19, under Directive 007 / ADR-0006. |
| 1.6.0 | 2026-07-03 | Added §2f cataloging the 10-document AI Session Continuity System (Active); updated ADR count to 7, Decision Log to 9, under Directive 008 / ADR-0007. |
