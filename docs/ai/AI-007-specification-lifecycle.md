| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| AI-007 | Specification Lifecycle | Active | 1.0.0 | Project Owner | 2026-07-03 |

**Purpose:** How a specification document moves through states, who approves transitions, and how it's amended. Extends the general document lifecycle (`PN-GOV-003 §4`) with spec-specific approval rules.

---

## States

```
Draft → Review → Approved/Active → Superseded → Archived
```

| State | Meaning | Who moves it here |
|---|---|---|
| **Draft** | Being written; not binding | Author (AI session) |
| **Review** | Complete, awaiting Project-Owner sign-off; not yet binding | Author marks Review when complete |
| **Approved / Active** | Binding; implementation may rely on it | **Project Owner only** (`PN-GOV-006 §2`) — always Tier 3 |
| **Superseded** | Replaced by a newer spec (which is referenced) | Project Owner, on approving the replacement |
| **Archived** | No longer active, kept for history in `docs/archive/` | Project Owner (`PN-GOV-003 §4`) |

**Current reality (AI-002):** PRS, GDS, GES are all at **Review** — none Approved/Active yet. This is the norm until the Project Owner signs off.

## Approval Rules

1. A spec becomes `Active` only by **explicit Project-Owner sign-off** — never by an AI session, never by default, never because it "looks done" (`PN-GOV-006 §2`, `PN-GOV-015`).
2. A spec at `Review` may be freely revised (it's not binding yet). A spec at `Active` changes **only by amendment** (below).
3. Implementation may not rely on a `Review` spec as if approved — but *drafting downstream specs* against a `Review` spec is fine (that's how the stack was built).

## Amendment Procedure (for Active specs)

1. Propose the change; state what changes and why.
2. If it reverses prior guidance or is cross-cutting → ADR (`PN-GOV-007`) + Project-Owner sign-off (Tier 3). Otherwise a Decision Log entry (Tier 2).
3. Edit the spec, **bump its version** (`PN-GOV-003 §5`: MAJOR reverses guidance, MINOR adds, PATCH fixes), add a Version History row.
4. Update the Master Index (`PN-GOV-002`) and any cross-references that a MAJOR change affects.
5. Never silently edit an Active spec (`PN-GOV-006 §3`).

## Numbering & Naming

Numbered modular libraries under `docs/specs/<lib>/` (ADR-0004). Individual game specs: `GDS-1NN-<game-id>`. New spec *libraries* (e.g., a multi-doc TAS) are established via ADR + `PN-GOV-003` doc-class note, following precedent.

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial specification lifecycle guide under Directive 008. |
