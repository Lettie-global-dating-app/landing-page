import { NextResponse, type NextRequest } from 'next/server';
import { LOCALES, ROOT_LOCALE, RTL_LOCALES } from './i18n/config';
import { LANG_COOKIE, autoTarget, isBot, pickLocale } from './i18n/negotiate';

const SUPPORTED: readonly string[] = [ROOT_LOCALE, ...LOCALES];
const PREFIXED: ReadonlySet<string> = new Set(LOCALES);
const HTML_LANG_PASS = 'x-lettie-html-lang';

/**
 * 한국어 루트 페이지에 온 외국인을 그 사람 언어 페이지로 보낸다 (자세한 규칙은 i18n/negotiate.ts).
 * 언어가 붙은 URL(/en, /ja …)은 건드리지 않는다 — 그건 누군가 고른 언어다.
 */
export function middleware(req: NextRequest) {
  const seg = req.nextUrl.pathname.split('/')[1];
  if (PREFIXED.has(seg)) return htmlLang(req, seg);

  const chosen = req.cookies.get(LANG_COOKIE)?.value;
  let locale: string | null;
  if (chosen && SUPPORTED.includes(chosen)) {
    locale = chosen;
  } else {
    if (isBot(req.headers.get('user-agent'))) return NextResponse.next();
    locale = pickLocale(req.headers.get('accept-language'), SUPPORTED, 'en');
  }
  if (!locale || locale === ROOT_LOCALE) return NextResponse.next();

  const url = req.nextUrl.clone();
  url.pathname = autoTarget(req.nextUrl.pathname, locale, ROOT_LOCALE);
  if (url.pathname === req.nextUrl.pathname) return NextResponse.next();
  const res = NextResponse.redirect(url, 302);
  res.headers.set('Cache-Control', 'private, no-store');
  res.headers.set('Vary', 'Accept-Language, Cookie');
  return res;
}

/**
 * 언어별 페이지(/en, /ja …)의 <html lang> 을 그 언어로 고친다 — netlify/edge-functions/html-lang.mjs 의 Vercel 판 (2026-12-20).
 * 루트 레이아웃이 lang="ko" 하나만 그리므로 크롤러(빙·답변엔진)와 첫 렌더가 ko 를 봤다.
 * 정적 HTML 을 그대로 두려고 같은 주소를 한 번 더 받아(표시 헤더로 두 번째는 통과) 한 단어만 바꾼다. 실패하면 원래 응답.
 * 넷리파이(옛 주소)는 엣지 함수가 하므로 Vercel 에서만 돈다.
 */
async function htmlLang(req: NextRequest, locale: string): Promise<Response> {
  if (
    process.env.VERCEL !== '1' ||
    req.method !== 'GET' ||
    req.headers.has(HTML_LANG_PASS) ||
    req.headers.has('rsc') ||
    req.nextUrl.searchParams.has('_rsc') ||
    /\.[a-z0-9]+$/i.test(req.nextUrl.pathname)
  ) {
    return NextResponse.next();
  }
  try {
    const headers = new Headers(req.headers);
    headers.set(HTML_LANG_PASS, '1');
    headers.delete('if-none-match');
    headers.delete('if-modified-since');
    const res = await fetch(req.nextUrl.href, { headers, redirect: 'manual' });
    const type = res.headers.get('content-type') || '';
    if (res.status !== 200 || !type.includes('text/html')) return NextResponse.next();
    const html = await res.text();
    if (!html.includes('<html lang="ko"')) return NextResponse.next();
    const attrs = RTL_LOCALES.includes(locale) ? `lang="${locale}" dir="rtl"` : `lang="${locale}"`;
    const out = new Response(html.replace('<html lang="ko"', `<html ${attrs}`), { status: 200, headers: res.headers });
    out.headers.set('content-language', locale);
    out.headers.delete('content-length');
    out.headers.delete('content-encoding');
    out.headers.delete('etag');
    return out;
  } catch {
    return NextResponse.next();
  }
}

// 한국어 루트 페이지 + 언어별 페이지(html lang). /open(앱 링크)·/v2·/og·sitemap·robots·llms.txt 는 건드리지 않는다.
// 언어를 더하면 아래 두 정규식에도 넣는다(설정은 글자 그대로여야 해서 LOCALES 를 못 쓴다).
export const config = {
  matcher: [
    '/', '/faq', '/blog/:path*', '/guide/:path*', '/penpal-app', '/letter-map',
    '/:lang(en|es|pt|ja|fr|zh|de|hi|id|ru|it|bn|fil|tr|vi|th|ms|sw|pl|nl|uk|ro|el|cs|ar|fa|ur)',
    '/:lang(en|es|pt|ja|fr|zh|de|hi|id|ru|it|bn|fil|tr|vi|th|ms|sw|pl|nl|uk|ro|el|cs|ar|fa|ur)/:path*',
  ],
};
