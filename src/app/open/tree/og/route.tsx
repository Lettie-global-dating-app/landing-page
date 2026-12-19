import type { NextRequest } from 'next/server';
import { fetchPublicTree, withWish } from '@/lib/wishShare';
import { treeOgImage } from '../../wish/_tree/og';

/**
 * 트리 전체 미리보기 그림 (2026-12-19). /open/tree 의 og:image — ?l=<공유한 사람 언어>.
 * 파일 규칙(opengraph-image)은 주소 쿼리를 못 받아서 route 로 둔다. 카운터가 바뀌니 짧게 캐시.
 */
export async function GET(req: NextRequest) {
  const l = req.nextUrl.searchParams.get('l');
  const tree = await fetchPublicTree(60);
  const res = await treeOgImage(l && /^[a-zA-Z_]{2,6}$/.test(l) ? l : null, withWish(tree, null));
  res.headers.set('Cache-Control', 'public, max-age=600, s-maxage=600');
  res.headers.set('X-Robots-Tag', 'noindex');
  return res;
}
