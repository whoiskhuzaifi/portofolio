"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MotionConfig } from "framer-motion";

import Preloader from "./Preloader";
import Navbar from "./Navbar";
import Hero from "./Hero";
import About from "./About";
import ToolsSection from "./ToolsSection";
import ProjectSection from "./ProjectSection";
import ContactSection from "./ContactSection";
import Footer from "./Footer";
import MacOSDock from "./MacOSDock";

gsap.registerPlugin(ScrollTrigger);

const AuroraShader = dynamic(() => import("./AuroraShader"), {
  ssr: false,
});

const SECTION_IDS = ["home", "about", "project", "contact"] as const;

export default function PortfolioExperience() {
  const [heroReady, setHeroReady] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("home");
  const lenisRef = useRef<Lenis | null>(null);
  const bottomBlurRef = useRef<HTMLDivElement | null>(null);
  const footerWrapRef = useRef<HTMLDivElement | null>(null);

  const handlePreloaderComplete = useCallback(() => {
    setHeroReady(true);
    window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 180);
  }, []);

  // Frame-locked Lenis smooth scroll synced with GSAP ticker
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) return;

    const lenis = new Lenis({
      lerp: 0.09,
      smoothWheel: true,
      wheelMultiplier: 1,
    });
    lenisRef.current = lenis;

    lenis.on("scroll", () => {
      ScrollTrigger.update();

      if (bottomBlurRef.current && footerWrapRef.current) {
        const footerTop = footerWrapRef.current.getBoundingClientRect().top;
        const vh = window.innerHeight;
        const opacity = footerTop >= vh ? 1 : Math.max(0, footerTop / vh);
        bottomBlurRef.current.style.opacity = String(opacity);
      }
    });

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const refreshTimer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 400);

    return () => {
      window.clearTimeout(refreshTimer);
      lenisRef.current = null;
      lenis.destroy();
      gsap.ticker.remove(tick);
    };
  }, []);

  // Active section ScrollSpy for Navbar and macOS Dock
  useEffect(() => {
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -45% 0px",
        threshold: [0.1, 0.35, 0.6],
      }
    );

    for (const el of elements) observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleNavigate = useCallback((href: string) => {
    const target = document.querySelector(href);
    if (!target) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target as HTMLElement, {
        offset: -12,
        duration: 1.1,
      });
    } else {
      target.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  const handleModalOpenChange = useCallback((isOpen: boolean) => {
    if (isOpen) {
      lenisRef.current?.stop();
    } else {
      lenisRef.current?.start();
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      {/* 1. Fullscreen Preloader (0 -> 100) */}
      <Preloader onComplete={handlePreloaderComplete} />

      <div className="relative min-h-dvh bg-[#09090b] text-white">
        {/* Animated Top WebGL Aurora Shader (Electric Blue / Cyan / Indigo) */}
        <AuroraShader />

        {/* Subtle Film Grain & Bottom Edge Depth */}
        <div className="grain-overlay" aria-hidden="true" />
        <div ref={bottomBlurRef} className="bottom-blur" aria-hidden="true" />

        {/* 2a. Transparent Sticky Navbar */}
        <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

        {/* Main Portfolio Sections */}
        <main id="main-content" className="relative z-10">
          {/* 2b. Hero Section + Holographic 3D Tilt Profile Card */}
          <Hero ready={heroReady} onNavigate={handleNavigate} />

          {/* 3. About Me + BlurText + CountUp + Interactive 3D Physics Lanyard */}
          <About />

          {/* 4. Tools & Technologies Grid */}
          <ToolsSection />

          {/* 5. Project Section (React Bits ChromaGrid) */}
          <ProjectSection onModalOpenChange={handleModalOpenChange} />

          {/* 6. Contact Section (Dark Glass Contact Form — No Chat Room/Login) */}
          <ContactSection />
        </main>

        {/* 7a. Minimal Footer + Special Thanks */}
        <div ref={footerWrapRef}>
          <Footer onNavigate={handleNavigate} />
        </div>

        {/* 7b. macOS / React Bits Magnifying Quick-Nav Dock */}
        <MacOSDock activeSection={activeSection} onNavigate={handleNavigate} />
      </div>
    </MotionConfig>
  );
}
