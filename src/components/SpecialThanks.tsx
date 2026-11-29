"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUp, Heart } from "lucide-react";
import { SITE_CONFIG, SPECIAL_THANKS_PARAGRAPHS } from "@/data/portfolio";
import MagneticButton from "./MagneticButton";

gsap.registerPlugin(ScrollTrigger);

interface SpecialThanksProps {
  onBackToTop?: () => void;
}

const CLOSING_PARTICLES = [
  { left: "10%", top: "20%", size: 3, delay: "0s" },
  { left: "22%", top: "75%", size: 4, delay: "0.7s" },
  { left: "35%", top: "30%", size: 2, delay: "1.4s" },
  { left: "58%", top: "18%", size: 3, delay: "0.4s" },
  { left: "74%", top: "68%", size: 4, delay: "1.1s" },
  { left: "86%", top: "26%", size: 3, delay: "0.3s" },
  { left: "90%", top: "78%", size: 2, delay: "1.7s" },
  { left: "16%", top: "48%", size: 3, delay: "0.9s" },
];

export default function SpecialThanks({ onBackToTop }: SpecialThanksProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const cameraWrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      // Slow emotional camera zoom-drift across the closing chapter
      if (cameraWrapRef.current) {
        gsap.fromTo(
          cameraWrapRef.current,
          { scale: 0.96, y: 24 },
          {
            scale: 1.02,
            y: -18,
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
        y: 32,
        opacity: 0,
        stagger: 0.14,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".thanks-story",
          start: "top 80%",
          once: true,
        },
      });

      gsap.from(".closing-statement", {
        y: 36,
        opacity: 0,
        stagger: 0.2,
        duration: 1.1,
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
      className="relative overflow-hidden border-t border-[#FF2020]/20 bg-[#050505] pb-14 pt-32 md:pt-40"
    >
      {/* Emotional Red Cinematic Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-24 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-gradient-to-b from-[#FF2020]/18 via-[#650000]/16 to-transparent blur-[150px]"
      />

      {/* Slow-Moving Red Particles */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {CLOSING_PARTICLES.map((p, idx) => (
          <span
            key={idx}
            className="absolute animate-pulse rounded-full bg-[#FF3333]/75"
            style={{
              left: p.left,
              top: p.top,
              width: `${p.size}px`,
              height: `${p.size}px`,
              animationDelay: p.delay,
              animationDuration: "4.5s",
              boxShadow: "0 0 14px rgba(255, 51, 51, 0.8)",
            }}
          />
        ))}
      </div>

      {/* Camera-Drift Emotional Content Stage */}
      <div ref={cameraWrapRef} className="relative z-10 mx-auto max-w-4xl px-6 text-center md:px-12">
        <div className="inline-flex items-center gap-2.5 rounded-full border border-[#FF2020]/35 bg-[#FF2020]/10 px-4 py-1.5">
          <Heart className="h-3.5 w-3.5 fill-[#FF3333] text-[#FF3333]" />
          <span className="font-mono-tech text-[10px] tracking-[0.34em] text-[#FF3333] uppercase">
            FINAL CHAPTER — SPECIAL THANKS
          </span>
        </div>

        <h2
          id="thanks-heading"
          className="mt-8 font-display text-[clamp(2.25rem,6.5vw,5.25rem)] font-extrabold leading-[0.95] tracking-tighter text-[#F5F5F5]"
        >
          THIS JOURNEY IS{" "}
          <span className="ghost-red block">NEVER MINE ALONE</span>
        </h2>

        {/* Sequenced Gratitude Storytelling */}
        <div className="thanks-story mx-auto mt-14 max-w-2xl space-y-6">
          {SPECIAL_THANKS_PARAGRAPHS.map((paragraph, idx) => (
            <p
              key={idx}
              className={`thanks-line leading-[1.9] ${
                idx === 0
                  ? "font-serif text-xl sm:text-2xl italic text-[#F5F5F5]"
                  : idx === SPECIAL_THANKS_PARAGRAPHS.length - 1
                    ? "rounded-2xl border border-[#FF2020]/25 bg-[#120505]/70 px-6 py-5 text-base sm:text-lg font-normal text-[#F5F5F5]/95 shadow-[0_0_32px_rgba(255,32,32,0.1)]"
                    : "text-base sm:text-lg font-light text-[#F5F5F5]/75"
              }`}
            >
              {paragraph}
            </p>
          ))}
        </div>

        {/* Final Curtain Lines */}
        <div className="closing-statement-wrap mt-20 border-y border-white/[0.08] py-12">
          <p className="closing-statement font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-[#F5F5F5]">
            THE JOURNEY DOESN&apos;T END HERE.
          </p>
          <p className="closing-statement mt-4 font-mono-tech text-xs sm:text-sm tracking-[0.32em] text-[#FF3333] uppercase">
            THANK YOU FOR BEING PART OF MY STORY.
          </p>
        </div>
      </div>

      {/* Bottom Colophon & Back-to-Top */}
      <div className="relative z-10 mx-auto mt-16 flex max-w-7xl flex-col items-center justify-between gap-6 px-6 text-center sm:flex-row sm:text-left md:px-12">
        <div>
          <p className="font-display text-sm font-bold tracking-[0.18em] text-[#F5F5F5] uppercase">
            {SITE_CONFIG.owner}
          </p>
          <p className="mt-1 font-mono-tech text-[10px] tracking-[0.22em] text-[#888888] uppercase">
            © 2026 · DEVELOPED WITH AI AGENT ANTIGRAVITY
          </p>
        </div>

        <MagneticButton
          onClick={scrollToTop}
          ariaLabel="Kembali ke atas halaman"
          className="group inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-[#0D0D0D] px-5 py-2.5 font-mono-tech text-[10px] font-semibold tracking-[0.26em] text-[#F5F5F5] uppercase transition-all duration-300 hover:border-[#FF3333] hover:bg-[#FF2020]/15 hover:text-[#FF3333]"
        >
          <span>BACK TO TOP</span>
          <ArrowUp className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
        </MagneticButton>
      </div>
    </footer>
  );
}
