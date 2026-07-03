| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| PN-GOV-010 | Risk Register | Active | 1.0.0 | Project Owner | 2026-07-03 |

**Purpose:** A living inventory of known risks to the project — safety, security, quality, and delivery — with owners and mitigation status. This is distinct from PN-GOV-015 (Technical Debt Policy): debt is *known-suboptimal code*; risk is *known potential for harm or failure*. The two overlap but are tracked separately because they're resolved differently (debt is paid down in refactor work; risk is mitigated, transferred, or accepted).

**Related docs:** PN-GOV-006 (AI Collaboration Guide — update triggers), PN-GOV-015 (Technical Debt Policy), PN-GOV-018 (Security Governance).

---

## How to Use This Register

- Every risk gets an ID (`RISK-NNN`), a category, likelihood, impact, mitigation, owner, and status.
- **Likelihood/Impact:** Low / Medium / High.
- **Status:** `Open` (unmitigated), `Mitigating` (work in progress), `Accepted` (consciously not fixing, with rationale), `Closed` (resolved — kept in the table with status `Closed` for history, not deleted).
- New risks discovered during any session are added immediately (PN-GOV-006 §8). Do not wait for a "risk review" ceremony that doesn't exist yet at this project's size.

## Register

| ID | Category | Description | Likelihood | Impact | Mitigation | Owner | Status |
|---|---|---|---|---|---|---|---|
| RISK-001 | Safety / Trust | 18+ consent gates (`ConsentGate.jsx`, `NaughtyConsent.jsx`) exist in the codebase but are not wired into any route — adult-content games are reachable with zero age/consent friction. | High (currently true) | High (safety, brand trust, potential platform-store rejection if ever distributed via app stores as a PWA wrapper) | Restore routing + `RequireConsent` guard + `GIVE_CONSENT` reducer case as a Phase 0 fix, per the audit's B1 finding. Track as a Tier 3 item given its safety classification (PN-GOV-004 §2). | Project Owner | Open |
| RISK-002 | Supply chain | Unvetted `build` npm package present in `package.json` dependencies with no discoverable purpose. | Medium (unknown package intent) | Medium–High (arbitrary code execution risk if malicious/compromised) | Remove immediately; audit `package.json` fully per PN-GOV-004 §4. | Project Owner | Open |
| RISK-003 | Quality / Regression | Zero automated test coverage; `lint`/`typecheck` npm scripts reference unconfigured tooling. | High | Medium (regressions ship undetected; every fix risks a silent new break) | PN-GOV-016 (Testing Philosophy) + Phase 0/1 roadmap: real ESLint config, then risk-based test coverage starting with reducers/deck-builders/scoring. | Project Owner | Open |
| RISK-004 | Architecture | Game metadata (name, route, accent color, min/max players) declared in three independent places; already caused one shipped bug (Impostor missing from `PLAY_ROUTES`). | Medium (recurrence likely without consolidation) | Medium (silent broken routes/features) | Consolidate into a single registry per PN-GOV-004 §1.2, Tier 2 work tracked via PN-GOV-015. | Project Owner | Open |
| RISK-005 | UX / Trust | Settings toggles for sound, vibration, motion, and safe-word reminder are persisted but never read by gameplay — users believe a preference is respected when it isn't. | High (currently true) | Low–Medium (trust erosion, not safety) | Wire toggles into `useFeedback`/`useMotionControls` consumption, or remove the controls if not planned to be honored soon — decide explicitly, don't leave silently broken. | Project Owner | Open |
| RISK-006 | Data integrity (future) | Once Party Points / competitive scoring exist, any client-computed score is untrustworthy without server authority. | Low (not yet built) | High (once built — cheating, disputed rankings) | Constitutional requirement (PN-GOV-001 §3.5): server-authoritative scoring is mandatory before any competitive/currency feature ships. Enforced at spec-approval time (Tier 3), not retrofitted after launch. | Project Owner | Accepted (deferred — no competitive features exist yet; risk is pre-registered so it can't be forgotten when that work starts) |
| RISK-007 | Privacy / Brand promise | The Home screen currently states "No data collected" — any future analytics or backend telemetry must not silently contradict this without a deliberate, disclosed decision. | Low (no telemetry exists today) | Medium (trust/legal exposure if silently broken) | PN-GOV-018 §Privacy: any telemetry addition requires a Tier 3 ADR and an explicit update to user-facing copy in the same change. | Project Owner | Accepted (monitoring — revisit if/when analytics needs arise) |
| RISK-008 | Performance | Single ~498 KB JS bundle loads on first visit; `manualChunks` config produces an empty react chunk (misconfigured). | Medium | Medium (first-visit performance on the target Kenyan mobile-network audience — directly affects the product's stated audience) | Route-level code splitting + `manualChunks` fix, tracked in PN-GOV-015 and scheduled per the audit's Phase 1 roadmap. | Project Owner | Open |
| RISK-009 | Continuity | No confirmed git history exists for the project prior to this governance suite; the zips are the only known source of truth. | Medium (unconfirmed) | High if true (no rollback safety net, no blame/history for future debugging) | Confirm with Project Owner (open question, see audit Phase 5 #8) and initialize a proper git repository with the current state as the first commit if none exists. | Project Owner | Open |

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial register adopted under Directive 002, seeded with 9 risks derived directly from the completed engineering audit. |
