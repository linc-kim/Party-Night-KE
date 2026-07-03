/**
 * Party Night — Would You Rather Cards
 * File: src/data/cards-wyr.js
 *
 * Each card: { id, intensity, optionA, optionB, tiebreaker? }
 * tiebreaker: used when group is perfectly split — moderator reads it
 */

export const WYR_CARDS = {
  clean: [
    { id: 'wyr-c-001', intensity: 'clean',    optionA: 'Always know when someone is lying to you',                           optionB: 'Always get away with any lie you tell' },
    { id: 'wyr-c-002', intensity: 'clean',    optionA: 'Speak every language fluently',                                       optionB: 'Play every instrument perfectly' },
    { id: 'wyr-c-003', intensity: 'clean',    optionA: 'Have 10 close friends who truly know you',                           optionB: 'Be famous and known by a million people who don\'t' },
    { id: 'wyr-c-004', intensity: 'clean',    optionA: 'Travel the world alone for a year',                                   optionB: 'Stay home but be given 5 million shillings' },
    { id: 'wyr-c-005', intensity: 'clean',    optionA: 'Only eat Mukimo for the next year',                                   optionB: 'Only eat plain Ugali with no sides for the next year' },
    { id: 'wyr-c-006', intensity: 'clean',    optionA: 'Redo your first year of campus',                                      optionB: 'Sit KCSE again with your current knowledge' },
    { id: 'wyr-c-007', intensity: 'clean',    optionA: 'Live in Nairobi with no traffic ever',                               optionB: 'Live anywhere in Kenya but have to ride a boda everywhere' },
    { id: 'wyr-c-008', intensity: 'clean',    optionA: 'Never need to sleep again',                                          optionB: 'Sleep as much as you want and never feel tired' },
    { id: 'wyr-c-009', intensity: 'clean',    optionA: 'Lose all your photos forever',                                       optionB: 'Lose all your contacts forever',                           tiebreaker: 'Which one would affect your future the most?' },
    { id: 'wyr-c-010', intensity: 'clean',    optionA: 'Have every dog in the world love you',                               optionB: 'Have every child think you\'re the coolest adult they\'ve ever met' },
    { id: 'wyr-c-011', intensity: 'clean',    optionA: 'Be invisible for one hour every day',                                optionB: 'Be able to fly — but only at walking speed' },
    { id: 'wyr-c-012', intensity: 'clean',    optionA: 'Know the exact date you will die',                                   optionB: 'Know exactly how you will die, but not when' },
    { id: 'wyr-c-013', intensity: 'clean',    optionA: 'Have a photographic memory',                                         optionB: 'Be able to forget anything you want on demand' },
    { id: 'wyr-c-014', intensity: 'clean',    optionA: 'Get paid 500k/month for a job you hate',                            optionB: 'Get paid 80k/month for a job you love' },
    { id: 'wyr-c-015', intensity: 'clean',    optionA: 'Always be 10 minutes early to everything',                          optionB: 'Always be exactly 15 minutes late to everything' },
    { id: 'wyr-c-016', intensity: 'clean',    optionA: 'Live without social media forever',                                  optionB: 'Live without music forever' },
    { id: 'wyr-c-017', intensity: 'clean',    optionA: 'Be the funniest person in any room',                                 optionB: 'Be the most interesting person in any room' },
    { id: 'wyr-c-018', intensity: 'clean',    optionA: 'Read minds — but only when they\'re thinking about you',            optionB: 'Know everything someone has ever Googled' },
  ],

  moderate: [
    { id: 'wyr-m-001', intensity: 'moderate', optionA: 'Find out your closest friend has been talking about you behind your back',  optionB: 'Never find out and stay blissfully unaware for life' },
    { id: 'wyr-m-002', intensity: 'moderate', optionA: 'Know what everyone thinks of you',                                          optionB: 'Never know — but be loved unconditionally regardless' },
    { id: 'wyr-m-003', intensity: 'moderate', optionA: 'Accidentally send a voice note meant for your best friend to your boss',    optionB: 'Accidentally send a screenshot of a conversation about your boss, to your boss' },
    { id: 'wyr-m-004', intensity: 'moderate', optionA: 'Be in a relationship with someone you love who doesn\'t love you back',    optionB: 'Be in a relationship with someone who loves you more than you love them' },
    { id: 'wyr-m-005', intensity: 'moderate', optionA: 'Have your entire search history read aloud in a room full of your family', optionB: 'Have your most sent texts read aloud to all your coworkers' },
    { id: 'wyr-m-006', intensity: 'moderate', optionA: 'Date someone your friends don\'t like but your family loves',              optionB: 'Date someone your family doesn\'t like but your friends love' },
    { id: 'wyr-m-007', intensity: 'moderate', optionA: 'Always say exactly what you\'re thinking',                                 optionB: 'Never be able to express what you\'re actually feeling' },
    { id: 'wyr-m-008', intensity: 'moderate', optionA: 'Be loved by everyone but never truly understood',                          optionB: 'Be deeply understood by one person but judged by most' },
    { id: 'wyr-m-009', intensity: 'moderate', optionA: 'Confess your biggest secret to everyone in this room',                     optionB: 'Have your phone unlocked and handed to this group for 2 minutes' },
    { id: 'wyr-m-010', intensity: 'moderate', optionA: 'Have your ex narrate your love life to your future partner',               optionB: 'Have your parents narrate your university years to your future partner' },
    { id: 'wyr-m-011', intensity: 'moderate', optionA: 'Be cheated on and find out immediately',                                   optionB: 'Be cheated on and never find out' },
    { id: 'wyr-m-012', intensity: 'moderate', optionA: 'Go back and change one decision from your past',                          optionB: 'See exactly what your life will look like in 10 years — and not be able to change it' },
    { id: 'wyr-m-013', intensity: 'moderate', optionA: 'Have your most embarrassing moment replayed as a meme that goes viral',    optionB: 'Have your proudest moment go unnoticed by anyone who matters to you' },
    { id: 'wyr-m-014', intensity: 'moderate', optionA: 'Spend a year with no internet',                                           optionB: 'Spend a year unable to leave your city' },
    { id: 'wyr-m-015', intensity: 'moderate', optionA: 'Get a reply from your biggest celebrity crush that just says "hi"',       optionB: 'Get blocked by them after a great DM conversation' },
  ],

  wild: [
    { id: 'wyr-w-001', intensity: 'wild',     optionA: 'Switch lives with someone in this room for one full week — they choose who',   optionB: 'Have someone in this room switch lives with you for one full week — you choose who' },
    { id: 'wyr-w-002', intensity: 'wild',     optionA: 'Have no filter for 48 hours — say exactly what you think to every person',     optionB: 'Have everyone around you lose their filter for 48 hours and hear exactly what they think of you' },
    { id: 'wyr-w-003', intensity: 'wild',     optionA: 'Find out your partner\'s entire romantic history in full detail',               optionB: 'Have your partner find out your entire romantic history in full detail' },
    { id: 'wyr-w-004', intensity: 'wild',     optionA: 'Go back and un-meet your first love',                                           optionB: 'Go back and never make your biggest mistake — knowing it also removes a lesson that shaped you' },
    { id: 'wyr-w-005', intensity: 'wild',     optionA: 'Have 24 hours where everyone you meet is completely honest with you',           optionB: 'Have 24 hours where you are completely honest with everyone — no filter, no softening' },
    { id: 'wyr-w-006', intensity: 'wild',     optionA: 'Know the exact moment someone falls in love with you',                          optionB: 'Know the exact moment someone stops loving you' },
    { id: 'wyr-w-007', intensity: 'wild',     optionA: 'Have your brain wiped of all heartbreak but also all the love you\'ve felt',   optionB: 'Keep every memory — the joy and the pain — exactly as it is' },
    { id: 'wyr-w-008', intensity: 'wild',     optionA: 'Betray a friend to protect a stranger',                                         optionB: 'Betray a stranger to protect a friend' },
  ],
}

export function buildDeck(intensity = 'medium') {
  const tiers = {
    tame:   ['clean'],
    medium: ['clean', 'moderate'],
    spicy:  ['clean', 'moderate', 'wild'],
  }
  const selected = tiers[intensity] ?? ['clean', 'moderate']
  return selected.flatMap(t => WYR_CARDS[t])
}

export default WYR_CARDS
