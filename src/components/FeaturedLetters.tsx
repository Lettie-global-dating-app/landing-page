import { STRINGS, characterSrc, countryName, fill, stampSrc } from '@/lib/letterShare'
import Link from 'next/link'
import { FEATURED_COPY, type FeaturedLetter } from '@/lib/featuredLetters'
import { lettersPath } from '@/lib/siteLetters'

/**
 * 홈의 「레티 하늘에 떠 있는 편지」 (2026-11-01). 실제로 띄운 편지를 앱과 같은 종이 카드로 — 이름 대신 「나라의 펜팔」,
 * 그 사람이 붙인 우표, 캐릭터, 글 앞부분, 사진. 누르면 웹 편지 페이지에서 봉투를 열어 읽고 앱으로 답장한다.
 * 글은 쓴 사람의 말 그대로 둔다(번역은 편지 페이지에서).
 */
export default function FeaturedLetters({ letters, total, lang }: { letters: FeaturedLetter[]; total: number; lang: string }) {
  if (!letters.length) return null
  const c = FEATURED_COPY[lang] ?? FEATURED_COPY.en
  const s = STRINGS[lang] ?? STRINGS.en
  return (
    <section id="letters" className="lt-section scroll-mt-20 border-t border-line/60" aria-labelledby="letters-title">
      <div className="lt-wrap">
        {/* 2026-12-20 리디자인: 다른 섹션과 같은 머리(도트 라벨·큰 제목) */}
        <div className="mb-10 md:mb-12">
          <p className="lt-label mb-3">{c.eyebrow}</p>
          <h2 id="letters-title" className="text-[2rem] leading-[1.15] sm:text-4xl md:text-[2.75rem] font-extrabold tracking-[-0.025em] text-paper text-balance">{c.title}</h2>
          <p className="mt-3 text-[17px] md:text-lg text-ink2 leading-relaxed max-w-2xl text-pretty">{c.sub}</p>
        </div>
        {/* 2026-12-20 정리: 같은 줄 카드는 높이가 같고 아래 끝이 가지런하게 — 그리드 + 본문 고정 줄 수 + 「읽고 답장하기」는 맨 아래.
            우표는 머리 줄 끝 같은 자리·같은 크기(카드 안쪽 여백 안), 사진은 본문 옆 정사각 틀을 꽉 채운다 */}
        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {letters.map((l, i) => {
            const place = countryName(l.countryCode, lang)
            const who = place ? fill(s.anonName, { place }) : 'Lettie'
            return (
              <li key={l.token} className={`flex ${i >= 4 ? 'max-sm:hidden' : ''}`}>
                <a
                  href={`/open/letter/${l.token}`}
                  data-box="letter"
                  className="lt-paper group flex w-full flex-col p-6 transition-colors hover:bg-[#FBF4E4] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sand"
                >
                  <div className="flex items-center gap-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={characterSrc(l.characterKey ?? 'lettie_f1', l.characterImageUrl)} alt="" width={44} height={44} loading="lazy" className="w-11 h-11 shrink-0 rounded-xl bg-sky2 [image-rendering:pixelated]" />
                    <span className="flex-1 min-w-0 font-semibold text-paperInk leading-tight line-clamp-2">{who}</span>
                    <span className="grid place-items-center w-11 h-14 shrink-0">
                      {l.stamp && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={stampSrc(l.stamp)} alt="" width={44} height={55} loading="lazy" className="max-w-full max-h-full object-contain [image-rendering:pixelated]" />
                      )}
                    </span>
                  </div>
                  {l.prompt && <p className="mt-4 text-[13px] leading-snug font-medium text-paperInk2 line-clamp-1">{l.prompt}</p>}
                  <div className={`${l.prompt ? 'mt-2' : 'mt-4'} flex gap-3 h-[calc(1.625em*6)]`}>
                    <p className="flex-1 min-w-0 text-paperInk leading-relaxed whitespace-pre-line break-words line-clamp-6">{l.body}</p>
                    {l.imageUrl && (
                      <span className="relative shrink-0 w-[96px] h-[96px] overflow-hidden rounded-[12px] bg-paperDeep">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={l.imageUrl} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover object-[50%_20%]" />
                      </span>
                    )}
                  </div>
                  <span className="mt-auto pt-5 inline-flex items-center gap-1 font-bold text-[#B23A2F]">
                    {c.read} <span aria-hidden>→</span>
                  </span>
                </a>
              </li>
            )
          })}
        </ul>
        {/* 편지 쪽(/letters · /en/letters)에 동의 편지 전부가 전문·번역과 함께 있다 (2026-11-23) */}
        <div className="mt-10">
          <Link href={lettersPath(lang)} className="lt-btn lt-btn-ghost">
            {fill(c.all ?? FEATURED_COPY.en.all!, { n: String(total) })} <span aria-hidden>→</span>
          </Link>
        </div>
      </div>
    </section>
  )
}
