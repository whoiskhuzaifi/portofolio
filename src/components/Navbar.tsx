"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Compass,
  FolderKanban,
  Home,
  Layers,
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

const MOBILE_DOCK_ITEMS = [
  { label: "Home", href: "#hero", icon: Home },
  { label: "About", href: "#about", icon: User },
  { label: "Journey", href: "#journey", icon: Compass },
  { label: "Works", href: "#works", icon: FolderKanban },
  { label: "Stack", href: "#dev-journal", icon: Layers },
  { label: "Contact", href: "#contact", icon: Send },
] as const;

export default function Navbar({ onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState("#hero");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 44);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ["hero", ...NAV_LINKS.map((l) => l.href.replace("#", ""))];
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
      <header className="fixed left-0 right-0 top-0 z-[60] px-4 pt-3 transition-all duration-500 sm:px-6 md:px-10">
        <div
          className={`navbar mx-auto min-h-0 max-w-7xl transition-all duration-500 ${
            scrolled
              ? "rounded-full border border-primary/25 bg-base-100/80 px-4 py-2.5 shadow-[0_14px_44px_rgba(0,0,0,0.72),0_0_32px_rgba(255,0,60,0.12)] backdrop-blur-2xl sm:px-6"
              : "rounded-2xl border border-transparent bg-transparent px-2 py-3 sm:px-4"
          }`}
        >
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
              <span className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-primary/45 bg-base-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] transition-all duration-300 group-hover:border-primary group-hover:shadow-[0_0_24px_rgba(255,0,60,0.5)]">
                <span className="font-display text-sm font-extrabold tracking-tight text-base-content">
                  UK
                </span>
                <span className="status status-primary status-xs absolute -right-0.5 -top-0.5 shadow-[0_0_10px_#ff003c]" />
              </span>
              <div className="hidden sm:block">
                <p className="font-display text-xs font-extrabold tracking-[0.22em] text-base-content uppercase">
                  {SITE_CONFIG.shortName}
                </p>
                <p className="font-mono-tech text-[9px] tracking-[0.26em] text-base-content/55 uppercase">
                  OBSIDIAN // 2026
                </p>
              </div>
            </a>
          </div>

          {/* Center Desktop Navigation Links */}
          <nav
            aria-label="Navigasi utama"
            className="navbar-center hidden lg:flex"
          >
            <ul className="flex items-center gap-1 rounded-full border border-white/[0.07] bg-base-200/70 p-1 backdrop-blur-xl">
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
                      className={`relative flex items-center gap-1.5 rounded-full px-3.5 py-2 font-mono-tech text-[11px] tracking-[0.16em] uppercase transition-colors duration-300 ${
                        isActive
                          ? "text-white"
                          : "text-base-content/60 hover:text-base-content"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="nav-active-pill"
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 32,
                          }}
                          className="absolute inset-0 -z-10 rounded-full border border-primary/50 bg-primary/18 shadow-[0_0_18px_rgba(255,0,60,0.28)]"
                        />
                      )}
                      <span
                        className={`text-[9px] ${
                          isActive ? "text-primary" : "text-primary/55"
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
                className="btn btn-sm rounded-full border-primary/60 bg-primary/15 px-5 font-mono-tech text-[11px] font-semibold tracking-[0.2em] text-base-content uppercase hover:border-primary hover:bg-primary hover:text-primary-content hover:shadow-[0_0_26px_rgba(255,0,60,0.55)]"
              >
                <span className="inline-grid *:[grid-area:1/1]">
                  <span className="status status-primary status-xs animate-ping" />
                  <span className="status status-primary status-xs" />
                </span>
                <span>Connect</span>
              </MagneticButton>
            </div>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
              aria-expanded={menuOpen}
              className="btn btn-square btn-sm h-10 w-10 rounded-xl border-white/12 bg-base-200/85 text-base-content hover:border-primary/65 hover:bg-primary/15 lg:hidden"
            >
              {menuOpen ? (
                <X className="h-5 w-5 text-primary" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Animated Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[58] flex flex-col justify-between overflow-y-auto bg-base-100/96 px-7 pb-12 pt-28 backdrop-blur-2xl lg:hidden"
          >
            <div
              aria-hidden="true"
              className="cyber-grid pointer-events-none absolute inset-0 opacity-20"
            />
            <nav aria-label="Navigasi mobile" className="relative z-10">
              <p className="mb-5 font-mono-tech text-[10px] tracking-[0.34em] text-primary uppercase">
                NAVIGATION DIRECTORY
              </p>
              <ul className="flex flex-col gap-3.5">
                {NAV_LINKS.map((item, idx) => {
                  const isActive = activeId === item.href;
                  return (
                    <motion.li
                      key={item.href}
                      initial={{ opacity: 0, x: -24 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -16 }}
                      transition={{ delay: idx * 0.045, duration: 0.32 }}
                    >
                      <a
                        href={item.href}
                        onClick={(e) => {
                          e.preventDefault();
                          handleLinkClick(item.href);
                        }}
                        className={`group flex items-baseline justify-between border-b pb-3 transition-colors ${
                          isActive
                            ? "border-primary/60 text-primary"
                            : "border-white/[0.08] text-base-content"
                        }`}
                      >
                        <div className="flex items-baseline gap-4">
                          <span className="font-mono-tech text-xs text-primary">
                            {item.chapter}
                          </span>
                          <span className="font-display text-3xl font-extrabold tracking-tight transition-colors group-hover:text-primary">
                            {item.label}
                          </span>
                        </div>
                        <span className="font-mono-tech text-xs text-base-content/40 group-hover:text-primary">
                          ↗
                        </span>
                      </a>
                    </motion.li>
                  );
                })}
              </ul>
            </nav>

            <div className="relative z-10 mt-8 rounded-2xl border border-primary/25 bg-base-200/80 p-5">
              <p className="font-display text-sm font-bold tracking-[0.16em] text-base-content uppercase">
                {SITE_CONFIG.owner}
              </p>
              <p className="mt-1 font-mono-tech text-[10px] tracking-[0.22em] text-base-content/60 uppercase">
                {SITE_CONFIG.role}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile / Tablet Quick-Jump DaisyUI Floating Dock */}
      {!menuOpen && (
        <nav
          aria-label="Navigasi cepat bawah"
          className="dock dock-sm fixed bottom-3 left-3 right-3 z-[55] mx-auto max-w-md rounded-2xl border border-primary/25 bg-base-100/85 text-base-content shadow-[0_12px_40px_rgba(0,0,0,0.8),0_0_24px_rgba(255,0,60,0.14)] backdrop-blur-2xl lg:hidden"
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
                    ? "dock-active text-primary"
                    : "text-base-content/60 hover:text-base-content"
                }
              >
                <Icon className="h-4 w-4" />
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
