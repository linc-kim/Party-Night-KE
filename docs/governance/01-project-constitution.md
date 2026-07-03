| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| PN-GOV-001 | Project Constitution | Active | 1.1.0 | Project Owner | 2026-07-03 |

**Authority:** This is the supreme governing document of Party Night. Every other document, specification, decision, and line of code is subordinate to it. Where any other document conflicts with this Constitution, this Constitution wins until formally amended.

**Related docs:** PN-GOV-002 (Master Project Index), PN-GOV-006 (AI Collaboration Guide), PN-GOV-007 (ADR Template), all PN-GOV-* documents inherit their authority from this one.

---

## 1. Preamble

Party Night began as a single-device, offline-first party game PWA for Kenya. It is evolving into a platform: online multiplayer, matchmaking, tournaments, Party Points, and a community ecosystem — while never abandoning the offline, no-account, phone-in-hand experience that is its founding identity.

This Constitution exists because the codebase that reaches this point already carries the scars of undisciplined growth (documented in `PARTY-NIGHT-ENGINEERING-AUDIT.md`, 2026-07-03): triplicated registries, silently-ignored settings, an unrouted safety feature. Those defects did not come from a lack of talent — they came from a lack of governance. This document is how the project ensures that never happens again at scale.

## 2. Mission

Build the best pass-the-phone and online party game platform for Kenya and, eventually, beyond — as a web-first PWA, engineered to a standard that lets it grow for years without collapsing under its own weight.

## 3. Non-Negotiable Tenets

These are amendable only through the process in §7. They are not subject to convenience, deadline pressure, or a single session's preference.

1. **Web-first, forever.** Party Night is a Progressive Web App. It is never repackaged as a native Android or iOS application. Native wrappers (Capacitor, etc.) may be evaluated only as thin app-store distribution shells around the same web codebase — never as a fork of the product — and only via a full ADR.
2. **Offline-first is preserved, not deprecated.** Every architectural decision about multiplayer, accounts, or online features must answer: "does the offline, no-account, single-phone experience still work?" If the answer is no, the decision is rejected or redesigned.
3. **Specification before implementation, proportionate to risk.** Cross-cutting, hard-to-reverse, or platform-shaping work requires a written spec or ADR before code. Small, local, easily-reversible work does not need to wait on paperwork — see PN-GOV-004 §2 for the tiering. Governance exists to prevent expensive mistakes, not to make every commit require a design doc.
4. **One source of truth per concept.** Game metadata, routes, settings schemas, and design tokens each live in exactly one place. Duplication of a concept across files is a defect, not a style choice (see PN-GOV-015, Technical Debt Policy).
5. **Server-authoritative for anything of value.** Once online play, Party Points, or competitive features exist, the client is never trusted for scoring, matchmaking outcomes, or currency. This is a constraint on future architecture, not a statement that a server must exist today.
6. **Accessibility and responsiveness are default, not optional.** Every screen must work across phone, tablet, and desktop viewports and must meet the accessibility baseline in PN-GOV-004. "We'll fix accessibility later" is not an acceptable plan.
7. **Security and privacy by design.** The "no data collected" promise currently made to users on the Home screen is a real commitment until formally revisited (see PN-GOV-018). Age-gating and consent for adult content is a permanent, non-negotiable safety feature — never shipped in a disconnected or bypassable state again.
8. **Reuse over duplication.** A shared Game SDK and design system are the target architecture for all games. New games are built against the SDK, not copy-pasted from the nearest existing screen — once that SDK exists (see §8, Rule of Three, before over-building it).
9. **Testing before "done."** No unit of work is complete without meeting PN-GOV-011 (Definition of Done), including its testing bar.
10. **Every non-trivial decision is traceable.** If someone asks "why does it work this way," there must be a Decision Log entry or ADR that answers it (PN-GOV-006, PN-GOV-008).

## 4. Scope Boundary

Party Night the **product** may expand indefinitely (new games, multiplayer, tournaments, Party Points, admin tooling, Discord community). Party Night the **codebase** expands only through the process defined in this governance suite. A feature existing in the product roadmap does not authorize code for it; code follows an approved spec or ADR.

