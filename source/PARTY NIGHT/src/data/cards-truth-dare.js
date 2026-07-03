/**
 * Party Night — Truth or Dare Cards
 * File: src/data/cards-truth-dare.js
 *
 * Three intensity tiers: tame | medium | spicy
 * Each card: { id, type: 'truth'|'dare', intensity, text }
 */

export const TRUTH_DARE_CARDS = {
  tame: [
    // TRUTHS
    { id: 'td-t-001', type: 'truth', intensity: 'tame', text: `What's the most embarrassing thing you've done in public?` },
    { id: 'td-t-002', type: 'truth', intensity: 'tame', text: `Have you ever pretended to be sick to avoid going somewhere?` },
    { id: 'td-t-003', type: 'truth', intensity: 'tame', text: `What's the worst gift you've ever received – and who gave it to you?` },
    { id: 'td-t-004', type: 'truth', intensity: 'tame', text: `Have you ever walked into the wrong classroom or office and not realised until everyone stared?` },
    { id: 'td-t-005', type: 'truth', intensity: 'tame', text: `What's a song you know every word to but would never admit in public?` },
    { id: 'td-t-006', type: 'truth', intensity: 'tame', text: `What's the most childish thing you still secretly do?` },
    { id: 'td-t-007', type: 'truth', intensity: 'tame', text: `Have you ever laughed so hard you snorted? When?` },
    { id: 'td-t-008', type: 'truth', intensity: 'tame', text: `What's your most embarrassing childhood nickname?` },
    { id: 'td-t-009', type: 'truth', intensity: 'tame', text: `Have you ever tripped or fallen in front of a crowd? What happened?` },
    { id: 'td-t-010', type: 'truth', intensity: 'tame', text: `What's one habit you have that you hope no one notices?` },
    { id: 'td-t-011', type: 'truth', intensity: 'tame', text: `What's the most ridiculous excuse you've given to get out of something?` },
    { id: 'td-t-012', type: 'truth', intensity: 'tame', text: `Have you ever blamed someone else for something you did?` },
    { id: 'td-t-013', type: 'truth', intensity: 'tame', text: `What food do you pretend not to like but secretly enjoy?` },
    { id: 'td-t-014', type: 'truth', intensity: 'tame', text: `Have you ever stayed on a call just so you didn't have to talk to someone in person?` },
    { id: 'td-t-015', type: 'truth', intensity: 'tame', text: `What's a movie or series you've watched more than 3 times?` },

    // DARES
    { id: 'td-d-001', type: 'dare', intensity: 'tame', text: `Do your best impression of someone in this room. Keep going until they recognise themselves.` },
    { id: 'td-d-002', type: 'dare', intensity: 'tame', text: `Speak only in questions for the next 3 minutes. Any statement = redo.` },
    { id: 'td-d-003', type: 'dare', intensity: 'tame', text: `Let someone style your hair using only what's in the room. You can't fix it for 5 minutes.` },
    { id: 'td-d-004', type: 'dare', intensity: 'tame', text: `Narrate everything you're doing for the next 2 minutes like you're a nature documentary subject.` },
    { id: 'td-d-005', type: 'dare', intensity: 'tame', text: `Do 20 squats while singing "Let it GO" from Frozen (or any song the group picks).` },
    { id: 'td-d-006', type: 'dare', intensity: 'tame', text: `Let someone draw on your arm with a pen. You can't see what it is until they're done.` },
    { id: 'td-d-007', type: 'dare', intensity: 'tame', text: `Call someone not in the room and convince them you've just seen something unbelievable outside.` },
    { id: 'td-d-008', type: 'dare', intensity: 'tame', text: `Speak with an accent chosen by the group until your next turn.` },
    { id: 'td-d-009', type: 'dare', intensity: 'tame', text: `Let the group rename one contact on your phone. You must keep it for 24 hours.` },
    { id: 'td-d-010', type: 'dare', intensity: 'tame', text: `Describe the last person you had a crush on using only emojis. Group has to guess who.` },
    { id: 'td-d-011', type: 'dare', intensity: 'tame', text: `Recreate a dramatic movie death scene. The group votes if it's Oscar-worthy.` },
    { id: 'td-d-012', type: 'dare', intensity: 'tame', text: `Text your mum or dad "I have something important to tell you" and wait for the reply — read it aloud.` },
    { id: 'td-d-013', type: 'dare', intensity: 'tame', text: `Do a 30-second advert for the most boring object in the room. Sell it like your life depends on it.` },
    { id: 'td-d-014', type: 'dare', intensity: 'tame', text: `Swap shoes with the person to your left for the next 3 turns.` },
    { id: 'td-d-015', type: 'dare', intensity: 'tame', text: `Do your best catwalk across the room while everyone provides commentary.` },
  ],

  medium: [
    // TRUTHS
    { id: 'td-m-001', type: 'truth', intensity: 'medium', text: `What's a secret you've kept from your family for over a year?` },
    { id: 'td-m-002', type: 'truth', intensity: 'medium', text: `Have you ever stalked an ex or a crush on social media? How deep did you go?` },
    { id: 'td-m-003', type: 'truth', intensity: 'medium', text: `What's the most money you've ever spent on something you regretted immediately?` },
    { id: 'td-m-004', type: 'truth', intensity: 'medium', text: `If you had to remove one person from this group's WhatsApp, who would it be? Be honest.` },
    { id: 'td-m-005', type: 'truth', intensity: 'medium', text: `Have you ever told a serious lie that no one has found out about to this day?` },
    { id: 'td-m-006', type: 'truth', intensity: 'medium', text: `What's a text you've sent to the wrong person? Read it out.` },
    { id: 'td-m-007', type: 'truth', intensity: 'medium', text: `Who in this room would you most trust with a secret — and who would you trust least?` },
    { id: 'td-m-008', type: 'truth', intensity: 'medium', text: `What's something you've lied about on your CV or in an interview?` },
    { id: 'td-m-009', type: 'truth', intensity: 'medium', text: `Have you ever pretended to agree with someone's opinion just to avoid conflict? When?` },
    { id: 'td-m-010', type: 'truth', intensity: 'medium', text: `What's a rumour you've started or knowingly spread?` },
    { id: 'td-m-011', type: 'truth', intensity: 'medium', text: `What's the most desperate thing you've done for attention — online or in person?` },
    { id: 'td-m-012', type: 'truth', intensity: 'medium', text: `Have you ever been jealous of someone in this room? About what?` },
    { id: 'td-m-013', type: 'truth', intensity: 'medium', text: `What's your honest first impression of someone in this room that you've never said out loud?` },
    { id: 'td-m-014', type: 'truth', intensity: 'medium', text: `When was the last time you cried and why? No softening the story.` },
    { id: 'td-m-015', type: 'truth', intensity: 'medium', text: `What's the pettiest thing you've done to get back at someone?` },
    { id: 'td-m-016', type: 'truth', intensity: 'medium', text: `Have you ever liked an ex's photo while in a new relationship? Be specific.` },
    { id: 'td-m-017', type: 'truth', intensity: 'medium', text: `What's a purchase you've hidden from a partner or parent?` },
    { id: 'td-m-018', type: 'truth', intensity: 'medium', text: `What's one thing about yourself you're genuinely insecure about?` },

    // DARES
    { id: 'td-m-d-001', type: 'dare', intensity: 'medium', text: `Let someone post anything they want on your WhatsApp status for 60 seconds. No preview. No veto.` },
    { id: 'td-m-d-002', type: 'dare', intensity: 'medium', text: `Send a voice note to the last person you texted saying "We need to talk. It's serious." Read their reply aloud.` },
    { id: 'td-m-d-003', type: 'dare', intensity: 'medium', text: `Let the group scroll your phone gallery for 30 seconds — starting from the most recent.` },
    { id: 'td-m-d-004', type: 'dare', intensity: 'medium', text: `Open your recent searches and read out the last 5. No closing the app early.` },
    { id: 'td-m-d-005', type: 'dare', intensity: 'medium', text: `Call someone you haven't spoken to in over 6 months. Keep them on the line for at least 45 seconds.` },
    { id: 'td-m-d-006', type: 'dare', intensity: 'medium', text: `Give a brutally honest, 60-second performance review of everyone in the room.` },
    { id: 'td-m-d-007', type: 'dare', intensity: 'medium', text: `Let the group send one message from your phone to any contact they choose. No editing.` },
    { id: 'td-m-d-008', type: 'dare', intensity: 'medium', text: `Post an unflattering photo of yourself to your Instagram story. It must stay up for 10 minutes.` },
    { id: 'td-m-d-009', type: 'dare', intensity: 'medium', text: `Let someone read your last 20 messages with your most texted contact — out loud.` },
    { id: 'td-m-d-010', type: 'dare', intensity: 'medium', text: `Take a screen recording of you trying to explain the plot of a movie you haven't seen. Post it to your story.` },
    { id: 'td-m-d-011', type: 'dare', intensity: 'medium', text: `Put your phone face-up on the table for the next 3 rounds. All notifications visible to everyone.` },
    { id: 'td-m-d-012', type: 'dare', intensity: 'medium', text: `Reveal your screen time from this week. Show the report. Explain yourself.` },
  ],

  spicy: [
    // TRUTHS
    { id: 'td-s-001', type: 'truth', intensity: 'spicy', text: `Who in this room would you date if you had to choose one? Explain your reasoning.` },
    { id: 'td-s-002', type: 'truth', intensity: 'spicy', text: `What's the most scandalous thing you've done at a party or event?` },
    { id: 'td-s-003', type: 'truth', intensity: 'spicy', text: `Have you ever developed feelings for a friend's partner? What did you do about it?` },
    { id: 'td-s-004', type: 'truth', intensity: 'spicy', text: `What's something you've done that you know was wrong but have never apologised for?` },
    { id: 'td-s-005', type: 'truth', intensity: 'spicy', text: `Have you ever read through someone's phone without permission? What did you find?` },
    { id: 'td-s-006', type: 'truth', intensity: 'spicy', text: `What's the wildest dream involving someone in this room?` },
    { id: 'td-s-007', type: 'truth', intensity: 'spicy', text: `What's a secret about a friend you've been holding for years — without naming them?` },
    { id: 'td-s-008', type: 'truth', intensity: 'spicy', text: `Have you ever ghosted someone who genuinely cared about you? Do you regret it?` },
    { id: 'td-s-009', type: 'truth', intensity: 'spicy', text: `What's the biggest lie you've told in a relationship — romantic or otherwise?` },
    { id: 'td-s-010', type: 'truth', intensity: 'spicy', text: `Rate everyone in the room from most to least attractive. Out loud. Right now.` },

    // DARES
    { id: 'td-s-d-001', type: 'dare', intensity: 'spicy', text: `Text your most recent ex "I miss you sometimes 😌" — and leave it on read for the rest of the game.` },
    { id: 'td-s-d-002', type: 'dare', intensity: 'spicy', text: `Let someone in the group write a confession in your name and post it to your Instagram story. It stays up for 15 minutes.` },
    { id: 'td-s-d-003', type: 'dare', intensity: 'spicy', text: `Call your most recent contact and without context say "I've been thinking about you a lot lately." Hang up after.` },
    { id: 'td-s-d-004', type: 'dare', intensity: 'spicy', text: `Let the group go through your DMs and find the most interesting conversation. They read it aloud.` },
    { id: 'td-s-d-005', type: 'dare', intensity: 'spicy', text: `Give a 60-second speech about why one specific person in this room would make a terrible partner. Be detailed.` },
  ],
}

// Flat deck builders
export function buildDeck(intensity = 'medium') {
  const tiers = { tame: ['tame'], medium: ['tame', 'medium'], spicy: ['tame', 'medium', 'spicy'] }
  const selected = tiers[intensity] ?? ['tame', 'medium']
  return selected.flatMap(t => TRUTH_DARE_CARDS[t])
}

export default TRUTH_DARE_CARDS