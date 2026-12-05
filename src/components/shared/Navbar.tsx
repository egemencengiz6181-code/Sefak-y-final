"use client"

import React, { useEffect, useState, useRef, useMemo, useCallback } from "react"
import { Link, usePathname } from "@/navigation"
import { LucideIcon, ChevronDown, GraduationCap, BookOpen, Users, FileText, Menu, X, Trophy, Award, Star, ClipboardList } from "lucide-react"
import { cn } from "@/lib/utils"
import { useTranslations } from 'next-intl'
import LanguageSwitcher from "./LanguageSwitcher"
import Image from "next/image"
import dynamic from "next/dynamic"
import ThemeToggle from "./ThemeToggle"

const AnalysisModal = dynamic(() => import('./AnalysisModal'), { ssr: false })

interface NavItem {
  name: string
  url: string
  icon: LucideIcon
  hasMegaMenu?: boolean
  mobileOnly?: boolean
}

interface ServiceItem {
  title: string
  description: string
  href: string
  icon: LucideIcon
}

export default function Navbar() {
  const t = useTranslations('Navbar')
  const st = useTranslations('Services')
  const pathname = usePathname()
  const [isHovered, setIsHovered] = useState<string | null>(null)
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false)
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  const openMenu = useCallback((name: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current)
    setIsHovered(name)
  }, [])

  const closeMenu = useCallback(() => {
    closeTimer.current = setTimeout(() => setIsHovered(null), 80)
  }, [])

  const navItems: NavItem[] = useMemo(() => [
    { name: t('home'), url: "/", icon: BookOpen },
    { name: t('about'), url: "/about", icon: BookOpen },
    { name: t('services'), url: "/services", icon: ChevronDown, hasMegaMenu: true },
    { name: t('guidance'), url: "/rehberlik", icon: Users },
    { name: t('rankings'), url: "/derecelerimiz", icon: Trophy },
    { name: t('scholarship'), url: "/bursluluk", icon: ClipboardList },
    { name: t('references'), url: "/references", icon: Award },
    { name: t('blog'), url: "/blog", icon: FileText, mobileOnly: true },
    { name: t('contact'), url: "/contact", icon: BookOpen },
  // eslint-disable-next-line react-hooks/exhaustive-deps
  ], [t])

  const services: ServiceItem[] = useMemo(() => [
    { title: st('items.ilkokul-grubu.title'), description: st('items.ilkokul-grubu.description'), href: "/services/ilkokul-grubu", icon: BookOpen },
    { title: st('items.5-sinif.title'), description: st('items.5-sinif.description'), href: "/services/5-sinif", icon: BookOpen },
    { title: st('items.6-sinif.title'), description: st('items.6-sinif.description'), href: "/services/6-sinif", icon: BookOpen },
    { title: st('items.7-sinif.title'), description: st('items.7-sinif.description'), href: "/services/7-sinif", icon: GraduationCap },
    { title: st('items.8-sinif.title'), description: st('items.8-sinif.description'), href: "/services/8-sinif", icon: Trophy },
    { title: st('items.8-sinif-vip.title'), description: st('items.8-sinif-vip.description'), href: "/services/8-sinif-vip", icon: Star },
    { title: st('items.9-sinif.title'), description: st('items.9-sinif.description'), href: "/services/9-sinif", icon: GraduationCap },
    { title: st('items.10-sinif.title'), description: st('items.10-sinif.description'), href: "/services/10-sinif", icon: GraduationCap },
    { title: st('items.11-sinif.title'), description: st('items.11-sinif.description'), href: "/services/11-sinif", icon: GraduationCap },
    { title: st('items.12-sinif.title'), description: st('items.12-sinif.description'), href: "/services/12-sinif", icon: Trophy },
    { title: st('items.mezun.title'), description: st('items.mezun.description'), href: "/services/mezun", icon: Award },
    { title: st('items.ozel-ders.title'), description: st('items.ozel-ders.description'), href: "/services/ozel-ders", icon: Users },
    { title: st('items.deneme-kulubu.title'), description: st('items.deneme-kulubu.description'), href: "/services/deneme-kulubu", icon: FileText },
  // eslint-disable-next-line react-hooks/exhaustive-deps
  ], [st])

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Rota değişince mobil menüyü kapat
  useEffect(() => {
    setIsMobileOpen(false)
    setMobileServicesOpen(false)
  }, [pathname])

  // Mobil menü açıkken body scroll'u engelle
  useEffect(() => {
    if (isMobileOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => { document.body.style.overflow = "" }
  }, [isMobileOpen])

  const activeTab = navItems.find((item) => {
    if (item.url === "/") return pathname === "/" || pathname === ""
    return pathname.startsWith(item.url)
  })?.name || t('home')

  const servicesLabel = t('services')

  return (
    <>
    <header className={cn(
      "fixed top-0 left-0 right-0 z-50 w-full px-4 sm:px-6 xl:px-10 flex items-center justify-between pointer-events-none transition-all duration-300",
      isScrolled
        ? "py-2.5 bg-[#f4f4f8]/95 dark:bg-[#0a0a0f]/95 border-b border-black/[0.06] dark:border-white/[0.06] shadow-[0_8px_30px_-12px_rgba(0,0,0,0.12)]"
        : "py-5 border-b border-transparent"
    )}>
      {/* Logo - Sol Taraf */}
      <div className="pointer-events-auto w-auto xl:w-[220px] 2xl:w-[260px] flex items-center shrink-0">
        <Link href="/" className="flex items-center">
          <Image 
                      src="/logos/sefak%C3%B6ylogo.png"
            alt="Sefaköy Final LGS Dershanesi" 
            width={240} 
            height={72} 
            className={cn("w-auto object-contain transition-all duration-300", isScrolled ? "h-[48px] xl:h-[56px]" : "h-[56px] xl:h-[72px]")}
            priority
          />
        </Link>
      </div>

      {/* Nav Linkleri - Orta Kısım (sadece desktop) */}
      <div className="pointer-events-auto hidden xl:flex flex-col items-center">
        <div className={cn(
          "flex items-center gap-1 py-1 px-1 rounded-full relative max-w-fit transition-all duration-300",
          "bg-white dark:bg-neutral-900",
          "border border-black/[0.08] dark:border-white/[0.08]",
          "shadow-[0_4px_24px_rgba(0,0,0,0.06)] dark:shadow-[0_4px_24px_rgba(0,0,0,0.3)]"
        )}>
          {navItems.filter((item) => !item.mobileOnly).map((item) => {
            const isActive = activeTab === item.name

            return (
              <div
                key={item.name}
                onMouseEnter={() => item.hasMegaMenu ? openMenu(item.name) : undefined}
                onMouseLeave={() => item.hasMegaMenu ? closeMenu() : undefined}
                className="relative"
              >
                <Link
                  href={item.url}
                  className={cn(
                    "relative cursor-pointer text-sm font-semibold whitespace-nowrap px-3 2xl:px-4 py-2 rounded-full transition-colors flex items-center gap-2",
                    "text-black/60 hover:text-black dark:text-white/60 dark:hover:text-white",
                    isActive && "text-[#E21F26] dark:text-white"
                  )}
                >
                  <span className="relative z-10 flex items-center gap-2">
                    {item.name}
                    {item.hasMegaMenu && <ChevronDown className={cn("w-3 h-3 transition-transform duration-300", isHovered === item.name && "rotate-180")} />}
                  </span>
                  
                  {isActive && (
                    <span className="absolute inset-0 bg-[#E21F26]/[0.08] rounded-full -z-10">
                      <span className="absolute -bottom-px left-1/2 -translate-x-1/2 w-5 h-[3px] rounded-full bg-[#E21F26]" />
                    </span>
                  )}
                </Link>
              </div>
            )
          })}
          <div className="border-l border-black/10 dark:border-white/10 ml-2 pl-3 flex items-center h-8">
            <ThemeToggle />
          </div>
        </div>

        {/* Mega Menu — CSS transition */}
        <div
          className={cn(
            // Fully opaque: this panel floats over page content and there is
            // no backdrop-filter behind it any more.
            "mega-menu absolute top-full mt-3 w-[1000px] p-6 bg-white dark:bg-neutral-950 border border-black/10 dark:border-white/10 rounded-[32px] shadow-2xl z-[100]",
            isHovered === servicesLabel && "open"
          )}
          onMouseEnter={() => openMenu(servicesLabel)}
          onMouseLeave={() => closeMenu()}
        >
          <div className="grid grid-cols-3 gap-4">
            {services.map((service) => (
              <Link
                key={service.title}
                    href={service.href}
                    className="flex items-start gap-4 p-4 rounded-2xl hover:bg-black/5 dark:hover:bg-white/5 transition-colors group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <service.icon className="w-5 h-5 text-primary-light" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-black dark:text-white mb-1">{service.title}</div>
                      <div className="text-xs text-black/40 dark:text-white/40 line-clamp-1">{service.description}</div>
                    </div>
                  </Link>
                ))}
              </div>
        </div>
      </div>

      {/* Sağ taraf - Analiz butonu (sadece desktop) */}
      <div className="pointer-events-auto hidden xl:flex items-center justify-end xl:w-[220px] 2xl:w-[260px] shrink-0">
        <AnalysisModal />
      </div>

      {/* Hamburger butonu (sadece mobil) */}
      <button
        className="pointer-events-auto xl:hidden flex items-center justify-center w-11 h-11 rounded-full bg-white dark:bg-neutral-900 border border-black/10 dark:border-white/10 text-black dark:text-white shadow-sm"
        onClick={() => setIsMobileOpen((v) => !v)}
        aria-label={isMobileOpen ? "Menüyü kapat" : "Menüyü aç"}
        aria-expanded={isMobileOpen}
        aria-controls="mobile-menu"
      >
        {isMobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>
    </header>

    {/* Mobil Menü Overlay — CSS transition */}
    <div
      className={cn(
        "mobile-menu-overlay fixed inset-0 z-[110] flex flex-col bg-[#f4f4f8] dark:bg-[#0a0a0f] xl:hidden",
        isMobileOpen && "open"
      )}
      id="mobile-menu"
      aria-hidden={!isMobileOpen}
    >
          {/* Üst bar */}
          <div className="flex items-center justify-between px-6 py-5 border-b border-black/10 dark:border-white/10">
            <Link href="/" onClick={() => setIsMobileOpen(false)}>
              <Image
                src="/logos/sefak%C3%B6ylogo.png"
                alt="Sefaköy Final LGS Dershanesi"
                width={200}
                height={60}
                className="h-[56px] w-auto object-contain"
                priority
              />
            </Link>
            <button
              onClick={() => setIsMobileOpen(false)}
              className="w-10 h-10 rounded-full bg-black/10 dark:bg-white/10 border border-black/10 dark:border-white/10 flex items-center justify-center text-black dark:text-white"
              aria-label="Kapat"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Nav linkleri */}
          <nav className="flex-1 overflow-y-auto px-6 py-8 flex flex-col gap-2">
            {navItems.map((item) => {
              const isActive = activeTab === item.name
              if (item.hasMegaMenu) {
                return (
                  <div key={item.name}>
                    <button
                      onClick={() => setMobileServicesOpen((v) => !v)}
                      className={cn(
                        "w-full flex items-center justify-between px-4 py-4 rounded-2xl text-left text-base font-semibold transition-colors",
                        isActive ? "bg-primary/10 text-black dark:text-white" : "text-black/60 hover:text-black hover:bg-black/5 dark:text-white/60 dark:hover:text-white dark:hover:bg-white/5"
                      )}
                    >
                      <span>{item.name}</span>
                      <ChevronDown className={cn("w-4 h-4 transition-transform duration-300", mobileServicesOpen && "rotate-180")} />
                    </button>
                    {/* CSS accordion */}
                    <div className={cn("accordion-body", mobileServicesOpen && "open")}>
                      <div className="flex flex-col gap-1 pl-2 pt-2 pb-2">
                        {services.map((service) => (
                          <Link
                            key={service.title}
                            href={service.href}
                            onClick={() => setIsMobileOpen(false)}
                            className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-black/5 dark:hover:bg-white/5 transition-colors group"
                          >
                            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors shrink-0">
                              <service.icon className="w-4 h-4 text-primary-light" />
                            </div>
                            <span className="text-sm font-medium text-black/60 group-hover:text-black dark:text-white/70 dark:group-hover:text-white transition-colors">{service.title}</span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                )
              }
              return (
                <Link
                  key={item.name}
                  href={item.url}
                  onClick={() => setIsMobileOpen(false)}
                  className={cn(
                    "px-4 py-4 rounded-2xl text-base font-semibold transition-colors",
                    isActive ? "bg-primary/10 text-black dark:text-white" : "text-black/60 hover:text-black hover:bg-black/5 dark:text-white/60 dark:hover:text-white dark:hover:bg-white/5"
                  )}
                >
                  {item.name}
                </Link>
              )
            })}
          </nav>

          {/* Alt bar - dil + analiz butonu */}
          <div className="px-6 py-6 border-t border-black/10 dark:border-white/10 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <ThemeToggle className="flex-shrink-0" />
              <span className="text-xs text-black/40 dark:text-white/40 select-none">Tema</span>
            </div>
            <AnalysisModal />
          </div>
    </div>
    </>
  )
}
