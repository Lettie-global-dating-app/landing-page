/**
 * 「동화 마을」 트리 (2026-12-19 대표가 시안 넷 중 고름 — 웹은 이것 하나).
 * 오로라 하늘 · 달 · 먼 언덕과 눈 덮인 숲 · 불 켜진 집 네 채 · 가지 끝이 처지는 여섯 단 트리 · 날아와 걸리는 편지 · 쌓인 눈.
 * 앱 lib/v2/season/wish_tree_painter.dart (시안 원본 app-wish-tree c0a339b7 wish_tree_styles.dart TreeStyle.village) 를 그대로 옮겼다.
 * 다른 점: 화면이 넓으면(데스크톱·미리보기 그림) 숲·별·오로라 줄 수를 폭에 맞춰 늘리고, 달은 트리 옆에 둔다.
 * 빛 번짐(BlendMode.plus)은 어두운 바탕이라 보통 겹침으로 그린다.
 */
import { hash01 as h } from '../hash';
import { WISH_SLOTS, assignWishSlots } from '../slots';
import { spriteOf, ornamentPixel } from '../ornaments';
import { mix, type Pen } from '../pen';
import type { PlacedWish, TreeGeo, TreeStyle, WishLayout } from '../types';

const TAU = Math.PI * 2;
const SNOW = '#E6EEFA'; // kSnowLand
const SNOW2 = '#C6D3E8';
const STAR = '#FFEAA7';
const INK = '#F1EADB';
const WINDOW = '#FFC857';
const PAPER = '#F5ECD8';
const PAPER_SHADOW = '#B99E6E';
const SEAL = '#D9473A';
const SEA = '#3E7ED6';

const GREENS = ['#0C2420', '#113128', '#164030', '#1C5238', '#256842', '#33804B', '#489A55', '#6CB565', '#9AD07D'];
const RIM_A = '#FFD98A';
const LIGHTS = ['#FF5A4A', '#FFC857', '#7EE081', '#7FB2FF', '#FF9EC4'];
const STRANDS = 3;

// ── 가지 끝이 처지는 여섯 단 트리 ──────────────────────────────────────────
const TIERS = 6;

function tuftBase(t: number): number {
  const u = t * TIERS;
  const k = Math.min(TIERS - 1, Math.max(0, Math.floor(u)));
  const f = u - k;
  const env = Math.pow(Math.max(0, 1 - t), 0.95) * (1 - 0.035 * k);
  return env * (1 - 0.34 * f);
}
const tuftK = (k: number) => Math.max(5, 12 - k);
function tuft(th: number, k: number): number {
  const v = 0.5 + 0.5 * Math.cos(tuftK(k) * th + k * 1.7);
  return v * v * v;
}

// ── 장식 자리 (앱과 같은 셈 — ../slots.ts) ─────────────────────────────
const VILLAGE_LAYOUT: WishLayout = {
  thetaOf(wishes, token, featured) {
    const j = wishes.findIndex((w) => w.token === token);
    if (j < 0) return null;
    const slot = assignWishSlots(wishes.map((w) => w.token), featured)[j];
    return slot < 0 ? null : WISH_SLOTS[slot][1];
  },
  place(wishes, g, yaw, featured) {
    const out: PlacedWish[] = [];
    const slots = assignWishSlots(wishes.map((w) => w.token), featured);
    for (let j = 0; j < wishes.length; j++) {
      if (slots[j] < 0) continue; // 80개가 넘치면 안 그린다
      const [k, th, f0] = WISH_SLOTS[slots[j]];
      const f = k === 0 ? Math.max(f0, 0.34) : f0; // 맨 아래 단은 땅에 닿지 않게 조금 위로
      const t = (k + f) / TIERS;
      const ph = th + yaw;
      const s = Math.sin(ph);
      if (s < -0.05) continue;
      const base = g.rMax * tuftBase(t);
      const rad = base * (1 + 0.15 * (1 - f * 0.75)) + g.dot * 0.2;
      const droop = f < 0.3 ? g.dot * 2.4 * (1 - f / 0.3) : 0;
      const [x, y] = g.proj(rad * Math.cos(ph), t * g.hFol - droop, rad * s);
      out.push({ s, x, y, w: wishes[j] });
    }
    return out;
  },
};

