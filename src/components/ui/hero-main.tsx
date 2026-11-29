"use client";

import { ArrowRight, CalendarDays, MessageCircle, Star, Trophy } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { Link } from "@/navigation";

// Closed by default — keep the popup out of the initial hero bundle.
const ContactPopup = dynamic(() => import("@/components/shared/ContactPopup"), {
  ssr: false,
});

const STATS = [
  { value: "46+", label: "Yıllık deneyim" },
  { value: "%94", label: "LGS başarı oranı" },
  { value: "500+", label: "Mezun öğrenci" },
];

export default function HeroMain() {
  const t = useTranslations("HeroMain");
  const [popupOpen, setPopupOpen] = useState(false);

  return (
    <section className="relative overflow-hidden pt-32 md:pt-40 pb-16 md:pb-24">
      {/* Soft top wash — no shapes */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[70%] -z-10 bg-gradient-to-b from-[#E21F26]/[0.05] to-transparent dark:from-[#E21F26]/[0.08]" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-[1.05fr_1fr] gap-12 lg:gap-14 items-center">
        {/* ── TEXT ── */}
        <div>
          <div className="hero-animate hero-animate-1 inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#E21F26]/25 bg-[#E21F26]/[0.06] mb-7">
            <span className="w-1.5 h-1.5 rounded-full bg-[#E21F26] animate-pulse" />
            <span className="text-[11px] sm:text-xs font-semibold tracking-[0.12em] sm:tracking-[0.2em] uppercase text-[#E21F26] whitespace-nowrap">
              Sefaköy · Küçükçekmece / İstanbul
            </span>
          </div>

          <h1 className="hero-animate hero-animate-2 text-5xl sm:text-6xl xl:text-7xl font-bold tracking-tighter leading-[1.02] text-slate-900 dark:text-white mb-7">
            {t("title_prefix")}{" "}
            <span className="bg-gradient-to-r from-[#E21F26] via-[#E65F5F] to-[#2E3192] bg-clip-text text-transparent">
              {t("title_highlight")}
            </span>
            <br />
            {t("title_suffix")}
          </h1>

          <p className="hero-animate hero-animate-3 text-base md:text-lg text-slate-600 dark:text-white/60 leading-relaxed max-w-xl mb-9">
            {t("subtitle")}
          </p>

          <div className="hero-animate hero-animate-4 flex flex-col sm:flex-row gap-3 mb-12">
            <button
              onClick={() => setPopupOpen(true)}
              className="group inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-[#E21F26] hover:bg-[#BE1821] text-white font-semibold transition-all duration-300 hover:scale-105 active:scale-95 shadow-[0_12px_36px_-10px_rgba(226,31,38,0.75)]"
            >
              <MessageCircle className="w-4 h-4" />
              {t("cta")}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>
            <Link
              href="/services"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full border border-black/10 dark:border-white/15 bg-white/60 dark:bg-white/[0.03] text-slate-900 dark:text-white font-semibold hover:border-[#E21F26] hover:text-[#E21F26] transition-colors"
            >
              Programları incele
            </Link>
          </div>

          <dl className="hero-animate hero-animate-4 grid grid-cols-3 gap-4 max-w-lg pt-8 border-t border-black/[0.08] dark:border-white/10">
            {STATS.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="text-3xl md:text-4xl font-bold tracking-tighter text-slate-900 dark:text-white">{s.value}</dd>
                <dd className="text-xs md:text-sm text-slate-500 dark:text-white/50 mt-1">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* ── VISUAL ── */}
        <div className="relative hero-animate hero-animate-3">
          <div className="grid grid-cols-2 grid-rows-1 gap-4 h-[440px] sm:h-[520px]">
            <div className="relative rounded-[32px] overflow-hidden">
              <Image
                src="/okul2/okul-sinif.jpg"
                alt="Sefaköy Final Eğitim Kurumları binası"
                fill
                priority
                sizes="(max-width: 1024px) 50vw, 300px"
                className="object-cover"
              />
            </div>
            <div className="flex flex-col gap-4 min-h-0">
              <div className="relative flex-1 min-h-0 rounded-[32px] overflow-hidden">
                <Image
                  src="/okul2/okul-giris.jpg"
                  alt="Sefaköy Final sınıfında ders çalışan öğrenciler"
                  fill
                  priority
                  sizes="(max-width: 1024px) 50vw, 300px"
                  className="object-cover"
                />
              </div>
              <div className="rounded-[28px] bg-[#0b0b14] relative overflow-hidden p-5 sm:p-6">
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-br from-[#E21F26]/55 to-[#2E3192]/65" />
                <Trophy className="relative w-6 h-6 text-white mb-3" />
                <div className="relative text-white font-bold leading-tight">LGS &amp; YKS&apos;de<br />derece yapan öğrenciler</div>
                <Link href="/derecelerimiz" className="relative mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-white/80 hover:text-white">
                  Derecelerimiz <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* Floating: scholarship exam */}
          <Link
            href="/bursluluk"
            className="absolute -left-3 sm:-left-8 bottom-8 sm:bottom-12 flex items-center gap-3 pl-3 pr-5 py-3 rounded-2xl bg-white dark:bg-[#15151f] border border-black/[0.07] dark:border-white/10 shadow-[0_20px_50px_-15px_rgba(15,23,42,0.35)] hover:-translate-y-0.5 transition-transform"
          >
            <span className="w-11 h-11 rounded-xl bg-[#E21F26] text-white flex items-center justify-center">
              <CalendarDays className="w-5 h-5" />
            </span>
            <span>
              <span className="block text-sm font-bold text-slate-900 dark:text-white">Bursluluk Sınavı</span>
              <span className="block text-xs text-slate-500 dark:text-white/50">9–10 Ocak · Başvuru açık</span>
            </span>
          </Link>

          {/* Floating: rating chip */}
          <div className="hidden sm:flex absolute -top-4 right-6 items-center gap-2 px-4 py-2.5 rounded-full bg-white dark:bg-[#15151f] border border-black/[0.07] dark:border-white/10 shadow-[0_14px_40px_-15px_rgba(15,23,42,0.3)]">
            <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
            <span className="text-sm font-semibold text-slate-900 dark:text-white">Birebir takip &amp; rehberlik</span>
          </div>
        </div>
      </div>

      <ContactPopup isOpen={popupOpen} onClose={() => setPopupOpen(false)} />
    </section>
  );
}
