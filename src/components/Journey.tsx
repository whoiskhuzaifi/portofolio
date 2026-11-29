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
        y: 34,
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
      className="section-seam relative overflow-hidden bg-base-100 py-24 lg:flex lg:min-h-screen lg:flex-col lg:justify-center lg:py-20"
    >
      {/* Background Crimson Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/3 h-[440px] w-[440px] rounded-full bg-primary/12 blur-[150px]"
      />

      {/* Section Title Header */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-12">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="badge badge-soft badge-primary rounded-full font-mono-tech text-[10px] tracking-[0.28em] uppercase">
                04 / MY JOURNEY IN TECHNOLOGY
              </span>
              <span className="h-[1px] w-14 bg-gradient-to-r from-primary to-transparent" />
            </div>
            <h2
              id="journey-heading"
              className="mt-4 font-display text-[clamp(2.2rem,5.8vw,4.85rem)] font-extrabold leading-[0.95] tracking-tighter text-base-content"
            >
              THE JOURNEY{" "}
              <span className="ghost-red block sm:inline">NEVER ENDS</span>
            </h2>
          </div>

          <div className="hidden items-center gap-3 rounded-full border border-white/10 bg-base-200/80 px-4 py-2 font-mono-tech text-[10px] tracking-[0.26em] text-base-content/60 uppercase lg:inline-flex">
            <span className="status status-primary status-xs animate-pulse" />
            <span>SCROLL TO ADVANCE TIMELINE →</span>
          </div>
        </div>

        {/* Desktop Animated Laser Progress Rail */}
        <div
          aria-hidden="true"
          className="relative mt-10 hidden h-[3px] w-full overflow-hidden rounded-full bg-white/10 lg:block"
        >
          <div
            ref={lineFillRef}
            className="h-full origin-left bg-gradient-to-r from-[#6b001a] via-[#ff003c] to-[#ff5c8a] shadow-[0_0_18px_#ff003c]"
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
            <article
              key={chapter.id}
              className="card glass-panel neon-border-hover group relative flex min-h-[395px] w-[455px] shrink-0 flex-col justify-between overflow-hidden rounded-3xl p-10"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-4 -top-7 font-display text-[9rem] font-extrabold leading-none text-white/[0.03] transition-colors duration-500 group-hover:text-primary/[0.11]"
              >
                {chapter.index}
              </span>

              <div className="relative z-10">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="inline-grid *:[grid-area:1/1]">
                      <span className="status status-primary status-sm animate-ping" />
                      <span className="status status-primary status-sm" />
                    </span>
                    <span className="font-mono-tech text-[11px] font-semibold tracking-[0.28em] text-primary uppercase">
                      CHAPTER {chapter.index}
                    </span>
                  </div>
                  <span className="badge badge-outline rounded-full border-white/15 bg-black/50 font-mono-tech text-[9px] tracking-[0.22em] text-base-content/65 uppercase">
                    {chapter.statusTag}
                  </span>
                </div>

                <p className="mt-5 font-mono-tech text-[10px] tracking-[0.26em] text-base-content/45 uppercase">
                  {chapter.signalLabel}
                </p>

                <h3 className="mt-2 font-display text-3xl font-extrabold leading-tight tracking-tight text-base-content">
                  {chapter.title}
                </h3>

                <p className="mt-4 text-lg font-light leading-relaxed text-base-content/72">
                  {chapter.description}
                </p>
              </div>

              <div className="relative z-10 mt-10 flex items-center justify-between border-t border-white/[0.08] pt-5">
                <span className="font-mono-tech text-[10px] tracking-[0.28em] text-base-content/55 uppercase">
                  ERA // {chapter.era}
                </span>
                <div className="flex items-center gap-1.5">
                  {JOURNEY_CHAPTERS.map((dot, dIdx) => (
                    <span
                      key={dot.id}
                      className={`h-1.5 rounded-full transition-all ${
                        dIdx === idx
                          ? "w-7 bg-primary shadow-[0_0_12px_#ff003c]"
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

      {/* Tablet & Mobile: DaisyUI Vertical Timeline */}
      <div className="relative z-10 mx-auto mt-12 w-full max-w-3xl px-6 md:px-12 lg:hidden">
        <ul className="timeline timeline-vertical timeline-compact timeline-snap-icon">
          {JOURNEY_CHAPTERS.map((chapter, idx) => (
            <li key={chapter.id}>
              {idx > 0 && <hr className="bg-primary/45" />}
              <div className="timeline-middle">
                <span className="flex h-6 w-6 items-center justify-center rounded-full border border-primary/60 bg-base-100 shadow-[0_0_14px_rgba(255,0,60,0.6)]">
                  <span className="h-2.5 w-2.5 rounded-full bg-primary" />
                </span>
              </div>
              <div className="timeline-end mb-8 w-full pl-4">
                <article className="journey-mobile-card timeline-box glass-panel relative w-full overflow-hidden rounded-2xl border-white/10 p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono-tech text-[10px] font-semibold tracking-[0.26em] text-primary uppercase">
                      CHAPTER {chapter.index} · {chapter.era}
                    </span>
                    <span className="badge badge-soft badge-primary badge-xs font-mono-tech tracking-[0.18em] uppercase">
                      {chapter.statusTag}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-xl font-extrabold tracking-tight text-base-content sm:text-2xl">
                    {chapter.title}
                  </h3>
                  <p className="mt-2.5 text-sm font-light leading-relaxed text-base-content/72 sm:text-base">
                    {chapter.description}
                  </p>
                </article>
              </div>
              {idx < JOURNEY_CHAPTERS.length - 1 && (
                <hr className="bg-primary/45" />
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
