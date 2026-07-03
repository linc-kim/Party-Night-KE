/**
 * Party Night — Impostor Word Deck
 *
 * Game: Everyone gets the SAME secret word. 1-2 Impostors get a SIMILAR but
 * DIFFERENT word (close enough to bluff with, different enough to expose them).
 * Players give clues. Group votes to identify the Impostor.
 *
 * Each card: { id, category, word, impostorWord }
 */

export const IMPOSTOR_CARDS = {
  kenyan_culture: [
    { id:'im-ke-001', category:'Kenyan Culture', word:'Nyama Choma',     impostorWord:'Grilled Fish' },
    { id:'im-ke-002', category:'Kenyan Culture', word:'Matatu',          impostorWord:'Bus' },
    { id:'im-ke-003', category:'Kenyan Culture', word:'Chapati',         impostorWord:'Tortilla' },
    { id:'im-ke-004', category:'Kenyan Culture', word:'Ugali',           impostorWord:'Sima' },
    { id:'im-ke-005', category:'Kenyan Culture', word:'Boda Boda',       impostorWord:'Piki Piki' },
    { id:'im-ke-006', category:'Kenyan Culture', word:'M-Pesa',          impostorWord:'Mobile Banking' },
    { id:'im-ke-007', category:'Kenyan Culture', word:'Omena',           impostorWord:'Sardines' },
    { id:'im-ke-008', category:'Kenyan Culture', word:'Harambee',        impostorWord:'Fundraiser' },
    { id:'im-ke-009', category:'Kenyan Culture', word:'Githeri',         impostorWord:'Beans and Corn' },
    { id:'im-ke-010', category:'Kenyan Culture', word:'Safari',          impostorWord:'Camping' },
    { id:'im-ke-011', category:'Kenyan Culture', word:'Maasai Mara',     impostorWord:'Serengeti' },
    { id:'im-ke-012', category:'Kenyan Culture', word:'Sukuma Wiki',     impostorWord:'Spinach' },
    { id:'im-ke-013', category:'Kenyan Culture', word:'Nairobi',         impostorWord:'Mombasa' },
    { id:'im-ke-014', category:'Kenyan Culture', word:'Sheng',           impostorWord:'Swahili Slang' },
    { id:'im-ke-015', category:'Kenyan Culture', word:'Ati',             impostorWord:'Really?' },
    { id:'im-ke-016', category:'Kenyan Culture', word:'Mursik',          impostorWord:'Yoghurt' },
    { id:'im-ke-017', category:'Kenyan Culture', word:'Kachumbari',      impostorWord:'Salsa' },
    { id:'im-ke-018', category:'Kenyan Culture', word:'Gengetone',       impostorWord:'Hip Hop' },
  ],
  food_drink: [
    { id:'im-fd-001', category:'Food & Drink', word:'Pizza',          impostorWord:'Flatbread' },
    { id:'im-fd-002', category:'Food & Drink', word:'Chocolate',      impostorWord:'Cocoa' },
    { id:'im-fd-003', category:'Food & Drink', word:'Coffee',         impostorWord:'Espresso' },
    { id:'im-fd-004', category:'Food & Drink', word:'Ice Cream',      impostorWord:'Frozen Yoghurt' },
    { id:'im-fd-005', category:'Food & Drink', word:'Sushi',          impostorWord:'Sashimi' },
    { id:'im-fd-006', category:'Food & Drink', word:'Burger',         impostorWord:'Sandwich' },
    { id:'im-fd-007', category:'Food & Drink', word:'Wine',           impostorWord:'Rosé' },
    { id:'im-fd-008', category:'Food & Drink', word:'Popcorn',        impostorWord:'Puffed Rice' },
    { id:'im-fd-009', category:'Food & Drink', word:'Pancakes',       impostorWord:'Crepes' },
    { id:'im-fd-010', category:'Food & Drink', word:'Milkshake',      impostorWord:'Smoothie' },
    { id:'im-fd-011', category:'Food & Drink', word:'Chips',          impostorWord:'Crisps' },
    { id:'im-fd-012', category:'Food & Drink', word:'Noodles',        impostorWord:'Pasta' },
  ],
  places: [
    { id:'im-pl-001', category:'Places', word:'Beach',          impostorWord:'Lake Shore' },
    { id:'im-pl-002', category:'Places', word:'Hospital',       impostorWord:'Clinic' },
    { id:'im-pl-003', category:'Places', word:'Airport',        impostorWord:'Bus Terminal' },
    { id:'im-pl-004', category:'Places', word:'School',         impostorWord:'University' },
    { id:'im-pl-005', category:'Places', word:'Church',         impostorWord:'Mosque' },
    { id:'im-pl-006', category:'Places', word:'Stadium',        impostorWord:'Sports Field' },
    { id:'im-pl-007', category:'Places', word:'Supermarket',    impostorWord:'Market' },
    { id:'im-pl-008', category:'Places', word:'Club / Bar',     impostorWord:'Lounge' },
    { id:'im-pl-009', category:'Places', word:'Prison',         impostorWord:'Detention Centre' },
    { id:'im-pl-010', category:'Places', word:'Museum',         impostorWord:'Gallery' },
    { id:'im-pl-011', category:'Places', word:'Bank',           impostorWord:'ATM' },
    { id:'im-pl-012', category:'Places', word:'Cinema',         impostorWord:'Theatre' },
  ],
  jobs: [
    { id:'im-jb-001', category:'Jobs', word:'Doctor',         impostorWord:'Nurse' },
    { id:'im-jb-002', category:'Jobs', word:'Teacher',        impostorWord:'Lecturer' },
    { id:'im-jb-003', category:'Jobs', word:'Police',         impostorWord:'Security Guard' },
    { id:'im-jb-004', category:'Jobs', word:'Pilot',          impostorWord:'Co-pilot' },
    { id:'im-jb-005', category:'Jobs', word:'Chef',           impostorWord:'Cook' },
    { id:'im-jb-006', category:'Jobs', word:'Lawyer',         impostorWord:'Paralegal' },
    { id:'im-jb-007', category:'Jobs', word:'Journalist',     impostorWord:'Blogger' },
    { id:'im-jb-008', category:'Jobs', word:'DJ',             impostorWord:'Sound Engineer' },
    { id:'im-jb-009', category:'Jobs', word:'Actor',          impostorWord:'Presenter' },
    { id:'im-jb-010', category:'Jobs', word:'Footballer',     impostorWord:'Rugby Player' },
    { id:'im-jb-011', category:'Jobs', word:'Mechanic',       impostorWord:'Engineer' },
    { id:'im-jb-012', category:'Jobs', word:'Pastor',         impostorWord:'Imam' },
  ],
  pop_culture: [
    { id:'im-pc-001', category:'Pop Culture', word:'WhatsApp',       impostorWord:'Telegram' },
    { id:'im-pc-002', category:'Pop Culture', word:'Instagram',      impostorWord:'TikTok' },
    { id:'im-pc-003', category:'Pop Culture', word:'Netflix',        impostorWord:'YouTube Premium' },
    { id:'im-pc-004', category:'Pop Culture', word:'Beyoncé',        impostorWord:'Rihanna' },
    { id:'im-pc-005', category:'Pop Culture', word:'Cristiano Ronaldo', impostorWord:'Lionel Messi' },
    { id:'im-pc-006', category:'Pop Culture', word:'Harry Potter',   impostorWord:'Lord of the Rings' },
    { id:'im-pc-007', category:'Pop Culture', word:'Marvel',         impostorWord:'DC Comics' },
    { id:'im-pc-008', category:'Pop Culture', word:'iPhone',         impostorWord:'Samsung Galaxy' },
    { id:'im-pc-009', category:'Pop Culture', word:'Uber',           impostorWord:'Bolt' },
    { id:'im-pc-010', category:'Pop Culture', word:'Spotify',        impostorWord:'Apple Music' },
    { id:'im-pc-011', category:'Pop Culture', word:'Eliud Kipchoge', impostorWord:'David Rudisha' },
    { id:'im-pc-012', category:'Pop Culture', word:'Lupita Nyong\'o', impostorWord:'Wanjiru Kamau' },
  ],
  everyday_life: [
    { id:'im-ev-001', category:'Everyday Life', word:'Wedding',         impostorWord:'Engagement Party' },
    { id:'im-ev-002', category:'Everyday Life', word:'Funeral',         impostorWord:'Memorial' },
    { id:'im-ev-003', category:'Everyday Life', word:'Birthday Party',  impostorWord:'Anniversary' },
    { id:'im-ev-004', category:'Everyday Life', word:'Job Interview',   impostorWord:'Work Meeting' },
    { id:'im-ev-005', category:'Everyday Life', word:'First Date',      impostorWord:'Blind Date' },
    { id:'im-ev-006', category:'Everyday Life', word:'Traffic Jam',     impostorWord:'Road Block' },
    { id:'im-ev-007', category:'Everyday Life', word:'Power Outage',    impostorWord:'Blackout' },
    { id:'im-ev-008', category:'Everyday Life', word:'Gym',             impostorWord:'Swimming Pool' },
    { id:'im-ev-009', category:'Everyday Life', word:'Barber Shop',     impostorWord:'Salon' },
    { id:'im-ev-010', category:'Everyday Life', word:'Supermarket Queue',impostorWord:'Bank Queue' },
    { id:'im-ev-011', category:'Everyday Life', word:'House Party',     impostorWord:'Club Night' },
    { id:'im-ev-012', category:'Everyday Life', word:'Sunday Church',   impostorWord:'Friday Prayers' },
  ],
}

export const ALL_IMPOSTOR_CATEGORIES = Object.keys(IMPOSTOR_CARDS)
export const ALL_IMPOSTOR_FLAT       = ALL_IMPOSTOR_CATEGORIES.flatMap(c => IMPOSTOR_CARDS[c])

import { shuffle } from '../utils/cardSequence'

export function buildImpostorDeck(category = 'mixed') {
  const cards = category === 'mixed'
    ? ALL_IMPOSTOR_FLAT
    : (IMPOSTOR_CARDS[category] ?? ALL_IMPOSTOR_FLAT)
  return shuffle(cards)
}
