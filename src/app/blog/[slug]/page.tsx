import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { Calendar, Clock, ArrowLeft, Share2, Mail, Feather, ArrowRight } from 'lucide-react';
import { notFound } from 'next/navigation';
import { ArticleEnd, ArticleHeader } from '@/components/night/ArticleChrome';
import ReactMarkdown from 'react-markdown';
import { seoDesc, seoTitle } from '@/lib/seo';
import { ORG_ID } from '@/lib/schema';
import remarkGfm from 'remark-gfm';
import { articleMdComponents, stripLeadingH1 } from '@/lib/markdown';
import { blogPosts } from '@/data/blogPosts';
import { koEnAlternates } from '@/i18n/config';
import { localizedArticleAlternatesForPath } from '@/data/articles/lookup';
import { localizedAlternatesFor } from '@/data/localizedPosts';
import { relatedPostIds } from '@/data/readNext';
import { isBlogIndexed } from '@/data/searchPrune';

type Props = {
  params: Promise<{ slug: string }>
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts[slug];

  if (!post) {
    return {
      title: 'Post Not Found',
    };
  }

  return {
    title: { absolute: seoTitle(post.seoTitle ?? post.title) },
    description: seoDesc(post.description),
    keywords: post.keywords,
    authors: [{ name: post.author }],
    openGraph: {
      title: post.title,
      description: seoDesc(post.description),
      type: 'article',
      publishedTime: post.date,
      authors: [post.author],
      url: `https://lettie-penpal.com/blog/${slug}`,
      siteName: 'Lettie',
      // 페이지 openGraph 는 레이아웃 것을 통째로 대체하므로 이미지를 직접 넣어야 한다.
      images: [{ url: 'https://lettie-penpal.com/lettie-og-image.png', width: 1200, height: 630 }],
    },
    // 2026-11-13 검색에서 뺀 글(searchPrune.ts)은 noindex 이고 hreflang 묶음에도 안 들어간다
    ...(isBlogIndexed(slug, 'ko')
      ? {
          alternates: {
            canonical: `https://lettie-penpal.com/blog/${slug}`,
            languages: { ...koEnAlternates(`/blog/${slug}`), ...localizedAlternatesFor(slug), ...localizedArticleAlternatesForPath(`/blog/${slug}`) },
          },
        }
      : { robots: { index: false, follow: true }, alternates: { canonical: `https://lettie-penpal.com/blog/${slug}` } }),
  };
}

