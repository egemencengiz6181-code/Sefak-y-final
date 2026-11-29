"use client";

import { ArrowRight, MessageCircle } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import dynamic from "next/dynamic";

// Closed by default — keep framer-motion out of the initial hero bundle.
const ContactPopup = dynamic(() => import("@/components/shared/ContactPopup"), {
  ssr: false,
});

export default function HeroMain() {
  const t = useTranslations("HeroMain");
  const [popupOpen, setPopupOpen] = useState(false);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* ── BACKGROUND — soft top wash + faint grid, no circles ── */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-[#E21F26]/[0.04] via-background to-background dark:from-[#E21F26]/[0.06]" />
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[1] pointer-events-none opacity-[0.35] dark:opacity-[0.15] [background-image:linear-gradient(to_right,rgba(15,23,42,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,23,42,0.06)_1px,transparent_1px)] dark:[background-image:linear-gradient(to_right,rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]"
      />

      {/* ── CONTENT ── */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        {/* Eyebrow */}
        <div className="hero-animate hero-animate-1 inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#E21F26]/30 bg-[#E21F26]/10 bg-background/90 mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-[#E21F26] animate-pulse" />
          <span className="text-xs font-semibold tracking-[0.25em] uppercase text-[#E21F26]/80">
            Sefaköy · Küçükçekmece / İstanbul
          </span>
        </div>

        {/* Title */}
        <h1 className="hero-animate hero-animate-2 text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-[1.04] text-slate-900 dark:text-white mb-8">
          {t("title_prefix")}{" "}
          <span
            style={{
              background: "linear-gradient(to right, #E21F26, #E65F5F, #2E3192)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              WebkitTextFillColor: "transparent",
              color: "transparent",
              display: "inline-block",
            }}
          >
            {t("title_highlight")}
          </span>
          <br />
          {t("title_suffix")}
        </h1>

        {/* Subtitle */}
        <p className="hero-animate hero-animate-3 text-lg md:text-xl text-slate-500 dark:text-white/40 font-light leading-relaxed max-w-2xl mx-auto mb-12">
          {t("subtitle")}
        </p>

        {/* CTA */}
        <div className="hero-animate hero-animate-4 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => setPopupOpen(true)}
            className="group inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#E21F26] hover:bg-[#BE1821] text-white font-semibold text-sm tracking-wide transition-all duration-300 hover:scale-105 active:scale-95 shadow-[0_0_32px_rgba(226,31,38,0.45)] hover:shadow-[0_0_48px_rgba(226,31,38,0.6)]"
          >
            <MessageCircle className="w-4 h-4" />
            {t("cta")}
            <ArrowRight className="w-4 h-4 -translate-x-1 group-hover:translate-x-0 transition-transform" />
          </button>
        </div>
      </div>

      {/* ── BOTTOM FADE ── */}
      <div className="absolute bottom-0 left-0 right-0 h-32 z-[2] bg-gradient-to-t from-background to-transparent" />

      <ContactPopup isOpen={popupOpen} onClose={() => setPopupOpen(false)} />
    </section>
  );
}
