import { DEFAULT_OG_IMAGE } from '@/config/site';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.sefakoyfinal.com'),
  title: {
    default: 'Sefaköy Final LGS Dershanesi',
    // Every page title already carries the brand; a suffix template would
    // duplicate it ("… | Sefaköy Final LGS Dershanesi | Sefaköy Final LGS Dershanesi").
    template: '%s',
  },
  description: "Küçükçekmece — Sefaköy Final LGS Dershanesi. LGS'de hedef okula giden yol.",
  authors: [{ name: 'Sefaköy Final LGS Dershanesi', url: 'https://www.sefakoyfinal.com' }],
  creator: 'Sefaköy Final LGS Dershanesi',
  publisher: 'Sefaköy Final LGS Dershanesi',
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  openGraph: {
    type: 'website',
    siteName: 'Sefaköy Final LGS Dershanesi',
    locale: 'tr_TR', images: [DEFAULT_OG_IMAGE] },
  twitter: {
    card: 'summary_large_image', images: [DEFAULT_OG_IMAGE.url] },
  formatDetection: { telephone: true, email: true, address: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return children;
}
