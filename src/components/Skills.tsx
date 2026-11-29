"use client";

import { motion } from "framer-motion";
import { BookOpen, Cpu, ShieldAlert, Sparkles } from "lucide-react";
import {
  SKILL_PILLARS,
  SKILLS_MARQUEE_ITEMS,
  type SkillPillar,
} from "@/data/portfolio";
import LiquidGlassCard from "./LiquidGlassCard";

function PillarIcon({ iconKey }: { iconKey: SkillPillar["iconKey"] }) {
  switch (iconKey) {
    case "cpu":
      return <Cpu className="h-6 w-6 text-[#38bdf8]" aria-hidden="true" />;
    case "shield":
      return (
        <ShieldAlert className="h-6 w-6 text-[#38bdf8]" aria-hidden="true" />
      );
    case "book":
      return <BookOpen className="h-6 w-6 text-[#38bdf8]" aria-hidden="true" />;
  }
}

function InteractiveSkillCard({
  pillar,
  index,
}: {
  pillar: SkillPillar;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.22 }}
      transition={{
        duration: 0.72,
        delay: index * 0.1,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="h-full"
    >
      <LiquidGlassCard
        tilt
        maxTilt={6}
        spotlightSize={400}
        data-cursor="interactive"
        className="aurora-border-hover flex h-full flex-col justify-between rounded-3xl p-8 sm:p-9"
      >
        {/* Top Accent Specular Bar */}
        <span
          aria-hidden="true"
          className="absolute inset-x-8 top-0 z-10 h-[2px] origin-center scale-x-0 bg-gradient-to-r from-transparent via-[#38bdf8] to-transparent transition-transform duration-500 group-hover:scale-x-100"
        />

        <article className="relative z-10 flex h-full flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <div className="liquid-glass-pill flex h-14 w-14 items-center justify-center rounded-2xl border-[#38bdf8]/35 transition-all duration-300 group-hover:scale-110 group-hover:border-[#38bdf8]/75 group-hover:shadow-[0_0_32px_rgba(56,189,248,0.4)]">
                <PillarIcon iconKey={pillar.iconKey} />
              </div>
              <span className="font-display text-3xl font-extrabold text-sky-100/15 transition-colors duration-300 group-hover:text-[#38bdf8]">
                {pillar.number}
              </span>
            </div>

            <p className="mt-7 font-mono-tech text-[10px] tracking-[0.28em] text-[#38bdf8] uppercase">
              {pillar.subtitle}
            </p>

            <h3 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#f8fafc]">
              {pillar.number}. {pillar.title}
            </h3>

            <p className="mt-4 text-sm font-normal leading-relaxed text-[#cbd5e1] sm:text-base">
              {pillar.description}
            </p>

            <p className="mt-4 rounded-xl border border-sky-200/10 bg-[#02040a]/60 px-3.5 py-2.5 text-xs leading-relaxed text-[#94a3b8]">
              {pillar.focusNote}
            </p>
          </div>

          {/* Honest Exploration Tags (Zero Fake Skill Percentages) */}
          <div className="mt-7 flex flex-wrap gap-2 border-t border-sky-200/10 pt-6">
            {pillar.tags.map((tag) => (
              <span
                key={tag}
                className="badge badge-outline h-auto rounded-full border-sky-200/18 bg-sky-400/[0.04] px-3 py-1.5 font-mono-tech text-[10px] tracking-[0.12em] text-[#cbd5e1] uppercase transition-colors duration-300 group-hover:border-[#38bdf8]/50 group-hover:text-[#f8fafc]"
              >
                {tag}
              </span>
            ))}
          </div>
        </article>
      </LiquidGlassCard>
    </motion.div>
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
      className="section-seam relative overflow-hidden bg-[#050814]/55 py-28 md:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-1/4 h-[440px] w-[440px] rounded-full bg-[#2563eb]/14 blur-[155px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-12 h-[360px] w-[360px] rounded-full bg-[#06b6d4]/12 blur-[145px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-12">
        {/* Header */}
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="badge badge-soft badge-info rounded-full border border-[#38bdf8]/35 font-mono-tech text-[10px] tracking-[0.28em] uppercase">
                05 / SKILLS &amp; INTERESTS
              </span>
              <span className="h-[1px] w-14 bg-gradient-to-r from-[#38bdf8] to-transparent" />
            </div>
            <h2
              id="skills-heading"
              className="text-balance-heading mt-4 font-display text-[clamp(2.25rem,6vw,5rem)] font-extrabold leading-[0.95] tracking-tighter text-[#f8fafc]"
            >
              WHAT I&apos;M{" "}
              <span className="ghost-aurora block sm:inline">EXPLORING</span>
            </h2>
          </div>

          <div className="liquid-glass-pill inline-flex items-center gap-2.5 rounded-full px-4 py-2 font-mono-tech text-[10px] tracking-[0.24em] text-[#cbd5e1] uppercase">
            <Sparkles
              className="h-3.5 w-3.5 text-[#38bdf8]"
              aria-hidden="true"
            />
            <span>LEARNING &amp; GROWING EVERY DAY</span>
          </div>
        </div>
      </div>

      {/* Dual-Direction Kinetic Marquee Band in OLED Midnight Glass */}
      <div
        aria-hidden="true"
        className="my-10 space-y-3 border-y border-sky-300/18 bg-[#030816]/75 py-5 backdrop-blur-md"
      >
        <div className="marquee-viewport">
          <div className="marquee-track items-center gap-10">
            {repeatedMarquee.map((label, idx) => (
              <div key={`fwd-${idx}`} className="flex items-center gap-10">
                <span className="font-display text-lg font-bold tracking-[0.22em] text-[#e2e8f0] uppercase sm:text-xl">
                  {label}
                </span>
                <span className="h-2 w-2 rotate-45 bg-[#38bdf8] shadow-[0_0_14px_rgba(56,189,248,0.85)]" />
              </div>
            ))}
          </div>
        </div>

        <div className="marquee-viewport opacity-60">
          <div className="marquee-track-reverse items-center gap-10">
            {reversedMarquee.map((label, idx) => (
              <div key={`rev-${idx}`} className="flex items-center gap-10">
                <span className="ghost font-serif text-lg tracking-[0.18em] uppercase sm:text-xl">
                  {label}
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#3b82f6]/80" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Interactive 3D Liquid Glass Bento Pillars */}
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
