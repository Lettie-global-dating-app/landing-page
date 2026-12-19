import Link from 'next/link'
import Image from 'next/image'
import { ChevronDown } from 'lucide-react'
import { LOCALES, LOCALE_NAMES, ROOT_LOCALE } from '@/i18n/config'

/**
 * 2026-12-20 리디자인 「밤하늘 지구본」의 공용 조각. 홈·가이드·글·소원 페이지가 같은 것을 쓴다.
 * 장식은 두 가지만 되풀이한다 — 소인(Postmark: 동그란 우체국 도장 + 물결 소인선)과 인사말 띠(Greetings).
 * 글자는 Pretendard(본문)와 Galmuri11(숫자·코드·라벨, 라틴 글자만)을 쓴다. 색은 globals.css 의 --sky*·--paper*·--seal 토큰.
 */

export const APP_STORE = 'https://apps.apple.com/app/id6746454876'
export const PLAY = 'https://play.google.com/store/apps/details?id=com.dearglobe.dearglobe'

/** Pretendard — 한국어·라틴 본문. unicode-range 로 쓰는 글자만 받는다 */
export function NightFonts() {
  return (
    <link
      rel="stylesheet"
      href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
      precedence="default"
    />
  )
}

const APPLE = 'M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z'
const GPLAY = 'M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.5,12.92 20.16,13.19L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z'

/** 스토어 버튼 — 평평한 버튼, 누르면 색만 바뀐다 (버튼 밑 그림자 띠 금지) */
export function StoreButtons({ center = false, tone = 'night' }: { center?: boolean; tone?: 'night' | 'paper' }) {
  return (
    <div className={`flex flex-wrap gap-3 ${center ? 'justify-center' : ''}`}>
      <a href={APP_STORE} target="_blank" rel="noopener noreferrer" className={`lt-store ${tone === 'paper' ? 'lt-store-ink' : 'lt-store-paper'}`}>
        <svg viewBox="0 0 24 24" aria-hidden><path d={APPLE} /></svg>
        App Store
      </a>
      <a href={PLAY} target="_blank" rel="noopener noreferrer" className={`lt-store ${tone === 'paper' ? 'lt-store-ink-ghost' : 'lt-store-ghost'}`}>
        <svg viewBox="0 0 24 24" aria-hidden><path d={GPLAY} /></svg>
        Google Play
      </a>
    </div>
  )
}

/** 소인 — 동그란 우체국 도장과 물결 소인선. 글자는 라틴 대문자(어느 언어 페이지에서나 그대로) */
export function Postmark({ top, bottom, mid = '✈', className = '' }: { top: string; bottom: string; mid?: string; className?: string }) {
  return (
    <span className={`lt-postmark ${className}`} aria-hidden dir="ltr">
      <span className="lt-postmark-ring">
        <span>{top}</span>
        <b>{mid}</b>
        <span>{bottom}</span>
      </span>
      <i className="lt-postmark-waves">
        <svg viewBox="0 0 90 30" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
          {[5, 15, 25].map((y) => <path key={y} d={`M2 ${y} q 7 -5 14 0 t 14 0 t 14 0 t 14 0 t 14 0 t 14 0`} />)}
        </svg>
      </i>
    </span>
  )
}

/**
 * 맨 아래 CTA 그림 — 우체통 위로 날아드는 봉투와 소인. 셋 다 이 상자 안에만 그린다(밖으로 튀어나오지 않게, 2026-12-20 정리).
 * 윗줄: 봉투(시작 쪽)·소인+물결선(끝 쪽), 아랫줄: 우체통.
 */
export function MailboxArt({ className = '', small = false }: { className?: string; small?: boolean }) {
  return (
    <div data-box="mailbox" className={`flex flex-col ${small ? 'w-[230px] md:w-[250px]' : 'w-[250px] md:w-[290px]'} ${className}`} aria-hidden dir="ltr">
      <div className="flex items-start justify-between gap-2 px-2 pt-2">
        <Image src="/v2/px/envelope.webp" alt="" width={320} height={278} className="lt-px w-[72px] md:w-20 h-auto -rotate-12 mt-6" loading="lazy" />
        <Postmark top="LETTIE" bottom="POST" className="lt-postmark-sm" />
      </div>
      <Image src="/v2/px/mailbox.webp" alt="" width={320} height={599} className={`lt-px ${small ? 'w-[150px] md:w-[170px]' : 'w-[170px] md:w-[200px]'} h-auto mx-auto -mt-8`} loading="lazy" />
    </div>
  )
}

