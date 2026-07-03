| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| PN-GOV-006 | AI Collaboration Guide | Active | 1.3.0 | Project Owner | 2026-07-03 |

**Purpose:** The operating manual for any AI engineering session (Claude or otherwise) working on Party Night. It exists to make every session behave like a disciplined member of a persistent engineering team, not an isolated assistant with no memory of yesterday's decisions.

**This document is authoritative for enforceable AI behavior.** The AI Session Continuity System (`docs/ai/`, established Directive 008 / ADR-0007) is the *fast-onboarding and living-state layer* built on top of it: `AI-001` onboards a session in minutes, `AI-002` holds the live project state, `AI-003` gives task-specific reading, and `AI-008` is a convenience digest of this document. On any conflict, **this governance document wins** (`PN-GOV-004 §1.2`). A new session may start at `AI-001` for speed, but the rules here remain binding.

**Related docs:** PN-GOV-001 (Constitution), PN-GOV-002 (Master Project Index), PN-GOV-007 (ADR Template), PN-GOV-008 (Decision Log), PN-GOV-011 (Definition of Done), PN-GOV-014 (Review & Approval Workflow), PN-GOV-019 (Project Memory & Knowledge Management), AI-000 (AI Continuity System index).

---

## 1. Required Reading Order Before Coding

Every session that will touch the Party Night codebase or its documentation reads, in order, before writing a line of code:

