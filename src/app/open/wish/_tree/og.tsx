import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { countryName, fill } from '@/lib/letterShare';
import { clampText, type PublicTree, type PublicWish } from '@/lib/wishShare';
import { type WishStrings, wishStrings, wishUiLang } from '@/lib/wishShareStrings';
import { SvgPen, frontYaw, paintOrnament, paintSky, paintSnow, paintWishTree } from '@/lib/wishTree/render';

/**
 * 소원 트리 공유 미리보기 그림 (2026-12-19). 카카오톡·메신저·SNS 에 링크를 붙이면 뜬다.
 * 밤하늘 + 앱과 같은 도트 트리(공유한 소원이 정면에서 크게 빛남) + 큰 카운터 「지금 N개국에서 소원 M개」 + 소원 종이(장식 크게).
 * 글꼴은 웹 편지 미리보기와 같은 라틴·한글 부분집합 — 그 밖의 글자(일본어·이모지…)만 있는 말은 영어 문장으로 그린다.
 */
export const OG_SIZE = { width: 1200, height: 630 };

const ROOT = process.cwd();
const C = { sky0: '#0A142C', sky1: '#102040', ink: '#F1EADB', ink2: '#B8BFD3', sand: '#CFA86C', window: '#FFC857', paper: '#F5ECD8', paperInk: '#2B2418', paperInk2: '#6B5F4B', seal: '#A9332A', sea: '#2E5FA8' };

/** 미리보기 글꼴에 있는 글자 (라틴·일반 문장부호·한글) */
const OK = /[\u0020-\u024F\u2000-\u206F\uAC00-\uD7A3\u3131-\u3163]/;
const drawable = (t: string) => Array.from(t).every((c) => OK.test(c));

/** 그릴 수 없는 글자(이모지 등)를 빼고, 많이 빠지면(20% 넘게) 그리지 않는다 */
function drawableText(t: string): string | null {
  const cs = Array.from(t.replace(/\s+/g, ' ').trim());
  const kept = cs.filter((c) => OK.test(c));
  const out = kept.join('').replace(/\s+/g, ' ').trim();
  return out && kept.length >= cs.length * 0.8 ? out : null;
}

const svgUri = (svg: string) => `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`;

/** 배경: 별 + 눈 (멈춘 한 장면) */
function skySvg(): string {
  const pen = new SvgPen();
  paintSky(pen, 1200, 630, 1.3);
  paintSnow(pen, 1200, 630, 7.7);
  return svgUri(pen.svg(1200, 630));
}

/** 트리: 공유한 소원을 정면에 두고 크게 빛나게 */
function treeSvg(wishes: PublicWish[], openToken: string | null, w: number, h: number): string {
  const pen = new SvgPen();
  paintWishTree(pen, w, h, { yaw: openToken ? frontYaw(openToken) : 0.6, time: 0.4, wishes, openToken, baseY: 0.88, heightFactor: 0.8 });
  return svgUri(pen.svg(w, h));
}

function ornamentSvg(shape: number, color: number, worry: boolean, size: number): string {
  const pen = new SvgPen();
  const u = size / 14;
  paintOrnament(pen, size / 2, size / 2 - 4.5 * u, u, shape, color, { worry, time: 0.6 });
  return svgUri(pen.svg(size, size));
}

async function fonts() {
  const [bold, medium, pixel] = await Promise.all([
    readFile(join(ROOT, 'src/assets/og-fonts/Pretendard-Bold-og.otf')),
    readFile(join(ROOT, 'src/assets/og-fonts/Pretendard-Medium-og.otf')),
    readFile(join(ROOT, 'src/assets/og-fonts/Galmuri11-og.ttf')),
  ]);
  return [
    { name: 'Pretendard', data: bold, weight: 700 as const, style: 'normal' as const },
    { name: 'Pretendard', data: medium, weight: 500 as const, style: 'normal' as const },
    { name: 'Galmuri', data: pixel, weight: 400 as const, style: 'normal' as const },
  ];
}

