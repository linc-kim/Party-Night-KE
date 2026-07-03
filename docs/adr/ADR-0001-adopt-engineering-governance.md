# ADR-0001: Adopt Formal Engineering Governance Before Further Specification or Implementation

| Field | Value |
|---|---|
| Status | Accepted |
| Date | 2026-07-03 |
| Deciders | Project Owner (directive), AI Engineering Session (drafted) |
| Tier | 3 |
| Related | PN-GOV-001 through PN-GOV-020, DEC-0001, `PARTY-NIGHT-ENGINEERING-AUDIT.md` |

## Context

A full engineering audit of the existing Party Night codebase (2026-07-03) found a consistent failure pattern: real decisions and real features existed but were never made traceable or fully wired — a completed 18+ consent flow with no route pointing to it, settings toggles persisted but never consumed, game metadata declared independently in three files that drifted out of sync and already caused a shipped bug (a missing route for the Impostor game). None of these were caused by lack of skill; they were caused by the absence of any system forcing decisions to be written down, cross-checked, and traced end-to-end.

Party Night's roadmap includes online multiplayer, matchmaking, tournaments, Party Points, and an admin platform — each of which multiplies the cost of this failure pattern if it isn't addressed before that work begins.

## Decision

Adopt a 20-document governance suite (`docs/governance/PN-GOV-001` through `PN-GOV-020`) as the constitutional layer for all future Party Night engineering work, effective immediately, before any Product Requirements Document, Game Design Specification, or Technical Architecture Specification is written.

## Alternatives Considered

- **Proceed directly to a Technical Architecture Spec for the multiplayer platform.** Rejected — this would repeat the exact failure pattern the audit diagnosed, just at a larger scale and with materially higher stakes (server-authoritative scoring, payments-adjacent Party Points, user accounts).
- **Adopt a lighter-weight, informal set of conventions instead of a full governance suite.** Rejected for now — the audit's specific findings (undocumented decisions, untraceable rationale, a safety feature that silently regressed) are exactly what a full traceability system (Decision Log, ADRs, Risk Register) is designed to prevent, and a lighter system historically has not caught this class of problem in this project.
- **Defer governance until the team grows beyond a solo owner + AI sessions.** Rejected — the audit's findings occurred *during* solo/AI-assisted development, so the risk is present now, not only at larger scale. Governance is deliberately designed in this suite to be lightweight enough not to bottleneck a small team (see PN-GOV-001 §8, PN-GOV-004 §2's tiering), so deferral isn't necessary to avoid overhead.

## Consequences

- **Positive:** every future Tier 2+ decision is traceable; the specific bug classes found in the audit (unrouted features, missing reducer cases, triplicated registries, unvetted dependencies) each have a direct, named prevention mechanism in this suite. Onboarding any future contributor (human or AI) has a defined path (PN-GOV-020 §5).
- **Negative / tradeoffs:** governance overhead is real, even if tiered — Tier 2/3 work now requires Decision Log or ADR entries that didn't exist before. This is a deliberate tradeoff, mitigated by keeping Tier 1 (the majority of day-to-day work) essentially frictionless.
- **Follow-up required:** the Master Project Index (PN-GOV-002) must stay current as specs are written; the audit's findings have been seeded into the Risk Register (PN-GOV-010) and Technical Debt Register (PN-GOV-016 §5) so they aren't lost between the audit document and the ongoing governance system.

## Notes

This ADR is itself the first artifact produced under the system it establishes — its existence is the demonstration that the system works as intended.
