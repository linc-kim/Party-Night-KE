/**
 * Party Night — Bible Trivia Cards
 * File: src/data/cards-bible-quiz.js
 */

export const BIBLE_QUIZ_CARDS = {
  old_testament: [
    { id:'bq-ot-001', category:'old_testament', difficulty:'easy',   question:'Who built the ark?',                                           answer:'Noah' },
    { id:'bq-ot-002', category:'old_testament', difficulty:'easy',   question:'What was the first book of the Bible?',                       answer:'Genesis' },
    { id:'bq-ot-003', category:'old_testament', difficulty:'easy',   question:'How many days and nights did it rain during the flood?',     answer:'40 days and 40 nights' },
    { id:'bq-ot-004', category:'old_testament', difficulty:'easy',   question:'Who was the first man created according to the Bible?',       answer:'Adam' },
    { id:'bq-ot-005', category:'old_testament', difficulty:'medium', question:'Who parted the Red Sea?',                                     answer:'Moses' },
    { id:'bq-ot-006', category:'old_testament', difficulty:'medium', question:'With what weapon did David defeat Goliath?',                  answer:'A sling and a stone' },
    { id:'bq-ot-007', category:'old_testament', difficulty:'medium', question:'How many plagues did God send upon Egypt?',                   answer:'10 plagues' },
    { id:'bq-ot-008', category:'old_testament', difficulty:'hard',   question:'What was the name of Moses\'s wife?',                        answer:'Zipporah' },
    { id:'bq-ot-009', category:'old_testament', difficulty:'hard',   question:'Who was the longest-lived person in the Bible, and how old was he?', answer:'Methuselah — 969 years' },
    { id:'bq-ot-010', category:'old_testament', difficulty:'medium', question:'In which city was King David born?',                          answer:'Bethlehem', hint:'Same city as Jesus.' },
    { id:'bq-ot-011', category:'old_testament', difficulty:'easy',   question:'What fruit did Eve eat from the forbidden tree?',             answer:'The Bible says "fruit" — tradition says apple, but it is not specified', hint:'It\'s debated!' },
    { id:'bq-ot-012', category:'old_testament', difficulty:'medium', question:'How many brothers did Joseph (son of Jacob) have?',          answer:'11 brothers', funFact:'He was the 11th of 12 sons of Jacob.' },
  ],
  new_testament: [
    { id:'bq-nt-001', category:'new_testament', difficulty:'easy',   question:'In what city was Jesus born?',                               answer:'Bethlehem' },
    { id:'bq-nt-002', category:'new_testament', difficulty:'easy',   question:'How many apostles did Jesus have?',                          answer:'12 apostles' },
    { id:'bq-nt-003', category:'new_testament', difficulty:'easy',   question:'Who baptised Jesus?',                                        answer:'John the Baptist' },
    { id:'bq-nt-004', category:'new_testament', difficulty:'easy',   question:'What was the name of Jesus\'s mother?',                     answer:'Mary' },
    { id:'bq-nt-005', category:'new_testament', difficulty:'medium', question:'Which apostle denied Jesus three times?',                    answer:'Peter' },
    { id:'bq-nt-006', category:'new_testament', difficulty:'medium', question:'Who betrayed Jesus for 30 pieces of silver?',               answer:'Judas Iscariot' },
    { id:'bq-nt-007', category:'new_testament', difficulty:'medium', question:'What miracle did Jesus perform at the wedding in Cana?',     answer:'Turning water into wine', hint:'His first recorded miracle.' },
    { id:'bq-nt-008', category:'new_testament', difficulty:'hard',   question:'What is the last book of the New Testament?',               answer:'Revelation' },
    { id:'bq-nt-009', category:'new_testament', difficulty:'hard',   question:'Who wrote the most books of the New Testament?',            answer:'Paul (the Apostle) — 13 or 14 epistles' },
    { id:'bq-nt-010', category:'new_testament', difficulty:'medium', question:'In Jesus\'s parable, who was the good neighbour to the injured man?', answer:'The Good Samaritan' },
    { id:'bq-nt-011', category:'new_testament', difficulty:'easy',   question:'How many days was Jesus in the tomb before he rose?',       answer:'3 days' },
    { id:'bq-nt-012', category:'new_testament', difficulty:'medium', question:'What sea did Jesus walk on?',                               answer:'The Sea of Galilee' },
  ],
  general_bible: [
    { id:'bq-gb-001', category:'general_bible', difficulty:'easy',   question:'How many books are in the Bible (Protestant canon)?',       answer:'66 books (39 OT + 27 NT)' },
    { id:'bq-gb-002', category:'general_bible', difficulty:'easy',   question:'What is the shortest verse in the Bible?',                  answer:'"Jesus wept." — John 11:35' },
    { id:'bq-gb-003', category:'general_bible', difficulty:'medium', question:'What is the most quoted verse in the Bible?',               answer:'John 3:16 — "For God so loved the world..."' },
    { id:'bq-gb-004', category:'general_bible', difficulty:'medium', question:'In which language was most of the Old Testament originally written?', answer:'Hebrew (some parts in Aramaic)' },
    { id:'bq-gb-005', category:'general_bible', difficulty:'medium', question:'What are the first five books of the Bible called?',       answer:'The Pentateuch (Torah / Books of Moses)', hint:'Genesis, Exodus, Leviticus, Numbers, Deuteronomy.' },
    { id:'bq-gb-006', category:'general_bible', difficulty:'hard',   question:'Who was the first king of Israel?',                        answer:'Saul' },
    { id:'bq-gb-007', category:'general_bible', difficulty:'hard',   question:'How many chapters does the longest book of the Bible have?', answer:'Psalms — 150 chapters' },
    { id:'bq-gb-008', category:'general_bible', difficulty:'easy',   question:'What river was Jesus baptised in?',                        answer:'The Jordan River' },
    { id:'bq-gb-009', category:'general_bible', difficulty:'easy',   question:'What does "Amen" mean?',                                  answer:'"So be it" / "Truly" / "Let it be so"' },
    { id:'bq-gb-010', category:'general_bible', difficulty:'medium', question:'Name the 10 Commandments\' first commandment.',            answer:'"You shall have no other gods before me"' },
    { id:'bq-gb-011', category:'general_bible', difficulty:'hard',   question:'Who had a coat of many colours?',                         answer:'Joseph (son of Jacob)' },
    { id:'bq-gb-012', category:'general_bible', difficulty:'medium', question:'What animal spoke to Balaam in the Bible?',               answer:'A donkey (Numbers 22:28)' },
  ],
}

export const ALL_BIBLE_CATEGORIES = Object.keys(BIBLE_QUIZ_CARDS)

import { buildPlaySequence } from '../utils/cardSequence'

export function buildBibleQuizDeck(category = 'mixed', difficulty = 'mixed', count = 15) {
  let cards = category === 'mixed'
    ? ALL_BIBLE_CATEGORIES.flatMap(c => BIBLE_QUIZ_CARDS[c])
    : (BIBLE_QUIZ_CARDS[category] ?? [])
  if (difficulty !== 'mixed') cards = cards.filter(c => c.difficulty === difficulty)
  return buildPlaySequence(cards, count)
}