/** 글꼴로 그릴 수 있는 화면 글자 (안 되면 영어) */
function ogStrings(lang: string | null): { lang: string; s: WishStrings } {
  const want = wishUiLang(lang);
  const s = wishStrings(want);
  return drawable(s.counter + s.ogTitleTree + s.wish + s.worry + s.ogLine) ? { lang: want, s } : { lang: 'en', s: wishStrings('en') };
}

function Counter({ s, count, countries, lang, size }: { s: WishStrings; count: number; countries: number; lang: string; size: number }) {
  const nf = new Intl.NumberFormat(lang === 'fil' ? 'en' : lang);
  // 낱말마다 묶어 줄을 바꾼다 (한 줄이 넘치면 낱말 사이에서만) — 숫자는 금색
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', fontFamily: 'Pretendard', fontWeight: 700, fontSize: size, lineHeight: 1.2, letterSpacing: -1.2, color: C.ink }}>
      {s.counter.split(' ').map((word, i) => (
        <div key={i} style={{ display: 'flex', marginRight: size * 0.26 }}>
          {word
            .split(/(%countries|%count)/)
            .filter(Boolean)
            .map((p, j) =>
              p === '%count' || p === '%countries' ? (
                <span key={j} style={{ color: C.window }}>
                  {nf.format(p === '%count' ? count : countries)}
                </span>
              ) : (
                <span key={j}>{p}</span>
              ),
            )}
        </div>
      ))}
    </div>
  );
}

/** 픽셀 글꼴 부분집합에 가운뎃점이 없어 금색 네모로 나눈다 */
const Eyebrow = () => (
  <div style={{ display: 'flex', alignItems: 'center', fontFamily: 'Galmuri', fontSize: 24, letterSpacing: 4, color: C.sand }}>
    <span>LETTIE</span>
    <div style={{ width: 8, height: 8, background: C.window, margin: '0 14px 0 10px' }} />
    <span>CHRISTMAS WISH TREE</span>
  </div>
);

/** 공유한 소원 하나 */
export async function wishOgImage(shared: PublicWish | null, tree: PublicTree): Promise<ImageResponse> {
  const { lang, s } = ogStrings(shared?.lang ?? null);
  const treeW = 540;
  const [sky, treeImg, f] = await Promise.all([Promise.resolve(skySvg()), Promise.resolve(treeSvg(tree.wishes, shared?.token ?? null, treeW, 630)), fonts()]);
  if (!shared) return treeOgFrom(lang, s, tree, sky, treeImg, f);

  const worry = shared.kind === 'WORRY';
  const placeRaw = countryName(shared.countryCode, lang) ?? '';
  const place = drawable(placeRaw) ? placeRaw : countryName(shared.countryCode, 'en') ?? '';
  const nick = shared.nickname && drawableText(shared.nickname);
  const name = nick || (place ? fill(s.anonName, { place }) : 'Lettie');
  const text = drawableText(shared.content);
  const cjkish = /[\uAC00-\uD7A3]/.test(text ?? '');
  const body = text ? clampText(text, cjkish ? 58 : 92) : null;
  const ornament = ornamentSvg(shared.ornament, shared.ornamentColor, worry, 150);

  return new ImageResponse(
    (
      <div style={{ width: 1200, height: 630, display: 'flex', position: 'relative', background: `linear-gradient(180deg, ${C.sky1} 0%, ${C.sky0} 100%)` }}>
        <img alt="" src={sky} width={1200} height={630} style={{ position: 'absolute', left: 0, top: 0 }} />
        <img alt="" src={treeImg} width={treeW} height={630} style={{ position: 'absolute', right: 0, top: 0 }} />
        <div style={{ position: 'absolute', left: 64, top: 52, width: 640, display: 'flex', flexDirection: 'column' }}>
          <Eyebrow />
          <div style={{ marginTop: 14, display: 'flex' }}>
            {tree.count > 0 ? (
              <Counter s={s} count={tree.count} countries={tree.countries} lang={lang} size={46} />
            ) : (
              <div style={{ fontFamily: 'Pretendard', fontWeight: 700, fontSize: 46, color: C.ink }}>{s.ogTitleTree}</div>
            )}
          </div>
          <div style={{ marginTop: 26, display: 'flex', flexDirection: 'column', background: C.paper, borderRadius: 22, padding: '22px 28px 26px 22px', boxShadow: '0 18px 40px rgba(6,13,30,0.45)' }}>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <img alt="" src={ornament} width={150} height={150} style={{ margin: '-14px 4px -14px -10px' }} />
              <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
                <div style={{ display: 'flex' }}>
                  <div style={{ fontFamily: 'Pretendard', fontWeight: 700, fontSize: 24, color: worry ? C.sea : C.seal, background: worry ? 'rgba(62,126,214,0.14)' : 'rgba(217,71,58,0.12)', borderRadius: 8, padding: '4px 12px' }}>
                    {worry ? s.worry : s.wish}
                  </div>
                </div>
                <div style={{ marginTop: 10, fontFamily: 'Pretendard', fontWeight: 700, fontSize: 30, color: C.paperInk, lineHeight: 1.25 }}>{name}</div>
                {place && name.indexOf(place) < 0 && <div style={{ marginTop: 2, fontFamily: 'Pretendard', fontWeight: 500, fontSize: 22, color: C.paperInk2 }}>{place}</div>}
              </div>
            </div>
            {body ? (
              <div style={{ marginTop: 12, fontFamily: 'Pretendard', fontWeight: 500, fontSize: 31, lineHeight: 1.45, color: C.paperInk, wordBreak: 'keep-all' }}>{`“${body}”`}</div>
            ) : (
              <div style={{ marginTop: 12, fontFamily: 'Pretendard', fontWeight: 500, fontSize: 28, color: C.paperInk2 }}>{s.ogLine}</div>
            )}
          </div>
          {tree.count > 0 && <div style={{ marginTop: 18, fontFamily: 'Pretendard', fontWeight: 700, fontSize: 26, color: C.ink2 }}>{s.ogTitleTree}</div>}
        </div>
      </div>
    ),
    { ...OG_SIZE, fonts: f },
  );
}