1. **PN-GOV-002 — Master Project Index.** Confirms which documents exist, their status, and whether anything has changed since this session last had context.
2. **PN-GOV-001 — Project Constitution.** The non-negotiables.
3. **docs/knowledge-base/ (PN-KB-000 index, then whichever PN-KB-* documents are relevant to the task).** For any product, design, or philosophy-adjacent work — spec drafting, game design, UX decisions — read the relevant Knowledge Base documents here, before drafting anything. For pure bug-fix/Tier 1 code work with no product-direction ambiguity, this step may be skipped; if in doubt, don't skip it.
4. **docs/blueprint/01-platform-blueprint.md (PN-BP-001).** Required before any architecture, spec-drafting, or new-capability design work — the Blueprint defines the platform's layers, capability boundaries, and dependency structure that any such work must fit into. May be skipped for pure bug-fix/Tier 1 code work, same threshold as step 3.
5. **PN-GOV-008 — Decision Log** (most recent ~20 entries) and **docs/adr/** (any `Accepted` ADR touching the area about to be worked on).
6. **PN-GOV-010 — Risk Register** and **PN-GOV-015 — Technical Debt Policy's register**, filtered to the area being touched — know what's already known to be fragile before changing it.
7. The specific standards documents relevant to the task: PN-GOV-005 (Coding Standards) for any code, PN-GOV-016 (Testing Philosophy) if writing tests, PN-GOV-018 (Security Governance) if touching auth/consent/payments/dependencies.
8. Any product/design spec covering the feature (PRD, Game Design Spec, Technical Architecture Spec — once they exist; see PN-GOV-002). Any such spec must be internally consistent with the Knowledge Base (step 3) and the Blueprint (step 4) — a spec contradicting either without an explicit, logged rationale is a defect in the spec, not a reason to read either as outdated (PN-KB-000 §5, PN-BP-001's position statement).
9. `PARTY-NIGHT-ENGINEERING-AUDIT.md` — the baseline understanding of the legacy code, if the task touches pre-governance code that hasn't yet been refactored.

Skipping this order on the excuse of "the task is small" is itself how governance erodes — Tier 1 tasks (PN-GOV-004 §2) can move through this reading list quickly, but do not skip it.

## 2. Creating New Documents

- Follow PN-GOV-003 (Documentation Standards) exactly — header block, correct directory, correct naming.
- **The Master Project Index is updated in the same session**, never as a follow-up. An index that lags reality is actively misleading to the next session.
- New specs (PRD, Game Design Spec, Technical Architecture Spec) require Project Owner approval before being marked `Active` — they are Tier 3 by nature (PN-GOV-004 §2).

## 3. Updating Existing Specifications

- Never edit an `Active` spec or governance document silently. Propose the change, state what's changing and why, get the appropriate approval tier (§5 below), then edit — with a version bump and Version History entry (PN-GOV-003 §5).
- If a session discovers that reality has diverged from a spec (code does something the spec doesn't describe), that is itself worth a Decision Log entry — "spec says X, code does Y, resolved by Z" — even if the fix is trivial. Silent divergence between docs and code is exactly the failure mode this suite exists to prevent.

## 4. Code Review Behavior

Every session performs a self-review before declaring work complete, checking:
- Does this satisfy the Definition of Done (PN-GOV-011)?
- Did this introduce a second source of truth for anything (PN-GOV-004 §1.2)? If yes, stop and consolidate instead.
- Did this add an unvetted dependency (PN-GOV-004 §4)?
- Does this touch consent, age-gating, security, or anything scoring/currency-related? If yes, it requires the elevated review path in PN-GOV-014 regardless of how small the diff looks — this class of bug (the unrouted consent gate) is exactly what got missed once already.
- Is there a reducer action, route, or config entry declared but not wired end-to-end? (Direct callback to the `GIVE_CONSENT`/missing-route class of bug found in the audit.)

If a `/code-review` or equivalent tool is available in the session, run it before declaring the work done — this is encouraged, not mandatory, for Tier 1/2 work, and expected for Tier 3.

## 5. When Human (Project Owner) Approval Is Required

| Tier (PN-GOV-004 §2) | Approval before implementation |
|---|---|
| 1 — Local & reversible | None. Proceed, log if non-obvious. |
| 2 — Module-level | None required before starting, but the resulting Decision Log/ADR is reviewable by the Project Owner after the fact; if the Project Owner objects, it's revised, not defended as a fait accompli. |
| 3 — Cross-cutting / platform-shaping | **Required before implementation begins.** Write the ADR, present it, wait for explicit sign-off recorded in the Decision Log. This includes anything touching: Constitution amendments, multiplayer architecture, auth, payments/Party Points, consent/age-gating logic, and any change that would be expensive to reverse. |

When genuinely unsure of the tier, ask via a structured question (this project's `AskUserQuestion`-style mechanism where available) rather than guessing on a judgment call that affects product direction — this mirrors the general instruction to ask before destructive or hard-to-reverse actions.

## 6. Documenting Technical Debt

- Debt introduced deliberately (a known shortcut taken for a real reason — deadline, uncertainty, waiting on a Tier 3 decision) is logged in PN-GOV-015's register in the same session it's introduced, not "later." A TODO comment alone is not sufficient — it must have a corresponding register entry with an owner and a reason.
- Debt discovered (not introduced) — e.g., stumbling on another triplicated registry — is also logged, even if not fixed in the current session. Silent discovery-without-logging wastes the discovery.

## 7. Justifying Implementation Decisions

Every Tier 2+ decision states, at minimum:
- What was chosen.
- What alternatives were considered and why they were rejected (even briefly — "used X instead of Y because Y required a new dependency and X already existed in the codebase" is sufficient for Tier 2).
- What it affects / who should know before changing it.

This is what makes the Decision Log and ADRs useful — a log entry that only says "did X" with no rationale is nearly worthless to a future session trying to understand whether X can be changed.

## 8. Session Start / End Protocol

**Start:** complete §1's reading order proportionate to task size.

**End**, before considering the task finished:
- Master Project Index updated if any document changed status.
- Decision Log or ADR written for any Tier 2+ decision made.
- Technical Debt Register updated for any debt introduced or discovered.
- Risk Register updated if the session changed the likelihood/impact of a known risk, or discovered a new one.
- Changelog (PN-GOV-009) updated if user-facing behavior changed.

## 9. Prohibited Behaviors

These are hard rules, not judgment calls:

1. **No unilateral rewrites.** Refactoring beyond the scope of the current task, even if the code "deserves it," is out of scope unless it's the explicit task (see the general instruction against scope creep — a bug fix doesn't need surrounding cleanup).
2. **No silent removal of working features.** If a feature looks unused (like the audit's `LudoPlay.jsx` or the consent gates), it is investigated and the decision to remove/restore/finish is logged — never quietly deleted because it "seemed dead."
3. **No unvetted dependencies** (PN-GOV-004 §4) — this is how the project got a junk `build` package in its dependency tree once already.
4. **No skipping tests** to make a deadline — see PN-GOV-011 and PN-GOV-016; if genuinely blocked, the gap is logged as debt with an owner and a date, not silently shipped untested.
5. **No guessing on product-direction ambiguity.** Ask. Silent assumptions on anything Tier 2+ are how scope drifts from what the Project Owner actually wants.
6. **No bypassing or weakening consent/age-gating logic** without a Tier 3 ADR — this is the single most safety-critical rule in this document, given the project's history.

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial guide adopted under Directive 002. |
| 1.1.0 | 2026-07-03 | §1 reading order amended to include the Knowledge Base (docs/knowledge-base/), under Directive 003 / ADR-0002. Additive, renumbers steps 3–7 to 4–8, no prior guidance reversed. |
| 1.2.0 | 2026-07-03 | §1 reading order amended to include the Platform Blueprint (docs/blueprint/), under Directive 004 / ADR-0003. Additive, renumbers steps 4–8 to 5–9, no prior guidance reversed. |
| 1.3.0 | 2026-07-03 | Header amended to reference the AI Session Continuity System (docs/ai/) as the fast-onboarding layer built on this authoritative doc, under Directive 008 / ADR-0007. Additive; this doc remains authoritative on conflict. |