export async function generateStaticParams() {
  return Object.keys(blogPosts).map((slug) => ({
    slug: slug,
  }));
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = blogPosts[slug];

  if (!post) {
    notFound();
  }

  // JSON-LD 구조화 데이터 - BlogPosting
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    image: `https://lettie-penpal.com${post.image}`,
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    author: { '@id': ORG_ID },
    publisher: { '@id': ORG_ID },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://lettie-penpal.com/blog/${slug}`,
    },
  };

  // FAQ Schema — 글 데이터의 faq 만 쓴다. 화면에 없는 FAQ 를 LD 에만 넣던 하드코딩(두 글)은 2026-09-24 글 데이터로 옮겼다.
  const faqJsonLd: Record<string, unknown> | null = post.faq
    ? { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: post.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }
    : null;


  // BreadcrumbList 구조화 데이터
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: '홈',
        item: 'https://lettie-penpal.com',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: '블로그',
        item: 'https://lettie-penpal.com/blog',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: post.title,
        item: `https://lettie-penpal.com/blog/${slug}`,
      },
    ],
  };

  return (
    <div className="lt min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}

      {/* 2026-12-20 리디자인: 홈과 같은 밤하늘 머리, 글은 편지지 */}
      <ArticleHeader lang="ko" back={{ href: '/blog', label: '블로그 목록으로' }} />

      {/* Article */}
      <article className="lt-sheet mx-auto w-[calc(100%-40px)] max-w-[920px] mt-4 p-6 sm:p-8 md:p-12">
        {/* Breadcrumb */}
        <nav className="mb-8 text-sm">
          <ol className="flex items-center space-x-2 text-muted-foreground">
            <li><Link href="/" className="hover:text-primary">홈</Link></li>
            <li>/</li>
            <li><Link href="/blog" className="hover:text-primary">블로그</Link></li>
            <li>/</li>
            <li className="text-foreground font-semibold">{post.title}</li>
          </ol>
        </nav>

        {/* Article Header */}
        <header className="mb-12">
          <div className="flex items-center gap-4 mb-4 text-sm text-muted-foreground">
            <span className="bg-primary-light text-primary px-3 py-1 rounded-full">
              {post.category}
            </span>
            <span className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              {post.date}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              {post.readTime} 읽기
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            {post.title}
          </h1>
          <p className="text-xl text-muted-foreground">
            {post.description}
          </p>
        </header>

        {/* Featured Icon Section */}
        <div className="relative mb-12">
          {post.image?.startsWith('/v2/') ? (
            <div className="relative h-72 md:h-96 rounded-3xl overflow-hidden night">
              <Image src={post.image} alt={post.title} fill sizes="(max-width: 768px) 100vw, 900px" className="object-cover object-top" priority />
            </div>
          ) : (
          <div className="relative h-64 bg-gradient-to-br from-primary to-secondary rounded-3xl overflow-hidden">
            {/* Decorative Pattern */}
            <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC40Ij48cGF0aCBkPSJNMzYgMzRjMC0yLjIxLTEuNzktNC00LTRzLTQgMS43OS00IDQgMS43OSA0IDQgNCA0LTEuNzkgNC00em0wLTEyYzAtMi4yMS0xLjc5LTQtNC00cy00IDEuNzktNCA0IDEuNzkgNCA0IDQgNC0xLjc5IDQtNHptMC0xMmMwLTIuMjEtMS43OS00LTQtNHMtNCAxLjc5LTQgNCAxLjc5IDQgNCA0IDQtMS43OSA0LTR6Ii8+PC9nPjwvZz48L3N2Zz4=')]"></div>

            {/* Animated blobs */}
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-white/20 rounded-full mix-blend-overlay filter blur-3xl animate-blob"></div>
            <div className="absolute top-0 right-1/4 w-96 h-96 bg-white/20 rounded-full mix-blend-overlay filter blur-3xl animate-blob animation-delay-2000"></div>

            {/* Category Icon */}
            <div className="absolute inset-0 flex items-center justify-center text-white">
              {post.category === '감성' && <Feather className="w-24 h-24" strokeWidth={1.5} />}
              {post.category === '커뮤니티' && <Mail className="w-24 h-24" strokeWidth={1.5} />}
              {post.category === '가이드' && <ArrowRight className="w-24 h-24" strokeWidth={1.5} />}
              {post.category === '문화' && <Calendar className="w-24 h-24" strokeWidth={1.5} />}
              {post.category === '학습' && <Clock className="w-24 h-24" strokeWidth={1.5} />}
              {!['감성', '커뮤니티', '가이드', '문화', '학습'].includes(post.category) && <Mail className="w-24 h-24" strokeWidth={1.5} />}
            </div>
          </div>
          )}
        </div>

        {/* Article Content */}
        <div className="prose max-w-none">
          <ReactMarkdown remarkPlugins={[remarkGfm]} components={articleMdComponents}>
            {stripLeadingH1(post.content)}
          </ReactMarkdown>
        </div>

        {/* FAQ — 보이는 글과 FAQPage JSON-LD 가 같은 데이터 */}
        {post.faq && (
          <section className="mt-12 pt-8 border-t border-border">
            <h2 className="text-2xl font-bold mb-6">자주 묻는 질문</h2>
            <dl className="space-y-6">
              {post.faq.map((f) => (
                <div key={f.q}>
                  <dt className="font-semibold text-foreground">{f.q}</dt>
                  <dd className="mt-2 text-muted-foreground leading-relaxed">{f.a}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        {/* Share Section */}
        <div className="mt-12 pt-8 border-t border-border">
          <div className="flex items-center justify-between">
            <Link
              href="/blog"
              className="flex items-center gap-2 text-primary hover:text-primary-dark font-semibold"
            >
              <ArrowLeft className="w-5 h-5" />
              블로그 목록으로
            </Link>
            <button className="flex items-center gap-2 text-muted-foreground hover:text-primary">
              <Share2 className="w-5 h-5" />
              공유하기
            </button>
          </div>
        </div>
      </article>

      {/* Related Posts */}
      <section className="lt-wrap py-16">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-[-0.025em] text-paper mb-3">
              다른 이야기도 읽어보세요
            </h2>
            <p className="text-ink2">비슷한 주제의 따뜻한 편지들</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {relatedPostIds(post.id)
              .map((id) => blogPosts[id])
              .map((relatedPost) => {
                const categoryIcons: Record<string, React.ReactNode> = {
                  '감성': <Feather className="w-6 h-6" />,
                  '커뮤니티': <Mail className="w-6 h-6" />,
                  '가이드': <ArrowRight className="w-6 h-6" />,
                  '문화': <Calendar className="w-6 h-6" />,
                  '학습': <Clock className="w-6 h-6" />
                };

                return (
                  <Link
                    key={relatedPost.id}
                    href={`/blog/${relatedPost.id}`}
                    className="group lt-card overflow-hidden hover:bg-sky3 transition-colors"
                  >
                    <div className="h-24 bg-sky1 flex items-center justify-center text-star">
                      {categoryIcons[relatedPost.category] || <Mail className="w-6 h-6" />}
                    </div>
                    <div className="p-6">
                      <span className="inline-block text-xs font-semibold text-sand mb-2">
                        {relatedPost.category}
                      </span>
                      <h3 className="text-lg font-bold text-paper mb-2 line-clamp-2">
                        {relatedPost.title}
                      </h3>
                      <p className="text-ink2 text-sm mb-3 line-clamp-2">
                        {relatedPost.description}
                      </p>
                      <span className="text-star font-semibold text-sm flex items-center gap-2">
                        자세히 읽기
                        <ArrowRight className="w-4 h-4" />
                      </span>
                    </div>
                  </Link>
                );
              })}
          </div>
        </div>
      </section>

      <ArticleEnd lang="ko" />
    </div>
  );
}