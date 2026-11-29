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
        y: 40,
        opacity: 0,
        stagger: 0.1,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          start: "top 78%",
          once: true,
        },
      });

      gsap.from(".about-fact-card", {
        y: 24,
        opacity: 0,
        stagger: 0.06,
        duration: 0.7,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".about-facts-grid",
          start: "top 85%",
          once: true,
        },
      });

      gsap.to(".about-parallax-orb", {
        yPercent: -24,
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
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#050505] py-28 md:py-36"
    >
      {/* Parallax Red Decorative Glow */}
      <div
        aria-hidden="true"
        className="about-parallax-orb pointer-events-none absolute -left-32 top-24 h-96 w-96 rounded-full bg-[#FF2020]/10 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/2 h-[1px] w-1/3 bg-gradient-to-l from-[#FF2020]/40 to-transparent"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-12">
        {/* Section Header */}
        <div className="about-reveal mb-16 flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <span className="font-mono-tech text-xs tracking-[0.34em] text-[#FF3333] uppercase">
              02 / ABOUT ME — WHO AM I?
            </span>
            <span className="h-[1px] w-16 bg-gradient-to-r from-[#FF2020] to-transparent" />
          </div>
          <h2
            id="about-heading"
            className="font-display text-[clamp(2.35rem,6.5vw,5.25rem)] font-extrabold leading-[0.94] tracking-tighter text-[#F5F5F5]"
          >
            BEYOND THE{" "}
            <span className="ghost-red block sm:inline">ORDINARY</span>
          </h2>
        </div>

        {/* Split Cinematic Editorial Layout */}
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Holographic Card */}
          <div className="about-reveal lg:sticky lg:top-28 lg:col-span-5">
            <ProfileCard
              onConnectClick={() => {
                if (onNavigate) onNavigate("#contact");
                else document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
              }}
            />
          </div>

          {/* Right Narrative + Structured Public Profile */}
          <div className="flex flex-col gap-10 lg:col-span-7">
            {/* Editorial Story Paragraphs */}
            <div className="flex flex-col gap-6">
              {ABOUT_PARAGRAPHS.map((paragraph, idx) => (
                <BlurText
                  key={idx}
                  text={paragraph}
                  delay={18}
                  stepDuration={0.26}
                  className={
                    idx === 0
                      ? "text-xl sm:text-2xl font-medium leading-[1.6] text-[#F5F5F5]/90"
                      : idx === ABOUT_PARAGRAPHS.length - 1
                        ? "border-l-2 border-[#FF2020] pl-5 text-lg sm:text-xl font-medium leading-relaxed text-[#F5F5F5]"
                        : "text-base sm:text-lg font-light leading-[1.8] text-[#F5F5F5]/65"
                  }
                />
              ))}
            </div>

            {/* Structured Identity Specifications */}
            <div className="about-facts-grid grid grid-cols-1 gap-3.5 pt-4 sm:grid-cols-2">
              {PROFILE_FACTS.map((fact) => (
                <div
                  key={fact.label}
                  className="about-fact-card group rounded-2xl border border-white/[0.08] bg-[#0D0D0D]/80 p-5 transition-all duration-300 hover:border-[#FF2020]/50 hover:bg-[#140707]/60"
                >
                  <p className="font-mono-tech text-[10px] tracking-[0.28em] text-[#FF3333] uppercase">
                    {fact.label}
                  </p>
                  <p className="mt-2 text-sm sm:text-base font-medium leading-snug text-[#F5F5F5]">
                    {fact.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
