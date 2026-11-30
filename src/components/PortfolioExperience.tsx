"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MotionConfig } from "framer-motion";

import SwarmPreloader from "./SwarmPreloader";
import ScrollSwarmCompanion from "./ScrollSwarmCompanion";
import BackgroundMusicPlayer from "./BackgroundMusicPlayer";
import FallingLeavesCanvas from "./FallingLeavesCanvas";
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
  const [swarmActive, setSwarmActive] = useState(true);
  const [swarmRunId, setSwarmRunId] = useState(0);
  const [hasCompletedInitialSwarm, setHasCompletedInitialSwarm] =
    useState(false);
  const [heroReady, setHeroReady] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("home");
  const rootRef = useRef<HTMLDivElement | null>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const bottomBlurRef = useRef<HTMLDivElement | null>(null);
  const footerWrapRef = useRef<HTMLDivElement | null>(null);

  const handleSwarmComplete = useCallback(() => {
    // Guarantee landing cleanly at tampilan awal (top Hero) after Tour finishes or skips
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
      lenisRef.current.start();
    } else {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
    setActiveSection("home");
    setSwarmActive(false);
    setHeroReady(true);
    setHasCompletedInitialSwarm(true);
    window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 180);
  }, []);

  const handleReplaySwarm = useCallback(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
      lenisRef.current.stop();
    } else {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
    setActiveSection("home");
    setHeroReady(false);
    setSwarmRunId((prev) => prev + 1);
    setSwarmActive(true);
  }, []);

  // Lock Lenis smooth scroll while Swarm Rebuild Tour is actively driving scroll
  useEffect(() => {
    if (swarmActive) {
      lenisRef.current?.stop();
    } else {
      lenisRef.current?.start();
    }
  }, [swarmActive]);

  // Global Chrome-Extension shortcut: Alt + Shift + S replays Swarm Rebuild anytime
  useEffect(() => {
    const onGlobalKeyDown = (e: KeyboardEvent) => {
      if (!e.altKey || !e.shiftKey || e.key.toLowerCase() !== "s") return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }
      e.preventDefault();
      handleReplaySwarm();
    };

    window.addEventListener("keydown", onGlobalKeyDown);
    return () => window.removeEventListener("keydown", onGlobalKeyDown);
  }, [handleReplaySwarm]);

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

    if (swarmActive) {
      lenis.stop();
    }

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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Cinematic GSAP ScrollTrigger Choreography (activates cleanly after Swarm Tour finishes)
  useEffect(() => {
    if (!heroReady || swarmActive || !rootRef.current) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // 1. Hero Scrubbed Depth Parallax (Hero parts smoothly as you scroll down)
      gsap.fromTo(
        "[data-scroll-hero-left]",
        { y: 0, opacity: 1 },
        {
          y: -48,
          opacity: 0.28,
          ease: "none",
          scrollTrigger: {
            trigger: "#home",
            start: "top top",
            end: "bottom top",
            scrub: 0.6,
          },
        }
      );

      gsap.fromTo(
        "[data-scroll-hero-right]",
        { y: 0, scale: 1 },
        {
          y: -82,
          scale: 0.95,
          ease: "none",
          scrollTrigger: {
            trigger: "#home",
            start: "top top",
            end: "bottom top",
            scrub: 0.6,
          },
        }
      );

      // 2. About Me Container Reveal + 3D Lanyard Scrubbed Float Parallax
      gsap.fromTo(
        '[data-swarm="about-shell"]',
        { y: 54, scale: 0.97, opacity: 0 },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: {
            trigger: "#about",
            start: "top 84%",
            toggleActions: "play none none reverse",
          },
        }
      );

      gsap.fromTo(
        '[data-swarm="about-badges"], [data-swarm="about-stats"]',
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: "#about",
            start: "top 72%",
            toggleActions: "play none none reverse",
          },
        }
      );

      gsap.fromTo(
        '[data-swarm="about-lanyard"]',
        { y: 28 },
        {
          y: -28,
          ease: "none",
          scrollTrigger: {
            trigger: "#about",
            start: "top bottom",
            end: "bottom top",
            scrub: 0.8,
          },
        }
      );

      // 3. Tools & Technologies Unblur Heading + Diagonal Stagger Wave
      gsap.fromTo(
        '[data-swarm="tools-heading"]',
        { y: 34, opacity: 0, filter: "blur(6px)" },
        {
          y: 0,
          opacity: 1,
          filter: "blur(0px)",
          duration: 0.72,
          ease: "power3.out",
          clearProps: "filter",
          scrollTrigger: {
            trigger: "#tools",
            start: "top 86%",
            toggleActions: "play none none reverse",
          },
        }
      );

      const toolCards = gsap.utils.toArray<HTMLElement>('[data-swarm^="tool-"]');
      if (toolCards.length > 0) {
        gsap.fromTo(
          toolCards,
          { y: 36, scale: 0.94, opacity: 0 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.56,
            stagger: { amount: 0.44, from: "start" },
            ease: "power3.out",
            onComplete: () => {
              gsap.set(toolCards, { clearProps: "transform" });
            },
            scrollTrigger: {
              trigger: "#tools",
              start: "top 80%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }

      // 4. Projects Heading + 3D Staggered ChromaGrid Lift
      gsap.fromTo(
        '[data-swarm="project-heading"]',
        { y: 34, opacity: 0, filter: "blur(6px)" },
        {
          y: 0,
          opacity: 1,
          filter: "blur(0px)",
          duration: 0.72,
          ease: "power3.out",
          clearProps: "filter",
          scrollTrigger: {
            trigger: "#project",
            start: "top 86%",
            toggleActions: "play none none reverse",
          },
        }
      );

      const projectCards = gsap.utils.toArray<HTMLElement>(
        '[data-swarm^="project-"]:not([data-swarm="project-heading"])'
      );
      if (projectCards.length > 0) {
        gsap.fromTo(
          projectCards,
          { y: 58, scale: 0.95, opacity: 0 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.74,
            stagger: 0.1,
            ease: "power3.out",
            onComplete: () => {
              gsap.set(projectCards, { clearProps: "transform" });
            },
            scrollTrigger: {
              trigger: "#project",
              start: "top 78%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }

      // 5. Contact Console Symmetrical Opposing Slide-In
      gsap.fromTo(
        '[data-swarm="contact-heading"]',
        { y: 30, opacity: 0, filter: "blur(6px)" },
        {
          y: 0,
          opacity: 1,
          filter: "blur(0px)",
          duration: 0.7,
          ease: "power3.out",
          clearProps: "filter",
          scrollTrigger: {
            trigger: "#contact",
            start: "top 86%",
            toggleActions: "play none none reverse",
          },
        }
      );

      gsap.fromTo(
        '[data-swarm="contact-info"]',
        { x: -34, y: 18, opacity: 0 },
        {
          x: 0,
          y: 0,
          opacity: 1,
          duration: 0.78,
          ease: "power3.out",
          scrollTrigger: {
            trigger: "#contact",
            start: "top 78%",
            toggleActions: "play none none reverse",
          },
        }
      );

      gsap.fromTo(
        '[data-swarm="contact-form"]',
        { x: 34, y: 18, opacity: 0 },
        {
          x: 0,
          y: 0,
          opacity: 1,
          duration: 0.78,
          delay: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: "#contact",
            start: "top 78%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // 6. Special Thanks Emotional Reveal + Footer Settle
      gsap.fromTo(
        '[data-swarm="thanks-box"]',
        { y: 42, scale: 0.97, opacity: 0 },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          duration: 0.82,
          ease: "power3.out",
          scrollTrigger: {
            trigger: "#special-thanks",
            start: "top 92%",
            toggleActions: "play none none reverse",
          },
        }
      );

      const thanksLines = gsap.utils.toArray<HTMLElement>(
        "[data-scroll-thanks-line]"
      );
      if (thanksLines.length > 0) {
        gsap.fromTo(
          thanksLines,
          { y: 16, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.62,
            stagger: 0.08,
            ease: "power2.out",
            scrollTrigger: {
              trigger: "#special-thanks",
              start: "top 90%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }

      gsap.fromTo(
        '[data-swarm="footer-bar"]',
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          ease: "power2.out",
          scrollTrigger: {
            trigger: '[data-swarm="footer-bar"]',
            start: "top 96%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, rootRef);

    ScrollTrigger.refresh();

    return () => {
      ctx.revert();
    };
  }, [heroReady, swarmActive]);

  // Active section ScrollSpy for Navbar, macOS Dock & Scroll Swarm Telemetry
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
      <div
        ref={rootRef}
        data-swarm-active={swarmActive ? "true" : "false"}
        className="relative min-h-dvh bg-[#09090b] text-white"
      >
        {/* 1. Full-Page Swarm Rebuild Tour (Hero -> Special Thanks -> Return to Top) */}
        <SwarmPreloader
          key={swarmRunId}
          active={swarmActive}
          isReplay={swarmRunId > 0}
          onComplete={handleSwarmComplete}
        />

        {/* 1b. Interactive Scroll-Chasing Swarm Cursors + Top Neon Progress Beam */}
        <ScrollSwarmCompanion
          enabled={heroReady && !swarmActive}
          activeSection={activeSection}
        />

        {/* Animated Top WebGL Aurora Shader (Electric Blue / Cyan / Indigo) */}
        <AuroraShader />

        {/* Atmospheric Falling Leaves Background Layer */}
        <FallingLeavesCanvas />

        {/* Subtle Film Grain & Bottom Edge Depth */}
        <div className="grain-overlay" aria-hidden="true" />
        <div ref={bottomBlurRef} className="bottom-blur" aria-hidden="true" />

        {/* 2a. Transparent Sticky Navbar (+ Swarm Replay Trigger) */}
        <Navbar
          activeSection={activeSection}
          onNavigate={handleNavigate}
          onReplaySwarm={handleReplaySwarm}
        />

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

        {/* 7b. Floating Background Music Mini-Player (auto-starts after first Swarm Tour) */}
        <BackgroundMusicPlayer
          readyToPlay={hasCompletedInitialSwarm}
          swarmActive={swarmActive}
        />

        {/* 7c. macOS / React Bits Magnifying Quick-Nav Dock */}
        <MacOSDock activeSection={activeSection} onNavigate={handleNavigate} />
      </div>
    </MotionConfig>
  );
}
