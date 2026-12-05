import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, Clock, Phone } from 'lucide-react';
import { Link } from '@/navigation';
import { BLOG_POSTS, getPost } from '@/lib/blog';
import { SITE } from '@/config/site';
import { locales } from '@/config/locales';

export function generateStaticParams() {
  return locales.flatMap((locale) => BLOG_POSTS.map((p) => ({ locale, slug: p.slug })));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  const url = `${SITE.origin}/${locale}/blog/${post.slug}`;
  return {
    title: post.metaTitle,
    description: post.description,
    keywords: post.keywords,
    alternates: { canonical: url, languages: { tr: `${SITE.origin}/tr/blog/${post.slug}` } },
    openGraph: {
      type: 'article',
      title: post.title,
      description: post.description,
      url,
      locale: 'tr_TR',
      publishedTime: post.datePublished,
      modifiedTime: post.dateModified,
      section: post.category,
      tags: post.keywords,
      images: [{ url: `${SITE.origin}${post.image}`, alt: post.imageAlt }],
    },
    twitter: { title: post.title, description: post.description, images: [`${SITE.origin}${post.image}`] },
  };
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' });
}

export default async function BlogPostPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const url = `${SITE.origin}/${locale}/blog/${post.slug}`;
  const others = BLOG_POSTS.filter((p) => p.slug !== post.slug);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        '@id': `${url}#article`,
        headline: post.title,
        description: post.description,
        image: `${SITE.origin}${post.image}`,
        datePublished: post.datePublished,
        dateModified: post.dateModified,
        inLanguage: 'tr-TR',
        keywords: post.keywords.join(', '),
        articleSection: post.category,
        mainEntityOfPage: url,
        author: { '@type': 'Organization', name: SITE.legalName, url: SITE.origin },
        publisher: { '@id': `${SITE.origin}/#organization` },
      },
      {
        '@type': 'FAQPage',
        mainEntity: post.faq.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Ana Sayfa', item: `${SITE.origin}/${locale}` },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE.origin}/${locale}/blog` },
          { '@type': 'ListItem', position: 3, name: post.title, item: url },
        ],
      },
    ],
  };

  return (
    <article className="min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <header className="max-w-3xl mx-auto px-6 pt-36 md:pt-44 pb-10">
        <nav aria-label="Sayfa yolu" className="mb-8 text-sm text-slate-500 dark:text-white/50">
          <ol className="flex flex-wrap items-center gap-2">
            <li><Link href="/" className="hover:text-[#E21F26]">Ana Sayfa</Link></li>
            <li aria-hidden="true">/</li>
            <li><Link href="/blog" className="hover:text-[#E21F26]">Blog</Link></li>
          </ol>
        </nav>
        <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 dark:text-white/50 mb-5">
          <span className="px-2.5 py-1 rounded-full bg-[#E21F26]/10 text-[#E21F26] font-semibold">{post.category}</span>
          <time dateTime={post.datePublished}>{formatDate(post.datePublished)}</time>
          <span className="inline-flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{post.readingMinutes} dk okuma</span>
        </div>
        <h1 className="text-3xl md:text-5xl font-bold tracking-tighter leading-[1.1] text-slate-900 dark:text-white">{post.title}</h1>
        <p className="mt-6 text-lg text-slate-600 dark:text-white/65 leading-relaxed">{post.excerpt}</p>
      </header>

      <div className="max-w-4xl mx-auto px-6">
        <div className="relative aspect-[16/9] overflow-hidden rounded-[28px]">
          <Image src={post.image} alt={post.imageAlt} fill priority sizes="(max-width: 896px) 100vw, 896px" className="object-cover" />
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-6 py-12 md:py-16">
        <div className="blog-content" dangerouslySetInnerHTML={{ __html: post.html }} />

        <section aria-labelledby="faq-heading" className="mt-14">
          <h2 id="faq-heading" className="text-2xl md:text-3xl font-bold tracking-tight text-slate-900 dark:text-white mb-6">Sık Sorulan Sorular</h2>
          <div className="space-y-3">
            {post.faq.map((f) => (
              <details key={f.q} className="group rounded-2xl border border-black/[0.07] dark:border-white/10 bg-white dark:bg-white/[0.03] p-5 open:shadow-sm">
                <summary className="cursor-pointer list-none flex items-start justify-between gap-4 font-semibold text-slate-900 dark:text-white">
                  {f.q}
                  <span aria-hidden="true" className="text-[#E21F26] transition-transform group-open:rotate-45 text-xl leading-none">+</span>
                </summary>
                <p className="mt-3 text-slate-600 dark:text-white/65 leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <aside className="mt-14 rounded-[28px] bg-[#0b0b14] relative overflow-hidden p-8 md:p-10">
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-br from-[#E21F26]/45 via-transparent to-[#2E3192]/55" />
          <div className="relative">
            <p className="text-2xl font-bold text-white tracking-tight mb-3">Ücretsiz ön görüşme için bize ulaşın</p>
            <p className="text-white/70 mb-6">Sefaköy Final Özel Öğretim Kursu · Kartaltepe Mah., Küçükçekmece / İstanbul</p>
            <div className="flex flex-wrap gap-3">
              <Link href="/contact" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#E21F26] hover:bg-[#BE1821] text-white font-semibold transition-colors">
                İletişime Geç <ArrowRight className="w-4 h-4" />
              </Link>
              <a href={SITE.phoneHref} className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-slate-900 font-semibold hover:bg-white/90 transition-colors">
                <Phone className="w-4 h-4" /> {SITE.phone}
              </a>
            </div>
          </div>
        </aside>

        <nav aria-label="İlgili programlar" className="mt-12">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-slate-400 dark:text-white/40 mb-4">İlgili programlar</p>
          <ul className="flex flex-wrap gap-2">
            {post.related.map((r) => (
              <li key={r.href}>
                <Link href={r.href} className="inline-block px-4 py-2 rounded-full border border-black/10 dark:border-white/15 text-sm font-medium text-slate-700 dark:text-white/80 hover:border-[#E21F26] hover:text-[#E21F26] transition-colors">
                  {r.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <section aria-labelledby="more-heading" className="max-w-7xl mx-auto px-6 pb-24">
        <h2 id="more-heading" className="text-2xl md:text-3xl font-bold tracking-tight text-slate-900 dark:text-white mb-6">Diğer yazılar</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {others.map((p) => (
            <Link
              key={p.slug}
              href={`/blog/${p.slug}`}
              className="group rounded-[24px] border border-black/[0.07] dark:border-white/10 bg-white dark:bg-white/[0.03] p-6 hover:border-[#E21F26]/30 transition-colors"
            >
              <span className="text-xs font-semibold text-[#E21F26]">{p.category}</span>
              <span className="mt-2 block text-lg font-bold text-slate-900 dark:text-white leading-snug group-hover:text-[#E21F26] transition-colors">{p.title}</span>
            </Link>
          ))}
        </div>
        <Link href="/blog" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-slate-600 dark:text-white/60 hover:text-[#E21F26]">
          <ArrowLeft className="w-4 h-4" /> Tüm yazılar
        </Link>
      </section>
    </article>
  );
}
