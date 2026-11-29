import { getTranslations } from 'next-intl/server';
import { ProgramCard } from '@/components/sections/ProgramsCarousel';
import { CATEGORY, type Category, type Program } from '@/lib/programs';

const SLUGS = ['ilkokul-grubu', '5-sinif', '6-sinif', '7-sinif', '8-sinif', '8-sinif-vip', '9-sinif', '10-sinif', '11-sinif', '12-sinif', 'mezun', 'ozel-ders', 'deneme-kulubu'];

const GROUPS: { key: Category; title: string; subtitle: string }[] = [
  { key: 'ortaokul', title: 'İlkokul & Ortaokul', subtitle: '1–8. sınıf · Okul desteği ve LGS hazırlık' },
  { key: 'lise', title: 'Lise & Mezun', subtitle: '9–12. sınıf ve mezun · TYT-AYT (YKS) hazırlık' },
  { key: 'destek', title: 'Destek Programları', subtitle: 'Birebir özel ders ve deneme kulübü' },
];

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Services' });

  const programs: Program[] = SLUGS.map((slug) => ({
    slug,
    title: t(`items.${slug}.title`),
    description: t(`items.${slug}.description`),
    href: `/services/${slug}`,
    features: (t.raw(`items.${slug}.features`) as string[]).slice(0, 3),
  }));

  return (
    <div className="min-h-screen pt-36 md:pt-40 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        <header className="mb-16 md:mb-20 max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-primary mb-4">Sefaköy Final</p>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-slate-900 dark:text-white mb-6">{t('title')}</h1>
          <p className="text-lg md:text-xl text-slate-500 dark:text-white/60 leading-relaxed">{t('subtitle')}</p>
          <nav className="flex flex-wrap gap-2 mt-8" aria-label="Program grupları">
            {GROUPS.map((g) => (
              <a
                key={g.key}
                href={`#${g.key}`}
                className="px-5 py-2.5 rounded-full text-sm font-semibold bg-black/[0.04] dark:bg-white/[0.06] text-slate-700 dark:text-white/70 hover:bg-slate-900 hover:text-white dark:hover:bg-white dark:hover:text-slate-900 transition-colors"
              >
                {g.title}
              </a>
            ))}
          </nav>
        </header>

        {GROUPS.map((g) => (
          <section key={g.key} id={g.key} className="scroll-mt-32 mb-20 last:mb-0" aria-labelledby={`${g.key}-title`}>
            <div className="flex items-end justify-between gap-6 mb-8 pb-6 border-b border-black/[0.07] dark:border-white/10">
              <div>
                <h2 id={`${g.key}-title`} className="text-2xl md:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">{g.title}</h2>
                <p className="text-slate-500 dark:text-white/50 mt-2">{g.subtitle}</p>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {programs.filter((p) => CATEGORY[p.slug] === g.key).map((p) => (
                <ProgramCard key={p.slug} program={p} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