// ── 하늘·마을 ─────────────────────────────────────────────────────────
function starsField(pen: Pen, W: number, H: number, time: number) {
  const n = Math.round(Math.min(420, Math.max(150, (150 * W * H) / (393 * 852))));
  const small: number[] = [];
  for (let i = 0; i < n; i++) {
    const tw = 0.55 + 0.45 * Math.sin(time * (0.6 + (i % 5) * 0.2) + i);
    const big = i % 9 === 0;
    const x = Math.round(h(i, 11) * W),
      y = Math.round(h(i, 12) * H);
    if (!big) {
      // 작은 별은 반짝임 단계 넷으로 묶어 한 번에
      small.push(x - 1, y - 1, Math.min(3, Math.floor(tw * 4)));
      continue;
    }
    pen.rect(x - 1.5, y - 1.5, 3, 3, STAR, 0.9 * tw);
    if (i % 18 === 0) {
      pen.rect(x - 4.5, y - 0.5, 9, 1, STAR, 0.35 * tw);
      pen.rect(x - 0.5, y - 4.5, 1, 9, STAR, 0.35 * tw);
    }
  }
  for (let b = 0; b < 4; b++) {
    const xy: number[] = [];
    for (let i = 0; i < small.length; i += 3) if (small[i + 2] === b) xy.push(small[i], small[i + 1]);
    pen.rects(INK, xy, 2, 2, 0.45 * ((b + 0.5) / 4));
  }
}

function moon(pen: Pen, cx: number, cy: number, u: number) {
  pen.glow(cx, cy, u * 16, STAR, 0.22);
  const byCol = new Map<string, number[]>();
  const R = 6;
  for (let j = -6; j <= 6; j++)
    for (let i = -6; i <= 6; i++) {
      const x = i + 0.5,
        y = j + 0.5;
      if (x * x + y * y > R * R) continue;
      const cx2 = x - 3.4,
        cy2 = y + 2.3;
      if (cx2 * cx2 + cy2 * cy2 < 5.4 * 5.4) continue;
      const edge = x * x + y * y > (R - 1.2) * (R - 1.2);
      const col = edge ? '#E8C77A' : h(i * 13 + j, 31) < 0.12 ? '#F0D78E' : STAR;
      let xy = byCol.get(col);
      if (!xy) byCol.set(col, (xy = []));
      xy.push(cx + i * u, cy + j * u);
    }
  for (const [col, xy] of byCol) pen.rects(col, xy, u, u);
}

function aurora(pen: Pen, g: TreeGeo, time: number) {
  const w3 = Math.max(3, Math.round(g.W / 260));
  // 트리 위 하늘. 트리가 캔버스 높이를 거의 다 쓰면(미리보기 그림) 위 끝에 잘리지 않게 조금 내린다
  // (웹 화면은 스크롤해도 트리와 같이 움직이게 그대로)
  const raw = g.by - g.hFol * 1.16;
  const base = g.H < g.hFol * 1.6 ? Math.max(raw, g.H * 0.2) : raw;
  for (let x = 0; x < g.W; x += w3) {
    const cy = base + Math.sin(x * 0.016 + time * 0.25) * g.hFol * 0.08 + Math.sin(x * 0.043 + 1) * g.hFol * 0.03;
    const th = g.hFol * (0.18 + 0.1 * Math.sin(x * 0.027 + time * 0.4));
    const c = mix('#4FE3B0', '#8E7BFF', Math.min(1, Math.max(0, x / g.W + 0.15 * Math.sin(time * 0.2))));
    const flick = 0.75 + 0.25 * Math.sin(x * 0.11 + time * 1.3);
    for (let k = 0; k < 4; k++) {
      const hh = th * (1 - k * 0.22);
      pen.rect(x, cy - hh, w3, hh, c, (0.05 + 0.035 * k) * flick);
    }
    pen.rect(x, cy - 2, w3, 2, c, 0.28 * flick);
  }
}

