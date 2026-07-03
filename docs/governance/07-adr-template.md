| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| PN-GOV-007 | Architecture Decision Record (ADR) Template | Active | 1.0.0 | Project Owner | 2026-07-03 |

**Purpose:** Define what an ADR is, when one is required, and the exact template every ADR must follow.

**Related docs:** PN-GOV-004 §2 (tiering — when an ADR vs. a Decision Log entry is required), PN-GOV-006 (AI Collaboration Guide), PN-GOV-008 (Decision Log).

---

## 1. When an ADR Is Required

An ADR is required for any Tier 3 decision (PN-GOV-004 §2), and recommended for Tier 2 decisions that establish a pattern future modules will follow (e.g., "this is how deduction games structure their phase machine" — even though a single game's implementation is Tier 2, the *pattern* other games will copy is worth an ADR).

Rule of thumb: if reversing this decision later would require touching more than one module, or if a future session might reasonably ask "why was it built this way," write an ADR.

## 2. Storage & Numbering

- Location: `docs/adr/ADR-NNNN-kebab-case-title.md`
- Numbering: four digits, zero-padded, monotonically increasing, starting at `0001`. Never reused, even if an ADR is later superseded or rejected.
- Index: `docs/adr/README.md` lists every ADR with its status — updated in the same session an ADR is created or its status changes.

## 3. Status Values

| Status | Meaning |
|---|---|
| `Proposed` | Written, awaiting the approval required by its tier |
| `Accepted` | Approved and in effect |
| `Superseded` | Replaced by a later ADR (which must be referenced) |
| `Rejected` | Considered and explicitly not adopted (kept for history — do not delete; a rejected idea re-proposed without knowing it was already rejected wastes everyone's time) |
| `Deprecated` | Was accepted, no longer applies (e.g., due to a platform migration), but not replaced by a specific newer ADR |

## 4. Template

Copy this exactly for every new ADR:

```markdown
# ADR-NNNN: [Short, decision-focused title]

| Field | Value |
|---|---|
| Status | Proposed |
| Date | YYYY-MM-DD |
| Deciders | [who proposed / who approved] |
| Tier | 2 or 3 (PN-GOV-004 §2) |
| Related | [ADR-XXXX, PN-GOV-0NN, Decision Log entries, etc.] |

## Context

What situation makes a decision necessary? What constraints apply? Link to the relevant audit finding, risk, or spec section if applicable — don't restate context that's already written elsewhere, link to it.

## Decision

State the decision in one or two sentences, unambiguously. If it's a choice between named alternatives, name the one chosen.

## Alternatives Considered

For each alternative seriously considered:
- **[Alternative name]** — why it was not chosen.

An ADR with no alternatives listed is treated as insufficiently considered and sent back for revision before Tier 3 approval.

## Consequences

- **Positive:** what this decision enables or improves.
- **Negative / tradeoffs:** what this decision costs, complicates, or forecloses. Every real decision has tradeoffs — an ADR claiming none is not credible.
- **Follow-up required:** any other document, register, or piece of code that must be updated as a consequence (e.g., "Directory Structure PN-GOV-012 must be updated to reflect this module boundary").

## Notes

Anything else worth recording — links, benchmarks, prior art.
```

## 5. Lifecycle

1. Written as `Proposed`.
2. Approved per PN-GOV-006 §5 (tier-appropriate sign-off) → `Accepted`, logged in the Decision Log (PN-GOV-008) with a pointer to the ADR.
3. If later replaced: the old ADR's status becomes `Superseded`, with a `Related` link to the new one; the new ADR's `Related` field links back.

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial template adopted under Directive 002. |
