/**
 * 랜딩에 싣는 동의 편지 (2026-11-23 대표 「그 공개 허가한 편지들 랜딩페이지에도 싣으세요」).
 *
 * 앱에서 「레티 인스타그램·홈페이지에 실려도 좋아요」에 동의한 편지 가운데, 인스타 대기열이 한 번 더 거른 것만 싣는다
 * (탈퇴·정지·운영자, 100자 미만, 미성년 신호, 연락처·@아이디 제외 + claude 확인). 서버 /featured-letters 는 이 거름이 없어
 * (최근 24통 그대로) 쓰지 않는다.
 *
 * 목록은 맥의 ~/.cache/lettie/insta1108/export_site.py 가 매일 20:30 공개 API 로 하나씩 다시 확인하고(탈퇴·내림·공유 끔은 빠진다)
 * 레티 번역(ko·en)을 붙여 S3 에 낸다. 이름·인스타 아이디는 들어 있지 않다 — 화면은 「나라의 펜팔」.
 */
export type SiteLetter = {
  token: string;
  /** 원문 언어(모르면 null) */
  lang: string | null;
  countryCode: string | null;
  characterKey: string | null;
  characterImageUrl: string | null;
  stamp: string | null;
  prompt: string;
  body: string;
  imageUrl: string | null;
  publishedAt: string | null;
  /** 레티 번역. 원문과 같은 언어거나 아직 못 받은 것은 없다 */
  tr: Partial<Record<'ko' | 'en', { prompt: string; body: string }>>;
};

export const SITE_LETTERS_URL =
  process.env.LETTIE_SITE_LETTERS_URL || 'https://dearglobe.s3.ap-northeast-2.amazonaws.com/insta/letters/site.json';

const TOKEN = /^[A-Za-z0-9]{8,16}$/;
const str = (v: unknown) => (typeof v === 'string' ? v : null);

/**
 * 10분마다 다시 받는다(ISR). 목록이 정말 비면 빈 배열 — 홈 칸은 숨고 편지 쪽은 noindex 가 된다(동의 철회가 반영돼야 하므로).
 *
 * 못 받았을 때(S3 오류·깨진 JSON)는 둘로 나뉜다 (2026-12-16 교차 점검 · 12/19 대표 「개선」):
 * - 기본(홈 칸): 빈 배열. 칸만 숨는다.
 * - strict(편지 쪽 /letters·/en/letters): 운영 중 다시 그릴 때는 오류를 던진다. 그러면 ISR 이 마지막으로 잘 그린 쪽을 계속
 *   내보낸다 — 빈 목록으로 그리면 noindex 쪽이 10분 동안 캐시돼, S3 장애 한 번으로 색인에서 빠질 수 있었다.
 *   빌드 중에는 던지지 않는다(배포를 막지 않게, 다음 재검증에서 채워진다).
 */
export async function fetchSiteLetters(opts: { strict?: boolean } = {}): Promise<SiteLetter[]> {
  let data: { letters?: unknown };
  try {
    const res = await fetch(SITE_LETTERS_URL, { next: { revalidate: 600 } });
    if (!res.ok) throw new Error(`site letters HTTP ${res.status}`);
    data = (await res.json()) as { letters?: unknown };
    if (!Array.isArray(data?.letters)) throw new Error('site letters: letters 배열 없음');
  } catch (e) {
    if (opts.strict && process.env.NEXT_PHASE !== 'phase-production-build') throw e;
    return [];
  }
  {
    return (data.letters as unknown[]).flatMap((raw): SiteLetter[] => {
      const l = raw as Record<string, unknown>;
      const token = str(l.token);
      const body = str(l.body)?.trim();
      if (!token || !TOKEN.test(token) || !body) return [];
      const trRaw = (l.tr ?? {}) as Record<string, { prompt?: unknown; body?: unknown }>;
      const tr: SiteLetter['tr'] = {};
      for (const to of ['ko', 'en'] as const) {
        const b = str(trRaw[to]?.body)?.trim();
        if (b) tr[to] = { prompt: str(trRaw[to]?.prompt) ?? '', body: b };
      }
      return [{
        token,
        lang: str(l.lang),
        countryCode: str(l.countryCode),
        characterKey: str(l.characterKey),
        characterImageUrl: str(l.characterImageUrl),
        stamp: str(l.stamp),
        prompt: str(l.prompt)?.trim() ?? '',
        body,
        imageUrl: str(l.imageUrl) && /^https:\/\//.test(str(l.imageUrl)!) ? str(l.imageUrl) : null,
        publishedAt: str(l.publishedAt),
        tr,
      }];
    });
  }
}

/** 편지 쪽 경로 — 한국어는 루트, 그 밖의 언어는 영어 쪽 */
export const lettersPath = (lang: string) => (lang === 'ko' ? '/letters' : '/en/letters');
