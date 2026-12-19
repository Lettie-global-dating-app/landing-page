/**
 * 트리 모양 「도트 원뿔」 — 앱 lib/v2/season/wish_tree.dart WishTreePainter 를 그대로 옮겼다 (시안 mock/wish-tree-1219 24bb6763).
 * 원뿔 네 단을 정사영해 네모 도트로 찍고, 나선 가랜드·단마다 쌓인 눈·꼭대기 별·선물 상자.
 * 트리 모양 시안(wish-tree-style)에서 대표가 다른 모양을 고르면 이 파일 옆에 새 TreeStyle 을 두고 DEFAULT_TREE_STYLE 만 바꾼다.
 */
import { hash01 } from '../hash';
import { type Pen, mix } from '../pen';
import type { TreeGeo, TreeStyle } from '../types';

const C = {
  seal: '#D9473A',
  window: '#FFC857',
  sea: '#3E7ED6',
  star: '#FFEAA7',
  lavender: '#B79BFF',
  snowLand: '#E6EEFA',
  snowShade: '#C6D3E8',
  body: '#173C24',
  trunk: '#6E4526',
  trunkDark: '#4E2F18',
};
const GREENS = ['#1E4A2B', '#2A6B3A', '#3B8F44', '#5FBE63', '#8AD67C'];
const FAIRY = ['#FF5A4A', '#7EE081', '#FFC857'];
const TIERS = 4;
const TAU = Math.PI * 2;

function profile(t: number): number {
  const u = t * TIERS;
  const k = Math.floor(u);
  const f = u - k;
  const env = (1 - t) * (1 - 0.06 * k);
  return env * (1 - 0.42 * f);
}

function paintBase(pen: Pen, g: TreeGeo) {
  const { cx, by, rMax, hFol: h, dot } = g;
  const gy = by + h * 0.09;
  const snow: number[] = [],
    shade: number[] = [];
  for (let row = 0; row < 7; row++) {
    const y = gy - row * dot;
    const w = rMax * (1.35 - row * 0.13);
    for (let x = -w; x <= w; x += dot) {
      const id = row * 331 + Math.round(x / dot);
      const isShade = hash01(id, 7) < 0.18;
      if (row === 6 && hash01(id, 8) < 0.5) continue;
      (isShade ? shade : snow).push(cx + x, y);
    }
  }
  pen.rects(C.snowLand, snow, dot, dot);
  pen.rects(C.snowShade, shade, dot, dot);
  const tw = rMax * 0.2;
  pen.rect(cx - tw / 2, by - dot, tw, h * 0.085, C.trunk);
  pen.rect(cx + tw / 6, by - dot, tw / 3, h * 0.085, C.trunkDark);
}

