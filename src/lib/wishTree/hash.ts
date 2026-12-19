/**
 * 앱 lib/v2/season/winter_paint.dart hash01 · wish_tree.dart _idHash 를 그대로 (Dart 64비트 곱의 아래 31비트 = Math.imul 의 아래 31비트).
 * 같은 숫자를 넣으면 앱과 같은 점·같은 자리가 나온다.
 */
export function hash01(i: number, salt = 0): number {
  let h = (Math.imul(i, 374761393) + Math.imul(salt, 668265263)) & 0x7fffffff;
  h = Math.imul(h ^ (h >>> 13), 1274126177) & 0x7fffffff;
  return (h & 0xffff) / 0xffff;
}

/** 소원 하나의 자리는 토큰으로 — 목록 순서가 바뀌어도 장식이 제자리에 있다. */
export function idHash(id: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < id.length; i++) h = Math.imul(h ^ id.charCodeAt(i), 0x01000193) & 0x7fffffff;
  return h;
}
