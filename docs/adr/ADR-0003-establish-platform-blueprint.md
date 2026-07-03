# ADR-0003: Establish the Platform Blueprint as the Architectural-Conceptual Layer Between the Knowledge Base and Specifications

| Field | Value |
|---|---|
| Status | Accepted |
| Date | 2026-07-03 |
| Deciders | Project Owner (Directive 004), AI Engineering Session (drafted) |
| Tier | 3 |
| Related | ADR-0001, ADR-0002, DEC-0005, PN-GOV-003 §10, PN-GOV-002 §2b, PN-BP-001 |

## Context

With Governance (ADR-0001) and the Knowledge Base (ADR-0002) established, Directive 004 commissioned a document modeling Party Night as a complete software platform — layers, capability boundaries, dependencies, offline/online relationship, and evolution — positioned explicitly between the Knowledge Base (why the platform exists, what it should feel like) and the not-yet-written specification library (PRD, Game Design Spec, Technical Architecture Spec, and others). Without a registered place in the documentation hierarchy, this new artifact would either be read as informal (per PN-GOV-002 §1's rule that anything unreachable from the index is non-authoritative) or would risk being conflated with the Knowledge Base or with governance, despite serving a genuinely different purpose: architectural/product *modeling*, not philosophy and not enforceable process.

The drafting process surfaced three genuine points of tension with existing Knowledge Base and Governance content — most notably, naming twelve conceptual "Shared Systems" (engines) in detail sits close to the line of the Rule of Three's prohibition on premature abstraction (PN-GOV-004 §1.3, PN-KB-003 §1). Per the directive's explicit instruction, these tensions were surfaced and resolved with visible reasoning inside the Blueprint's own Final Review section, rather than silently smoothed over during drafting.

## Decision

Establish `docs/blueprint/` as a new, distinct documentation category (ID prefix `PN-BP-`, currently one document: PN-BP-001, the Platform Blueprint), with a stated position in the hierarchy — Knowledge Base (why) → **Blueprint (what shape)** → Specifications (how) — and the same non-competing authority relationship to the Constitution and governance suite already established for the Knowledge Base (PN-GOV-001 §6a, PN-GOV-003 §9): the Blueprint elaborates and structures existing commitments at platform-architecture granularity, it does not introduce or override any of them.

The governance suite is amended (MINOR, additive) to register this category: PN-GOV-003 §10 (document class rules), PN-GOV-006 §1 (reading order, inserted as step 4 — after the Knowledge Base, before Decision Log/ADRs), PN-GOV-002 §2b (index).

## Alternatives Considered

- **Treat the Blueprint as part of the Knowledge Base** (e.g., PN-KB-010). Rejected — the Knowledge Base is explicitly non-implementation-facing philosophy (PN-KB-000 §1); the Blueprint is architectural modeling with real structural consequences for how specs and code will be organized (layers, dependency ordering, capability boundaries). Conflating the two would blur a distinction both documents' own directives were careful to draw.
- **Skip formal registration and treat the Blueprint as a standalone artifact outside the governance system.** Rejected — this is exactly the failure mode ADR-0001 and ADR-0002 both exist to prevent: an artifact with real influence over future specs, sitting outside the traceable system, is how undocumented authority creeps back in.
- **Silently resolve the three tensions found during drafting (Shared Systems vs. Rule of Three; Analytics/Notifications/Friends vs. anti-solo-engagement; Payments vs. deferred monetization) without surfacing them.** Rejected — directly contradicts Directive 004's explicit instruction to "stop and document" conflicts rather than resolve them invisibly. All three are recorded, with reasoning, in the Blueprint's own Final Review section (PN-BP-001).

## Consequences

- **Positive:** Party Night now has an explicit, traceable model of the platform's shape — capability domains, dependency ordering, and the canonical offline/online relationship — that every future spec must align with, closing the gap between "why" (Knowledge Base) and "how" (Specifications, not yet written).
- **Negative / tradeoffs:** the Blueprint names several conceptual systems (Room Engine, Tournament Engine, Party Points Engine, etc.) that do not exist and, for most of them, have zero implementations to extract from yet. This carries a real risk of being misread as authorization to build them — mitigated by explicit per-system maturity labeling inside the document itself (PN-BP-001 §6) and by this ADR's own Context section naming the risk directly.
- **Follow-up required:** PN-GOV-002 (Master Project Index) updated in this same session (§2b); PN-GOV-006 (AI Collaboration Guide) reading order updated in this same session (§1); PN-GOV-003 (Documentation Standards) updated in this same session (§10); Decision Log entry DEC-0005 recorded; `docs/adr/README.md` updated. Three specific tensions between the Blueprint and existing Governance/Knowledge Base content are recorded and resolved in PN-BP-001's Final Review section — if the Project Owner disagrees with any of the three resolutions, that is a Tier 2/3 discussion to have before Stage 2 implementation planning (PN-BP-001 §2) proceeds on the affected capability.

## Notes

Third in the sequence of foundational, Directive-authorized ADRs (following ADR-0001 for Governance and ADR-0002 for the Knowledge Base) — each accepted in the same session it was proposed because the Project Owner's directive constitutes the Tier 3 authorization it requires, consistent with the precedent set by the first two.
