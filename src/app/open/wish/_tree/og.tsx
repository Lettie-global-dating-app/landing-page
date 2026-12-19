import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { countryName, fill } from '@/lib/letterShare';
import { clampText, type PublicTree, type PublicWish } from '@/lib/wishShare';
import { type WishStrings, wishStrings, wishUiLang } from '@/lib/wishShareStrings';
import { SvgPen, frontYaw, paintOrnament, paintScene, paintSnow, type Box } from '@/lib/wishTree/render';

/**
 * 소원 트리 공유 미리보기 그림 (2026-12-19). 카카오톡·메신저·SNS 에 링크를 붙이면 뜬다.
 * 「동화 마을」 한 장면(오로라·달·숲·불 켜진 집·눈밭) 오른쪽에 트리가 주인공으로 서고, 왼쪽엔 카운터 「지금 N개국에서 소원 M개」.
 * 소원 링크는 그 위에 소원 글을 작게(3줄에서 「…」) — 큰 제목·권유 문구는 넣지 않는다(12/19 대표).
 * 글꼴은 웹 편지 미리보기와 같은 라틴·한글 부분집합 — 그 밖의 글자(일본어·이모지…)만 있는 말은 영어 문장으로 그린다.
 * 비용: 글꼴·배경·눈·장식 줄은 한 번 만들어 프로세스에 두고, 트리 잎 점은 성기게(density) 그린다.
 */
export const OG_SIZE = { width: 1200, height: 630 };
const W = OG_SIZE.width,
  H = OG_SIZE.height;

const ROOT = process.cwd();
const C = { sky0: '#0A142C', ink: '#F1EADB', ink2: '#C3CAE0', sand: '#CFA86C', window: '#FFC857', worry: '#9FC4F0' };

/** 트리 자리: 오른쪽 절반을 꽉 채운다 */
const TREE_BOX: Box = { x: 600, y: 0, w: 600, h: H };
const TREE = { box: TREE_BOX, baseY: 0.86, heightFactor: 0.84 };
/** 멈춘 한 순간 — 왼쪽 편지 하나는 막 걸리며 반짝, 다른 하나는 글 위(그림 위 끝)를 지나는 때라 글을 가리지 않는다 */
const OG_TIME = 8.18;
/** 미리보기 트리에 거는 장식 수 (가져오기는 화면과 같은 80개, 그림은 잘라서) */
const OG_WISHES = 60;

/** 소원 링크 미리보기 캐시 — 소원은 거의 안 바뀌고 카운터만 바뀐다 */
export const WISH_OG_CACHE = 'public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400';
/** 트리 미리보기 캐시 — 카운터가 바뀌니 10분 */
export const TREE_OG_CACHE = 'public, max-age=600, s-maxage=600, stale-while-revalidate=3600';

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

// ── 한 번 만들어 두는 것 (프로세스 전역) ────────────────────────────────
type Font = { name: string; data: Buffer; weight: 400 | 500 | 700; style: 'normal' };
let fontsP: Promise<Font[]> | null = null;
function fonts(): Promise<Font[]> {
  fontsP ??= Promise.all([
    readFile(join(ROOT, 'src/assets/og-fonts/Pretendard-Bold-og.otf')),
    readFile(join(ROOT, 'src/assets/og-fonts/Pretendard-Medium-og.otf')),
    readFile(join(ROOT, 'src/assets/og-fonts/Galmuri11-og.ttf')),
  ]).then(
    ([bold, medium, pixel]) => [
      { name: 'Pretendard', data: bold, weight: 700, style: 'normal' },
      { name: 'Pretendard', data: medium, weight: 500, style: 'normal' },
      { name: 'Galmuri', data: pixel, weight: 400, style: 'normal' },
    ],
    (e) => {
      fontsP = null;
      throw e;
    },
  );
  return fontsP;
}

let backdropUri: string | null = null;
/** 하늘·오로라·달·숲·집·눈밭 (모든 그림이 같다) */
function backdrop(): string {
  if (!backdropUri) {
    const pen = new SvgPen();
    paintScene(pen, W, H, { ...TREE, yaw: 0, time: OG_TIME, wishes: [], tree: false, snow: false });
    backdropUri = svgUri(pen.svg(W, H));
  }
  return backdropUri;
}

let snowUri: string | null = null;
/** 트리 앞에 내리는 눈 */
function snow(): string {
  if (!snowUri) {
    const pen = new SvgPen();
    paintSnow(pen, W, H, 7.7);
    snowUri = svgUri(pen.svg(W, H));
  }
  return snowUri;
}

const ornamentCache = new Map<string, string>();
function ornamentSvg(shape: number, color: number, worry: boolean, size: number): string {
  const key = `${shape}.${color}.${worry ? 1 : 0}.${size}`;
  let uri = ornamentCache.get(key);
  if (!uri) {
    const pen = new SvgPen();
    const u = size / 14;
    paintOrnament(pen, size / 2, size / 2 - 4.5 * u, u, shape, color, { worry, time: 0.6 });
    uri = svgUri(pen.svg(size, size));
    ornamentCache.set(key, uri);
  }
  return uri;
}

/** 트리·장식·별·선물·날아오는 편지 (배경 투명). 공유한 소원은 잘 보이는 자리에서 정면 살짝 왼쪽(글 쪽)으로. */
function treeLayer(wishes: PublicWish[], featured: string | null): string {
  const pen = new SvgPen();
  const list = wishes.slice(0, OG_WISHES);
  if (featured && !list.some((w) => w.token === featured)) {
    const f = wishes.find((w) => w.token === featured);
    if (f) list.unshift(f);
  }
  const yaw = featured ? frontYaw(featured, list, featured) + 0.3 : 0.6;
  paintScene(pen, W, H, { ...TREE, yaw, time: OG_TIME, wishes: list, openToken: featured, featuredToken: featured, backdrop: false, snow: false, density: 0.7 });
  return svgUri(pen.svg(W, H));
}

