'use client';

/**
 * 크리스마스 소원 트리 웹 무대 (2026-12-19, 대표: 「웹은 공유해서 퍼지게, 앱으로 끌어들이게」).
 *
 * 화면 전체 밤하늘 + 눈 + 앱과 같은 도트 3D 트리(src/lib/wishTree). 장식 하나 = 소원 하나, 누르면 그 소원이 열린다.
 * 공유된 소원(/open/wish/{token})은 처음부터 정면에서 빛나며 열려 있다. 트리만(/open/tree)은 안내 종이부터.
 * 편지 쓰기·매달기는 앱에서 — 버튼은 앱이 있으면 앱의 그 소원으로, 없으면 채널 표시가 붙은 스토어로(편지 웹과 같은 방식).
 */
import Link from 'next/link';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import styles from './wish.module.css';
import { Greetings, Postmark } from '@/components/night/parts';
import { appStoreLink, playLink, type Channel } from '@/lib/storeLinks';
import { RTL_LANGS, characterSrc, countryName, fill } from '@/lib/letterShare';
import { type PublicTree, type PublicWish, type WishTranslation, TREE_URL, WISH_SHARE_BASE, flagOf } from '@/lib/wishShare';
import type { WishStrings } from '@/lib/wishShareStrings';
import { CanvasPen, frontYaw, hitTest, paintOrnament, paintScene, type TreeHit } from '@/lib/wishTree/render';

type Platform = 'ios' | 'android' | 'other';
type Props = {
  tree: PublicTree;
  /** 공유된 소원 토큰 (/open/wish/{token}). 트리만이면 null */
  sharedToken: string | null;
  /** 토큰은 있는데 소원이 내려갔다 */
  missing: boolean;
  viewerLang: string;
  ui: string;
  s: WishStrings;
  platform: Platform;
  /** 설치 버튼 채널: wishtree(기본) · wishtree_web(웹 공유로 퍼진 링크로 들어옴) */
  channel: Channel;
};

const reduceMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const TAU = Math.PI * 2;

/** 앱이 있으면 그 화면으로, 없으면 스토어로 (편지 웹 storeHref 와 같다) */
function appHref(platform: Platform, path: string, channel: Channel): string {
  if (platform === 'android')
    // 옛 앱(144 전)의 intent-filter 는 lettie-dating.com 만 안다 — 대표 주소가 바뀌어도 여기는 앱 링크 주소 (2026-12-20)
    return `intent://lettie-dating.com${path}#Intent;scheme=https;package=com.dearglobe.dearglobe;S.browser_fallback_url=${encodeURIComponent(playLink(channel))};end`;
  if (platform === 'ios') return appStoreLink(channel);
  return '#get';
}

