| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| PN-GOV-015 | Review & Approval Workflow | Active | 1.0.0 | Project Owner | 2026-07-03 |

**Purpose:** Who reviews what, before it merges — practical enough to work for a solo Project Owner working with AI engineering sessions today, and extensible as the team grows.

**Related docs:** PN-GOV-006 §4–5 (AI self-review and approval tiers this workflow implements), PN-GOV-011 (Definition of Done), PN-GOV-012 (Git & Branching).

---

## 1. Review Requirements by Tier (per PN-GOV-004 §2)

| Tier | Review required | Who |
|---|---|---|
| 1 — Local & reversible | Self-review against PN-GOV-011 | The implementing session |
| 2 — Module-level | Self-review + Decision Log/ADR entry; Project Owner reviews asynchronously, can request changes after merge if warranted | Implementing session, then Project Owner (async) |
| 3 — Cross-cutting / platform-shaping | ADR written and **explicitly approved before implementation begins**; post-implementation review confirms the ADR was followed | Project Owner (pre-approval), then any reviewer (post-check) |

## 2. Elevated Review Path

Regardless of tier, the following categories always require Project Owner review before merge (not just before-or-after per the table above), because the cost of an undetected mistake is disproportionate to the size of the diff:

- Consent, age-gating, or safe-word logic (direct response to RISK-001 — this class of bug must never again ship undetected).
- Authentication, payments, or Party Points logic (once they exist).
- Anything touching the game registry / route table (RISK-004 — this is where the missing-route bug lived).
- New dependencies (PN-GOV-004 §4).
- Any change to this governance suite itself.

## 3. Self-Review Checklist (for every change, restated from PN-GOV-006 §4)

Before declaring work done:
1. Definition of Done (PN-GOV-011) satisfied.
2. No second source of truth introduced.
3. No unvetted dependency added.
4. Every declared route/action/config entry is actually wired.
5. If this touches an elevated-review category (§2), it is flagged as such in the PR/summary explicitly — not left for the reviewer to discover.

If a `/code-review`-style tool is available, run it for Tier 2+ changes before requesting Project Owner review — catches issues before a human's time is spent on them.

## 4. Recording Approval

- Tier 2: the Decision Log entry (PN-GOV-008) *is* the record — no separate approval artifact needed unless the Project Owner explicitly objects post-hoc, in which case that objection and its resolution become a new Decision Log entry.
- Tier 3: the ADR's `Deciders` field and status change to `Accepted` (PN-GOV-007 §5) *is* the record. An ADR sitting at `Proposed` is not approved — implementation does not begin.

## 5. Escalation

If an implementing session and the Project Owner disagree on a Tier 3 decision, the ADR stays `Proposed`, alternatives are revisited, and the decision does not proceed until resolved — there is no "implement now, get sign-off later" path for Tier 3 work. This is the direct fix for how the consent-gate feature ended up built-but-disconnected: a completed feature with no explicit "and it's routed, tested, and confirmed working" sign-off was treated as if it shipped.

## 6. As the Team Grows

When reviewers beyond the Project Owner exist, this document is amended (Tier 2 — it's a process document, not the Constitution) to add: named reviewer roles, required-reviewer-count per tier, and conflict-of-interest rules (no self-approval on Tier 3 work). Not designed speculatively now.

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial workflow adopted under Directive 002. |
