import { FACTS } from '@/data/facts';
import { COMMUNITY } from '@/data/letterMap';

import type { HomeCopy } from '../home';

export const pl: HomeCopy = {
  nav: { how: 'Jak to działa', features: 'Nowości w 2.0', compare: 'vs Slowly', blog: 'Blog', guide: 'Poradniki', faq: 'FAQ', download: 'Pobierz' },
  eyebrow: 'LETTIE 2.0  ·  POWOLNE LISTY',
  h1a: 'List, który piszesz dziś,',
  h1b: 'dotrze jutro',
  sub: 'Twój list naprawdę leci nad globusem. Trwa to tyle, ile wynosi odległość, a twój korespondent czyta go w swoim języku. Postać zamiast zdjęcia, list zamiast czatu — przyjaciele korespondencyjni z całego świata.',
  free: 'Bezpłatnie · iOS · Android',
  videoLabel: 'Film wprowadzający do Lettie 2.0',
  stats: [
    [FACTS.languagesRounded, 'języków, tłumaczenie jednym dotknięciem'],
    [String(COMMUNITY.countries), 'krajów z korespondentami'],
    ['1–24 godz.', 'dostawa zależna od odległości'],
  ],
  howTitle: 'Jak to działa',
  howSub: 'Wystarczą cztery ekrany. Wszystkie pochodzą z prawdziwej aplikacji.',
  how: [
    { t: 'Wypuść list w niebo', d: 'Koperta odrywa się od globusa i leci tyle, ile trwa rzeczywista odległość do innego miasta. Czekając, możesz obserwować na globusie, gdzie właśnie jest.', alt: 'List lecący nad globusem' },
    { t: 'Podnieś list od nieznajomego', d: 'Listy wypuszczone bez konkretnego adresata unoszą się jako koperty. Otwórz ten, który cię zainteresuje, przeczytaj, odpowiedz — i zaczyna się korespondencja dla dwojga.', alt: 'Ekran Odkryj z unoszącymi się kopertami' },
    { t: 'Tłumacz jednym dotknięciem', d: 'Druga osoba pisze w swoim języku, ty czytasz w swoim. Ponad 70 języków, tekst tłumaczy się w tym samym miejscu.', alt: 'Czytanie listu z przyciskiem tłumaczenia' },
    { t: 'Zbieraj znaczek z każdego kraju', d: 'Kraje, z którymi wymieniasz listy, zabarwiają się na globusie, a znaczek kraju trafia do Twojego paszportu Lettie po co najmniej 5 listach łącznie, w tym co najmniej 2 od Ciebie i 2 od nich. Wylosuj znaczek, który zostanie namalowany specjalnie dla Ciebie, albo wybierz spośród 103 znaczków krajowych w sklepie ze znaczkami.', alt: 'Urząd pocztowy — album znaczków i globus' },
  ],
  newTitle: 'Nowości w 2.0',
  newSub: 'Przebudowaliśmy całą aplikację i zostawiliśmy jedną zasadę: list musi zająć czas.',
  news: [
    ['Czas dostawy zależny od odległości', 'Czas przybycia wynika z odległości między dwoma krajami. Godzina lub dwie w obrębie kraju, blisko doby na drugi koniec świata. Czekając, śledź swój list na globusie.'],
    ['Odkryj — podnoszenie wypuszczonych listów', 'Raz dziennie przybliżają się trzy nowe koperty. Darmowe w pełni wystarczają; obejrzyj jedną reklamę dziennie, by dostać więcej.'],
    ['Tłumaczenie AI, ponad 70 języków', 'Otwierasz list i masz przycisk tłumaczenia, który tłumaczy tekst w tym samym miejscu, a kolejne dotknięcie przywraca oryginał. Sama aplikacja również działa w ponad 70 językach.'],
    ['Znaczki malowane specjalnie dla Ciebie', 'Każdy wylosowany znaczek jest malowany na nowo, więc nikt inny nie będzie miał takiego samego. W sklepie ze znaczkami znajdziesz znaczki ze 103 krajów, które możesz przykleić na swoje listy.'],
    ['Postać zamiast zdjęcia', 'Profil zaczyna się jako pikselowa postać. Szesnaście jest bezpłatnych, a z selfie lub kilku słów o twoim wyglądzie narysujemy twoją w tym samym stylu. Zdjęcie nie jest zachowywane.'],
    ['Dzisiejsze przedstawienia — bez przesuwania', 'Kilka kart przedstawień dziennie. Bez punktów, bez bezkońcowego przesuwania. Jeśli ktoś zainteresuje cię, zaczynasz od jednego listu.'],
  ],
  cmpTitle: 'Czym to się różni od Slowly?',
  cmpSub: 'Obie aplikacje są dla przyjaciół korespondencyjnych, w których list trwa tyle, ile odległość. Różnica jest w tym, jak zaczyna się pierwszy list i jak go czytasz.',
  cmpHead: ['', 'Lettie', 'Slowly'],
  cmpRows: [
    ['Pierwszy list', 'Podnosisz listy wypuszczone przez innych (Odkryj)', 'Dopasowanie według zainteresowań · listy otwarte'],
    ['Tłumaczenie', `W aplikacji, jednym dotknięciem, ponad 70 języków. ${FACTS.translateFreePerDay} dziennie bezpłatnie, bez limitu z Plus`, 'O ile wiemy, nie jest wbudowane (używa się zewnętrznych tłumaczy)'],
    ['Profil', 'Pikselowa postać; twoja ze zdjęcia lub opisu', 'Kreator awatara'],
    ['Przedstawienia', 'Kilka kart przedstawień dziennie', 'Brak (szukanie korespondentów)'],
    ['Znaczki', 'Znaczki malowane na nowo przy każdym losowaniu + 103 znaczki krajowe do przyklejenia na listy', 'Kolekcja znaczków według kraju'],
  ],
  cmpLink: 'Przeczytaj pełne porównanie',
  cmpNote: 'Na podstawie informacji publicznych z września 2026. Slowly to świetna aplikacja — wypróbuj obie i zostań przy tej, która ci pasuje.',
  faqTitle: 'Najczęstsze pytania',
  faqs: [
    { q: 'Czy Lettie jest bezpłatne?', a: `Tak. Pisanie, podnoszenie listów i szesnaście podstawowych postaci są bezpłatne, tak samo jak ${FACTS.translateFreePerDay} tłumaczenia listów dziennie (bez limitu z Lettie Plus). Klejnoty są tylko do dodatków, takich jak losowanie znaczków, znaczki krajów czy narysowanie własnej postaci.` },
    { q: 'Jak długo list dociera?', a: 'Zależy to od odległości między dwoma krajami. Od jednej do dwóch godzin w obrębie kraju, kilka godzin do sąsiedniego, blisko doby na drugi koniec świata. Czekając, możesz śledzić kopertę na globusie.' },
    { q: 'Czy mogę mieć korespondenta, nie znając jego języka?', a: 'Tak. Każdy list ma przycisk tłumaczenia, który tłumaczy list na twój język w tym samym miejscu, a kolejne dotknięcie pokazuje oryginał. Dzięki ponad 70 językom piszesz w swoim, a druga osoba czyta w swoim.' },
    { q: 'Jak poznać kogoś bez zdjęć?', a: 'Profil to pikselowa postać, kilka zainteresowań i same listy. Z selfie lub kilku słów o twoim wyglądzie może powstać postać w tym samym stylu (zdjęcie nie jest zachowywane). Poznajesz sposób myślenia drugiej osoby, zanim poznasz jej wygląd.' },
  ],
  blogTitle: 'Do czytania',
  blog: [
    ['lettie-vs-slowly', 'Lettie vs Slowly — dwie aplikacje wolnych listów, jedna prawdziwa różnica', 'Dlaczego ten sam pomysł „wolnego listu” daje inne doświadczenie'],
    ['how-to-start-penpal', 'Jak napisać pierwszy list, na który przyjdzie odpowiedź', 'Struktura, która działa'],
    ['language-exchange-tips', 'Wymiana językowa przez listy', 'Jak się rozwijać nawet z włączonym przyciskiem tłumaczenia'],
  ],
  guideTitle: 'Poradniki',
  guides: [
    ['getting-started', 'Pierwsze kroki'], ['writing-tips', 'Pisanie lepszych listów'], ['cultural-exchange', 'Wymiana kulturowa'],
    ['language-learning', 'Nauka języków'], ['building-friendship', 'Budowanie przyjaźni'], ['safety-privacy', 'Bezpieczeństwo i prywatność'],
  ],
  inEnglish: 'po angielsku',
  ctaTitle: 'Jeden list dziś wieczorem',
  ctaSub: 'Jutro rano przeczyta go ktoś na drugim końcu świata.',
  footer: { tag: 'Wolne listy, odlegli przyjaciele', privacy: 'Polityka prywatności', terms: 'Warunki korzystania', dev: 'Twórca: junhyeong kim', languages: 'Języki', letterMap: 'Mapa listów', penpalApp: 'Aplikacja dla korespondentów' },
};
