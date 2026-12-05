import { DEFAULT_OG_IMAGE } from '@/config/site';
import type { Metadata } from 'next';
import ScholarshipForm from '@/components/sections/ScholarshipForm';

const origin = 'https://www.sefakoyfinal.com';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const title = 'Bursluluk Sınavı Başvuru Formu | Sefaköy Final';
  const description =
    'Sefaköy Final bursluluk sınavı başvuru formu. 9-10 Ocak tarihlerinde yapılacak sınava 7., 8., 11. ve 12. sınıf öğrencileri için hemen başvurun.';
  const url = `${origin}/${locale}/bursluluk`;
  return {
    title,
    description,
    alternates: { canonical: url, languages: { tr: `${origin}/tr/bursluluk` } },
    openGraph: { title, description, url, locale: 'tr_TR', images: [DEFAULT_OG_IMAGE] },
    twitter: { title, description, images: [DEFAULT_OG_IMAGE.url] },
  };
}

export default function ScholarshipPage() {
  return (
    <div className="min-h-screen bg-background">
      <section className="pt-36 pb-10 px-6 text-center">
        <div className="max-w-3xl mx-auto space-y-6">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-primary/70">Sefaköy Final</p>
          <h1 className="text-4xl md:text-6xl font-black text-foreground leading-tight">
            Bursluluk Sınavı Başvuru Formu
          </h1>
          <p className="text-lg text-foreground/70 max-w-xl mx-auto leading-relaxed">
            Sınav tarihini seçin, bilgilerinizi doldurun; başvurunuzu aldıktan sonra sizinle iletişime geçelim.
          </p>
        </div>
      </section>

      <section className="pb-28 px-6">
        <div className="max-w-3xl mx-auto">
          <ScholarshipForm />
        </div>
      </section>
    </div>
  );
}
