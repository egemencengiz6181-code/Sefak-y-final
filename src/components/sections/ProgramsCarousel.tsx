'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, FileText, GraduationCap, Users } from 'lucide-react';
import { Link } from '@/navigation';
import { cn } from '@/lib/utils';

export type Program = {
  slug: string;
  title: string;
  description: string;
  href: string;
  features: string[];
};

type Category = 'ortaokul' | 'lise' | 'destek';

const CATEGORY: Record<string, Category> = {
  'ilkokul-grubu': 'ortaokul',
  '5-sinif': 'ortaokul',
  '6-sinif': 'ortaokul',
  '7-sinif': 'ortaokul',
  '8-sinif': 'ortaokul',
  '8-sinif-vip': 'ortaokul',
  '9-sinif': 'lise',
  '10-sinif': 'lise',
  '11-sinif': 'lise',
  '12-sinif': 'lise',
  mezun: 'lise',
  'ozel-ders': 'destek',
  'deneme-kulubu': 'destek',
};

const TABS: { key: 'all' | Category; label: string }[] = [
  { key: 'all', label: 'Tümü' },
  { key: 'ortaokul', label: 'İlkokul & Ortaokul · LGS' },
  { key: 'lise', label: 'Lise & Mezun · YKS' },
  { key: 'destek', label: 'Destek' },
];

const CHIP: Record<Category, string> = {
  ortaokul: 'LGS',
  lise: 'YKS',
  destek: 'Destek',
};

/** Kartın üstündeki büyük etiket: sınıf numarası ya da ikon. */
function Badge({ slug }: { slug: string }) {
  const num: Record<string, string> = {
    'ilkokul-grubu': '1–4',
    '5-sinif': '5',
    '6-sinif': '6',
    '7-sinif': '7',
    '8-sinif': '8',
    '8-sinif-vip': '8',
    '9-sinif': '9',
    '10-sinif': '10',
    '11-sinif': '11',
    '12-sinif': '12',
  };
  if (num[slug]) {
    return (
      <span className="flex items-baseline gap-1">
        <span className="text-6xl font-bold tracking-tighter bg-gradient-to-br from-[#E21F26] to-[#2E3192] bg-clip-text text-transparent leading-none">
          {slug === 'ilkokul-grubu' ? num[slug] : `${num[slug]}.`}
        </span>
        <span className="text-sm font-semibold text-slate-400 dark:text-white/40">sınıf</span>
        {slug === '8-sinif-vip' && (
          <span className="ml-2 px-2 py-0.5 rounded-md bg-amber-400/15 text-amber-600 dark:text-amber-400 text-xs font-bold tracking-wider">
            VIP
          </span>
        )}
      </span>
    );
  }
  const Icon = slug === 'mezun' ? GraduationCap : slug === 'ozel-ders' ? Users : FileText;
  return (
    <span className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#E21F26] to-[#2E3192] flex items-center justify-center">
      <Icon className="w-7 h-7 text-white" />
    </span>
  );
}