/** 글꼴로 그릴 수 있는 화면 글자 (안 되면 영어) */
function ogStrings(lang: string | null): { lang: string; s: WishStrings } {
  const want = wishUiLang(lang);
  const s = wishStrings(want);
  return drawable(s.counter + s.treeTitle + s.wish + s.worry) ? { lang: want, s } : { lang: 'en', s: wishStrings('en') };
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

/** 카운터 (소원이 아직 0개면 트리 이름) */
function Headline({ s, tree, lang, size }: { s: WishStrings; tree: PublicTree; lang: string; size: number }) {
  return tree.count > 0 ? (
    <Counter s={s} count={tree.count} countries={tree.countries} lang={lang} size={size} />
  ) : (
    <div style={{ fontFamily: 'Pretendard', fontWeight: 700, fontSize: size, lineHeight: 1.2, letterSpacing: -1.2, color: C.ink, wordBreak: 'keep-all' }}>{s.treeTitle}</div>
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

const Dot = () => <div style={{ width: 5, height: 5, background: C.ink2, margin: '0 10px', opacity: 0.7 }} />;

function Scene({ tree, children }: { tree: string; children: React.ReactNode }) {
  return (
    <div style={{ width: W, height: H, display: 'flex', position: 'relative', background: C.sky0 }}>
      <img alt="" src={backdrop()} width={W} height={H} style={{ position: 'absolute', left: 0, top: 0 }} />
      <img alt="" src={tree} width={W} height={H} style={{ position: 'absolute', left: 0, top: 0 }} />
      <img alt="" src={snow()} width={W} height={H} style={{ position: 'absolute', left: 0, top: 0 }} />
      <div style={{ position: 'absolute', left: 64, top: 64, width: 540, display: 'flex', flexDirection: 'column' }}>{children}</div>
    </div>
  );
}

/** 공유한 소원 하나 — 트리가 주인공, 소원 글은 작게 위에 */
export async function wishOgImage(shared: PublicWish | null, tree: PublicTree): Promise<ImageResponse> {
  const { lang, s } = ogStrings(shared?.lang ?? null);
  if (!shared) return treeOgFrom(lang, s, tree, WISH_OG_CACHE);
  const f = await fonts();
  const worry = shared.kind === 'WORRY';
  const placeRaw = countryName(shared.countryCode, lang) ?? '';
  const place = drawable(placeRaw) ? placeRaw : countryName(shared.countryCode, 'en') ?? '';
  const nick = shared.nickname && drawableText(shared.nickname);
  const name = nick || (place ? fill(s.anonName, { place }) : 'Lettie');
  const text = drawableText(shared.content);
  const body = text ? clampText(text, 160) : null; // 3줄에서 접는 건 lineClamp, 이건 그리기 전 상한

  return new ImageResponse(
    (
      <Scene tree={treeLayer(tree.wishes, shared.token)}>
        <Eyebrow />
        <div style={{ marginTop: 30, display: 'flex', alignItems: 'flex-start' }}>
          <img alt="" src={ornamentSvg(shared.ornament, shared.ornamentColor, worry, 84)} width={84} height={84} style={{ margin: '-10px 12px 0 -12px' }} />
          <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
            {body && (
              <div style={{ display: 'block', lineClamp: 3, fontFamily: 'Pretendard', fontWeight: 500, fontSize: 29, lineHeight: 1.42, color: C.ink, wordBreak: 'keep-all' }}>{`“${body}”`}</div>
            )}
            <div style={{ marginTop: body ? 10 : 18, display: 'flex', alignItems: 'center', fontFamily: 'Pretendard', fontWeight: 500, fontSize: 22, color: C.ink2 }}>
              <span style={{ fontWeight: 700, color: worry ? C.worry : C.window }}>{worry ? s.worry : s.wish}</span>
              <Dot />
              <span>{name}</span>
              {place && name.indexOf(place) < 0 && <Dot />}
              {place && name.indexOf(place) < 0 && <span>{place}</span>}
            </div>
          </div>
        </div>
        <div style={{ marginTop: 40, display: 'flex' }}>
          <Headline s={s} tree={tree} lang={lang} size={46} />
        </div>
      </Scene>
    ),
    { ...OG_SIZE, fonts: f, headers: { 'Cache-Control': WISH_OG_CACHE } },
  );
}

let rowUris: string[] | null = null;
async function treeOgFrom(lang: string, s: WishStrings, tree: PublicTree, cache: string): Promise<ImageResponse> {
  const f = await fonts();
  rowUris ??= [0, 1, 6, 4, 10, 11].map((shape, i) => ornamentSvg(shape, [0, 1, 4, 2, 7, 3][i], shape === 6, 88));
  return new ImageResponse(
    (
      <Scene tree={treeLayer(tree.wishes, null)}>
        <Eyebrow />
        <div style={{ marginTop: 26, display: 'flex' }}>
          <Headline s={s} tree={tree} lang={lang} size={58} />
        </div>
        <div style={{ marginTop: 34, display: 'flex' }}>
          {rowUris.map((src, i) => (
            <img key={i} alt="" src={src} width={88} height={88} style={{ marginRight: 2 }} />
          ))}
        </div>
      </Scene>
    ),
    { ...OG_SIZE, fonts: f, headers: { 'Cache-Control': cache } },
  );
}

/** 트리 전체 (/open/tree) */
export async function treeOgImage(langRaw: string | null, tree: PublicTree): Promise<ImageResponse> {
  const { lang, s } = ogStrings(langRaw);
  return treeOgFrom(lang, s, tree, TREE_OG_CACHE);
}
