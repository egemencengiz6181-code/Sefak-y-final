import { DEFAULT_OG_IMAGE } from '@/config/site';
import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';

// Valid service slugs that match messages keys
const validSlugs = [
  'ilkokul-grubu',
  '5-sinif',
  '6-sinif',
  '7-sinif',
  '8-sinif',
  '8-sinif-vip',
  '9-sinif',
  '10-sinif',
  '11-sinif',
  '12-sinif',
  'mezun',
  'ozel-ders',
  'deneme-kulubu',
] as const;

type ServiceSlug = (typeof validSlugs)[number];

function isValidSlug(slug: string): slug is ServiceSlug {
  return validSlugs.includes(slug as ServiceSlug);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const origin = 'https://www.sefakoyfinal.com';
  const path = `${origin}/${locale}/services/${slug}`;

  if (!isValidSlug(slug)) {
    return {
      alternates: { canonical: path },
    };
  }

  const t = await getTranslations({ locale, namespace: `Services.items.${slug}` });

  const title = t('meta_title');
  const description = t('meta_description');

  return {
    title,
    description,
    alternates: {
      canonical: path,
      languages: {
        tr: `${origin}/tr/services/${slug}`,
      },
    },
    openGraph: {
      title,
      description,
      url: path,
      locale: locale === 'en' ? 'en_US' : 'tr_TR', images: [DEFAULT_OG_IMAGE] },
    twitter: {
      title,
      description, images: [DEFAULT_OG_IMAGE.url] },
  };
}

export default function ServiceSlugLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
