"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { JOURNEY_CHAPTERS } from "@/data/portfolio";
import LiquidGlassCard from "./LiquidGlassCard";

gsap.registerPlugin(ScrollTrigger);

export default function Journey() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const lineFillRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const mm = gsap.matchMedia();

    // Desktop: Pinned Horizontal Cinematic Timeline
    mm.add("(min-width: 1024px)", () => {
      const getScrollAmount = () =>
        Math.max(0, track.scrollWidth - window.innerWidth + 160);

      const tween = gsap.to(track, {
        x: () => -getScrollAmount(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${Math.max(1200, getScrollAmount() * 1.15)}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });

      if (lineFillRef.current) {
        gsap.fromTo(
          lineFillRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: () => `+=${Math.max(1200, getScrollAmount() * 1.15)}`,
              scrub: 0.8,
              invalidateOnRefresh: true,
            },
          }
        );
      }

      return () => {
        tween.kill();
      };
    });

    // Tablet & Mobile: Smooth Vertical Timeline Stagger
    mm.add("(max-width: 1023px)", () => {
      const cards = section.querySelectorAll(".journey-mobile-card");
      gsap.from(cards, {
        y: 30,
        opacity: 0,
        stagger: 0.12,
        duration: 0.78,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          start: "top 76%",
          once: true,
        },
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="journey"
      ref={sectionRef}
      aria-labelledby="journey-heading"
      className="section-seam relative overflow-hidden bg-[#02040a]/45 py-24 lg:flex lg:min-h-dvh lg:flex-col lg:justify-center lg:py-20"
    >
      {/* Background Aurora Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/3 h-[440px] w-[440px] rounded-full bg-[#06b6d4]/14 blur-[155px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-1/4 h-[380px] w-[380px] rounded-full bg-[#1e3a8a]/22 blur-[145px]"
      />

      {/* Section Title Header */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-12">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="badge badge-soft badge-info rounded-full border border-[#38bdf8]/35 font-mono-tech text-[10px] tracking-[0.28em] uppercase">
                04 / MY JOURNEY IN TECHNOLOGY
              </span>
              <span className="h-[1px] w-14 bg-gradient-to-r from-[#38bdf8] to-transparent" />
            </div>
            <h2
              id="journey-heading"
              className="text-balance-heading mt-4 font-display text-[clamp(2.2rem,5.8vw,4.85rem)] font-extrabold leading-[0.95] tracking-tighter text-[#f8fafc]"
            >
              THE JOURNEY{" "}
              <span className="ghost-aurora block sm:inline">NEVER ENDS</span>
            </h2>
          </div>

          <div className="liquid-glass-pill hidden items-center gap-3 rounded-full px-4 py-2 font-mono-tech text-[10px] tracking-[0.26em] text-[#cbd5e1] uppercase lg:inline-flex">
            <span className="status status-info status-xs animate-pulse motion-reduce:animate-none" />
            <span>SCROLL TO ADVANCE TIMELINE →</span>
          </div>
        </div>

        {/* Desktop Animated Aurora Progress Rail */}
        <div
          aria-hidden="true"
          className="relative mt-10 hidden h-[3px] w-full overflow-hidden rounded-full bg-sky-200/10 lg:block"
        >
          <div
            ref={lineFillRef}
            className="h-full origin-left bg-gradient-to-r from-[#1e3a8a] via-[#2563eb] to-[#38bdf8] shadow-[0_0_18px_rgba(56,189,248,0.85)]"
          />
        </div>
      </div>

      {/* Desktop: Pinned Horizontal Cinema Track */}
      <div className="relative z-10 mt-14 hidden lg:block">
        <div
          ref={trackRef}
          className="flex flex-row gap-10 pl-[max(3rem,calc((100vw-80rem)/2+3rem))] pr-28"
        >
          {JOURNEY_CHAPTERS.map((chapter, idx) => (
            <LiquidGlassCard
              key={chapter.id}
              spotlightSize={440}
              className="aurora-border-hover flex min-h-[395px] w-[455px] shrink-0 flex-col justify-between rounded-3xl p-10"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-4 -top-7 font-display text-[9rem] font-extrabold leading-none text-sky-100/[0.04] transition-colors duration-500 group-hover:text-[#38bdf8]/[0.12]"
              >
                {chapter.index}
              </span>

              <article className="relative z-10 flex h-full flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span className="inline-grid *:[grid-area:1/1]">
                        <span className="status status-info status-sm animate-ping motion-reduce:animate-none" />
                        <span className="status status-info status-sm" />
                      </span>
                      <span className="font-mono-tech text-[11px] font-semibold tracking-[0.28em] text-[#38bdf8] uppercase">
                        CHAPTER {chapter.index}
                      </span>
                    </div>
                    <span className="badge badge-outline rounded-full border-sky-200/20 bg-[#02040a]/60 font-mono-tech text-[9px] tracking-[0.22em] text-[#cbd5e1] uppercase">
                      {chapter.statusTag}
                    </span>
                  </div>

                  <p className="mt-5 font-mono-tech text-[10px] tracking-[0.26em] text-[#94a3b8] uppercase">
                    {chapter.signalLabel}
                  </p>

                  <h3 className="mt-2 font-display text-3xl font-extrabold leading-tight tracking-tight text-[#f8fafc]">
                    {chapter.title}
                  </h3>

                  <p className="mt-4 text-lg font-normal leading-relaxed text-[#cbd5e1]">
                    {chapter.description}
                  </p>
                </div>

                <div className="mt-10 flex items-center justify-between border-t border-sky-200/10 pt-5">
                  <span className="font-mono-tech text-[10px] tracking-[0.28em] text-[#94a3b8] uppercase">
                    ERA // {chapter.era}
                  </span>
                  <div className="flex items-center gap-1.5">
                    {JOURNEY_CHAPTERS.map((dot, dIdx) => (
                      <span
                        key={dot.id}
                        className={`h-1.5 rounded-full transition-all ${
                          dIdx === idx
                            ? "w-7 bg-gradient-to-r from-[#2563eb] to-[#38bdf8] shadow-[0_0_12px_rgba(56,189,248,0.85)]"
                            : "w-1.5 bg-sky-200/20"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </article>
            </LiquidGlassCard>
          ))}
        </div>
      </div>

      {/* Tablet & Mobile: DaisyUI Vertical Timeline with Liquid Glass Cards */}
      <div className="relative z-10 mx-auto mt-12 w-full max-w-3xl px-6 md:px-12 lg:hidden">
        <ul className="timeline timeline-vertical timeline-compact timeline-snap-icon">
          {JOURNEY_CHAPTERS.map((chapter, idx) => (
            <li key={chapter.id}>
              {idx > 0 && <hr className="bg-[#2563eb]/55" />}
              <div className="timeline-middle">
                <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[#38bdf8]/70 bg-[#02040a] shadow-[0_0_16px_rgba(56,189,248,0.65)]">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#38bdf8]" />
                </span>
              </div>
              <div className="timeline-end mb-8 w-full pl-4">
                <LiquidGlassCard className="journey-mobile-card rounded-2xl p-6">
                  <article className="relative z-10">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono-tech text-[10px] font-semibold tracking-[0.26em] text-[#38bdf8] uppercase">
                        CHAPTER {chapter.index} · {chapter.era}
                      </span>
                      <span className="badge badge-soft badge-info badge-xs font-mono-tech tracking-[0.18em] uppercase">
                        {chapter.statusTag}
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-xl font-extrabold tracking-tight text-[#f8fafc] sm:text-2xl">
                      {chapter.title}
                    </h3>
                    <p className="mt-2.5 text-sm font-normal leading-relaxed text-[#cbd5e1] sm:text-base">
                      {chapter.description}
                    </p>
                  </article>
                </LiquidGlassCard>
              </div>
              {idx < JOURNEY_CHAPTERS.length - 1 && (
                <hr className="bg-[#2563eb]/55" />
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
