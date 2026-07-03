| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| AI-006 | Development Lifecycle Guide | Active | 1.0.0 | Project Owner | 2026-07-03 |

**Purpose:** The end-to-end path an idea travels, from conception to maintenance, and which governance artifact governs each step. A quick map so a session knows *what stage its work is at* and *what's required before moving to the next*.

---

## The Lifecycle

```
Idea → Discussion → ADR (if Tier 3) → Specification → Architecture →
Implementation → Testing → Review → Deployment → Operations → Maintenance → Revision
```

| Stage | What happens | Governed by | Gate to next stage |
|---|---|---|---|
| **Idea** | A capability/feature is proposed | — | Is it in scope? (`PN-KB-002 §2`, `PRS-003`, Blueprint boundaries `PN-BP-001 §10`) |
| **Discussion** | Feasibility, tier, tensions surfaced | `PN-GOV-004 §2` (tiering) | Tier decided; contradictions logged not hidden |
| **ADR** (Tier 3 only) | Decision recorded + Project-Owner sign-off | `PN-GOV-007`, `PN-GOV-015` | ADR `Accepted` before implementation |
| **Specification** | *What* it must do, written & approved | `PN-GOV-006 §2`, AI-007 | Spec `Active` (Project-Owner sign-off) |
| **Architecture** | *How* it's built (TAS-level) | future TAS, `PN-GOV-004` | Architecture consistent with specs & Blueprint |
| **Implementation** | Code written | `PN-GOV-005` (coding standards) | Meets Definition of Done |
| **Testing** | Verified | `PN-GOV-016/017`, `PRS-018`, `GDS-028` | Tests pass; safety tests present (RISK-001 class) |
| **Review** | Self-review + approval path | `PN-GOV-011`, `PN-GOV-015` | Tier-appropriate approval |
| **Deployment** | Ships | `PN-GOV-018` | SW/PWA update-safety checklist passed |
| **Operations** | Runs live | future Operations Spec, `GES-019` (economy ops) | — |
| **Maintenance** | Fixes, upkeep | `PN-GOV-016` (tech debt) | — |
| **Revision** | Spec/decision changes | AI-007 (amendment), ADR supersession | Amendment logged, version bumped |

## Key Rules Across the Lifecycle

- **Proportionate process (`PN-GOV-001 §8`):** a one-line copy fix does not need an ADR; a multiplayer protocol does. Match ceremony to risk/reversibility (`PN-GOV-004 §2`).
- **Spec before implementation for Tier 3** — but the offline app's existing-bug fixes (Stage 0) are largely Tier 1-2 and proceed against the audit + existing specs once those specs are `Active`.
- **Nothing skips its gate silently.** If a stage's gate isn't met, surface it — don't proceed and hope.

## Where the Project Is Now (see AI-002)

The project is at the **Specification** stage for the platform, and pre-**Implementation** for even the Stage-0 audit fixes (which wait on spec approval + OD decisions). The next lifecycle artifact is the **Technical Architecture Specification**.

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial development lifecycle guide under Directive 008. |