function house(pen: Pen, cx: number, gy: number, wCells: number, hCells: number, wall: string, roof: string, u: number, salt: number, time: number) {
  const w = wCells * u,
    wallH = Math.round(hCells * 0.55) * u;
  const left = Math.round((cx - w / 2) / u) * u;
  const top = gy - wallH;
  pen.rect(left, top, w, wallH, wall);
  pen.rect(left + w - u * 2, top, u * 2, wallH, mix(wall, '#000000', 0.28));
  // 지붕 (계단 삼각형) + 눈
  const rows = Math.ceil(wCells / 2) + 1;
  for (let r = 0; r < rows; r++) {
    const rw = w + u * 2 - r * u * 2;
    if (rw <= 0) break;
    const y = top - (r + 1) * u;
    pen.rect(left - u + r * u, y, rw, u, r >= rows - 3 || r === 0 ? SNOW : roof);
    if (r > 0 && r < rows - 3) {
      pen.rect(left - u + r * u, y, u, u, SNOW);
      pen.rect(left - u + r * u + rw - u, y, u, u, SNOW);
    }
  }
  // 굴뚝 + 연기
  const chx = left + w * 0.7;
  const chTop = top - rows * u * 0.6 - u * 2;
  pen.rect(chx, chTop, u * 2, u * 3, mix(roof, '#000000', 0.2));
  pen.rect(chx - u * 0.5, chTop, u * 3, u, SNOW);
  for (let k = 0; k < 5; k++) {
    const ph = (time * 0.35 + k / 5 + salt * 0.13) % 1;
    const sy = chTop - u - ph * u * 14;
    const sx = chx + u + Math.sin(ph * 6 + salt) * u * 1.5;
    const d = u * (1 + ph * 1.5);
    pen.rect(Math.round(sx), Math.round(sy), d, d, SNOW2, 0.5 * (1 - ph));
  }
  // 불 켜진 창문 (빛 번짐) + 문
  const win = (x: number, y: number) => {
    const glow = 0.8 + 0.2 * Math.sin(time * 1.7 + salt + x);
    pen.rect(x - u * 1.5, y - u * 1.5, u * 5, u * 5, WINDOW, 0.16 * glow);
    pen.rect(x, y, u * 2, u * 2, WINDOW);
    pen.rect(x, y, u, u, '#FFEAA7');
  };
  win(left + u * 2, top + u * 2);
  if (wCells >= 13) win(left + w - u * 6, top + u * 2);
  pen.rect(left + w / 2 - u, gy - u * 4, u * 2, u * 4, '#3A2418');
  pen.rect(left + w / 2 + u * 1.5, gy - u * 4, u, u, WINDOW); // 문 앞 등불
}

function pine(pen: Pen, x: number, base: number, hh: number, c: string, snow: boolean, pu: number) {
  const rows = Math.floor(hh / pu);
  for (let r = 0; r < rows; r++) {
    const t = r / rows;
    const band = (t * 3) % 1;
    const w = Math.round(((1 - t) * hh * 0.42 * (0.75 + 0.25 * (1 - band))) / pu) * pu;
    const y = base - (r + 1) * pu;
    pen.rect(x - w, y, w * 2 + pu, pu, snow && band < 0.25 && r > 1 ? SNOW2 : c);
  }
}

const BANDS = [SNOW, SNOW, SNOW, SNOW, SNOW2, SNOW2, '#9DB0D3', '#9DB0D3', '#7088B8', '#7088B8', '#4D669A', '#4D669A', '#34507F', '#34507F', '#23396A', '#1A2D58'];

