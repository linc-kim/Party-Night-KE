| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| PN-GOV-003 | Documentation Standards | Active | 1.4.0 | Project Owner | 2026-07-03 |

**Purpose:** Define how every document in this project — governance, specs, ADRs, code-level docs — is written, versioned, stored, and kept alive rather than rotting.

**Related docs:** PN-GOV-001 (Constitution — authority), PN-GOV-002 (Master Project Index — the map), PN-GOV-007 (ADR Template), PN-GOV-019 (Project Memory & Knowledge Management).

---

## 1. Directory Layout

```
Party Night KE/
├── docs/
│   ├── governance/        ← this suite (PN-GOV-001..020)
│   ├── knowledge-base/     ← permanent philosophy/vision/principles encyclopedia (PN-KB-000..009)
│   ├── blueprint/           ← the Platform Blueprint (PN-BP-001) — sits between Knowledge Base and specs
│   ├── adr/                  ← Architecture Decision Records
│   ├── specs/                 ← formal specifications
│   │   └── prs/                ← Product Requirements Specification library (PRS-000..020) — first spec, Directive 005
│   └── PARTY-NIGHT-ENGINEERING-AUDIT.md ← baseline audit (2026-07-03), read-only historical record
```
Do not create documentation outside `docs/` except a root `README.md` (product-facing) and `CHANGELOG.md`-style artifacts explicitly assigned elsewhere in this suite.

## 2. File Naming

- Governance docs: `NN-kebab-case-title.md`, two-digit prefix matching the Master Project Index order. Never renumber an existing doc — if order changes, update the index, not the filename.
- Knowledge Base docs: `NN-kebab-case-title.md`, two-digit prefix starting at `00` (the index itself), IDs prefixed `PN-KB-` (not `PN-GOV-`) to signal a distinct document class — see §9.
- Blueprint doc: `docs/blueprint/01-platform-blueprint.md`, ID prefixed `PN-BP-` — see §10. A single document, not a numbered suite; no index file is needed at this size.
- ADRs: `docs/adr/ADR-NNNN-kebab-case-title.md`, four-digit, monotonically increasing, never reused even if an ADR is superseded.
- Specs — two permitted forms (per ADR-0004):
  - **Standalone spec:** `docs/specs/kebab-case-title.md`, no numeric prefix (referenced by name).
  - **Modular spec library:** a cohesive set of many interdependent documents may use a `PREFIX-NNN` numbering scheme in its own subdirectory, e.g. `docs/specs/prs/PRS-NNN-kebab-case-title.md`. The numbering exists because dense cross-referencing across a large library needs stable, precise IDs — the "write down what matters" principle applied to spec structure. The Product Requirements Specification (`PRS-`) is the first such library.

## 3. Required Header Block

Every document in `docs/` opens with this table, immediately after the title line:

```markdown
| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| PN-GOV-0NN | ... | Draft/Active/Deprecated | X.Y.Z | ... | YYYY-MM-DD |
```
followed by a one-line **Purpose** statement and a **Related docs** list. This is non-negotiable — a document without this header is not a governed document and carries no authority.

## 4. Document Lifecycle

`Draft → Review → Active → Deprecated → Archived`

- **Draft** — being written or substantially reworked. Not binding.
- **Review** — complete, awaiting Project Owner sign-off for Tier 2/3 documents (PN-GOV-006 defines tiers). Not yet binding.
- **Active** — binding. This is the default state for the governance suite once adopted.
- **Deprecated** — superseded by a newer document or ADR; kept for historical traceability, must state what supersedes it in the header's Related docs line.
- **Archived** — moved to `docs/archive/` (created on first use), never deleted. History is not erased, only marked inactive. This mirrors the "investigate before deleting" principle applied to code.

## 5. Versioning of Documents

Documents use `MAJOR.MINOR.PATCH`:
- **MAJOR** — a change that reverses or fundamentally alters prior guidance (requires the same approval tier as adopting the document fresh).
- **MINOR** — new sections, clarifications that add material guidance.
- **PATCH** — typo fixes, formatting, broken link repair — no approval required.

Every substantive change appends a row to the document's **Version History** table at the bottom. Do not silently edit history away.

## 6. Style Rules

