| Doc ID | Title | Status | Version | Owner | Last Updated |
|---|---|---|---|---|---|
| PRS-012 | Multiplayer Requirements | Review | 1.0.0 | Project Owner | 2026-07-03 |

**Purpose:** Functional requirements for online multiplayer mechanics: rooms (`ROM`), invitations (`INV`), matchmaking (`MM`), multiplayer session behavior (`MPS`), and tournaments (`TRN`). All Stage 2 or 3.

**Related docs:** PN-BP-001 §4 (Rooms/Matchmaking/Tournament), §6 (Room/Tournament engines), §8 (dependency graph), PN-KB-003 §4 (multiplayer principles), PRS-011, PRS-014.

---

## 1. Rooms (ROM) — Stage 2

| ID | Requirement | Stage | Pri | Trace |
|---|---|---|---|---|
| FR-ROM-001 | A player shall be able to create an online room for a chosen game; the room shall represent a shared session the online equivalent of "everyone gathered around one phone." | 2 | C | PN-BP-001 §4 Rooms, PN-KB-003 §4 |
| FR-ROM-002 | A room shall have a lifecycle (open → in-progress → ended) and shall track its membership; membership changes shall be reflected to all participants. | 2 | C | PN-BP-001 §6 Room Engine |
| FR-ROM-003 | Room-scoped state shall be visible only to that room's participants and shall not broadcast to unrelated clients. | 2 | C | NFR-SEC-005 |
| FR-ROM-004 | Online multiplayer mechanics shall adapt the proven local social patterns (turn-taking, private information reveal, pass-the-phone pacing) rather than defaulting to a generic shared-screen lobby template. | 2 | C | PN-KB-003 §4 |
| FR-ROM-005 | A participant who disconnects shall have their room state preserved for a defined grace period allowing reconnection, rather than being immediately and silently dropped. | 2 | H | NFR-REL-003 |

## 2. Invitations (INV) — Stage 2

| ID | Requirement | Stage | Pri | Trace |
|---|---|---|---|---|
| FR-INV-001 | A host shall be able to invite specific people to a room via a shareable invite (e.g., a code or link); only invited/authorized players shall be able to join a private room. | 2 | C | PN-BP-001 §4, US-011 |
| FR-INV-002 | Joining via invitation shall require the minimum identity necessary; the exact anonymity level for private-room joining is a decision reserved to the online design work but shall not require a full account merely to join a friend's private room where technically avoidable. | 2 | H | PN-KB-001 §5, OD-2 (PRS-019) |
| FR-INV-003 | Friend-based invitations (Stage 3) shall exist to support playing together and shall not expose a browsable social graph of strangers. | 3 | C | PN-KB-006 §4, FR-PRF-002 |

## 3. Matchmaking (MM) — Stage 3

| ID | Requirement | Stage | Pri | Trace |
|---|---|---|---|---|
| FR-MM-001 | The platform shall provide public matchmaking that places a requesting player into a room for a chosen game with other available players. | 3 | C | PN-BP-001 §4 Matchmaking |
| FR-MM-002 | Public matchmaking surfaces shall be rate-limited and abuse-protected. | 3 | C | PN-GOV-019 §5, NFR-SEC |
| FR-MM-003 | Matchmaking outcomes (who is matched with whom) shall be computed server-side and not manipulable by clients. | 3 | C | PN-GOV-001 §3.5, NFR-SEC-003 |

## 4. Multiplayer Session Behavior (MPS) — Stage 2

| ID | Requirement | Stage | Pri | Trace |
|---|---|---|---|---|
| FR-MPS-001 | Multiplayer game state shall be driven through the same transport-agnostic game logic used offline, executed with server validation for any state of competitive value. | 2 | C | FR-PLT-006, PN-BP-001 §9 |
| FR-MPS-002 | Where a multiplayer game involves private information (roles, secret words), the platform shall deliver that information only to the entitled player and shall not expose it to others via client state. | 2 | C | NFR-SEC-005, PN-KB-003 §4 |
| FR-MPS-003 | Turn order, timers, and voting in multiplayer shall behave consistently for all participants regardless of device/network variance, with the server as the arbiter of shared state. | 2 | C | PN-GOV-001 §3.5 |

## 5. Tournaments (TRN) — Stage 3

| ID | Requirement | Stage | Pri | Trace |
|---|---|---|---|---|
| FR-TRN-001 | Tournaments shall be opt-in structure layered on top of existing casual games; the identical game shall always remain playable with no tournament structure. | 3 | C | PN-KB-005 §7, PN-KB-004 §4 |
| FR-TRN-002 | A player shall be able to register for a tournament, be placed into a bracket/ranking structure, and play scheduled matches. | 3 | C | PN-BP-001 §4 Tournament, US-014 |
| FR-TRN-003 | Tournament results and standings shall be computed and stored server-authoritatively; a client shall not be able to alter its own result. | 3 | C | PN-GOV-001 §3.5, NFR-SEC-003 |
| FR-TRN-004 | Tournament rewards shall favor cultural cachet/bragging rights and cosmetic recognition; real-money or physical prizes shall not be implemented until OD-6 (prize posture + legal review) is resolved. | 3 | C | PN-KB-005 §7, PN-BP-001 §14 Risk 4, OOS-03 |
| FR-TRN-005 | Tournament result surfaces shall not display shaming statistics about eliminated/losing players. | 3 | C | FR-PRF-005, PN-KB-006 §5 |

## Version History

| Version | Date | Summary |
|---|---|---|
| 1.0.0 | 2026-07-03 | Initial multiplayer requirements under Directive 005. |
