"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, MousePointer2, X } from "lucide-react";
import { NAV_ITEMS, SITE_CONFIG } from "@/data/portfolio";

interface NavbarProps {
  activeSection: string;
  onNavigate: (href: string) => void;
  onReplaySwarm?: () => void;
}

export default function Navbar({
  activeSection,
  onNavigate,
  onReplaySwarm,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    onNavigate(href);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-white/[0.08] bg-[#09090b]/75 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.55)]"
          : "bg-transparent"
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 sm:px-10 lg:px-12"
      >
        {/* Left Brand */}
        <a
          data-swarm="nav-brand"
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("#home");
          }}
          className="group flex items-center gap-2.5 text-xl font-extrabold tracking-tight text-white transition-colors hover:text-sky-300 sm:text-2xl"
        >
          <span
            aria-hidden="true"
            className="h-2.5 w-2.5 rounded-full bg-gradient-to-tr from-blue-600 via-cyan-400 to-indigo-400 shadow-[0_0_12px_rgba(56,189,248,0.85)] transition-transform duration-300 group-hover:scale-125"
          />
          <span>{SITE_CONFIG.brand}</span>
        </a>

        {/* Right Desktop Nav Links + Swarm Replay Trigger */}
        <div
          data-swarm="nav-links"
          className="hidden items-center gap-2 md:flex"
        >
          <ul className="flex items-center gap-2">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.href);
                    }}
                    aria-current={isActive ? "page" : undefined}
                    className={`relative inline-flex min-h-10 items-center rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                      isActive
                        ? "text-white"
                        : "text-zinc-400 hover:text-white"
                    }`}
                  >
                    {isActive ? (
                      <motion.span
                        layoutId="navbar-active-pill"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 30,
                        }}
                        className="absolute inset-0 -z-10 rounded-full border border-blue-400/35 bg-blue-500/15 shadow-[0_0_20px_rgba(37,99,235,0.28)]"
                      />
                    ) : null}
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          {onReplaySwarm ? (
            <button
              type="button"
              onClick={onReplaySwarm}
              title="Putar ulang animasi Swarm Rebuild (Alt+Shift+S)"
              aria-label="Putar ulang animasi Swarm Rebuild"
              className="ml-2 inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-full border border-sky-400/30 bg-sky-500/10 px-3 py-1.5 font-mono text-[11px] font-semibold text-sky-300 transition-all duration-200 hover:border-cyan-300/70 hover:bg-blue-600/25 hover:text-white hover:shadow-[0_0_20px_rgba(56,189,248,0.3)]"
            >
              <MousePointer2 className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
              <span>Swarm</span>
            </button>
          ) : null}
        </div>

        {/* Mobile Menu Button */}
        <button
          data-swarm="nav-mobile-btn"
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
          className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-white/10 bg-zinc-900/75 text-zinc-200 backdrop-blur-md transition-colors hover:border-blue-400/50 hover:text-white md:hidden"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </nav>

      {/* Mobile Dropdown Navigation */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="border-b border-white/10 bg-[#070a14]/95 px-6 pb-6 pt-2 backdrop-blur-2xl md:hidden"
          >
            <ul className="flex flex-col gap-1.5">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(item.href);
                      }}
                      className={`flex min-h-11 items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                        isActive
                          ? "border border-blue-500/35 bg-blue-500/15 text-white"
                          : "text-zinc-300 hover:bg-white/5 hover:text-white"
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive ? (
                        <span className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#38bdf8]" />
                      ) : null}
                    </a>
                  </li>
                );
              })}

              {onReplaySwarm ? (
                <li className="pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      onReplaySwarm();
                    }}
                    className="flex min-h-11 w-full cursor-pointer items-center justify-between rounded-xl border border-sky-400/30 bg-sky-500/10 px-4 py-2.5 text-sm font-medium text-sky-200 transition-colors hover:bg-blue-600/25 hover:text-white"
                  >
                    <span className="flex items-center gap-2">
                      <MousePointer2 className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                      <span>Replay Swarm Animation</span>
                    </span>
                    <span className="font-mono text-[10px] text-sky-400">
                      SWARM
                    </span>
                  </button>
                </li>
              ) : null}
            </ul>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
