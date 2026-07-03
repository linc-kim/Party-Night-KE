| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| PN-GOV-018 | Deployment Governance | Active | 1.0.0 | Project Owner | 2026-07-03 |

**Purpose:** How Party Night gets released — environments, PWA-specific release safety (service worker rollout is not like a normal web deploy), and rollback.

**Related docs:** PN-GOV-012 (Git & Branching — tagging), PN-GOV-014 (Versioning Strategy — SW cache versioning), PN-GOV-017 (Testing Philosophy — CI gating referenced here).

---

## 1. Environments

| Environment | Trigger | Purpose |
|---|---|---|
| Local | `npm run dev` | Development; SW disabled by default (existing `vite.config.js devOptions.enabled: false`) |
| Preview | Every PR/branch push (Vercel) | Reviewable, shareable build per change; never receives real user traffic |
| Production | Merge to `main`, tagged per PN-GOV-013 | Live app at the production domain |

Future backend environments (staging API, production API) are added to this document via a Tier 2 amendment when the platform phase's Technical Architecture Spec defines them — not created speculatively now.

## 2. Pre-Deploy Gate

Before any merge to `main` is deployed to production:
1. CI green: lint, typecheck (migrated files), unit tests, E2E smoke suite (PN-GOV-017).
2. Definition of Done (PN-GOV-011) satisfied for every change in the release.
3. Changelog (PN-GOV-009) updated.
4. For any release touching the service worker, caching strategy, or manifest: the SW Update Safety Checklist (§3) is completed.

## 3. Service Worker Update Safety Checklist

PWAs fail differently from normal web apps on deploy — a user can be running yesterday's cached JS against today's expectations if the update flow is wrong. This project already has a well-built update mechanism (`registerSW.js`'s toast + `SKIP_WAITING` flow); deployment governance exists to make sure it's never bypassed or broken silently.

- [ ] `registerType: 'prompt'` behavior verified — users see the "Update ready" toast, not a silent forced reload mid-game.
- [ ] `globPatterns` in `vite.config.js` still captures every asset that needs precaching (a missed pattern means an asset 404s offline).
- [ ] If any precached URL structure changed, verify old clients can still reach a valid fallback (`offline.html` or app shell) during the transition window.
- [ ] Cache version bumped if required per PN-GOV-014 §2.
- [ ] Manually tested: install the app, deploy the new version, confirm the update toast appears and applying it doesn't lose in-progress game state destructively (a mid-round forced reload is a real UX regression, not just a technical detail).

## 4. Rollback

- Vercel's deployment history allows instant rollback to the previous production deployment — this is the primary rollback mechanism and requires no special tooling.
- Because the SW aggressively precaches, a rollback **does not** guarantee already-installed users immediately revert — they roll back on their next update-check cycle (currently polled every 60s per `registerSW.js`). This is stated explicitly here so a rollback is never assumed to be instant for all users.
- Any rollback is logged as a Decision Log entry (Tier 2 minimum) stating what broke and why — a silent rollback with no record is how the same mistake gets repeated.

## 5. Release Freeze Policy

No freeze policy is needed at current team size (a freeze exists to prevent conflicting concurrent changes across a larger team). This section is a placeholder, activated (via Tier 2 amendment) once the team or release cadence grows enough to need it — e.g., around planned marketing pushes or app-store-adjacent submission windows if a PWA wrapper distribution is ever pursued (subject to PN-GOV-001 §3.1's constraint that it stays a thin shell, never a fork).

## 6. Secrets & Configuration

No backend secrets exist today (fully static/client PWA). When a backend is introduced:
- Secrets never live in the repository, in client-shipped code, or in this documentation.
- Environment-specific configuration is managed via the hosting platform's environment variable system, scoped per environment (§1) — full detail deferred to PN-GOV-019 (Security Governance) and a future Technical Architecture Spec, not decided here.

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial governance adopted under Directive 002. |
