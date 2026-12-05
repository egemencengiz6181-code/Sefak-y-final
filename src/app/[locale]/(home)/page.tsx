import { DEFAULT_OG_IMAGE } from '@/config/site';
import type { Metadata } from 'next';
import HeroMain from '@/components/ui/hero-main';
import ServicesGrid from '@/components/sections/ServicesGrid';
import ScholarshipSection from '@/components/sections/ScholarshipSection';
import { getTranslations } from 'next-intl/server';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { ArrowRight, BookOpen, ClipboardCheck, Trophy, UserCheck, Users } from 'lucide-react';

const WHY_CARDS = [
  { icon: Users, title: 'Deneyimli Öğretmenler', text: 'Alanında uzman kadro ve birebir soru çözüm saatleri; öğrenci sorusunu istediği zaman sorabilir.' },
  { icon: UserCheck, title: 'Bireysel Takip', text: 'Tanıma ve dikkat testleri, rehberlik raporları ve dijital uygulamada izlenen başarı grafikleri.' },
  { icon: BookOpen, title: 'Baykuş Kütüphanesi', text: 'Haftanın 7 günü 08:30–19:00 açık, sessiz ve düzenli çalışma ortamı.' },
  { icon: ClipboardCheck, title: 'Deneme Kulübü', text: 'Haftada 1 deneme, son 3 ayda haftada 3; her denemeden sonra net analizi.' },
];

const TestimonialsSection = dynamic(() => import('@/components/sections/Testimonials'));
const LetsWorkSection = dynamic(() => import('@/components/ui/lets-work-section'));
const SectionWithMockup = dynamic(() => import('@/components/ui/section-with-mockup'));

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Index' });
  const origin = 'https://www.sefakoyfinal.com';
  return {
    title: t('title'),
    description: t('description'),
    alternates: {
      canonical: `${origin}/${locale}`,
      languages: { tr: `${origin}/tr`, 'x-default': `${origin}/tr` },
    },
    openGraph: {
      title: t('title'),
      description: t('description'),
      url: `${origin}/${locale}`,
      locale: locale === 'en' ? 'en_US' : 'tr_TR', images: [DEFAULT_OG_IMAGE] },
    twitter: {
      title: t('title'),
      description: t('description'), images: [DEFAULT_OG_IMAGE.url] },
  };
}

export default async function IndexPage({
  params,
}: {
  params: Promise<{locale: string}>;
}) {
  const {locale} = await params;
  const t = await getTranslations('WhyUs');
  const tt = await getTranslations('Testimonials');
  const testimonialItems = tt.raw('items') as { name: string; role: string; text: string }[];
  const testimonialsTitle = tt('title');
  const testimonialsSubtitle = tt('subtitle');

  return (
    <>
      <div className="relative z-10">
        <HeroMain />
        <ScholarshipSection />
        <ServicesGrid />

        {/* Neden Biz — bento grid */}
        <section className="py-16 md:py-28" aria-labelledby="why-heading">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-12">
              <div className="max-w-3xl">
                <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-primary mb-4">{t('title')}</h2>
                <p id="why-heading" className="text-3xl md:text-5xl font-bold tracking-tighter leading-tight text-slate-900 dark:text-white">
                  {t('description')}
                </p>
              </div>
              <Link
                href={`/${locale}/contact`}
                className="shrink-0 inline-flex items-center gap-2 px-7 py-3.5 bg-[#E21F26] hover:bg-[#BE1821] text-white font-semibold rounded-full transition-all hover:scale-105 active:scale-95 shadow-[0_10px_30px_-10px_rgba(226,31,38,0.7)]"
              >
                {t('cta')}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {/* Big stat card */}
              <div className="relative overflow-hidden md:col-span-2 lg:row-span-2 rounded-[32px] bg-[#0b0b14] p-8 md:p-10 flex flex-col justify-between min-h-[360px]">
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-br from-[#E21F26]/50 via-transparent to-[#2E3192]/60" />
                <div className="relative">
                  <Trophy className="w-10 h-10 text-white/90 mb-6" />
                  <h3 className="text-2xl md:text-3xl font-bold text-white tracking-tight mb-3">Kanıtlanmış Başarı</h3>
                  <p className="text-white/60 max-w-sm">LGS ve YKS&apos;de her yıl hedef lise ve üniversitelere yerleşen öğrencilerimizle gurur duyuyoruz.</p>
                </div>
                <div className="relative grid grid-cols-2 gap-6 mt-10">
                  <div>
                    <div className="text-5xl md:text-6xl font-bold text-white tracking-tighter">46+</div>
                    <div className="text-sm text-white/50 mt-1">Yıllık deneyim</div>
                  </div>
                  <div>
                    <div className="text-5xl md:text-6xl font-bold text-white tracking-tighter">%94</div>
                    <div className="text-sm text-white/50 mt-1">LGS başarı oranı</div>
                  </div>
                </div>
                <Link href={`/${locale}/derecelerimiz`} className="relative mt-8 inline-flex items-center gap-2 text-sm font-semibold text-white hover:gap-3 transition-all">
                  Derecelerimizi görün <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              {WHY_CARDS.map(({ icon: Icon, title, text }) => (
                <div
                  key={title}
                  className="rounded-[28px] border border-black/[0.07] dark:border-white/10 bg-white dark:bg-white/[0.03] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#E21F26]/30 hover:shadow-[0_20px_50px_-24px_rgba(226,31,38,0.35)]"
                >
                  <span className="w-12 h-12 rounded-2xl bg-[#E21F26]/10 text-[#E21F26] flex items-center justify-center mb-6">
                    <Icon className="w-6 h-6" />
                  </span>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">{title}</h3>
                  <p className="text-sm leading-relaxed text-slate-500 dark:text-white/50">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* LGS Programları Bölümü */}
        <SectionWithMockup
          badge="LGS ve YKS Programları"
          title={
            <>
              Sağlam Temel,<br />
              <span className="bg-gradient-to-r from-[#E21F26] via-[#E65F5F] to-[#2E3192] bg-clip-text text-transparent">
                Kanıtlanmış Başarı
              </span>
            </>
          }
          description="Sefaköy Final Kursu; Okul ve ödev destekli eğitim modeliyle, LGS'de ve YKS'de hedef lise ve üniversitelere ulaşmalarını sağlayan yenilikçi bir vizyonla hizmet vermektedir. Deneyimli öğretmen kadrosu ve zengin eğitim materyalleriyle her öğrencinin akademik seviyesini yükseltmeye odaklanırız."
        />

        <TestimonialsSection items={testimonialItems} title={testimonialsTitle} subtitle={testimonialsSubtitle} />
        <LetsWorkSection />
      </div>
    </>
  );
}
