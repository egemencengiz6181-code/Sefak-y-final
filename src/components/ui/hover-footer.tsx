"use client";

import { useRef, useEffect, useState } from "react";
import Image from "next/image";
import { Link } from "@/navigation";
import { Mail, MapPin, Phone, ExternalLink } from "lucide-react";
import { useTranslations } from "next-intl";
import { SITE } from "@/config/site";

// ── TextHoverEffect ───────────────────────────────────────────────────────────
function TextHoverEffect({ text }: { text: string }) {
  const svgRef = useRef<SVGSVGElement>(null);
  const [cursor, setCursor] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);
  const [maskPos, setMaskPos] = useState({ cx: "50%", cy: "50%" });

  useEffect(() => {
    if (!svgRef.current || !hovered) return;
    const svg = svgRef.current;
    const rect = svg.getBoundingClientRect();
    const x = ((cursor.x - rect.left) / rect.width) * 100;
    const y = ((cursor.y - rect.top) / rect.height) * 100;
    setMaskPos({ cx: `${x}%`, cy: `${y}%` });
  }, [cursor, hovered]);

  return (
    <svg
      ref={svgRef}
      width="100%"
      viewBox="0 0 800 100"
      xmlns="http://www.w3.org/2000/svg"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onMouseMove={(e) => setCursor({ x: e.clientX, y: e.clientY })}
      className="select-none cursor-default"
    >
      <defs>
        {/* Base gradient */}
        <linearGradient id="footer-text-grad-base" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#7A0F13" />
          <stop offset="50%" stopColor="#E21F26" />
          <stop offset="100%" stopColor="#7A0F13" />
        </linearGradient>

        {/* Hover gradient */}
        <linearGradient id="footer-text-grad-hover" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E21F26" />
          <stop offset="40%" stopColor="#E65F5F" />
          <stop offset="100%" stopColor="#2E3192" />
        </linearGradient>

        {/* Radial mask for hover reveal */}
        <radialGradient
          id="footer-reveal-mask"
          cx={maskPos.cx}
          cy={maskPos.cy}
          r="30%"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="white" stopOpacity="1" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </radialGradient>

        <mask id="footer-mask">
          <rect width="100%" height="100%" fill={`url(#footer-reveal-mask)`} />
        </mask>
      </defs>

      {/* Stroke-only base layer */}
      <text
        x="50%"
        y="75%"
        textAnchor="middle"
        fontSize="80"
        letterSpacing="-2"
        fontWeight="900"
        fill="none"
        stroke="url(#footer-text-grad-base)"
        strokeWidth="1"
        style={{ fontFamily: "inherit", opacity: hovered ? 0.4 : 0.25, transition: "opacity 0.4s ease" }}
      >
        {text}
      </text>

      {/* Hover-revealed filled layer */}
      <text
        x="50%"
        y="75%"
        textAnchor="middle"
        fontSize="80"
        letterSpacing="-2"
        fontWeight="900"
        fill="url(#footer-text-grad-hover)"
        stroke="url(#footer-text-grad-hover)"
        strokeWidth="0.5"
        mask="url(#footer-mask)"
        style={{ fontFamily: "inherit", opacity: hovered ? 1 : 0, transition: "opacity 0.3s ease" }}
      >
        {text}
      </text>
    </svg>
  );
}

