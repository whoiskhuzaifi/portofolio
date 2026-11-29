"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { ACADEMIC_EMBLEMS } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

export default function Education() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from(".edu-reveal", {
        y: 42,
        opacity: 0,
        stagger: 0.12,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          start: "top 76%",
          once: true,
        },
      });

      gsap.from(".edu-emblem-card", {
        y: 50,
        opacity: 0,
        scale: 0.95,
        stagger: 0.18,
        duration: 1,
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
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#070707] py-28 md:py-36"
    >
      {/* Subtle Architectural Crimson Horizon Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[440px] w-[760px] -translate-x-1/2 rounded-full bg-[#FF2020]/[0.08] blur-[150px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-12">
        {/* Header */}
        <div className="edu-reveal mb-16 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="font-mono-tech text-xs tracking-[0.34em] text-[#FF3333] uppercase">
                03 / EDUCATION — ACADEMIC IDENTITY
              </span>
              <span className="h-[1px] w-16 bg-gradient-to-r from-[#FF2020] to-transparent" />
            </div>
            <h2
              id="education-heading"
              className="mt-4 font-display text-[clamp(2.25rem,6vw,5rem)] font-extrabold leading-[0.95] tracking-tighter text-[#F5F5F5]"
            >
              MY ACADEMIC{" "}
              <span className="ghost-red block sm:inline">JOURNEY</span>
            </h2>
          </div>

          <div className="inline-flex items-center gap-3 rounded-full border border-[#FF2020]/30 bg-[#0D0D0D] px-5 py-2.5">
            <GraduationCap className="h-4 w-4 text-[#FF3333]" />
            <span className="font-mono-tech text-[11px] tracking-[0.22em] text-[#F5F5F5]/85 uppercase">
              UNIVERSITAS PAMULANG
            </span>
          </div>
        </div>

        {/* Dual Official Academic Emblems */}
        <div className="edu-emblems-grid grid grid-cols-1 gap-8 md:grid-cols-2">
          {ACADEMIC_EMBLEMS.map((item) => (
            <motion.article
              key={item.id}
              whileHover={{ y: -8 }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
              className="edu-emblem-card glass-panel group relative overflow-hidden rounded-3xl p-8 sm:p-10 transition-colors duration-500 hover:border-[#FF2020]/50"
            >
              {/* Hover Corner Ambient Light */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#FF2020]/15 opacity-0 blur-[70px] transition-opacity duration-500 group-hover:opacity-100"
              />

              <div className="relative z-10 flex flex-col items-center text-center">
                <span className="font-mono-tech text-[10px] tracking-[0.34em] text-[#FF3333] uppercase">
                  {item.tag}
                </span>

                {/* Rotating Conic Neon Halo Around Untouched Logo */}
                <div className="relative my-8 flex items-center justify-center">
                  <div
                    aria-hidden="true"
                    className="conic-red-ring absolute -inset-[3px] rounded-full opacity-75 blur-[1px] transition-opacity duration-500 group-hover:opacity-100"
                  />
                  <div className="relative flex h-44 w-44 sm:h-52 sm:w-52 items-center justify-center overflow-hidden rounded-full border border-white/15 bg-black p-3 shadow-[0_0_50px_rgba(255,32,32,0.18)]">
                    <img
                      src={item.logo}
                      alt={item.alt}
                      loading="lazy"
                      className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </div>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#F5F5F5]">
                  {item.title}
                </h3>
                <p className="mt-2.5 max-w-md text-sm sm:text-base text-[#888888]">
                  {item.subtitle}
                </p>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Cinematic Academic Profile Summary Plate */}
        <div className="edu-reveal glass-panel-red mt-8 rounded-3xl p-7 sm:p-10">
          <div className="grid grid-cols-1 gap-6 divide-y divide-white/10 md:grid-cols-3 md:divide-x md:divide-y-0">
            <div className="pt-2 md:px-6 md:pt-0 first:pt-0 md:first:pl-0">
              <p className="font-mono-tech text-[10px] tracking-[0.3em] text-[#FF3333] uppercase">
                UNIVERSITAS
              </p>
              <p className="mt-2 font-display text-lg sm:text-xl font-bold text-[#F5F5F5]">
                Universitas Pamulang
              </p>
            </div>
            <div className="pt-5 md:px-6 md:pt-0">
              <p className="font-mono-tech text-[10px] tracking-[0.3em] text-[#FF3333] uppercase">
                FAKULTAS
              </p>
              <p className="mt-2 font-display text-lg sm:text-xl font-bold text-[#F5F5F5]">
                Fakultas Keguruan dan Ilmu Pendidikan
              </p>
            </div>
            <div className="pt-5 md:px-6 md:pt-0">
              <p className="font-mono-tech text-[10px] tracking-[0.3em] text-[#FF3333] uppercase">
                PROGRAM STUDI
              </p>
              <p className="mt-2 font-display text-lg sm:text-xl font-bold text-[#F5F5F5]">
                Pendidikan Pancasila dan Kewarganegaraan
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
