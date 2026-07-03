/**
 * Party Night — General Knowledge Quiz Cards
 * File: src/data/cards-general-quiz.js
 */

export const GENERAL_QUIZ_CARDS = {
  science: [
    { id:'gq-sc-001', category:'science', difficulty:'easy',   question:'What planet is closest to the Sun?',                              answer:'Mercury' },
    { id:'gq-sc-002', category:'science', difficulty:'easy',   question:'How many bones are in the adult human body?',                    answer:'206' },
    { id:'gq-sc-003', category:'science', difficulty:'easy',   question:'What gas do plants absorb from the atmosphere?',                 answer:'Carbon dioxide (CO₂)' },
    { id:'gq-sc-004', category:'science', difficulty:'medium', question:'What is the chemical symbol for gold?',                          answer:'Au' },
    { id:'gq-sc-005', category:'science', difficulty:'medium', question:'What force keeps planets in orbit around the Sun?',              answer:'Gravity' },
    { id:'gq-sc-006', category:'science', difficulty:'medium', question:'What is the speed of light in a vacuum (approximately)?',        answer:'300,000 km/s (299,792 km/s)' },
    { id:'gq-sc-007', category:'science', difficulty:'hard',   question:'What is the powerhouse of the cell?',                           answer:'Mitochondria', funFact:'Every biology student knows this one.' },
    { id:'gq-sc-008', category:'science', difficulty:'hard',   question:'What element has atomic number 79?',                             answer:'Gold (Au)' },
    { id:'gq-sc-009', category:'science', difficulty:'easy',   question:'What is H₂O more commonly known as?',                           answer:'Water' },
    { id:'gq-sc-010', category:'science', difficulty:'medium', question:'What is the largest organ in the human body?',                  answer:'Skin' },
  ],
  geography: [
    { id:'gq-ge-001', category:'geography', difficulty:'easy',   question:'What is the longest river in the world?',                     answer:'The Nile (though some argue the Amazon)', hint: 'It flows through Egypt.' },
    { id:'gq-ge-002', category:'geography', difficulty:'easy',   question:'Which country has the most people in the world?',             answer:'India (surpassed China in 2023)' },
    { id:'gq-ge-003', category:'geography', difficulty:'easy',   question:'What is the capital of France?',                              answer:'Paris' },
    { id:'gq-ge-004', category:'geography', difficulty:'medium', question:'Which desert is the largest in the world?',                   answer:'Antarctica (cold desert) — the Sahara is the largest hot desert' },
    { id:'gq-ge-005', category:'geography', difficulty:'medium', question:'What country has the most natural lakes?',                    answer:'Canada' },
    { id:'gq-ge-006', category:'geography', difficulty:'medium', question:'On which continent is the Amazon rainforest located?',        answer:'South America' },
    { id:'gq-ge-007', category:'geography', difficulty:'hard',   question:'What is the smallest country in the world?',                  answer:'Vatican City' },
    { id:'gq-ge-008', category:'geography', difficulty:'hard',   question:'Through how many countries does the Amazon River flow?',      answer:'9 countries (Brazil, Peru, Colombia + 6 more drain into its basin)' },
    { id:'gq-ge-009', category:'geography', difficulty:'easy',   question:'Which ocean is the largest?',                                 answer:'The Pacific Ocean' },
    { id:'gq-ge-010', category:'geography', difficulty:'medium', question:'What is the highest mountain in the world?',                  answer:'Mount Everest' },
  ],
  pop_culture: [
    { id:'gq-pc-001', category:'pop_culture', difficulty:'easy',   question:'Who created the social media platform Facebook?',           answer:'Mark Zuckerberg' },
    { id:'gq-pc-002', category:'pop_culture', difficulty:'easy',   question:'Which series features characters named Ross, Rachel, Monica, Chandler, Joey and Phoebe?', answer:'Friends' },
    { id:'gq-pc-003', category:'pop_culture', difficulty:'easy',   question:'What is the best-selling video game franchise of all time?', answer:'Mario (Nintendo)' },
    { id:'gq-pc-004', category:'pop_culture', difficulty:'medium', question:'What year did Instagram launch?',                           answer:'2010' },
    { id:'gq-pc-005', category:'pop_culture', difficulty:'medium', question:'Which artist has the most Grammy wins ever?',               answer:'Beyoncé (as of 2024)' },
    { id:'gq-pc-006', category:'pop_culture', difficulty:'medium', question:'What popular reality show franchise started in the UK and involves islanders looking for love?', answer:'Love Island' },
    { id:'gq-pc-007', category:'pop_culture', difficulty:'hard',   question:'Which country invented the internet? (Trick question — who gets the credit?)', answer:'The USA — ARPANET was the precursor, developed by DARPA', funFact: 'Tim Berners-Lee, a Brit, invented the World Wide Web in 1989.' },
    { id:'gq-pc-008', category:'pop_culture', difficulty:'easy',   question:'Who sang "Blinding Lights"?',                              answer:'The Weeknd' },
    { id:'gq-pc-009', category:'pop_culture', difficulty:'medium', question:'What streaming service created "Stranger Things"?',         answer:'Netflix' },
    { id:'gq-pc-010', category:'pop_culture', difficulty:'easy',   question:'What does "LOL" stand for in internet slang?',             answer:'Laugh Out Loud' },
  ],
  history: [
    { id:'gq-hi-001', category:'history', difficulty:'easy',   question:'In what year did World War II end?',                           answer:'1945' },
    { id:'gq-hi-002', category:'history', difficulty:'easy',   question:'Who was the first person to walk on the Moon?',               answer:'Neil Armstrong (1969)' },
    { id:'gq-hi-003', category:'history', difficulty:'easy',   question:'Who invented the telephone?',                                 answer:'Alexander Graham Bell (disputed — Antonio Meucci also claimed it)', hint:'Bell got the patent.' },
    { id:'gq-hi-004', category:'history', difficulty:'medium', question:'The French Revolution began in what year?',                   answer:'1789' },
    { id:'gq-hi-005', category:'history', difficulty:'medium', question:'Who was South Africa\'s first Black president?',              answer:'Nelson Mandela' },
    { id:'gq-hi-006', category:'history', difficulty:'medium', question:'In what year did the Berlin Wall fall?',                      answer:'1989' },
    { id:'gq-hi-007', category:'history', difficulty:'hard',   question:'Who was the first female Prime Minister of the United Kingdom?', answer:'Margaret Thatcher' },
    { id:'gq-hi-008', category:'history', difficulty:'hard',   question:'What ship sank in 1912 on its maiden voyage?',               answer:'The Titanic' },
    { id:'gq-hi-009', category:'history', difficulty:'easy',   question:'Which ancient wonder was located in Alexandria, Egypt?',     answer:'The Lighthouse of Alexandria / Library of Alexandria', hint: 'It guided ships into the harbour.' },
    { id:'gq-hi-010', category:'history', difficulty:'medium', question:'What disease killed an estimated one-third of Europe\'s population in the 14th century?', answer:'The Black Death (Bubonic Plague)' },
  ],
  sports: [
    { id:'gq-sp-001', category:'sports', difficulty:'easy',   question:'How many players are on a football (soccer) team on the pitch?', answer:'11 players' },
    { id:'gq-sp-002', category:'sports', difficulty:'easy',   question:'How often is the FIFA World Cup held?',                        answer:'Every 4 years' },
    { id:'gq-sp-003', category:'sports', difficulty:'easy',   question:'In which sport would you perform a slam dunk?',               answer:'Basketball' },
    { id:'gq-sp-004', category:'sports', difficulty:'medium', question:'Which country has won the most FIFA World Cups?',             answer:'Brazil (5 times)' },
    { id:'gq-sp-005', category:'sports', difficulty:'medium', question:'Who holds the record for most Olympic gold medals ever?',     answer:'Michael Phelps (23 gold medals)' },
    { id:'gq-sp-006', category:'sports', difficulty:'medium', question:'What is the maximum score in 10-pin bowling?',               answer:'300 (12 consecutive strikes)' },
    { id:'gq-sp-007', category:'sports', difficulty:'hard',   question:'In what year were the first modern Olympic Games held?',     answer:'1896 (Athens, Greece)' },
    { id:'gq-sp-008', category:'sports', difficulty:'hard',   question:'Who has won the most Ballon d\'Or awards?',                  answer:'Lionel Messi (8 times as of 2023)' },
    { id:'gq-sp-009', category:'sports', difficulty:'easy',   question:'How many metres is a 100m sprint race?',                    answer:'100 metres' },
    { id:'gq-sp-010', category:'sports', difficulty:'easy',   question:'What are the 5 colours of the Olympic rings?',              answer:'Blue, yellow, black, green, red (on a white background)' },
  ],
}

export const ALL_GQ_CATEGORIES = Object.keys(GENERAL_QUIZ_CARDS)

import { buildPlaySequence } from '../utils/cardSequence'

export function buildGeneralQuizDeck(category = 'mixed', difficulty = 'mixed', count = 15) {
  let cards = category === 'mixed'
    ? ALL_GQ_CATEGORIES.flatMap(c => GENERAL_QUIZ_CARDS[c])
    : (GENERAL_QUIZ_CARDS[category] ?? [])
  if (difficulty !== 'mixed') cards = cards.filter(c => c.difficulty === difficulty)
  return buildPlaySequence(cards, count)
}
