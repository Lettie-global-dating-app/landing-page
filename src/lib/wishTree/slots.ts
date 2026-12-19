/**
 * 장식 자리 — 앱과 같은 셈 (앱 lib/v2/season/wish_tree_painter.dart wishSlotTable · wishSlotHash · assignWishSlots, 12/19 확정).
 * 바꾸면 앱도 같이. 웹은 소원 id 대신 공유 토큰을 쓴다.
 *
 * 1) 고정 자리 80개: 트리를 여섯 단(k=0 바닥 … 5 꼭대기)으로 보고 아래 다섯 단만, 아래일수록 많이.
 *    바깥(가지 끝 f=0.05) k=0..4 마다 n=max(5,12−k) → 12·11·10·9·8 = 50, θ=(2π·m − 1.7·k)/n
 *    안쪽(단 가운데 f=0.48) k=0..4 마다 n=8−k → 8·7·6·5·4 = 30, θ=(2π·(m+0.5) − 1.7·k)/n
 * 2) 해시: FNV-1a 32비트 (UTF-16 코드 단위)
 * 3) id 오름차순(둘 다 숫자면 숫자, 아니면 문자열)으로 돌며 hash % 80 에서 시작, 찬 자리면 +1. 80개가 차면 나머지는 안 그린다.
 *    → 새 소원이 와도 먼저 걸린 소원 자리는 그대로, 둘이 겹치지 않는다.
 */

/** [단 k, 둘레 각도 θ, 단 안 높이 f] */
export const WISH_SLOTS: readonly [number, number, number][] = (() => {
  const out: [number, number, number][] = [];
  for (let k = 0; k < 5; k++) {
    const n = Math.max(5, 12 - k);
    for (let m = 0; m < n; m++) out.push([k, (2 * Math.PI * m - k * 1.7) / n, 0.05]);
  }
  for (let k = 0; k < 5; k++) {
    const n = 8 - k;
    for (let m = 0; m < n; m++) out.push([k, (2 * Math.PI * (m + 0.5) - k * 1.7) / n, 0.48]);
  }
  return out;
})();

export function wishSlotHash(id: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < id.length; i++) h = Math.imul(h ^ id.charCodeAt(i), 16777619) >>> 0;
  return h;
}

const NUM = /^[+-]?\d+$/;
function idOrder(a: string, b: string): number {
  if (NUM.test(a) && NUM.test(b)) return Number(a) - Number(b);
  return a < b ? -1 : a > b ? 1 : 0;
}

/**
 * [ids] 와 같은 순서로 자리 번호 (자리가 없으면 −1).
 * 웹만의 한 가지: 80개가 넘쳐도 [featured](공유한 소원)는 빠지지 않게, 넘친 몫에서 마지막 하나를 대신 뺀다.
 */
export function assignWishSlots(ids: readonly string[], featured?: string | null): number[] {
  const n = WISH_SLOTS.length;
  let order = ids.map((_, i) => i).sort((a, b) => idOrder(ids[a], ids[b]));
  if (order.length > n) {
    const fi = featured ? order.findIndex((i) => ids[i] === featured) : -1;
    order = order.slice(0, n);
    if (fi >= n) order[n - 1] = ids.indexOf(featured!);
  }
  const taken = new Uint8Array(n);
  const out = new Array<number>(ids.length).fill(-1);
  for (const i of order) {
    let slot = wishSlotHash(ids[i]) % n;
    while (taken[slot]) slot = (slot + 1) % n;
    taken[slot] = 1;
    out[i] = slot;
  }
  return out;
}
