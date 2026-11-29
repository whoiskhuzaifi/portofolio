"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ABOUT_PARAGRAPHS, PROFILE_FACTS } from "@/data/portfolio";
import BlurText from "./BlurText";
import ProfileCard from "./ProfileCard";

gsap.registerPlugin(ScrollTrigger);

interface AboutProps {
  onNavigate?: (href: string) => void;
}

export default function About({ onNavigate }: AboutProps) {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from(".about-reveal", {
        y: 38,
        opacity: 0,
        stagger: 0.1,
        duration: 0.85,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          start: "top 78%",
          once: true,
        },
      });

      gsap.from(".about-fact-card", {
        y: 26,
        opacity: 0,
        stagger: 0.06,
        duration: 0.72,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".about-facts-grid",
          start: "top 86%",
          once: true,
        },
      });

      gsap.to(".about-parallax-orb", {
        yPercent: -26,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.2,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-labelledby="about-heading"
      className="section-seam relative overflow-hidden bg-base-100 py-28 md:py-36"
    >
      {/* Parallax Atmospheric Crimson Glow */}
      <div
        aria-hidden="true"
        className="about-parallax-orb pointer-events-none absolute -left-32 top-24 h-[420px] w-[420px] rounded-full bg-primary/12 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/2 h-[1px] w-1/3 bg-gradient-to-l from-primary/45 to-transparent"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-12">
        {/* Editorial Chapter Header */}
        <div className="about-reveal mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="badge badge-soft badge-primary rounded-full font-mono-tech text-[10px] tracking-[0.28em] uppercase">
                02 / ABOUT ME
              </span>
              <span className="h-[1px] w-14 bg-gradient-to-r from-primary to-transparent" />
              <span className="font-mono-tech text-[10px] tracking-[0.26em] text-base-content/50 uppercase">
                WHO AM I?
              </span>
            </div>
            <h2
              id="about-heading"
              className="mt-4 font-display text-[clamp(2.35rem,6.4vw,5.25rem)] font-extrabold leading-[0.94] tracking-tighter text-base-content"
            >
              BEYOND THE{" "}
              <span className="ghost-red block sm:inline">ORDINARY</span>
            </h2>
          </div>

          <p className="max-w-xs font-mono-tech text-[11px] leading-relaxed tracking-[0.14em] text-base-content/55 uppercase">
            Perpaduan perspektif pendidikan kewarganegaraan dan semangat eksplorasi teknologi.
          </p>
        </div>

        {/* Asymmetric Dossier Layout */}
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Sticky Holographic 3D Profile Dossier */}
          <div className="about-reveal lg:sticky lg:top-28 lg:col-span-5">
            <ProfileCard
              onConnectClick={() => {
                if (onNavigate) onNavigate("#contact");
                else
                  document
                    .getElementById("contact")
                    ?.scrollIntoView({ behavior: "smooth" });
              }}
            />
          </div>

          {/* Right Narrative + Bento Identity Grid */}
          <div className="flex flex-col gap-8 lg:col-span-7">
            {/* Editorial Narrative Glass Container */}
            <div className="glass-panel relative overflow-hidden rounded-3xl p-7 sm:p-10">
              <span
                aria-hidden="true"
                className="absolute bottom-8 left-0 top-8 w-[2px] bg-gradient-to-b from-transparent via-primary to-transparent shadow-[0_0_16px_#ff003c]"
              />

              <div className="flex flex-col gap-6">
                {ABOUT_PARAGRAPHS.map((paragraph, idx) => (
                  <BlurText
                    key={idx}
                    text={paragraph}
                    delay={16}
                    stepDuration={0.25}
                    className={
                      idx === 0
                        ? "text-xl font-medium leading-[1.62] text-base-content sm:text-2xl"
                        : idx === ABOUT_PARAGRAPHS.length - 1
                          ? "rounded-2xl border border-primary/30 bg-primary/10 px-5 py-4 text-lg font-medium leading-relaxed text-white shadow-[0_0_28px_rgba(255,0,60,0.12)] sm:text-xl"
                          : "text-base font-light leading-[1.82] text-base-content/72 sm:text-lg"
                    }
                  />
                ))}
              </div>
            </div>

            <div className="divider divider-start my-1 font-mono-tech text-[10px] tracking-[0.3em] text-primary uppercase">
              PUBLIC PROFILE MATRIX
            </div>

            {/* Structured Bento Identity Specifications */}
            <div className="about-facts-grid grid grid-cols-1 gap-4 sm:grid-cols-2">
              {PROFILE_FACTS.map((fact) => (
                <div
                  key={fact.label}
                  className="about-fact-card card card-border neon-border-hover group relative overflow-hidden rounded-2xl border-white/[0.08] bg-base-200/85"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-primary to-accent transition-transform duration-500 group-hover:scale-x-100"
                  />
                  <div className="card-body p-5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-tech text-[10px] tracking-[0.26em] text-primary uppercase">
                        {fact.label}
                      </span>
                      <span className="font-mono-tech text-[9px] tracking-[0.2em] text-base-content/35">
                        {fact.code}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm font-medium leading-snug text-base-content sm:text-base">
                      {fact.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
