"use client";

import { useState, type MouseEvent } from "react";
import { motion } from "framer-motion";
import { BookOpen, Cpu, ShieldAlert, Sparkles } from "lucide-react";
import { SKILL_PILLARS, SKILLS_MARQUEE_ITEMS, type SkillPillar } from "@/data/portfolio";

function PillarIcon({ iconKey }: { iconKey: SkillPillar["iconKey"] }) {
  switch (iconKey) {
    case "cpu":
      return <Cpu className="h-6 w-6 text-[#FF3333]" />;
    case "shield":
      return <ShieldAlert className="h-6 w-6 text-[#FF3333]" />;
    case "book":
      return <BookOpen className="h-6 w-6 text-[#FF3333]" />;
  }
}

function InteractiveSkillCard({ pillar, index }: { pillar: SkillPillar; index: number }) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, mx: 50, my: 50, active: false });

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / (rect.width || 1)) * 100;
    const y = ((e.clientY - rect.top) / (rect.height || 1)) * 100;
    const rx = ((y - 50) / 50) * -7;
    const ry = ((x - 50) / 50) * 7;
    setTilt({ rx, ry, mx: x, my: y, active: true });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, mx: 50, my: 50, active: false });
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.75, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      data-cursor="interactive"
      className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/[0.09] bg-[#0B0B0B] p-8 sm:p-9 transition-colors duration-300 hover:border-[#FF2020]/70"
      style={{
        transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition: tilt.active
          ? "transform 0.1s ease-out, border-color 0.3s ease"
          : "transform 0.5s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.3s ease",
        boxShadow: tilt.active
          ? "0 24px 60px rgba(0, 0, 0, 0.8), 0 0 36px rgba(255, 32, 32, 0.2)"
          : "0 18px 40px rgba(0, 0, 0, 0.55)",
      }}
    >
      {/* Dynamic Neon Spotlight Border Wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: tilt.active ? 1 : 0,
          background: `radial-gradient(360px circle at ${tilt.mx}% ${tilt.my}%, rgba(255, 32, 32, 0.18), transparent 65%)`,
        }}
      />

      <div className="relative z-10">
        <div className="flex items-center justify-between">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#FF2020]/35 bg-[#FF2020]/10 shadow-[0_0_24px_rgba(255,32,32,0.18)] transition-transform duration-300 group-hover:scale-110 group-hover:border-[#FF3333]">
            <PillarIcon iconKey={pillar.iconKey} />
          </div>
          <span className="font-mono-tech text-2xl font-bold text-white/15 transition-colors duration-300 group-hover:text-[#FF3333]">
            {pillar.number}
          </span>
        </div>

        <h3 className="mt-8 font-display text-2xl font-extrabold tracking-tight text-[#F5F5F5]">
          {pillar.number}. {pillar.title}
        </h3>

        <p className="mt-4 text-sm sm:text-base font-light leading-relaxed text-[#F5F5F5]/65">
          {pillar.description}
        </p>
      </div>

      {/* Honest Interest Tags (Zero Fake Percentages) */}
      <div className="relative z-10 mt-8 flex flex-wrap gap-2 border-t border-white/[0.08] pt-6">
        {pillar.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-white/12 bg-white/[0.03] px-3 py-1 font-mono-tech text-[10px] tracking-[0.14em] text-[#888888] uppercase transition-colors duration-300 group-hover:border-[#FF2020]/40 group-hover:text-[#F5F5F5]/90"
          >
            {tag}
          </span>
        ))}
      </div>
    </motion.article>
  );
}

export default function Skills() {
  const repeatedMarquee = [...SKILLS_MARQUEE_ITEMS, ...SKILLS_MARQUEE_ITEMS];

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#070707] py-28 md:py-36"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-12">
        {/* Header */}
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="font-mono-tech text-xs tracking-[0.34em] text-[#FF3333] uppercase">
                05 / SKILLS &amp; INTERESTS
              </span>
              <span className="h-[1px] w-16 bg-gradient-to-r from-[#FF2020] to-transparent" />
            </div>
            <h2
              id="skills-heading"
              className="mt-4 font-display text-[clamp(2.25rem,6vw,5rem)] font-extrabold leading-[0.95] tracking-tighter text-[#F5F5F5]"
            >
              WHAT I&apos;M{" "}
              <span className="ghost-red block sm:inline">EXPLORING</span>
            </h2>
          </div>

          <div className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-[#0D0D0D] px-4 py-2 font-mono-tech text-[10px] tracking-[0.24em] text-[#888888] uppercase">
            <Sparkles className="h-3.5 w-3.5 text-[#FF3333]" />
            <span>LEARNING &amp; GROWING EVERY DAY</span>
          </div>
        </div>
      </div>

      {/* Infinite Cinematic Marquee */}
      <div
        aria-hidden="true"
        className="marquee-viewport my-10 border-y border-[#FF2020]/20 bg-[#0A0505]/70 py-5"
      >
        <div className="marquee-track items-center gap-10">
          {repeatedMarquee.map((label, idx) => (
            <div key={idx} className="flex items-center gap-10">
              <span className="font-display text-lg sm:text-xl font-bold tracking-[0.22em] text-[#F5F5F5]/75 uppercase">
                {label}
              </span>
              <span className="h-2 w-2 rotate-45 bg-[#FF2020] shadow-[0_0_12px_#FF3333]" />
            </div>
          ))}
        </div>
      </div>

      {/* Interactive 3D Skill Pillars */}
      <div className="relative z-10 mx-auto mt-14 max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {SKILL_PILLARS.map((pillar, index) => (
            <InteractiveSkillCard key={pillar.number} pillar={pillar} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
