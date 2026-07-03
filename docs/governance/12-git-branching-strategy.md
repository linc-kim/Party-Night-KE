| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| PN-GOV-012 | Git & Branching Strategy | Active | 1.0.0 | Project Owner | 2026-07-03 |

**Purpose:** How source control is used — branching model, commit conventions, protected branches, and release tagging.

**Related docs:** PN-GOV-013 (Versioning Strategy), PN-GOV-014 (Review & Approval Workflow), PN-GOV-017 (Deployment Governance).

---

## 1. Model: Trunk-Based, Short-Lived Branches

Given the project's current size (solo owner + AI engineering sessions), a heavyweight Gitflow model would add ceremony without value. Party Night uses **trunk-based development**:

- `main` is always deployable. It is the branch Vercel production deploys from (PN-GOV-017).
- All work happens on short-lived branches off `main`, merged back within days, not weeks — long-lived feature branches are how the triplicated-registry class of drift happens (two branches independently "fixing" the same concept).
- No `develop` branch. If the project's team size grows enough that trunk-based development stops working, that's a Tier 2 decision to revisit this document, not a default to avoid trunk-based development now.

## 2. Branch Naming

`type/short-description`, kebab-case:

| Type | Use |
|---|---|
| `feat/` | New feature or capability |
| `fix/` | Bug fix |
| `chore/` | Tooling, dependency, config changes with no product behavior change |
| `docs/` | Documentation-only changes (including this governance suite) |
| `refactor/` | Restructuring with no behavior change (must state "no behavior change" in the PR description, and prove it via existing tests per PN-GOV-016) |
| `spike/` | Throwaway exploration, never merged to `main` as-is — findings get written up (Decision Log/ADR) and re-implemented properly |

Example: `fix/consent-gate-routing`, `feat/mafia-detective-night-step`.

## 3. Commit Conventions

[Conventional Commits](https://www.conventionalcommits.org/): `type(scope): summary`

- `type` matches the branch type list above (`feat`, `fix`, `chore`, `docs`, `refactor`, plus `test` for test-only additions).
- `scope` is the game or module touched (e.g., `mafia`, `game-context`, `sw`, `gov-docs`).
- Body explains **why**, not what (the diff already shows what).
- Breaking changes: `BREAKING CHANGE:` footer, triggers a MAJOR version bump per PN-GOV-013.

This convention exists partly so the Changelog (PN-GOV-009) can eventually be semi-automated from commit history — not required today, but not precluded either.

## 4. Protected Branches

- `main` requires: the Definition of Done (PN-GOV-011) satisfied, and for Tier 3 changes, recorded Project Owner approval per PN-GOV-014 — before merge, not after.
- Direct pushes to `main` are avoided even for a solo owner; branch-then-merge preserves the PR description as a searchable decision record, which a direct push discards.
- Once CI exists (PN-GOV-017), `main` additionally requires passing lint/typecheck/test/build before merge is not just an admonition, it's mechanically enforced.

## 5. Merge Strategy

- **Squash merge** by default — keeps `main`'s history one commit per logical change, matching the Conventional Commits + Changelog linkage. The branch's exploratory commit noise doesn't need to survive.
- **Merge commit** (no squash) only when a branch's individual commits are independently meaningful and reviewed as such (rare at this project's current scale) — a Tier 2 decision made explicitly in the PR, not a default.
- **Rebase** is acceptable on a feature branch before merge, never on `main`, never on a branch anyone else (or another session's in-progress work) might be depending on. This mirrors the general prohibition on force-pushing/destructive git operations without explicit authorization.

## 6. Tagging & Releases

- Tag every `main` state that gets deployed to production with its semver (PN-GOV-013): `vX.Y.Z`.
- Tag message references the Changelog entry for that version.
- Pre-1.0.0 tags (if the project isn't yet calling itself 1.0) still follow the same discipline — see PN-GOV-013 for what "1.0.0" will actually mean for this product.

## 7. What This Document Does Not Cover

- CI pipeline configuration specifics — PN-GOV-017 (Deployment Governance).
- Who approves what — PN-GOV-014 (Review & Approval Workflow).
- Version number semantics — PN-GOV-013 (Versioning Strategy).

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial strategy adopted under Directive 002. |
