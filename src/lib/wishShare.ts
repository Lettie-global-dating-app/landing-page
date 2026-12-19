/**
 * 크리스마스 소원 트리 웹 (2026-12-19, 대표: 「웹에서도 되고 앱에서도 되고, 웹은 공유해서 퍼지게, 앱으로 끌어들이게」).
 *
 * 앱에서 매단 소원을 `https://lettie-dating.com/open/wish/{token}` 으로 공유한다 — 앱이 있으면 이 주소(앱 링크)가 앱의 그 소원을 열고,
 * 없으면 이 웹이 돌아가는 도트 트리와 그 소원을 보여 준다. 트리 전체는 `/open/tree`.
 * 오늘(12/19)은 보기·번역·공유·앱 설치까지. 웹에서 로그인 없이 매달기는 다음 단계(답장은 앱에서만).
 * 데이터는 서버 공개 API `/api/v2/public/wishes/…` (backend feat/wish-tree-1219) — 회원 번호·이메일은 오지 않는다.
 * 사용자 글이라 검색에는 내보내지 않는다(noindex, 편지 웹 공유와 같다).
 */
import { APP_LINK_ORIGIN, SITE_URL } from '@/i18n/config';
import { API_BASE, demoEnabled } from '@/lib/letterShare';
import { DEMO_TREE, DEMO_TRANSLATIONS } from './wishShareDemo';

export type WishKind = 'WISH' | 'WORRY';

export type PublicWish = {
  token: string;
  kind: WishKind;
  content: string;
  lang: string | null;
  /** 모양 0..11 */
  ornament: number;
  /** 색 0..7 */
  ornamentColor: number;
  countryCode: string;
  nickname: string;
  characterKey: string | null;
  avatarBg: string | null;
  characterImageUrl?: string | null;
  /** UTC, Z 없음 */
  createdAt: string;
};

export type PublicTree = { enabled: boolean; until: string | null; count: number; countries: number; wishes: PublicWish[] };
export type PublicWishResponse = { wish: PublicWish; tree: { count: number; countries: number } };
export type WishTranslation = { text: string; from: string | null };

export const TOKEN_RE = /^[A-Za-z0-9-]{4,32}$/;
/** 공유·앱 열기용 — 옛 앱(144 전)도 앱 링크로 열리게 앱 링크 주소를 쓴다 (2026-12-20) */
export const WISH_SHARE_BASE = `${APP_LINK_ORIGIN}/open/wish/`;
export const TREE_URL = `${APP_LINK_ORIGIN}/open/tree`;
/** canonical·og:url — 대표 주소 */
export const WISH_CANONICAL_BASE = `${SITE_URL}/open/wish/`;
export const TREE_CANONICAL = `${SITE_URL}/open/tree`;
/** 소원 글은 서버가 200자로 막는다. 화면에서도 한 번 더 자른다. */
export const MAX_WISH_CHARS = 240;

export const isDemoToken = (t: string) => demoEnabled() && DEMO_TREE.wishes.some((w) => w.token === t);

/** 서버가 준 소원을 화면에 써도 되는 모양으로 (모르는 값은 버리거나 기본값) */
function clean(w: PublicWish): PublicWish | null {
  if (!w || typeof w.token !== 'string' || !TOKEN_RE.test(w.token) || typeof w.content !== 'string') return null;
  return {
    ...w,
    kind: w.kind === 'WORRY' ? 'WORRY' : 'WISH',
    content: clampText(w.content, MAX_WISH_CHARS),
    ornament: Number.isFinite(w.ornament) ? Math.abs(Math.trunc(w.ornament)) % 12 : 0,
    ornamentColor: Number.isFinite(w.ornamentColor) ? Math.abs(Math.trunc(w.ornamentColor)) % 8 : 0,
    countryCode: typeof w.countryCode === 'string' && /^[A-Za-z]{2}$/.test(w.countryCode) ? w.countryCode.toUpperCase() : '',
    nickname: typeof w.nickname === 'string' ? clampText(w.nickname, 24) : '',
    avatarBg: typeof w.avatarBg === 'string' && /^#?[0-9A-Fa-f]{6}([0-9A-Fa-f]{2})?$/.test(w.avatarBg) ? w.avatarBg : null,
    createdAt: utcIso(w.createdAt) ?? '',
  };
}

