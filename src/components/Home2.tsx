import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ChevronDown } from 'lucide-react'
import MobileMenu from '@/components/MobileMenu'
import LangCookie from '@/app/components/LangCookie'
import { getHomeCopy } from '@/i18n/home'
import { LOCALES, LOCALE_NAMES, ROOT_LOCALE, urlFor } from '@/i18n/config'
import { FAQ_LOCALES } from '@/data/localizedFaq'
import { listLocalizedPosts } from '@/data/localizedPosts'
import { getArticle, localizedPathIfExists } from '@/data/articles/lookup'
import type { Locale } from '@/i18n/config'
import FeaturedLetters from '@/components/FeaturedLetters'
import { fetchFeaturedLetters } from '@/lib/featuredLetters'
import { wishStrings, wishUiLang } from '@/lib/wishShareStrings'
import NightGlobe from '@/components/night/NightGlobe'
import { APP_STORE, PLAY, Brand, Greetings, LanguageMenu, NightFonts, Postmark, SectionHead, StoreButtons } from '@/components/night/parts'

/**
 * 홈 — 2026-12-20 리디자인 「밤하늘 지구본」(대표가 시안 A + B 소인·C 인사말 띠를 골랐다).
 * 랜딩의 모든 언어 홈이 같은 구조를 쓰고 문구는 그대로 `src/i18n/home/<lang>.ts` 에서 온다(새 문구 없음 — 비행 카드·소인은 라틴 코드라 어느 언어에서나 같다).
 * 그림은 실제 앱 화면(`/v2/screens/<lang>/`)·앱 도트 에셋(`/v2/px/`)·앱과 같은 점 지도 지구본만 쓴다.
 *
 * 링크 규칙: 블로그·가이드는 한국어/영어에만 있다. 다른 언어는 영어 페이지로 보내고 "영어" 표시를 붙인다.
 * FAQ 는 언어별 페이지가 있으면 그쪽, 없으면 영어. 보이는 FAQ 와 FAQPage JSON-LD 는 같은 배열이다.
 */
const PRIVACY = 'https://lettie.co.kr/privacy'
const TERMS = 'https://relic-baboon-412.notion.site/silverithm-13c766a8bb468082b91ddbd2dd6ce45d'

/** 크리스마스 소원 트리 — 2026-12-27 00:00 KST 에 닫힌다. 웹 트리 글자가 있는 언어에서만 띠를 보인다 */
const TREE_UNTIL = Date.parse('2026-12-26T15:00:00Z')

const CREW = ['f1', 'm2', 'f3', 'm4', 'f6', 'm5', 'f8', 'm7']
const SPRITE = { w: 192, h: 325 }

function Sprite({ id, className = '', priority = false }: { id: string; className?: string; priority?: boolean }) {
  return <Image src={`/v2/px/lettie_${id}.webp`} alt="" width={SPRITE.w} height={SPRITE.h} className={`lt-px h-auto ${className}`} priority={priority} />
}

function Stamp({ id, className = '', style }: { id: string; className?: string; style?: React.CSSProperties }) {
  return <Image src={`/v2/px/${id}.webp`} alt="" width={200} height={251} className={`lt-px h-auto ${className}`} style={style} loading="lazy" />
}

