import { FACTS } from '@/data/facts';
import { COMMUNITY } from '@/data/letterMap';

import type { HomeCopy } from '../home';

export const de: HomeCopy = {
  nav: { how: 'So funktioniert es', features: 'Neu in 2.0', compare: 'vs Slowly', blog: 'Blog', guide: 'Ratgeber', faq: 'FAQ', download: 'Herunterladen' },
  eyebrow: 'LETTIE 2.0  ·  LANGSAME BRIEFE',
  h1a: 'Der Brief, den du heute schreibst,',
  h1b: 'kommt morgen an',
  sub: 'Dein Brief fliegt wirklich über einen Globus. Er braucht so lange wie die Entfernung, und dein Brieffreund liest ihn in seiner Sprache. Ein Charakter statt Foto, ein Brief statt Chat: Brieffreunde auf der ganzen Welt.',
  free: 'Kostenlos · iOS · Android',
  videoLabel: 'Vorstellungsvideo zu Lettie 2.0',
  stats: [
    [FACTS.languagesRounded, 'Sprachen, übersetzt mit einem Tipp'],
    [String(COMMUNITY.countries), 'Länder mit Brieffreunden'],
    ['1–24 h', 'Zustellung, je nach Entfernung'],
  ],
  howTitle: 'So funktioniert es',
  howSub: 'Vier Bildschirme reichen. Alle stammen aus der echten App.',
  how: [
    { t: 'Schick einen Brief in den Himmel', d: 'Ein Umschlag hebt vom Globus ab und fliegt so lange, wie die echte Entfernung zur anderen Stadt braucht. Während du wartest, siehst du auf dem Globus, wo er gerade ist.', alt: 'Ein Brief fliegt über den Globus' },
    { t: 'Heb den Brief eines Fremden auf', d: 'Briefe ohne bestimmten Empfänger schweben als Umschläge vorbei. Öffne einen, der dich anspricht, lies ihn, antworte – und ein Briefwechsel zu zweit beginnt.', alt: 'Entdecken-Bildschirm mit schwebenden Umschlägen' },
    { t: 'Übersetze mit einem Tipp', d: 'Sie schreiben in ihrer Sprache, du liest in deiner. Über 70 Sprachen, übersetzt direkt an Ort und Stelle.', alt: 'Brief lesen mit Übersetzen-Knopf' },
    { t: 'Sammle aus jedem Land eine Briefmarke', d: 'Länder, mit denen du Briefe tauschst, werden auf dem Globus eingefärbt, und ihre Marke kommt in deinen Lettie-Pass, sobald du mit Leuten aus diesem Land mindestens 5 Briefe gewechselt hast, mindestens 2 von dir und 2 von ihnen. Zieh eine Marke und sie wird eigens für dich gemalt, oder wähle aus 103 Länder-Briefmarken im Markenshop.', alt: 'Postamt: Markenalbum und Globus' },
  ],
  newTitle: 'Neu in 2.0',
  newSub: 'Wir haben die ganze App neu gebaut und eine einzige Regel behalten: Ein Brief muss Zeit brauchen.',
  news: [
    ['Zustellzeit nach Entfernung', 'Die Ankunft wird aus der echten Entfernung zwischen zwei Städten berechnet. Ein bis zwei Stunden im eigenen Land, etwa ein Tag ans andere Ende der Welt. Verfolge deinen Brief auf dem Globus, während du wartest.'],
    ['Entdecken: losgelassene Briefe aufheben', 'Jeden Tag kommen drei neue Umschläge näher. Kostenlos reicht völlig; mit einer Werbung am Tag bekommst du mehr.'],
    ['KI-Übersetzung, über 70 Sprachen', 'Beim Öffnen eines Briefs gibt es einen Übersetzen-Knopf: Ein Tipp übersetzt den Text direkt an Ort und Stelle, ein weiterer bringt das Original zurück. Die App selbst spricht ebenfalls über 70 Sprachen.'],
    ['Nur für dich gemalte Briefmarken', 'Jede Marke, die du ziehst, wird frisch gemalt – so hat niemand sonst dieselbe. Im Markenshop gibt es Briefmarken aus 103 Ländern zum Aufkleben auf deine Briefe.'],
    ['Ein Charakter statt Foto', 'Das Profil beginnt als Pixel-Charakter. Sechzehn sind kostenlos, und aus einem Foto oder ein paar Worten über dein Aussehen zeichnen wir deinen im selben Stil. Das Foto wird nicht gespeichert.'],
    ['Vorstellungen des Tages, ohne Wischen', 'Ein paar Vorstellungskarten am Tag. Keine Punkte, kein endloses Wischen. Klingt jemand interessant, fängst du mit einem Brief an.'],
  ],
  cmpTitle: 'Was unterscheidet Lettie von Slowly?',
  cmpSub: 'Beide sind Brieffreund-Apps, in denen ein Brief so lange braucht wie die Entfernung. Der Unterschied liegt darin, wie der erste Brief beginnt und wie du ihn liest.',
  cmpHead: ['', 'Lettie', 'Slowly'],
  cmpRows: [
    ['Erster Brief', 'Du hebst Briefe auf, die andere losgelassen haben (Entdecken)', 'Interessen-Matching · offene Briefe'],
    ['Übersetzung', `In der App, ein Tipp, über 70 Sprachen. ${FACTS.translateFreePerDay} am Tag kostenlos, unbegrenzt mit Plus`, 'Soweit wir wissen nicht integriert (man nutzt externe Übersetzer)'],
    ['Profil', 'Pixel-Charakter; deiner aus Foto oder Worten', 'Avatar-Baukasten'],
    ['Vorstellungen', 'Ein paar Karten am Tag', 'Keine (Brieffreund-Suche)'],
    ['Briefmarken', 'Frisch gemalte Briefmarken bei jedem Ziehen + 103 Länder-Briefmarken, kleb sie auf deine Briefe', 'Markensammlung pro Land'],
  ],
  cmpLink: 'Den ganzen Vergleich lesen',
  cmpNote: 'Nach öffentlichen Informationen, Stand September 2026. Slowly ist eine schöne App – probier beide und behalte die, die passt.',
  faqTitle: 'Häufige Fragen',
  faqs: [
    { q: 'Ist Lettie kostenlos?', a: `Ja. Schreiben, Briefe aufheben und die sechzehn Basis-Charaktere sind kostenlos, ebenso ${FACTS.translateFreePerDay} Briefübersetzungen am Tag (unbegrenzt mit Lettie Plus). Edelsteine braucht man nur für Extras wie Markenziehungen, Länder-Marken oder das Zeichnen deines eigenen Charakters.` },
    { q: 'Wie lange braucht ein Brief?', a: 'Die Zeit wird aus der echten Entfernung zwischen zwei Städten berechnet. Ein bis zwei Stunden im eigenen Land, ein paar Stunden ins Nachbarland, fast ein Tag ans andere Ende der Welt. Während du wartest, siehst du den Umschlag auf dem Globus.' },
    { q: 'Geht ein Brieffreund auch ohne dessen Sprache?', a: 'Ja. Jeder Brief hat einen Übersetzen-Knopf, der den Brief direkt an Ort und Stelle in deine Sprache übersetzt; ein zweiter Tipp zeigt das Original. Mit über 70 Sprachen schreibst du in deiner und der andere liest in seiner.' },
    { q: 'Wie lerne ich jemanden ohne Fotos kennen?', a: 'Ein Profil besteht aus einem Pixel-Charakter, ein paar Interessen und den Briefen selbst. Aus einem Foto oder ein paar Worten über dein Aussehen zeichnen wir einen Charakter im selben Stil (das Foto wird nicht gespeichert). Du erfährst, wie jemand denkt, bevor du weißt, wie er aussieht.' },
  ],
  blogTitle: 'Zum Lesen',
  blog: [
    ['lettie-vs-slowly', 'Lettie vs Slowly: zwei Apps für langsame Briefe, ein echter Unterschied', 'Warum dieselbe Idee vom „langsamen Brief“ zu einer anderen Erfahrung führt'],
    ['how-to-start-penpal', 'So schreibst du einen ersten Brief, der beantwortet wird', 'Die Struktur, die funktioniert'],
    ['language-exchange-tips', 'Sprachaustausch per Brief', 'Besser werden, auch mit eingeschaltetem Übersetzen-Knopf'],
  ],
  guideTitle: 'Ratgeber',
  guides: [
    ['getting-started', 'Erste Schritte'], ['writing-tips', 'Bessere Briefe schreiben'], ['cultural-exchange', 'Kulturaustausch'],
    ['language-learning', 'Sprachen lernen'], ['building-friendship', 'Freundschaften aufbauen'], ['safety-privacy', 'Sicherheit und Datenschutz'],
  ],
  inEnglish: 'auf Englisch',
  ctaTitle: 'Heute Abend ein Brief',
  ctaSub: 'Morgen früh liest ihn jemand am anderen Ende der Welt.',
  footer: { tag: 'Langsame Briefe, ferne Freunde', privacy: 'Datenschutz', terms: 'Nutzungsbedingungen', dev: 'Entwickler: junhyeong kim', languages: 'Sprachen', letterMap: 'Briefkarte', penpalApp: 'Brieffreund-App' },
};
