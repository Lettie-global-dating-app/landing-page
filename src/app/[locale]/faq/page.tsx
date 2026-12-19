import type { Metadata } from 'next';
import { ArticleEnd, ArticleHeader } from '@/components/night/ArticleChrome';
import { notFound } from 'next/navigation';
import { SITE_URL, isLocale, OG_LOCALE } from '@/i18n/config';
import { seoTitle } from '@/lib/seo';
import { FAQ_LOCALES, LOCALIZED_FAQ_NOINDEX, faqAlternates, getFaq } from '@/data/localizedFaq';

/**
 * 언어별 FAQ.
 *
 * hreflang 은 **FAQ 가 실제로 있는 언어끼리만** 잇는다. 한국어(/faq)와 영어(/en/faq)는
 * 기존 페이지가 담당하므로 함께 넣고, 그 외에는 `FAQ_LOCALES` 에 있는 언어만 넣는다.
 * 없는 언어를 가리키면 404 를 제출하는 셈이다.
 */

export function generateStaticParams() {
  return FAQ_LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const faq = getFaq(locale);
  if (!faq) return {};

  const url = `${SITE_URL}/${locale}/faq`;
  return {
    metadataBase: new URL(SITE_URL),
    title: { absolute: seoTitle(faq.title) },
    description: faq.description,
    keywords: faq.keywords,
    alternates: LOCALIZED_FAQ_NOINDEX ? { canonical: url } : { canonical: url, languages: faqAlternates() },
    openGraph: {
      type: 'website',
      locale: OG_LOCALE[locale],
      url,
      siteName: 'Lettie',
      title: faq.title,
      description: faq.description,
      images: [{ url: `${SITE_URL}/lettie-og-image.png`, width: 1200, height: 630 }],
    },
    twitter: {
      card: 'summary_large_image',
      title: faq.title,
      description: faq.description,
      images: [`${SITE_URL}/lettie-og-image.png`],
    },
    // 2026-11-04 다국어 FAQ 는 검색에서만 뺀다 (localizedFaq.ts LOCALIZED_FAQ_NOINDEX)
    robots: LOCALIZED_FAQ_NOINDEX
      ? { index: false, follow: true }
      : {
          index: true,
          follow: true,
          googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
        },
  };
}

export default async function LocaleFaqPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const faq = getFaq(locale);
  if (!faq) notFound();

  const url = `${SITE_URL}/${locale}/faq`;

  // 가시 텍스트와 같은 배열에서 생성한다 — 어긋날 수 없다.
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: locale,
    mainEntity: faq.items.map((it) => ({
      '@type': 'Question',
      name: it.q,
      acceptedAnswer: { '@type': 'Answer', text: it.a },
    })),
  };

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Lettie', item: `${SITE_URL}/${locale}` },
      { '@type': 'ListItem', position: 2, name: faq.title, item: url },
    ],
  };

  return (
    <div className="lt min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />

      {/* 2026-12-20 리디자인: 홈과 같은 밤하늘 머리, 내용은 편지지 한 장 */}
        <ArticleHeader lang={locale} />
      <section className="lt-wrap max-w-[860px] pt-4">
        <div className="lt-sheet p-6 sm:p-8 md:p-12">
          <h1 className="text-[2rem] sm:text-4xl font-extrabold tracking-[-0.025em] text-gray-800 mb-3 text-balance">{faq.title}</h1>
          <p className="text-xl text-gray-600 mb-10">{faq.subtitle}</p>

          <div className="space-y-6">
            {faq.items.map((it) => (
              <div key={it.q} className="rounded-xl bg-gray-50 p-6">
                <h2 className="font-semibold text-gray-800 mb-2 text-lg">{it.q}</h2>
                <p className="text-gray-600 leading-relaxed">{it.a}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap gap-4">
            <a
              href="https://apps.apple.com/app/id6746454876"
              target="_blank"
              rel="noopener noreferrer"
              className="lt-btn lt-btn-seal"
            >
              App Store
            </a>
            <a
              href="https://play.google.com/store/apps/details?id=com.dearglobe.dearglobe"
              target="_blank"
              rel="noopener noreferrer"
              className="lt-btn border border-paperInk/30 text-paperInk hover:bg-paperDeep"
            >
              Google Play
            </a>
          </div>
        </div>
      </section>
        <ArticleEnd lang={locale} />
      </div>
  );
}
