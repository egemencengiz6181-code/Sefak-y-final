import { Link } from '@/navigation';
import { SITE } from '@/config/site';

interface Props {
  eyebrow: string;
  title: string;
  updated: string;
  html: string;
}

/** Shared shell for legal documents (Gizlilik Politikası, KVKK). */
export default function LegalPage({ eyebrow, title, updated, html }: Props) {
  return (
    <div className="min-h-screen">
      <header className="max-w-3xl mx-auto px-6 pt-36 md:pt-44 pb-8">
        <p className="text-sm font-bold uppercase tracking-[0.3em] text-primary mb-5">{eyebrow}</p>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tighter leading-[1.1] text-slate-900 dark:text-white">{title}</h1>
        <p className="mt-4 text-sm text-slate-500 dark:text-white/50">
          Son güncelleme: <time dateTime={updated}>{new Date(updated).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' })}</time>
        </p>
      </header>

      <div className="max-w-3xl mx-auto px-6 pb-12">
        <div className="rounded-[24px] border border-black/[0.07] dark:border-white/10 bg-white dark:bg-white/[0.03] p-6 md:p-8 mb-10">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-slate-400 dark:text-white/40 mb-3">Veri Sorumlusu</p>
          <dl className="grid grid-cols-1 sm:grid-cols-[140px_1fr] gap-x-4 gap-y-2 text-sm">
            <dt className="text-slate-500 dark:text-white/50">Yasal unvan</dt>
            <dd className="font-semibold text-slate-900 dark:text-white">{SITE.legalName}</dd>
            <dt className="text-slate-500 dark:text-white/50">Bağlı olduğu grup</dt>
            <dd className="text-slate-800 dark:text-white/80">
              <a href={SITE.parentProfileUrl} target="_blank" rel="noopener" className="underline underline-offset-2 hover:text-[#E21F26]">{SITE.parentOrg}</a>
            </dd>
            <dt className="text-slate-500 dark:text-white/50">Adres</dt>
            <dd className="text-slate-800 dark:text-white/80">{SITE.address}</dd>
            <dt className="text-slate-500 dark:text-white/50">Telefon</dt>
            <dd><a href={SITE.phoneHref} className="text-slate-800 dark:text-white/80 hover:text-[#E21F26]">{SITE.phone}</a></dd>
            <dt className="text-slate-500 dark:text-white/50">E-posta</dt>
            <dd><a href={`mailto:${SITE.email}`} className="text-slate-800 dark:text-white/80 hover:text-[#E21F26] break-all">{SITE.email}</a></dd>
          </dl>
        </div>

        <div className="blog-content" dangerouslySetInnerHTML={{ __html: html }} />

        <nav aria-label="Yasal metinler" className="mt-12 flex flex-wrap gap-3 text-sm">
          <Link href="/gizlilik-politikasi" className="px-4 py-2 rounded-full border border-black/10 dark:border-white/15 hover:border-[#E21F26] hover:text-[#E21F26] transition-colors">Gizlilik Politikası</Link>
          <Link href="/kvkk-aydinlatma-metni" className="px-4 py-2 rounded-full border border-black/10 dark:border-white/15 hover:border-[#E21F26] hover:text-[#E21F26] transition-colors">KVKK Aydınlatma Metni</Link>
          <Link href="/contact" className="px-4 py-2 rounded-full border border-black/10 dark:border-white/15 hover:border-[#E21F26] hover:text-[#E21F26] transition-colors">İletişim</Link>
        </nav>
      </div>
    </div>
  );
}