export default function WishTreeExperience({ tree, sharedToken, missing, viewerLang, ui, s, platform, channel }: Props) {
  const [openToken, setOpenToken] = useState<string | null>(missing ? null : sharedToken);
  const [gone, setGone] = useState(missing);
  const [toast, setToast] = useState<string | null>(null);
  const byToken = useMemo(() => new Map(tree.wishes.map((w) => [w.token, w])), [tree.wishes]);
  const open = openToken ? byToken.get(openToken) ?? null : null;

  const sceneRef = useRef<HTMLCanvasElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  /** 공유한 소원 — 트리에서 잘 보이는 고정 자리에 건다 */
  const featured = sharedToken && !missing ? sharedToken : null;
  const st = useRef({
    yaw: featured ? frontYaw(featured, tree.wishes, featured) : 0.6,
    v: 0,
    time: 0,
    target: null as number | null,
    drag: null as null | { id: number; x0: number; y0: number; yaw0: number; moved: boolean; lastX: number; lastT: number; vx: number },
    hits: [] as TreeHit[],
    open: openToken,
    still: false,
  });
  st.current.open = openToken;
  const wishesRef = useRef(tree.wishes);
  wishesRef.current = tree.wishes;
  /** 움직임 줄이기 켠 사람: 계속 돌리지 않고 바뀔 때만 한 장 그린다 */
  const redrawRef = useRef<() => void>(() => {});

  // ── 그리기: 하늘·마을(화면 전체) → 트리(트리 칸 자리) → 눈 ──
  useEffect(() => {
    const cv = sceneRef.current!;
    const g = cv.getContext('2d')!;
    const pen = new CanvasPen(g);
    const still = reduceMotion();
    st.current.still = still;
    let w = 0,
      h = 0,
      dpr = 1,
      raf = 0,
      last = performance.now();
    const resize = () => {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      w = window.innerWidth;
      h = window.innerHeight;
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(h * dpr);
    };
    const draw = () => {
      const S = st.current;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      g.clearRect(0, 0, w, h);
      const r = boxRef.current?.getBoundingClientRect();
      const box = r ? { x: r.left, y: r.top, w: r.width, h: r.height } : { x: 0, y: 0, w, h: h * 0.5 };
      S.hits = paintScene(pen, w, h, {
        yaw: S.yaw,
        time: S.time,
        wishes: wishesRef.current,
        openToken: S.open,
        featuredToken: featured,
        box,
        baseY: 0.86,
        heightFactor: 0.74,
        tree: !!r && r.bottom > -40 && r.top < h + 40,
      });
    };
    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const S = st.current;
      S.time += dt;
      if (!S.drag) {
        if (S.target != null) {
          // 고른 장식을 정면으로 (가까운 쪽으로 돌아서)
          const d = ((((S.target - S.yaw) % TAU) + TAU * 1.5) % TAU) - Math.PI;
          S.yaw += d * Math.min(1, dt * 5);
          if (Math.abs(d) < 0.01) S.target = null;
        } else {
          // 소원이 열려 있으면 멈춰서 기다린다(열린 장식이 뒤로 돌아가지 않게), 아니면 천천히 돈다
          S.yaw += ((S.open ? 0 : 0.22) + S.v) * dt;
          S.v *= Math.pow(0.08, dt);
        }
      }
      draw();
      raf = requestAnimationFrame(frame);
    };
    let pending = 0;
    const redraw = () => {
      if (pending) return;
      pending = requestAnimationFrame(() => {
        pending = 0;
        const S = st.current;
        if (S.target != null) {
          S.yaw = S.target;
          S.target = null;
        }
        draw();
      });
    };
    redrawRef.current = still ? redraw : () => {};
    resize();
    const onResize = () => {
      resize();
      if (still) redraw();
    };
    window.addEventListener('resize', onResize);
    if (still) {
      // 한 장만: 시간은 멈춘 한 순간(편지가 날아오는 중)
      st.current.time = 3.2;
      window.addEventListener('scroll', redraw, { passive: true });
      redraw();
    } else raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      cancelAnimationFrame(pending);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('scroll', redraw);
    };
  }, [featured]);

  // 움직임 줄이기: 열린 소원이 바뀌면 다시 한 장
  useEffect(() => {
    redrawRef.current();
  }, [openToken]);

  const pick = useCallback(
    (token: string, turn: boolean) => {
      setOpenToken(token);
      setGone(false);
      if (turn) st.current.target = frontYaw(token, wishesRef.current, featured);
      redrawRef.current();
    },
    [featured],
  );

  // ── 끌어서 돌리기 · 눌러서 열기 ──
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (st.current.drag) return;
    st.current.drag = { id: e.pointerId, x0: e.clientX, y0: e.clientY, yaw0: st.current.yaw, moved: false, lastX: e.clientX, lastT: performance.now(), vx: 0 };
    st.current.target = null;
  };
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = st.current.drag;
    if (!d || d.id !== e.pointerId) return;
    const dx = e.clientX - d.x0;
    if (!d.moved && Math.abs(dx) > 6) {
      d.moved = true;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    if (d.moved) {
      st.current.yaw = d.yaw0 - dx / 90;
      redrawRef.current();
      const now = performance.now();
      const dtm = Math.max(1, now - d.lastT);
      d.vx = ((e.clientX - d.lastX) / dtm) * 1000;
      d.lastX = e.clientX;
      d.lastT = now;
    }
  };
  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = st.current.drag;
    if (!d || d.id !== e.pointerId) return;
    st.current.drag = null;
    if (d.moved) {
      if (!st.current.still) st.current.v = Math.max(-6, Math.min(6, -d.vx / 90));
      return;
    }
    const t = hitTest(st.current.hits, e.clientX, e.clientY);
    if (t) {
      pick(t, false);
      // 작은 화면: 열린 종이가 보이게
      requestAnimationFrame(() => cardRef.current?.scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth', block: 'nearest' }));
    }
  };
  const onPointerCancel = () => {
    st.current.drag = null;
  };

  /** 다른 소원 하나 (지금 것 말고, 무작위) */
  const another = useCallback(() => {
    const list = tree.wishes.filter((w) => w.token !== openToken);
    if (!list.length) return;
    pick(list[Math.floor(Math.random() * list.length)].token, true);
  }, [tree.wishes, openToken, pick]);

  const showToast = useCallback((m: string) => {
    setToast(m);
    window.setTimeout(() => setToast(null), 1800);
  }, []);

  const share = useCallback(
    async (url: string, text: string) => {
      try {
        if (navigator.share) {
          await navigator.share({ title: s.treeTitle, text, url });
          return;
        }
      } catch (e) {
        if ((e as Error)?.name === 'AbortError') return;
      }
      try {
        await navigator.clipboard.writeText(url);
        showToast(s.copied);
      } catch {
        // 클립보드도 막힌 브라우저: 숨은 칸에 넣어 복사
        const ta = document.createElement('textarea');
        ta.value = url;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try {
          document.execCommand('copy');
          showToast(s.copied);
        } catch {}
        ta.remove();
      }
    },
    [s, showToast],
  );
  const shareTree = () => share(`${TREE_URL}?c=wishtree_web&l=${encodeURIComponent(ui)}`, s.shareText);
  const shareWish = (w: PublicWish) => share(`${WISH_SHARE_BASE}${w.token}?c=wishtree_web`, s.shareText);

  const hangHref = appHref(platform, '/open/tree', 'wishtree_hang');

  return (
    <main className={styles.root} lang={ui.replace('_', '-')} dir={RTL_LANGS.includes(ui) ? 'rtl' : undefined}>
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css" precedence="default" />
      <canvas ref={sceneRef} className={styles.scene} aria-hidden />
      <div className={styles.column}>
        <div className={styles.topbar}>
          <Link className={styles.brand} href="/">
            <img src="/lettie-icon.png" alt="" />
            Lettie
          </Link>
          <button type="button" className={styles.iconBtnDark} onClick={shareTree} aria-label={s.shareTree}>
            <ShareIcon />
          </button>
        </div>

        <header className={styles.hero}>
          <div className={styles.eyebrow}>{s.eyebrow}</div>
          <h1 className={styles.counter}>
            {tree.count > 0 ? <Counter tpl={s.counter} count={tree.count} countries={tree.countries} lang={viewerLang} /> : s.treeTitle}
          </h1>
          {!tree.enabled && <p className={styles.ended}>{s.ended}</p>}
        </header>

        <div
          ref={boxRef}
          className={styles.treeBox}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerCancel}
          role="img"
          aria-label={s.treeTitle}
        />
        <div className={styles.hintRow}>
          <span>{s.tapHint}</span>
          {tree.wishes.length > 1 && (
            <button type="button" className={styles.linkBtn} onClick={another}>
              {s.nextWish} →
            </button>
          )}
        </div>

        <div ref={cardRef}>
          {open ? (
            <WishCard key={open.token} w={open} s={s} viewerLang={viewerLang} platform={platform} channel={channel} onClose={() => setOpenToken(null)} onShare={() => shareWish(open)} />
          ) : gone ? (
            <article className={styles.card}>
              <h2 className={styles.introTitle}>{s.goneTitle}</h2>
              <p className={styles.introBody}>{s.goneBody}</p>
              <a className={styles.cta} href={hangHref}>
                {s.hangCta}
              </a>
              <div className={styles.ctaHint}>{s.hangSub}</div>
            </article>
          ) : (
            <article className={styles.card}>
              {/* 사이트 공통 장식 — 소인(2026-12-20 리디자인) */}
              <Postmark top="LETTIE" mid="★" bottom="2026" className={`lt-postmark-xs lt-postmark-ink ${styles.mark}`} />
              <div className={styles.ornRow} aria-hidden>
                {[0, 1, 2, 4, 6, 10, 11].map((shape, i) => (
                  <OrnamentIcon key={shape} shape={shape} color={(i * 3) % 8} size={34} />
                ))}
              </div>
              <h2 className={styles.introTitle}>{s.introTitle}</h2>
              <p className={styles.introBody}>{s.introBody}</p>
              <a className={styles.cta} href={hangHref}>
                {s.hangCta}
              </a>
              <div className={styles.ctaHint}>{s.hangSub}</div>
            </article>
          )}
        </div>

        <div className={styles.actions}>
          {open && (
            <a className={styles.ghostBtn} href={hangHref}>
              {s.hangCta} →<small>{s.hangSub}</small>
            </a>
          )}
          <button type="button" className={styles.shareBtn} onClick={shareTree}>
            <ShareIcon />
            {s.shareTree}
          </button>
          {platform === 'ios' && <div className={styles.iosHint}>{s.iosHaveApp}</div>}
        </div>

        <div className={styles.stores} id="get">
          <a className={styles.store} href={appStoreLink(channel)}>
            App Store
          </a>
          <a className={styles.store} href={playLink(channel)}>
            Google Play
          </a>
        </div>
        <footer className={styles.footer}>
          <strong>Lettie</strong>
          <span>{s.tagline}</span>
        </footer>
      </div>
      <Greetings className={styles.greet} />
      {toast && (
        <div className={styles.toast} role="status">
          {toast}
        </div>
      )}
    </main>
  );
}

