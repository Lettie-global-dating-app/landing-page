import { fetchPublicTree, fetchPublicWish, withWish } from '@/lib/wishShare';
import { OG_SIZE, wishOgImage } from '../_tree/og';

/** 공유한 소원 미리보기 그림 (2026-12-19) — 그리는 법은 ../_tree/og.tsx */
export const size = OG_SIZE;
export const contentType = 'image/png';
export const alt = 'Lettie Christmas Wish Tree';

export default async function OgImage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const [shared, tree] = await Promise.all([fetchPublicWish(token), fetchPublicTree(60)]);
  return wishOgImage(shared?.wish ?? null, withWish(tree, shared));
}
