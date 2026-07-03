| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| AI-005 | Repository Navigation Guide | Active | 1.0.0 | Project Owner | 2026-07-03 |

**Purpose:** The map — what each folder is for, how the doc categories relate, who owns what, and where a *new* document belongs. Use this when your task isn't in AI-003's table.

---

## 1. Folder Map

| Path | Contains | Authoritative source of… |
|---|---|---|
| `docs/governance/` | `PN-GOV-001..020` | rules, standards, registers (risk/debt/decision), Master Index |
| `docs/knowledge-base/` | `PN-KB-000..009` | product *why* — vision, philosophy, principles |
| `docs/blueprint/` | `PN-BP-001` | platform *shape* — layers, capabilities, deps, offline/online |
| `docs/specs/prs/` | `PRS-000..020` | *what the platform must do* (requirements) |
| `docs/specs/gds/` | `GDS-000..029` (+ future `GDS-1NN` game specs) | *how games are designed* |
| `docs/specs/ges/` | `GES-000..021` | *how the economy works* |
| `docs/adr/` | `ADR-NNNN` + README index | *why specific decisions were made* |
| `docs/ai/` | `AI-000..009` | *how to navigate & resume* (this system) |
| `PARTY-NIGHT-ENGINEERING-AUDIT.md` | audit (root) | legacy-code baseline (historical snapshot) |
| `source/PARTY NIGHT/`, `dist/` | app source & build | the actual application |
| `.agents/` | installed tool-skills (gitignored) | external tooling, unrelated to Party Night docs |

## 2. Category Relationships (authority + role)

```
Governance ── rules ──▶ everything obeys it (Constitution supreme)
Knowledge Base ── reasoning ──▶ specs must be consistent with it
Blueprint ── structure ──▶ specs fit the platform model
Specs (PRS→GDS→GES) ── requirements/design/economy ──▶ implementation obeys them
ADRs ── decisions ──▶ record why any of the above changed
AI system ── navigation ──▶ points to all of the above, owns none of their content
```
The AI system (this category) is deliberately **content-free about the product** — it holds *navigation and live state*, and points everywhere else. This prevents it from becoming a second source of truth (`PN-GOV-004 §1.2`).

## 3. Document Ownership

All docs are Project-Owner-owned. Practically: governance/KB/Blueprint are **Active** (change via amendment + version bump, Tier 2-3 per doc). Specs are **Review** (change before approval freely; after approval, via amendment). ADRs are append-only (superseded, never edited away). AI-002 is a living doc updated every milestone.

## 4. Where a NEW Document Belongs

| If it is… | Put it in… | As… |
|---|---|---|
| A new enforceable rule/standard | `docs/governance/` | `PN-GOV-0NN` (+ amend Master Index) |
| Product philosophy/reasoning | `docs/knowledge-base/` | `PN-KB-0NN` |
| A new specification (requirements/design/economy/architecture) | `docs/specs/<lib>/` | numbered library per ADR-0004 |
| An individual game spec | `docs/specs/gds/` | `GDS-1NN-<game-id>` |
| A decision record | `docs/adr/` | `ADR-NNNN` (+ update README) |
| AI-navigation/continuity | `docs/ai/` | `AI-0NN` |

New *categories* (like a future `docs/specs/tas/`) are established via an ADR and a `PN-GOV-003` doc-class amendment — follow the precedent of ADR-0002/0003/0006/0007.

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial repository navigation guide under Directive 008. |