function paintBackdrop(pen: Pen, g: TreeGeo, time: number) {
  const { W, H } = g;
  const gy = g.by + g.hFol * 0.06;
  pen.vgrad(0, 0, W, H, [
    [0, '#081228'],
    [0.5, '#12244A'],
    [Math.min(1, Math.max(0.6, gy / H)), '#263F72'],
  ]);
  if (gy < -g.hFol * 0.4) {
    // 트리가 화면 위로 다 지나갔다: 눈밭 아래 밤빛만
    pen.rect(0, 0, W, H, '#14264C');
    return;
  }
  starsField(pen, W, H, time);
  aurora(pen, g, time);
  const u = Math.max(2, Math.round(Math.min(W, 480) / 150));
  // 달: 트리 옆 (트리가 오른쪽에 있으면 오른쪽에)
  const mx = g.cx > W * 0.62 ? g.cx + g.hFol * 0.52 : g.cx - g.hFol * 0.52;
  moon(pen, Math.min(W - u * 8, Math.max(u * 8, mx)), g.by - g.hFol * 1.08, u);
  const pu = Math.max(2, g.dot * 0.9);
  // 먼 언덕
  const tops: number[] = [];
  for (let x = 0; x < W; x += pu) {
    const hh = Math.round((g.hFol * (0.16 + 0.07 * Math.sin(x * 0.012 + 1.3) + 0.04 * Math.sin(x * 0.031))) / pu) * pu;
    pen.rect(x, gy - hh, pu + 0.3, hh, '#2B4677');
    tops.push(x, gy - hh);
  }
  pen.rects('#B9C8E2', tops, pu + 0.3, pu);
  // 숲 두 겹 (넓은 화면이면 그루 수를 늘린다 — 폰 폭 390 에서 앱과 같다)
  const nBack = Math.max(16, Math.round((16 * W) / 390));
  for (let i = 0; i < nBack; i++) {
    const x = ((i + 0.3 * h(i, 61)) * W) / (nBack - 1);
    pine(pen, x, gy, g.hFol * (0.14 + 0.08 * h(i, 62)), '#1C3560', false, pu);
  }
  const nFront = Math.max(11, Math.round((11 * W) / 390));
  for (let i = 0; i < nFront; i++) {
    const x = ((i + 0.5 + 0.4 * (h(i, 63) - 0.5)) * W) / (nFront - 0.5);
    pine(pen, x, gy + pu, g.hFol * (0.18 + 0.1 * h(i, 64)), '#173A39', true, pu);
  }
  // 눈밭 — 아래로 갈수록 밤빛으로 (밑의 글자·버튼이 묻히지 않게)
  for (let b = 0; b < BANDS.length; b++) pen.rect(0, gy + b * pu * 1.5, W, pu * 1.5 + 0.5, BANDS[b]);
  const below = gy + BANDS.length * pu * 1.5;
  if (below < H) pen.rect(0, below, W, H - below, '#14264C');
  const lumps: number[] = [],
    streaks: number[] = [];
  for (let x = 0; x < W; x += pu) {
    const id = Math.round(x / pu);
    if (h(id, 65) < 0.4) lumps.push(x, gy - pu);
    if (h(id, 66) < 0.25) streaks.push(x, gy + pu * (2 + Math.floor(h(id, 67) * 4)));
  }
  pen.rects(SNOW, lumps, pu, pu);
  pen.rects(SNOW2, streaks, pu * 2, pu);
  // 집 네 채 (트리 양옆, 뒤쪽 것은 트리에 조금 가린다)
  const side = Math.max(g.rMax * 1.18, 0);
  house(pen, g.cx - side - pu * 6, gy - pu * 2, 9, 9, '#3F6FB0', '#2B3B5A', pu, 1, time);
  house(pen, g.cx + side + pu * 6, gy - pu * 2, 9, 10, '#CF9A52', '#5A3E2B', pu, 2, time);
  house(pen, g.cx - side - pu * 18, gy, 13, 11, '#B0563F', '#5A2E2B', pu, 0, time);
  house(pen, g.cx + side + pu * 18, gy, 13, 12, '#6E8F4A', '#34402B', pu, 3, time);
}

