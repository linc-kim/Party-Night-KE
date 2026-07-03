# ADR-0002: Establish the Knowledge Base as a Documentation Category Distinct from Governance and Specs

| Field | Value |
|---|---|
| Status | Accepted |
| Date | 2026-07-03 |
| Deciders | Project Owner (Directive 003), AI Engineering Session (drafted) |
| Tier | 3 |
| Related | ADR-0001, DEC-0004, PN-GOV-001 §6a, PN-GOV-003 §9, PN-GOV-002 §2a, PN-KB-000 |

## Context

Directive 003 commissioned a permanent Party Night "encyclopedia" — mission, vision, philosophy, principles, player understanding, platform knowledge, community direction, technical philosophy, design philosophy, and long-term intent — explicitly distinct from both the governance suite (process/rules, adopted under ADR-0001) and future specifications (PRD/GDS/TAS, not yet created).

Several of this new Knowledge Base's topics (why PWA, offline-first, server-authoritative multiplayer) overlap in subject matter with tenets already stated as binding rules in the Constitution (PN-GOV-001 §3). Left unresolved, this creates exactly the "second source of truth" problem the governance suite itself was built to prevent (PN-GOV-004 §1.2) — two documents both claiming to say why the app is offline-first, with no stated relationship between them.

## Decision

Establish `docs/knowledge-base/` as a new, distinct documentation category (ID prefix `PN-KB-`, ten documents: PN-KB-000 index plus PN-KB-001 through PN-KB-009), with an explicit, non-competing authority relationship to the Constitution: **the Constitution is authoritative for the rule; the Knowledge Base is authoritative for the reasoning behind it and for the broader body of product/design/community philosophy that isn't a compliance rule at all.** This relationship is recorded in both directions — PN-GOV-001 §6a and PN-KB-000 §3 — so neither document can be read in isolation and misunderstood as contradicting or duplicating the other.

The governance suite is amended (MINOR, additive) to register this category: PN-GOV-001 §6a, PN-GOV-003 §9 (document class rules), PN-GOV-006 §1 (reading order), PN-GOV-002 §2a (index).

## Alternatives Considered

- **Fold this content into the existing governance suite** (e.g., as new PN-GOV-021+ documents). Rejected — governance documents are process/rules with enforceable compliance weight (Definition of Done checks, review tiers); most Knowledge Base content is philosophy and product understanding with no such compliance mechanism. Conflating the two would either weaken governance's enforceability or wrongly impose governance's heavier amendment process on content meant to read more like an encyclopedia than a rulebook.
- **Treat the Knowledge Base as fully independent of the governance suite, with no stated authority relationship.** Rejected — this is precisely the ambiguity that would let a future Knowledge Base document silently drift from or contradict a Constitutional tenet, which is the specific failure mode ADR-0001 was written to prevent, applied recursively to this new category.
- **Give the Knowledge Base authority equal to or above the Constitution on topics it covers.** Rejected — the Constitution's amendment process (PN-GOV-001 §7, always Tier 3, Project Owner sign-off) exists precisely because identity-and-rule changes need to be hard to make casually. Making the more freely-editable Knowledge Base equally authoritative would create a way to change a Constitutional rule without going through that process.

## Consequences

- **Positive:** Party Night now has a permanent, non-generic articulation of *why* it is what it is — available to every future spec-writing or design session, without contradicting the enforceable governance layer. The explicit dual cross-reference (§6a and PN-KB-000 §3) means a future session reading either document is pointed to the other, closing the "silent divergence" risk before it could occur.
- **Negative / tradeoffs:** ten additional documents to keep current; the identity-defining sections of PN-KB-001/002 now carry Constitutional-equivalent amendment weight despite living outside the numbered governance suite, which is a slightly unusual pattern a future session must remember (mitigated by stating it explicitly in both documents rather than relying on convention).
- **Follow-up required:** PN-GOV-002 (Master Project Index) updated in this same session (§2a); PN-GOV-006 (AI Collaboration Guide) reading order updated in this same session (§1); Decision Log entry DEC-0004 recorded; `docs/adr/README.md` updated.

## Notes

This ADR follows the same pattern as ADR-0001: a foundational, Directive-authorized decision, written and accepted in the same session it's proposed because the Project Owner's directive constitutes the Tier 3 authorization it requires.