const GREETINGS = ['Hello', '안녕하세요', 'Olá', 'こんにちは', 'Hola', 'Bonjour', 'Merhaba', 'Xin chào', 'Ciao', 'Hallo', 'Jambo', 'สวัสดี', 'Kumusta', 'Привет', '你好', 'नमस्ते', 'مرحبا', 'Cześć', 'Γεια σου', 'Selamat']

/** 인사말 띠 — 여러 나라 인사가 천천히 흐른다(움직임 줄이기면 멈춤). 장식이라 읽기 도구엔 숨긴다 */
export function Greetings({ className = '' }: { className?: string }) {
  const row = GREETINGS.map((g, i) => (
    <span key={i} className="lt-greet-item">
      {g}
      <Image src="/v2/px/envelope.webp" alt="" width={28} height={24} className="lt-px w-7 h-auto" />
    </span>
  ))
  return (
    <div className={`lt-greet ${className}`} aria-hidden dir="ltr">
      <div className="lt-greet-track">
        {row}
        {row}
      </div>
    </div>
  )
}

/** 언어 고르기 — 크롤러가 따라갈 수 있는 실제 링크 */
export function LanguageMenu({ current, label }: { current: string; label: string }) {
  const all = [ROOT_LOCALE, ...LOCALES]
  return (
    <details className="relative group">
      <summary className="list-none cursor-pointer inline-flex items-center gap-1.5 rounded-full border border-line min-h-10 px-3.5 text-sm text-ink2 hover:text-paper hover:border-ink3 transition-colors [&::-webkit-details-marker]:hidden" aria-label={label}>
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 3 2.5 15 0 18M12 3c-2.5 3-2.5 15 0 18" /></svg>
        {LOCALE_NAMES[current]}
        <ChevronDown className="w-3.5 h-3.5 transition-transform group-open:rotate-180" aria-hidden />
      </summary>
      <ul className="absolute end-0 mt-2 w-52 max-h-80 overflow-auto rounded-2xl border border-line bg-sky1 p-2 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.8)] z-50">
        {all.map((l) => (
          <li key={l}>
            <a href={l === ROOT_LOCALE ? '/' : `/${l}`} hrefLang={l} lang={l} data-set-lang={l} className={`block rounded-xl px-3 py-2 text-sm hover:bg-sky2 ${l === current ? 'text-star font-semibold' : 'text-ink2 hover:text-paper'}`}>
              {LOCALE_NAMES[l]}
            </a>
          </li>
        ))}
      </ul>
    </details>
  )
}

/** 로고 — 앱 아이콘 + 도트 글꼴 Lettie */
export function Brand({ href, compact }: { href: string; compact?: boolean }) {
  return (
    <Link href={href} aria-label="Lettie" className="flex items-center gap-2.5 shrink-0 text-paper">
      <Image src="/lettie-icon.png" alt="" width={36} height={36} className="w-9 h-9 rounded-[10px]" priority />
      {/* 좁은 폰에서 언어 메뉴·다운로드와 한 줄에 들어가게 글자는 숨긴다(compact) */}
      <span className={`lt-pix text-[22px] font-bold leading-none ${compact ? 'max-[420px]:hidden' : ''}`}>Lettie</span>
    </Link>
  )
}

/** 섹션 머리 — 작은 도트 라벨 + 큰 제목 + 설명. 모든 섹션이 같은 모양을 쓴다 */
export function SectionHead({ label, title, sub, center = false, id }: { label?: string; title: string; sub?: string; center?: boolean; id?: string }) {
  return (
    <div className={`mb-10 md:mb-12 ${center ? 'text-center' : ''}`}>
      {label && <p className="lt-label mb-3">{label}</p>}
      <h2 id={id} className="text-[2rem] leading-[1.15] sm:text-4xl md:text-[2.75rem] font-extrabold tracking-[-0.025em] text-paper text-balance">{title}</h2>
      {sub && <p className={`mt-3 text-[17px] md:text-lg text-ink2 leading-relaxed text-pretty max-w-2xl ${center ? 'mx-auto' : ''}`}>{sub}</p>}
    </div>
  )
}
