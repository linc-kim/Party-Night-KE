| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| GES-001 | Economy Philosophy | Review | 1.0.0 | Project Owner | 2026-07-03 |

**Purpose:** The convictions that govern every economy rule in this library. An economy is the single most dangerous system for a product like Party Night to get wrong — XP, streaks, and leaderboards are the classic machinery of the exact solo-engagement, grind, and shame patterns the platform exists to reject. This document is the guardrail.

**Related docs:** PN-KB-002 §2 (anti-solo-engagement — the central constraint), PN-KB-005 §6-8 (reward/tournament/Party-Points philosophy), PN-KB-004 §4 (casual vs competitive), PN-GOV-001 §3.5 (server-authoritative), PN-BP-001 §9/§10, GDS-012/017/018.

---

## 1. The Economy's One Job

The Party Night economy exists to **make continued play feel earned and shareable within a friend group or community** (PN-KB-005 §8) — nothing more. It is not a retention engine, not a monetization funnel, and not a competitive ladder culture. Every rule in this library is measured against one question: *does this make groups of real people want to play together again, or does it pull an individual back to the app alone?* Only the former is permitted.

## 2. The Six Non-Negotiable Economy Convictions

1. **Additive and Stage-3, always.** The entire economy is additive to the free offline core. It exists only for identified players in online/competitive contexts (Blueprint Stage 3). Offline, guest, and casual play **neither earn nor need anything from the economy** and are never made to feel scored, ranked, or incomplete for lacking it (PN-KB-004 §4, GDS-017 PP-02). A player who never goes online has the complete product, forever (PN-BP-001 §9).
2. **No solo-engagement loops.** No mechanic in this economy rewards playing alone, opening the app alone, or maintaining a solo streak (OOS-07, PN-KB-002 §2). Rewards attach to *playing together*, not to *showing up*. This directly constrains XP (GES-003), challenges (GES-007/008), and referrals (GES-016).
3. **No pay-to-win, ever.** Nothing purchasable confers competitive advantage. Entitlements and currency unlock cosmetic recognition, access, and content — never an edge in a rated match (PN-KB-005 §8, PRS FR-PP-002).
4. **No loser spotlight.** No leaderboard, statistic, or reward surface broadcasts who lost, who was voted out, or who ranked lowest (PN-KB-006 §5, PRS FR-PRF-005). The economy celebrates the table, not the beating of specific friends.
5. **Server-authoritative for everything of value.** Every point, level, entitlement, reward, and tournament result is computed and held server-side; the client is display-only (PN-GOV-001 §3.5). A currency the client could forge is worthless (PN-KB-007 §7).
6. **Platform-driven, not payment-driven.** The economy never asks "did the player pay." It asks "what entitlements does this player hold" (GES-013). Business model, prices, and monetization form are **not decided here** — they are configurable policy (GES-014) and remain a Project-Owner decision (OD-1). Game logic never references money.

## 3. What This Economy Is Not

- **Not a grind.** Progression that requires repetitive solo effort to advance is rejected (GES-018). If advancement feels like a job, it is mis-designed.
- **Not a gacha / loot-box system.** No randomized paid rewards, no purchasable chance mechanics (adjacent to the gambling boundary, PN-BP-001 §10).
- **Not a gambling platform.** Party Points are never wagered peer-to-peer for real-world value (OOS-03).
- **Not a data-harvesting pretext.** The economy tracks the account-state it needs to function (an identified player's points/entitlements, which FR-PRF-004 permits) — it is not a cover for behavioral analytics, which remain gated by the privacy commitment (GES-020, PN-GOV-019 §3, OD-5).

## 4. The Casual/Competitive Firewall

This is the most important structural rule. Casual and competitive are different products (PN-KB-004 §4). The economy lives **entirely on the competitive/online side of the firewall.** No economy pressure — no points ticker, no XP bar, no challenge nag, no rank — ever crosses into casual or offline play. A group playing Truth-or-Dare on one phone at a party sees no economy at all, and that is correct and permanent.

## 5. Configurability Over Assumption

Because the business model is undecided (OD-1) and must be changeable without touching game logic (Directive 007), every economy value that could plausibly change — reward rates, multipliers, access durations, promotional windows, whether a paywall exists at all — is a **policy** set by administrators at runtime (GES-014, GES-019), never a constant compiled into a game. This document forbids hardcoded prices, assumed subscriptions, or assumed one-time purchases anywhere in the library.

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial economy philosophy under Directive 007. |
