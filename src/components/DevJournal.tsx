"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Bot, CheckCircle2, Layers, Terminal } from "lucide-react";
import {
  DEV_PROCESS_STEPS,
  TECH_STACK_JOURNAL,
  type TechGroup,
} from "@/data/portfolio";
import LiquidGlassCard from "./LiquidGlassCard";

type StackFilter = "ALL" | TechGroup;

const STACK_GROUPS: StackFilter[] = [
  "ALL",
  "CORE",
  "STYLING",
  "MOTION & 3D",
  "PLATFORM",
];

export default function DevJournal() {
  const [groupFilter, setGroupFilter] = useState<StackFilter>("ALL");
  const [selectedName, setSelectedName] = useState(TECH_STACK_JOURNAL[0].name);

  const visibleStack = useMemo(() => {
    if (groupFilter === "ALL") return TECH_STACK_JOURNAL;
    return TECH_STACK_JOURNAL.filter((t) => t.group === groupFilter);
  }, [groupFilter]);

  const selectedTech =
    visibleStack.find((t) => t.name === selectedName) ??
    visibleStack[0] ??
    TECH_STACK_JOURNAL[0];

  return (
    <section
      id="dev-journal"
      aria-labelledby="dev-journal-heading"
      className="section-seam relative overflow-hidden bg-[#050814]/55 py-28 md:py-36"
    >
      {/* Ambient Aurora Volumetric Backlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/4 h-[500px] w-[500px] rounded-full bg-[#2563eb]/15 blur-[160px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-12 h-[380px] w-[380px] rounded-full bg-[#06b6d4]/12 blur-[145px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-12">
        {/* Header */}
        <div className="mb-14 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3">
              <span className="badge badge-soft badge-info rounded-full border border-[#38bdf8]/35 font-mono-tech text-[10px] tracking-[0.28em] uppercase">
                07 / TECH STACK — BUILT WITH AI
              </span>
              <span className="h-[1px] w-14 bg-gradient-to-r from-[#38bdf8] to-transparent" />
            </div>

            <h2
              id="dev-journal-heading"
              className="text-balance-heading mt-4 font-display text-[clamp(2.1rem,5.5vw,4.65rem)] font-extrabold leading-[0.96] tracking-tighter text-[#f8fafc]"
            >
              CREATED WITH{" "}
              <span className="ghost-aurora block sm:inline">
                ARTIFICIAL INTELLIGENCE
              </span>
            </h2>

            {/* Core Attribution Statement in Liquid Glass */}
            <div className="liquid-glass-elevated mt-7 inline-flex flex-wrap items-center gap-3 rounded-2xl px-5 py-4">
              <Bot
                className="h-5 w-5 shrink-0 text-[#38bdf8]"
                aria-hidden="true"
              />
              <p className="text-sm font-medium text-[#f8fafc] sm:text-base">
                Website portfolio ini dikembangkan dengan bantuan AI Agent
                Antigravity.
              </p>
            </div>
          </div>

          {/* Liquid Glass Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter kategori tech stack"
            className="liquid-glass-pill flex flex-wrap items-center gap-1 rounded-2xl p-1.5"
          >
            {STACK_GROUPS.map((group) => {
              const isActive = groupFilter === group;
              return (
                <button
                  key={group}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setGroupFilter(group);
                    const first =
                      group === "ALL"
                        ? TECH_STACK_JOURNAL[0]
                        : TECH_STACK_JOURNAL.find(
                            (item) => item.group === group
                          );
                    if (first) setSelectedName(first.name);
                  }}
                  className={`relative min-h-9 rounded-xl px-3.5 py-1.5 font-mono-tech text-[10px] tracking-[0.16em] uppercase transition-colors ${
                    isActive
                      ? "text-[#f8fafc]"
                      : "text-[#94a3b8] hover:text-[#f8fafc]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="stack-filter-pill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                      className="absolute inset-0 -z-10 rounded-xl border border-[#38bdf8]/55 bg-gradient-to-r from-[#2563eb]/85 to-[#06b6d4]/75 shadow-[0_0_18px_rgba(56,189,248,0.4)]"
                    />
                  )}
                  {group}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Split Matrix + Engineering Log */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Panel: Verified Tech Stack Matrix + Live Code Inspector */}
          <LiquidGlassCard
            spotlightSize={560}
            className="flex flex-col justify-between rounded-3xl p-7 sm:p-9 lg:col-span-7"
          >
            <div className="relative z-10">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-sky-200/12 pb-5">
                <div className="flex items-center gap-3">
                  <Layers
                    className="h-4 w-4 text-[#38bdf8]"
                    aria-hidden="true"
                  />
                  <h3 className="font-mono-tech text-xs font-semibold tracking-[0.26em] text-[#f8fafc] uppercase">
                    VERIFIED TECH STACK ({TECH_STACK_JOURNAL.length})
                  </h3>
                </div>
                <span className="badge badge-outline rounded-full border-[#38bdf8]/40 font-mono-tech text-[9px] tracking-[0.2em] text-[#38bdf8] uppercase">
                  PACKAGE.JSON VERIFIED
                </span>
              </div>

              {/* Interactive Tech Grid */}
              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {visibleStack.map((tech) => {
                  const active = tech.name === selectedTech.name;
                  return (
                    <button
                      key={tech.name}
                      type="button"
                      onClick={() => setSelectedName(tech.name)}
                      data-cursor="interactive"
                      className={`group rounded-2xl border p-4 text-left transition-all duration-300 ${
                        active
                          ? "border-[#38bdf8]/70 bg-gradient-to-br from-[#2563eb]/25 via-[#0b1634]/85 to-[#06b6d4]/15 shadow-[inset_0_1px_0_rgba(248,250,252,0.24),0_0_28px_rgba(37,99,235,0.28)]"
                          : "border-sky-200/10 bg-[#02040a]/65 hover:border-[#38bdf8]/45 hover:bg-[#081229]/80"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display text-sm font-extrabold tracking-wide text-[#f8fafc]">
                          {tech.name}
                        </span>
                        <span
                          className={`badge badge-xs font-mono-tech text-[9px] tracking-[0.16em] uppercase ${
                            active
                              ? "badge-info"
                              : "badge-ghost text-[#94a3b8]"
                          }`}
                        >
                          {tech.category}
                        </span>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-[#94a3b8] group-hover:text-[#cbd5e1]">
                        {tech.description}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Live DaisyUI Mockup Code Inspector */}
            <motion.div
              key={selectedTech.name}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="mockup-code relative z-10 mt-7 border border-[#38bdf8]/35 bg-[#02050d]/95 text-xs shadow-[0_0_32px_rgba(37,99,235,0.18)]"
            >
              <pre data-prefix="$" className="text-[#38bdf8]">
                <code>{selectedTech.command}</code>
              </pre>
              <pre data-prefix=">" className="text-[#e2e8f0]">
                <code>
                  module: {selectedTech.name} ({selectedTech.category})
                </code>
              </pre>
              <pre data-prefix="✓" className="text-[#10b981]">
                <code>role: {selectedTech.role}</code>
              </pre>
            </motion.div>
          </LiquidGlassCard>

          {/* Right Panel: 9-Phase Engineering Workflow */}
          <LiquidGlassCard
            spotlightSize={460}
            className="rounded-3xl p-7 sm:p-9 lg:col-span-5"
          >
            <div className="relative z-10 flex items-center justify-between border-b border-sky-200/12 pb-5">
              <div className="flex items-center gap-3">
                <Terminal
                  className="h-4 w-4 text-[#38bdf8]"
                  aria-hidden="true"
                />
                <h3 className="font-mono-tech text-xs font-semibold tracking-[0.26em] text-[#f8fafc] uppercase">
                  DEVELOPMENT LOG
                </h3>
              </div>
              <span className="badge badge-soft badge-info badge-xs font-mono-tech tracking-[0.2em] uppercase">
                9 PHASES
              </span>
            </div>

            <ol className="steps steps-vertical relative z-10 mt-5 w-full">
              {DEV_PROCESS_STEPS.map((item, idx) => (
                <motion.li
                  key={item.step}
                  data-content={item.step}
                  initial={{ opacity: 0, x: -14 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.42, delay: idx * 0.04 }}
                  className="step step-primary min-h-0! py-1.5! text-left"
                >
                  <div className="group ml-2 flex w-full items-center justify-between gap-3 rounded-xl border border-sky-200/10 bg-[#02040a]/70 px-4 py-3 text-left transition-all duration-300 hover:border-[#38bdf8]/50 hover:bg-[#0b1736]/80">
                    <div className="min-w-0">
                      <span className="font-mono-tech text-[9px] tracking-[0.26em] text-[#38bdf8] uppercase">
                        {item.phase}
                      </span>
                      <p className="mt-0.5 text-sm font-medium text-[#e2e8f0]">
                        {item.title}
                      </p>
                    </div>
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-[#38bdf8]/70 transition-colors group-hover:text-[#38bdf8]"
                      aria-hidden="true"
                    />
                  </div>
                </motion.li>
              ))}
            </ol>
          </LiquidGlassCard>
        </div>
      </div>
    </section>
  );
}
