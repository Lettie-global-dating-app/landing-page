import { FACTS } from '@/data/facts';
import { COMMUNITY } from '@/data/letterMap';

import type { HomeCopy } from '../home';

export const es: HomeCopy = {
  nav: { how: 'Cómo funciona', features: 'Novedades 2.0', compare: 'vs Slowly', blog: 'Blog', guide: 'Guías', faq: 'Preguntas', download: 'Descargar' },
  eyebrow: 'LETTIE 2.0  ·  CARTAS LENTAS',
  h1a: 'La carta que escribes hoy',
  h1b: 'llega mañana',
  sub: 'Tu carta vuela de verdad sobre un globo terráqueo. Tarda lo que marca la distancia y tu amigo por correspondencia la lee en su idioma. Un personaje en lugar de una foto, una carta en lugar de un chat: amigos por carta en todo el mundo.',
  free: 'Gratis · iOS · Android',
  videoLabel: 'Vídeo de presentación de Lettie 2.0',
  stats: [
    [FACTS.languagesRounded, 'idiomas, traducción con un toque'],
    [String(COMMUNITY.countries), 'países con amigos por carta'],
    ['1–24 h', 'de entrega según la distancia'],
  ],
  howTitle: 'Así funciona',
  howSub: 'Con cuatro pantallas basta. Todas son la app real.',
  how: [
    { t: 'Lanza una carta al cielo', d: 'Un sobre despega del globo y vuela durante el tiempo que marca la distancia real hasta la otra ciudad. Mientras esperas, ves en el globo por dónde va.', alt: 'Una carta volando sobre el globo' },
    { t: 'Recoge la carta de un desconocido', d: 'Las cartas lanzadas sin destinatario flotan como sobres. Abre el que te llame, léelo, responde, y empieza una correspondencia entre dos.', alt: 'Pantalla Descubrir con sobres flotando' },
    { t: 'Traduce con un toque', d: 'Ellos escriben en su idioma y tú lees en el tuyo. Más de 70 idiomas, y el texto se traduce justo donde está.', alt: 'Lectura de una carta con el botón de traducir' },
    { t: 'Colecciona un sello de cada país', d: 'Los países con los que intercambias cartas se pintan en el globo, y el sello de un país entra en tu pasaporte Lettie tras al menos 5 cartas en total, 2 como mínimo tuyas y 2 suyas. Dibuja un sello y se pintará solo para ti, o elige entre los 103 sellos de países en la tienda de sellos.', alt: 'Oficina de correos: álbum de sellos y globo' },
  ],
  newTitle: 'Novedades de la 2.0',
  newSub: 'Rehicimos la app entera y dejamos una sola regla: una carta tiene que tardar.',
  news: [
    ['Entrega según la distancia', 'La llegada se calcula con la distancia real entre dos ciudades. Una o dos horas dentro del país, cerca de un día hasta el otro lado del mundo. Sigue tu carta en el globo mientras esperas.'],
    ['Descubrir: recoger cartas lanzadas', 'Cada día se acercan tres sobres nuevos. Gratis es más que suficiente; con un anuncio al día recibes más.'],
    ['Traducción con IA, más de 70 idiomas', 'Al abrir una carta hay un botón de traducir que traduce el texto justo donde está, y con otro toque vuelve al original. La app también habla más de 70 idiomas.'],
    ['Sellos pintados solo para ti', 'Cada sello que dibujas se pinta al momento, por lo que nadie más tendrá el mismo. La tienda de sellos tiene sellos de 103 países para pegar en tus cartas.'],
    ['Un personaje en lugar de una foto', 'El perfil empieza como un personaje pixelado. Dieciséis son gratis, y con una foto o unas palabras sobre tu aspecto dibujamos el tuyo con el mismo estilo. No guardamos la foto.'],
    ['Presentaciones del día, sin deslizar', 'Unas pocas tarjetas de presentación al día. Sin puntuaciones ni deslizar sin fin. Si alguien te interesa, empiezas con una carta.'],
  ],
  cmpTitle: '¿En qué se diferencia de Slowly?',
  cmpSub: 'Las dos son apps de amigos por correspondencia en las que la carta tarda lo que marca la distancia. Se separan en cómo empieza la primera carta y cómo la lees.',
  cmpHead: ['', 'Lettie', 'Slowly'],
  cmpRows: [
    ['Primera carta', 'Recoges cartas que otros lanzaron (Descubrir)', 'Emparejar por intereses · cartas abiertas'],
    ['Traducción', `Dentro de la app, un toque, más de 70 idiomas. ${FACTS.translateFreePerDay} gratis al día, ilimitadas con Plus`, 'Que sepamos, no viene integrada (se usan traductores externos)'],
    ['Perfil', 'Personaje pixelado; el tuyo desde una foto o palabras', 'Creador de avatares'],
    ['Presentaciones', 'Unas pocas tarjetas al día', 'No hay (búsqueda de amigos)'],
    ['Sellos', 'Sellos pintados al momento al dibujarlos + 103 sellos de países, para pegar en tus cartas', 'Colección de sellos por país'],
  ],
  cmpLink: 'Leer la comparación completa',
  cmpNote: 'Basado en información pública a septiembre de 2026. Slowly es una app estupenda: prueba las dos y quédate con la que te encaje.',
  faqTitle: 'Preguntas frecuentes',
  faqs: [
    { q: '¿Lettie es gratis?', a: `Sí. Escribir, recoger cartas y los dieciséis personajes básicos son gratis, y también ${FACTS.translateFreePerDay} traducciones de cartas al día (ilimitadas con Lettie Plus). Las gemas solo sirven para extras como sacar sellos, sellos de países, más sobres o dibujar tu propio personaje.` },
    { q: '¿Cuánto tarda en llegar una carta?', a: 'Se calcula con la distancia real entre dos ciudades. De una a dos horas dentro del país, unas horas hasta un país vecino y casi un día hasta el otro lado del mundo. Mientras esperas puedes ver el sobre en el globo.' },
    { q: '¿Puedo tener un amigo por carta sin hablar su idioma?', a: 'Sí. Cada carta tiene un botón de traducir que traduce la carta a tu idioma justo donde está, y con otro toque ves el original. Con más de 70 idiomas, tú escribes en el tuyo y la otra persona lee en el suyo.' },
    { q: '¿Cómo conozco a alguien sin fotos?', a: 'El perfil es un personaje pixelado, unos intereses y las propias cartas. Con una foto o unas palabras sobre tu aspecto dibujamos un personaje con el mismo estilo (no guardamos la foto). Sabes cómo piensa alguien antes de saber cómo es.' },
  ],
  blogTitle: 'Para leer',
  blog: [
    ['lettie-vs-slowly', 'Lettie vs Slowly: dos apps de cartas lentas, una diferencia real', 'Por qué la misma idea de «carta lenta» lleva a experiencias distintas'],
    ['how-to-start-penpal', 'Cómo escribir una primera carta que reciba respuesta', 'La estructura que funciona'],
    ['language-exchange-tips', 'Intercambio de idiomas por carta', 'Mejorar incluso con el botón de traducir activado'],
  ],
  guideTitle: 'Guías',
  guides: [
    ['getting-started', 'Primeros pasos'], ['writing-tips', 'Escribir mejores cartas'], ['cultural-exchange', 'Intercambio cultural'],
    ['language-learning', 'Aprender idiomas'], ['building-friendship', 'Construir amistades'], ['safety-privacy', 'Seguridad y privacidad'],
  ],
  inEnglish: 'en inglés',
  ctaTitle: 'Una carta esta noche',
  ctaSub: 'Mañana por la mañana alguien la lee al otro lado del mundo.',
  footer: { tag: 'Cartas lentas, amigos lejanos', privacy: 'Política de privacidad', terms: 'Términos del servicio', dev: 'Desarrollador: junhyeong kim', languages: 'Idiomas', letterMap: 'Mapa de cartas', penpalApp: 'App de amigos por carta' },
};
