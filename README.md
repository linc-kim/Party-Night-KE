# Party Night

The ultimate party game app for Kenya — an **offline-first Progressive Web App**. One phone, a group of people, ~16 pass-the-phone games with deeply Kenyan content. No account, no internet needed, web-first forever.

---

## 🤖 Starting a Claude Code (AI) session? Read this first.

**Do not rely on conversation history, and do not load the whole repository.** This project's memory lives in the repository itself.

**Start every session here, in order:**
1. [`docs/ai/AI-001-onboarding-guide.md`](docs/ai/AI-001-onboarding-guide.md) — orient in minutes.
2. [`docs/ai/AI-002-project-state.md`](docs/ai/AI-002-project-state.md) — what's done, what's open, what's next (living snapshot).
3. [`docs/ai/AI-003-reading-order.md`](docs/ai/AI-003-reading-order.md) — read only what your task needs.

Then run the pre-work checklist in [`docs/ai/AI-009-context-recovery-guide.md`](docs/ai/AI-009-context-recovery-guide.md) §4. End your session with an [`AI-004`](docs/ai/AI-004-session-handoff-template.md) handoff and update `AI-002` if a milestone completed.

Full index: [`docs/ai/AI-000-collaboration-index.md`](docs/ai/AI-000-collaboration-index.md).

---

## 📚 Documentation Map (the project's permanent memory)

| Area | Location | What it is |
|---|---|---|
| **Governance** | [`docs/governance/`](docs/governance/) | The rules — Constitution, standards, registers. Start at the [Master Index](docs/governance/02-master-project-index.md). |
| **Knowledge Base** | [`docs/knowledge-base/`](docs/knowledge-base/) | The *why* — vision, philosophy, principles. |
| **Platform Blueprint** | [`docs/blueprint/`](docs/blueprint/) | The platform's *shape* — layers, capabilities, evolution. |
| **Specifications** | [`docs/specs/`](docs/specs/) | Requirements (`prs/`), Game Design (`gds/`), Game Economy (`ges/`). |
| **Decision Records** | [`docs/adr/`](docs/adr/) | Why specific decisions were made. |
| **AI Continuity** | [`docs/ai/`](docs/ai/) | How to onboard & resume (see above). |
| **Engineering Audit** | [`PARTY-NIGHT-ENGINEERING-AUDIT.md`](PARTY-NIGHT-ENGINEERING-AUDIT.md) | Baseline audit of the current app (historical snapshot). |

**Authority order:** Constitution → Governance → Knowledge Base → Blueprint → Specs. The Constitution wins on any conflict.

---

## Current Status (summary — authoritative in [`AI-002`](docs/ai/AI-002-project-state.md))

Specification phase, pre-implementation. Governance, Knowledge Base, and Blueprint are **Active**; the PRS, GDS, and GES spec libraries are complete and at **Review**, awaiting Project-Owner sign-off. No new production code has been written under this governance yet; the legacy offline PWA's known defects (notably an unrouted 18+ consent gate) are not yet fixed.