// ── HoverFooter ───────────────────────────────────────────────────────────────
export default function HoverFooter() {
  const nt = useTranslations("Navbar");
  const ft = useTranslations("Footer");

  const navLinks = [
    { name: nt("about"), href: "/about" },
    { name: nt("services"), href: "/services" },
    { name: nt("rankings"), href: "/derecelerimiz" },
    { name: nt("scholarship"), href: "/bursluluk" },
    { name: nt("blog"), href: "/blog" },
    { name: nt("contact"), href: "/contact" },
  ];

  const legalLinks = [
    { name: "Gizlilik Politikası", href: "/gizlilik-politikasi" },
    { name: "KVKK Aydınlatma Metni", href: "/kvkk-aydinlatma-metni" },
  ];

  const socialLinks: { icon: React.ReactNode; href: string; label: string }[] = SITE.instagram.map((href, i) => ({
    href,
    label: i === 0 ? "Sefaköy Final Instagram" : "Sefaköy Final LGS Instagram",
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
      </svg>
    ),
  }));

  return (
    <footer className="relative overflow-hidden border-t border-black/5 dark:border-white/5 bg-transparent">
      {/* Soft bottom wash — no hard-edged shapes */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none bg-gradient-to-t from-[#E21F26]/[0.04] to-transparent" />

      <div className="relative max-w-7xl mx-auto px-6 pt-20 pb-8">
        {/* Top grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pb-16 border-b border-black/5 dark:border-white/5">
          {/* Brand */}
          <div className="space-y-6">
            <Link href="/" className="inline-block pointer-events-auto">
              <Image
                src="/logos/sefak%C3%B6ylogo.png"
                alt="Sefaköy Final LGS Dershanesi"
                width={180}
                height={60}
                className="h-16 w-auto object-contain"
              />
            </Link>
            <p className="text-sm text-slate-500 dark:text-white/30 leading-relaxed max-w-xs">
              {ft('brand_tagline')}
            </p>
            <p className="text-xs text-slate-500 dark:text-white/40 leading-relaxed max-w-xs">
              <span className="block font-semibold text-slate-700 dark:text-white/70">{SITE.legalName}</span>
              {SITE.parentOrg} bünyesinde faaliyet gösteren özel öğretim kursudur.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((s, i) => (
                <a
                  key={i}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-9 h-9 rounded-full border border-black/8 dark:border-white/8 bg-black/[0.03] dark:bg-white/[0.03] flex items-center justify-center text-slate-400 dark:text-white/30 hover:text-[#E21F26] hover:border-[#E21F26]/40 transition-all pointer-events-auto"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Nav */}
          <div className="space-y-6">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-slate-400 dark:text-white/25">{ft('pages')}</p>
            <ul className="space-y-3">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-slate-500 dark:text-white/40 hover:text-slate-900 dark:hover:text-white transition-colors flex items-center gap-1.5 group pointer-events-auto"
                  >
                    <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 text-[#E21F26] transition-opacity" />
                    {l.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-6">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-slate-400 dark:text-white/25">{ft('contact')}</p>
            <ul className="space-y-4">
              <li>
                <a href={`mailto:${SITE.email}`} className="flex items-center gap-3 text-sm text-slate-500 dark:text-white/40 hover:text-slate-900 dark:hover:text-white transition-colors group pointer-events-auto break-all">
                  <Mail className="w-4 h-4 text-[#E21F26] shrink-0" />
                  {SITE.email}
                </a>
              </li>
              <li>
                <a href="tel:+902126011500" className="flex items-center gap-3 text-sm text-slate-500 dark:text-white/40 hover:text-slate-900 dark:hover:text-white transition-colors pointer-events-auto">
                  <Phone className="w-4 h-4 text-[#E21F26] shrink-0" />
                  0 212 601 15 00
                </a>
              </li>
              <li>
                <a href={SITE.mobileHref} className="flex items-center gap-3 text-sm text-slate-500 dark:text-white/40 hover:text-slate-900 dark:hover:text-white transition-colors pointer-events-auto">
                  <Phone className="w-4 h-4 text-[#E21F26] shrink-0" />
                  {SITE.mobile}
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm text-slate-500 dark:text-white/40">
                <MapPin className="w-4 h-4 text-[#E21F26] shrink-0 mt-0.5" />
                <span>{ft('address')}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* TextHoverEffect */}
        <div className="py-8 -mx-6 px-6 overflow-hidden">
          <TextHoverEffect text="FINAL YKS LGS" />
        </div>

        {/* Legal links */}
        <nav aria-label="Yasal metinler" className="pb-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          {legalLinks.map((l) => (
            <Link key={l.href} href={l.href} className="text-xs font-medium text-slate-500 dark:text-white/40 hover:text-[#E21F26] transition-colors pointer-events-auto">
              {l.name}
            </Link>
          ))}
          <a href={SITE.parentProfileUrl} target="_blank" rel="noopener" className="text-xs font-medium text-slate-500 dark:text-white/40 hover:text-[#E21F26] transition-colors pointer-events-auto">
            {SITE.parentOrg}
          </a>
        </nav>

        {/* Bottom bar */}
        <div className="pt-6 border-t border-black/5 dark:border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <p className="text-xs text-slate-400 dark:text-white/40">
            © {new Date().getFullYear()} {SITE.legalName} · {SITE.parentOrg} kurumudur. {ft('rights_suffix')}
          </p>
          <p className="text-xs text-slate-400 dark:text-white/40">
            {ft('tagline')}
          </p>
        </div>
      </div>
    </footer>
  );
}
