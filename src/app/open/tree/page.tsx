import type { Metadata } from 'next';
import { fetchPublicTree, withWish, TREE_CANONICAL, TREE_URL } from '@/lib/wishShare';
import { wishStrings, wishUiLang } from '@/lib/wishShareStrings';
import WishTreeExperience from '../wish/_tree/WishTreeExperience';
import { viewerOf, type Search } from '../wish/_tree/server';

/**
 * 크리스마스 소원 트리 전체 (2026-12-19). 웹의 「이 트리를 친구에게 공유하기」가 퍼뜨리는 주소 — /open/tree?c=wishtree_web&l=<공유한 사람 언어>.
 * 앱이 있으면 앱 링크(/open/*)라 앱의 트리가 열린다. 미리보기 그림 언어는 l(메신저 봇은 언어를 안 보낸다), 없으면 영어.
 * /open 아래 다른 주소와 같이 검색에는 내보내지 않는다.
 */
type Params = { searchParams?: Search };

export async function generateMetadata({ searchParams }: Params): Promise<Metadata> {
  const sp = (await searchParams) ?? {};
  const raw = Array.isArray(sp.l) ? sp.l[0] : sp.l;
  const lang = wishUiLang(raw && /^[a-zA-Z_]{2,6}$/.test(raw) ? raw : 'en');
  const s = wishStrings(lang);
  const title = s.ogTitleTree;
  // 권유 문구 없이 (12/19 대표): 소원이 걸려 있으면 「지금 N개국에서 소원 M개」만
  const tree = await fetchPublicTree();
  const nf = new Intl.NumberFormat(lang === 'fil' ? 'en' : lang.replace('_', '-'));
  const description = tree && tree.count > 0 ? s.counter.replace('%countries', nf.format(tree.countries)).replace('%count', nf.format(tree.count)) : undefined;
  const image = { url: `/open/tree/og?l=${lang}`, width: 1200, height: 630, alt: title };
  return {
    title: { absolute: title },
    description,
    robots: { index: false, follow: false },
    alternates: { canonical: TREE_CANONICAL },
    itunes: { appId: '6746454876', appArgument: TREE_URL },
    openGraph: { type: 'website', title, description, siteName: 'Lettie', url: TREE_CANONICAL, images: [image] },
    twitter: { card: 'summary_large_image', title, description, images: [image.url] },
  };
}

export default async function WishTreePage({ searchParams }: Params) {
  const tree = await fetchPublicTree();
  const v = await viewerOf(searchParams, null);
  return (
    <WishTreeExperience
      tree={withWish(tree, null)}
      sharedToken={null}
      missing={false}
      viewerLang={v.viewerLang}
      ui={v.ui}
      s={wishStrings(v.ui)}
      platform={v.platform}
      channel={v.channel}
    />
  );
}
