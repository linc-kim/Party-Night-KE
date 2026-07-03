/**
 * Party Night — Kenya at 50 Trivia Cards
 * File: src/data/cards-kenya50.js
 *
 * Each card: { id, category, difficulty, question, answer, hint?, funFact? }
 * Categories: history | geography | pop_culture | sports | food_culture | politics
 * Difficulty: easy (1pt) | medium (2pt) | hard (3pt)
 */

export const KENYA50_CARDS = {
  history: [
    { id: 'ke-hi-001', category: 'history', difficulty: 'easy',   question: 'In what year did Kenya gain independence from British colonial rule?',                                                   answer: '1963', hint: 'It\'s in the name "Jamhuri Day" — celebrated on December 12th.' },
    { id: 'ke-hi-002', category: 'history', difficulty: 'easy',   question: 'Who was Kenya\'s first President after independence?',                                                                    answer: 'Mzee Jomo Kenyatta', hint: 'His face is on the 1000 shilling note.' },
    { id: 'ke-hi-003', category: 'history', difficulty: 'easy',   question: 'What is the name of Kenya\'s national anthem?',                                                                          answer: 'Ee Mungu Nguvu Yetu', hint: 'It translates to "Oh God of All Creation."' },
    { id: 'ke-hi-004', category: 'history', difficulty: 'medium', question: 'What was the name of the political party that led Kenya to independence?',                                                answer: 'Kenya African National Union (KANU)', hint: 'Think of a word meaning "unity" in a different language.' },
    { id: 'ke-hi-005', category: 'history', difficulty: 'medium', question: 'The Mau Mau uprising was a revolt against which colonial power?',                                                         answer: 'The British', hint: 'This revolt happened mostly in the forests of Central Kenya.' },
    { id: 'ke-hi-006', category: 'history', difficulty: 'medium', question: 'Who was Kenya\'s second President?',                                                                                     answer: 'Daniel arap Moi', hint: 'He held power from 1978 to 2002.' },
    { id: 'ke-hi-007', category: 'history', difficulty: 'hard',   question: 'In what year was the Nairobi Stock Exchange (NSE) established?',                                                         answer: '1954', hint: 'It was founded during the colonial era.' },
    { id: 'ke-hi-008', category: 'history', difficulty: 'hard',   question: 'What was the name of the period of British settlers who came to Kenya in the early 1900s and dominated colonial life?', answer: 'The White Highlands settlers / Happy Valley set', hint: 'They lived in the fertile central highlands.' },
    { id: 'ke-hi-009', category: 'history', difficulty: 'hard',   question: 'What year did Kenya become a Republic within the Commonwealth?',                                                         answer: '1964', hint: 'One year after independence.' },
    { id: 'ke-hi-010', category: 'history', difficulty: 'medium', question: 'Who wrote the famous book "Weep Not, Child" — one of the first novels in English by a writer from East Africa?',        answer: 'Ngũgĩ wa Thiong\'o', funFact: 'He later changed his name from James Ngugi and chose to write in Gikuyu.' },
    { id: 'ke-hi-011', category: 'history', difficulty: 'easy',   question: 'What is Kenya\'s currency called?',                                                                                     answer: 'Kenyan Shilling (KES)' },
    { id: 'ke-hi-012', category: 'history', difficulty: 'medium', question: 'What event in 1998 near the US Embassy in Nairobi killed over 200 people?',                                             answer: 'The US Embassy bombing / al-Qaeda bombing', hint: 'A similar attack happened in Dar es Salaam the same day.' },
    { id: 'ke-hi-013', category: 'history', difficulty: 'hard',   question: 'In what year was Kenya\'s first multi-party general election held after Section 2A of the constitution was repealed?', answer: '1992', hint: 'Daniel arap Moi won amid a fractured opposition.' },
    { id: 'ke-hi-014', category: 'history', difficulty: 'hard',   question: 'What name is given to the violence that followed Kenya\'s disputed December 2007 presidential election?',               answer: 'The Post-Election Violence (PEV)', funFact: 'It led to the National Accord and a power-sharing government in 2008.' },
    { id: 'ke-hi-015', category: 'history', difficulty: 'medium', question: 'Which Kenyan environmental activist won the Nobel Peace Prize in 2004 for founding the Green Belt Movement?',         answer: 'Wangari Maathai', funFact: 'She was the first African woman to win the Nobel Peace Prize.' },
    { id: 'ke-hi-016', category: 'history', difficulty: 'easy',   question: 'Who was Kenya\'s 4th President, the son of the country\'s founding father?',                                          answer: 'Uhuru Kenyatta' },
  ],

  geography: [
    { id: 'ke-ge-001', category: 'geography', difficulty: 'easy',   question: 'What is the capital city of Kenya?',                                                                   answer: 'Nairobi' },
    { id: 'ke-ge-002', category: 'geography', difficulty: 'easy',   question: 'Which African lake borders western Kenya?',                                                             answer: 'Lake Victoria', hint: 'It\'s the world\'s second-largest freshwater lake.' },
    { id: 'ke-ge-003', category: 'geography', difficulty: 'easy',   question: 'What is the name of Africa\'s highest mountain, which is located in Kenya?',                          answer: 'Mount Kenya', funFact: 'The country is named after the mountain.' },
    { id: 'ke-ge-004', category: 'geography', difficulty: 'easy',   question: 'What ocean borders Kenya to the east?',                                                                answer: 'The Indian Ocean' },
    { id: 'ke-ge-005', category: 'geography', difficulty: 'medium', question: 'How many counties does Kenya have following the 2010 Constitution?',                                   answer: '47 counties' },
    { id: 'ke-ge-006', category: 'geography', difficulty: 'medium', question: 'What is Kenya\'s second-largest city?',                                                                answer: 'Mombasa' },
    { id: 'ke-ge-007', category: 'geography', difficulty: 'medium', question: 'Which Kenyan lake is the world\'s largest alkaline lake?',                                             answer: 'Lake Turkana', hint: 'Also called the Jade Sea for its green colour.' },
    { id: 'ke-ge-008', category: 'geography', difficulty: 'medium', question: 'Kenya borders how many countries? Name as many as you can.',                                           answer: '5 countries: Uganda, Tanzania, South Sudan, Ethiopia, Somalia', hint: 'Think east, west, and north.' },
    { id: 'ke-ge-009', category: 'geography', difficulty: 'hard',   question: 'What is the highest point in Nairobi National Park called?',                                           answer: 'The park doesn\'t have a named peak — the Ngong Hills are the notable nearby range.', hint: 'Think of the hills visible from Nairobi.' },
    { id: 'ke-ge-010', category: 'geography', difficulty: 'hard',   question: 'The Great Rift Valley runs through Kenya. Name two of the rift valley lakes it contains.',            answer: 'Lake Naivasha, Lake Nakuru, Lake Elementaita, Lake Bogoria, Lake Baringo, Lake Magadi', hint: 'One is famous for flamingoes.' },
    { id: 'ke-ge-011', category: 'geography', difficulty: 'easy',   question: 'What line of latitude passes through Kenya, dividing it into northern and southern halves?',         answer: 'The Equator' },
    { id: 'ke-ge-012', category: 'geography', difficulty: 'medium', question: 'What is the name of the largest game reserve in Kenya, located in the Maasai land?',                  answer: 'Maasai Mara National Reserve', funFact: 'It connects to Tanzania\'s Serengeti, forming the world\'s most famous wildlife corridor.' },
    { id: 'ke-ge-013', category: 'geography', difficulty: 'hard',   question: 'What is the second-highest mountain in Kenya, after Mount Kenya?',                                      answer: 'Mount Elgon', hint: 'It sits on the border with Uganda.' },
    { id: 'ke-ge-014', category: 'geography', difficulty: 'hard',   question: 'Which high-altitude Rift Valley town is world-famous as a training base for elite distance runners?', answer: 'Iten', funFact: 'It sits at roughly 2,400m above sea level.' },
    { id: 'ke-ge-015', category: 'geography', difficulty: 'easy',   question: 'What is the name of Kenya\'s main port city on the Indian Ocean coast?',                               answer: 'Mombasa' },
    { id: 'ke-ge-016', category: 'geography', difficulty: 'medium', question: 'Which Kenyan town sits at the base of Mount Kenya and straddles the Equator — a popular gateway for climbers?', answer: 'Nanyuki', hint: 'Look for the Equator sign on the highway.' },
  ],

  pop_culture: [
    { id: 'ke-pc-001', category: 'pop_culture', difficulty: 'easy',   question: 'What genre of music, popularised in Kenya, mixes traditional benga rhythms with urban beats?',        answer: 'Genge / Gengetone' },
    { id: 'ke-pc-002', category: 'pop_culture', difficulty: 'easy',   question: 'Name the Kenyan comedian and content creator known for "Ma3 Collective" and viral skits online.', answer: 'Dr. Ofweneke / Crazy Kennar / Churchill (accept any well-known Kenyan comedian)', hint: 'There are several — the group can debate the best answer.' },
    { id: 'ke-pc-003', category: 'pop_culture', difficulty: 'easy',   question: 'What Kenyan song went massively viral across East Africa and beyond with the phrase "Dunia ni Mdogo"?', answer: 'Accept any viral Kenyan hit the group agrees on — discuss!', hint: 'Shout out your favourites.' },
    { id: 'ke-pc-004', category: 'pop_culture', difficulty: 'medium', question: 'Which Kenyan artist is known as the "King of Gengetone" and collaborated on hits like "Lamba Lolo"?', answer: 'Sailors Gang / Ethic Entertainment (accept either)', hint: 'Think of the group that defined the gengetone wave.' },
    { id: 'ke-pc-005', category: 'pop_culture', difficulty: 'medium', question: 'What is the name of Kenya\'s most-watched local TV drama series that ran for years on Citizen TV?',   answer: 'Tahidi High / Maria / Zora / Selina (accept any long-running local drama)', hint: 'Think of a school drama or a telenovela.' },
    { id: 'ke-pc-006', category: 'pop_culture', difficulty: 'medium', question: 'Which Kenyan actress/presenter is also known by her social media persona and has millions of followers?', answer: 'Accept any well-known Kenyan influencer — group votes on best answer.' },
    { id: 'ke-pc-007', category: 'pop_culture', difficulty: 'easy',   question: 'What does "Sema" mean in Sheng?',                                                                      answer: 'Say / Speak / What\'s up (casual greeting in Sheng)', hint: 'You\'d use it when someone calls you.' },
    { id: 'ke-pc-008', category: 'pop_culture', difficulty: 'medium', question: 'What is "Mchongoano" — and give an example?',                                                         answer: 'A style of playful insult/roasting in Sheng, e.g. "Wewe ni fala kama chapati — flat na round"', hint: 'It\'s a roast battle in Sheng.' },
    { id: 'ke-pc-009', category: 'pop_culture', difficulty: 'hard',   question: 'Which Kenyan film won the Africa Movie Academy Award and raised global awareness of Kenyan LGBTQ+ issues?', answer: 'Rafiki (2018)', funFact: 'It was briefly banned in Kenya but was unbanned specifically so it could qualify for Oscar submissions.' },
    { id: 'ke-pc-010', category: 'pop_culture', difficulty: 'easy',   question: 'What is "Nyama Choma" and what occasion is it typically associated with?',                           answer: 'Grilled/roasted meat — associated with celebrations, weekends, and social gatherings.' },
    { id: 'ke-pc-011', category: 'pop_culture', difficulty: 'easy',   question: 'What streaming platform launched Kenyan original series like "Kina" and "Crime and Justice"?',       answer: 'Showmax', hint: 'It\'s a Pan-African streaming platform.' },
    { id: 'ke-pc-012', category: 'pop_culture', difficulty: 'medium', question: 'What is the most-used mobile money service in Kenya — now used across Africa and globally?',           answer: 'M-Pesa', funFact: 'Kenya processes more mobile money transactions than any country in the world per capita.' },
    { id: 'ke-pc-013', category: 'pop_culture', difficulty: 'hard',   question: 'Which Kenyan author won the 2014 Caine Prize for African Writing for the short story "My Father\'s Head"?', answer: 'Okwiri Oduor' },
    { id: 'ke-pc-014', category: 'pop_culture', difficulty: 'hard',   question: 'Which 2012 Kenyan crime film, set in Nairobi\'s underworld, became the country\'s first feature film submitted for an Academy Award?', answer: 'Nairobi Half Life' },
    { id: 'ke-pc-015', category: 'pop_culture', difficulty: 'hard',   question: 'Which Kenyan musician, nicknamed "Mr. Eclectic", is known for blending genres on hits like "Malaika" and "Now You Know"?', answer: 'Nyashinski' },
    { id: 'ke-pc-016', category: 'pop_culture', difficulty: 'medium', question: 'What is the name of the long-running Kenyan TV talent show that helped launch many local music careers?', answer: 'Tusker Project Fame (or Sakata / Coke Studio Africa — accept any)', hint: 'Think pan-East African singing competitions.' },
  ],

  sports: [
    { id: 'ke-sp-001', category: 'sports', difficulty: 'easy',   question: 'Kenya is world-famous in what athletics discipline?',                                                          answer: 'Long-distance running (marathon and track)', hint: 'Think Eliud Kipchoge.' },
    { id: 'ke-sp-002', category: 'sports', difficulty: 'easy',   question: 'Who is the Kenyan runner who broke the marathon world record and ran it in under 2 hours in 2019?',          answer: 'Eliud Kipchoge' },
    { id: 'ke-sp-003', category: 'sports', difficulty: 'easy',   question: 'What is the name of Kenya\'s national football (soccer) team?',                                               answer: 'Harambee Stars' },
    { id: 'ke-sp-004', category: 'sports', difficulty: 'medium', question: 'Kenya has won the most Olympic medals in which event?',                                                        answer: '800m and 3000m steeplechase / middle and long-distance running' },
    { id: 'ke-sp-005', category: 'sports', difficulty: 'medium', question: 'Which Kenyan city hosts the annual Standard Chartered Nairobi Marathon?',                                      answer: 'Nairobi' },
    { id: 'ke-sp-006', category: 'sports', difficulty: 'medium', question: 'Which Kenyan rugby sevens team is regularly one of the top teams on the World Sevens Series?',                answer: 'Kenya Sevens / Shujaa' },
    { id: 'ke-sp-007', category: 'sports', difficulty: 'hard',   question: 'In what year did Kenyan athlete Tegla Loroupe set the women\'s marathon world record?',                       answer: '1994 (2:27:37 in Rotterdam)', hint: 'She set multiple world records in the 1990s.' },
    { id: 'ke-sp-008', category: 'sports', difficulty: 'hard',   question: 'What is the Iten training altitude that has made it the "Home of Champions"?',                               answer: 'Approximately 2,400m (7,874ft) above sea level', hint: 'It\'s in the North Rift Valley region.' },
    { id: 'ke-sp-009', category: 'sports', difficulty: 'medium', question: 'Kenyan-born boxer who became WBO world champion — name any Kenyan boxer you know.',                         answer: 'Conjestina Achieng (women\'s champion) / Benson Njangiri / others', hint: 'Think of women\'s boxing.' },
    { id: 'ke-sp-010', category: 'sports', difficulty: 'easy',   question: 'How many Olympic gold medals has Eliud Kipchoge won?',                                                        answer: 'Two (Rio 2016, Tokyo 2020)', funFact: 'He also silver-medalled in Athens 2004 in the 5000m.' },
    { id: 'ke-sp-011', category: 'sports', difficulty: 'hard',   question: 'Which Kenyan footballer became the first to play in the English Premier League, signing for Southampton in 2013?', answer: 'Victor Wanyama', funFact: 'He later captained Tottenham Hotspur.' },
    { id: 'ke-sp-012', category: 'sports', difficulty: 'hard',   question: 'Which Kenyan football club has won the most Kenyan Premier League titles?', answer: 'Gor Mahia' },
    { id: 'ke-sp-013', category: 'sports', difficulty: 'easy',   question: 'What is Kenya\'s national women\'s football team nicknamed?', answer: 'Harambee Starlets' },
    { id: 'ke-sp-014', category: 'sports', difficulty: 'medium', question: 'What is the name of Kenya\'s top-tier domestic football league?', answer: 'Kenyan Premier League (FKF Premier League)' },
  ],

  food_culture: [
    { id: 'ke-fc-001', category: 'food_culture', difficulty: 'easy',   question: 'What is the Kenyan staple dish made from maize flour?',                                                answer: 'Ugali' },
    { id: 'ke-fc-002', category: 'food_culture', difficulty: 'easy',   question: 'What is "Sukuma Wiki" and what does its name mean in Swahili?',                                      answer: 'Collard greens / kale — "Sukuma Wiki" means "push the week" (stretch to last the week)', funFact: 'The name reflects how it helps families survive to the next pay day.' },
    { id: 'ke-fc-003', category: 'food_culture', difficulty: 'easy',   question: 'What is "Mandazi" and when is it typically eaten?',                                                   answer: 'Fried dough / East African doughnuts — eaten for breakfast or as a snack' },
    { id: 'ke-fc-004', category: 'food_culture', difficulty: 'medium', question: 'What coastal Kenyan dish is made from rice cooked in coconut milk and spices?',                      answer: 'Pilau / Wali wa Nazi (coconut rice)', hint: 'Think of Mombasa cuisine.' },
    { id: 'ke-fc-005', category: 'food_culture', difficulty: 'medium', question: 'What is "Mutura" and where is it typically sold?',                                                   answer: 'Kenyan blood sausage — sold on street corners, especially in Nairobi' },
    { id: 'ke-fc-006', category: 'food_culture', difficulty: 'medium', question: 'What is the traditional Gikuyu dish made from potatoes, maize, beans, and greens mashed together?', answer: 'Irio / Githeri (accept either — Irio is the mash, Githeri is the stew)' },
    { id: 'ke-fc-007', category: 'food_culture', difficulty: 'easy',   question: 'What popular Kenyan breakfast bread is flat and often eaten with chai or beans?',                   answer: 'Chapati' },
    { id: 'ke-fc-008', category: 'food_culture', difficulty: 'hard',   question: 'What is "Githeri" — and what did it become globally famous for in 2017?',                            answer: 'A mix of boiled maize and beans — it became a meme when a man eating it from a carrier bag went viral at a polling station.', funFact: 'The "Githeri Man" was later awarded an Order of the Grand Warrior by President Kenyatta.' },
    { id: 'ke-fc-009', category: 'food_culture', difficulty: 'easy',   question: 'What sweet tea drink is foundational to Kenyan culture and typically made with milk?',             answer: 'Chai (Kenyan milk tea)', hint: 'It\'s boiled with milk, not poured separately.' },
    { id: 'ke-fc-010', category: 'food_culture', difficulty: 'medium', question: 'What is "Nyama Choma" traditionally grilled over, and which part of an animal is most popular?',   answer: 'Charcoal grill / open fire — goat ribs are most popular', hint: 'Goat is king.' },
    { id: 'ke-fc-011', category: 'food_culture', difficulty: 'hard',   question: 'What is the coastal Kenyan stew made from pigeon peas and coconut — popular during Ramadhan?',     answer: 'Mbaazi wa Nazi (coconut pigeon peas)', hint: 'It\'s Swahili coastal cuisine.' },
    { id: 'ke-fc-012', category: 'food_culture', difficulty: 'easy',   question: 'What is "Rolex" in Ugandan-Kenyan street food culture?',                                            answer: 'A rolled chapati with eggs and vegetables — the name comes from "rolled eggs"' },
    { id: 'ke-fc-013', category: 'food_culture', difficulty: 'hard',   question: 'What fermented milk drink, traditional among the Kalenjin, is famously credited by athletes for their endurance?', answer: 'Mursik', funFact: 'It\'s often stored in a gourd cleaned with charcoal from a special plant.' },
    { id: 'ke-fc-014', category: 'food_culture', difficulty: 'hard',   question: 'What is "Matumbo" in Kenyan cuisine?', answer: 'Tripe / cow intestines, usually served as a stew' },
    { id: 'ke-fc-015', category: 'food_culture', difficulty: 'medium', question: 'What is the traditional Luo dish made from small, sun-dried, smoked silver fish from Lake Victoria?', answer: 'Omena' },
    { id: 'ke-fc-016', category: 'food_culture', difficulty: 'easy',   question: 'What fruity Kenyan condiment, made from raw mango or other fruit and spices, is often served with grilled meat?', answer: 'Kachumbari (onion-tomato relish) — or mango achari, accept either' },
  ],

  politics: [
    { id: 'ke-po-001', category: 'politics', difficulty: 'easy',   question: 'Who is Kenya\'s current head of state?',                                                                    answer: 'William Ruto (as of 2022)', hint: 'He won the 2022 presidential election.' },
    { id: 'ke-po-002', category: 'politics', difficulty: 'easy',   question: 'What is the name of Kenya\'s parliament building?',                                                         answer: 'Parliament Buildings / Bunge (Nairobi)', hint: 'Bunge is the Swahili word for parliament.' },
    { id: 'ke-po-003', category: 'politics', difficulty: 'medium', question: 'What does "Jubilee" refer to in Kenyan politics?',                                                          answer: 'The Jubilee Party — the political party that won the 2013 and 2017 elections under Uhuru Kenyatta.' },
    { id: 'ke-po-004', category: 'politics', difficulty: 'medium', question: 'What significant political agreement in 2008 ended post-election violence? Who mediated it?',             answer: 'The National Accord — mediated by Kofi Annan', hint: 'It created a power-sharing government.' },
    { id: 'ke-po-005', category: 'politics', difficulty: 'medium', question: 'What year did Kenya adopt its new Constitution?',                                                           answer: '2010', hint: 'It introduced devolution and the 47 counties.' },
    { id: 'ke-po-006', category: 'politics', difficulty: 'hard',   question: 'What is the "Handshake" in Kenyan political history?',                                                    answer: 'The 2018 handshake between President Uhuru Kenyatta and opposition leader Raila Odinga — signalling a political truce.', funFact: 'It shocked the nation and redrew political alliances.' },
    { id: 'ke-po-007', category: 'politics', difficulty: 'easy',   question: 'How many terms can a Kenyan President serve under the 2010 Constitution?',                               answer: 'Two terms (5 years each)', hint: 'Maximum 10 years.' },
    { id: 'ke-po-008', category: 'politics', difficulty: 'medium', question: 'What is the name of Kenya\'s anti-corruption body?',                                                      answer: 'Ethics and Anti-Corruption Commission (EACC)' },
    { id: 'ke-po-009', category: 'politics', difficulty: 'hard',   question: 'Which Kenyan city has been the site of the most significant protests in recent political history — including the 2023 anti-Finance Bill demonstrations?', answer: 'Nairobi (primarily along Moi Avenue, Parliament, and the CBD)', hint: 'Gen Z led the charge.' },
    { id: 'ke-po-010', category: 'politics', difficulty: 'medium', question: 'What does "BBI" stand for in Kenyan politics?',                                                            answer: 'Building Bridges Initiative — a constitutional reform push by Kenyatta and Odinga', hint: 'It was eventually nullified by the courts.' },
    { id: 'ke-po-011', category: 'politics', difficulty: 'hard',   question: 'What is the name of the upper house of Kenya\'s bicameral parliament, created by the 2010 Constitution?', answer: 'The Senate' },
    { id: 'ke-po-012', category: 'politics', difficulty: 'hard',   question: 'Who served as Kenya\'s first Chief Justice after the judicial reforms of the 2010 Constitution?', answer: 'Willy Mutunga' },
    { id: 'ke-po-013', category: 'politics', difficulty: 'easy',   question: 'What is the name for Kenya\'s system of 47 semi-autonomous county governments created by the 2010 Constitution?', answer: 'Devolution' },
    { id: 'ke-po-014', category: 'politics', difficulty: 'medium', question: 'Who was Kenya\'s Deputy President from 2013 to 2022, before becoming President?', answer: 'William Ruto' },
  ],
}

