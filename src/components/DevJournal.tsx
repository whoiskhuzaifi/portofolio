"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Bot, CheckCircle2, Layers, Terminal } from "lucide-react";
import {
  DEV_PROCESS_STEPS,
  TECH_STACK_JOURNAL,
  type TechGroup,
} from "@/data/portfolio";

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
      className="section-seam relative overflow-hidden bg-base-200/75 py-28 md:py-36"
    >
      {/* Ambient Crimson Volumetric Backlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/4 h-[500px] w-[500px] rounded-full bg-primary/11 blur-[155px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-12">
        {/* Header */}
        <div className="mb-14 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3">
              <span className="badge badge-soft badge-primary rounded-full font-mono-tech text-[10px] tracking-[0.28em] uppercase">
                07 / TECH STACK — BUILT WITH AI
              </span>
              <span className="h-[1px] w-14 bg-gradient-to-r from-primary to-transparent" />
            </div>

            <h2
              id="dev-journal-heading"
              className="mt-4 font-display text-[clamp(2.1rem,5.5vw,4.65rem)] font-extrabold leading-[0.96] tracking-tighter text-base-content"
            >
              CREATED WITH{" "}
              <span className="ghost-red block sm:inline">
                ARTIFICIAL INTELLIGENCE
              </span>
            </h2>

            {/* Core Attribution Statement */}
            <div className="mt-7 inline-flex flex-wrap items-center gap-3 rounded-2xl border border-primary/40 bg-[#19050d]/85 px-5 py-4 shadow-[0_0_34px_rgba(255,0,60,0.14)] backdrop-blur-xl">
              <Bot className="h-5 w-5 shrink-0 text-primary" />
              <p className="text-sm font-medium text-base-content sm:text-base">
                Website portfolio ini dikembangkan dengan bantuan AI Agent
                Antigravity.
              </p>
            </div>
          </div>

          {/* DaisyUI Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter kategori tech stack"
            className="tabs tabs-box flex-wrap rounded-2xl border border-white/10 bg-base-100/85 p-1.5"
          >
            {STACK_GROUPS.map((group) => (
              <button
                key={group}
                type="button"
                role="tab"
                aria-selected={groupFilter === group}
                onClick={() => {
                  setGroupFilter(group);
                  const first =
                    group === "ALL"
                      ? TECH_STACK_JOURNAL[0]
                      : TECH_STACK_JOURNAL.find((item) => item.group === group);
                  if (first) setSelectedName(first.name);
                }}
                className={`tab rounded-xl px-3.5 font-mono-tech text-[10px] tracking-[0.16em] uppercase transition-all ${
                  groupFilter === group
                    ? "tab-active bg-primary! text-primary-content! shadow-[0_0_18px_rgba(255,0,60,0.45)]"
                    : "text-base-content/60 hover:text-base-content"
                }`}
              >
                {group}
              </button>
            ))}
          </div>
        </div>

        {/* Interactive Split Matrix + Engineering Log */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Panel: Verified Tech Stack Matrix + Live DaisyUI Code Mockup */}
          <div className="glass-panel flex flex-col justify-between rounded-3xl p-7 sm:p-9 lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-5">
                <div className="flex items-center gap-3">
                  <Layers className="h-4 w-4 text-primary" />
                  <h3 className="font-mono-tech text-xs font-semibold tracking-[0.26em] text-base-content uppercase">
                    VERIFIED TECH STACK ({TECH_STACK_JOURNAL.length})
                  </h3>
                </div>
                <span className="badge badge-outline rounded-full border-primary/35 font-mono-tech text-[9px] tracking-[0.2em] text-primary uppercase">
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
                          ? "border-primary bg-primary/14 shadow-[0_0_28px_rgba(255,0,60,0.22)]"
                          : "border-white/[0.08] bg-base-100/80 hover:border-primary/45 hover:bg-base-100"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display text-sm font-extrabold tracking-wide text-base-content">
                          {tech.name}
                        </span>
                        <span
                          className={`badge badge-xs font-mono-tech text-[9px] tracking-[0.16em] uppercase ${
                            active
                              ? "badge-primary"
                              : "badge-ghost text-base-content/55"
                          }`}
                        >
                          {tech.category}
                        </span>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-base-content/68">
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
              className="mockup-code mt-7 border border-primary/35 bg-[#070508] text-xs shadow-[0_0_32px_rgba(255,0,60,0.12)]"
            >
              <pre data-prefix="$" className="text-primary">
                <code>{selectedTech.command}</code>
              </pre>
              <pre data-prefix=">" className="text-base-content/85">
                <code>module: {selectedTech.name} ({selectedTech.category})</code>
              </pre>
              <pre data-prefix="✓" className="text-success">
                <code>role: {selectedTech.role}</code>
              </pre>
            </motion.div>
          </div>

          {/* Right Panel: 9-Phase Engineering Workflow (DaisyUI Steps + Interactive Cards) */}
          <div className="glass-panel rounded-3xl p-7 sm:p-9 lg:col-span-5">
            <div className="flex items-center justify-between border-b border-white/10 pb-5">
              <div className="flex items-center gap-3">
                <Terminal className="h-4 w-4 text-primary" />
                <h3 className="font-mono-tech text-xs font-semibold tracking-[0.26em] text-base-content uppercase">
                  DEVELOPMENT LOG
                </h3>
              </div>
              <span className="badge badge-soft badge-primary badge-xs font-mono-tech tracking-[0.2em] uppercase">
                9 PHASES
              </span>
            </div>

            <ol className="steps steps-vertical mt-5 w-full">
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
                  <div className="group ml-2 flex w-full items-center justify-between gap-3 rounded-xl border border-white/[0.07] bg-base-100/75 px-4 py-3 text-left transition-all duration-300 hover:border-primary/50 hover:bg-[#19060d]/70">
                    <div className="min-w-0">
                      <span className="font-mono-tech text-[9px] tracking-[0.26em] text-primary uppercase">
                        {item.phase}
                      </span>
                      <p className="mt-0.5 text-sm font-medium text-base-content/90">
                        {item.title}
                      </p>
                    </div>
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-primary/70 transition-colors group-hover:text-primary" />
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
