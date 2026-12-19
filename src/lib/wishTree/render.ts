/**
 * 크리스마스 소원 트리 그리기 (2026-12-19 문의 #33 · 웹 공유). 앱 WishTreePainter 와 같은 순서:
 * 배경(하늘·마을) → 땅·줄기 → 잎 → 소원 장식 → 꼭대기 별 → 선물·날아오는 편지 → 내리는 눈.
 */
import { hash01, idHash } from './hash';
import { paintOrnament } from './ornaments';
import type { Pen } from './pen';
import { DOT_CONE } from './styles/dotCone';
import { VILLAGE } from './styles/village';
import type { PlacedWish, TreeGeo, TreeHit, TreeOrnament, TreeStyle } from './types';

export type { PlacedWish, TreeGeo, TreeHit, TreeOrnament, TreeStyle } from './types';
export { CanvasPen, SvgPen } from './pen';
export { paintOrnament, spriteOf, ORNAMENT_COLORS, PALETTE } from './ornaments';

/** 트리 모양. 웹은 처음 온 사람이 보는 곳이라 「동화 마을」 하나 (12/19 대표). */
export const TREE_STYLES: Record<string, TreeStyle> = { [VILLAGE.id]: VILLAGE, [DOT_CONE.id]: DOT_CONE };
export const DEFAULT_TREE_STYLE: TreeStyle = VILLAGE;

const TAU = Math.PI * 2;
const TILT = 0.24; // 위에서 조금 내려다본다
const STAR = '#FFEAA7';
const INK = '#F1EADB';

/** 트리가 서는 칸 (캔버스 안 픽셀) */
export type Box = { x: number; y: number; w: number; h: number };

/**
 * 트리 자리. 트리는 [box] 안에 서고, 하늘·마을은 캔버스(W×H) 전체에 그린다.
 * [density] < 1 이면 잎 점을 성기게(미리보기 그림 비용) — 장식·집·선물 크기는 그대로.
 */
export function treeGeo(W: number, H: number, o: { box?: Box; baseY?: number; heightFactor?: number; style?: TreeStyle; density?: number } = {}): TreeGeo {
  const style = o.style ?? DEFAULT_TREE_STYLE;
  const b = o.box ?? { x: 0, y: 0, w: W, h: H };
  const hFol = Math.min(b.h * (o.heightFactor ?? 0.55), b.w * 1.15) * (style.heightScale ?? 1);
  const rMax = hFol * (style.radiusRatio ?? 0.4);
  const cx = b.x + b.w / 2;
  const by = b.y + b.h * (o.baseY ?? 0.7);
  const dot = Math.max(2, hFol / 100);
  const ca = Math.cos(TILT),
    sa = Math.sin(TILT);
  const density = Math.min(1, Math.max(0.4, o.density ?? 1));
  return { W, H, cx, by, hFol, rMax, dot, step: (dot * (style.id === 'village' ? 1 : 1.06)) / density, unit: Math.max(1.2, dot * 0.52), proj: (x, y, z) => [cx + x, by - y * ca + z * sa] };
}

/** 모양에 자리 공식이 없을 때: profile 겉면의 토큰 해시 자리 */
function hashPlace(token: string): { t: number; th: number } {
  const k = idHash(token);
  return { t: 0.06 + 0.8 * hash01(k, 21), th: hash01(k, 22) * TAU };
}

/** 이 소원 장식이 정면에 오는 회전값 */
export function frontYaw(token: string, wishes: TreeOrnament[], featured?: string | null, style: TreeStyle = DEFAULT_TREE_STYLE): number {
  const th = style.layout ? style.layout.thetaOf(wishes, token, featured) : hashPlace(token).th;
  return th == null ? 0.6 : Math.PI / 2 - th;
}

export type PaintOpts = {
  yaw: number;
  time: number;
  wishes: TreeOrnament[];
  /** 열린(지금 읽는) 소원 — 크게·빛나게·테두리 */
  openToken?: string | null;
  /** 공유한 소원 — 잘 보이는 고정 자리 */
  featuredToken?: string | null;
  style?: TreeStyle;
  box?: Box;
  baseY?: number;
  heightFactor?: number;
  density?: number;
};

/** 트리만 (배경·눈 없이). 누를 수 있는 장식 자리를 돌려준다. */
export function paintWishTree(pen: Pen, W: number, H: number, o: PaintOpts): TreeHit[] {
  const style = o.style ?? DEFAULT_TREE_STYLE;
  const g = treeGeo(W, H, { ...o, style });
  return paintTree(pen, g, style, o);
}

/** 한 장면: 배경(모양의 하늘·마을, 없으면 별) → 트리([tree] 가 false 면 건너뜀) → 내리는 눈 */
export function paintScene(pen: Pen, W: number, H: number, o: PaintOpts & { tree?: boolean; backdrop?: boolean; snow?: boolean }): TreeHit[] {
  const style = o.style ?? DEFAULT_TREE_STYLE;
  const g = treeGeo(W, H, { ...o, style });
  if (o.backdrop !== false) {
    if (style.paintBackdrop) style.paintBackdrop(pen, g, o.time);
    else paintSky(pen, W, H, o.time);
  }
  const hits = o.tree === false ? [] : paintTree(pen, g, style, o);
  if (o.snow !== false) paintSnow(pen, W, H, o.time);
  return hits;
}