function Counter({ tpl, count, countries, lang }: { tpl: string; count: number; countries: number; lang: string }) {
  let nf: Intl.NumberFormat;
  try {
    nf = new Intl.NumberFormat(lang.replace('_', '-'));
  } catch {
    nf = new Intl.NumberFormat('en');
  }
  return (
    <>
      {tpl.split(/(%countries|%count)/).map((p, i) =>
        p === '%count' ? <b key={i}>{nf.format(count)}</b> : p === '%countries' ? <b key={i}>{nf.format(countries)}</b> : p,
      )}
    </>
  );
}

function WishCard({
  w,
  s,
  viewerLang,
  platform,
  channel,
  onClose,
  onShare,
}: {
  w: PublicWish;
  s: WishStrings;
  viewerLang: string;
  platform: Platform;
  channel: Channel;
  onClose: () => void;
  onShare: () => void;
}) {
  const [tr, setTr] = useState<WishTranslation | null>(null);
  const [shown, setShown] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(false);
  const worry = w.kind === 'WORRY';
  const place = countryName(w.countryCode, viewerLang) ?? '';
  const name = w.nickname || (place ? fill(s.anonName, { place }) : 'Lettie');
  const canTranslate = !w.lang || w.lang.split(/[-_]/)[0] !== viewerLang.split(/[-_]/)[0];
  const langName = (code: string | null) => {
    if (!code) return null;
    try {
      return new Intl.DisplayNames([viewerLang.replace('_', '-')], { type: 'language' }).of(code.replace('_', '-')) ?? null;
    } catch {
      return null;
    }
  };

  const translate = async () => {
    if (busy) return;
    if (tr) {
      setShown((v) => !v);
      return;
    }
    setBusy(true);
    setError(false);
    try {
      const r = await fetch(`/api/wish/${encodeURIComponent(w.token)}/translate?to=${encodeURIComponent(viewerLang)}`);
      if (!r.ok) throw new Error(String(r.status));
      const j = (await r.json()) as WishTranslation;
      if (!j?.text) throw new Error('empty');
      setTr(j);
      setShown(true);
    } catch {
      setError(true);
    } finally {
      setBusy(false);
    }
  };

  const from = langName(tr?.from ?? w.lang);
  const bg = w.avatarBg ? (w.avatarBg.startsWith('#') ? w.avatarBg : `#${w.avatarBg}`).slice(0, 7) : undefined;

  return (
    <article className={styles.card} aria-live="polite">
      <div className={styles.cardHead}>
        <div className={styles.avatar} style={bg ? { background: bg } : undefined}>
          <img src={characterSrc(w.characterKey ?? 'lettie_f1', w.characterImageUrl ?? null)} alt="" />
        </div>
        <div className={styles.who}>
          <div className={styles.name}>{name}</div>
          {place && (
            <div className={styles.place}>
              {flagOf(w.countryCode)} {place}
            </div>
          )}
        </div>
        <button type="button" className={styles.iconBtn} onClick={onShare} aria-label={s.shareWish}>
          <ShareIcon />
        </button>
        <button type="button" className={styles.iconBtn} onClick={onClose} aria-label={s.close}>
          <CloseIcon />
        </button>
      </div>
      <Postmark top="LETTIE" mid="★" bottom={(w.countryCode || 'XMAS').toUpperCase()} className={`lt-postmark-xs lt-postmark-ink ${styles.mark}`} />
      <div className={styles.kindRow}>
        <OrnamentIcon shape={w.ornament} color={w.ornamentColor} worry={worry} size={30} />
        <span className={`${styles.kind} ${worry ? styles.kindWorry : ''}`}>{worry ? s.worry : s.wish}</span>
      </div>
      <p className={styles.wishText} key={shown ? 'tr' : 'or'}>
        {shown && tr ? tr.text : w.content}
      </p>
      {canTranslate && (
        <div className={styles.tools}>
          <button type="button" className={styles.translateBtn} disabled={busy} onClick={translate}>
            <TranslateIcon />
            {busy ? s.translating : shown ? s.original : s.translate}
          </button>
          {shown && <span className={styles.note}>{from ? fill(s.translatedFrom, { lang: from }) : s.translatedNote}</span>}
        </div>
      )}
      {error && <div className={styles.error}>{s.translateFail}</div>}
      <a className={styles.cta} href={appHref(platform, `/open/wish/${w.token}`, channel)}>
        <PenIcon />
        {worry ? s.writeWorry : s.writeWish}
      </a>
      <div className={styles.ctaHint}>{s.ctaHint}</div>
    </article>
  );
}