/** 기능 카드 아래 그림 — 모두 언어와 상관없는 앱 도트 에셋 */
function FeatureArt({ i }: { i: number }) {
  switch (i) {
    case 0: // 거리만큼 걸리는 편지: 점선 항로 위 봉투 + 소인
      return (
        <div className="relative h-full flex items-end justify-between gap-2" dir="ltr">
          <svg className="absolute inset-x-0 top-2 h-24 w-full text-star/60" viewBox="0 0 300 90" preserveAspectRatio="none" fill="none" aria-hidden>
            <path d="M8 84 Q150 -40 292 84" stroke="currentColor" strokeWidth="3" strokeDasharray="2 9" strokeLinecap="round" />
          </svg>
          <Image src="/v2/px/envelope.webp" alt="" width={320} height={278} className="lt-px absolute left-[42%] top-0 w-16 h-auto -rotate-6" loading="lazy" />
          <span className="lt-pix text-[40px] font-bold leading-none text-window">1–24h</span>
          <Postmark top="1–24H" bottom="LETTIE" mid="✉" className="lt-postmark-sm" />
        </div>
      )
    case 1: // 발견: 떠 있는 봉투 세 장
      return (
        <div className="h-full flex items-end justify-center gap-3">
          {[-8, 3, 10].map((r, k) => (
            <Image key={k} src="/v2/px/envelope.webp" alt="" width={320} height={278} className="lt-px w-[30%] max-w-24 h-auto" style={{ transform: `rotate(${r}deg) translateY(${k === 1 ? -14 : 0}px)` }} loading="lazy" />
          ))}
        </div>
      )
    case 2: // 번역: 여러 나라 인사
      return (
        <div className="h-full flex flex-wrap content-end gap-2" dir="ltr" aria-hidden>
          {['Hello', '안녕', 'Olá', 'こんにちは', 'Hola', 'Merhaba', 'Ciao', 'Jambo', 'Привет'].map((g) => (
            <span key={g} className="lt-pix rounded-full bg-sky3 px-3 py-1.5 text-sm text-ink">{g}</span>
          ))}
        </div>
      )
    case 3: // 우표: 뽑기 우표 + 나라 우표
      return (
        <div className="relative h-full">
          {['p_demo0', 'c_jp', 'p_demo5', 'c_br', 'p_demo3'].map((s, k) => (
            <Stamp key={s} id={s} className="absolute bottom-0 w-[26%] max-w-[104px] shadow-[0_12px_24px_-8px_rgba(0,0,0,.5)]" style={{ insetInlineStart: `${k * 18.5}%`, transform: `rotate(${[-10, -4, 2, 7, 12][k]}deg) translateY(${[6, 0, -6, 0, 8][k]}px)` }} />
          ))}
        </div>
      )
    case 4: // 캐릭터: 기본 캐릭터 줄
      return (
        <div className="h-full flex items-end justify-center -mb-2">
          {CREW.slice(0, 6).map((c) => <Sprite key={c} id={c} className="w-[17%] max-w-[76px] -mx-[1.5%]" />)}
        </div>
      )
    default: // 오늘의 소개: 캐릭터 한 명을 편지지 카드에
      return (
        <div className="h-full flex items-end justify-center gap-3">
          {['f5', 'm3', 'f7'].map((c, k) => (
            <span key={c} className={`lt-paper grid place-items-end w-[30%] max-w-28 px-2 pt-3 ${k === 1 ? '-translate-y-3' : ''}`}>
              <Sprite id={c} className="w-[78%] mx-auto" />
            </span>
          ))}
        </div>
      )
  }
}

