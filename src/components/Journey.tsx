"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { JOURNEY_CHAPTERS } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

export default function Journey() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const lineFillRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const mm = gsap.matchMedia();

    // Desktop: Pinned Horizontal Cinematic Timeline
    mm.add("(min-width: 1024px)", () => {
      const getScrollAmount = () => Math.max(0, track.scrollWidth - window.innerWidth + 160);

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

    // Tablet & Mobile: Smooth Vertical Staggered Timeline
    mm.add("(max-width: 1023px)", () => {
      const cards = section.querySelectorAll(".journey-card");
      gsap.from(cards, {
        y: 36,
        opacity: 0,
        stagger: 0.14,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          start: "top 75%",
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
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#050505] py-24 lg:flex lg:min-h-screen lg:flex-col lg:justify-center lg:py-20"
    >
      {/* Background Crimson Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/3 h-[420px] w-[420px] rounded-full bg-[#FF2020]/10 blur-[140px]"
      />

      {/* Section Title Header */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-12">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="font-mono-tech text-xs tracking-[0.34em] text-[#FF3333] uppercase">
                04 / MY JOURNEY — TECHNOLOGY RESTART
              </span>
              <span className="h-[1px] w-16 bg-gradient-to-r from-[#FF2020] to-transparent" />
            </div>
            <h2
              id="journey-heading"
              className="mt-4 font-display text-[clamp(2.2rem,5.8vw,4.75rem)] font-extrabold leading-[0.95] tracking-tighter text-[#F5F5F5]"
            >
              THE JOURNEY{" "}
              <span className="ghost-red block sm:inline">NEVER ENDS</span>
            </h2>
          </div>

          <p className="hidden font-mono-tech text-[10px] tracking-[0.3em] text-[#888888] uppercase lg:block">
            SCROLL TO ADVANCE TIMELINE →
          </p>
        </div>

        {/* Desktop Animated Timeline Rail */}
        <div
          aria-hidden="true"
          className="relative mt-10 hidden h-[2px] w-full overflow-hidden rounded-full bg-white/10 lg:block"
        >
          <div
            ref={lineFillRef}
            className="h-full origin-left bg-gradient-to-r from-[#650000] via-[#FF2020] to-[#FF3333] shadow-[0_0_16px_#FF3333]"
          />
        </div>
      </div>

      {/* Horizontal Track (Desktop) / Vertical Stack (Mobile) */}
      <div className="relative z-10 mt-12 px-6 md:px-12 lg:mt-14 lg:px-0">
        <div
          ref={trackRef}
          className="flex flex-col gap-6 lg:flex-row lg:gap-10 lg:pl-[max(3rem,calc((100vw-80rem)/2+3rem))] lg:pr-24"
        >
          {JOURNEY_CHAPTERS.map((chapter, idx) => (
            <article
              key={chapter.id}
              className="journey-card glass-panel group relative flex w-full shrink-0 flex-col justify-between overflow-hidden rounded-3xl p-8 transition-all duration-500 hover:border-[#FF2020]/55 lg:min-h-[370px] lg:w-[440px] lg:p-10"
            >
              {/* Massive Watermark Chapter Number */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-4 -top-6 font-display text-[8.5rem] font-extrabold leading-none text-white/[0.03] transition-colors duration-500 group-hover:text-[#FF2020]/[0.09]"
              >
                {chapter.index}
              </span>

              {/* Top Node & Era */}
              <div className="relative z-10">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="relative flex h-4 w-4 items-center justify-center">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FF2020]/50" />
                      <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#FF3333] shadow-[0_0_14px_#FF3333]" />
                    </span>
                    <span className="font-mono-tech text-[11px] font-semibold tracking-[0.28em] text-[#FF3333] uppercase">
                      CHAPTER {chapter.index}
                    </span>
                  </div>
                  <span className="rounded-full border border-white/10 bg-black/50 px-3 py-1 font-mono-tech text-[9px] tracking-[0.24em] text-[#888888] uppercase">
                    {chapter.statusTag}
                  </span>
                </div>

                <h3 className="mt-8 font-display text-2xl sm:text-3xl font-extrabold leading-tight tracking-tight text-[#F5F5F5]">
                  {chapter.title}
                </h3>

                <p className="mt-4 text-base sm:text-lg font-light leading-relaxed text-[#F5F5F5]/70">
                  {chapter.description}
                </p>
              </div>

              {/* Bottom Connector Bar */}
              <div className="relative z-10 mt-10 flex items-center justify-between border-t border-white/[0.08] pt-5">
                <span className="font-mono-tech text-[10px] tracking-[0.28em] text-[#888888] uppercase">
                  {chapter.era}
                </span>
                <div className="flex items-center gap-1.5">
                  {JOURNEY_CHAPTERS.map((dot, dIdx) => (
                    <span
                      key={dot.id}
                      className={`h-1.5 rounded-full transition-all ${
                        dIdx === idx
                          ? "w-6 bg-[#FF3333] shadow-[0_0_10px_#FF3333]"
                          : "w-1.5 bg-white/15"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