- Markdown only. No binary formats for anything meant to be diffed or read by future sessions.
- Tables for anything tabular (registers, logs, matrices) — never prose paragraphs pretending to be a table.
- Diagrams: Mermaid, fenced in the markdown file itself, not external image files (external images can't be diffed and rot silently).
- Prefer numbered/bulleted lists over dense paragraphs for anything procedural.
- Every acronym or Party Night–specific term used in a spec (not governance doc) must appear in that spec's glossary section — specs are read by people without this conversation's context.

## 7. Update Rules

1. No document is edited without bumping its version per §5 and appending to Version History.
2. Any edit to an **Active** governance document that changes a rule (not a typo) requires the approval tier defined for that document type in PN-GOV-006. Documentation Standards itself, being a governance doc, requires Tier 2 approval to change materially.
3. When a document references another by Doc ID, that reference must be checked for staleness whenever the referenced document changes MAJOR version.
4. The Master Project Index (PN-GOV-002) must be updated in the same session as any document's creation, status change, or archival — an index that lags reality is worse than no index.

## 9. Knowledge Base Documents (`docs/knowledge-base/`)

Established under Directive 003 / ADR-0002. Distinct document class from the governance suite:

- **Purpose difference:** governance docs (`PN-GOV-`) are process/rules; Knowledge Base docs (`PN-KB-`) are permanent philosophy, vision, and product understanding — see PN-KB-000 §1 and PN-GOV-001 §6a for the full authority relationship.
- **Header block:** identical format to §3 above, with `PN-KB-NNN` IDs.
- **Amendment weight:** most Knowledge Base content amends at Tier 2 (PN-GOV-004 §2) — it is an evolving encyclopedia, not a compliance rulebook. Specific identity-defining sections are individually flagged within their own documents as requiring Project-Owner sign-off equivalent to a Constitutional amendment (currently: PN-KB-001's Mission/Core Values, PN-KB-002's "What Party Night Is Not") — the elevated weight is a property of the section, not the whole document class.
- **Index:** `docs/knowledge-base/00-knowledge-base-index.md` (PN-KB-000) serves the same role for this suite that PN-GOV-002 serves for governance, and is registered as a subsection of PN-GOV-002 itself (§5a).

## 10. The Platform Blueprint (`docs/blueprint/`)

Established under Directive 004 / ADR-0003. A third, distinct document class, positioned explicitly between the Knowledge Base (why) and future Specifications (how):

- **Purpose difference:** Knowledge Base docs (`PN-KB-`) are permanent philosophy; the Blueprint (`PN-BP-`) is architectural/product *modeling* — platform layers, capability boundaries, dependencies, and evolution — without implementation detail (no APIs, no schemas, no framework choices; that remains Specification territory).
- **Header block:** identical format to §3 above, with `PN-BP-NNN` IDs.
- **Amendment weight:** the Blueprint document as a whole amends at Tier 2 (PN-GOV-004 §2). Specific sections are individually flagged within the document as requiring Project-Owner sign-off equivalent to a Constitutional amendment (currently: the Offline/Online Relationship and Product Boundaries sections of PN-BP-001) — same pattern as the Knowledge Base's elevated-weight sections (§9 above).
- **Authority relationship:** does not compete with or override the Constitution or governance suite; where it elaborates an existing rule (offline-first, server-authoritative multiplayer, web-first) it cross-references rather than restates, per PN-GOV-004 §1.2 and the pattern already established for the Knowledge Base in PN-GOV-001 §6a.

## 11. The AI Session Continuity System (`docs/ai/`)

Established under Directive 008 / ADR-0007. A distinct operational document class (`AI-`) whose job is onboarding, navigation, and living project-state — **not** product, rules, or reasoning content:

- **Purpose difference:** the `AI-` class *points to* authoritative homes (governance/KB/Blueprint/specs) rather than restating them; it exists to let a new Claude session onboard from the repository fast. Its only genuinely new content is the living Project State (`AI-002`), the handoff template (`AI-004`), the context-recovery procedure (`AI-009`), and the task-segmented reading order (`AI-003`).
- **Header block:** identical format to §3, with `AI-0NN` IDs.
- **Authority relationship:** subordinate and non-authoritative on rules. `PN-GOV-006` (AI Collaboration Guide) remains authoritative for enforceable AI behavior; `AI-008` is an explicitly-marked digest of it. `PN-GOV-020` remains authoritative for the knowledge taxonomy. On any conflict, the governance document wins (`PN-GOV-004 §1.2` — no second source of truth). See AI-000 §2.
- **Amendment weight:** Tier 2. `AI-002` is a *living* document updated every milestone (not formally versioned per edit beyond its own Version History).
- **Index:** `docs/ai/AI-000-collaboration-index.md`, registered as a subsection of PN-GOV-002 (§2f).

## 8. What Does Not Belong in `docs/`

- Ephemeral session notes, scratch analysis, or in-progress reasoning — use the AI session's own scratchpad, not the repo.
- Anything derivable by reading the code (folder structure explanations belong in PN-GOV-012, not scattered READMEs that go stale).
- Secrets, credentials, or environment-specific configuration — see PN-GOV-018 (Security Governance).

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial standard adopted under Directive 002. |
| 1.1.0 | 2026-07-03 | Added §9 defining the Knowledge Base (`PN-KB-`) document class, and registered `docs/knowledge-base/` in the directory layout and naming rules, under Directive 003 / ADR-0002. Additive. |
| 1.2.0 | 2026-07-03 | Added §10 defining the Platform Blueprint (`PN-BP-`) document class, and registered `docs/blueprint/` in the directory layout and naming rules, under Directive 004 / ADR-0003. Additive. |
| 1.3.0 | 2026-07-03 | §2 amended (ADR-0004) to permit numbered modular spec libraries (`PREFIX-NNN`) alongside name-only standalone specs; registered `docs/specs/prs/` in the directory layout. Resolves the PRS-naming conflict surfaced in PRS-000 §3.2. Additive. |
| 1.4.0 | 2026-07-03 | Added §11 defining the AI Session Continuity System (`AI-`) document class; registered `docs/ai/`, under Directive 008 / ADR-0007. Additive. |