// ── 트리 ──────────────────────────────────────────────────────────────
function paintBody(pen: Pen, g: TreeGeo, yaw: number, time: number) {
  const { hFol: H, rMax: R, dot, proj } = g;
  const step = g.step; // 점 간격 (미리보기 그림은 성기게)
  const rows = Math.floor(H / step);
  // 몸통 그림자 실루엣
  const left: number[] = [],
    right: number[][] = [];
  for (let r = 0; r <= rows; r++) {
    const t = r / rows;
    const rad = R * tuftBase(t) * 0.97;
    left.push(...proj(-rad, t * H, 0));
    right.push(proj(rad, t * H, 0));
  }
  for (let i = right.length - 1; i >= 0; i--) left.push(right[i][0], right[i][1]);
  pen.poly(left, GREENS[0]);
  for (let k = 0; k < TIERS; k++) {
    const t = k / TIERS + 0.0001;
    const rad = R * tuftBase(t);
    const pts: number[] = [];
    for (let a = 0; a <= 24; a++) pts.push(...proj(rad * Math.cos((Math.PI * a) / 24), t * H - dot * 1.4, rad * Math.sin((Math.PI * a) / 24)));
    pts.push(...proj(0, t * H + H * 0.12, 0));
    pen.poly(pts, GREENS[0]);
  }

  const buckets = new Map<string, number[]>();
  const lights: [number, number, string, number][] = [];
  const lx = 0.4,
    ly = 0.55,
    lz = 0.73;
  const per = TAU / Math.max(1, STRANDS);
  const ps = step * 1.22; // 줄 사이 틈이 안 보이게 살짝 겹친다
  for (let r = 0; r <= rows; r++) {
    const t = r / rows;
    const u = t * TIERS;
    const k = Math.min(Math.floor(u), TIERS - 1);
    const f = u - k;
    const base = R * tuftBase(t);
    if (base < dot * 0.4) continue;
    const n = Math.max(3, Math.round((TAU * base * 1.12) / step));
    for (let i = 0; i < n; i++) {
      const th = ((i + (r % 2 === 1 ? 0.5 : 0)) * TAU) / n;
      const ph = th + yaw;
      const s = Math.sin(ph),
        c = Math.cos(ph);
      if (s < -0.15) continue;
      const tf = tuft(th, k);
      const edgeW = 1 - f * 0.75;
      const rad = base * (1 + 0.15 * tf * edgeW);
      const droop = f < 0.3 ? dot * 2.4 * tf * (1 - f / 0.3) : 0;
      const [px, py] = proj(rad * c, t * H - droop, rad * s);
      const id = r * 997 + i;
      if (s > 0.02 && i % 2 === 0 && f > 0.2) {
        const ga = th - t * TAU * 2.2;
        const gq = ((ga % per) + per) % per;
        if (gq * base < dot * 0.95) {
          lights.push([px, py, LIGHTS[(((i / 2) | 0) + r) % LIGHTS.length], 0.55 + 0.45 * Math.sin(time * 3 + id)]);
          continue;
        }
      }
      const nl = (c * lx + 0.45 * ly + s * lz) / 1.1;
      // 잎 뭉치: 가지 끝 하나를 둘로 나눈 덩어리마다 밝기가 조금씩 다르다
      const clump = Math.floor((th * tuftK(k) * 2) / TAU) * 7 + k * 131 + Math.floor(f * 4) * 17;
      const tex = (h(clump, 3) - 0.5) * 0.24 + (h(id, 4) - 0.5) * 0.08;
      let v = 0.3 + 0.42 * nl - 0.4 * f + 0.34 * tf * edgeW + tex;
      if (f > 0.78) v -= 0.12; // 윗단 가지 밑 그늘
      if (h(id, 5) < 0.05) v -= 0.25;
      const last = GREENS.length - 1;
      let idx = Math.min(last, Math.max(1, Math.round(v * last)));
      if (s < 0.18) idx = Math.min(last, Math.max(1, idx + (c > 0 ? 1 : -1))); // 가장자리: 빛 쪽은 밝게, 반대는 어둡게
      let col = GREENS[idx];
      if (s < 0.1 && c > 0 && h(id, 6) < 0.5) col = mix(col, RIM_A, 0.22);
      if (f < 0.18 && tf > 0.3 && h(id, 7) < 0.85) col = nl > -0.1 ? SNOW : '#B9C8E2';
      else if (f < 0.34 && tf > 0.62 && h(id, 9) < 0.35) col = SNOW;
      let xy = buckets.get(col);
      if (!xy) buckets.set(col, (xy = []));
      xy.push(px - ps / 2, py - ps / 2);
    }
  }
  for (const [col, xy] of buckets) pen.rects(col, xy, ps, ps);
  for (const [x, y, col, tw] of lights) {
    pen.rect(x - dot * 2.2, y - dot * 2.2, dot * 4.4, dot * 4.4, col, 0.1 * tw);
    pen.rect(x - dot * 1.3, y - dot * 1.3, dot * 2.6, dot * 2.6, col, 0.22 * tw);
    pen.rect(x - dot * 0.65, y - dot * 0.65, dot * 1.3, dot * 1.3, mix(col, '#FFFFFF', 0.35 * tw));
  }
}

