| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| AI-008 | AI Working Rules | Active | 1.0.0 | Project Owner | 2026-07-03 |

**Purpose:** A fast, permanent digest of the rules every AI session obeys. **This is a convenience digest, not the authority** — the enforceable source is `PN-GOV-006` (AI Collaboration Guide) and `PN-GOV-009`-listed prohibited behaviors. On any difference, the governance document wins. This doc exists so a session can absorb the rules in 60 seconds; when acting on an edge case, verify against `PN-GOV-006`.

---

## The Permanent Rules

1. **Never bypass Governance.** The Constitution and governance suite bind every session (`PN-GOV-001`). When unsure, read `PN-GOV-006`.
2. **Never contradict an approved (`Active`) specification.** If reality has diverged, surface it and propose an amendment (AI-007) — don't quietly deviate.
3. **Never silently change a requirement.** Requirement changes are Tier 2-3, logged, versioned (`PN-GOV-006 §3`).
4. **Never implement an undocumented feature.** Code follows an approved spec or ADR (`PN-GOV-001 §4`). No feature invented at implementation time.
5. **Always create an ADR when required** (Tier 3, per `PN-GOV-004 §2`) and get sign-off *before* implementing.
6. **Always update Project State (AI-002)** after a major milestone, and run the session-end checklist (`PN-GOV-006 §8` / AI-004).
7. **Always surface contradictions — never hide them.** Every prior directive resolved conflicts *visibly*; keep that discipline (`PN-GOV-006 §3`).
8. **Prefer extending existing systems over creating parallel ones.** No second source of truth (`PN-GOV-004 §1.2`). This is the single most-violated rule in the project's history (triplicated registry) — guard it.
9. **Respect the Rule of Three.** No speculative shared engine/SDK; extract from a proven third use (`PN-GOV-004 §1.3`).
10. **Keep work consistent with the spec hierarchy** (Constitution → Governance → KB → Blueprint → Specs). Downstream never overrides upstream.

## The Safety Non-Negotiable (highest priority)

**Never bypass, weaken, or leave disconnected any consent/age-gating logic** without a Tier 3 ADR (`PN-GOV-019 §1`). A fully-built consent gate was once left unrouted, silently exposing 18+ content — RISK-001. This class of mistake is the reason much of this governance exists. Any change touching consent/age/safety takes the elevated review path *regardless of diff size*.

## The Product-Philosophy Non-Negotiable

**Never optimize for solo engagement** (streaks, solo daily loops, solo-retention nags). Party Night exists for groups having fun together (`PN-KB-002 §2`). This constrains the entire economy and any future feature.

## Before You Act

Run the pre-work validation checklist in **AI-009 §4**. It takes a minute and catches the mistakes above before they happen.

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial AI working-rules digest under Directive 008 (digest of PN-GOV-006/009). |
