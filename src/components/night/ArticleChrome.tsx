import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { getHomeCopy } from '@/i18n/home'
import { APP_STORE, Brand, Greetings, NightFonts, Postmark, StoreButtons } from '@/components/night/parts'

/**
 * 가이드·글 페이지의 머리와 끝 (2026-12-20 리디자인). 홈과 같은 밤하늘 위에 본문은 편지지(.lt-sheet)로 얹는다.
 * 끝에는 홈과 같은 인사말 띠 + 「오늘 밤, 편지 한 통」 + 우체통·소인. 문구는 홈 사전(getHomeCopy)을 그대로 쓴다.
 */
export function ArticleHeader({ lang, back }: { lang: string; back?: { href: string; label: string } }) {
  const t = getHomeCopy(lang)
  const home = lang === 'ko' ? '/' : `/${lang}`
  return (
    <>
      <NightFonts />
      <header className="lt-wrap relative z-20">
        <nav className="flex items-center gap-4 py-5">
          <Brand href={home} compact />
          {back && (
            <Link href={back.href} className="hidden sm:inline-flex items-center gap-2 ms-auto min-h-10 text-[15px] font-semibold text-ink2 hover:text-paper transition-colors">
              <ArrowLeft className="w-4 h-4 rtl:-scale-x-100" aria-hidden />
              {back.label}
            </Link>
          )}
          {/* 사이트 공통 언어 메뉴(LanguageSwitcher)가 여기로 들어온다 */}
          <div id="lt-lang-slot" className={back ? 'ms-auto sm:ms-0' : 'ms-auto'} />
          <a href={APP_STORE} target="_blank" rel="noopener noreferrer" className="lt-btn lt-btn-seal min-h-11 whitespace-nowrap max-sm:px-4">
            {t.nav.download}
          </a>
        </nav>
      </header>
    </>
  )
}

/** 제목 띠 — 밤하늘 위 제목·부제 + 소인. 본문 편지지가 아래에서 살짝 겹쳐 올라온다 */
export function ArticleTitle({ eyebrow, title, subtitle, children }: { eyebrow?: React.ReactNode; title: string; subtitle?: string; children?: React.ReactNode }) {
  return (
    <div className="relative lt-wrap max-w-[960px] pt-6 pb-24">
      {eyebrow && <div className="lt-label mb-4">{eyebrow}</div>}
      <h1 className="text-[2.1rem] leading-[1.15] sm:text-5xl font-extrabold tracking-[-0.03em] text-paper text-balance sm:pe-36">{title}</h1>
      {subtitle && <p className="mt-4 text-lg md:text-xl leading-relaxed text-ink2 text-pretty sm:pe-36">{subtitle}</p>}
      {children}
      <Postmark top="LETTIE" bottom="POST" className="hidden sm:inline-flex absolute end-[max(5vw,20px)] top-6" />
    </div>
  )
}

export function ArticleEnd({ lang }: { lang: string }) {
  const t = getHomeCopy(lang)
  return (
    <>
      <Greetings className="mt-20" />
      <section className="relative overflow-hidden bg-[linear-gradient(180deg,var(--sky1),#1A2752_60%,#2A2B5C)]">
        <div className="stars pointer-events-none" aria-hidden />
        <div className="lt-wrap relative grid md:grid-cols-[minmax(0,1fr)_260px] items-end gap-6 pt-16 md:pt-20">
          <div className="pb-14 md:pb-20">
            <h2 className="text-[2.2rem] leading-[1.1] sm:text-5xl font-extrabold tracking-[-0.03em] text-paper text-balance">{t.ctaTitle}</h2>
            <p className="mt-4 mb-8 text-lg text-ink2 text-pretty">{t.ctaSub}</p>
            <StoreButtons />
            <p className="mt-4 text-sm text-ink3">{t.free}</p>
          </div>
          <div className="relative justify-self-center w-[170px] md:w-[200px]" aria-hidden>
            <Image src="/v2/px/envelope.webp" alt="" width={320} height={278} className="lt-px absolute -start-16 top-2 w-24 h-auto -rotate-12" loading="lazy" />
            <Postmark top="LETTIE" bottom="POST" className="lt-postmark-sm absolute -end-10 -top-12" />
            <Image src="/v2/px/mailbox.webp" alt="" width={320} height={599} className="lt-px w-full h-auto" loading="lazy" />
          </div>
        </div>
      </section>
      <footer className="border-t border-line/60 bg-sky0 py-8 text-sm text-ink3">
        <div className="lt-wrap flex flex-wrap items-center gap-x-6 gap-y-2">
          <span>Lettie — {t.footer.tag}</span>
          <span className="lt-pix ms-auto text-ink2" dir="ltr">lettie-penpal.com</span>
        </div>
      </footer>
    </>
  )
}
