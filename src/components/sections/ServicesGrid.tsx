import { getTranslations } from 'next-intl/server';
import ProgramsCarousel from '@/components/sections/ProgramsCarousel';

const serviceSlugs = ['ilkokul-grubu', '5-sinif', '6-sinif', '7-sinif', '8-sinif', '8-sinif-vip', '9-sinif', '10-sinif', '11-sinif', '12-sinif', 'mezun', 'ozel-ders', 'deneme-kulubu'];

export default async function ServicesSection() {
  const t = await getTranslations('Services');

  const programs = serviceSlugs.map((slug) => ({
    slug,
    title: t(`items.${slug}.title`),
    description: t(`items.${slug}.description`),
    href: `/services/${slug}`,
    features: (t.raw(`items.${slug}.features`) as string[]).slice(0, 3),
  }));

  return (
    <section className="pt-20 pb-12 md:py-28 relative overflow-hidden bg-transparent" aria-labelledby="programs-heading">
      <div className="max-w-7xl mx-auto px-6 mb-12">
        <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-primary mb-4">{t('title')}</h2>
        <h3 id="programs-heading" className="text-4xl md:text-6xl font-bold tracking-tighter text-slate-900 dark:text-white max-w-3xl">
          {t('subtitle')}
        </h3>
      </div>

      <ProgramsCarousel programs={programs} />
    </section>
  );
}
