"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowUpRight, Compass } from "lucide-react";
import { SITE_CONFIG } from "@/data/portfolio";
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
  const [hasAnimated, setHasAnimated] = useState(false);

  // Mouse-following crimson spotlight + subtle 3D parallax on portrait
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const onMouseMove = (e: MouseEvent) => {
      const rect = section.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      if (spotlightRef.current) {
        spotlightRef.current.style.background = `radial-gradient(620px circle at ${x}px ${y}px, rgba(255, 32, 32, 0.22), rgba(101, 0, 0, 0.08) 42%, transparent 72%)`;
      }

      if (portraitWrapRef.current) {
        const nx = (x / (rect.width || 1) - 0.5) * 2;
        const ny = (y / (rect.height || 1) - 0.5) * 2;
        portraitWrapRef.current.style.transform = `perspective(1000px) rotateY(${(nx * 5).toFixed(2)}deg) rotateX(${(-ny * 4).toFixed(2)}deg) translate3d(${(nx * 10).toFixed(1)}px, ${(ny * 8).toFixed(1)}px, 0)`;
      }
    };

    section.addEventListener("mousemove", onMouseMove, { passive: true });
    return () => section.removeEventListener("mousemove", onMouseMove);
  }, []);

  // GSAP Entrance Choreography & Scroll Parallax
  useEffect(() => {
    if (!ready || hasAnimated) return;
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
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
        { y: 0, opacity: 1, duration: 0.7 }
      )
        .fromTo(
          ".hero-char",
          { y: "110%", opacity: 0, rotateX: -38 },
          { y: "0%", opacity: 1, rotateX: 0, stagger: 0.025, duration: 0.95 },
          "-=0.45"
        )
        .fromTo(
          ".hero-portrait-frame",
          { clipPath: "inset(100% 0% 0% 0%)", opacity: 0, scale: 1.06 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            opacity: 1,
            scale: 1,
            duration: 1.15,
            ease: "power3.inOut",
          },
          "-=0.75"
        )
        .fromTo(
          ".hero-stagger",
          { y: 28, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.1, duration: 0.75 },
          "-=0.6"
        );

      if (gridRef.current) {
        gsap.to(gridRef.current, {
          yPercent: 20,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: 1,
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
      className="relative flex min-h-screen items-center overflow-hidden bg-[#050505] pb-20 pt-28 md:pt-32"
    >
      {/* Moving Perspective Futuristic Grid */}
      <div
        ref={gridRef}
        aria-hidden="true"
        className="cyber-grid pointer-events-none absolute -inset-24 opacity-45 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_45%,black_30%,transparent_100%)]"
      />

      {/* Animated Ambient Gradient Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-1/4 h-[520px] w-[520px] rounded-full bg-[#FF2020]/14 blur-[150px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 bottom-10 h-[420px] w-[420px] rounded-full bg-[#650000]/22 blur-[140px]"
      />

      {/* Mouse-Responsive Red Neon Spotlight */}
      <div
        ref={spotlightRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
      />

      {/* Main Content Container */}
      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-6 md:px-12 lg:grid-cols-12 lg:gap-8">
        {/* Left Editorial Column */}
        <div className="flex flex-col items-start lg:col-span-7">
          <div className="hero-kicker mb-6 inline-flex items-center gap-3 rounded-full border border-[#FF2020]/35 bg-[#FF2020]/10 px-4 py-1.5 backdrop-blur-md">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#FF3333] shadow-[0_0_10px_#FF3333]" />
            <span className="font-mono-tech text-[11px] font-semibold tracking-[0.34em] text-[#FF3333] uppercase">
              HELLO, I&apos;M
            </span>
          </div>

          <h1 className="hero-perspective font-display text-[clamp(2.5rem,7.2vw,5.75rem)] font-extrabold leading-[0.94] tracking-tighter text-[#F5F5F5]">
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
                  className="hero-char inline-block bg-gradient-to-r from-[#F5F5F5] via-[#FF3333] to-[#FF2020] bg-clip-text text-transparent drop-shadow-[0_0_24px_rgba(255,32,32,0.35)]"
                >
                  {char}
                </span>
              ))}
            </span>
          </h1>

          <div className="hero-stagger mt-7 flex items-center gap-3">
            <span className="h-[1px] w-10 bg-gradient-to-r from-[#FF2020] to-transparent" />
            <p className="font-mono-tech text-xs sm:text-sm font-medium tracking-[0.24em] text-[#F5F5F5]/90 uppercase">
              {SITE_CONFIG.role}
            </p>
          </div>

          <p className="hero-stagger mt-5 max-w-xl font-serif text-xl sm:text-2xl italic leading-relaxed text-[#F5F5F5]/75">
            &ldquo;{SITE_CONFIG.quote}&rdquo;
          </p>

          {/* CTA Buttons */}
          <div className="hero-stagger mt-10 flex flex-wrap items-center gap-4">
            <MagneticButton
              href="#journey"
              onClick={() => handleNav("#journey")}
              className="group inline-flex items-center gap-3 rounded-full bg-[#FF2020] px-7 py-4 font-mono-tech text-xs font-bold tracking-[0.22em] text-[#050505] uppercase shadow-[0_0_32px_rgba(255,32,32,0.45)] transition-all duration-300 hover:bg-[#FF3333] hover:shadow-[0_0_48px_rgba(255,51,51,0.65)]"
            >
              <Compass className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" />
              <span>EXPLORE MY JOURNEY</span>
            </MagneticButton>

            <MagneticButton
              href="#works"
              onClick={() => handleNav("#works")}
              className="group inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/[0.03] px-7 py-4 font-mono-tech text-xs font-semibold tracking-[0.22em] text-[#F5F5F5] uppercase backdrop-blur-md transition-all duration-300 hover:border-[#FF3333] hover:bg-[#FF2020]/10 hover:text-white hover:shadow-[0_0_30px_rgba(255,32,32,0.28)]"
            >
              <span>VIEW MY PROJECTS</span>
              <ArrowUpRight className="h-4 w-4 text-[#FF3333] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </MagneticButton>
          </div>

          {/* Subtle Metadata Strip */}
          <div className="hero-stagger mt-12 flex flex-wrap items-center gap-6 border-t border-white/[0.08] pt-6 font-mono-tech text-[10px] tracking-[0.25em] text-[#888888] uppercase">
            <span>UNIVERSITAS PAMULANG</span>
            <span className="h-1 w-1 rounded-full bg-[#FF2020]" />
            <span>FKIP · PPKn</span>
            <span className="h-1 w-1 rounded-full bg-[#FF2020]" />
            <span>JAKARTA, INDONESIA</span>
          </div>
        </div>

        {/* Right Cinematic Visual Column — Original Portrait khuzaifi.png */}
        <div className="relative flex items-center justify-center lg:col-span-5">
          <div
            ref={portraitWrapRef}
            className="hero-portrait-frame relative flex h-[430px] w-full max-w-[400px] items-center justify-center sm:h-[510px] sm:max-w-[440px]"
            style={{ transition: "transform 0.2s ease-out" }}
          >
            {/* Outer Futuristic Glowing Frame */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-4 rounded-[32px] border border-[#FF2020]/30 bg-gradient-to-b from-[#1a0404]/70 via-[#0a0a0a]/85 to-[#050505]/95 shadow-[0_0_80px_rgba(255,32,32,0.16)]"
            />

            {/* Backlight Red Neon Halo Behind Portrait */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute h-64 w-64 sm:h-72 sm:w-72 rounded-full bg-gradient-to-tr from-[#650000] via-[#FF2020]/60 to-[#FF3333]/35 blur-[75px]"
            />

            {/* Rotating Subtle Thin Orbital Ring */}
            <div
              aria-hidden="true"
              className="conic-red-ring pointer-events-none absolute h-72 w-72 sm:h-80 sm:w-80 rounded-full p-[1.5px] opacity-65 [mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] [mask-composite:exclude]"
            />

            {/* HUD Corner Brackets */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-2 top-2 h-6 w-6 border-l-2 border-t-2 border-[#FF3333]/75"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-2 top-2 h-6 w-6 border-r-2 border-t-2 border-[#FF3333]/75"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-2 left-2 h-6 w-6 border-b-2 border-l-2 border-[#FF3333]/75"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-2 right-2 h-6 w-6 border-b-2 border-r-2 border-[#FF3333]/75"
            />

            {/* Original Personal Portrait (Preserved 100% Untouched & Proportional) */}
            <div className="relative z-10 flex h-full w-full items-center justify-center overflow-hidden rounded-[28px] px-4">
              <img
                src={SITE_CONFIG.assets.portrait}
                alt="Foto pribadi Utsman Khuzaifi Abdillah"
                className="portrait-fade-mask h-[126%] w-auto max-w-none object-contain drop-shadow-[0_0_32px_rgba(255,32,32,0.42)]"
              />
            </div>

            {/* Bottom Floating Status Chip */}
            <div className="absolute bottom-6 left-8 right-8 z-20 flex items-center justify-between rounded-xl border border-white/10 bg-[#050505]/80 px-4 py-2.5 backdrop-blur-xl">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#FF3333] shadow-[0_0_8px_#FF3333]" />
                <span className="font-mono-tech text-[10px] tracking-[0.24em] text-[#F5F5F5] uppercase">
                  IDENTITY VERIFIED
                </span>
              </div>
              <span className="font-mono-tech text-[10px] tracking-[0.2em] text-[#888888]">
                CH.01
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Animated Scroll Indicator */}
      <a
        href="#about"
        onClick={(e) => {
          e.preventDefault();
          handleNav("#about");
        }}
        data-cursor="interactive"
        aria-label="Gulir ke bagian About Me"
        className="group absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-2"
      >
        <span className="font-mono-tech text-[9px] tracking-[0.42em] text-[#888888] uppercase transition-colors group-hover:text-[#FF3333]">
          SCROLL DOWN
        </span>
        <span className="flex h-8 w-5 items-start justify-center rounded-full border border-white/20 p-1 transition-colors group-hover:border-[#FF3333]">
          <span className="h-2 w-1 animate-bounce rounded-full bg-[#FF3333] shadow-[0_0_8px_#FF3333]" />
        </span>
        <ArrowDown className="h-3 w-3 text-[#FF3333]/80" />
      </a>
    </section>
  );
}