## 5. Roles

Governance does not require a large team to function — it must work for a solo owner working with AI engineering sessions, and must keep working as the team grows.

- **Project Owner** — final authority on product direction, scope, and Tier 3 architectural approvals (PN-GOV-006). Currently held by the project's founder.
- **AI Engineering Sessions** — any Claude session (or future contributor) doing design or implementation work on Party Night. Bound by every document in this suite, especially PN-GOV-006 (AI Collaboration Guide). An AI session has no more authority than a human contributor would have at the same tier.
- **Future roles** (reviewers, specialists, community moderators) are added by amending PN-GOV-014 (Review & Approval Workflow) as the team grows — this Constitution does not need to change to add roles.

## 6. Authority Hierarchy

When documents conflict, resolve in this order (highest wins):

1. This Constitution (PN-GOV-001)
2. Accepted ADRs (docs/adr/) — decisions specific enough to override a general standard, within their stated scope
3. Product/Design specs (PRD, Game Design Spec, Technical Architecture Spec — not yet created; see PN-GOV-002)
4. Governance standards docs (PN-GOV-003 through PN-GOV-020)
5. Code comments and inline documentation
6. Undocumented convention ("that's just how it's done") — never authoritative; if a convention matters, write it down.

## 6a. Relationship to the Knowledge Base

The Party Night Knowledge Base (`docs/knowledge-base/`, PN-KB-001 through PN-KB-009, established under Directive 003 / ADR-0002) is not part of the Authority Hierarchy in §6 — it does not compete with or override this Constitution, the governance suite, or specs. Its role is distinct:

- **This Constitution is authoritative for the *rule*** — what is non-negotiable, stated compactly, with a defined amendment process.
- **The Knowledge Base is authoritative for the *reasoning*** behind those rules, plus a body of product/design/community philosophy that isn't Constitutional material because it isn't an enforceable compliance rule.

Where both touch the same topic (offline-first, server-authoritative multiplayer, web-first PWA — §3.1, §3.2, §3.5 above), the Knowledge Base document cross-references the relevant tenet rather than restating it independently. Any apparent divergence is resolved in this Constitution's favor and logged as a Decision Log entry (PN-GOV-006 §3), never silently reconciled. Full detail: PN-KB-000 §3.

## 7. Amendment Process

1. Propose the change as an ADR (PN-GOV-007) titled "Amend Constitution: [topic]," explicitly quoting the tenet being changed and why.
2. Record it in the Decision Log (PN-GOV-008) with status `proposed`.
3. Requires explicit Project Owner sign-off before the ADR moves to `accepted` — Constitutional amendments are always Tier 3 (PN-GOV-006), never something an AI session adopts unilaterally, even if it seems obviously correct.
4. On acceptance, this document is updated, its version bumped, and the change noted in the Version History table below.

## 8. Critical Commentary — Where This Constitution Deliberately Pushes Back

Two instructions from the founding directive are principles worth holding loosely rather than absolutely, and this Constitution states that explicitly rather than pretending otherwise:

- **"Documentation before implementation," taken literally, would stall a solo/AI-driven project.** §3.3 above resolves this: the requirement is proportionate to risk and reversibility, not universal. A one-line copy fix does not need an ADR. A new multiplayer protocol does.
- **"Shared Game SDK for every game," built too early, becomes premature abstraction.** The audit found real damage from *duplicated* logic, but the fix is not to design an SDK from zero games' experience. §3.8 applies the Rule of Three: the SDK is extracted from patterns proven across at least two-to-three real games (ImpostorPlay is the current best reference), not designed speculatively in advance. This is recorded here so no future session "completes the SDK" as a big upfront project — see PN-GOV-004 for the extraction trigger.

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial Constitution adopted under Directive 002. |
| 1.1.0 | 2026-07-03 | Added §6a defining the Knowledge Base's non-competing, interpretive relationship to this Constitution, under Directive 003 / ADR-0002. Additive, no tenet reversed. |
