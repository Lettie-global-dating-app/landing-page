/**
 * 소원 장식 (2026-12-19 대표 「장식도 다양하게」): 모양 12개 × 색 8개. 서버 ornament 0..11 · ornamentColor 0..7.
 *
 * 그림 데이터는 앱 lib/v2/season/ornament_sprites.dart(mock/wish-tree-1219 c0a339b7, 트리 모양 시안 wish-tree-style)를 그대로 옮겼다
 * — 앱과 똑같이 보이게. 앱이 그 표를 바꾸면 SPRITES·PALETTE·FIXED 만 다시 옮긴다.
 *
 * 글자: '.' 빈칸 · 'c' 고른 색 · 'd' 어두운 쪽 · 'l' 밝은 쪽 · 'o' 테두리(어두운 쪽보다 더 어둡게)
 *      · 'R' 리본(고른 색이 금색이면 빨강, 아니면 금색) · 'g' 금 · 'G' 어두운 금 · 'w' 흰 반짝임 · 's' 쌓인 눈
 *      · 'b' 생강 과자 · 'B' 짙은 갈색 · 'k' 눈(점 하나 — 무섭지 않게) · 'p' 종이 · 'P' 종이 그늘
 * 매다는 곳은 언제나 맨 윗줄 가운데(x = 4).
 */
import { type Pen, mix } from './pen';

export const SPRITES: string[][] = [
  // 0 구슬
  ['...gGg...', '..ddddd..', '.dcllccd.', 'dclwcccdd', 'dclccccdd', 'dcccccddd', '.dcccddd.', '..ddddd..', '.........'],
  // 1 별
  ['....l....', '....l....', '...lcd...', 'llccccccd', '.lccwccd.', '..ccccd..', '..ccdcd..', '.cdd.ddd.', '.d.....d.'],
  // 2 종
  ['....g....', '...lcd...', '..lcccd..', '..lwccd..', '..lcccd..', '.lcccccd.', 'lccccccdd', '.ddddddd.', '....G....'],
  // 3 지팡이 사탕
  ['..ccww...', '.ww..cc..', '.cc..ww..', '.....cc..', '.....ww..', '.....cc..', '.....ww..', '.....cc..', '.....ww..'],
  // 4 선물 상자
  ['..RR.RR..', '..R.R.R..', '...RRR...', '.lllRlll.', '.lccRccd.', '.RRRRRRR.', '.cccRccd.', '.cccRccd.', '.ddddddd.'],
  // 5 눈송이
  ['....l....', '.l..c..l.', '..c.c.c..', '...ccc...', 'lcccwcccl', '...ccc...', '..c.c.c..', '.l..c..l.', '....l....'],
  // 6 하트
  ['....g....', '.cc...cc.', 'clwc.cccd', 'clccccccd', 'ccccccccd', '.cccccdd.', '..ccccd..', '...cdd...', '....d....'],
  // 7 양말
  ['.wwwwww..', '.wwwwww..', '..cccc...', '..lccc...', '..lccd...', '..lcccc..', '..lccccdd', '..cccccdd', '...dddd..'],
  // 8 진저브레드 — 얼굴은 점 두 개 + 웃는 입 (11/29 「무서운 눈 금지」)
  ['...bbb...', '..bkbkb..', '..bwwwb..', '...bbb...', '.bbbcbbb.', 'b..bbb..b', '...bcb...', '..bb.bb..', '.BB...BB.'],
  // 9 솔방울
  ['..c...c..', '...ccc...', '..bBbBb..', '.sbBbBbs.', '.bBbBbBb.', '.sbBbBbs.', '..bBbBb..', '..sbBbs..', '...bBb...'],
  // 10 편지 봉투 (레티)
  ['....g....', 'pPpppppPp', 'ppPpppPpp', 'pppcccppp', 'pppclcppp', 'ppppcpppp', 'ppppppppp', 'PPPPPPPPP', '.........'],
  // 11 우표 (레티)
  ['p.p.p.p.p', 'ppppppppp', '.plllllp.', 'pplclclpp', '.plccclp.', 'ppllcllpp', '.plllllp.', 'ppppppppp', 'p.p.p.p.p'],
];

