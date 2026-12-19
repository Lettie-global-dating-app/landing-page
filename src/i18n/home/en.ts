import { FACTS } from '@/data/facts';
import { COMMUNITY } from '@/data/letterMap';

import type { HomeCopy } from '../home';

export const en: HomeCopy = {
  nav: { how: 'How it works', features: 'New in 2.0', compare: 'vs Slowly', blog: 'Blog', guide: 'Guides', faq: 'FAQ', download: 'Download' },
  eyebrow: 'LETTIE 2.0  ·  SLOW LETTERS',
  h1a: 'A letter you write today',
  h1b: 'lands tomorrow',
  sub: 'Your letter really flies across a globe. It takes as long as the distance, and your pen pal reads it in their own language. A character instead of a selfie, a letter instead of a chat — pen pals from all over the world.',
  free: 'Free · iOS · Android',
  videoLabel: 'Lettie 2.0 intro video',
  stats: [
    [FACTS.languagesRounded, 'languages, translated in a tap'],
    [String(COMMUNITY.countries), 'countries of pen pals'],
    ['1–24h', 'delivery, by distance'],
  ],
  howTitle: 'How it works',
  howSub: 'Four screens are enough. All of them are the real app.',
  how: [
    { t: 'Release a letter into the sky', d: 'An envelope lifts off the globe and flies for as long as the real distance to the other city. You can watch where it is on the globe while you wait.', alt: 'A letter flying over the globe' },
    { t: 'Pick up a stranger’s letter', d: 'Letters released to no one in particular float by as envelopes. Open one you like, read it, reply — and a correspondence for two begins.', alt: 'Discover screen with floating envelopes' },
    { t: 'Translate with one tap', d: 'They write in their language, you read in yours. 70+ languages, and one tap switches between the translation and the original.', alt: 'Reading a letter with the translate button' },
    { t: 'Collect a stamp from every country', d: 'Countries your letters reach get painted on the globe, and 5+ letters with people from one country (2+ each way) put its stamp in your passport. Draw a stamp and it\'s painted fresh, pick from 103 country stamps in the shop, or get holiday stamps free for sending one letter.', alt: 'Post office — stamp album and globe' },
  ],
  newTitle: 'New in 2.0',
  newSub: 'We rebuilt the whole app and kept one rule: a letter should take time.',
  news: [
    ['Delivery time by distance', 'Arrival time comes from the distance between the two countries. An hour or two within a country, about a day for the other side of the world. Watch your letter on the globe while you wait.'],
    ['Discover — pick up released letters', 'Three new envelopes drift close once a day. Free is plenty; watch one ad a day for more.'],
    ['AI translation, 70+ languages', 'Open a letter and tap translate: it turns into your language right where it is, and back to the original with one tap. The app itself speaks 70+ languages too.'],
    ['Stamps painted just for you', 'Every stamp you draw is painted fresh. The stamp shop has stamps from 103 countries to stick on your letters, and holiday stamps are free for sending one letter.'],
    ['A character instead of a photo', 'Profiles start as pixel characters. Sixteen are free, and a selfie or a few words about your look becomes your own character in the same style. The photo isn’t kept.'],
    ['Today’s introductions — no swiping', 'A few introduction cards a day. No scores, no endless swiping. If someone sounds interesting, you start with one letter.'],
  ],
  cmpTitle: 'How is this different from Slowly?',
  cmpSub: 'Both are pen-pal apps where letters take as long as the distance. Where they split is how the first letter starts and how you read it.',
  cmpHead: ['', 'Lettie', 'Slowly'],
  cmpRows: [
    ['First letter', 'Pick up letters strangers released (Discover)', 'Interest matching · open letters'],
    ['Translation', `In-app, one tap, 70+ languages. ${FACTS.translateFreePerDay} a day free, unlimited with Plus`, 'Not built in as far as we can tell (people use outside translators)'],
    ['Profile', 'Pixel character; yours drawn from a photo or words', 'Avatar builder'],
    ['Introductions', 'A few introduction cards a day', 'None (pen-pal search)'],
    ['Stamps', 'Stamps painted fresh for each draw + 103 country stamps, stick them on letters', 'Per-country stamp collecting'],
  ],
  cmpLink: 'Read the full comparison',
  cmpNote: 'Based on public information as of September 2026. Slowly is a lovely app — try both and keep the one that fits.',
  faqTitle: 'Questions people ask',
  faqs: [
    { q: 'Is Lettie free?', a: `Yes. Writing, picking up letters and the sixteen base characters are free, and so are ${FACTS.translateFreePerDay} letter translations a day (unlimited with Lettie Plus). Holiday and passport stamps are free too. Gems are only for extras like stamp draws, country stamps, more envelopes or having your own character drawn.` },
    { q: 'How long does a letter take to arrive?', a: 'It comes from the distance between the two countries. One to two hours within a country, a few hours to a neighbouring one, close to a day for the other side of the world. You can watch the envelope on the globe while you wait.' },
    { q: 'Can I have a pen pal without speaking their language?', a: 'Yes. Every letter has a translate button that turns it into your language right where it is; tap again to see the original. With 70+ languages, you write in yours and they read in theirs.' },
    { q: 'How do I get to know someone without photos?', a: 'A profile is a pixel character, a few interests and the letters themselves. A selfie or a few words about your look can become a character in the same style (the photo isn’t kept). You learn how someone thinks before what they look like.' },
  ],
  blogTitle: 'Reading',
  blog: [
    ['lettie-vs-slowly', 'Lettie vs Slowly — two slow-letter apps, one real difference', 'Why the same “slow letter” idea leads to a different experience'],
    ['how-to-start-penpal', 'How to write a first letter that gets a reply', 'The structure that works'],
    ['language-exchange-tips', 'Language exchange through letters', 'Getting better even with the translate button on'],
  ],
  guideTitle: 'Guides',
  guides: [
    ['getting-started', 'Getting started'], ['writing-tips', 'Writing better letters'], ['cultural-exchange', 'Cultural exchange'],
    ['language-learning', 'Language learning'], ['building-friendship', 'Building friendships'], ['safety-privacy', 'Safety & privacy'],
  ],
  inEnglish: 'English',
  ctaTitle: 'One letter tonight',
  ctaSub: 'Someone on the other side of the world reads it tomorrow morning.',
  footer: { tag: 'Slow letters, faraway friends', privacy: 'Privacy Policy', terms: 'Terms of Service', dev: 'Developer: junhyeong kim', languages: 'Languages', letterMap: 'Letter map', penpalApp: 'Pen pal app' },
};
