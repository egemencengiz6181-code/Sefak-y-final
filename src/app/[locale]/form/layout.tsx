import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'FormLanding' });

  return {
    title: t('meta_title'),
    description: t('meta_description'),
    alternates: { canonical: `https://www.sefakoyfinal.com/${locale}/form` },
    openGraph: { title: t('meta_title'), description: t('meta_description'), url: `https://www.sefakoyfinal.com/${locale}/form`, locale: 'tr_TR', images: [{ url: '/og-image.jpg', width: 1200, height: 630 }] },
    robots: {
      index: false,
      follow: false,
      googleBot: {
        index: false,
        follow: false,
      },
    },
  };
}

export default function FormLayout({ children }: { children: React.ReactNode }) {
  return children;
}
