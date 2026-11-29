"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NAV_LINKS, SITE_CONFIG } from "@/data/portfolio";
import MagneticButton from "./MagneticButton";

interface NavbarProps {
  onNavigate?: (href: string) => void;
}

export default function Navbar({ onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState("");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((l) => l.href.replace("#", ""));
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
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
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
      <header
        className={`fixed left-0 right-0 top-0 z-[60] transition-all duration-500 ${
          scrolled
            ? "border-b border-white/[0.08] bg-[#050505]/75 py-3.5 backdrop-blur-xl"
            : "bg-gradient-to-b from-[#050505]/80 via-[#050505]/30 to-transparent py-6"
        }`}
      >
        <nav
          aria-label="Navigasi utama"
          className="mx-auto flex max-w-7xl items-center justify-between px-6 md:px-12"
        >
          {/* Brand Monogram */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick("#hero");
            }}
            data-cursor="interactive"
            className="group flex items-center gap-3"
          >
            <span className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-[#FF2020]/40 bg-[#0D0D0D] transition-all duration-300 group-hover:border-[#FF3333] group-hover:shadow-[0_0_20px_rgba(255,32,32,0.45)]">
              <span className="font-display text-sm font-extrabold tracking-tight text-[#F5F5F5]">
                UK
              </span>
              <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-[#FF3333] shadow-[0_0_8px_#FF3333]" />
            </span>
            <div className="hidden sm:block">
              <p className="font-display text-xs font-bold tracking-[0.22em] text-[#F5F5F5] uppercase">
                {SITE_CONFIG.shortName}
              </p>
              <p className="font-mono-tech text-[9px] tracking-[0.24em] text-[#888888] uppercase">
                PORTFOLIO // 2026
              </p>
            </div>
          </a>

          {/* Desktop Links */}
          <ul className="hidden items-center gap-1 lg:flex">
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
                    className={`group relative flex items-center gap-1.5 rounded-full px-3.5 py-2 font-mono-tech text-[11px] tracking-[0.18em] uppercase transition-colors duration-300 ${
                      isActive
                        ? "text-[#F5F5F5]"
                        : "text-[#888888] hover:text-[#F5F5F5]"
                    }`}
                  >
                    <span
                      className={`text-[9px] transition-colors ${
                        isActive ? "text-[#FF3333]" : "text-[#FF2020]/50 group-hover:text-[#FF3333]"
                      }`}
                    >
                      {item.chapter}
                    </span>
                    <span>{item.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-dot"
                        className="absolute bottom-0.5 left-1/2 h-[2px] w-5 -translate-x-1/2 rounded-full bg-[#FF3333] shadow-[0_0_8px_#FF3333]"
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Desktop Action + Mobile Trigger */}
          <div className="flex items-center gap-3">
            <div className="hidden lg:block">
              <MagneticButton
                href="#contact"
                onClick={() => handleLinkClick("#contact")}
                className="inline-flex items-center gap-2 rounded-full border border-[#FF2020]/70 bg-[#FF2020]/15 px-5 py-2 font-mono-tech text-[11px] font-semibold tracking-[0.2em] text-[#F5F5F5] uppercase transition-all duration-300 hover:bg-[#FF2020] hover:text-[#050505] hover:shadow-[0_0_24px_rgba(255,32,32,0.5)]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF3333] shadow-[0_0_8px_#FF3333]" />
                <span>Connect</span>
              </MagneticButton>
            </div>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
              aria-expanded={menuOpen}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#0D0D0D]/80 text-[#F5F5F5] transition-colors hover:border-[#FF2020]/60 lg:hidden"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Fullscreen Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[58] flex flex-col justify-between bg-[#050505]/96 px-8 pb-10 pt-28 backdrop-blur-2xl lg:hidden"
          >
            <nav aria-label="Navigasi mobile">
              <ul className="flex flex-col gap-5">
                {NAV_LINKS.map((item, idx) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -16 }}
                    transition={{ delay: idx * 0.05, duration: 0.35 }}
                  >
                    <a
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        handleLinkClick(item.href);
                      }}
                      className="group flex items-baseline gap-4 border-b border-white/[0.06] pb-3"
                    >
                      <span className="font-mono-tech text-xs text-[#FF3333]">
                        {item.chapter}
                      </span>
                      <span className="font-display text-3xl font-extrabold tracking-tight text-[#F5F5F5] transition-colors group-hover:text-[#FF3333]">
                        {item.label}
                      </span>
                    </a>
                  </motion.li>
                ))}
              </ul>
            </nav>

            <div className="border-t border-white/10 pt-6">
              <p className="font-mono-tech text-[10px] tracking-[0.3em] text-[#888888] uppercase">
                {SITE_CONFIG.owner}
              </p>
              <p className="mt-1 text-xs text-[#888888]">
                {SITE_CONFIG.role}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