const STAR_GRID = ['....#....', '....#....', '...###...', '#########', '.#######.', '..#####..', '..##.##..', '.##...##.', '.#.....#.'];

function paintTop(pen: Pen, g: TreeGeo, time: number) {
  const [cx, cy] = g.proj(0, g.hFol + g.dot * 3.2, 0);
  const u = g.dot * 1.25;
  const glow = 0.7 + 0.3 * Math.sin(time * 2);
  pen.glow(cx, cy, u * 15, '#FFC857', 0.16 * glow);
  pen.glow(cx, cy, u * 7, '#FFE08A', 0.38 * glow);
  for (let k = 0; k < 8; k++) {
    const a = (k * Math.PI) / 4;
    const len = (k % 2 === 0 ? 9 : 5.5) + 1.8 * Math.sin(time * 2.2 + k);
    for (let d = 5; d <= len; d += 1) {
      const px = Math.round(cx + Math.cos(a) * d * u),
        py = Math.round(cy + Math.sin(a) * d * u);
      pen.rect(px - u * 0.45, py - u * 0.45, u * 0.9, u * 0.9, STAR, 0.55 * (1 - (d - 5) / (len - 4)));
    }
  }
  for (let y = 0; y < STAR_GRID.length; y++)
    for (let x = 0; x < STAR_GRID[y].length; x++) {
      if (STAR_GRID[y][x] !== '#') continue;
      const inner = Math.abs(x - 4) + Math.abs(y - 4) <= 2;
      pen.rect(cx + (x - 4.5) * u, cy + (y - 4.5) * u, u, u, inner ? '#FFF6D6' : x > 4 && y > 3 ? '#E0A63A' : WINDOW);
    }
}

function gifts(pen: Pen, g: TreeGeo) {
  const d = g.dot;
  const gy = g.by + g.hFol * 0.08;
  const r = g.rMax;
  const gift = (x: number, wc: number, hc: number, box: string, ribbon: string) => {
    const w = wc * d,
      hh = hc * d;
    const L = g.cx + x,
      T = gy - hh,
      C = L + w / 2;
    pen.rect(L, T, w, hh, box);
    pen.rect(L, T, w, d, mix(box, '#FFFFFF', 0.25));
    pen.rect(L + w - w * 0.28, T + d, w * 0.28, hh - d, mix(box, '#000000', 0.25));
    pen.rect(C - d / 2, T, d, hh, ribbon);
    pen.rect(L, T + hh * 0.4, w, d, ribbon);
    pen.rect(C - d * 2, T - d, d * 1.5, d, ribbon);
    pen.rect(C + d * 0.5, T - d, d * 1.5, d, ribbon);
    pen.rect(C - d * 2.5, T - d * 2, d, d, ribbon);
    pen.rect(C + d * 1.5, T - d * 2, d, d, ribbon);
  };
  const envelope = (x: number, seal: string) => {
    const u = d * 0.8,
      w = 9 * u,
      hh = 6 * u;
    const L = g.cx + x,
      T = gy - hh;
    pen.rect(L, T, w, hh, PAPER);
    pen.rect(L, T + hh - u, w, u, PAPER_SHADOW);
    for (let k = 0; k < 3; k++) {
      pen.rect(L + (k + 1) * u, T + k * u, u, u, PAPER_SHADOW);
      pen.rect(L + w - (k + 2) * u, T + k * u, u, u, PAPER_SHADOW);
    }
    pen.rect(L + w / 2 - u, T + u * 2.5, u * 2, u * 2, seal);
  };
  gift(-r * 1.1, 8, 7, SEAL, WINDOW);
  envelope(-r * 0.72, SEAL);
  gift(-r * 0.5, 5, 4, SEA, SNOW);
  gift(r * 0.3, 7, 5, WINDOW, SEAL);
  envelope(r * 0.62, SEA);
  gift(r * 0.92, 5, 8, '#B79BFF', SNOW);
  envelope(-r * 0.08, '#5FBE63');
}

