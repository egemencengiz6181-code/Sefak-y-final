import type { Metadata } from 'next';
import '../globals.css';

export const metadata: Metadata = {
  title: 'Başvuru Paneli',
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
};

export default function PanelLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr">
      <body className="bg-neutral-100 text-neutral-900 antialiased font-sans">{children}</body>
    </html>
  );
}
