import type { Metadata } from 'next';
import { countryName, fill } from '@/lib/letterShare';
import { clampText, fetchPublicTree, fetchPublicWish, withWish, WISH_CANONICAL_BASE, WISH_SHARE_BASE } from '@/lib/wishShare';
import { wishStrings, wishUiLang } from '@/lib/wishShareStrings';
import WishTreeExperience from '../_tree/WishTreeExperience';
import { viewerOf, type Search } from '../_tree/server';

/**
 * 웹으로 공유한 크리스마스 소원 (2026-12-19). 앱이 있으면 이 주소(앱 링크 /open/*)가 앱의 그 소원을 열고,
 * 없으면 여기서 돌아가는 트리와 그 소원을 보여 주고 앱으로 이끈다.
 * 화면 언어는 보는 사람의 브라우저 언어, 미리보기(OG)는 소원을 쓴 사람의 언어 — 메신저 봇은 언어를 안 보낸다.
 * 사용자 글이라 검색에는 내보내지 않는다(noindex, 편지 웹 공유와 같다).
 */
type Params = { params: Promise<{ token: string }>; searchParams?: Search };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { token } = await params;
  const shared = await fetchPublicWish(token);
  const s = wishStrings(wishUiLang(shared?.wish.lang));
  const url = `${WISH_CANONICAL_BASE}${token}`;
  const base: Metadata = {
    robots: { index: false, follow: false },
    alternates: { canonical: url },
    // 사파리 위쪽 앱 배너: 앱이 있으면 「열기」가 이 소원 주소를 앱에 넘긴다
    itunes: { appId: '6746454876', appArgument: `${WISH_SHARE_BASE}${token}` },
  };
  if (!shared) return { ...base, title: { absolute: s.ogTitleTree } };
  const w = shared.wish;
  const place = countryName(w.countryCode, wishUiLang(w.lang)) ?? '';
  const name = w.nickname || (place ? fill(s.anonName, { place }) : 'Lettie');
  const title = `${fill(w.kind === 'WORRY' ? s.ogTitleWorry : s.ogTitleWish, { name })} · Lettie`;
  const description = `“${clampText(w.content.replace(/\s+/g, ' '), 90)}”`; // 권유 문구 없이 소원 글만 (12/19 대표)
  return {
    ...base,
    title: { absolute: title },
    description,
    openGraph: { type: 'article', title, description, siteName: 'Lettie', url },
    twitter: { card: 'summary_large_image', title, description },
  };
}

export default async function SharedWishPage({ params, searchParams }: Params) {
  const { token } = await params;
  const [shared, tree] = await Promise.all([fetchPublicWish(token), fetchPublicTree()]);
  const v = await viewerOf(searchParams, shared?.wish.lang ?? null);
  return (
    <WishTreeExperience
      tree={withWish(tree, shared)}
      sharedToken={token}
      missing={!shared}
      viewerLang={v.viewerLang}
      ui={v.ui}
      s={wishStrings(v.ui)}
      platform={v.platform}
      channel={v.channel}
    />
  );
}