/** 서버 시각은 UTC. 「…Z」가 붙어 와도, 안 붙어 와도(옛 서버) UTC 로 읽히게 끝에 Z 를 붙인다. */
export function utcIso(v: unknown): string | null {
  if (typeof v !== 'string' || !v.trim()) return null;
  const t = v.trim();
  return /([zZ]|[+-]\d{2}:?\d{2})$/.test(t) ? t : `${t}Z`;
}

/** 글자 수(서로게이트 쌍을 쪼개지 않게)로 자른다 */
export function clampText(s: string, n: number): string {
  const cs = Array.from(s.trim());
  return cs.length > n ? cs.slice(0, n).join('').trimEnd() + '…' : cs.join('');
}

/** 트리를 가져오는 수 — 화면·미리보기 그림이 같은 주소를 써서 캐시가 갈리지 않게 하나로 (그림은 잘라 쓴다) */
export const TREE_LIMIT = 80;

/** 트리 (최근·무작위 섞인 [TREE_LIMIT]개). 서버가 아직 모르면(배포 전) 개발·검토 때만 견본. */
export async function fetchPublicTree(): Promise<PublicTree | null> {
  try {
    const res = await fetch(`${API_BASE}/api/v2/public/wishes/tree?limit=${TREE_LIMIT}`, { next: { revalidate: 60 } });
    if (res.ok) {
      const j = (await res.json()) as PublicTree;
      return {
        enabled: !!j.enabled,
        until: utcIso(j.until),
        count: Number(j.count) || 0,
        countries: Number(j.countries) || 0,
        wishes: (j.wishes ?? []).map(clean).filter((w): w is PublicWish => !!w),
      };
    }
  } catch {}
  return demoEnabled() ? DEMO_TREE : null;
}

/** 공유된 소원 하나. 내린·지운 소원이면 null. */
export async function fetchPublicWish(token: string): Promise<PublicWishResponse | null> {
  if (!TOKEN_RE.test(token)) return null;
  if (isDemoToken(token)) {
    const wish = DEMO_TREE.wishes.find((w) => w.token === token)!;
    return { wish, tree: { count: DEMO_TREE.count, countries: DEMO_TREE.countries } };
  }
  try {
    const res = await fetch(`${API_BASE}/api/v2/public/wishes/${encodeURIComponent(token)}`, { next: { revalidate: 60 } });
    if (!res.ok) return null;
    const j = (await res.json()) as PublicWishResponse;
    const wish = clean(j.wish);
    return wish ? { wish, tree: { count: Number(j.tree?.count) || 0, countries: Number(j.tree?.countries) || 0 } } : null;
  } catch {
    return null;
  }
}

export async function fetchWishTranslation(token: string, to: string, viewerIp: string | null): Promise<{ status: number; data?: WishTranslation }> {
  if (isDemoToken(token)) {
    const t = DEMO_TRANSLATIONS[token]?.[to] ?? DEMO_TRANSLATIONS[token]?.en;
    return t ? { status: 200, data: t } : { status: 404 };
  }
  const res = await fetch(`${API_BASE}/api/v2/public/wishes/${encodeURIComponent(token)}/translate?to=${encodeURIComponent(to)}`, {
    headers: viewerIp ? { 'X-Lettie-Viewer-Ip': viewerIp } : {},
    cache: 'no-store',
  });
  if (!res.ok) return { status: res.status };
  const j = (await res.json()) as WishTranslation;
  return { status: 200, data: { text: clampText(String(j.text ?? ''), MAX_WISH_CHARS * 2), from: j.from ?? null } };
}

/** 공유된 소원이 트리 목록(무작위 일부)에 없으면 앞에 끼운다 — 그 장식이 트리에 보이고 빛나게. */
export function withWish(tree: PublicTree | null, shared: PublicWishResponse | null): PublicTree {
  const base: PublicTree = tree ?? { enabled: true, until: null, count: shared?.tree.count ?? 0, countries: shared?.tree.countries ?? 0, wishes: [] };
  if (!shared) return base;
  const has = base.wishes.some((w) => w.token === shared.wish.token);
  return {
    ...base,
    count: Math.max(base.count, shared.tree.count),
    countries: Math.max(base.countries, shared.tree.countries),
    wishes: has ? base.wishes : [shared.wish, ...base.wishes],
  };
}

/** 국기 이모지 (KR → 🇰🇷) */
export function flagOf(cc: string): string {
  if (!/^[A-Z]{2}$/.test(cc)) return '';
  return String.fromCodePoint(...Array.from(cc).map((c) => 0x1f1e6 + c.charCodeAt(0) - 65));
}
