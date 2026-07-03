| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| PN-GOV-011 | Definition of Done | Active | 1.0.0 | Project Owner | 2026-07-03 |

**Purpose:** The single checklist that determines whether any unit of work — feature, bug fix, refactor, or documentation change — is actually complete. No task is marked done, merged, or reported to the Project Owner as finished without satisfying every applicable item below.

**Related docs:** PN-GOV-005 (Coding Standards), PN-GOV-014 (Review & Approval Workflow), PN-GOV-016 (Testing Philosophy), PN-GOV-018 (Security Governance).

---

## The Checklist

A change is **Done** only when all applicable items are true. "Applicable" is judged honestly — a copy-only fix has no test requirement, but a reducer change always does.

### Code
- [ ] Follows PN-GOV-005 (Coding Standards) — naming, structure, styling approach, comment policy.
- [ ] No new lint errors (once PN-GOV-005 §2 tooling is in place — Phase 0 blocking item until then).
- [ ] No new TypeScript errors in touched files that are already migrated (PN-GOV-005 §1).
- [ ] No second source of truth introduced for any concept already owned elsewhere (PN-GOV-004 §1.2) — checked explicitly, not assumed.
- [ ] Every declared route, reducer action, and config entry is wired end-to-end — nothing declared-but-unused (direct response to the audit's missing-route and missing-reducer-case findings).
- [ ] No unvetted dependency added without following PN-GOV-004 §4.

### Testing (PN-GOV-016)
- [ ] Pure logic (reducers, deck builders, scoring, utility functions) has unit tests covering the change.
- [ ] Any consent/age-gating logic touched has explicit test coverage proving the gate cannot be bypassed — non-negotiable given RISK-001.
- [ ] Manually verified in at least one real or emulated device/browser for any UI change (this project has no human QA team by default — the implementing session performs this check).
- [ ] For PWA-relevant changes (SW, manifest, caching): verified offline behavior is unaffected or intentionally changed.

### Accessibility & Responsiveness (PN-GOV-004 §3)
- [ ] Interactive elements have accessible names.
- [ ] Color is not the sole signal for any state that matters to gameplay.
- [ ] Verified at minimum at a small-phone width and a tablet/desktop width.

### Documentation & Traceability
- [ ] Decision Log or ADR entry written for any Tier 2+ decision (PN-GOV-006 §7, PN-GOV-004 §2).
- [ ] Changelog (PN-GOV-009) updated for any user-facing change.
- [ ] Technical Debt Register (PN-GOV-015) updated for any debt introduced or discovered.
- [ ] Risk Register (PN-GOV-010) updated if the change affects a known risk's status or introduces a new one.
- [ ] Master Project Index (PN-GOV-002) updated if any document's status changed.

### Security (PN-GOV-018)
- [ ] No secrets, tokens, or credentials introduced into client-shipped code.
- [ ] Any change touching consent, auth (future), or Party Points (future) has gone through the elevated review path in PN-GOV-014.

### Review (PN-GOV-014)
- [ ] Self-review checklist (PN-GOV-006 §4) completed.
- [ ] Tier-appropriate approval obtained (PN-GOV-006 §5) before merge, for Tier 3 work before implementation even began.

## What "Done" Explicitly Does Not Mean

- **Not** "compiles and looks right in one manual click-through." That's a starting point, not done.
- **Not** "the Project Owner hasn't complained yet." Silence is not sign-off; explicit approval is (PN-GOV-014).
- **Not** "I'll write the tests/docs later." Later work that isn't logged as debt (PN-GOV-015) doesn't exist as far as this project's traceability is concerned — and per PN-GOV-006 §9, skipping tests to hit a deadline without logging it is a prohibited behavior.

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial Definition of Done adopted under Directive 002. |
