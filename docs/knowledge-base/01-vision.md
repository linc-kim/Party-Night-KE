| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| PN-KB-001 | Vision | Active | 1.0.0 | Project Owner | 2026-07-03 |

**Purpose:** Why Party Night exists and what it's for, permanently. This is the document every other document — governance, philosophy, and eventually every spec — must remain consistent with.

**Related docs:** PN-GOV-001 (Constitution — the Mission/Core Values sections here are Tier-3-equivalent to change, see PN-KB-000 §3), PN-KB-002 (Product Philosophy), PN-KB-009 (Future Vision).

**Amendment note:** The Mission and Core Values sections below define Party Night's identity. Changing them requires the same Project Owner sign-off as a Constitutional amendment (PN-GOV-001 §7), even though this document itself is a MINOR-amendable Knowledge Base doc otherwise (PN-KB-000 §3).

---

## 1. Mission

**Party Night exists to make any group of people, anywhere, instantly capable of having a great time together — using nothing but the phone already in someone's pocket.**

Every word in that sentence is load-bearing:
- *"any group of people, anywhere"* — not a specific venue, not a specific device beyond a phone, not contingent on internet access or an account.
- *"instantly"* — the gap between "we're bored" and "we're playing" is the product's entire job to close.
- *"using nothing but the phone already in someone's pocket"* — no extra hardware, no second screen, no purchase, no download friction beyond what a PWA already removes.

This is deliberately narrower than "be a great party game platform." A platform is what Party Night becomes if the mission is pursued well for long enough — it is not the mission itself. Optimizing for "platform" metrics (accounts created, DAU, session length) ahead of the mission ("did this group have a great time, right now, with minimal setup") is the specific failure mode this document exists to prevent.

## 2. Vision

Party Night becomes **the default app a group opens when the energy needs a push** — at a house party, a pregame, a family gathering, a dorm room, a road trip stop — anywhere in the world where "one phone, and everyone in the room" is the actual shape of the moment. Online multiplayer extends this to groups who can't physically be in the same room, without ever making physical togetherness the "lesser" mode.

Long-run, Party Night is also the anchor of a living community — people requesting content, building reputations for hosting great games, competing in tournaments for bragging rights, and treating the app the way a great party has a great DJ: present, reliable, and never the center of attention itself.

## 3. Long-Term Goals

These are held on different timelines and must not be conflated with each other — a mistake in prioritizing one has no bearing on the others' health.

| Goal | What "healthy" looks like |
|---|---|
| **Product goal** | Party Night is the first app opened at a gathering in its core markets, not one of several considered. |
| **Platform goal** | A sustainable, server-authoritative online layer (multiplayer, tournaments, Party Points) exists *alongside* — never in place of — the offline core. |
| **Community goal** | Discord and community-authored content packs are a real, self-sustaining culture, not a support-ticket inbox with a Discord skin. |
| **Structural goal** | New games and content can be added without touching code outside their own module — this is a success metric in its own right (see §4), not just an engineering nicety. |
| **Values goal** | The offline, no-account, zero-setup experience is exactly as good in five years as it is today — never quietly deprecated in favor of the online layer because online is easier to monetize or measure. |

## 4. Success Definition

"Be the best party game app" is not falsifiable and is explicitly rejected as a success metric. Party Night's success is defined by these, checked concretely, not asserted:

1. **Offline single-device play works with zero network connection, forever.** If this ever regresses, it is treated as a Tier-3-severity incident (PN-GOV-004 §2), not a backlog item.
2. **A returning player reaches gameplay within ~10 seconds of opening the app**, on any supported device, with zero required reading.
3. **Online features add value without ever becoming a prerequisite for the core party experience.** A group with no internet and no accounts must always have the full local experience available to them.
4. **The platform can add a new game without editing more than its own module** (see PN-GOV-004 §1, PN-GOV-013's target directory structure) — structural health, measured directly (how many files does a new game touch outside `games/<id>/`?), is treated as a real product metric, not just an engineering concern.
5. **Party Points and tournaments are trusted** — because they are server-authoritative from day one (PN-GOV-001 §3.5), not because players are asked to take the app's word for it.
6. **Adult-content games are never one accidental tap away from a minor or an unconsenting adult.** This is measured by whether the consent flow is *routed and reachable*, not by whether it was once built (a direct, permanent lesson from this project's own history — see RISK-001 in PN-GOV-010).

## 5. Core Values

| Value | What it means in practice |
|---|---|
| **Zero Friction** | Every screen between "opening the app" and "someone is laughing" is a screen that must justify its own existence. |
| **Offline Is the Foundation, Not a Fallback** | Offline play is never described or engineered as a degraded version of "the real, online app." It is designed first. |
| **The Phone Is Furniture** | The device's job is to disappear into the hands of the group. The measure of good UX here is how little attention the phone itself demands relative to the people around it. |
| **Culturally Rooted, Not Culturally Diluted** | Party Night's Kenyan identity (Sheng, local culture, local references) is a feature to deepen, never a "default" to genericize away as the product expands to new markets (expanded on in PN-KB-009 §3). |
| **Consent Is a Value, Not a Checkbox** | Age-gating and consent flows for adult content are treated with the same permanence as any other core value — not a compliance feature to be quietly disconnected under deadline pressure. |
| **Play Now, Ask Never** | No account, no signup, no payment is ever required to start a game. Anything that requires those must remain additive, never a gate in front of the core experience. |

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial Vision document adopted under Directive 003. |
