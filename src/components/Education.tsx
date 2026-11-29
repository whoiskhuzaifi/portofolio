"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { GraduationCap } from "lucide-react";
import { ACADEMIC_EMBLEMS } from "@/data/portfolio";
import LiquidGlassCard from "./LiquidGlassCard";

gsap.registerPlugin(ScrollTrigger);

export default function Education() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from(".edu-reveal", {
        y: 36,
        opacity: 0,
        stagger: 0.11,
        duration: 0.85,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          start: "top 76%",
          once: true,
        },
      });

      gsap.from(".edu-emblem-card", {
        y: 44,
        opacity: 0,
        scale: 0.96,
        stagger: 0.16,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".edu-emblems-grid",
          start: "top 80%",
          once: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="education"
      ref={sectionRef}
      aria-labelledby="education-heading"
      className="section-seam relative overflow-hidden bg-[#050814]/55 py-28 md:py-36"
    >
      {/* Architectural Aurora Horizon Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[440px] w-[820px] -translate-x-1/2 rounded-full bg-[#2563eb]/14 blur-[160px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-12 h-[360px] w-[360px] rounded-full bg-[#06b6d4]/12 blur-[140px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-12">
        {/* Section Header */}
        <div className="edu-reveal mb-16 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="badge badge-soft badge-info rounded-full border border-[#38bdf8]/35 font-mono-tech text-[10px] tracking-[0.28em] uppercase">
                03 / ACADEMIC JOURNEY
              </span>
              <span className="h-[1px] w-14 bg-gradient-to-r from-[#38bdf8] to-transparent" />
              <span className="font-mono-tech text-[10px] tracking-[0.26em] text-[#94a3b8] uppercase">
                ACADEMIC IDENTITY
              </span>
            </div>
            <h2
              id="education-heading"
              className="text-balance-heading mt-4 font-display text-[clamp(2.25rem,6vw,5rem)] font-extrabold leading-[0.95] tracking-tighter text-[#f8fafc]"
            >
              MY ACADEMIC{" "}
              <span className="ghost-aurora block sm:inline">JOURNEY</span>
            </h2>
          </div>

          <div className="liquid-glass-pill inline-flex items-center gap-3 rounded-full px-5 py-2.5">
            <GraduationCap
              className="h-4 w-4 text-[#38bdf8]"
              aria-hidden="true"
            />
            <span className="font-mono-tech text-[11px] tracking-[0.22em] text-[#f8fafc] uppercase">
              UNIVERSITAS PAMULANG
            </span>
          </div>
        </div>

        {/* Dual Interactive 3D Liquid Glass Academic Monoliths */}
        <div className="edu-emblems-grid grid grid-cols-1 gap-8 md:grid-cols-2">
          {ACADEMIC_EMBLEMS.map((item) => (
            <LiquidGlassCard
              key={item.id}
              variant="elevated"
              tilt
              maxTilt={4.5}
              spotlightSize={480}
              className="edu-emblem-card aurora-border-hover rounded-3xl p-8 sm:p-10"
            >
              <div
                aria-hidden="true"
                className="aurora-grid-fine pointer-events-none absolute inset-0 opacity-45"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full bg-[#38bdf8]/16 opacity-60 blur-[84px] transition-opacity duration-500 group-hover:opacity-100"
              />

              <article className="relative z-10 flex flex-col items-center text-center">
                <div className="flex w-full items-center justify-between">
                  <span className="badge badge-outline rounded-full border-[#38bdf8]/40 bg-[#050814]/65 font-mono-tech text-[10px] tracking-[0.24em] text-[#38bdf8] uppercase">
                    {item.tag}
                  </span>
                  <span className="font-mono-tech text-[10px] tracking-[0.24em] text-[#94a3b8] uppercase">
                    {item.code}
                  </span>
                </div>

                {/* Rotating Dual Aurora Orbital Halo Around Untouched Official Emblem */}
                <div className="relative my-9 flex items-center justify-center">
                  <div
                    aria-hidden="true"
                    className="conic-aurora-ring-reverse absolute -inset-3 rounded-full p-[1px] opacity-60 [mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] [mask-composite:exclude]"
                  />
                  <div
                    aria-hidden="true"
                    className="conic-aurora-ring absolute -inset-[3px] rounded-full opacity-90 blur-[1px]"
                  />
                  <div className="relative flex h-44 w-44 items-center justify-center overflow-hidden rounded-full border border-sky-200/25 bg-[#02040a] p-3 shadow-[0_0_56px_rgba(37,99,235,0.28)] sm:h-52 sm:w-52">
                    <img
                      src={item.logo}
                      alt={item.alt}
                      loading="lazy"
                      className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </div>
                </div>

                <h3 className="font-display text-2xl font-extrabold tracking-tight text-[#f8fafc] sm:text-3xl">
                  {item.title}
                </h3>
                <p className="mt-2 font-mono-tech text-xs tracking-[0.14em] text-[#38bdf8] uppercase">
                  {item.subtitle}
                </p>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-[#94a3b8]">
                  {item.detail}
                </p>
              </article>
            </LiquidGlassCard>
          ))}
        </div>

        {/* Architectural Academic Credential Strip (Liquid Glass Stats) */}
        <div className="edu-reveal mt-8">
          <LiquidGlassCard className="rounded-3xl" spotlightSize={540}>
            <div className="stats stats-vertical relative z-10 w-full divide-y divide-sky-200/10 bg-transparent md:stats-horizontal md:divide-x md:divide-y-0">
              <div className="stat px-7 py-6">
                <div className="stat-title font-mono-tech text-[10px] tracking-[0.28em] text-[#38bdf8] uppercase">
                  UNIVERSITAS
                </div>
                <div className="stat-value mt-1.5 font-display text-xl font-extrabold whitespace-normal text-[#f8fafc] sm:text-2xl">
                  Universitas Pamulang
                </div>
              </div>

              <div className="stat px-7 py-6">
                <div className="stat-title font-mono-tech text-[10px] tracking-[0.28em] text-[#38bdf8] uppercase">
                  FAKULTAS
                </div>
                <div className="stat-value mt-1.5 font-display text-xl font-extrabold whitespace-normal text-[#f8fafc] sm:text-2xl">
                  Fakultas Keguruan dan Ilmu Pendidikan
                </div>
              </div>

              <div className="stat px-7 py-6">
                <div className="stat-title font-mono-tech text-[10px] tracking-[0.28em] text-[#38bdf8] uppercase">
                  PROGRAM STUDI
                </div>
                <div className="stat-value mt-1.5 font-display text-xl font-extrabold whitespace-normal text-[#f8fafc] sm:text-2xl">
                  Pendidikan Pancasila dan Kewarganegaraan
                </div>
              </div>
            </div>
          </LiquidGlassCard>
        </div>
      </div>
    </section>
  );
}
