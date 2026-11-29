"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowUpRight, Compass, Sparkles } from "lucide-react";
import { HERO_METRICS, SITE_CONFIG } from "@/data/portfolio";
import AnimatedCounter from "./AnimatedCounter";
import LiquidGlassCard from "./LiquidGlassCard";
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

  // Mouse-following cyan-blue aurora spotlight + subtle 3D parallax on portrait monolith
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const onMouseMove = (e: MouseEvent) => {
      const rect = section.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      if (spotlightRef.current) {
        spotlightRef.current.style.background = `radial-gradient(680px circle at ${x}px ${y}px, rgba(56, 189, 248, 0.16), rgba(37, 99, 235, 0.1) 42%, transparent 74%)`;
      }

      if (portraitWrapRef.current) {
        const nx = (x / (rect.width || 1) - 0.5) * 2;
        const ny = (y / (rect.height || 1) - 0.5) * 2;
        portraitWrapRef.current.style.transform = `perspective(1100px) rotateY(${(nx * 5.2).toFixed(2)}deg) rotateX(${(-ny * 4.0).toFixed(2)}deg) translate3d(${(nx * 9).toFixed(1)}px, ${(ny * 7).toFixed(1)}px, 0)`;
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
        { y: 22, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.62 }
      )
        .fromTo(
          ".hero-char",
          { y: "115%", opacity: 0, rotateX: -38 },
          { y: "0%", opacity: 1, rotateX: 0, stagger: 0.02, duration: 0.88 },
          "-=0.38"
        )
        .fromTo(
          ".hero-portrait-frame",
          { clipPath: "inset(100% 0% 0% 0%)", opacity: 0, scale: 1.05 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            opacity: 1,
            scale: 1,
            duration: 1.05,
            ease: "power3.inOut",
          },
          "-=0.7"
        )
        .fromTo(
          ".hero-stagger",
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.085, duration: 0.7 },
          "-=0.6"
        );

      if (gridRef.current) {
        gsap.to(gridRef.current, {
          yPercent: 18,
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
          yPercent: -24,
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
      className="relative flex min-h-dvh flex-col justify-center overflow-hidden bg-transparent pb-24 pt-28 md:pt-32 lg:pb-20"
    >
      {/* Parallax Precision Aurora Grid */}
      <div
        ref={gridRef}
        aria-hidden="true"
        className="aurora-grid pointer-events-none absolute -inset-24 opacity-45 [mask-image:radial-gradient(ellipse_78%_68%_at_50%_44%,black_28%,transparent_100%)]"
      />

      {/* Ambient Blue & Cyan Volumetric Light Shafts */}
      <div
        ref={orbRef}
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 top-1/6 h-[560px] w-[560px] rounded-full bg-[#2563eb]/20 blur-[165px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-36 bottom-10 h-[440px] w-[440px] rounded-full bg-[#06b6d4]/16 blur-[150px]"
      />

      {/* Mouse-Tracked Interactive Aurora Spotlight */}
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
            {/* Live Telemetry Kicker Badges */}
            <div className="hero-kicker mb-6 flex flex-wrap items-center gap-3">
              <span className="liquid-glass-pill inline-flex items-center gap-2.5 rounded-full px-4 py-2 font-mono-tech text-[11px] font-semibold tracking-[0.28em] text-[#38bdf8] uppercase">
                <span className="inline-grid *:[grid-area:1/1]">
                  <span className="status status-info status-xs animate-ping motion-reduce:animate-none" />
                  <span className="status status-info status-xs" />
                </span>
                HELLO, I&apos;M
              </span>
              <span className="badge badge-outline h-auto rounded-full border-sky-200/18 bg-[#050814]/70 px-3.5 py-2 font-mono-tech text-[10px] tracking-[0.24em] text-[#94a3b8] uppercase backdrop-blur-md">
                CH.01 // INTRODUCTION
              </span>
            </div>

            {/* Split-Char 3D Kinetic Display Heading */}
            <h1 className="hero-perspective font-display text-[clamp(2.4rem,6.8vw,5.45rem)] font-extrabold leading-[0.93] tracking-tighter text-[#f8fafc]">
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
                    className="hero-char text-aurora-gradient inline-block drop-shadow-[0_0_28px_rgba(56,189,248,0.42)]"
                  >
                    {char}
                  </span>
                ))}
              </span>
            </h1>

            {/* Dynamic Role Ribbon with Liquid Glass Pill & DaisyUI Text Rotate */}
            <div className="hero-stagger mt-7 flex flex-wrap items-center gap-3">
              <span className="h-[1.5px] w-10 bg-gradient-to-r from-[#38bdf8] to-transparent" />
              <p className="sr-only">{SITE_CONFIG.role}</p>
              <div className="liquid-glass-pill inline-flex items-center gap-2.5 rounded-xl px-4 py-2">
                <Sparkles
                  className="h-3.5 w-3.5 shrink-0 text-[#38bdf8]"
                  aria-hidden="true"
                />
                <span className="text-rotate duration-9000 font-mono-tech text-xs font-semibold tracking-[0.2em] text-[#f8fafc] uppercase sm:text-sm">
                  <span>
                    {SITE_CONFIG.rotatingRoles.map((roleLine) => (
                      <span key={roleLine} className="text-[#f8fafc]">
                        {roleLine}
                      </span>
                    ))}
                  </span>
                </span>
              </div>
            </div>

            {/* Editorial Quote */}
            <p className="hero-stagger mt-5 max-w-xl font-serif text-xl italic leading-relaxed text-[#cbd5e1] sm:text-2xl">
              &ldquo;{SITE_CONFIG.quote}&rdquo;
            </p>

            {/* Primary & Secondary Magnetic Liquid Glass CTAs */}
            <div className="hero-stagger mt-9 flex flex-wrap items-center gap-4">
              <MagneticButton
                href="#journey"
                onClick={() => handleNav("#journey")}
                cursorLabel="GO"
                className="btn liquid-glass-btn-primary group h-auto min-h-12 rounded-full px-7 py-4 font-mono-tech text-xs font-bold tracking-[0.2em] uppercase"
              >
                <Compass
                  className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45"
                  aria-hidden="true"
                />
                <span>EXPLORE MY JOURNEY</span>
              </MagneticButton>

              <MagneticButton
                href="#works"
                onClick={() => handleNav("#works")}
                cursorLabel="WORK"
                className="btn liquid-glass-btn-ghost group h-auto min-h-12 rounded-full px-7 py-4 font-mono-tech text-xs font-semibold tracking-[0.2em] uppercase"
              >
                <span>VIEW MY PROJECTS</span>
                <ArrowUpRight
                  className="h-4 w-4 text-[#38bdf8] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </MagneticButton>
            </div>

            {/* Subtle Academic Coordinate Strip */}
            <div className="hero-stagger mt-10 flex flex-wrap items-center gap-4 font-mono-tech text-[10px] tracking-[0.24em] text-[#94a3b8] uppercase">
              <span>UNIVERSITAS PAMULANG</span>
              <span className="h-1 w-1 rounded-full bg-[#38bdf8] shadow-[0_0_8px_#38bdf8]" />
              <span>FKIP · PPKn</span>
              <span className="h-1 w-1 rounded-full bg-[#38bdf8] shadow-[0_0_8px_#38bdf8]" />
              <span>{SITE_CONFIG.location}</span>
            </div>
          </div>

          {/* Right Holographic Liquid Glass Portrait Monolith — Original khuzaifi.png Preserved */}
          <div className="relative flex items-center justify-center lg:col-span-5">
            <div
              ref={portraitWrapRef}
              className="hero-portrait-frame relative flex h-[430px] w-full max-w-[400px] items-center justify-center sm:h-[520px] sm:max-w-[445px]"
              style={{ transition: "transform 0.22s ease-out" }}
            >
              {/* Liquid Glass Vault Backing */}
              <div
                aria-hidden="true"
                className="liquid-glass-elevated pointer-events-none absolute inset-3 overflow-hidden rounded-[34px]"
              >
                <div className="aurora-grid-fine absolute inset-0 opacity-60" />
                <div className="scan-beam absolute inset-x-0 top-0 h-32" />
              </div>

              {/* Layered Blue & Cyan Volumetric Rim Halo */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute h-64 w-64 rounded-full bg-gradient-to-tr from-[#1e3a8a] via-[#2563eb]/75 to-[#38bdf8]/45 blur-[84px] sm:h-76 sm:w-76"
              />

              {/* Counter-Rotating Aurora Orbital Rings */}
              <div
                aria-hidden="true"
                className="conic-aurora-ring pointer-events-none absolute h-72 w-72 rounded-full p-[1.5px] opacity-80 [mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] [mask-composite:exclude] sm:h-84 sm:w-84"
              />
              <div
                aria-hidden="true"
                className="conic-aurora-ring-reverse pointer-events-none absolute h-60 w-60 rounded-full p-[1px] opacity-55 [mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] [mask-composite:exclude] sm:h-68 sm:w-68"
              />

              {/* Optical Specular Corner Brackets */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-1 top-1 h-7 w-7 rounded-tl-xl border-l-2 border-t-2 border-[#38bdf8]/80"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-1 top-1 h-7 w-7 rounded-tr-xl border-r-2 border-t-2 border-[#38bdf8]/80"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-1 left-1 h-7 w-7 rounded-bl-xl border-b-2 border-l-2 border-[#2563eb]/80"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-1 right-1 h-7 w-7 rounded-br-xl border-b-2 border-r-2 border-[#2563eb]/80"
              />

              {/* Top Floating Liquid Glass Telemetry Tag */}
              <div className="liquid-glass-pill absolute left-7 top-7 z-20 flex items-center gap-2 rounded-full px-3.5 py-1.5">
                <span className="status status-info status-xs" />
                <span className="font-mono-tech text-[9px] tracking-[0.24em] text-[#e2e8f0] uppercase">
                  SUBJECT // 01
                </span>
              </div>

              {/* Original Personal Portrait (Proportional, Untouched Identity, Gentle Levitation) */}
              <div className="relative z-10 flex h-full w-full items-center justify-center overflow-hidden rounded-[30px] px-4">
                <img
                  src={SITE_CONFIG.assets.portrait}
                  alt="Foto pribadi Utsman Khuzaifi Abdillah"
                  className="portrait-fade-mask float-slow h-[128%] w-auto max-w-none object-contain drop-shadow-[0_0_40px_rgba(56,189,248,0.38)]"
                />
              </div>

              {/* Bottom Floating Liquid Glass Identity Plate */}
              <div className="liquid-glass-pill absolute bottom-6 left-7 right-7 z-20 flex items-center justify-between rounded-2xl px-4 py-3">
                <div className="flex items-center gap-2.5">
                  <span className="inline-grid *:[grid-area:1/1]">
                    <span className="status status-info status-xs animate-ping motion-reduce:animate-none" />
                    <span className="status status-info status-xs" />
                  </span>
                  <span className="font-mono-tech text-[10px] font-semibold tracking-[0.22em] text-[#f8fafc] uppercase">
                    IDENTITY VERIFIED
                  </span>
                </div>
                <span className="badge badge-soft badge-info badge-xs font-mono-tech tracking-[0.18em]">
                  UNPAM · PPKn
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Animated Verifiable Telemetry Counter Deck (Liquid Glass Stats) */}
        <div className="hero-stagger mt-14 lg:mt-16">
          <LiquidGlassCard className="rounded-3xl" spotlightSize={520}>
            <div className="stats stats-vertical relative z-10 w-full grid-cols-2 divide-y divide-sky-200/[0.08] bg-transparent sm:grid sm:divide-y-0 lg:stats-horizontal lg:grid-cols-4">
              {HERO_METRICS.map((metric) => (
                <div
                  key={metric.id}
                  className="stat group px-6 py-5 transition-colors duration-300 hover:bg-sky-400/[0.06]"
                >
                  <div className="stat-title font-mono-tech text-[10px] tracking-[0.26em] text-[#38bdf8] uppercase">
                    {metric.label}
                  </div>
                  <div className="stat-value mt-1 font-display text-3xl font-extrabold tracking-tight text-[#f8fafc] sm:text-4xl">
                    <AnimatedCounter
                      value={metric.value}
                      pad={metric.pad}
                      suffix={metric.suffix}
                    />
                  </div>
                  <div className="stat-desc mt-1 text-xs text-[#94a3b8]">
                    {metric.detail}
                  </div>
                </div>
              ))}
            </div>
          </LiquidGlassCard>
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
        <span className="font-mono-tech text-[9px] tracking-[0.42em] text-[#94a3b8] uppercase transition-colors group-hover:text-[#38bdf8]">
          SCROLL DOWN
        </span>
        <span className="flex h-7 w-4.5 items-start justify-center rounded-full border border-sky-200/25 p-1 transition-colors group-hover:border-[#38bdf8]">
          <span className="h-1.5 w-1 animate-bounce rounded-full bg-[#38bdf8] shadow-[0_0_8px_#38bdf8] motion-reduce:animate-none" />
        </span>
        <ArrowDown className="h-3 w-3 text-[#38bdf8]/80" aria-hidden="true" />
      </a>
    </section>
  );
}
