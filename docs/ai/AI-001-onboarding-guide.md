| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| AI-001 | AI Onboarding Guide | Active | 1.0.0 | Project Owner | 2026-07-03 |

**Purpose:** The first document every new Claude session reads. Get fully oriented to Party Night in minutes, then stop and read only what your task needs (AI-003). This is a *pointer* document — it summarizes and links; the linked docs are authoritative.

**Read next:** AI-002 (current state) → AI-003 (task-specific reading order). That three-document path is the entire onboarding.

---

## 1. What Party Night Is

An **offline-first Progressive Web App** that turns any group + one phone into a party — ~16 pass-the-phone games with deeply Kenyan content, no account, no internet needed. It is evolving in deliberate stages into a platform (online multiplayer, tournaments, Party Points, community). **Web-first forever — never a native app.** Full identity: `PN-KB-001` (Vision), `PN-KB-002` (Product Philosophy).

## 2. Current Maturity (summary — full state in AI-002)

**Specification phase, pre-implementation.** As of 2026-07-03: the existing offline PWA works but carries known unfixed defects (a built-but-unrouted 18+ consent gate is the top one). Seven planning directives are complete — governance, knowledge base, platform blueprint, and three spec libraries (PRS, GDS, GES) — **all at `Review`, none yet `Active`/approved.** No new production code has been written. **AI-002 holds the live details; read it.**

## 3. The Documentation Hierarchy (authority order)

```
Constitution (PN-GOV-001)         ← supreme; non-negotiable rules
  ↓
Governance suite (PN-GOV-002..020) ← how the project is engineered
  ↓
Knowledge Base (PN-KB-000..009)    ← why the product is what it is (reasoning)
  ↓
Platform Blueprint (PN-BP-001)     ← what shape the platform takes
  ↓
Specifications (PRS → GDS → GES → …)← what must be built / how games & economy work
  ↓
This AI system (AI-000..009)       ← how to navigate all of the above quickly
```
Rule: **Constitution wins on conflict.** Knowledge Base owns *reasoning*; Constitution owns the *rule*. Specs are subordinate to both. (See `PN-GOV-001 §6`, `§6a`.)

## 4. Repository Structure (one line each; full map in AI-005)

- `docs/governance/` — 20 governance docs (Constitution, standards, registers).
- `docs/knowledge-base/` — 10 philosophy/vision docs.
- `docs/blueprint/` — the platform model (PN-BP-001).
- `docs/specs/prs/` — Product Requirements (21 docs).
- `docs/specs/gds/` — Game Design framework (30 docs).
- `docs/specs/ges/` — Game Economy (22 docs).
- `docs/adr/` — Architecture Decision Records.
- `docs/ai/` — this continuity system.
- `PARTY-NIGHT-ENGINEERING-AUDIT.md` — baseline audit of the legacy code (historical snapshot).
- App source arrived as zips (`source/PARTY NIGHT/`); build in `dist/`.

## 5. Governance Summary (what binds you)

- **Tiered work (`PN-GOV-004 §2`):** Tier 1 (local/reversible) = just do it well; Tier 2 (module-level) = log a Decision; Tier 3 (cross-cutting/safety/architecture) = ADR + explicit Project-Owner sign-off *before* implementation.
- **Everything traceable:** decisions live in the Decision Log (`PN-GOV-008`) or ADRs (`docs/adr/`).
- **Specs approve via sign-off:** a spec is `Review` until the Project Owner approves it → `Active` (`PN-GOV-006 §2`).
- **Enforceable AI behavior:** `PN-GOV-006` (AI Collaboration Guide) is authoritative. AI-008 is a fast digest of it — the governance doc wins on any difference.

## 6. Architecture Philosophy (the load-bearing rules)

- **Offline-first, permanently** (`PN-GOV-001 §3.2`) — offline is designed-first, never a fallback.
- **Server-authoritative for anything of value** (`§3.5`) — Party Points, scores, tournament results.
- **One source of truth per concept** (`§3.4`, `PN-GOV-004 §1.2`) — the audit's worst bug (a triplicated game registry) came from violating this.
- **Rule of Three** (`PN-GOV-004 §1.3`) — extract a shared abstraction only after a *third* game needs what two already implement. Never build an SDK speculatively.
- **Additive online, protected offline-free core** (`PN-BP-001 §9`) — no free/offline feature is ever moved behind an account or entitlement.
- **Anti-solo-engagement** (`PN-KB-002 §2`) — the product optimizes for groups having fun together, never solo time-on-app. This single principle constrains the entire economy (GES).

## 7. Naming & Spec Conventions

- Doc classes: `PN-GOV-` (governance), `PN-KB-` (knowledge base), `PN-BP-` (blueprint), `PRS-`/`GDS-`/`GES-` (spec libraries), `AI-` (this system), `ADR-NNNN` (decisions).
- Numbered modular spec libraries live under `docs/specs/<lib>/` (permitted by ADR-0004).
- Individual game specs will be `GDS-1NN-<game-id>`, id matching the game registry exactly.
- Every governed doc opens with the standard header table + Purpose + Related (`PN-GOV-003 §3`).

## 8. Things an AI Must NEVER Do (full list: AI-008 / `PN-GOV-006 §9`)

1. Never bypass or weaken consent/age-gating logic without a Tier 3 ADR (the single most safety-critical rule — a real disconnected-consent-gate bug already happened).
2. Never introduce a second source of truth for a concept that has one.
3. Never move a free/offline feature behind an account or entitlement.
4. Never add an unvetted dependency.
5. Never silently resolve a contradiction — surface it and recommend an amendment.
6. Never mark a spec `Active` or treat one as approved without Project-Owner sign-off.
7. Never build a shared engine/SDK speculatively (Rule of Three).
8. Never optimize for solo engagement (streaks, solo daily loops).

## 9. How New Work Is Approved

Tier 1: proceed, meet the Definition of Done (`PN-GOV-011`). Tier 2: proceed, write a Decision Log entry. Tier 3: write an ADR (`PN-GOV-007` template), get explicit Project-Owner sign-off *before* implementing. When unsure of tier, default up one and/or ask.

## 10. Now Stop and Read Only What Your Task Needs

Do **not** load the whole repo. Go to **AI-003 (Reading Order)**, find your task, read that short list. Then, before starting, run the pre-work checklist in **AI-009**.

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial onboarding guide under Directive 008. |