export default async function Home2({ lang }: { lang: string }) {
  const t = getHomeCopy(lang)
  // 동의한 사람들의 진짜 편지 (2026-11-01, 11/23 부터 인스타 대기열이 거른 목록) — 10분마다 새로 받는다(ISR). 없으면 칸이 숨는다
  const { letters: featured, total: featuredTotal } = await fetchFeaturedLetters()
  const isKo = lang === 'ko'
  const isEn = lang === 'en'
  const home = isKo ? '/' : `/${lang}`
  // 블로그·가이드는 ko/en 에만 있다. 나머지 언어는 영어로 보낸다.
  const contentBase = isKo ? '' : '/en'
  const foreignContent = !isKo && !isEn
  const faqHref = isKo ? '/faq' : isEn ? '/en/faq' : FAQ_LOCALES.includes(lang) ? `/${lang}/faq` : '/en/faq'
  const localizedPosts = foreignContent ? listLocalizedPosts(lang as Locale) : []
  const blogIndexHref = foreignContent && localizedPosts.length ? `/${lang}/blog/${localizedPosts[0].id}` : `${contentBase}/blog`
  // 다른 언어 홈의 글 카드: 그 언어로 쓴 글을 먼저, 모자라면 영어 글 (2026-10-07)
  const localCards: { href: string; title: string; sub: string }[] = foreignContent
    ? [
        ...(['best-penpal-apps-2026', 'slowly-alternatives-2026'] as const).flatMap((slug) => {
          const a = getArticle(lang, slug)
          return a ? [{ href: `/${lang}/blog/${slug}`, title: a.title, sub: a.subtitle }] : []
        }),
        ...localizedPosts.map((p) => ({ href: `/${lang}/blog/${p.id}`, title: p.post.title, sub: p.post.description })),
      ].slice(0, 3)
    : []
  const englishCards = t.blog.slice(0, 3 - localCards.length)
  const cards = [
    ...localCards.map((c, i) => ({ ...c, stamp: ['p_demo1', 'p_demo4', 'p_demo2'][i], english: false })),
    ...englishCards.map(([slug, title, sub], i) => ({ href: `${contentBase}/blog/${slug}`, title, sub, stamp: ['p_demo1', 'p_demo4', 'p_demo2'][localCards.length + i], english: foreignContent })),
  ]
  const shots = `/v2/screens/${lang}`
  const showTree = wishUiLang(lang) === lang && Date.now() < TREE_UNTIL
  const w = wishStrings(lang)
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: t.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  }
  const steps = ['sky', 'discover', 'letter', 'stamps']

  return (
    <div className="lt min-h-screen" lang={lang}>
      <NightFonts />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      {/* ── 첫 화면: 밤하늘 + 지구본 ── */}
      <div className="relative overflow-hidden bg-[radial-gradient(120%_80%_at_80%_100%,#1F3A78_0%,#102040_45%,#0A142C_100%)]">
        <div className="stars pointer-events-none" aria-hidden />
        <header className="lt-wrap relative z-20">
          <nav className="flex items-center gap-6 py-5">
            <Brand href={home} />
            <div className="hidden lg:flex items-center gap-6 ms-auto text-[15px] text-ink2">
              <a href="#how" className="hover:text-paper transition-colors">{t.nav.how}</a>
              <a href="#whats-new" className="hover:text-paper transition-colors">{t.nav.features}</a>
              <a href="#compare" className="hover:text-paper transition-colors">{t.nav.compare}</a>
              <Link href={blogIndexHref} className="hover:text-paper transition-colors">{t.nav.blog}</Link>
              <Link href={faqHref} className="hover:text-paper transition-colors">{t.nav.faq}</Link>
            </div>
            <div className="flex items-center gap-3 ms-auto lg:ms-0">
              <LanguageMenu current={lang} label={t.footer.languages} />
              <a href={APP_STORE} target="_blank" rel="noopener noreferrer" className="lt-btn lt-btn-seal hidden sm:inline-flex min-h-11">{t.nav.download}</a>
              <MobileMenu
                items={[
                  { href: '#how', label: t.nav.how },
                  { href: '#whats-new', label: t.nav.features },
                  { href: '#compare', label: t.nav.compare },
                  { href: blogIndexHref, label: t.nav.blog },
                  { href: `${contentBase}/guide`, label: t.nav.guide },
                  { href: faqHref, label: t.nav.faq },
                ]}
                download={t.nav.download}
              />
            </div>
          </nav>
        </header>

        <section className="lt-wrap relative grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] items-center lg:min-h-[640px] pt-4 lg:pt-6 pb-0 lg:pb-28">
          <div className="relative z-10">
            <p className="lt-label mb-5">{t.eyebrow}</p>
            <h1 className="text-[2.6rem] leading-[1.08] sm:text-6xl xl:text-[4.6rem] xl:leading-[1.04] font-extrabold tracking-[-0.035em] text-paper text-balance">
              {t.h1a}
              <br />
              <span className="text-star">{t.h1b}</span>
            </h1>
            <p className="mt-6 mb-8 max-w-[34rem] text-lg md:text-[19px] leading-relaxed text-ink2 text-pretty">{t.sub}</p>
            <StoreButtons />
            <p className="mt-4 text-sm text-ink3">{t.free}</p>
          </div>

          {/* 지구본: 데스크톱은 오른쪽 끝으로 넘치게, 폰은 글 아래 가득 */}
          <NightGlobe
            className="relative mt-6 -mx-5 h-[400px] sm:h-[460px] lg:absolute lg:mt-0 lg:mx-0 lg:top-[2%] lg:end-[-18%] lg:w-[72%] lg:h-[104%]"
            desktop={{ cx: 0.46, cy: 0.56, r: 0.38, lon0: 59, lat0: 18, hot: ['PT', 'KR'], arcs: [['lisbon', 'seoul', 0.56, 0.3]] }}
            mobile={{ cx: 0.5, cy: 0.58, r: 0.44, lon0: 59, lat0: 18, hot: ['PT', 'KR'], arcs: [['lisbon', 'seoul', 0.56, 0.3]] }}
          >
            <span className="lt-pin" data-pin="lisbon" style={{ opacity: 0 }}>
              <Sprite id="f5" className="lt-bob w-14 sm:w-20" priority />
              <b dir="ltr">LISBOA</b>
            </span>
            <span className="lt-pin" data-pin="seoul" style={{ opacity: 0 }}>
              <Sprite id="m3" className="lt-bob w-14 sm:w-20 [animation-delay:-2s]" priority />
              <b dir="ltr">SEOUL</b>
            </span>
            {/* 비행 카드 + 소인 — 앱 스토어 그림 2번과 같은 항로(리스본 → 서울) */}
            {/* 자리(start·end)는 페이지 방향을 따르고, 안의 LIS → SEL 은 늘 왼→오 */}
            <div className="absolute z-[3] end-5 bottom-6 lg:end-auto lg:start-[2%] lg:bottom-[19%] w-[236px] sm:w-[280px]" aria-hidden>
            <div className="relative rounded-2xl border border-line bg-sky2/95 p-4 sm:p-[18px] shadow-[0_30px_60px_-24px_rgba(0,0,0,.7)]" dir="ltr">
              <div className="flex items-center justify-between lt-pix text-[22px] font-bold text-paper">
                <span>LIS</span>
                <span className="text-sm text-star">✈</span>
                <span>SEL</span>
              </div>
              <div className="mt-1 flex justify-between lt-pix text-xs text-ink3"><span>Lisboa</span><span>Seoul</span></div>
              <div className="my-3 h-1.5 rounded-full bg-sky3 overflow-hidden"><i className="block h-full w-[56%] bg-[linear-gradient(90deg,var(--sand),var(--star))]" /></div>
              <div className="flex justify-between lt-pix text-sm text-ink2"><span>10,418 km</span><span className="text-window">14h 20m</span></div>
              <Postmark top="LISBOA" bottom="SEOUL" className="lt-postmark-sm absolute -top-14 -end-6" />
            </div>
            </div>
          </NightGlobe>
        </section>

        {/* 숫자 — 숫자·단위는 오른쪽에서 왼쪽 언어에서도 왼→오로 */}
        <dl className="lt-wrap relative z-10 grid grid-cols-3 gap-2.5 sm:gap-3 pb-10 lg:-mt-16 lg:pb-14">
          {t.stats.map(([n, l]) => (
            <div key={l} className="lt-card px-3 py-4 sm:px-5 sm:py-5">
              <dt dir="ltr" className="lt-pix text-[26px] sm:text-[40px] font-bold leading-none text-window whitespace-nowrap">{n}</dt>
              <dd className="mt-2 text-xs sm:text-[15px] leading-snug text-ink2">{l}</dd>
            </div>
          ))}
        </dl>
      </div>

      <Greetings />

      {/* ── 이렇게 씁니다: 실제 앱 화면 네 장 (그 언어 화면) ── */}
      <section id="how" className="lt-section scroll-mt-20" aria-labelledby="how-title">
        <div className="lt-wrap">
          <SectionHead id="how-title" label={t.nav.how} title={t.howTitle} sub={t.howSub} />
          <ol className="flex lg:grid lg:grid-cols-4 gap-5 lg:gap-6 overflow-x-auto snap-x snap-mandatory -mx-5 px-5 lg:mx-0 lg:px-0 pb-2 lg:overflow-visible">
            {t.how.map((s, i) => (
              <li key={s.t} className="snap-start shrink-0 w-[74%] sm:w-[46%] lg:w-auto">
                <div className="lt-phone">
                  <Image src={`${shots}/${steps[i]}.webp`} alt={s.alt} width={540} height={1170} sizes="(min-width:1024px) 270px, 72vw" loading="lazy" />
                </div>
                <h3 className="mt-5 flex items-baseline gap-2 text-xl font-bold text-paper text-balance">
                  <span className="lt-pix text-sm text-sand" aria-hidden>{String(i + 1).padStart(2, '0')}</span>
                  {s.t}
                </h3>
                <p className="mt-2 text-[15.5px] leading-relaxed text-ink2">{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 레티 하늘에 떠 있는 편지 — 쓴 사람이 실어도 좋다고 한 진짜 편지 (2026-11-01) */}
      <FeaturedLetters letters={featured} total={featuredTotal} lang={lang} />

      {/* ── 2.0 에서 생긴 것: 여섯 장, 모두 같은 카드 ── */}
      <section id="whats-new" className="lt-section scroll-mt-20 bg-[linear-gradient(180deg,var(--sky0),var(--sky1))]" aria-labelledby="new-title">
        <div className="lt-wrap">
          <SectionHead id="new-title" label="LETTIE 2.0" title={t.newTitle} sub={t.newSub} />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {t.news.map(([h, d], i) => (
              <article key={h} className="lt-card flex flex-col overflow-hidden p-6 md:p-7">
                <span className="lt-pix text-sm text-sand" aria-hidden>{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-2 text-[22px] leading-snug font-bold text-paper text-balance">{h}</h3>
                <p className="mt-2 text-[15.5px] leading-relaxed text-ink2">{d}</p>
                <div className="mt-auto pt-6 h-[176px] box-content">
                  <FeatureArt i={i} />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── 크리스마스 소원 트리 (12/26 까지) ── */}
      {showTree && (
        <section className="lt-section relative overflow-hidden bg-[radial-gradient(90%_120%_at_75%_30%,#1B3A3A_0%,#102040_55%,#0A142C_100%)]" aria-labelledby="tree-title">
          <div className="lt-wrap grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
            <div>
              <p className="lt-label mb-3 text-[#9EE3A0]" dir="ltr">~ 12.26</p>
              <h2 id="tree-title" className="text-[2rem] leading-[1.15] sm:text-4xl md:text-[2.75rem] font-extrabold tracking-[-0.025em] text-paper text-balance">{w.introTitle}</h2>
              <p className="mt-3 mb-8 text-[17px] md:text-lg text-ink2 leading-relaxed text-pretty max-w-xl">{w.introBody}</p>
              <Link href="/open/tree" className="lt-btn lt-btn-paper">
                {w.treeTitle} <ArrowRight className="w-4 h-4 rtl:-scale-x-100" aria-hidden />
              </Link>
            </div>
            <Link href="/open/tree" className="relative block rounded-[24px] overflow-hidden border border-line" aria-label={w.treeTitle}>
              <Image src="/v2/tree/village.webp" alt="" width={1080} height={743} sizes="(min-width:1024px) 560px, 92vw" className="w-full h-auto" loading="lazy" />
              <Postmark top="LETTIE" bottom="2026" mid="★" className="lt-postmark-sm absolute top-4 end-4" />
            </Link>
          </div>
        </section>
      )}

      {/* ── Slowly 와 비교 ── */}
      <section id="compare" className="lt-section scroll-mt-20" aria-labelledby="cmp-title">
        <div className="lt-wrap max-w-[1000px]">
          <SectionHead id="cmp-title" label={t.nav.compare} title={t.cmpTitle} sub={t.cmpSub} />
          <div className="overflow-x-auto rounded-[20px] border border-line">
            <table className="w-full text-start text-[15px] min-w-[560px]">
              <thead className="bg-sky2 text-ink2">
                <tr>{t.cmpHead.map((h, i) => <th key={i} className={`px-5 py-4 text-start font-semibold ${i === 1 ? 'text-window lt-pix text-base' : ''}`}>{h}</th>)}</tr>
              </thead>
              <tbody>
                {t.cmpRows.map(([k, a, b]) => (
                  <tr key={k} className="border-t border-line">
                    <th scope="row" className="px-5 py-4 text-start font-semibold text-ink2 whitespace-nowrap align-top">{k}</th>
                    <td className="px-5 py-4 text-paper align-top">{a}</td>
                    <td className="px-5 py-4 text-ink2 align-top">{b}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm text-ink3">{t.cmpNote}</p>
          {/* 그 언어로 쓴 「Slowly 대안」 글이 있으면 그쪽으로 (2026-10-04), 없으면 영어 비교 글 */}
          <Link href={localizedPathIfExists(lang, '/blog/slowly-alternatives-2026') ?? `${contentBase}/blog/lettie-vs-slowly`} className="mt-5 inline-flex items-center gap-2 font-semibold text-star hover:underline">
            {t.cmpLink}{foreignContent && !localizedPathIfExists(lang, '/blog/slowly-alternatives-2026') && <span className="text-ink3 font-normal text-sm">({t.inEnglish})</span>} <ArrowRight className="w-4 h-4 rtl:-scale-x-100" aria-hidden />
          </Link>
        </div>
      </section>

      {/* ── 읽을거리 + 자주 묻는 질문 (보이는 FAQ 와 FAQPage JSON-LD 가 같은 데이터) ── */}
      <section id="faq" className="lt-section scroll-mt-20 border-t border-line/60" aria-labelledby="faq-title">
        <div className="lt-wrap grid lg:grid-cols-2 gap-14 lg:gap-16">
          <div>
            <h2 className="text-[2rem] leading-[1.15] sm:text-4xl font-extrabold tracking-[-0.025em] text-paper mb-6">
              {t.blogTitle}
              {foreignContent && englishCards.length > 0 && <span className="ms-3 text-sm font-normal text-ink3">({t.inEnglish})</span>}
            </h2>
            <div className="grid gap-3">
              {cards.map((c) => (
                <Link key={c.href} href={c.href} className="lt-card flex items-center gap-4 p-4 hover:bg-sky3 transition-colors">
                  <Stamp id={c.stamp} className="w-14 shrink-0" />
                  <span>
                    <b className="block text-[17px] leading-snug text-paper text-balance">{c.title}</b>
                    <span className="mt-1 block text-sm text-ink2">{c.sub}</span>
                  </span>
                </Link>
              ))}
            </div>
            <h3 className="mt-10 mb-4 text-lg font-bold text-paper">{t.guideTitle}{foreignContent && <span className="ms-2 text-sm font-normal text-ink3">({t.inEnglish})</span>}</h3>
            <div className="flex flex-wrap gap-2">
              {t.guides.map(([slug, label]) => (
                <Link key={slug} href={localizedPathIfExists(lang, `/guide/${slug}`) ?? `${contentBase}/guide/${slug}`} className="inline-flex items-center min-h-10 rounded-full border border-line px-4 text-sm text-ink2 hover:text-paper hover:bg-sky2 transition-colors">{label}</Link>
              ))}
            </div>
          </div>
          <div>
            <h2 id="faq-title" className="text-[2rem] leading-[1.15] sm:text-4xl font-extrabold tracking-[-0.025em] text-paper mb-6">{t.faqTitle}</h2>
            <div className="border-t border-line">
              {t.faqs.map((f, i) => (
                <details key={f.q} className="group border-b border-line" open={i === 0}>
                  <summary className="list-none cursor-pointer py-5 flex items-start justify-between gap-4 text-[17px] font-bold text-paper [&::-webkit-details-marker]:hidden">
                    <span className="text-balance">{f.q}</span>
                    <ChevronDown className="w-5 h-5 mt-0.5 shrink-0 text-sand transition-transform group-open:rotate-180" aria-hidden />
                  </summary>
                  <p className="pb-5 -mt-1 text-[15.5px] leading-relaxed text-ink2">{f.a}</p>
                </details>
              ))}
            </div>
            <Link href={faqHref} className="mt-6 inline-flex items-center gap-2 font-semibold text-star hover:underline">
              {t.nav.faq} <ArrowRight className="w-4 h-4 rtl:-scale-x-100" aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      {/* ── 마무리: 우체통 + 소인 ── */}
      <section className="relative overflow-hidden bg-[linear-gradient(180deg,var(--sky1),#1A2752_60%,#2A2B5C)]" aria-labelledby="cta-title">
        <div className="stars pointer-events-none" aria-hidden />
        <div className="lt-wrap relative grid md:grid-cols-[minmax(0,1fr)_300px] items-end gap-6 pt-20 md:pt-24">
          <div className="pb-16 md:pb-24">
            <h2 id="cta-title" className="text-[2.4rem] leading-[1.1] sm:text-5xl md:text-[3.8rem] font-extrabold tracking-[-0.03em] text-paper text-balance">{t.ctaTitle}</h2>
            <p className="mt-4 mb-8 text-lg text-ink2 text-pretty">{t.ctaSub}</p>
            <StoreButtons />
            <p className="mt-4 text-sm text-ink3">{t.free}</p>
          </div>
          <div className="relative justify-self-center w-[200px] md:w-[230px]" aria-hidden>
            <Image src="/v2/px/envelope.webp" alt="" width={320} height={278} className="lt-px absolute -start-20 top-2 w-28 h-auto -rotate-12" loading="lazy" />
            <Postmark top="LETTIE" bottom="POST" className="lt-postmark-sm absolute -end-10 -top-12" />
            <Image src="/v2/px/mailbox.webp" alt="" width={320} height={599} className="lt-px w-full h-auto" loading="lazy" />
          </div>
        </div>
      </section>

      {/* ── 푸터 ── */}
      <footer className="border-t border-line/60 bg-sky0 py-12 text-sm text-ink2">
        <div className="lt-wrap space-y-6">
          <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
            <Brand href={home} />
            <span className="text-ink3">{t.footer.tag}</span>
            <span className="lt-pix ms-auto text-ink2" dir="ltr">lettie-penpal.com</span>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <Link href={blogIndexHref} className="hover:text-paper">{t.nav.blog}</Link>
            <Link href={`${contentBase}/guide`} className="hover:text-paper">{t.nav.guide}</Link>
            <Link href={faqHref} className="hover:text-paper">{t.nav.faq}</Link>
            <Link href={`${contentBase}/letter-map`} className="hover:text-paper">{t.footer.letterMap}</Link>
            <Link href={localizedPathIfExists(lang, '/penpal-app') ?? `${contentBase}/penpal-app`} className="hover:text-paper">{t.footer.penpalApp}</Link>
            <a href={APP_STORE} target="_blank" rel="noopener noreferrer" className="hover:text-paper">App Store</a>
            <a href={PLAY} target="_blank" rel="noopener noreferrer" className="hover:text-paper">Google Play</a>
            <a href={PRIVACY} target="_blank" rel="noopener noreferrer" className="hover:text-paper">{t.footer.privacy}</a>
            <a href={TERMS} target="_blank" rel="noopener noreferrer" className="hover:text-paper">{t.footer.terms}</a>
          </div>
          {/* 언어 — 크롤러가 따라갈 수 있는 실제 링크로 둔다 */}
          <nav aria-label={t.footer.languages} className="flex flex-wrap gap-x-4 gap-y-2 text-ink3">
            {[ROOT_LOCALE, ...LOCALES].map((l) => (
              <a key={l} href={urlFor(l)} hrefLang={l} lang={l} data-set-lang={l} className={l === lang ? 'text-paper' : 'hover:text-paper'}>{LOCALE_NAMES[l]}</a>
            ))}
          </nav>
          <p className="text-ink3">© 2026 Lettie · {t.footer.dev}</p>
          <LangCookie />
        </div>
      </footer>
    </div>
  )
}
