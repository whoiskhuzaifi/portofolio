"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowUpRight, Compass, Sparkles } from "lucide-react";
import { HERO_METRICS, SITE_CONFIG } from "@/data/portfolio";
import AnimatedCounter from "./AnimatedCounter";
import MagneticButton from "./MagneticButton";

gsap.registerPlugin(ScrollTrigger);

interface HeroProps {
  ready: boolean;
  onNavigate?: (href: string) => void;
}

const LINE_ONE = "UTSMAN KHUZAIFI";
const LINE_TWO = "ABDILLAH";

export default function Hero({ ready, onNavigate }: HeroProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const spotlightRef = useRef<HTMLDivElement | null>(null);
  const portraitWrapRef = useRef<HTMLDivElement | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);
  const orbRef = useRef<HTMLDivElement | null>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  // Mouse-following crimson neon spotlight + subtle 3D parallax on portrait monolith
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const onMouseMove = (e: MouseEvent) => {
      const rect = section.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      if (spotlightRef.current) {
        spotlightRef.current.style.background = `radial-gradient(660px circle at ${x}px ${y}px, rgba(255, 0, 60, 0.22), rgba(107, 0, 26, 0.08) 44%, transparent 74%)`;
      }

      if (portraitWrapRef.current) {
        const nx = (x / (rect.width || 1) - 0.5) * 2;
        const ny = (y / (rect.height || 1) - 0.5) * 2;
        portraitWrapRef.current.style.transform = `perspective(1100px) rotateY(${(nx * 5.5).toFixed(2)}deg) rotateX(${(-ny * 4.2).toFixed(2)}deg) translate3d(${(nx * 10).toFixed(1)}px, ${(ny * 8).toFixed(1)}px, 0)`;
      }
    };

    const onMouseLeave = () => {
      if (portraitWrapRef.current) {
        portraitWrapRef.current.style.transform =
          "perspective(1100px) rotateY(0deg) rotateX(0deg) translate3d(0, 0, 0)";
      }
    };

    section.addEventListener("mousemove", onMouseMove, { passive: true });
    section.addEventListener("mouseleave", onMouseLeave, { passive: true });
    return () => {
      section.removeEventListener("mousemove", onMouseMove);
      section.removeEventListener("mouseleave", onMouseLeave);
    };
  }, []);

  // GSAP Entrance Choreography & Scroll Parallax
  useEffect(() => {
    if (!ready || hasAnimated) return;
    const section = sectionRef.current;
    if (!section) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setHasAnimated(true);
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "power4.out" },
        onComplete: () => setHasAnimated(true),
      });

      tl.fromTo(
        ".hero-kicker",
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.65 }
      )
        .fromTo(
          ".hero-char",
          { y: "115%", opacity: 0, rotateX: -40 },
          { y: "0%", opacity: 1, rotateX: 0, stagger: 0.022, duration: 0.9 },
          "-=0.4"
        )
        .fromTo(
          ".hero-portrait-frame",
          { clipPath: "inset(100% 0% 0% 0%)", opacity: 0, scale: 1.06 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            opacity: 1,
            scale: 1,
            duration: 1.1,
            ease: "power3.inOut",
          },
          "-=0.72"
        )
        .fromTo(
          ".hero-stagger",
          { y: 26, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.09, duration: 0.72 },
          "-=0.62"
        );

      if (gridRef.current) {
        gsap.to(gridRef.current, {
          yPercent: 22,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: 1,
          },
        });
      }

      if (orbRef.current) {
        gsap.to(orbRef.current, {
          yPercent: -26,
          scale: 1.12,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: 1.2,
          },
        });
      }
    }, section);

    return () => ctx.revert();
  }, [ready, hasAnimated]);

  const handleNav = (href: string) => {
    if (onNavigate) {
      onNavigate(href);
    } else {
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      aria-label="Perkenalan Utsman Khuzaifi Abdillah"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden bg-base-100 pb-24 pt-28 md:pt-32 lg:pb-20"
    >
      {/* Parallax Perspective Cyber Grid */}
      <div
        ref={gridRef}
        aria-hidden="true"
        className="cyber-grid pointer-events-none absolute -inset-24 opacity-45 [mask-image:radial-gradient(ellipse_78%_68%_at_50%_44%,black_28%,transparent_100%)]"
      />

      {/* Ambient Crimson Volumetric Light Shafts */}
      <div
        ref={orbRef}
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 top-1/5 h-[560px] w-[560px] rounded-full bg-primary/16 blur-[160px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 bottom-8 h-[460px] w-[460px] rounded-full bg-[#6b001a]/28 blur-[150px]"
      />

      {/* Mouse-Tracked Interactive Crimson Spotlight */}
      <div
        ref={spotlightRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
      />

      {/* Main Asymmetric Stage */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Column */}
          <div className="flex flex-col items-start lg:col-span-7">
            {/* Live Telemetry Kicker Badge */}
            <div className="hero-kicker mb-6 flex flex-wrap items-center gap-3">
              <span className="badge badge-soft badge-primary h-auto gap-2.5 rounded-full border border-primary/40 bg-primary/12 px-4 py-2 font-mono-tech text-[11px] font-semibold tracking-[0.3em] uppercase backdrop-blur-md">
                <span className="inline-grid *:[grid-area:1/1]">
                  <span className="status status-primary status-xs animate-ping" />
                  <span className="status status-primary status-xs" />
                </span>
                HELLO, I&apos;M
              </span>
              <span className="badge badge-outline h-auto rounded-full border-white/15 bg-base-200/70 px-3.5 py-2 font-mono-tech text-[10px] tracking-[0.24em] text-base-content/70 uppercase">
                CH.01 // INTRODUCTION
              </span>
            </div>

            {/* Split-Char 3D Kinetic Display Heading */}
            <h1 className="hero-perspective font-display text-[clamp(2.4rem,6.9vw,5.55rem)] font-extrabold leading-[0.92] tracking-tighter text-base-content">
              <span className="block overflow-hidden py-1">
                {LINE_ONE.split("").map((char, idx) => (
                  <span key={`l1-${idx}`} className="hero-char inline-block">
                    {char === " " ? "\u00A0" : char}
                  </span>
                ))}
              </span>
              <span className="block overflow-hidden py-1">
                {LINE_TWO.split("").map((char, idx) => (
                  <span
                    key={`l2-${idx}`}
                    className="hero-char inline-block bg-gradient-to-r from-white via-[#ff5c8a] to-[#ff003c] bg-clip-text text-transparent drop-shadow-[0_0_28px_rgba(255,0,60,0.42)]"
                  >
                    {char}
                  </span>
                ))}
              </span>
            </h1>

            {/* Dynamic Role Ribbon with DaisyUI Text Rotate */}
            <div className="hero-stagger mt-7 flex flex-wrap items-center gap-3">
              <span className="h-[1.5px] w-10 bg-gradient-to-r from-primary to-transparent" />
              <p className="sr-only">{SITE_CONFIG.role}</p>
              <div className="inline-flex items-center gap-2.5 rounded-xl border border-white/10 bg-base-200/70 px-3.5 py-2 backdrop-blur-md">
                <Sparkles className="h-3.5 w-3.5 shrink-0 text-primary" />
                <span className="text-rotate duration-9000 font-mono-tech text-xs font-semibold tracking-[0.2em] text-base-content uppercase sm:text-sm">
                  <span>
                    {SITE_CONFIG.rotatingRoles.map((roleLine) => (
                      <span key={roleLine} className="text-base-content/95">
                        {roleLine}
                      </span>
                    ))}
                  </span>
                </span>
              </div>
            </div>

            {/* Editorial Quote */}
            <p className="hero-stagger mt-5 max-w-xl font-serif text-xl italic leading-relaxed text-base-content/75 sm:text-2xl">
              &ldquo;{SITE_CONFIG.quote}&rdquo;
            </p>

            {/* Primary & Secondary Magnetic CTAs (Single Page-Wide DaisyUI Aura Accent) */}
            <div className="hero-stagger mt-9 flex flex-wrap items-center gap-4">
              <div className="aura aura-glow rounded-full text-primary">
                <MagneticButton
                  href="#journey"
                  onClick={() => handleNav("#journey")}
                  cursorLabel="GO"
                  className="btn btn-primary btn-lg group h-auto min-h-0 rounded-full border-primary/80 px-7 py-4 font-mono-tech text-xs font-bold tracking-[0.2em] text-primary-content uppercase shadow-[0_0_36px_rgba(255,0,60,0.48)] transition-all duration-300 hover:shadow-[0_0_52px_rgba(255,0,60,0.72)]"
                >
                  <Compass className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" />
                  <span>EXPLORE MY JOURNEY</span>
                </MagneticButton>
              </div>

              <MagneticButton
                href="#works"
                onClick={() => handleNav("#works")}
                cursorLabel="WORK"
                className="btn btn-outline btn-lg group h-auto min-h-0 rounded-full border-white/20 bg-white/[0.03] px-7 py-4 font-mono-tech text-xs font-semibold tracking-[0.2em] text-base-content uppercase backdrop-blur-md transition-all duration-300 hover:border-primary hover:bg-primary/12 hover:text-white hover:shadow-[0_0_32px_rgba(255,0,60,0.3)]"
              >
                <span>VIEW MY PROJECTS</span>
                <ArrowUpRight className="h-4 w-4 text-primary transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </MagneticButton>
            </div>

            {/* Subtle Academic Coordinate Strip */}
            <div className="hero-stagger mt-10 flex flex-wrap items-center gap-4 font-mono-tech text-[10px] tracking-[0.24em] text-base-content/55 uppercase">
              <span>UNIVERSITAS PAMULANG</span>
              <span className="h-1 w-1 rounded-full bg-primary shadow-[0_0_8px_#ff003c]" />
              <span>FKIP · PPKn</span>
              <span className="h-1 w-1 rounded-full bg-primary shadow-[0_0_8px_#ff003c]" />
              <span>{SITE_CONFIG.location}</span>
            </div>
          </div>

          {/* Right Holographic Portrait Monolith — Original khuzaifi.png Preserved */}
          <div className="relative flex items-center justify-center lg:col-span-5">
            <div
              ref={portraitWrapRef}
              className="hero-portrait-frame relative flex h-[430px] w-full max-w-[400px] items-center justify-center sm:h-[520px] sm:max-w-[445px]"
              style={{ transition: "transform 0.22s ease-out" }}
            >
              {/* Glassmorphic Vault Backing */}
              <div
                aria-hidden="true"
                className="glass-panel-red pointer-events-none absolute inset-3 overflow-hidden rounded-[34px]"
              >
                <div className="cyber-grid-fine absolute inset-0 opacity-60" />
                <div className="scan-beam absolute inset-x-0 top-0 h-32" />
              </div>

              {/* Layered Crimson Volumetric Rim Halo */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute h-64 w-64 rounded-full bg-gradient-to-tr from-[#6b001a] via-[#ff003c]/70 to-[#ff5c8a]/35 blur-[82px] sm:h-76 sm:w-76"
              />

              {/* Counter-Rotating Cybernetic Orbital Rings */}
              <div
                aria-hidden="true"
                className="conic-red-ring pointer-events-none absolute h-72 w-72 rounded-full p-[1.5px] opacity-75 [mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] [mask-composite:exclude] sm:h-84 sm:w-84"
              />
              <div
                aria-hidden="true"
                className="conic-red-ring-reverse pointer-events-none absolute h-60 w-60 rounded-full p-[1px] opacity-55 [mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] [mask-composite:exclude] sm:h-68 sm:w-68"
              />

              {/* Futuristic HUD Corner Brackets */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-1 top-1 h-7 w-7 rounded-tl-xl border-l-2 border-t-2 border-primary/85"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-1 top-1 h-7 w-7 rounded-tr-xl border-r-2 border-t-2 border-primary/85"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-1 left-1 h-7 w-7 rounded-bl-xl border-b-2 border-l-2 border-primary/85"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-1 right-1 h-7 w-7 rounded-br-xl border-b-2 border-r-2 border-primary/85"
              />

              {/* Top Floating Telemetry Tag */}
              <div className="absolute left-7 top-7 z-20 flex items-center gap-2 rounded-full border border-white/12 bg-base-100/80 px-3.5 py-1.5 backdrop-blur-xl">
                <span className="status status-primary status-xs" />
                <span className="font-mono-tech text-[9px] tracking-[0.24em] text-base-content/85 uppercase">
                  SUBJECT // 01
                </span>
              </div>

              {/* Original Personal Portrait (Proportional, Untouched Identity, Gentle Levitation) */}
              <div className="relative z-10 flex h-full w-full items-center justify-center overflow-hidden rounded-[30px] px-4">
                <img
                  src={SITE_CONFIG.assets.portrait}
                  alt="Foto pribadi Utsman Khuzaifi Abdillah"
                  className="portrait-fade-mask float-slow h-[128%] w-auto max-w-none object-contain drop-shadow-[0_0_38px_rgba(255,0,60,0.48)]"
                />
              </div>

              {/* Bottom Floating Glass Identity Plate */}
              <div className="absolute bottom-6 left-7 right-7 z-20 flex items-center justify-between rounded-2xl border border-primary/30 bg-base-100/85 px-4 py-3 shadow-[0_12px_32px_rgba(0,0,0,0.75)] backdrop-blur-2xl">
                <div className="flex items-center gap-2.5">
                  <span className="inline-grid *:[grid-area:1/1]">
                    <span className="status status-primary status-xs animate-ping" />
                    <span className="status status-primary status-xs" />
                  </span>
                  <span className="font-mono-tech text-[10px] font-semibold tracking-[0.22em] text-base-content uppercase">
                    IDENTITY VERIFIED
                  </span>
                </div>
                <span className="badge badge-soft badge-primary badge-xs font-mono-tech tracking-[0.18em]">
                  UNPAM · PPKn
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Animated Verifiable Telemetry Counter Deck (DaisyUI Stats) */}
        <div className="hero-stagger mt-14 lg:mt-16">
          <div className="stats stats-vertical glass-panel w-full grid-cols-2 divide-y divide-white/[0.07] rounded-3xl sm:grid sm:divide-y-0 lg:stats-horizontal lg:grid-cols-4">
            {HERO_METRICS.map((metric) => (
              <div
                key={metric.id}
                className="stat group px-6 py-5 transition-colors duration-300 hover:bg-primary/[0.06]"
              >
                <div className="stat-title font-mono-tech text-[10px] tracking-[0.26em] text-primary uppercase">
                  {metric.label}
                </div>
                <div className="stat-value mt-1 font-display text-3xl font-extrabold tracking-tight text-base-content sm:text-4xl">
                  <AnimatedCounter
                    value={metric.value}
                    pad={metric.pad}
                    suffix={metric.suffix}
                  />
                </div>
                <div className="stat-desc mt-1 text-xs text-base-content/55">
                  {metric.detail}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Animated Scroll Down Indicator */}
      <a
        href="#about"
        onClick={(e) => {
          e.preventDefault();
          handleNav("#about");
        }}
        data-cursor="interactive"
        data-cursor-label="SCROLL"
        aria-label="Gulir ke bagian About Me"
        className="group absolute bottom-5 left-1/2 z-20 hidden -translate-x-1/2 flex-col items-center gap-1.5 lg:flex"
      >
        <span className="font-mono-tech text-[9px] tracking-[0.42em] text-base-content/55 uppercase transition-colors group-hover:text-primary">
          SCROLL DOWN
        </span>
        <span className="flex h-7 w-4.5 items-start justify-center rounded-full border border-white/20 p-1 transition-colors group-hover:border-primary">
          <span className="h-1.5 w-1 animate-bounce rounded-full bg-primary shadow-[0_0_8px_#ff003c]" />
        </span>
        <ArrowDown className="h-3 w-3 text-primary/80" />
      </a>
    </section>
  );
}
