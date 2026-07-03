| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| PN-GOV-019 | Security Governance | Active | 1.0.0 | Project Owner | 2026-07-03 |

**Purpose:** Security and trust-and-safety policy across the current client-only app and the future backend/multiplayer platform. This document treats "security" broadly — it includes the age/consent-gating problem the audit found, not only classic vulnerability classes, because for this product both categories carry real user-harm potential.

**Related docs:** PN-GOV-001 §3.5, §3.7 (Constitution's security/privacy tenets), PN-GOV-004 §4 (Dependency Policy), PN-GOV-010 (Risk Register), PN-GOV-015 (Review & Approval Workflow's elevated review path).

---

## 1. Consent & Age-Gating (Highest Priority — see RISK-001)

This is elevated above generic vulnerability management because it is the specific, real failure already found in this codebase.

- Every 18+ or adult-content game **must** be reachable only through a functioning consent flow — checked, not assumed, at every release (PN-GOV-018 §2 pre-deploy gate should include a manual click-through of this path until E2E coverage exists per PN-GOV-017).
- Any change to `ConsentGate.jsx`, `NaughtyConsent.jsx`, the `RequireConsent` route guard (once restored), or the `GIVE_CONSENT` reducer path is **always** Tier 3 and always goes through the elevated review path (PN-GOV-015 §2), with no exceptions for "small" changes — this is precisely the category of change that looked small and got missed.
- Consent state is never persisted in a way that could be silently bypassed by a returning session unless the user re-confirms per the product's actual intended rule (defined in the future Game Design Spec, not assumed here).

## 2. Dependency & Supply Chain

Full policy in PN-GOV-004 §4. This section adds the security-specific enforcement:
- `npm audit` (or equivalent) run before every dependency change and on a recurring schedule against the existing tree.
- Any dependency with a known unpatched high/critical vulnerability blocks deployment (PN-GOV-018 §2) until resolved or explicitly risk-accepted by the Project Owner with a Risk Register entry.
- The `build` package finding (RISK-002) is the standing example of why this exists — remove it, and treat its presence as evidence the dependency tree needs a full audit pass, not just a spot fix.

## 3. Data & Privacy

- **Current commitment:** the app collects no user data (stated on the Home screen). This governance suite treats that as a real commitment, not marketing copy — see PN-GOV-001 §3.7.
- Any future addition of analytics, crash reporting, or telemetry of any kind is a Tier 3 decision requiring an ADR **and** a corresponding update to user-facing copy in the same change — silently adding telemetry while the UI still claims none is collected is treated as a security governance violation, not just a UX inconsistency.
- Once accounts/backend exist: standard practice applies — passwords never stored in plaintext, PII minimized, data retention policy defined in the Technical Architecture Spec before any account system ships.

## 4. Content Security & Injection

- No `innerHTML`/`dangerouslySetInnerHTML` with anything other than static, developer-authored strings (the existing `registerSW.js` toast HTML is acceptable today because it's fully static — any change that makes toast content dynamic/user-influenced must switch to safe DOM construction).
- A baseline Content Security Policy is adopted once the codebase's inline-style/inline-script footprint is reduced enough to make a meaningful policy practical (tracked as debt, not blocking current work) — logged as DEBT item when Phase 1 UI kit work begins, since extracting inline styles is a prerequisite for a real CSP.
- User-generated content: today, none exists (all card content is developer-authored). Any future feature allowing user-submitted content (custom decks, chat, usernames) requires sanitization design as part of its Tier 3 spec before implementation.

## 5. Future Multiplayer / Backend Security Baseline

Pre-registered requirements for when this work begins (not built today, but decided now so it isn't improvised later):
- Server-authoritative game state for anything scoring/currency-related (PN-GOV-001 §3.5, RISK-006).
- Rate limiting and abuse protection on any public matchmaking/room-join surface.
- Auth tokens never logged, never placed in URLs.
- WebSocket connections authenticated and scoped to the room/session they belong to — no broadcast-to-all-connected-clients pattern for room-scoped game state.

## 6. Vulnerability Handling

No public disclosure program exists at this project's current size. If a security issue is found (by any session or user report), it is logged immediately in the Risk Register (PN-GOV-010) with severity, and Tier 3 review applies to any fix touching consent, auth, or data handling per §1 above. A lightweight disclosure policy is adopted (Tier 2 amendment to this document) once the app has meaningful external traffic.

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial governance adopted under Directive 002. |
