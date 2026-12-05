import type { Metadata } from 'next';
import Image from 'next/image';
import { ArrowRight, Clock } from 'lucide-react';
import { Link } from '@/navigation';
import { BLOG_POSTS } from '@/lib/blog';
import { SITE, DEFAULT_OG_IMAGE } from '@/config/site';

const TITLE = 'Blog: LGS, YKS ve Veli Rehberi | Sefaköy Final';
const DESCRIPTION =
  "Sefaköy Final blog: Sefaköy ve Küçükçekmece'de LGS, YKS (TYT-AYT) hazırlık, kurs seçimi ve veli rehberi yazıları.";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const url = `${SITE.origin}/${locale}/blog`;
  return {
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: url, languages: { tr: `${SITE.origin}/tr/blog` } },
    openGraph: { title: TITLE, description: DESCRIPTION, url, locale: 'tr_TR', type: 'website', images: [DEFAULT_OG_IMAGE] },
    twitter: { title: TITLE, description: DESCRIPTION, images: [DEFAULT_OG_IMAGE.url] },
  };
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' });
}

export default async function BlogIndexPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    '@id': `${SITE.origin}/${locale}/blog#blog`,
    name: 'Sefaköy Final Blog',
    url: `${SITE.origin}/${locale}/blog`,
    inLanguage: 'tr-TR',
    publisher: { '@id': `${SITE.origin}/#organization` },
    blogPost: BLOG_POSTS.map((p) => ({
      '@type': 'BlogPosting',
      headline: p.title,
      url: `${SITE.origin}/${locale}/blog/${p.slug}`,
      datePublished: p.datePublished,
      dateModified: p.dateModified,
    })),
  };

  return (
    <div className="min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="max-w-7xl mx-auto px-6 pt-36 md:pt-44 pb-12 md:pb-16">
        <p className="text-sm font-bold uppercase tracking-[0.3em] text-primary mb-5">Blog</p>
        <h1 className="text-4xl md:text-6xl font-bold tracking-tighter leading-[1.05] text-slate-900 dark:text-white max-w-4xl">
          LGS, YKS ve veli rehberi yazıları
        </h1>
        <p className="mt-6 text-lg text-slate-600 dark:text-white/65 max-w-2xl leading-relaxed">
          Sefaköy ve Küçükçekmece&apos;deki öğrenciler ve veliler için sınav hazırlığı, kurs seçimi ve verimli çalışma üzerine rehber içerikler.
        </p>
      </section>

      <section className="max-w-7xl mx-auto px-6 pb-24" aria-label="Blog yazıları">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {BLOG_POSTS.map((post) => (
            <article
              key={post.slug}
              className="group flex flex-col overflow-hidden rounded-[28px] border border-black/[0.07] dark:border-white/10 bg-white dark:bg-white/[0.03] transition-all duration-300 hover:-translate-y-1 hover:border-[#E21F26]/30 hover:shadow-[0_20px_50px_-24px_rgba(226,31,38,0.35)]"
            >
              <Link href={`/blog/${post.slug}`} className="relative block aspect-[16/10] overflow-hidden" tabIndex={-1} aria-hidden="true">
                <Image
                  src={post.image}
                  alt=""
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 400px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </Link>
              <div className="flex flex-1 flex-col p-7">
                <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-white/50 mb-4">
                  <span className="px-2.5 py-1 rounded-full bg-[#E21F26]/10 text-[#E21F26] font-semibold">{post.category}</span>
                  <time dateTime={post.datePublished}>{formatDate(post.datePublished)}</time>
                  <span className="inline-flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{post.readingMinutes} dk</span>
                </div>
                <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white leading-snug mb-3">
                  <Link href={`/blog/${post.slug}`} className="hover:text-[#E21F26] transition-colors">{post.title}</Link>
                </h2>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-white/60 mb-6">{post.excerpt}</p>
                <Link
                  href={`/blog/${post.slug}`}
                  className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-[#E21F26] hover:gap-3 transition-all"
                  aria-label={`${post.title} yazısını oku`}
                >
                  Devamını oku <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
