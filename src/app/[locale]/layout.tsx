import type { Metadata } from 'next';
import {getMessages, getTranslations} from 'next-intl/server';
import Navbar from '@/components/shared/Navbar';
import Footer from '@/components/shared/Footer';
import MobileStickyButton from '@/components/shared/MobileStickyButton';
import SuccessPopup from '@/components/shared/SuccessPopup';
import Providers from './providers';
import {locales} from '@/config/locales';
import {getClientMessages} from '@/lib/client-messages';
import { Inter } from 'next/font/google';
import { SITE, DEFAULT_OG_IMAGE, GTM_ID } from '@/config/site';
import '../globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  preload: true,
  fallback: ['system-ui', '-apple-system', 'sans-serif'],
});

const ORIGIN = 'https://www.sefakoyfinal.com';

const SERVICES: { slug: string; name: string }[] = [
  { slug: 'ilkokul-grubu', name: 'İlkokul Grubu (1-4. Sınıf)' },
  { slug: '5-sinif', name: '5. Sınıf' },
  { slug: '6-sinif', name: '6. Sınıf' },
  { slug: '7-sinif', name: '7. Sınıf' },
  { slug: '8-sinif', name: '8. Sınıf' },
  { slug: '8-sinif-vip', name: '8. Sınıf VIP' },
  { slug: '9-sinif', name: '9. Sınıf' },
  { slug: '10-sinif', name: '10. Sınıf' },
  { slug: '11-sinif', name: '11. Sınıf' },
  { slug: '12-sinif', name: '12. Sınıf' },
  { slug: 'mezun', name: 'Mezun' },
  { slug: 'ozel-ders', name: 'Özel Ders' },
  { slug: 'deneme-kulubu', name: 'Deneme Kulübü' },
];


// Structured data for search engines and AI answer engines (Google, Bing,
// ChatGPT, Perplexity …). Keep facts here in sync with the visible site copy.
const JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': ['EducationalOrganization', 'LocalBusiness'],
      '@id': `${ORIGIN}/#organization`,
      name: 'Sefaköy Final LGS Dershanesi',
      legalName: SITE.legalName,
      alternateName: ['Sefaköy Final', 'Sefaköy Final Dershanesi', 'Sefaköy Final Özel Öğretim Kursu', 'Sefaköy Final LGS Dershanesi', 'Final Sefaköy'],
      url: ORIGIN,
      logo: `${ORIGIN}/logos/sefak%C3%B6ylogo.png`,
      image: `${ORIGIN}/okul2/okul-giris.jpg`,
      description:
        "İstanbul Küçükçekmece Sefaköy'de LGS ve YKS (TYT-AYT) hazırlık kursu. 1-4. sınıf ödev desteği, 5-8. sınıf ortaokul, 9-12. sınıf lise ve mezun grupları; deneyimli öğretmenler ve kişisel takip.",
      address: {
        '@type': 'PostalAddress',
        streetAddress: SITE.streetAddress,
        addressLocality: 'Küçükçekmece',
        addressRegion: 'İstanbul',
        addressCountry: 'TR',
      },
      geo: { '@type': 'GeoCoordinates', latitude: SITE.geo.lat, longitude: SITE.geo.lng },
      hasMap: 'https://www.google.com/maps/place/Sefak%C3%B6y+Final+%C3%96zel+%C3%96%C4%9Fretim+Kursu/@41.0043554,28.7982502,15z',
      areaServed: ['Sefaköy', 'Küçükçekmece', 'Halkalı', 'Atakent', 'Kanarya', 'Bahçelievler', 'Avcılar', 'Bakırköy', 'İstanbul'].map(
        (name) => ({ '@type': 'Place', name })
      ),
      telephone: SITE.phoneE164,
      email: SITE.email,
      parentOrganization: { '@type': 'EducationalOrganization', name: SITE.parentOrg, url: SITE.parentUrl },
      contactPoint: [
        { '@type': 'ContactPoint', telephone: SITE.phoneE164, contactType: 'customer service', areaServed: 'TR', availableLanguage: 'Turkish' },
        { '@type': 'ContactPoint', telephone: '+905493880884', contactType: 'admissions', areaServed: 'TR', availableLanguage: 'Turkish' },
      ],
      priceRange: '₺₺',
      sameAs: [...SITE.instagram, SITE.parentProfileUrl],
      knowsAbout: ['LGS hazırlık', 'YKS hazırlık', 'TYT', 'AYT', 'Bursluluk sınavı', 'Ortaokul takviye', 'Lise takviye', 'Özel ders'],
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
          opens: '09:00',
          closes: '21:00',
        },
      ],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Programlarımız',
        itemListElement: SERVICES.map(({ slug, name }) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Course', name: `${name} — Sefaköy Final`, description: `${name} programı`, url: `${ORIGIN}/tr/services/${slug}`, provider: { '@id': `${ORIGIN}/#organization` } },
        })),
      },
    },
    {
      '@type': 'WebSite',
      '@id': `${ORIGIN}/#website`,
      url: ORIGIN,
      name: 'Sefaköy Final LGS Dershanesi',
      inLanguage: 'tr-TR',
      publisher: { '@id': `${ORIGIN}/#organization` },
    },
  ],
};

