import Link from 'next/link';
import { readNextLinks } from '@/data/readNext';

/** 가이드·소개 페이지 하단 "더 읽기". 핵심 글로 내부 링크를 모은다 (src/data/readNext.ts 참고) */
export default function ReadNext({
  locale,
  path,
  className = 'lt-wrap max-w-[960px] py-12',
  tone = 'night',
}: {
  locale: 'ko' | 'en';
  /** 지금 페이지 경로(언어 접두사 포함) — 자기 자신은 빼고 보여 준다 */
  path: string;
  className?: string;
  /** 밤하늘 위(기본) 또는 편지지(.lt-sheet) 안 — 2026-12-20 리디자인 */
  tone?: 'night' | 'paper';
}) {
  const links = readNextLinks(locale, path);
  return (
    <nav aria-labelledby="read-next" className={className}>
      <h2 id="read-next" className={`text-2xl font-bold mb-5 ${tone === 'paper' ? 'text-paperInk' : 'text-paper'}`}>
        {locale === 'en' ? 'Read next' : '더 읽어 보기'}
      </h2>
      <ul className="grid sm:grid-cols-2 gap-3">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className={tone === 'paper' ? 'block rounded-xl bg-paperDeep/60 px-4 py-3 text-paperInk hover:bg-paperDeep transition-colors' : 'block rounded-xl border border-line bg-sky2 px-4 py-3 text-ink hover:bg-sky3 transition-colors'}>
              {l.title}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
