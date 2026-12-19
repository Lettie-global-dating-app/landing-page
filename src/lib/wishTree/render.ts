/**
 * 크리스마스 소원 트리 그리기 (2026-12-19 문의 #33 · 웹 공유). 앱 WishTreePainter 와 같은 순서:
 * 땅·줄기 → 잎 → 소원 장식 → 꼭대기 별 → 선물 상자. 하늘 별·눈은 화면 전체에 따로(paintSky·paintSnow).
 */
import { hash01, idHash } from './hash';
import { paintOrnament } from './ornaments';
import type { Pen } from './pen';
import { DOT_CONE } from './styles/dotCone';
import type { TreeGeo, TreeHit, TreeOrnament, TreeStyle } from './types';

export type { TreeGeo, TreeHit, TreeOrnament, TreeStyle } from './types';
export { CanvasPen, SvgPen } from './pen';
export { paintOrnament, spriteOf, ORNAMENT_COLORS, PALETTE } from './ornaments';

/** 지금 쓰는 트리 모양. 대표가 시안에서 다른 모양을 고르면 여기만 바꾼다. */
export const TREE_STYLES: Record<string, TreeStyle> = { [DOT_CONE.id]: DOT_CONE };
export const DEFAULT_TREE_STYLE: TreeStyle = DOT_CONE;

const TAU = Math.PI * 2;
const TILT = 0.24; // 위에서 조금 내려다본다
const STAR = '#FFEAA7';
const INK = '#F1EADB';

export function treeGeo(W: number, H: number, baseY = 0.7, heightFactor = 0.55): TreeGeo {
  const hFol = Math.min(H * heightFactor, W * 1.15);
  const rMax = hFol * 0.4;
  const cx = W / 2;
  const by = H * baseY;
  const dot = Math.max(2, hFol / 100);
  const ca = Math.cos(TILT),
    sa = Math.sin(TILT);
  return { W, H, cx, by, hFol, rMax, dot, step: dot * 1.06, proj: (x, y, z) => [cx + x, by - y * ca + z * sa] };
}

/** 장식이 걸린 높이·각도 (토큰으로 정해진다) */
function placeOf(token: string): { t: number; th: number } {
  const k = idHash(token);
  return { t: 0.06 + 0.8 * hash01(k, 21), th: hash01(k, 22) * TAU };
}

/** 이 소원 장식이 정면에 오는 회전값 */
export function frontYaw(token: string): number {
  return Math.PI / 2 - placeOf(token).th;
}

export type PaintOpts = {
  yaw: number;
  time: number;
  wishes: TreeOrnament[];
  openToken?: string | null;
  style?: TreeStyle;
  baseY?: number;
  heightFactor?: number;
};

/** 트리 한 장. (0,0)-(W,H) 안에 그린다. 누를 수 있는 장식 자리를 돌려준다. */
export function paintWishTree(pen: Pen, W: number, H: number, o: PaintOpts): TreeHit[] {
  const style = o.style ?? DEFAULT_TREE_STYLE;
  const g = treeGeo(W, H, o.baseY, o.heightFactor);
  style.paintBase(pen, g, o.time);
  style.paintBody(pen, g, o.yaw, o.time);
  const hits = paintWishes(pen, g, style, o);
  style.paintTop(pen, g, o.time);
  style.paintFront(pen, g, o.time);
  return hits;
}

function paintWishes(pen: Pen, g: TreeGeo, style: TreeStyle, o: PaintOpts): TreeHit[] {
  // 앱 wish_tree_styles.dart _drawWishes 와 같다 (장식 크기·어둡기·매다는 실·열린 장식 테두리)
  const { hFol: h, rMax, dot, proj } = g;
  const unit = Math.max(1.2, dot * 0.52);
  const hits: TreeHit[] = [];
  const items: { s: number; x: number; y: number; w: TreeOrnament }[] = [];
  for (const w of o.wishes) {
    const { t, th } = placeOf(w.token);
    const ph = th + o.yaw;
    const s = Math.sin(ph);
    if (s < -0.05) continue;
    const rad = rMax * style.profile(t) + dot * 0.5;
    const [x, y] = proj(rad * Math.cos(ph), t * h, rad * s);
    items.push({ s, x, y, w });
  }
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
    if (s > 0.15) hits.push({ token: w.token, x: cx, y: cy });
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

/** 누른 자리에서 가장 가까운 장식 (28px 안) */
export function hitTest(hits: TreeHit[], x: number, y: number, within = 28): string | null {
  let best: string | null = null;
  let bd = within;
  for (const h of hits) {
    const d = Math.hypot(h.x - x, h.y - y);
    if (d < bd) {
      bd = d;
      best = h.token;
    }
  }
  return best;
}
