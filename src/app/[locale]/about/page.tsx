import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import { ArrowRight, BookOpen, Compass, Target, Trophy, Users } from 'lucide-react';
import { Link } from '@/navigation';
import LocationMap from '@/components/shared/LocationMap';
import LetsWorkSection from '@/components/ui/lets-work-section';

const STATS = [
  { icon: Trophy, value: '46+', label: 'Yıllık deneyim' },
  { icon: Users, value: '500+', label: 'Mezun öğrenci' },
  { icon: Target, value: '%94', label: 'LGS başarı oranı' },
  { icon: BookOpen, value: '1–12', label: 'Sınıf + mezun' },
];

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'About' });

  return (
    <div className="min-h-screen">
      {/* ── HERO ── */}
      <section className="max-w-7xl mx-auto px-6 pt-36 md:pt-44 pb-16 md:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <p className="hero-animate hero-animate-1 text-sm font-bold uppercase tracking-[0.3em] text-primary mb-5">{t('title')}</p>
            <h1 className="hero-animate hero-animate-2 text-5xl md:text-7xl font-bold tracking-tighter leading-[1.04] text-slate-900 dark:text-white mb-8">
              {t('hero_slogan')}
            </h1>
            <p className="hero-animate hero-animate-3 text-lg md:text-xl text-slate-600 dark:text-white/65 leading-relaxed mb-10 max-w-xl">
              {t('content')}
            </p>
            <div className="hero-animate hero-animate-4 flex flex-wrap gap-3">
              <Link
                href="/services"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#E21F26] hover:bg-[#BE1821] text-white font-semibold transition-all hover:scale-105 shadow-[0_10px_30px_-10px_rgba(226,31,38,0.7)]"
              >
                Programlarımız <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/derecelerimiz"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-black/10 dark:border-white/15 text-slate-900 dark:text-white font-semibold hover:border-[#E21F26] hover:text-[#E21F26] transition-colors"
              >
                Derecelerimiz
              </Link>
            </div>
          </div>

          <div className="relative grid grid-cols-5 gap-4 h-[420px] md:h-[520px]">
            <div className="col-span-3 relative rounded-[32px] overflow-hidden">
              <Image src="/okul2/okul-giris.jpg" alt="Sefaköy Final dershanesi binası" fill priority sizes="(max-width: 1024px) 60vw, 380px" className="object-cover" />
            </div>
            <div className="col-span-2 flex flex-col gap-4">
              <div className="relative flex-1 rounded-[32px] overflow-hidden">
                <Image src="/okul2/okul-sinif.jpg" alt="Sefaköy Final sınıfında öğrenciler" fill sizes="(max-width: 1024px) 40vw, 250px" className="object-cover" />
              </div>
              <div className="rounded-[28px] bg-[#0b0b14] relative overflow-hidden p-6">
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-br from-[#E21F26]/50 to-[#2E3192]/60" />
                <div className="relative text-4xl font-bold text-white tracking-tighter">46+</div>
                <div className="relative text-sm text-white/70">yıldır Sefaköy&apos;de</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section className="max-w-7xl mx-auto px-6 pb-16 md:pb-24">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
          {STATS.map(({ icon: Icon, value, label }) => (
            <div key={label} className="rounded-[28px] border border-black/[0.07] dark:border-white/10 bg-white dark:bg-white/[0.03] p-6 md:p-7">
              <Icon className="w-6 h-6 text-[#E21F26] mb-5" />
              <div className="text-4xl md:text-5xl font-bold tracking-tighter text-slate-900 dark:text-white">{value}</div>
              <div className="text-sm text-slate-500 dark:text-white/50 mt-1">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── VISION / MISSION ── */}
      <section className="max-w-7xl mx-auto px-6 pb-8" aria-labelledby="vm-heading">
        <h2 id="vm-heading" className="text-3xl md:text-5xl font-bold tracking-tighter text-slate-900 dark:text-white mb-10 max-w-3xl">
          {t('subtitle')}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="rounded-[32px] bg-[#0b0b14] relative overflow-hidden p-8 md:p-12">
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-br from-[#E21F26]/45 via-transparent to-[#2E3192]/55" />
            <div className="relative">
              <Compass className="w-9 h-9 text-white mb-8" />
              <h3 className="text-3xl font-bold text-white mb-4">{t('vision.title')}</h3>
              <p className="text-lg text-white/70 leading-relaxed">{t('vision.text')}</p>
            </div>
          </div>
          <div className="rounded-[32px] border border-black/[0.07] dark:border-white/10 bg-white dark:bg-white/[0.03] p-8 md:p-12">
            <Target className="w-9 h-9 text-[#E21F26] mb-8" />
            <h3 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">{t('mission.title')}</h3>
            <p className="text-lg text-slate-600 dark:text-white/65 leading-relaxed">{t('mission.text')}</p>
          </div>
        </div>
        <blockquote className="mt-12 md:mt-16 max-w-3xl mx-auto text-center">
          <p className="text-2xl md:text-3xl font-semibold tracking-tight text-slate-900 dark:text-white leading-snug">
            “{t('founder.text')}”
          </p>
          <footer className="mt-4 text-sm font-semibold uppercase tracking-[0.25em] text-primary">{t('founder.role')}</footer>
        </blockquote>
      </section>

      <LocationMap />
      <LetsWorkSection />
    </div>
);
}