function paintBody(pen: Pen, g: TreeGeo, yaw: number, time: number) {
  const { hFol, rMax, dot, step, proj } = g;
  const rows = Math.floor(hFol / step);
  // 잎 몸통(뒤가 비쳐 보이지 않게): 실루엣을 먼저 칠한다
  const left: number[] = [],
    right: number[] = [];
  for (let r = 0; r <= rows; r++) {
    const t = r / rows;
    const rad = rMax * profile(t);
    left.push(...proj(-rad, t * hFol, 0));
    right.unshift(...proj(rad, t * hFol, 0));
  }
  pen.poly([...left, ...right], C.body);
  // 앞면 아래쪽 곡선(위에서 내려다봐서 단 아래 테두리가 둥글게 보인다)
  for (let k = 0; k < TIERS; k++) {
    const t = k / TIERS + 0.0001;
    const rad = rMax * profile(t);
    const pts: number[] = [];
    for (let a = 0; a <= 24; a++) pts.push(...proj(rad * Math.cos((Math.PI * a) / 24), t * hFol, rad * Math.sin((Math.PI * a) / 24)));
    pts.push(...proj(0, t * hFol + hFol * 0.18, 0));
    pen.poly(pts, C.body);
  }

  // 도트: 색별로 모아 한 번에 찍는다 (한 장에 앞면 ~5천 점)
  const buckets = new Map<string, number[]>();
  const put = (c: string, x: number, y: number) => {
    let b = buckets.get(c);
    if (!b) buckets.set(c, (b = []));
    b.push(x - dot / 2, y - dot / 2);
  };
  const lights: [number, number, string, number][] = [];
  const lx = -0.45,
    ly = 0.55,
    lz = 0.7; // 왼쪽 위 앞에서 오는 빛
  for (let r = 0; r <= rows; r++) {
    const t = r / rows;
    const rad = rMax * profile(t);
    if (rad < dot * 0.4) continue;
    const u = t * TIERS;
    const f = u - Math.floor(u);
    const n = Math.max(3, Math.round((TAU * rad) / step));
    for (let i = 0; i < n; i++) {
      const th = ((i + (r % 2 === 1 ? 0.5 : 0)) * TAU) / n;
      const ph = th + yaw;
      const s = Math.sin(ph),
        c = Math.cos(ph);
      if (s < -0.12) continue; // 뒷면
      const [px, py] = proj(rad * c, t * hFol, rad * s);
      const id = r * 997 + i;
      // 가랜드: 트리와 같이 도는 나선
      const gg = (((th - t * TAU * 2.6) % TAU) + TAU) % TAU;
      if (gg < 0.16 && i % 2 === 0 && s > 0.05) {
        lights.push([px, py, FAIRY[(Math.floor(i / 2) + r) % FAIRY.length], 0.55 + 0.45 * Math.sin(time * 3 + id)]);
        continue;
      }
      const nl = (c * lx + 0.42 * ly + s * lz) / 1.09;
      let shade = Math.round(Math.min(4, Math.max(0, ((nl + 0.35) / 1.35) * 4)));
      if (hash01(id, 3) < 0.07) shade = Math.max(0, shade - 2);
      if (s < 0.08) shade = Math.max(0, shade - 1); // 테두리는 어둡게
      let col = GREENS[shade];
      if (f < 0.16 && hash01(id, 5) < 0.62) col = shade >= 3 ? C.snowLand : C.snowShade; // 단 아래 테두리에 쌓인 눈
      if (t > 0.985) col = C.snowLand;
      put(col, px, py);
    }
  }
  for (const [col, xy] of buckets) pen.rects(col, xy, dot, dot);
  for (const [x, y, col, tw] of lights) {
    pen.rect(x - dot * 1.3, y - dot * 1.3, dot * 2.6, dot * 2.6, col, 0.22 * tw);
    pen.rect(x - dot * 0.65, y - dot * 0.65, dot * 1.3, dot * 1.3, mix(col, '#FFFFFF', 0.25 * tw));
  }
}

function paintTop(pen: Pen, g: TreeGeo, time: number) {
  const [tx, ty] = g.proj(0, g.hFol + g.dot * 2.4, 0);
  const grid = ['...#...', '..###..', '#######', '.#####.', '..###..', '.##.##.', '##...##'];
  const u = g.dot * 1.05;
  const glow = 0.6 + 0.4 * Math.sin(time * 2);
  pen.glow(tx, ty, u * 9, C.window, 0.35 * glow);
  const gold: number[] = [],
    light: number[] = [];
  for (let y = 0; y < grid.length; y++)
    for (let x = 0; x < grid[y].length; x++) {
      if (grid[y][x] !== '#') continue;
      (x === 3 && y >= 1 && y <= 3 ? light : gold).push(tx + (x - 3.5) * u, ty + (y - 4) * u);
    }
  pen.rects(C.window, gold, u, u);
  pen.rects(C.star, light, u, u);
}

function paintFront(pen: Pen, g: TreeGeo) {
  const { cx, by, rMax, hFol: h, dot } = g;
  const gy = by + h * 0.085;
  const gift = (x: number, w: number, hh: number, box: string, ribbon: string) => {
    const l = cx + x,
      t = gy - hh,
      mid = l + w / 2;
    pen.rect(l, t, w, hh, box);
    pen.rect(l + w - w * 0.28, t, w * 0.28, hh, mix(box, '#000000', 0.25));
    pen.rect(mid - dot / 2, t, dot, hh, ribbon);
    pen.rect(l, t + hh * 0.35, w, dot, ribbon);
    pen.rect(mid - dot * 1.5, t - dot, dot, dot, ribbon);
    pen.rect(mid + dot * 0.5, t - dot, dot, dot, ribbon);
  };
  gift(-rMax * 0.95, dot * 7, dot * 6, C.seal, C.window);
  gift(-rMax * 0.52, dot * 5, dot * 4, C.sea, C.snowLand);
  gift(rMax * 0.42, dot * 8, dot * 5, C.window, C.seal);
  gift(rMax * 0.95 - dot * 4, dot * 4, dot * 7, C.lavender, C.snowLand);
}

export const DOT_CONE: TreeStyle = { id: 'dot-cone', profile, paintBase, paintBody, paintTop, paintFront };