/** 장식 하나를 작은 캔버스에 (앱 OrnamentSprite 와 같은 그림) */
function OrnamentIcon({ shape, color, worry = false, size }: { shape: number; color: number; worry?: boolean; size: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current!;
    const dpr = Math.min(3, window.devicePixelRatio || 1);
    cv.width = Math.round(size * dpr);
    cv.height = Math.round(size * dpr);
    const g = cv.getContext('2d')!;
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.imageSmoothingEnabled = false;
    const still = reduceMotion();
    let raf = 0;
    const t0 = performance.now();
    const draw = (now: number) => {
      g.clearRect(0, 0, size, size);
      const u = size / 14;
      paintOrnament(new CanvasPen(g), size / 2, size / 2 - 4.5 * u, u, shape, color, { worry, time: still ? 0 : (now - t0) / 1000 });
      if (!still && worry) raf = requestAnimationFrame(draw);
    };
    draw(t0);
    return () => cancelAnimationFrame(raf);
  }, [shape, color, worry, size]);
  return <canvas ref={ref} style={{ width: size, height: size, imageRendering: 'pixelated', flex: 'none' }} aria-hidden />;
}

// ── 아이콘 (도트 말투) ──
function ShareIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M12 3v12" />
      <path d="M7 8l5-5 5 5" />
      <path d="M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6" />
    </svg>
  );
}
function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden>
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}
function TranslateIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M4 5h9M8.5 3v2M6 5c.5 3 2.5 5.5 5.5 7M11 5c-.5 3-3 6-6.5 7.5" />
      <path d="M13 21l4-9 4 9M14.5 18h5" />
    </svg>
  );
}
function PenIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M4 20h4L19 9l-4-4L4 16v4z" />
      <path d="M13.5 6.5l4 4" />
    </svg>
  );
}
