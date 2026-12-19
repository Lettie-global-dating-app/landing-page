import { FACTS } from '@/data/facts';
import { COMMUNITY } from '@/data/letterMap';

import type { HomeCopy } from '../home';

export const pt: HomeCopy = {
  nav: { how: 'Como funciona', features: 'Novidades 2.0', compare: 'vs Slowly', blog: 'Blog', guide: 'Guias', faq: 'Perguntas', download: 'Baixar' },
  eyebrow: 'LETTIE 2.0  ·  CARTAS LENTAS',
  h1a: 'A carta que você escreve hoje',
  h1b: 'chega amanhã',
  sub: 'Sua carta voa de verdade sobre um globo. Ela leva o tempo da distância, e seu correspondente lê no idioma dele. Um personagem em vez de foto, uma carta em vez de chat: amigos por correspondência no mundo inteiro.',
  free: 'Grátis · iOS · Android',
  videoLabel: 'Vídeo de apresentação do Lettie 2.0',
  stats: [
    [FACTS.languagesRounded, 'idiomas, tradução em um toque'],
    [String(COMMUNITY.countries), 'países com correspondentes'],
    ['1–24 h', 'de entrega, pela distância'],
  ],
  howTitle: 'É assim que funciona',
  howSub: 'Quatro telas bastam. Todas são o app de verdade.',
  how: [
    { t: 'Solte uma carta no céu', d: 'Um envelope sobe do globo e voa pelo tempo da distância real até a outra cidade. Enquanto espera, você vê no globo por onde ele está.', alt: 'Uma carta voando sobre o globo' },
    { t: 'Pegue a carta de um desconhecido', d: 'Cartas soltas sem destinatário flutuam como envelopes. Abra o que chamar sua atenção, leia, responda, e começa uma correspondência a dois.', alt: 'Tela Descobrir com envelopes flutuando' },
    { t: 'Traduza com um toque', d: 'Eles escrevem no idioma deles, você lê no seu. Mais de 70 idiomas, e o texto é traduzido ali mesmo, onde está.', alt: 'Leitura de uma carta com o botão de traduzir' },
    { t: 'Colecione um selo de cada país', d: 'Os países com que você troca cartas ficam pintados no globo, e o selo de um país entra no seu passaporte Lettie depois de pelo menos 5 cartas no total, ao menos 2 suas e 2 deles. Sorteie um selo e ele é pintado só para você, ou escolha entre 103 selos de países na loja de selos.', alt: 'Correio: álbum de selos e globo' },
  ],
  newTitle: 'O que há de novo na 2.0',
  newSub: 'Refizemos o app inteiro e mantivemos uma única regra: uma carta precisa levar tempo.',
  news: [
    ['Entrega pela distância', 'A chegada é calculada pela distância real entre duas cidades. Uma ou duas horas dentro do país, quase um dia até o outro lado do mundo. Acompanhe sua carta no globo enquanto espera.'],
    ['Descobrir: pegar cartas soltas', 'Todo dia, três envelopes novos se aproximam. O gratuito já é bastante; com um anúncio por dia você recebe mais.'],
    ['Tradução por IA, mais de 70 idiomas', 'Ao abrir uma carta há um botão de traduzir que traduz o texto ali mesmo, e com outro toque você volta ao original. O app também fala mais de 70 idiomas.'],
    ['Selos pintados só para você', 'Cada selo que você sorteia é pintado na hora, então ninguém mais tem um igual. A loja de selos tem selos de 103 países para colar nas suas cartas.'],
    ['Um personagem em vez de foto', 'O perfil começa como um personagem em pixel. Dezesseis são grátis, e com uma foto ou algumas palavras sobre sua aparência desenhamos o seu no mesmo estilo. A foto não fica guardada.'],
    ['Apresentações do dia, sem deslizar', 'Poucos cartões de apresentação por dia. Sem notas nem deslizar sem fim. Se alguém parecer interessante, você começa com uma carta.'],
  ],
  cmpTitle: 'Qual é a diferença para o Slowly?',
  cmpSub: 'Os dois são apps de correspondência em que a carta leva o tempo da distância. A diferença está em como a primeira carta começa e em como você a lê.',
  cmpHead: ['', 'Lettie', 'Slowly'],
  cmpRows: [
    ['Primeira carta', 'Você pega cartas que outros soltaram (Descobrir)', 'Combinação por interesses · cartas abertas'],
    ['Tradução', `Dentro do app, um toque, mais de 70 idiomas. ${FACTS.translateFreePerDay} grátis por dia, ilimitadas com Plus`, 'Até onde sabemos, não é integrada (usam-se tradutores externos)'],
    ['Perfil', 'Personagem em pixel; o seu a partir de foto ou palavras', 'Montador de avatar'],
    ['Apresentações', 'Poucos cartões por dia', 'Não há (busca de correspondentes)'],
    ['Selos', 'Selos pintados na hora a cada sorteio + 103 selos de países para colar nas cartas', 'Coleção de selos por país'],
  ],
  cmpLink: 'Ler a comparação completa',
  cmpNote: 'Com base em informações públicas de setembro de 2026. O Slowly é um ótimo app: experimente os dois e fique com o que combinar com você.',
  faqTitle: 'Perguntas frequentes',
  faqs: [
    { q: 'O Lettie é grátis?', a: `Sim. Escrever, pegar cartas e os dezesseis personagens básicos são grátis, assim como ${FACTS.translateFreePerDay} traduções de cartas por dia (ilimitadas com Lettie Plus). As gemas servem só para extras, como sorteio de selos, selos de países ou o desenho do seu próprio personagem.` },
    { q: 'Quanto tempo uma carta leva para chegar?', a: 'É calculado pela distância real entre duas cidades. De uma a duas horas dentro do país, algumas horas até um país vizinho e quase um dia até o outro lado do mundo. Enquanto espera, você vê o envelope no globo.' },
    { q: 'Dá para ter um correspondente sem falar o idioma dele?', a: 'Dá. Toda carta tem um botão de traduzir que traduz a carta para o seu idioma ali mesmo, e com outro toque você vê o original. Com mais de 70 idiomas, você escreve no seu e a outra pessoa lê no dela.' },
    { q: 'Como conhecer alguém sem fotos?', a: 'O perfil é um personagem em pixel, alguns interesses e as próprias cartas. Com uma foto ou algumas palavras sobre sua aparência, desenhamos um personagem no mesmo estilo (a foto não fica guardada). Você descobre como a pessoa pensa antes de saber como ela é.' },
  ],
  blogTitle: 'Para ler',
  blog: [
    ['lettie-vs-slowly', 'Lettie vs Slowly: dois apps de cartas lentas, uma diferença real', 'Por que a mesma ideia de “carta lenta” leva a experiências diferentes'],
    ['how-to-start-penpal', 'Como escrever uma primeira carta que receba resposta', 'A estrutura que funciona'],
    ['language-exchange-tips', 'Intercâmbio de idiomas por carta', 'Melhorar mesmo com o botão de traduzir ligado'],
  ],
  guideTitle: 'Guias',
  guides: [
    ['getting-started', 'Primeiros passos'], ['writing-tips', 'Escrever cartas melhores'], ['cultural-exchange', 'Intercâmbio cultural'],
    ['language-learning', 'Aprender idiomas'], ['building-friendship', 'Construir amizades'], ['safety-privacy', 'Segurança e privacidade'],
  ],
  inEnglish: 'em inglês',
  ctaTitle: 'Uma carta hoje à noite',
  ctaSub: 'Amanhã de manhã alguém a lê do outro lado do mundo.',
  footer: { tag: 'Cartas lentas, amigos distantes', privacy: 'Política de privacidade', terms: 'Termos de serviço', dev: 'Desenvolvedor: junhyeong kim', languages: 'Idiomas', letterMap: 'Mapa de cartas', penpalApp: 'App de correspondentes' },
};