export default function ProgramsCarousel({ programs }: { programs: Program[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [tab, setTab] = useState<'all' | Category>('all');
  const [progress, setProgress] = useState(0);
  const [edges, setEdges] = useState({ start: true, end: false });

  const visible = tab === 'all' ? programs : programs.filter((p) => CATEGORY[p.slug] === tab);

  const update = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setProgress(max > 0 ? el.scrollLeft / max : 1);
    setEdges({ start: el.scrollLeft < 8, end: el.scrollLeft > max - 8 });
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollTo({ left: 0 });
    update();
    el.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      el.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [tab, update]);

  const scrollBy = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>('[data-card]');
    const step = card ? card.offsetWidth + 20 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  const arrowClass =
    'w-12 h-12 rounded-full border border-black/10 dark:border-white/10 bg-white dark:bg-white/5 flex items-center justify-center text-slate-700 dark:text-white transition-all hover:border-[#E21F26] hover:text-[#E21F26] disabled:opacity-30 disabled:pointer-events-none';

  return (
    <div>
      {/* Tabs + arrows */}
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-10">
        <div role="tablist" className="flex gap-2 overflow-x-auto no-scrollbar -mx-6 px-6 md:mx-0 md:px-0">
          {TABS.map((t) => (
            <button
              key={t.key}
              role="tab"
              aria-selected={tab === t.key}
              onClick={() => setTab(t.key)}
              className={cn(
                'shrink-0 px-5 py-2.5 rounded-full text-sm font-semibold transition-colors',
                tab === t.key
                  ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                  : 'bg-black/[0.04] dark:bg-white/[0.06] text-slate-600 dark:text-white/60 hover:bg-black/[0.08] dark:hover:bg-white/10'
              )}
            >
              {t.label}
            </button>
          ))}
        </div>
        <div className="hidden md:flex gap-3">
          <button className={arrowClass} onClick={() => scrollBy(-1)} disabled={edges.start} aria-label="Önceki programlar">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <button className={arrowClass} onClick={() => scrollBy(1)} disabled={edges.end} aria-label="Sonraki programlar">
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Track */}
      <div
        ref={trackRef}
        className="flex gap-5 overflow-x-auto snap-x snap-mandatory no-scrollbar scroll-smooth pb-6 px-6 md:px-[max(1.5rem,calc((100vw-80rem)/2+1.5rem))] scroll-px-6 md:scroll-px-[max(1.5rem,calc((100vw-80rem)/2+1.5rem))]"
      >
        {visible.map((p) => {
          const cat = CATEGORY[p.slug] ?? 'destek';
          return (
            <Link
              key={p.slug}
              href={p.href}
              data-card
              className="group snap-start shrink-0 w-[82vw] sm:w-[340px] flex flex-col rounded-[28px] border border-black/[0.07] dark:border-white/10 bg-white dark:bg-white/[0.03] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#E21F26]/40 hover:shadow-[0_20px_50px_-20px_rgba(226,31,38,0.35)]"
            >
              <div className="flex items-start justify-between mb-8 min-h-[60px]">
                <Badge slug={p.slug} />
                <span className="px-2.5 py-1 rounded-full text-[11px] font-bold tracking-wider uppercase bg-[#2E3192]/[0.07] text-[#2E3192] dark:bg-white/10 dark:text-white/70">
                  {p.slug === 'ilkokul-grubu' ? 'İlkokul' : CHIP[cat]}
                </span>
              </div>

              <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{p.title}</h4>
              <p className="text-sm leading-relaxed text-slate-500 dark:text-white/50 mb-6 line-clamp-3">{p.description}</p>

              <ul className="space-y-2.5 mb-8">
                {p.features.slice(0, 3).map((f) => (
                  <li key={f} className="flex gap-2.5 text-sm text-slate-700 dark:text-white/70">
                    <Check className="w-4 h-4 mt-0.5 shrink-0 text-[#E21F26]" />
                    <span className="line-clamp-1">{f}</span>
                  </li>
                ))}
              </ul>

              <span className="mt-auto pt-5 border-t border-black/[0.06] dark:border-white/10 flex items-center justify-between text-sm font-semibold text-slate-900 dark:text-white">
                Programı incele
                <span className="w-9 h-9 rounded-full bg-[#E21F26]/10 text-[#E21F26] flex items-center justify-center transition-colors group-hover:bg-[#E21F26] group-hover:text-white">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </span>
            </Link>
          );
        })}
      </div>

      {/* Progress */}
      <div className="max-w-7xl mx-auto px-6 mt-4">
        <div className="h-1 rounded-full bg-black/[0.06] dark:bg-white/10 overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#E21F26] to-[#2E3192] transition-[width] duration-150"
            style={{ width: `${Math.max(12, progress * 100)}%` }}
          />
        </div>
        <p className="md:hidden mt-3 text-xs text-slate-400 text-center">Kaydırarak tüm programları görün →</p>
      </div>
    </div>
  );
}
