| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| PN-KB-006 | Community & Social Systems | Active | 1.0.0 | Project Owner | 2026-07-03 |

**Purpose:** The philosophy behind Party Night's community layer — Discord, moderation, social features, and reputation — none of which exist yet in the product, all of which need a stated direction before they're designed.

**Related docs:** PN-KB-002 §7 (Community Philosophy summary), PN-GOV-019 (Security Governance — future UGC/moderation security baseline).

---

## 1. Discord Philosophy

Discord is designated the official player community. Its role: a home for feedback, content pack requests, finding groups for future online play, and informal organizing (pickup tournaments, meetups). It is explicitly **not** a requirement to participate in — no in-app feature is ever gated behind Discord membership, because that would contradict the "Play Now, Ask Never" value (PN-KB-001 §5): the core app must remain fully usable by someone who has never heard of the Discord server.

## 2. Community Governance Philosophy

Community rules mirror the product's own values — respect, consent, no harassment — expressed as a small set of clear principles rather than an exhaustive legalistic rulebook at this stage. This mirrors the governance suite's own stance against premature process (PN-GOV-001 §8): a community of a few hundred people does not need the moderation apparatus of a community of hundreds of thousands, and building one prematurely wastes effort that would be better spent when the community's actual shape is known. This is revisited as the community grows, not designed in full today.

## 3. Moderation Philosophy

Two distinct kinds of moderation exist and must not be conflated:

- **In-app content moderation** — age-gating and consent for built-in adult content. This is a governance and security concern already covered in PN-GOV-019 §1, not a community-management problem — it is about what the *product itself* shows, not what other players post.
- **Community conduct moderation** — behavior in Discord, and any future in-app social features (chat, matchmaking lobbies, user-generated content). This does not exist yet. When it's built, it inherits PN-GOV-019 §4's requirement: any surface allowing user-generated content requires a sanitization and moderation design *before* it ships, and once user-generated content and real-time interaction exist, moderation tooling should assume bad actors will use it — the same server-authoritative posture the product already applies to scoring (PN-KB-003 §6) extends naturally to trust and safety.

## 4. Social Interaction Philosophy

The current app has zero social or network features by design — no accounts, no profiles, no feeds. Future online features should add **social presence** (who's in this room right now, who's online among people you already know) without becoming a general-purpose social network. Party Night is not trying to become "a party game app plus a mini Instagram" — every social feature considered should be tested against whether it makes an actual gathering better, not whether it increases time spent browsing other people's activity (a direct extension of PN-KB-002 §2's rejection of solo-engagement optimization).

## 5. Player Reputation Philosophy

If a reputation or rating system for online play is ever built, two rules apply from the outset:
- **No public "loser" shaming.** Reputation systems that primarily broadcast who lost, who was voted out, or who scored lowest create exactly the social discomfort Party Night's design elsewhere works hard to prevent (see The Skeptic persona, PN-KB-004 §2).
- **Weight positive-sum behavior over pure competitive skill.** Being a good sport, helping calibrate a fair game (e.g., accurate judging in trivia/word games), and reliability as a host or teammate should count for as much as, or more than, win rate — because the product's actual goal is groups having a good time, not producing a competitive leaderboard culture that could exist for any generic multiplayer game.

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial Community & Social Systems document adopted under Directive 003. |