function paintTree(pen: Pen, g: TreeGeo, style: TreeStyle, o: PaintOpts): TreeHit[] {
  style.paintBase(pen, g, o.time);
  style.paintBody(pen, g, o.yaw, o.time);
  const items = style.layout ? style.layout.place(o.wishes, g, o.yaw, o.featuredToken) : hashPlaced(g, style, o);
  // 열린 소원은 맨 나중에 — 맨 아래 단 자리여도 선물 상자에 가리지 않게
  const open = items.filter((it) => it.w.token === o.openToken);
  const hits = paintWishes(pen, g, items.filter((it) => it.w.token !== o.openToken), o);
  style.paintTop(pen, g, o.time);
  style.paintFront(pen, g, o.time);
  if (open.length) hits.push(...paintWishes(pen, g, open, o));
  return hits;
}

function hashPlaced(g: TreeGeo, style: TreeStyle, o: PaintOpts): PlacedWish[] {
  const out: PlacedWish[] = [];
  for (const w of o.wishes) {
    const { t, th } = hashPlace(w.token);
    const ph = th + o.yaw;
    const s = Math.sin(ph);
    if (s < -0.05) continue;
    const rad = g.rMax * style.profile(t) + g.dot * 0.5;
    const [x, y] = g.proj(rad * Math.cos(ph), t * g.hFol, rad * s);
    out.push({ s, x, y, w });
  }
  return out;
}

function paintWishes(pen: Pen, g: TreeGeo, items: PlacedWish[], o: PaintOpts): TreeHit[] {
  // 앱 _drawWishes 와 같다 (장식 크기·어둡기·매다는 실·열린 장식 테두리). 뒤에서 앞으로.
  const unit = g.unit;
  const hits: TreeHit[] = [];
  items.sort((a, b) => a.s - b.s);
  for (const { s, x, y, w } of items) {
    const dim = s < 0.3 ? Math.min(1, Math.max(0, (0.3 - s) / 0.35)) : 0;
    const big = w.token === o.openToken; // 웹은 열린(공유된) 소원을 크게
    const un = big ? unit * 1.7 : unit;
    const top = y + un * 1.2;
    // 매단 실
    pen.rect(x - unit * 0.3, y - unit * 0.6, unit * 0.6, unit * 1.9, '#FFE6A8', 0.75 * (1 - dim * 0.6));
    const { cx, cy } = paintOrnament(pen, x, top, un, w.ornament, w.ornamentColor, {
      dim: big ? 0 : dim,
      worry: w.kind === 'WORRY',
      glow: big,
      time: o.time,
      seed: idHash(w.token) % 97,
    });
    if (big) {
      const pulse = 0.5 + 0.5 * Math.sin(o.time * 4);
      const side = un * 13 + pulse * 3;
      pen.strokeRect(cx - side / 2, cy - side / 2, side, side, STAR, 0.55 + 0.45 * pulse, Math.max(2, unit));
    }
    if (s > 0.15) hits.push({ token: w.token, x: cx, y: cy, r: un * 4.5, s });
  }
  return hits;
}

/** 하늘 별 (앱 _paintSky: 고정 씨앗, 화면이 넓으면 그만큼 더) */
export function paintSky(pen: Pen, W: number, H: number, time: number) {
  const n = Math.round(Math.min(420, Math.max(120, (120 * W * H) / (393 * 852))));
  for (let i = 0; i < n; i++) {
    const tw = 0.55 + 0.45 * Math.sin(time * (0.6 + (i % 5) * 0.2) + i);
    const big = i % 9 === 0;
    const d = big ? 3 : 2;
    pen.rect(hash01(i, 11) * W - d / 2, hash01(i, 12) * H - d / 2, d, d, big ? STAR : INK, (big ? 0.9 : 0.5) * tw);
  }
}

/** 하늘에 내리는 도트 눈 (앱 winter_paint.dart paintSnow) */
export function paintSnow(pen: Pen, W: number, H: number, time: number) {
  const n = Math.round(Math.min(150, Math.max(30, (90 * W * H) / (393 * 852))));
  const h = H + 8;
  for (let i = 0; i < n; i++) {
    const x0 = hash01(i, 1) * W;
    const y0 = hash01(i, 2) * h;
    const speed = 12 + hash01(i, 3) * 22;
    const sway = 5 + hash01(i, 4) * 10;
    const big = hash01(i, 5);
    const y = Math.round(((y0 + speed * time) % h) - 4);
    const x = Math.round(x0 + Math.sin(time * (0.4 + hash01(i, 6) * 0.6) + i) * sway);
    const a = 0.55 + hash01(i, 8) * 0.4;
    if (big > 0.9) {
      for (const [dx, dy] of [[0, 0], [0, -2], [0, 2], [-2, 0], [2, 0]]) pen.rect(x + dx - 1, y + dy - 1, 2, 2, '#F4F8FF', a);
    } else {
      const d = big > 0.6 ? 3 : 2;
      pen.rect(x - d / 2, y - d / 2, d, d, '#F4F8FF', a);
    }
  }
}

/** 누른 장식: [within](28px) 안에서 앞쪽(깊이 큰) 것 먼저, 깊이가 같으면 가까운 것 (앱과 같다) */
export function hitTest(hits: TreeHit[], x: number, y: number, within = 28): string | null {
  let best: TreeHit | null = null;
  let bd = 0;
  for (const h of hits) {
    const d = Math.hypot(h.x - x, h.y - y);
    if (d >= within) continue;
    if (!best || h.s > best.s + 1e-6 || (Math.abs(h.s - best.s) <= 1e-6 && d < bd)) {
      best = h;
      bd = d;
    }
  }
  return best?.token ?? null;
}
