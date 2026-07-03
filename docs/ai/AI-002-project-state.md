| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| AI-002 | Project State | Active (living) | 1.0.0 | Project Owner | 2026-07-03 |

**Purpose:** The single living snapshot of *where the project is right now*. **Update this whenever a major milestone completes** (a directive finishes, a spec is approved, code ships, an OD is decided). This is the most valuable doc for a returning session — it replaces "what's happened lately?" Where it summarizes a register, it points to the authoritative source rather than copying it (no duplication).

> **⏱ Snapshot date: 2026-07-03.** If today is materially later and this line hasn't moved, treat details as possibly stale and re-verify against the Decision Log (`PN-GOV-008`) and Master Index (`PN-GOV-002`).

---

## 1. Current Phase

**SPECIFICATION phase — pre-implementation.** The planning stack (governance → knowledge base → blueprint → specs) is being built out. No new production code has been written under this governance. The legacy offline PWA exists but its known defects are not yet fixed.

Blueprint stage (product evolution, `PN-BP-001 §2`): **Stage 0 (offline-first foundation)** is the live product; **Stage 1 (structural consolidation)** is the next build target but has not begun.

## 2. Completed Phases (Directives)

| # | Directive | Output | Status |
|---|---|---|---|
| 001 | Engineering Audit | `PARTY-NIGHT-ENGINEERING-AUDIT.md` | Done |
| 002 | Engineering Governance | `PN-GOV-001..020` (20 docs) | Done, **Active** |
| 003 | Knowledge Base | `PN-KB-000..009` (10 docs) | Done, **Active** |
| 004 | Platform Blueprint | `PN-BP-001` | Done, **Active** |
| 005 | Product Requirements Spec | `PRS-000..020` (21 docs) | Done, **Review** |
| 006 | Game Design Spec framework | `GDS-000..029` (30 docs) | Done, **Review** |
| 007 | Game Economy Spec | `GES-000..021` (22 docs) | Done, **Review** |
| 008 | AI Continuity System | `AI-000..009` (this system) | In progress → Done |

Governance + KB + Blueprint are **Active** (binding). The three spec libraries are **Review** (awaiting sign-off).

## 3. Approved vs. Under Review

- **Approved / Active:** Constitution & full governance suite; Knowledge Base; Platform Blueprint; this AI system.
- **Under Review (awaiting Project-Owner sign-off → Active):** **PRS, GDS, GES** — all of them. Nothing in the spec libraries is binding yet.

## 4. Outstanding / Not Yet Written

**Specifications not yet created** (recommended order): **Technical Architecture Spec (TAS)** ← top priority, then Game Design Spec *individual game specs* (`GDS-1NN`), Testing Spec, Admin Platform Spec, Security Spec, Design System Spec, Community Spec, Operations Spec, Deployment Spec. (Map: `PRS-020 §3`, `PN-BP-001 §15`.)

**Code work not yet done** (from the audit, all still open): fix the unrouted consent gate (RISK-001), fix dead settings toggles, consolidate the triplicated game registry, configure lint/typecheck, add error boundaries, remove the junk `build` dependency, code-split the ~498 KB bundle. None started.

## 5. ADRs (authoritative index: `docs/adr/README.md`)

6 accepted as of snapshot: ADR-0001 (governance), 0002 (KB), 0003 (Blueprint), 0004 (numbered spec libraries), 0005 (GDS), 0006 (GES). ADR-0007 (this AI system) is being added under Directive 008.

## 6. Open Decisions (OD) — Project-Owner decisions blocking dependent work

**19 open**, none yet decided. Authoritative homes: `PRS-019 §3` (OD-1..7), `GDS-000 §4.3` (OD-8..14), `GES-000 §4.4` (OD-15..19).

| OD | Topic | Recommendation |
|---|---|---|
| OD-1 | Business model | (undecided; GES-014 is model-agnostic) |
| OD-2 | Private-room join identity | lightweight |
| OD-3 | Ludo: finish or remove | decide |
| OD-4 | Light theme: finish or cut | decide |
| OD-5 | Analytics vs. "no data collected" | keep privacy default |
| OD-6 | Tournament prize posture + legal | cachet-only until reviewed |
| OD-7 | Discord permanent vs. in-app community | — |
| OD-8 | AI opponents | ⚠ **defer** (anti-solo tension) |
| OD-9 | Spectating | in-room yes; audience defer |
| OD-10 | Recorded replay | defer |
| OD-11 | Drawing games | defer |
| OD-12 | Real-time/sports games | defer |
| OD-13 | Host migration | add when Stage 2 specified |
| OD-14 | Strategy/board genre | confirm w/ PRD |
| OD-15 | XP & levels exist? | **prefer omit** |
| OD-16 | Daily challenges exist? | **prefer omit** |
| OD-17 | Leaderboard scope | friend/community-scoped |
| OD-18 | Prestige | defer |
| OD-19 | Party-Point expiry | default **no expiry** |

## 7. Known Risks (authoritative: `PN-GOV-010`)

**9 open risks.** Top items: **RISK-001** — 18+ consent gate built but unrouted (safety, HIGH, still open); RISK-002 junk `build` dependency; RISK-003 zero test coverage; RISK-004 triplicated game registry; RISK-005 dead settings toggles; RISK-008 bundle size; RISK-009 unconfirmed git history (note: git root is the home dir, not the project folder).

## 8. Technical Debt (authoritative: `PN-GOV-016 §5`)

**12 items**, all from the audit, none paid down. Highlights: DEBT-001 triplicated registry, DEBT-002 four hand-rolled Button impls, DEBT-006 KenyaTrivia/QuizPlay ~90% duplicated, DEBT-008 no tests/lint, DEBT-009 dead LudoPlay, DEBT-010 bundle size.

## 9. Roadmap & Next Directive

- **Current milestone:** complete the planning/spec foundation and the continuity system (this directive).
- **Immediate priorities:** (1) Project Owner reviews/approves PRS, GDS, GES; (2) Project Owner decides OD-1..19 (or defers explicitly); (3) author the **Technical Architecture Specification** — the prerequisite for Stage-1 structural work and eventually all online/economy features.
- **Likely next directive (009):** Technical Architecture Specification.
- **First code work when it begins:** Stage-0 audit fixes (consent gate first — RISK-001), then Stage-1 consolidation (single registry, engine extraction per Rule of Three).

## 10. How to Update This Document

When a milestone completes: bump the snapshot date, move the completed item between sections, update ADR/OD/risk counts (pointing to sources, not copying them), and add a Version History row. Keep it a *snapshot*, not a history — history lives in the Decision Log and Changelog.

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial project state snapshot under Directive 008 (after Directives 001–007). |
