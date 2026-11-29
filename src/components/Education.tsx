"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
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
        y: 40,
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
        y: 48,
        opacity: 0,
        scale: 0.95,
        stagger: 0.18,
        duration: 0.95,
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
      className="section-seam relative overflow-hidden bg-base-200/75 py-28 md:py-36"
    >
      {/* Architectural Crimson Horizon Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[440px] w-[820px] -translate-x-1/2 rounded-full bg-primary/10 blur-[155px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-12">
        {/* Section Header */}
        <div className="edu-reveal mb-16 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="badge badge-soft badge-primary rounded-full font-mono-tech text-[10px] tracking-[0.28em] uppercase">
                03 / ACADEMIC JOURNEY
              </span>
              <span className="h-[1px] w-14 bg-gradient-to-r from-primary to-transparent" />
              <span className="font-mono-tech text-[10px] tracking-[0.26em] text-base-content/50 uppercase">
                ACADEMIC IDENTITY
              </span>
            </div>
            <h2
              id="education-heading"
              className="mt-4 font-display text-[clamp(2.25rem,6vw,5rem)] font-extrabold leading-[0.95] tracking-tighter text-base-content"
            >
              MY ACADEMIC{" "}
              <span className="ghost-red block sm:inline">JOURNEY</span>
            </h2>
          </div>

          <div className="inline-flex items-center gap-3 rounded-full border border-primary/35 bg-base-100/85 px-5 py-2.5 shadow-[0_0_24px_rgba(255,0,60,0.14)] backdrop-blur-xl">
            <GraduationCap className="h-4 w-4 text-primary" />
            <span className="font-mono-tech text-[11px] tracking-[0.22em] text-base-content uppercase">
              UNIVERSITAS PAMULANG
            </span>
          </div>
        </div>

        {/* Dual Interactive 3D Academic Monoliths (DaisyUI hover-3d: exact 9 children, noninteractive) */}
        <div className="edu-emblems-grid grid grid-cols-1 gap-8 md:grid-cols-2">
          {ACADEMIC_EMBLEMS.map((item) => (
            <div key={item.id} className="edu-emblem-card hover-3d w-full">
              <article className="card glass-panel-red group relative w-full overflow-hidden rounded-3xl p-8 transition-colors duration-500 hover:border-primary/60 sm:p-10">
                <div
                  aria-hidden="true"
                  className="cyber-grid-fine pointer-events-none absolute inset-0 opacity-45"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full bg-primary/18 opacity-60 blur-[80px] transition-opacity duration-500 group-hover:opacity-100"
                />

                <div className="relative z-10 flex flex-col items-center text-center">
                  <div className="flex w-full items-center justify-between">
                    <span className="badge badge-outline badge-primary rounded-full font-mono-tech text-[10px] tracking-[0.24em] uppercase">
                      {item.tag}
                    </span>
                    <span className="font-mono-tech text-[10px] tracking-[0.24em] text-base-content/45 uppercase">
                      {item.code}
                    </span>
                  </div>

                  {/* Rotating Dual Orbital Halo Around Untouched Official Emblem */}
                  <div className="relative my-9 flex items-center justify-center">
                    <div
                      aria-hidden="true"
                      className="conic-red-ring-reverse absolute -inset-3 rounded-full p-[1px] opacity-55 [mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] [mask-composite:exclude]"
                    />
                    <div
                      aria-hidden="true"
                      className="conic-red-ring absolute -inset-[3px] rounded-full opacity-85 blur-[1px]"
                    />
                    <div className="relative flex h-44 w-44 items-center justify-center overflow-hidden rounded-full border border-white/15 bg-black p-3 shadow-[0_0_56px_rgba(255,0,60,0.22)] sm:h-52 sm:w-52">
                      <img
                        src={item.logo}
                        alt={item.alt}
                        loading="lazy"
                        className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    </div>
                  </div>

                  <h3 className="font-display text-2xl font-extrabold tracking-tight text-base-content sm:text-3xl">
                    {item.title}
                  </h3>
                  <p className="mt-2 font-mono-tech text-xs tracking-[0.14em] text-primary uppercase">
                    {item.subtitle}
                  </p>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-base-content/65">
                    {item.detail}
                  </p>
                </div>
              </article>
              <div />
              <div />
              <div />
              <div />
              <div />
              <div />
              <div />
              <div />
            </div>
          ))}
        </div>

        {/* Architectural Academic Credential Strip (DaisyUI Stats) */}
        <div className="edu-reveal mt-8">
          <div className="stats stats-vertical glass-panel w-full divide-y divide-white/10 rounded-3xl md:stats-horizontal md:divide-x md:divide-y-0">
            <div className="stat px-7 py-6">
              <div className="stat-title font-mono-tech text-[10px] tracking-[0.28em] text-primary uppercase">
                UNIVERSITAS
              </div>
              <div className="stat-value mt-1.5 font-display text-xl font-extrabold whitespace-normal text-base-content sm:text-2xl">
                Universitas Pamulang
              </div>
            </div>

            <div className="stat px-7 py-6">
              <div className="stat-title font-mono-tech text-[10px] tracking-[0.28em] text-primary uppercase">
                FAKULTAS
              </div>
              <div className="stat-value mt-1.5 font-display text-xl font-extrabold whitespace-normal text-base-content sm:text-2xl">
                Fakultas Keguruan dan Ilmu Pendidikan
              </div>
            </div>

            <div className="stat px-7 py-6">
              <div className="stat-title font-mono-tech text-[10px] tracking-[0.28em] text-primary uppercase">
                PROGRAM STUDI
              </div>
              <div className="stat-value mt-1.5 font-display text-xl font-extrabold whitespace-normal text-base-content sm:text-2xl">
                Pendidikan Pancasila dan Kewarganegaraan
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
