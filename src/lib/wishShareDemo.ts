/**
 * 소원 트리 웹 견본 (개발·검토용). 운영에서는 LETTIE_SHARE_DEMO=1 일 때만 쓰인다(letterShare.demoEnabled).
 * 서버 공개 API(/api/v2/public/wishes/tree) 와 똑같은 모양 — 서버가 배포되기 전에도 화면을 볼 수 있게.
 */
import type { PublicTree, PublicWish, WishTranslation } from './wishShare';

const W = (
  token: string,
  kind: 'WISH' | 'WORRY',
  lang: string,
  countryCode: string,
  nickname: string,
  content: string,
  ornament: number,
  ornamentColor: number,
  characterKey = 'lettie_f1',
): PublicWish => ({
  token,
  kind,
  content,
  lang,
  ornament,
  ornamentColor,
  countryCode,
  nickname,
  characterKey,
  avatarBg: null,
  characterImageUrl: null,
  createdAt: '2026-12-19T12:00:00',
});

const named: PublicWish[] = [
  W('demo', 'WISH', 'ko', 'KR', '민지', '친구랑 화해하고 싶어요. 먼저 말 걸 용기가 생기게 해 주세요. 그리고 내년에도 레티에서 만난 친구들이랑 계속 편지하기!', 6, 0, 'lettie_f3'),
  W('demo-worry', 'WORRY', 'en', 'US', 'Emma', "I just moved to a new school and I haven't made a real friend yet. Lunch is the hardest part. Any tips?", 7, 2, 'lettie_f6'),
  W('demo-ja', 'WISH', 'ja', 'JP', 'ユイ', '来年こそ試験に合格したい！それから韓国に遊びに行きたいです。', 1, 1, 'lettie_f2'),
  W('demoBR00001', 'WISH', 'pt', 'BR', 'Lucas', 'Quero que minha avó fique boa. Este Natal quero passar com ela.', 0, 1, 'lettie_m2'),
  W('demoPH00001', 'WISH', 'en', 'PH', 'Angel', 'That my whole family ends the year safe. It is 30°C here right now!', 4, 0, 'lettie_f4'),
  W('demoDE00001', 'WISH', 'de', 'DE', 'Ilayda', 'Ich möchte einmal einen Brief auf Koreanisch schreiben.', 10, 3, 'lettie_f5'),
  W('demoIN00001', 'WISH', 'en', 'IN', 'Aarav', 'I hope my drawings get shown in a gallery someday.', 11, 4, 'lettie_m3'),
  W('demoMX00001', 'WISH', 'es', 'MX', 'Sofía', 'Que mi mamá tenga más días para sonreír.', 2, 0, 'lettie_f7'),
  W('demoTH00001', 'WISH', 'th', 'TH', 'Ploy', 'สอบติดมหาวิทยาลัย! แล้วก็อยากเลี้ยงแมว', 5, 6, 'lettie_f8'),
  W('demoFR00001', 'WISH', 'fr', 'FR', 'Léa', 'Voir Séoul sous la neige, en vrai.', 3, 0, 'lettie_f1'),
  W('demoVN00001', 'WORRY', 'vi', 'VN', 'Linh', 'Công việc của bố dạo này không ổn. Mình lo lắm.', 9, 5, 'lettie_f2'),
  W('demoID00001', 'WISH', 'id', 'ID', 'Putri', 'Semoga tahun depan aku bisa ketemu sahabat pena-ku langsung.', 8, 7, 'lettie_f3'),
  W('demoKR00002', 'WORRY', 'ko', 'KR', '하늘', '고3이 되는 게 무서워요. 다들 어떻게 버텼어요?', 0, 2, 'lettie_m1'),
  W('demoES00001', 'WISH', 'es', 'ES', 'Pablo', 'Aprender coreano lo suficiente para ver un drama sin subtítulos.', 6, 3, 'lettie_m4'),
  W('demoTR00001', 'WISH', 'tr', 'TR', 'Elif', 'Yeni yılda daha cesur olmak istiyorum.', 1, 4, 'lettie_f4'),
  W('demoCN00001', 'WISH', 'zh', 'TW', '小雨', '希望明年可以去看極光。', 5, 2, 'lettie_f5'),
  W('demoUS00002', 'WORRY', 'en', 'US', 'Noah', "My parents argue a lot lately. I don't know what to do on holidays.", 2, 6, 'lettie_m5'),
  W('demoKR00003', 'WISH', 'ko', 'KR', '서준', '우리 강아지 콩이가 오래오래 건강하게 해 주세요 🐶', 4, 5, 'lettie_m2'),
];

// 나머지 장식: 모양·색이 골고루 섞이게
const FILL: [string, string, string, string][] = [
  ['ko', 'KR', '지우', '모두 따뜻한 연말 보내길'],
  ['en', 'US', 'Mia', 'A white Christmas, please!'],
  ['ja', 'JP', 'ハル', 'みんなが元気でありますように'],
  ['es', 'MX', 'Diego', 'Paz para mi familia'],
  ['pt', 'BR', 'Ana', 'Passar de ano com saúde'],
  ['id', 'ID', 'Rina', 'Semoga lancar ujiannya'],
  ['en', 'PH', 'Joy', 'To see my lola again this Christmas'],
  ['en', 'GB', 'Olivia', 'Finish my novel next year'],
  ['ko', 'KR', '도윤', '내년엔 수학 성적 오르게 해 주세요'],
  ['vi', 'VN', 'Minh', 'Gia đình mình luôn khỏe mạnh'],
];
const filler: PublicWish[] = Array.from({ length: 30 }, (_, i) => {
  const [lang, cc, name, text] = FILL[i % FILL.length];
  return W(`demoX${String(i).padStart(6, '0')}`, i % 5 === 3 ? 'WORRY' : 'WISH', lang, cc, name, text, (i * 7) % 12, (i * 5) % 8, `lettie_${i % 2 ? 'm' : 'f'}${(i % 8) + 1}`);
});

export const DEMO_TREE: PublicTree = {
  enabled: true,
  until: '2026-12-26T15:00:00',
  count: 1284,
  countries: 37,
  wishes: [...named, ...filler],
};

export const DEMO_TRANSLATIONS: Record<string, Record<string, WishTranslation>> = {
  demo: {
    en: { from: 'ko', text: "I want to make up with my friend. Please give me the courage to talk first. And keep writing letters next year with the friends I met on Lettie!" },
    ja: { from: 'ko', text: '友だちと仲直りしたいです。先に話しかける勇気がわきますように。そして来年もLettieで出会った友だちと手紙を続けたい！' },
  },
  'demo-worry': {
    ko: { from: 'en', text: '새 학교로 막 전학 왔는데 아직 진짜 친구를 한 명도 못 사귀었어요. 점심시간이 제일 힘들어요. 조언 있을까요?' },
    en: { from: 'en', text: "I just moved to a new school and I haven't made a real friend yet. Lunch is the hardest part. Any tips?" },
  },
  'demo-ja': {
    ko: { from: 'ja', text: '내년엔 꼭 시험에 붙고 싶어요! 그리고 한국에 놀러 가고 싶어요.' },
    en: { from: 'ja', text: 'I really want to pass my exam next year! And I want to visit Korea.' },
  },
};
