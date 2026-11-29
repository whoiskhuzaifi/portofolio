"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MotionConfig } from "framer-motion";

import AuroraBackground from "./AuroraBackground";
import Preloader from "./Preloader";
import Cursor from "./Cursor";
import ScrollProgress from "./ScrollProgress";
import Navbar from "./Navbar";
import Hero from "./Hero";
import About from "./About";
import Education from "./Education";
import Journey from "./Journey";
import Skills from "./Skills";
import Works from "./Works";
import DevJournal from "./DevJournal";
import Contact from "./Contact";
import SpecialThanks from "./SpecialThanks";

gsap.registerPlugin(ScrollTrigger);

const AtmosphericCanvas = dynamic(() => import("./AtmosphericCanvas"), {
  ssr: false,
});

export default function PortfolioExperience() {
  const [heroReady, setHeroReady] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);
  const bottomBlurRef = useRef<HTMLDivElement | null>(null);
  const footerWrapRef = useRef<HTMLDivElement | null>(null);

  const handlePreloaderComplete = useCallback(() => {
    setHeroReady(true);
    window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 160);
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      return;
    }

    const lenis = new Lenis({
      lerp: 0.085,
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
    }, 450);

    return () => {
      window.clearTimeout(refreshTimer);
      lenisRef.current = null;
      lenis.destroy();
      gsap.ticker.remove(tick);
    };
  }, []);

  const handleNavigate = useCallback((href: string) => {
    const target = document.querySelector(href);
    if (!target) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target as HTMLElement, {
        offset: 0,
        duration: 1.15,
      });
    } else {
      target.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  const handleBackToTop = useCallback(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { duration: 1.25 });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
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
      {/* Cinematic Boot Preloader */}
      <Preloader onComplete={handlePreloaderComplete} />

      {/* Persistent OLED Aurora Mesh + WebGL 3D Field + Cinema Overlays */}
      <AuroraBackground />
      <AtmosphericCanvas />
      <div className="grain-overlay" aria-hidden="true" />
      <div className="vignette-overlay" aria-hidden="true" />
      <div ref={bottomBlurRef} className="bottom-blur" aria-hidden="true" />

      {/* Optical Reticle Cursor & Top Aurora Progress Rail */}
      <Cursor />
      <ScrollProgress />

      {/* Floating Liquid Glass Navbar + 5-Item Mobile Dock */}
      <Navbar onNavigate={handleNavigate} />

      {/* Main 9-Chapter Storytelling Architecture */}
      <main id="main-content" className="relative z-10">
        {/* 1. Hero Section */}
        <Hero ready={heroReady} onNavigate={handleNavigate} />

        {/* 2. About Me */}
        <About onNavigate={handleNavigate} />

        {/* 3. Academic Journey */}
        <Education />

        {/* 4. My Journey in Technology */}
        <Journey />

        {/* 5. Skills & Interests */}
        <Skills />

        {/* 6. Projects (with Liquid Glass Preview Modal) */}
        <Works onModalOpenChange={handleModalOpenChange} />

        {/* 7. Tech Stack & Built with AI */}
        <DevJournal />

        {/* 8. Contact */}
        <Contact />

        {/* 9. Special Thanks */}
        <div ref={footerWrapRef}>
          <SpecialThanks onBackToTop={handleBackToTop} />
        </div>
      </main>
    </MotionConfig>
  );
}