// All categories flat
export const ALL_CATEGORIES = Object.keys(KENYA50_CARDS)

// ─── Display label ↔ internal key mapping ──────────────────────────────────
// GameSettings shows pretty labels (with emoji) in its <select>; buildDeck()
// needs the lowercase/underscore keys used in KENYA50_CARDS above.
export const CATEGORY_LABEL_TO_KEY = {
  'Mixed 🎲':       'mixed',
  'History':        'history',
  'Geography':      'geography',
  'Pop Culture':    'pop_culture',
  'Sports':         'sports',
  'Food & Culture': 'food_culture',
  'Politics':       'politics',
}

export const DIFFICULTY_LABEL_TO_KEY = {
  'Easy':       'easy',
  'Medium':     'medium',
  'Hard':       'hard',
  'Random Mix': 'mixed',
}

export function normalizeCategory(label) {
  return CATEGORY_LABEL_TO_KEY[label] ?? (ALL_CATEGORIES.includes(label) ? label : 'mixed')
}

export function normalizeDifficulty(label) {
  return DIFFICULTY_LABEL_TO_KEY[label] ?? (['easy', 'medium', 'hard'].includes(label) ? label : 'mixed')
}

export function buildDeck(category = 'mixed', difficulty = 'mixed') {
  category   = normalizeCategory(category)
  difficulty = normalizeDifficulty(difficulty)

  let cards = category === 'mixed'
    ? ALL_CATEGORIES.flatMap(c => KENYA50_CARDS[c])
    : (KENYA50_CARDS[category] ?? [])

  if (difficulty !== 'mixed') {
    cards = cards.filter(c => c.difficulty === difficulty)
  }

  return cards
}

export function getPoints(difficulty) {
  return { easy: 1, medium: 2, hard: 3 }[difficulty] ?? 1
}

export default KENYA50_CARDS
