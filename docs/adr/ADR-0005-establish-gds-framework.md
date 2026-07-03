# ADR-0005: Establish the Game Design Specification Framework and Surface New-Capability Gaps

| Field | Value |
|---|---|
| Status | Accepted |
| Date | 2026-07-03 |
| Deciders | Project Owner (Directive 006), AI Engineering Session (drafted) |
| Tier | 3 |
| Related | DEC-0007, ADR-0004 (numbered spec libraries), GDS-000, PRS-000, PN-BP-001 |

## Context

Directive 006 commissioned the Game Design Specification framework — the universal design language every current and future Party Night game inherits — as the layer between the PRS (what the platform must do) and future individual game specifications (how each game plays). The directive also required a Final Review surfacing duplicated mechanics, conflicting patterns, and — critically — mechanics that require platform capabilities the PRS/Blueprint do not yet cover.

Several directive-required standards (AI opponents, spectator, recorded replay, drawing, real-time/sports mechanics, host migration, strategy games) are genuinely beyond current PRS/Blueprint scope, and one (AI opponents) sits in direct tension with the platform's anti-solo-engagement principle (PN-KB-002 §2).

## Decision

Adopt the 30-document GDS framework library (`docs/specs/gds/`, `GDS-000`–`GDS-029`) at status **Review**, pending Project-Owner sign-off. The framework centers on the Universal Game Specification Template (GDS-002), which every individual game spec (`GDS-1NN`) must fill and validate against the Validation Checklist (GDS-028) before approval. Seven new capability-level open decisions (**OD-8 through OD-14**) are surfaced in GDS-000 §4.3 and must be decided by the Project Owner before any game specification may depend on them. No individual game specification is written under this directive. No new naming conflict arises — ADR-0004 already permits numbered modular spec libraries under `docs/specs/`.

## Alternatives Considered

- **Silently treat AI/spectator/replay/etc. as approved capabilities and write their standards as binding.** Rejected — the directive explicitly required surfacing capabilities not covered by PRS/Blueprint, and treating them as approved would (a) contradict the "don't silently resolve conflicts" instruction and (b) in the AI-opponent case, quietly admit a feature that erodes the platform's core anti-solo-engagement principle.
- **Omit the beyond-scope standards entirely.** Rejected — the directive required them, and writing the *standards* (constrained rules for *if* approved) while flagging the *capability* as undecided is more useful than omission: it means that if the Project Owner later approves, e.g., spectating, the guardrails already exist.
- **Design the shared engines as a concrete build.** Rejected — violates the Rule of Three (PN-GOV-004 §1.3); GDS-006 catalogues engines with honest maturity labels and an extraction *recommendation*, not a build mandate, consistent with the Blueprint's precedent (PN-BP-001 §6).

## Consequences

- **Positive:** every future game is now describable by filling one template and passing one checklist, rather than inventing structure — directly serving the platform's extensibility goal (VO-05). The mechanics/engines catalogues confirm and design-justify the existing consolidation debt (DEBT-002/003/005/006). The seven new open decisions are now explicit and cannot be built reactively without a decision (GDS-028 item I enforces this).
- **Negative / tradeoffs:** the framework is large (30 docs); several standards (GDS-019/020/021) describe capabilities that may never be built, which is deliberate but adds documents to maintain. The recurring competitive-vs-casual tension (GDS-012) must be actively held in every future competitive game spec.
- **Follow-up required:** Master Project Index updated (§2d); Decision Log DEC-0007; `docs/adr/README.md` updated; OD-8..14 recorded in GDS-000 for Project-Owner decision; recommended PRS additions (host migration, eliminated-player spectating) noted for when Stage 2 is specified.

## Notes

Follows the established pattern (ADR-0001/0002/0003/0004): a Directive-authorized foundational decision, accepted in the same session it is proposed because the Directive constitutes the Tier 3 authorization. Individual game specifications remain unwritten, per the directive's explicit stop instruction.
