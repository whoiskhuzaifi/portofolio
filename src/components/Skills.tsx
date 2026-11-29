"use client";

import { useState, type MouseEvent } from "react";
import { motion } from "framer-motion";
import { BookOpen, Cpu, ShieldAlert, Sparkles } from "lucide-react";
import {
  SKILL_PILLARS,
  SKILLS_MARQUEE_ITEMS,
  type SkillPillar,
} from "@/data/portfolio";

function PillarIcon({ iconKey }: { iconKey: SkillPillar["iconKey"] }) {
  switch (iconKey) {
    case "cpu":
      return <Cpu className="h-6 w-6 text-primary" />;
    case "shield":
      return <ShieldAlert className="h-6 w-6 text-primary" />;
    case "book":
      return <BookOpen className="h-6 w-6 text-primary" />;
  }
}

function InteractiveSkillCard({
  pillar,
  index,
}: {
  pillar: SkillPillar;
  index: number;
}) {
  const [tilt, setTilt] = useState({
    rx: 0,
    ry: 0,
    mx: 50,
    my: 50,
    active: false,
  });

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / (rect.width || 1)) * 100;
    const y = ((e.clientY - rect.top) / (rect.height || 1)) * 100;
    const rx = ((y - 50) / 50) * -7.5;
    const ry = ((x - 50) / 50) * 7.5;
    setTilt({ rx, ry, mx: x, my: y, active: true });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, mx: 50, my: 50, active: false });
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 38 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.22 }}
      transition={{
        duration: 0.72,
        delay: index * 0.12,
        ease: [0.22, 1, 0.36, 1],
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      data-cursor="interactive"
      className="card glass-panel group relative flex flex-col justify-between overflow-hidden rounded-3xl border-white/[0.09] p-8 transition-colors duration-300 hover:border-primary/70 sm:p-9"
      style={{
        transform: `perspective(950px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition: tilt.active
          ? "transform 0.1s ease-out, border-color 0.3s ease"
          : "transform 0.52s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.3s ease",
        boxShadow: tilt.active
          ? "0 28px 66px rgba(0, 0, 0, 0.84), 0 0 42px rgba(255, 0, 60, 0.24)"
          : "0 20px 46px rgba(0, 0, 0, 0.58)",
      }}
    >
      {/* Dynamic Cursor-Tracked Neon Wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: tilt.active ? 1 : 0,
          background: `radial-gradient(380px circle at ${tilt.mx}% ${tilt.my}%, rgba(255, 0, 60, 0.2), transparent 65%)`,
        }}
      />

      {/* Top Accent Laser Bar */}
      <span
        aria-hidden="true"
        className="absolute inset-x-8 top-0 h-[2px] origin-center scale-x-0 bg-gradient-to-r from-transparent via-primary to-transparent transition-transform duration-500 group-hover:scale-x-100"
      />

      <div className="relative z-10">
        <div className="flex items-center justify-between">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-primary/40 bg-primary/12 shadow-[0_0_26px_rgba(255,0,60,0.2)] transition-all duration-300 group-hover:scale-110 group-hover:border-primary group-hover:shadow-[0_0_34px_rgba(255,0,60,0.42)]">
            <PillarIcon iconKey={pillar.iconKey} />
          </div>
          <span className="font-display text-3xl font-extrabold text-white/15 transition-colors duration-300 group-hover:text-primary">
            {pillar.number}
          </span>
        </div>

        <p className="mt-7 font-mono-tech text-[10px] tracking-[0.28em] text-primary uppercase">
          {pillar.subtitle}
        </p>

        <h3 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-base-content">
          {pillar.number}. {pillar.title}
        </h3>

        <p className="mt-4 text-sm font-light leading-relaxed text-base-content/72 sm:text-base">
          {pillar.description}
        </p>

        <p className="mt-4 rounded-xl border border-white/[0.06] bg-base-100/60 px-3.5 py-2.5 text-xs leading-relaxed text-base-content/58">
          {pillar.focusNote}
        </p>
      </div>

      {/* Honest Exploration Tags (Zero Fake Skill Percentages) */}
      <div className="relative z-10 mt-7 flex flex-wrap gap-2 border-t border-white/[0.08] pt-6">
        {pillar.tags.map((tag) => (
          <span
            key={tag}
            className="badge badge-outline h-auto rounded-full border-white/14 bg-white/[0.03] px-3 py-1.5 font-mono-tech text-[10px] tracking-[0.12em] text-base-content/65 uppercase transition-colors duration-300 group-hover:border-primary/45 group-hover:text-base-content"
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
  const reversedMarquee = [
    ...[...SKILLS_MARQUEE_ITEMS].reverse(),
    ...[...SKILLS_MARQUEE_ITEMS].reverse(),
  ];

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="section-seam relative overflow-hidden bg-base-200/75 py-28 md:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-1/4 h-[420px] w-[420px] rounded-full bg-primary/10 blur-[150px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-12">
        {/* Header */}
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="badge badge-soft badge-primary rounded-full font-mono-tech text-[10px] tracking-[0.28em] uppercase">
                05 / SKILLS &amp; INTERESTS
              </span>
              <span className="h-[1px] w-14 bg-gradient-to-r from-primary to-transparent" />
            </div>
            <h2
              id="skills-heading"
              className="mt-4 font-display text-[clamp(2.25rem,6vw,5rem)] font-extrabold leading-[0.95] tracking-tighter text-base-content"
            >
              WHAT I&apos;M{" "}
              <span className="ghost-red block sm:inline">EXPLORING</span>
            </h2>
          </div>

          <div className="inline-flex items-center gap-2.5 rounded-full border border-primary/30 bg-base-100/80 px-4 py-2 font-mono-tech text-[10px] tracking-[0.24em] text-base-content/75 uppercase backdrop-blur-xl">
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            <span>LEARNING &amp; GROWING EVERY DAY</span>
          </div>
        </div>
      </div>

      {/* Dual-Direction Kinetic Marquee Band */}
      <div
        aria-hidden="true"
        className="my-10 space-y-3 border-y border-primary/25 bg-[#0c0508]/80 py-5"
      >
        <div className="marquee-viewport">
          <div className="marquee-track items-center gap-10">
            {repeatedMarquee.map((label, idx) => (
              <div key={`fwd-${idx}`} className="flex items-center gap-10">
                <span className="font-display text-lg font-bold tracking-[0.22em] text-base-content/85 uppercase sm:text-xl">
                  {label}
                </span>
                <span className="h-2 w-2 rotate-45 bg-primary shadow-[0_0_14px_#ff003c]" />
              </div>
            ))}
          </div>
        </div>

        <div className="marquee-viewport opacity-55">
          <div className="marquee-track-reverse items-center gap-10">
            {reversedMarquee.map((label, idx) => (
              <div key={`rev-${idx}`} className="flex items-center gap-10">
                <span className="ghost font-serif text-lg tracking-[0.18em] uppercase sm:text-xl">
                  {label}
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-primary/70" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Interactive 3D Bento Pillars */}
      <div className="relative z-10 mx-auto mt-14 max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {SKILL_PILLARS.map((pillar, index) => (
            <InteractiveSkillCard
              key={pillar.number}
              pillar={pillar}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