/** 화면 밖에서 편지가 날아와 트리에 걸린다 (걸리는 순간 반짝) */
function flyingLetters(pen: Pen, g: TreeGeo, time: number) {
  const u = Math.max(1.6, g.dot * 0.75);
  const grid = spriteOf(10);
  for (let i = 0; i < 4; i++) {
    const fromLeft = i % 2 === 0;
    const p0 = [fromLeft ? -u * 12 : g.W + u * 12, g.by - g.hFol * (0.95 + 0.12 * i)];
    const p2 = g.proj((fromLeft ? -1 : 1) * g.rMax * (0.22 + 0.06 * i), g.hFol * (0.3 + 0.12 * i), g.rMax * 0.4);
    const p1 = [(p0[0] + p2[0]) / 2, Math.min(p0[1], p2[1]) - g.hFol * 0.18];
    const at = (q: number) => {
      const a = (1 - q) * (1 - q),
        b = 2 * q * (1 - q),
        c = q * q;
      return [p0[0] * a + p1[0] * b + p2[0] * c, p0[1] * a + p1[1] * b + p2[1] * c];
    };
    const q = (time * 0.11 + i * 0.27) % 1;
    const a = q < 0.1 ? q / 0.1 : q > 0.88 ? (1 - q) / 0.12 : 1;
    for (let k = 1; k <= 6; k++) {
      const tq = q - k * 0.018;
      if (tq < 0) break;
      const [tx, ty] = at(tq);
      const sz = u * (k % 2 === 0 ? 1 : 0.6);
      pen.rect(Math.round(tx) - sz / 2, Math.round(ty) - sz / 2, sz, sz, STAR, a * 0.7 * (1 - k / 7));
    }
    const [x0, y0] = at(q);
    const color = i % 4 === 1 ? 3 : i % 4 === 2 ? 2 : 0;
    for (let y = 1; y < 8; y++)
      for (let x = 0; x < 9; x++) {
        const col = ornamentPixel(grid[y][x], color);
        if (col) pen.rect(x0 + (x - 4.5) * u, y0 + (y - 4) * u, u + 0.02, u + 0.02, col, a);
      }
    if (q > 0.86) {
      const burst = (q - 0.86) / 0.14;
      for (let k = 0; k < 6; k++) {
        const ang = (k * Math.PI) / 3;
        const bx = p2[0] + Math.cos(ang) * u * (3 + burst * 8),
          by = p2[1] + Math.sin(ang) * u * (3 + burst * 8);
        pen.rect(bx - u / 2, by - u / 2, u, u, STAR, 1 - burst);
      }
    }
  }
}

export const VILLAGE: TreeStyle = {
  id: 'village',
  heightScale: 0.88,
  radiusRatio: 0.43,
  profile: tuftBase,
  paintBackdrop,
  layout: VILLAGE_LAYOUT,
  paintBase: () => {},
  paintBody,
  paintTop,
  paintFront: (pen, g, time) => {
    gifts(pen, g);
    flyingLetters(pen, g, time);
  },
};
