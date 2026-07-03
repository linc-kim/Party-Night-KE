# ADR-0004: Permit Numbered, Modular Specification Libraries (resolving PRS naming vs. PN-GOV-003 §2)

| Field | Value |
|---|---|
| Status | Accepted |
| Date | 2026-07-03 |
| Deciders | Project Owner (Directive 005), AI Engineering Session (drafted) |
| Tier | 2 |
| Related | DEC-0006, PN-GOV-003 §2, PRS-000 §3.2, ADR-0001 |

## Context

PN-GOV-003 §2 (Documentation Standards, adopted under ADR-0001) states that specifications live at `docs/specs/kebab-case-title.md` with **"no numeric prefix (specs are referenced by name, not sequence)."** That rule assumed specs would be a handful of independently-named documents.

Directive 005 commissioned the Product Requirements Specification as a **modular library of 21 interdependent documents** (`PRS-000` through `PRS-020`), which cross-reference each other constantly (a requirement in PRS-016 points to its measurable bar in PRS-005; the traceability matrix in PRS-020 indexes all of them). Numbered IDs make those cross-references precise and stable. This directly conflicts with the "no numeric prefix" rule.

The conflict was surfaced in PRS-000 §3.2 rather than silently resolved, per PN-GOV-006 §3 and the Directive's own instruction to document contradictions.

## Decision

Amend PN-GOV-003 §2 to permit **numbered, modular specification libraries** as an explicit exception to the name-only convention: a specification that is a cohesive library of many interdependent documents may use a `PREFIX-NNN` numbering scheme (e.g., `PRS-NNN`), placed in its own subdirectory under `docs/specs/`. Standalone single-document specs continue to use the name-only convention. The PRS library (`docs/specs/prs/PRS-NNN-*.md`) is the first instance.

## Alternatives Considered

- **Rename the PRS library to name-only files (no numbers).** Rejected as the default, but explicitly preserved as a fallback: the library's *content* does not depend on the filenames, so if the Project Owner prefers the original convention, the library can be renamed and this ADR reverted with zero content loss (noted in PRS-000 §3.2). It was not chosen because numbered IDs materially improve cross-reference precision across 21 documents, which is the same "write down what matters" value the governance suite is built on.
- **Leave PN-GOV-003 §2 unchanged and let the PRS library quietly violate it.** Rejected outright — an unamended, silently-violated standard is exactly the undocumented-divergence failure mode ADR-0001 exists to prevent.
- **Treat the whole PRS library as one "document" to satisfy the name-only rule.** Rejected — it contradicts Directive 005's explicit instruction not to produce one large PRD, and would discard the modularity that makes the library maintainable.

## Consequences

- **Positive:** the naming standard now accommodates modular spec libraries (the PRS, and future libraries like a multi-document Technical Architecture Spec) without repeated per-library conflicts. The resolution is recorded, not improvised.
- **Negative / tradeoffs:** two naming conventions now coexist under `docs/specs/` (name-only for standalone specs, numbered for libraries) — a small amount of added rule complexity, mitigated by the clear "library vs. standalone" distinction.
- **Follow-up required:** PN-GOV-003 §2 updated (MINOR); PN-GOV-002 registers the PRS library (§2c); DEC-0006 logged; `docs/adr/README.md` updated.

## Notes

Tier 2, not Tier 3, because it is a documentation-convention change with no product, safety, or architectural impact — but it still warrants an ADR because it amends a governance standard and sets a precedent for all future spec libraries.
