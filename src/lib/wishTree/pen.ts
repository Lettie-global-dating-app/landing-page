/**
 * 소원 트리 그리기 도구 (2026-12-19). 같은 그림 코드로 브라우저 캔버스(돌아가는 트리)와
 * 공유 미리보기 SVG(opengraph-image)를 둘 다 그린다 — 앱 CustomPainter 를 한 번만 옮기려고.
 */
export interface Pen {
  /** 같은 색·같은 크기 네모 여러 개. xy = [왼쪽, 위, 왼쪽, 위, …] */
  rects(color: string, xy: number[], w: number, h: number, alpha?: number): void;
  rect(x: number, y: number, w: number, h: number, color: string, alpha?: number): void;
  strokeRect(x: number, y: number, w: number, h: number, color: string, alpha: number, lineWidth: number): void;
  /** 닫힌 다각형. pts = [x, y, x, y, …] */
  poly(pts: number[], color: string): void;
  /** 가운데서 퍼지는 빛 (color·alpha → 투명) */
  glow(cx: number, cy: number, r: number, color: string, alpha: number): void;
  /** 위→아래 색 띠 (하늘). stops = [[0..1, '#RRGGBB'], …] */
  vgrad(x: number, y: number, w: number, h: number, stops: [number, string][]): void;
}

export class CanvasPen implements Pen {
  constructor(private g: CanvasRenderingContext2D) {}
  rects(color: string, xy: number[], w: number, h: number, alpha = 1) {
    const g = this.g;
    g.globalAlpha = alpha;
    g.fillStyle = color;
    g.beginPath();
    for (let i = 0; i < xy.length; i += 2) g.rect(xy[i], xy[i + 1], w, h);
    g.fill();
    g.globalAlpha = 1;
  }
  rect(x: number, y: number, w: number, h: number, color: string, alpha = 1) {
    const g = this.g;
    g.globalAlpha = alpha;
    g.fillStyle = color;
    g.fillRect(x, y, w, h);
    g.globalAlpha = 1;
  }
  strokeRect(x: number, y: number, w: number, h: number, color: string, alpha: number, lineWidth: number) {
    const g = this.g;
    g.globalAlpha = alpha;
    g.strokeStyle = color;
    g.lineWidth = lineWidth;
    g.strokeRect(x, y, w, h);
    g.globalAlpha = 1;
  }
  poly(pts: number[], color: string) {
    const g = this.g;
    g.fillStyle = color;
    g.beginPath();
    g.moveTo(pts[0], pts[1]);
    for (let i = 2; i < pts.length; i += 2) g.lineTo(pts[i], pts[i + 1]);
    g.closePath();
    g.fill();
  }
  glow(cx: number, cy: number, r: number, color: string, alpha: number) {
    if (r <= 0 || alpha <= 0) return;
    const g = this.g;
    const gr = g.createRadialGradient(cx, cy, 0, cx, cy, r);
    gr.addColorStop(0, hexA(color, alpha));
    gr.addColorStop(1, hexA(color, 0));
    g.fillStyle = gr;
    g.beginPath();
    g.arc(cx, cy, r, 0, Math.PI * 2);
    g.fill();
  }
  vgrad(x: number, y: number, w: number, h: number, stops: [number, string][]) {
    const g = this.g;
    const gr = g.createLinearGradient(0, y, 0, y + h);
    for (const [o, c] of stops) gr.addColorStop(Math.max(0, Math.min(1, o)), c);
    g.fillStyle = gr;
    g.fillRect(x, y, w, h);
  }
}

const n1 = (v: number) => Math.round(v * 10) / 10;

/** SVG 문자열로 모은다. 같은 색 네모는 path 하나로 (미리보기 그림이 수천 개 점이라 크기를 줄인다). */
export class SvgPen implements Pen {
  private parts: string[] = [];
  private defs: string[] = [];
  private gid = 0;
  rects(color: string, xy: number[], w: number, h: number, alpha = 1) {
    if (!xy.length) return;
    let d = '';
    const W = n1(w),
      H = n1(h);
    for (let i = 0; i < xy.length; i += 2) d += `M${n1(xy[i])} ${n1(xy[i + 1])}h${W}v${H}h${-W}z`;
    this.parts.push(`<path fill="${color}"${alpha < 1 ? ` fill-opacity="${alpha.toFixed(2)}"` : ''} d="${d}"/>`);
  }
  rect(x: number, y: number, w: number, h: number, color: string, alpha = 1) {
    this.parts.push(`<rect x="${n1(x)}" y="${n1(y)}" width="${n1(w)}" height="${n1(h)}" fill="${color}"${alpha < 1 ? ` fill-opacity="${alpha.toFixed(2)}"` : ''}/>`);
  }
  strokeRect(x: number, y: number, w: number, h: number, color: string, alpha: number, lineWidth: number) {
    this.parts.push(`<rect x="${n1(x)}" y="${n1(y)}" width="${n1(w)}" height="${n1(h)}" fill="none" stroke="${color}" stroke-opacity="${alpha.toFixed(2)}" stroke-width="${lineWidth}"/>`);
  }
  poly(pts: number[], color: string) {
    let s = '';
    for (let i = 0; i < pts.length; i += 2) s += `${n1(pts[i])},${n1(pts[i + 1])} `;
    this.parts.push(`<polygon fill="${color}" points="${s.trim()}"/>`);
  }
  glow(cx: number, cy: number, r: number, color: string, alpha: number) {
    if (r <= 0 || alpha <= 0) return;
    const id = `gl${this.gid++}`;
    this.defs.push(`<radialGradient id="${id}"><stop offset="0" stop-color="${color}" stop-opacity="${alpha.toFixed(2)}"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></radialGradient>`);
    this.parts.push(`<circle cx="${n1(cx)}" cy="${n1(cy)}" r="${n1(r)}" fill="url(#${id})"/>`);
  }
  vgrad(x: number, y: number, w: number, h: number, stops: [number, string][]) {
    const id = `lg${this.gid++}`;
    this.defs.push(`<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${stops.map(([o, c]) => `<stop offset="${Math.max(0, Math.min(1, o)).toFixed(3)}" stop-color="${c}"/>`).join('')}</linearGradient>`);
    this.parts.push(`<rect x="${n1(x)}" y="${n1(y)}" width="${n1(w)}" height="${n1(h)}" fill="url(#${id})"/>`);
  }
  svg(w: number, h: number): string {
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" shape-rendering="crispEdges">${this.defs.length ? `<defs>${this.defs.join('')}</defs>` : ''}${this.parts.join('')}</svg>`;
  }
}

/** '#RRGGBB' + 투명도 → rgba() */
export function hexA(hex: string, a: number): string {
  const v = parseInt(hex.slice(1, 7), 16);
  return `rgba(${(v >> 16) & 255},${(v >> 8) & 255},${v & 255},${Math.max(0, Math.min(1, a)).toFixed(3)})`;
}

/** 두 색 섞기 (Flutter Color.lerp 처럼) */
export function mix(a: string, b: string, t: number): string {
  const x = parseInt(a.slice(1, 7), 16),
    y = parseInt(b.slice(1, 7), 16);
  const ch = (s: number) => Math.round(((x >> s) & 255) + (((y >> s) & 255) - ((x >> s) & 255)) * t);
  return '#' + ((ch(16) << 16) | (ch(8) << 8) | ch(0)).toString(16).padStart(6, '0');
}
