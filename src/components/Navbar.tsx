"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Compass,
  FolderKanban,
  Home,
  Menu,
  Send,
  User,
  X,
} from "lucide-react";
import { NAV_LINKS, SITE_CONFIG } from "@/data/portfolio";
import MagneticButton from "./MagneticButton";

interface NavbarProps {
  onNavigate?: (href: string) => void;
}

/* 5 top-level destinations max for crisp mobile bottom dock usability (UI/UX Pro Max rule) */
const MOBILE_DOCK_ITEMS = [
  { label: "Home", href: "#hero", icon: Home },
  { label: "About", href: "#about", icon: User },
  { label: "Journey", href: "#journey", icon: Compass },
  { label: "Works", href: "#works", icon: FolderKanban },
  { label: "Contact", href: "#contact", icon: Send },
] as const;

export default function Navbar({ onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState("#hero");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = [
      "hero",
      ...NAV_LINKS.map((l) => l.href.replace("#", "")),
    ];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && menuOpen) setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const handleLinkClick = (href: string) => {
    setMenuOpen(false);
    if (onNavigate) {
      onNavigate(href);
    } else {
      const target = document.querySelector(href);
      target?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <header className="fixed left-0 right-0 top-0 z-[60] px-4 pt-3 transition-all duration-500 sm:px-6 md:px-10">
        <div
          className={`navbar relative mx-auto min-h-0 max-w-7xl transition-all duration-500 ${
            scrolled
              ? "liquid-glass-pill rounded-full px-4 py-2.5 sm:px-6"
              : "rounded-2xl border border-transparent bg-transparent px-2 py-3 sm:px-4"
          }`}
        >
          {/* Specular Top Rim Light when Floating */}
          {scrolled && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-10 top-0 h-[1px] bg-gradient-to-r from-transparent via-sky-200/50 to-transparent"
            />
          )}

          {/* Brand Monogram */}
          <div className="navbar-start w-auto flex-1 lg:flex-none">
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick("#hero");
              }}
              data-cursor="interactive"
              data-cursor-label="TOP"
              className="group flex items-center gap-3"
            >
              <span className="liquid-glass relative flex h-10 w-10 items-center justify-center rounded-xl transition-all duration-300 group-hover:border-[#38bdf8]/70 group-hover:shadow-[0_0_24px_rgba(56,189,248,0.45)]">
                <span className="font-display text-sm font-extrabold tracking-tight text-[#f8fafc]">
                  UK
                </span>
                <span className="status status-info status-xs absolute -right-0.5 -top-0.5 shadow-[0_0_10px_#38bdf8]" />
              </span>
              <div className="hidden sm:block">
                <p className="font-display text-xs font-extrabold tracking-[0.22em] text-[#f8fafc] uppercase">
                  {SITE_CONFIG.shortName}
                </p>
                <p className="font-mono-tech text-[9px] tracking-[0.26em] text-[#94a3b8] uppercase">
                  AURORA // 2026
                </p>
              </div>
            </a>
          </div>

          {/* Center Desktop Liquid Glass Navigation Pill */}
          <nav
            aria-label="Navigasi utama"
            className="navbar-center hidden lg:flex"
          >
            <ul className="liquid-glass-pill flex items-center gap-1 rounded-full p-1">
              {NAV_LINKS.map((item) => {
                const isActive = activeId === item.href;
                return (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        handleLinkClick(item.href);
                      }}
                      data-cursor="interactive"
                      className={`relative flex items-center gap-1.5 rounded-full px-3.5 py-2 font-mono-tech text-[11px] tracking-[0.15em] uppercase transition-colors duration-300 ${
                        isActive
                          ? "text-[#f8fafc]"
                          : "text-[#94a3b8] hover:text-[#f8fafc]"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="nav-active-pill"
                          transition={{
                            type: "spring",
                            stiffness: 360,
                            damping: 30,
                          }}
                          className="absolute inset-0 -z-10 rounded-full border border-[#38bdf8]/50 bg-gradient-to-r from-[#2563eb]/35 via-[#3b82f6]/25 to-[#06b6d4]/30 shadow-[inset_0_1px_0_rgba(248,250,252,0.28),0_0_22px_rgba(37,99,235,0.38)]"
                        />
                      )}
                      <span
                        className={`text-[9px] ${
                          isActive ? "text-[#38bdf8]" : "text-[#38bdf8]/55"
                        }`}
                      >
                        {item.chapter}
                      </span>
                      <span>{item.label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Right Action CTA + Mobile Drawer Trigger */}
          <div className="navbar-end w-auto gap-2.5 lg:flex-none">
            <div className="hidden lg:block">
              <MagneticButton
                href="#contact"
                onClick={() => handleLinkClick("#contact")}
                strength={0.2}
                className="btn liquid-glass-btn-ghost btn-sm h-10 min-h-0 rounded-full px-5 font-mono-tech text-[11px] font-semibold tracking-[0.2em] uppercase"
              >
                <span className="inline-grid *:[grid-area:1/1]">
                  <span className="status status-info status-xs animate-ping motion-reduce:animate-none" />
                  <span className="status status-info status-xs" />
                </span>
                <span>Connect</span>
              </MagneticButton>
            </div>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={
                menuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"
              }
              aria-expanded={menuOpen}
              className="btn liquid-glass btn-square h-11 w-11 min-h-0 rounded-xl border-sky-200/20 text-[#f8fafc] hover:border-[#38bdf8]/65 lg:hidden"
            >
              {menuOpen ? (
                <X className="h-5 w-5 text-[#38bdf8]" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Animated Liquid Glass Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[58] flex flex-col justify-between overflow-y-auto bg-[#02040a]/94 px-7 pb-12 pt-28 backdrop-blur-2xl lg:hidden"
          >
            <div
              aria-hidden="true"
              className="aurora-grid pointer-events-none absolute inset-0 opacity-25"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 top-1/4 h-72 w-72 rounded-full bg-[#2563eb]/22 blur-[120px]"
            />

            <nav aria-label="Navigasi mobile" className="relative z-10">
              <p className="mb-5 font-mono-tech text-[10px] tracking-[0.34em] text-[#38bdf8] uppercase">
                NAVIGATION DIRECTORY
              </p>
              <ul className="flex flex-col gap-3">
                {NAV_LINKS.map((item, idx) => {
                  const isActive = activeId === item.href;
                  return (
                    <motion.li
                      key={item.href}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -12 }}
                      transition={{
                        delay: idx * 0.04,
                        duration: 0.28,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                    >
                      <a
                        href={item.href}
                        onClick={(e) => {
                          e.preventDefault();
                          handleLinkClick(item.href);
                        }}
                        className={`group flex min-h-12 items-baseline justify-between border-b pb-3 transition-colors ${
                          isActive
                            ? "border-[#38bdf8]/60 text-[#38bdf8]"
                            : "border-sky-200/10 text-[#f8fafc]"
                        }`}
                      >
                        <div className="flex items-baseline gap-4">
                          <span className="font-mono-tech text-xs text-[#38bdf8]">
                            {item.chapter}
                          </span>
                          <span className="font-display text-3xl font-extrabold tracking-tight transition-colors group-hover:text-[#38bdf8]">
                            {item.label}
                          </span>
                        </div>
                        <span className="font-mono-tech text-xs text-[#94a3b8] group-hover:text-[#38bdf8]">
                          ↗
                        </span>
                      </a>
                    </motion.li>
                  );
                })}
              </ul>
            </nav>

            <div className="liquid-glass relative z-10 mt-8 rounded-2xl p-5">
              <p className="font-display text-sm font-bold tracking-[0.16em] text-[#f8fafc] uppercase">
                {SITE_CONFIG.owner}
              </p>
              <p className="mt-1 font-mono-tech text-[10px] tracking-[0.22em] text-[#94a3b8] uppercase">
                {SITE_CONFIG.role}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile / Tablet Quick-Jump Liquid Glass Floating Dock (5 Items Max) */}
      {!menuOpen && (
        <nav
          aria-label="Navigasi cepat bawah"
          className="dock dock-sm liquid-glass-pill fixed bottom-3 left-3 right-3 z-[55] mx-auto max-w-md rounded-2xl text-[#f8fafc] lg:hidden"
        >
          {MOBILE_DOCK_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeId === item.href;
            return (
              <button
                key={item.href}
                type="button"
                onClick={() => handleLinkClick(item.href)}
                className={
                  isActive
                    ? "dock-active text-[#38bdf8]"
                    : "text-[#94a3b8] hover:text-[#f8fafc]"
                }
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                <span className="dock-label font-mono-tech text-[9px] tracking-[0.08em] uppercase">
                  {item.label}
                </span>
              </button>
            );
          })}
        </nav>
      )}
    </>
  );
}