/** 색 0..7 — [기본, 어두운 쪽, 밝은 쪽]: 빨강(인장) · 금색(창문) · 초록(땅) · 파랑(바다) · 분홍 · 보라 · 은색 · 하양(진주) */
export const PALETTE: [string, string, string][] = [
  ['#D9473A', '#A9332A', '#FF7A6B'],
  ['#FFC857', '#C98F2A', '#FFEAA7'],
  ['#5FBE63', '#3B8F44', '#9BE88E'],
  ['#3E7ED6', '#2A58A3', '#7FB2FF'],
  ['#F08DB0', '#C2607F', '#FFC2D6'],
  ['#B79BFF', '#8668D6', '#DCCBFF'],
  ['#C6D0E0', '#8C97AD', '#F4F8FF'],
  ['#E9E4F4', '#A29CBB', '#FFFFFF'],
];
export const ORNAMENT_COLORS = PALETTE.map((p) => p[0]);

const FIXED: Record<string, string> = {
  g: '#FFC857',
  G: '#C98F2A',
  w: '#F4F8FF',
  s: '#E6EEFA',
  b: '#C07A3E',
  B: '#7A4520',
  k: '#2B2418',
  p: '#F5ECD8',
  P: '#B99E6E',
};
const SHADOW = '#06120C';
const LANTERN = '#FFD27A';
const WINDOW = '#FFC857';
const STAR = '#FFEAA7';

const clampI = (v: number, n: number) => Math.min(n - 1, Math.max(0, Math.trunc(v) || 0));
export const spriteOf = (shape: number) => SPRITES[clampI(shape, SPRITES.length)];

/** 한 픽셀 색 (앱 ornamentPixel). 빈칸이면 null. */
export function ornamentPixel(ch: string, color: number): string | null {
  const c = clampI(color, PALETTE.length);
  const pal = PALETTE[c];
  switch (ch) {
    case '.':
      return null;
    case 'c':
      return pal[0];
    case 'd':
      return pal[1];
    case 'l':
      return pal[2];
    case 'o':
      return mix(pal[1], '#000000', 0.35);
    case 'R':
      return c === 1 ? PALETTE[0][0] : PALETTE[1][0];
    default:
      return FIXED[ch] ?? null;
  }
}

/**
 * 장식 한 개. [hx, top] = 매다는 곳(윗줄 가운데), [unit] = 픽셀 한 칸.
 * [dim] 0~1: 트리 옆구리로 돌아간 장식은 어둡게.
 * [worry] 면 같은 장식에 작은 등불 빛 — 따뜻한 빛 + 테두리를 도는 등불 알 여덟 개(앱 ornament_paint.dart).
 * [glow] 면 크게 빛낸다(열린·공유된 소원).
 */
export function paintOrnament(
  pen: Pen,
  hx: number,
  top: number,
  unit: number,
  shape: number,
  color: number,
  o: { dim?: number; worry?: boolean; glow?: boolean; time?: number; seed?: number } = {},
): { cx: number; cy: number } {
  const grid = spriteOf(shape);
  const dim = Math.min(1, Math.max(0, o.dim ?? 0));
  const time = o.time ?? 0,
    seed = o.seed ?? 0;
  const cx = hx,
    cy = top + unit * 4.5;
  if (o.worry || o.glow) pen.glow(cx, cy, unit * 9, LANTERN, 0.42 * (1 - dim));
  if (o.worry) {
    const d = Math.max(1, unit * 0.9);
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4 + time * 0.6;
      const tw = 0.55 + 0.45 * Math.sin(time * 3 + i * 1.7 + seed);
      const ox = cx + Math.cos(a) * unit * 5.6,
        oy = cy + Math.sin(a) * unit * 5.6;
      pen.rect(ox - d / 2, oy - d / 2, d, d, i % 2 === 0 ? WINDOW : STAR, (0.95 - 0.55 * dim) * tw);
    }
  }
  const left = hx - 4.5 * unit;
  const byColor = new Map<string, number[]>();
  for (let y = 0; y < grid.length; y++)
    for (let x = 0; x < grid[y].length; x++) {
      let col = ornamentPixel(grid[y][x], color);
      if (!col) continue;
      if (dim > 0) col = mix(col, SHADOW, dim * 0.5);
      let xy = byColor.get(col);
      if (!xy) byColor.set(col, (xy = []));
      xy.push(left + x * unit, top + y * unit);
    }
  for (const [col, xy] of byColor) pen.rects(col, xy, unit + 0.02, unit + 0.02);
  return { cx, cy };
}
