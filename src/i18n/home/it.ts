import { FACTS } from '@/data/facts';
import { COMMUNITY } from '@/data/letterMap';

import type { HomeCopy } from '../home';

export const it: HomeCopy = {
  nav: { how: 'Come funziona', features: 'Novità 2.0', compare: 'vs Slowly', blog: 'Blog', guide: 'Guide', faq: 'FAQ', download: 'Scarica' },
  eyebrow: 'LETTIE 2.0  ·  LETTERE LENTE',
  h1a: 'La lettera che scrivi oggi',
  h1b: 'arriva domani',
  sub: 'La tua lettera vola davvero sopra un mappamondo. Impiega il tempo della distanza e il tuo corrispondente la legge nella sua lingua. Un personaggio al posto della foto, una lettera al posto della chat: amici di penna in tutto il mondo.',
  free: 'Gratis · iOS · Android',
  videoLabel: 'Video di presentazione di Lettie 2.0',
  stats: [
    [FACTS.languagesRounded, 'lingue, tradotte con un tocco'],
    [String(COMMUNITY.countries), 'paesi di amici di penna'],
    ['1–24 h', 'di consegna, in base alla distanza'],
  ],
  howTitle: 'Come funziona',
  howSub: 'Bastano quattro schermate. Sono tutte dall’app vera.',
  how: [
    { t: 'Lancia una lettera nel cielo', d: 'Una busta si alza dal mappamondo e vola per il tempo della distanza reale fino all’altra città. Mentre aspetti, vedi sul mappamondo dov’è arrivata.', alt: 'Una lettera che vola sopra il mappamondo' },
    { t: 'Raccogli la lettera di uno sconosciuto', d: 'Le lettere lanciate senza destinatario galleggiano come buste. Apri quella che ti incuriosisce, leggila, rispondi: inizia una corrispondenza a due.', alt: 'Schermata Scopri con buste che galleggiano' },
    { t: 'Traduci con un tocco', d: 'Loro scrivono nella loro lingua, tu leggi nella tua. Oltre 70 lingue, con il testo tradotto proprio lì dov’è.', alt: 'Lettura di una lettera con il pulsante traduci' },
    { t: 'Colleziona un francobollo da ogni paese', d: 'I paesi con cui scambi lettere si colorano sul mappamondo, e il francobollo di un paese entra nel tuo passaporto Lettie dopo almeno 5 lettere in tutto, almeno 2 tue e 2 loro. Pesca un francobollo e verrà dipinto apposta per te, oppure scegline uno tra i 103 francobolli dei paesi nel negozio.', alt: 'Ufficio postale: album di francobolli e mappamondo' },
  ],
  newTitle: 'Novità della 2.0',
  newSub: 'Abbiamo rifatto tutta l’app tenendo una sola regola: una lettera deve metterci tempo.',
  news: [
    ['Consegna in base alla distanza', 'L’arrivo si calcola sulla distanza reale tra due città. Un’ora o due nello stesso paese, circa un giorno per l’altra parte del mondo. Segui la tua lettera sul mappamondo mentre aspetti.'],
    ['Scopri: raccogliere lettere lanciate', 'Ogni giorno si avvicinano tre buste nuove. Il gratuito basta e avanza; con una pubblicità al giorno ne ricevi altre.'],
    ['Traduzione IA, oltre 70 lingue', 'Aprendo una lettera c’è un pulsante per tradurre che traduce il testo proprio lì dov’è, e con un altro tocco torni all’originale. Anche l’app parla oltre 70 lingue.'],
    ['Francobolli dipinti apposta per te', 'Ogni francobollo che peschi viene dipinto sul momento, così nessun altro ne avrà uno uguale. Nel negozio trovi i francobolli di 103 paesi da attaccare alle tue lettere.'],
    ['Un personaggio al posto della foto', 'Il profilo parte da un personaggio pixel. Sedici sono gratis, e da una foto o poche parole sul tuo aspetto disegniamo il tuo nello stesso stile. La foto non viene conservata.'],
    ['Le presentazioni del giorno, senza swipe', 'Poche carte di presentazione al giorno. Niente punteggi, niente scorrimento infinito. Se qualcuno ti incuriosisce, inizi con una lettera.'],
  ],
  cmpTitle: 'In cosa è diverso da Slowly?',
  cmpSub: 'Sono entrambe app per amici di penna in cui la lettera impiega il tempo della distanza. Si dividono su come inizia la prima lettera e su come la leggi.',
  cmpHead: ['', 'Lettie', 'Slowly'],
  cmpRows: [
    ['Prima lettera', 'Raccogli lettere lanciate da altri (Scopri)', 'Abbinamento per interessi · lettere aperte'],
    ['Traduzione', `Nell’app, un tocco, oltre 70 lingue. ${FACTS.translateFreePerDay} al giorno gratis, illimitate con Plus`, 'Per quanto ne sappiamo non è integrata (si usano traduttori esterni)'],
    ['Profilo', 'Personaggio pixel; il tuo da una foto o da parole', 'Editor di avatar'],
    ['Presentazioni', 'Poche carte al giorno', 'Nessuna (ricerca di corrispondenti)'],
    ['Francobolli', 'Francobolli dipinti sul momento a ogni pesca + 103 francobolli di paesi, da attaccare alle lettere', 'Collezione di francobolli per paese'],
  ],
  cmpLink: 'Leggi il confronto completo',
  cmpNote: 'In base a informazioni pubbliche a settembre 2026. Slowly è un’ottima app: provale entrambe e tieni quella che fa per te.',
  faqTitle: 'Domande frequenti',
  faqs: [
    { q: 'Lettie è gratis?', a: `Sì. Scrivere, raccogliere lettere e i sedici personaggi base sono gratis, come le ${FACTS.translateFreePerDay} traduzioni di lettere al giorno (illimitate con Lettie Plus). Le gemme servono solo per gli extra: pesca di francobolli, francobolli dei paesi o il disegno del tuo personaggio.` },
    { q: 'Quanto ci mette una lettera ad arrivare?', a: 'Si calcola sulla distanza reale tra due città. Da una a due ore nello stesso paese, qualche ora verso un paese vicino, quasi un giorno per l’altra parte del mondo. Mentre aspetti vedi la busta sul mappamondo.' },
    { q: 'Posso avere un amico di penna senza parlare la sua lingua?', a: 'Sì. Ogni lettera ha un pulsante per tradurre che traduce la lettera nella tua lingua proprio lì dov’è, e con un altro tocco vedi l’originale. Con oltre 70 lingue, tu scrivi nella tua e l’altro legge nella sua.' },
    { q: 'Come conosco qualcuno senza foto?', a: 'Un profilo è un personaggio pixel, qualche interesse e le lettere stesse. Da una foto o poche parole sul tuo aspetto disegniamo un personaggio nello stesso stile (la foto non viene conservata). Scopri come pensa una persona prima di sapere com’è fatta.' },
  ],
  blogTitle: 'Da leggere',
  blog: [
    ['lettie-vs-slowly', 'Lettie vs Slowly: due app di lettere lente, una differenza vera', 'Perché la stessa idea di «lettera lenta» porta a un’esperienza diversa'],
    ['how-to-start-penpal', 'Come scrivere una prima lettera che riceve risposta', 'La struttura che funziona'],
    ['language-exchange-tips', 'Scambio linguistico per lettera', 'Migliorare anche con il pulsante traduci acceso'],
  ],
  guideTitle: 'Guide',
  guides: [
    ['getting-started', 'Primi passi'], ['writing-tips', 'Scrivere lettere migliori'], ['cultural-exchange', 'Scambio culturale'],
    ['language-learning', 'Imparare le lingue'], ['building-friendship', 'Costruire amicizie'], ['safety-privacy', 'Sicurezza e privacy'],
  ],
  inEnglish: 'in inglese',
  ctaTitle: 'Una lettera stasera',
  ctaSub: 'Domani mattina qualcuno la legge dall’altra parte del mondo.',
  footer: { tag: 'Lettere lente, amici lontani', privacy: 'Informativa sulla privacy', terms: 'Termini di servizio', dev: 'Sviluppatore: junhyeong kim', languages: 'Lingue', letterMap: 'Mappa delle lettere', penpalApp: 'App di amici di penna' },
};
