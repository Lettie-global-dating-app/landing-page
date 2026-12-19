import { headers } from 'next/headers';
import { viewerLangFrom } from '@/lib/letterShare';
import { channelOf, type Channel } from '@/lib/storeLinks';
import { wishUiLang } from '@/lib/wishShareStrings';

export type Search = Promise<Record<string, string | string[] | undefined>> | undefined;

const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

/** 보는 사람 언어·기기, 설치 채널 (웹 공유로 퍼진 링크면 wishtree_web) */
export async function viewerOf(searchParams: Search, fallbackLang: string | null) {
  const [h, sp] = await Promise.all([headers(), searchParams ?? Promise.resolve({} as Record<string, string | string[] | undefined>)]);
  const viewerLang = viewerLangFrom(h.get('accept-language')) ?? fallbackLang ?? 'en';
  const ua = h.get('user-agent') ?? '';
  const platform = /iPhone|iPad|iPod/i.test(ua) ? ('ios' as const) : /Android/i.test(ua) ? ('android' as const) : ('other' as const);
  const c = channelOf(one(sp.c));
  const channel: Channel = c.startsWith('wishtree') ? c : 'wishtree';
  return { viewerLang, ui: wishUiLang(viewerLang), platform, channel, l: one(sp.l) ?? null };
}
