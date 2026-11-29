"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Bot, CheckCircle2, Code2, Layers, Terminal } from "lucide-react";
import { DEV_PROCESS_STEPS, TECH_STACK_JOURNAL } from "@/data/portfolio";

export default function DevJournal() {
  const [selectedTechIdx, setSelectedTechIdx] = useState(0);
  const selectedTech = TECH_STACK_JOURNAL[selectedTechIdx];

  return (
    <section
      id="dev-journal"
      aria-labelledby="dev-journal-heading"
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#070707] py-28 md:py-36"
    >
      {/* Subtle Crimson Radial Backlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/4 h-[480px] w-[480px] rounded-full bg-[#FF2020]/[0.09] blur-[150px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-12">
        {/* Section Header */}
        <div className="mb-14 max-w-4xl">
          <div className="flex items-center gap-3">
            <span className="font-mono-tech text-xs tracking-[0.34em] text-[#FF3333] uppercase">
              07 / WEBSITE DEVELOPMENT — BUILT WITH AI
            </span>
            <span className="h-[1px] w-16 bg-gradient-to-r from-[#FF2020] to-transparent" />
          </div>

          <h2
            id="dev-journal-heading"
            className="mt-4 font-display text-[clamp(2.1rem,5.5vw,4.6rem)] font-extrabold leading-[0.96] tracking-tighter text-[#F5F5F5]"
          >
            CREATED WITH{" "}
            <span className="ghost-red block sm:inline">
              ARTIFICIAL INTELLIGENCE
            </span>
          </h2>

          {/* Core Attribution Statement */}
          <div className="mt-8 inline-flex flex-wrap items-center gap-3 rounded-2xl border border-[#FF2020]/40 bg-[#140505]/80 px-5 py-4 shadow-[0_0_32px_rgba(255,32,32,0.12)]">
            <Bot className="h-5 w-5 shrink-0 text-[#FF3333]" />
            <p className="text-sm sm:text-base font-medium text-[#F5F5F5]">
              Website portfolio ini dikembangkan dengan bantuan AI Agent Antigravity.
            </p>
          </div>
        </div>

        {/* Interactive Developer Journal Split Layout */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Panel: Verified Tech Stack Architecture */}
          <div className="glass-panel rounded-3xl p-7 sm:p-9 lg:col-span-7">
            <div className="flex items-center justify-between border-b border-white/10 pb-5">
              <div className="flex items-center gap-3">
                <Layers className="h-4 w-4 text-[#FF3333]" />
                <h3 className="font-mono-tech text-xs font-semibold tracking-[0.26em] text-[#F5F5F5] uppercase">
                  VERIFIED TECH STACK ({TECH_STACK_JOURNAL.length})
                </h3>
              </div>
              <span className="font-mono-tech text-[10px] tracking-[0.2em] text-[#888888] uppercase">
                PACKAGE.JSON VERIFIED
              </span>
            </div>

            {/* Interactive Tech Selector Grid */}
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {TECH_STACK_JOURNAL.map((tech, idx) => {
                const active = idx === selectedTechIdx;
                return (
                  <button
                    key={tech.name}
                    type="button"
                    onClick={() => setSelectedTechIdx(idx)}
                    data-cursor="interactive"
                    className={`group rounded-2xl border p-4 text-left transition-all duration-300 ${
                      active
                        ? "border-[#FF3333] bg-[#FF2020]/12 shadow-[0_0_24px_rgba(255,32,32,0.2)]"
                        : "border-white/[0.07] bg-[#0B0B0B]/90 hover:border-[#FF2020]/40"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-sm font-bold tracking-wide text-[#F5F5F5]">
                        {tech.name}
                      </span>
                      <span
                        className={`font-mono-tech text-[9px] tracking-[0.2em] uppercase ${
                          active ? "text-[#FF3333]" : "text-[#888888]"
                        }`}
                      >
                        {tech.category}
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[#F5F5F5]/65">
                      {tech.description}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Active Tech Deep-Dive Terminal Strip */}
            <motion.div
              key={selectedTech.name}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="mt-6 rounded-2xl border border-[#FF2020]/30 bg-black/75 p-5"
            >
              <div className="flex items-center gap-2 font-mono-tech text-[10px] tracking-[0.26em] text-[#FF3333] uppercase">
                <Code2 className="h-3.5 w-3.5" />
                <span>ACTIVE MODULE // {selectedTech.name}</span>
              </div>
              <p className="mt-2 text-sm text-[#F5F5F5]/85">
                {selectedTech.description}
              </p>
              <p className="mt-1.5 font-mono-tech text-xs text-[#888888]">
                Role: {selectedTech.role}
              </p>
            </motion.div>
          </div>

          {/* Right Panel: 9-Step Interactive Development Process Log */}
          <div className="glass-panel rounded-3xl p-7 sm:p-9 lg:col-span-5">
            <div className="flex items-center justify-between border-b border-white/10 pb-5">
              <div className="flex items-center gap-3">
                <Terminal className="h-4 w-4 text-[#FF3333]" />
                <h3 className="font-mono-tech text-xs font-semibold tracking-[0.26em] text-[#F5F5F5] uppercase">
                  DEVELOPMENT LOG
                </h3>
              </div>
              <span className="font-mono-tech text-[10px] tracking-[0.2em] text-[#FF3333] uppercase">
                9 PHASES
              </span>
            </div>

            <ol className="relative mt-6 space-y-3.5">
              {DEV_PROCESS_STEPS.map((item, idx) => (
                <motion.li
                  key={item.step}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.05 }}
                  className="group flex items-start gap-4 rounded-xl border border-white/[0.06] bg-[#0B0B0B]/80 p-3.5 transition-all duration-300 hover:border-[#FF2020]/45 hover:bg-[#140707]/60"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#FF2020]/40 bg-[#FF2020]/10 font-mono-tech text-[11px] font-bold text-[#FF3333]">
                    {item.step}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-tech text-[9px] tracking-[0.26em] text-[#888888] uppercase">
                        {item.phase}
                      </span>
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#FF3333]/75 transition-colors group-hover:text-[#FF3333]" />
                    </div>
                    <p className="mt-1 text-sm font-medium text-[#F5F5F5]/90">
                      {item.title}
                    </p>
                  </div>
                </motion.li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
