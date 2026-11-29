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
  { left: "22%", top: "74%", size: 4, delay: "0.7s" },
  { left: "35%", top: "28%", size: 2, delay: "1.4s" },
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
      if (cameraWrapRef.current) {
        gsap.fromTo(
          cameraWrapRef.current,
          { scale: 0.96, y: 24 },
          {
            scale: 1.02,
            y: -16,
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
        y: 30,
        opacity: 0,
        stagger: 0.14,
        duration: 0.95,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".thanks-story",
          start: "top 80%",
          once: true,
        },
      });

      gsap.from(".closing-statement", {
        y: 34,
        opacity: 0,
        stagger: 0.18,
        duration: 1.05,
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
      className="section-seam relative overflow-hidden bg-base-100 pb-28 pt-32 md:pt-40 lg:pb-16"
    >
      {/* Emotional Red Cinematic Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-24 h-[540px] w-[540px] -translate-x-1/2 rounded-full bg-gradient-to-b from-primary/20 via-[#6b001a]/18 to-transparent blur-[155px]"
      />

      {/* Slow-Moving Red Particles */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {CLOSING_PARTICLES.map((p, idx) => (
          <span
            key={idx}
            className="absolute animate-pulse rounded-full bg-primary/80"
            style={{
              left: p.left,
              top: p.top,
              width: `${p.size}px`,
              height: `${p.size}px`,
              animationDelay: p.delay,
              animationDuration: "4.5s",
              boxShadow: "0 0 14px rgba(255, 0, 60, 0.85)",
            }}
          />
        ))}
      </div>

      {/* Camera-Drift Emotional Content Stage */}
      <div
        ref={cameraWrapRef}
        className="relative z-10 mx-auto max-w-4xl px-6 text-center md:px-12"
      >
        <div className="badge badge-soft badge-primary h-auto gap-2.5 rounded-full border border-primary/40 bg-primary/12 px-4 py-2">
          <Heart className="h-3.5 w-3.5 fill-primary text-primary" />
          <span className="font-mono-tech text-[10px] tracking-[0.34em] text-primary uppercase">
            09 / FINAL CHAPTER — SPECIAL THANKS
          </span>
        </div>

        <h2
          id="thanks-heading"
          className="mt-8 font-display text-[clamp(2.25rem,6.5vw,5.3rem)] font-extrabold leading-[0.95] tracking-tighter text-base-content"
        >
          THIS JOURNEY IS{" "}
          <span className="ghost-red block">NEVER MINE ALONE</span>
        </h2>

        {/* Sequenced Gratitude Storytelling */}
        <div className="thanks-story mx-auto mt-14 max-w-2xl space-y-5">
          {SPECIAL_THANKS_PARAGRAPHS.map((paragraph, idx) => (
            <p
              key={idx}
              className={`thanks-line leading-[1.9] ${
                idx === 0
                  ? "font-serif text-xl italic text-base-content sm:text-2xl"
                  : idx === SPECIAL_THANKS_PARAGRAPHS.length - 1
                    ? "glass-panel-red rounded-2xl px-6 py-5 text-base font-normal text-white sm:text-lg"
                    : "rounded-2xl border border-white/[0.06] bg-base-200/45 px-5 py-4 text-base font-light text-base-content/78 backdrop-blur-md sm:text-lg"
              }`}
            >
              {paragraph}
            </p>
          ))}
        </div>

        {/* Final Curtain Lines */}
        <div className="closing-statement-wrap mt-20 border-y border-white/[0.08] py-12">
          <p className="closing-statement font-display text-2xl font-extrabold tracking-tight text-base-content sm:text-4xl">
            THE JOURNEY DOESN&apos;T END HERE.
          </p>
          <p className="closing-statement mt-4 font-mono-tech text-xs tracking-[0.32em] text-primary uppercase sm:text-sm">
            THANK YOU FOR BEING PART OF MY STORY.
          </p>
        </div>
      </div>

      {/* Bottom Colophon & Back-to-Top */}
      <div className="relative z-10 mx-auto mt-16 flex max-w-7xl flex-col items-center justify-between gap-6 px-6 text-center sm:flex-row sm:text-left md:px-12">
        <div>
          <p className="font-display text-sm font-extrabold tracking-[0.2em] text-base-content uppercase">
            {SITE_CONFIG.owner}
          </p>
          <p className="mt-1 font-mono-tech text-[10px] tracking-[0.22em] text-base-content/50 uppercase">
            © 2026 · DEVELOPED WITH AI AGENT ANTIGRAVITY &amp; DAISYUI 5
          </p>
        </div>

        <MagneticButton
          onClick={scrollToTop}
          cursorLabel="TOP"
          ariaLabel="Kembali ke atas halaman"
          className="btn btn-outline btn-sm group h-auto min-h-0 rounded-full border-white/15 bg-base-200 px-5 py-2.5 font-mono-tech text-[10px] font-semibold tracking-[0.26em] text-base-content uppercase hover:border-primary hover:bg-primary/15 hover:text-primary"
        >
          <span>BACK TO TOP</span>
          <ArrowUp className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
        </MagneticButton>
      </div>
    </footer>
  );
}