function treeOgFrom(lang: string, s: WishStrings, tree: PublicTree, sky: string, treeImg: string, f: Awaited<ReturnType<typeof fonts>>): ImageResponse {
  const row = [0, 1, 6, 4, 10, 11].map((shape, i) => ornamentSvg(shape, [0, 1, 4, 2, 7, 3][i], shape === 6, 96));
  return new ImageResponse(
    (
      <div style={{ width: 1200, height: 630, display: 'flex', position: 'relative', background: `linear-gradient(180deg, ${C.sky1} 0%, ${C.sky0} 100%)` }}>
        <img alt="" src={sky} width={1200} height={630} style={{ position: 'absolute', left: 0, top: 0 }} />
        <img alt="" src={treeImg} width={540} height={630} style={{ position: 'absolute', right: 0, top: 0 }} />
        <div style={{ position: 'absolute', left: 64, top: 64, width: 640, display: 'flex', flexDirection: 'column' }}>
          <Eyebrow />
          <div style={{ marginTop: 18, fontFamily: 'Pretendard', fontWeight: 700, fontSize: 36, lineHeight: 1.25, color: C.ink2, wordBreak: 'keep-all' }}>{s.ogTitleTree}</div>
          {tree.count > 0 && (
            <div style={{ marginTop: 14, display: 'flex' }}>
              <Counter s={s} count={tree.count} countries={tree.countries} lang={lang} size={54} />
            </div>
          )}
          <div style={{ marginTop: 26, display: 'flex' }}>
            {row.map((src, i) => (
              <img key={i} alt="" src={src} width={96} height={96} style={{ marginRight: 4 }} />
            ))}
          </div>
          <div style={{ marginTop: 18, fontFamily: 'Pretendard', fontWeight: 500, fontSize: 28, color: C.ink2, wordBreak: 'keep-all' }}>{s.ogLine}</div>
        </div>
      </div>
    ),
    { ...OG_SIZE, fonts: f },
  );
}

/** 트리 전체 (/open/tree) */
export async function treeOgImage(langRaw: string | null, tree: PublicTree): Promise<ImageResponse> {
  const { lang, s } = ogStrings(langRaw);
  const [f] = await Promise.all([fonts()]);
  return treeOgFrom(lang, s, tree, skySvg(), treeSvg(tree.wishes, null, 540, 630), f);
}
