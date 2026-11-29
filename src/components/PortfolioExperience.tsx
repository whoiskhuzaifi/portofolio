"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MotionConfig } from "framer-motion";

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
    }, 150);
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      return;
    }

    const lenis = new Lenis({
      lerp: 0.095,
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
        duration: 1.25,
      });
    } else {
      target.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  const handleBackToTop = useCallback(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { duration: 1.35 });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      {/* Section 01: Cinematic Preloader */}
      <Preloader onComplete={handlePreloaderComplete} />

      {/* Atmospheric Film Grain, Vignette & WebGL Three.js Particles */}
      <AtmosphericCanvas />
      <div className="grain-overlay" aria-hidden="true" />
      <div className="vignette-overlay" aria-hidden="true" />
      <div ref={bottomBlurRef} className="bottom-blur" aria-hidden="true" />

      {/* Desktop Custom Cursor & Scroll Progress Bar */}
      <Cursor />
      <ScrollProgress />

      {/* Minimalist Transparent Navbar */}
      <Navbar onNavigate={handleNavigate} />

      {/* Main Storytelling Chapters */}
      <main id="main-content" className="relative z-10">
        {/* Section 02: Hero — The Introduction */}
        <Hero ready={heroReady} onNavigate={handleNavigate} />

        {/* Section 03: About Me — Who Am I? */}
        <About onNavigate={handleNavigate} />

        {/* Section 04: Education — Academic Identity */}
        <Education />

        {/* Section 05: My Journey — Technology Restart */}
        <Journey />

        {/* Section 06: Skills & Interests */}
        <Skills />

        {/* Section 07: Selected Projects — My Works */}
        <Works />

        {/* Section 08: Website Development — Built With AI */}
        <DevJournal />

        {/* Section 09: Contact Me */}
        <Contact />

        {/* Section 10: Final Chapter — Special Thanks */}
        <div ref={footerWrapRef}>
          <SpecialThanks onBackToTop={handleBackToTop} />
        </div>
      </main>
    </MotionConfig>
  );
}
