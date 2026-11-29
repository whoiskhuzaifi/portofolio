"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUp, Heart } from "lucide-react";
import { SITE_CONFIG, SPECIAL_THANKS_PARAGRAPHS } from "@/data/portfolio";
import LiquidGlassCard from "./LiquidGlassCard";
import MagneticButton from "./MagneticButton";

gsap.registerPlugin(ScrollTrigger);

interface SpecialThanksProps {
  onBackToTop?: () => void;
}

const CLOSING_PARTICLES = [
  { left: "10%", top: "20%", size: 3, delay: "0s", tone: "#38bdf8" },
  { left: "22%", top: "74%", size: 4, delay: "0.7s", tone: "#3b82f6" },
  { left: "35%", top: "28%", size: 2, delay: "1.4s", tone: "#06b6d4" },
  { left: "58%", top: "18%", size: 3, delay: "0.4s", tone: "#38bdf8" },
  { left: "74%", top: "68%", size: 4, delay: "1.1s", tone: "#2563eb" },
  { left: "86%", top: "26%", size: 3, delay: "0.3s", tone: "#38bdf8" },
  { left: "90%", top: "78%", size: 2, delay: "1.7s", tone: "#06b6d4" },
  { left: "16%", top: "48%", size: 3, delay: "0.9s", tone: "#3b82f6" },
];

export default function SpecialThanks({ onBackToTop }: SpecialThanksProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const cameraWrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      if (cameraWrapRef.current) {
        gsap.fromTo(
          cameraWrapRef.current,
          { scale: 0.96, y: 24 },
          {
            scale: 1.015,
            y: -14,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "bottom bottom",
              scrub: 1.4,
            },
          }
        );
      }

      gsap.from(".thanks-line", {
        y: 28,
        opacity: 0,
        stagger: 0.13,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".thanks-story",
          start: "top 80%",
          once: true,
        },
      });

      gsap.from(".closing-statement", {
        y: 32,
        opacity: 0,
        stagger: 0.16,
        duration: 1.0,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".closing-statement-wrap",
          start: "top 85%",
          once: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const scrollToTop = () => {
    if (onBackToTop) {
      onBackToTop();
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer
      id="special-thanks"
      ref={sectionRef}
      aria-labelledby="thanks-heading"
      className="section-seam relative overflow-hidden bg-[#02040a]/75 pb-28 pt-32 md:pt-40 lg:pb-16"
    >
      {/* Emotional Midnight Aurora Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-20 h-[560px] w-[620px] -translate-x-1/2 rounded-full bg-gradient-to-b from-[#2563eb]/24 via-[#06b6d4]/14 to-transparent blur-[160px]"
      />

      {/* Slow-Moving Aurora Starlight Particles */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {CLOSING_PARTICLES.map((p, idx) => (
          <span
            key={idx}
            className="absolute animate-pulse rounded-full motion-reduce:animate-none"
            style={{
              left: p.left,
              top: p.top,
              width: `${p.size}px`,
              height: `${p.size}px`,
              backgroundColor: p.tone,
              animationDelay: p.delay,
              animationDuration: "4.5s",
              boxShadow: `0 0 14px ${p.tone}`,
            }}
          />
        ))}
      </div>

      {/* Camera-Drift Emotional Content Stage */}
      <div
        ref={cameraWrapRef}
        className="relative z-10 mx-auto max-w-4xl px-6 text-center md:px-12"
      >
        <div className="liquid-glass-pill inline-flex items-center gap-2.5 rounded-full px-4 py-2">
          <Heart
            className="h-3.5 w-3.5 fill-[#38bdf8] text-[#38bdf8]"
            aria-hidden="true"
          />
          <span className="font-mono-tech text-[10px] tracking-[0.34em] text-[#38bdf8] uppercase">
            09 / FINAL CHAPTER — SPECIAL THANKS
          </span>
        </div>

        <h2
          id="thanks-heading"
          className="text-balance-heading mt-8 font-display text-[clamp(2.25rem,6.5vw,5.3rem)] font-extrabold leading-[0.95] tracking-tighter text-[#f8fafc]"
        >
          THIS JOURNEY IS{" "}
          <span className="ghost-aurora block">NEVER MINE ALONE</span>
        </h2>

        {/* Sequenced Gratitude Storytelling in Liquid Glass */}
        <div className="thanks-story mx-auto mt-14 max-w-2xl space-y-4">
          {SPECIAL_THANKS_PARAGRAPHS.map((paragraph, idx) => {
            if (idx === 0) {
              return (
                <p
                  key={idx}
                  className="thanks-line font-serif text-xl italic leading-[1.9] text-[#f8fafc] sm:text-2xl"
                >
                  {paragraph}
                </p>
              );
            }
            if (idx === SPECIAL_THANKS_PARAGRAPHS.length - 1) {
              return (
                <LiquidGlassCard
                  key={idx}
                  variant="elevated"
                  spotlightSize={440}
                  className="thanks-line rounded-2xl px-6 py-5"
                >
                  <p className="relative z-10 text-base font-medium leading-[1.85] text-[#f8fafc] sm:text-lg">
                    {paragraph}
                  </p>
                </LiquidGlassCard>
              );
            }
            return (
              <LiquidGlassCard
                key={idx}
                spotlightSize={360}
                className="thanks-line rounded-2xl px-5 py-4"
              >
                <p className="relative z-10 text-base font-normal leading-[1.85] text-[#cbd5e1] sm:text-lg">
                  {paragraph}
                </p>
              </LiquidGlassCard>
            );
          })}
        </div>

        {/* Final Curtain Lines */}
        <div className="closing-statement-wrap mt-20 border-y border-sky-200/12 py-12">
          <p className="closing-statement font-display text-2xl font-extrabold tracking-tight text-[#f8fafc] sm:text-4xl">
            THE JOURNEY DOESN&apos;T END HERE.
          </p>
          <p className="closing-statement mt-4 font-mono-tech text-xs tracking-[0.32em] text-[#38bdf8] uppercase sm:text-sm">
            THANK YOU FOR BEING PART OF MY STORY.
          </p>
        </div>
      </div>

      {/* Bottom Colophon & Magnetic Liquid Glass Back-to-Top */}
      <div className="relative z-10 mx-auto mt-16 flex max-w-7xl flex-col items-center justify-between gap-6 px-6 text-center sm:flex-row sm:text-left md:px-12">
        <div>
          <p className="font-display text-sm font-extrabold tracking-[0.2em] text-[#f8fafc] uppercase">
            {SITE_CONFIG.owner}
          </p>
          <p className="mt-1 font-mono-tech text-[10px] tracking-[0.22em] text-[#94a3b8] uppercase">
            © 2026 · DEVELOPED WITH AI AGENT ANTIGRAVITY &amp; DAISYUI 5
          </p>
        </div>

        <MagneticButton
          onClick={scrollToTop}
          cursorLabel="TOP"
          ariaLabel="Kembali ke atas halaman"
          className="btn liquid-glass-btn-ghost group h-auto min-h-11 rounded-full px-6 py-2.5 font-mono-tech text-[10px] font-semibold tracking-[0.26em] uppercase"
        >
          <span>BACK TO TOP</span>
          <ArrowUp
            className="h-3.5 w-3.5 text-[#38bdf8] transition-transform duration-300 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </MagneticButton>
      </div>
    </footer>
  );
}
