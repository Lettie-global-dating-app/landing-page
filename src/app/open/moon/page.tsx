import type { Metadata } from 'next';
import { headers } from 'next/headers';
import strings from '@/data/moonShare.json';
import { appStoreLink, playLink } from '@/lib/storeLinks';

/**
 * 달토끼 마을 공유 링크 /open/moon (2026-12-28). 앱이 있으면 앱 링크(/open/*)라 앱의 마을이 열린다.
 * 여기 오는 사람은 앱이 없거나 옛 버전이다 → 설치로 안내한다. /open 아래 다른 주소와 같이 검색에는 내보내지 않는다.
 * 문구는 마을 화면의 번역(public/moon/i18n)에서 뽑아 둔 것이다.
 */
const S = strings as Record<string, { t: string; d: string }>;
const RTL = new Set(['ar', 'fa', 'he', 'ur']);

async function pick(): Promise<string> {
  const accept = (await headers()).get('accept-language') ?? '';
  for (const part of accept.split(',')) {
    const tag = part.split(';')[0].trim().toLowerCase();
    if (/^zh-(tw|hk|mo|hant)/.test(tag)) return 'zh_tw';
    const code = tag.split('-')[0];
    const lang = code === 'no' || code === 'nn' ? 'nb' : code === 'tl' ? 'fil' : code === 'iw' ? 'he' : code;
    if (S[lang]) return lang;
  }
  return 'en';
}

export async function generateMetadata(): Promise<Metadata> {
  const s = S[await pick()];
  const image = { url: '/images/moon/og-v1.png', width: 1200, height: 630, alt: s.t };
  return {
    title: { absolute: s.t },
    description: s.d,
    robots: { index: false, follow: false },
    alternates: { canonical: null },
    itunes: { appId: '6746454876', appArgument: 'https://lettie-penpal.com/open/moon' },
    openGraph: { type: 'website', title: s.t, description: s.d, siteName: 'Lettie', url: 'https://lettie-penpal.com/open/moon', images: [image] },
    twitter: { card: 'summary_large_image', title: s.t, description: s.d, images: [image.url] },
  };
}

export default async function OpenMoon() {
  const lang = await pick();
  const s = S[lang];
  const button = 'block rounded-xl bg-[#F5ECD8] py-3.5 text-[15px] font-semibold text-[#2B2418]';
  return (
    <main lang={lang.replace('_', '-')} dir={RTL.has(lang) ? 'rtl' : 'ltr'} className="relative min-h-screen overflow-hidden bg-[#0A142C] text-center text-[#F1EADB]">
      {/* eslint-disable-next-line @next/next/no-img-element -- 도트 그림은 다시 줄이지 않는다 */}
      <img src="/images/moon/village-v1.png" alt="" width={786} height={1704} className="absolute left-1/2 top-0 h-full w-full max-w-[520px] -translate-x-1/2 object-cover" />
      <div className="relative mx-auto flex min-h-screen max-w-[520px] flex-col justify-end px-5 pb-10">
        <div className="rounded-2xl bg-[#0A142C]/95 px-5 py-6">
          <h1 className="mb-1.5 text-[22px] font-bold">{s.t}</h1>
          <p className="mb-5 text-[14px] leading-relaxed text-[#B8BFD3]">{s.d}</p>
          <a href={appStoreLink('moon')} className={button}>
            App Store
          </a>
          <a href={playLink('moon')} className={`${button} mt-2.5`}>
            Google Play
          </a>
        </div>
      </div>
    </main>
  );
}