export function generateStaticParams() {
  return locales.map((locale) => ({locale}));
}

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
    keywords: [
      'Sefaköy LGS Dershanesi',
      'Sefaköy LGS kursu',
      'Sefaköy YKS kursu',
      'Sefaköy dershane',
      'Sefaköy özel öğretim kursu',
      'Küçükçekmece dershanesi',
      'Küçükçekmece LGS kursu',
      'Küçükçekmece YKS kursu',
      'Halkalı dershane',
      'LGS hazırlık',
      'YKS hazırlık',
      'İstanbul dershaneleri',
      'Sefaköy Final',
      'ortaokul kursu',
      'lise kursu',
      '5. sınıf kursu',
      '6. sınıf kursu',
      '7. sınıf kursu',
      '8. sınıf kursu',
      'TYT AYT kursu',
    ],
    category: 'education',
    openGraph: {
      type: 'website',
      locale: 'tr_TR',
      siteName: 'Sefaköy Final LGS Dershanesi',
      title: t('title'),
      description: t('description'),
      url: `${origin}/${locale}`, images: [DEFAULT_OG_IMAGE] },
    twitter: {
      card: 'summary_large_image',
      title: t('title'),
      description: t('description'), images: [DEFAULT_OG_IMAGE.url] },
    appleWebApp: {
      capable: true,
      title: 'Sefaköy Final',
      statusBarStyle: 'default',
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{locale: string}>;
}) {
  const {locale} = await params;
  const messages = await getMessages();
  // Only the namespaces client components read — keeps ~40 kB of server-only
  // copy (Services.items bodies, meta tags) out of every page's HTML.
  const clientMessages = getClientMessages(messages);

  return (
    <html lang={locale} className={inter.variable} suppressHydrationWarning>
      <head>
        {/* Google Tag Manager */}
        <script async src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`} />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`,
          }}
        />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        {/* No font preconnect: next/font self-hosts Inter from /_next/static,
            so the browser never contacts fonts.googleapis.com. */}
        {/* JSON-LD: EducationalOrganization structured data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(JSON_LD),
          }}
        />
      </head>
      <body className="bg-background text-foreground antialiased selection:bg-primary/30 min-h-screen relative font-sans" suppressHydrationWarning>
        <Providers locale={locale} messages={clientMessages}>
            <Navbar />
            <main id="main" className="relative z-10 pb-24 xl:pb-0">
              {children}
            </main>
            <Footer />
            {/* Mobil sticky buton — her sayfada görünür, layout seviyesinde */}
            <MobileStickyButton />
            {/* Form gönderildiğinde "Başvurunuz alınmıştır" pop-up'ı */}
            <SuccessPopup />
        </Providers>
      </body>
    </html>
  );
}
