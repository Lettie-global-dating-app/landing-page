import { NextResponse, type NextRequest } from 'next/server';
import { APP_LANGS } from '@/lib/letterShare';
import { TOKEN_RE, fetchWishTranslation } from '@/lib/wishShare';

/**
 * 웹 소원 번역 (2026-12-19). 브라우저 → 여기 → 서버 공개 번역 API(/api/v2/public/wishes/{token}/translate).
 * 서버는 편지 웹 번역과 같은 IP 카운터(시간 30번)·하루 한도로 비용을 막는다 — 모든 요청이 넷리파이 IP 라 보는 사람 IP 를 넘긴다.
 */
const NO_STORE = { 'Cache-Control': 'no-store' };

export async function GET(req: NextRequest, { params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const to = req.nextUrl.searchParams.get('to') ?? '';
  if (!TOKEN_RE.test(token) || !APP_LANGS.includes(to)) return NextResponse.json({ error: 'bad_request' }, { status: 400, headers: NO_STORE });
  const ip = req.headers.get('x-nf-client-connection-ip') ?? req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? null;
  try {
    const r = await fetchWishTranslation(token, to, ip);
    if (!r.data) return NextResponse.json({ error: 'unavailable' }, { status: r.status === 404 ? 404 : r.status === 429 ? 429 : 502, headers: NO_STORE });
    // 같은 소원·같은 언어면 번역이 같다 — CDN 에 하루 두어 다시 묻지 않는다(번역 비용·IP 한도)
    return NextResponse.json(r.data, { headers: { 'Cache-Control': 'public, s-maxage=86400' } });
  } catch {
    return NextResponse.json({ error: 'unavailable' }, { status: 502, headers: NO_STORE });
  }
}
