| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| PN-GOV-014 | Versioning Strategy | Active | 1.0.0 | Project Owner | 2026-07-03 |

**Purpose:** What version numbers mean for the application, and separately, for the service worker / cache generation — a PWA-specific concern this project must get right given its offline-first commitment. (Document versioning itself is covered in PN-GOV-003 §5 — this document is about the *product's* version, not governance docs' versions.)

**Related docs:** PN-GOV-009 (Changelog), PN-GOV-012 (Git & Branching — tagging), PN-GOV-017 (Deployment Governance — SW update safety).

---

## 1. Application Versioning: Semantic Versioning

`MAJOR.MINOR.PATCH`, per [semver.org](https://semver.org):

- **MAJOR** — breaking changes to saved-state compatibility, removal of a game, or a change a returning user would experience as "this isn't the app I knew" (e.g., a fundamental redesign, dropping offline support for a feature that used to work offline). Also bumped for the eventual introduction of accounts/multiplayer as a first-class MAJOR milestone.
- **MINOR** — new games, new features, non-breaking settings additions.
- **PATCH** — bug fixes, content additions (new cards to an existing deck), performance improvements, copy fixes.

### What Counts as "1.0.0"

The `package.json` currently declares `"version": "1.0.0"` despite the audit finding significant unfinished/broken functionality (unrouted consent gates, dead settings). Under this governance suite, **1.0.0 is not yet earned** — it is redeclared once:
1. RISK-001 (consent gates) is closed.
2. The Definition of Done (PN-GOV-011) has been enforced across at least one full release cycle.
3. The Project Owner explicitly designates a release as 1.0.0 — this is a product decision, not an engineering one, and is logged in the Decision Log as Tier 3.

Until then, versions increment from a pre-1.0 baseline (`0.x.y`) reflecting the "everything may still change" reality semver intends that range to communicate.

## 2. Service Worker / Cache Versioning

This is a PWA-specific concern the audit flagged (the `sw-custom.js` reference file uses a hand-set `CACHE_VERSION = 'v1.0.0'` string that isn't actually wired into the generated build).

Rules:
1. The generated service worker (via `vite-plugin-pwa`'s `generateSW`) already content-hashes assets — this is the primary correctness mechanism and must not be second-guessed by a manually-maintained version string that can drift out of sync (exactly what happened with `sw-custom.js`).
2. If a custom SW strategy (`injectManifest`) is adopted later (see the audit's PWA review), any manual cache-version constant **must** be bumped in the same commit as any change to precached URLs or caching strategy — enforced via Definition of Done (PN-GOV-011), not left to memory.
3. Application version (§1) and cache version are allowed to diverge in cadence (not every PATCH needs a forced SW cache bust) but a MAJOR bump always forces one, to guarantee returning offline users aren't stuck on stale, incompatible cached code.

## 3. Pre-Release / Preview Versions

Vercel preview deployments (PN-GOV-017) are not versioned via semver tags — they're identified by branch/commit, ephemeral by nature, and never promoted to a version tag directly; a preview is promoted to a real release only by merging to `main` and tagging per PN-GOV-012 §6.

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial strategy adopted under Directive 002. |
