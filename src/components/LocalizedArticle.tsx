import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { SITE_URL, urlFor } from '@/i18n/config';
import { getHomeCopy } from '@/i18n/home';
import { ORG_ID } from '@/lib/schema';
import { inline, renderMiniMarkdown } from '@/lib/miniMarkdown';
import { ARTICLE_DATE, ARTICLE_PATH, ARTICLE_SLUGS, type Article, type ArticleSlug } from '@/data/articles/types';
import { getArticle } from '@/data/articles/lookup';
import { listLocalizedPosts } from '@/data/localizedPosts';
import { FAQ_LOCALES } from '@/data/localizedFaq';
import type { Locale } from '@/i18n/config';
import { ArticleEnd, ArticleHeader, ArticleTitle } from '@/components/night/ArticleChrome';
import { StoreButtons } from '@/components/night/parts';


/**
 * 한국어·영어 밖 언어로 쓴 글(펜팔 앱·추천·Slowly 대안·가이드 두 편)의 공용 셸.
 * GuideArticle 과 같은 원칙: h1 아래 직답 문단, 화면 FAQ 와 FAQPage JSON-LD 를 같은 배열에서, Article·Breadcrumb LD.
 * 라벨(블로그·가이드·질문·다운로드)은 그 언어의 홈 문구에서 가져온다.
 */
export default function LocalizedArticle({ locale, slug, article }: { locale: string; slug: ArticleSlug; article: Article }) {
  const t = getHomeCopy(locale);
  const path = ARTICLE_PATH[slug];
  const url = urlFor(locale, path);
  const section = path.startsWith('/guide') ? t.nav.guide : path.startsWith('/blog') ? t.nav.blog : null;

  // 같은 언어의 다른 글 — 전에는 글끼리 서로 링크가 없어 「2026 추천」 26개 언어판은 들어오는 링크가 0이었다 (2026-10-07)
  const more = [
    ...ARTICLE_SLUGS.filter((s) => s !== slug)
      .map((s) => ({ href: `/${locale}${ARTICLE_PATH[s]}`, title: getArticle(locale, s)?.title }))
      .filter((l): l is { href: string; title: string } => !!l.title),
    ...listLocalizedPosts(locale as Locale).map((p) => ({ href: `/${locale}/blog/${p.id}`, title: p.post.title })),
    ...(FAQ_LOCALES.includes(locale) ? [{ href: `/${locale}/faq`, title: t.faqTitle }] : []),
  ];

  const ld = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: article.title,
      description: article.description.replace(/\*\*/g, ''),
      inLanguage: locale,
      datePublished: ARTICLE_DATE,
      dateModified: ARTICLE_DATE,
      mainEntityOfPage: url,
      author: { '@id': ORG_ID },
      publisher: { '@id': ORG_ID },
      image: `${SITE_URL}/og/${locale}.png`,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: locale,
      mainEntity: article.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      // 가운데 '가이드' 칸은 넣지 않는다 — 언어별 가이드 목록 쪽이 없어(/xx/guide 는 /en/guide 로 간다) 주소 없는 칸이 되고,
      // 구글이 "'item' 입력란 누락"으로 탐색경로 전체를 무효 처리했다(서치 콘솔 66건, 2026-10-23)
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Lettie', item: urlFor(locale) },
        { '@type': 'ListItem', position: 2, name: article.title, item: url },
      ],
    },
  ];

  return (
    <div className="lt min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      {/* 2026-12-20 리디자인: 홈과 같은 밤하늘 머리 + 제목 띠, 본문은 편지지 */}
      <ArticleHeader lang={locale} />
      <ArticleTitle
        title={article.title}
        subtitle={article.subtitle}
        eyebrow={
          <nav aria-label="breadcrumb" className="font-[family-name:var(--lt-sans)] text-sm text-ink3">
            <Link href={`/${locale}`} className="inline-flex items-center gap-2 hover:text-paper transition-colors">
              <ArrowLeft className="w-4 h-4 rtl:-scale-x-100" />
              Lettie
            </Link>
            {section && <span className="ms-2">/ {section}</span>}
          </nav>
        }
      />
      <div className="lt-wrap max-w-[960px] -mt-16 relative">
        <article className="lt-sheet p-6 sm:p-8 md:p-12">
          {/* 직답 문단에 **굵게** 를 쓴 글이 있다 — 기호가 그대로 보이지 않게 그린다 */}
          <p className="text-lg leading-relaxed text-paperInk rounded-2xl border-s-4 border-[var(--seal)] bg-paperDeep/60 p-5 mb-6" dangerouslySetInnerHTML={{ __html: inline(article.answer) }} />
          <div className="mb-10">
            <StoreButtons tone="paper" />
          </div>

          {renderMiniMarkdown(article.body)}

          <section className="mt-14">
            <h2 className="text-2xl font-bold text-paperInk mb-6">{t.faqTitle}</h2>
            <dl className="space-y-4">
              {article.faqs.map((f) => (
                <div key={f.q} className="rounded-2xl bg-paperDeep/50 p-5">
                  <dt className="font-semibold text-paperInk mb-2">{f.q}</dt>
                  <dd className="text-paperInk2 leading-relaxed">{f.a}</dd>
                </div>
              ))}
            </dl>
          </section>

          {more.length > 0 && (
            <nav aria-labelledby="read-more" className="mt-14">
              <h2 id="read-more" className="text-2xl font-bold text-paperInk mb-5">{t.blogTitle}</h2>
              <ul className="grid sm:grid-cols-2 gap-3">
                {more.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="block rounded-xl bg-paperDeep/60 px-4 py-3 text-paperInk hover:bg-paperDeep transition-colors">
                      {l.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}

          <div className="mt-14 pt-8 border-t border-paperDeep flex flex-wrap items-center gap-4 justify-between">
            <time dateTime={ARTICLE_DATE} className="text-sm text-paperInk3">{ARTICLE_DATE}</time>
            <Link href={`/${locale}`} className="lt-btn lt-btn-seal">
              {t.nav.download}
            </Link>
          </div>
        </article>
      </div>
      <ArticleEnd lang={locale} />
    </div>
  );
}
