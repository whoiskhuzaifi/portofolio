"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Film,
  Play,
  Video,
} from "lucide-react";
import { SELECTED_PROJECTS, type ProjectWork } from "@/data/portfolio";
import MagneticButton from "./MagneticButton";

type PlatformFilter = "ALL" | "YouTube" | "Instagram Reel";

function ProjectPreviewVisual({ project }: { project: ProjectWork }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (project.thumbnailUrl && !imgFailed) {
    return (
      <div className="group relative h-full w-full overflow-hidden bg-black">
        <img
          src={project.thumbnailUrl}
          alt={`Preview ${project.title}`}
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-base-100 via-black/35 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-base-100/65 via-transparent to-primary/20 mix-blend-screen" />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="flex h-18 w-18 items-center justify-center rounded-full border border-primary/85 bg-base-100/80 text-white shadow-[0_0_40px_rgba(255,0,60,0.62)] backdrop-blur-md transition-transform duration-300 group-hover:scale-110">
            <Play className="ml-1 h-7 w-7 fill-primary text-primary" />
          </span>
        </div>
        <span className="badge badge-soft badge-primary absolute left-5 top-5 rounded-full border border-primary/40 bg-base-100/85 font-mono-tech text-[10px] tracking-[0.22em] uppercase backdrop-blur-md">
          OFFICIAL YOUTUBE PREVIEW
        </span>
      </div>
    );
  }

  // Honest, ultra-cinematic HUD Motion Reel Cover Plate (no fabricated screenshots)
  return (
    <div className="group relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#080407] p-7 sm:p-9">
      <div
        aria-hidden="true"
        className="cyber-grid pointer-events-none absolute inset-0 opacity-45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-68 w-68 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/24 blur-[95px] transition-transform duration-700 group-hover:scale-125"
      />
      <div
        aria-hidden="true"
        className="scan-beam pointer-events-none absolute inset-x-0 top-0 h-28 opacity-75"
      />

      {/* Top Cinema Frame Bar */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
        <span className="badge badge-soft badge-primary h-auto gap-2 rounded-full border border-primary/45 bg-primary/14 px-3.5 py-1.5 font-mono-tech text-[10px] tracking-[0.22em] uppercase">
          <Film className="h-3.5 w-3.5" />
          {project.platform}
        </span>
        <span className="font-mono-tech text-[10px] tracking-[0.24em] text-base-content/55 uppercase">
          {project.aspectLabel}
        </span>
      </div>

      {/* Center Interactive Reel Emblem */}
      <div className="relative z-10 my-auto flex flex-col items-center py-6 text-center">
        <div className="relative flex h-24 w-24 items-center justify-center rounded-full border border-primary/55 bg-black/75 shadow-[0_0_50px_rgba(255,0,60,0.34)] backdrop-blur-md transition-transform duration-500 group-hover:scale-110">
          <div className="conic-red-ring absolute -inset-[2px] rounded-full p-[2px] opacity-80 [mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] [mask-composite:exclude]" />
          <Play className="ml-1 h-9 w-9 fill-primary text-primary" />
        </div>
        <p className="mt-5 font-mono-tech text-[10px] tracking-[0.34em] text-primary uppercase">
          {project.course}
        </p>
        <p className="mt-1.5 font-display text-lg font-extrabold tracking-tight text-base-content sm:text-xl">
          {project.title}
        </p>
      </div>

      {/* Bottom Timecode HUD */}
      <div className="relative z-10 flex items-center justify-between border-t border-white/10 pt-4 font-mono-tech text-[10px] tracking-[0.22em] text-base-content/55 uppercase">
        <span>EXTERNAL REEL · INSTAGRAM</span>
        <span className="text-primary">OPEN TO WATCH ↗</span>
      </div>
    </div>
  );
}

export default function Works() {
  const [filter, setFilter] = useState<PlatformFilter>("ALL");
  const [activeIndex, setActiveIndex] = useState(0);
  const galleryRef = useRef<HTMLDivElement | null>(null);

  const filteredProjects = useMemo(() => {
    if (filter === "ALL") return SELECTED_PROJECTS;
    return SELECTED_PROJECTS.filter((p) => p.platform === filter);
  }, [filter]);

  const safeIndex = Math.min(activeIndex, filteredProjects.length - 1);
  const activeProject = filteredProjects[safeIndex] ?? SELECTED_PROJECTS[0];

  const handleFilterChange = (next: PlatformFilter) => {
    setFilter(next);
    setActiveIndex(0);
  };

  const stepProject = (dir: "prev" | "next") => {
    setActiveIndex((prev) => {
      const count = filteredProjects.length;
      if (count <= 1) return 0;
      return dir === "prev"
        ? prev <= 0
          ? count - 1
          : prev - 1
        : prev >= count - 1
          ? 0
          : prev + 1;
    });
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const worksEl = document.getElementById("works");
      if (!worksEl) return;
      const rect = worksEl.getBoundingClientRect();
      const inViewport = rect.top < window.innerHeight * 0.7 && rect.bottom > 120;
      if (!inViewport) return;

      if (e.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev <= 0 ? filteredProjects.length - 1 : prev - 1
        );
      } else if (e.key === "ArrowRight") {
        setActiveIndex((prev) =>
          prev >= filteredProjects.length - 1 ? 0 : prev + 1
        );
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [filteredProjects.length]);

  return (
    <section
      id="works"
      aria-labelledby="works-heading"
      className="section-seam relative overflow-hidden bg-base-100 py-28 md:py-36"
    >
      {/* Background Ambient Red Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 bottom-1/4 h-[480px] w-[480px] rounded-full bg-primary/12 blur-[155px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-12">
        {/* Header + Filter Controls */}
        <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="badge badge-soft badge-primary rounded-full font-mono-tech text-[10px] tracking-[0.28em] uppercase">
                06 / PROJECTS — SELECTED WORKS
              </span>
              <span className="h-[1px] w-14 bg-gradient-to-r from-primary to-transparent" />
            </div>
            <h2
              id="works-heading"
              className="mt-4 font-display text-[clamp(2.25rem,6vw,5rem)] font-extrabold leading-[0.95] tracking-tighter text-base-content"
            >
              SELECTED{" "}
              <span className="ghost-red block sm:inline">WORKS</span>
            </h2>
            <p className="mt-4 font-serif text-lg italic text-base-content/65 sm:text-xl">
              &ldquo;Learning, Creating, and Sharing Knowledge.&rdquo;
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            {/* DaisyUI Platform Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter platform project"
              className="tabs tabs-box rounded-full border border-white/10 bg-base-200/90 p-1"
            >
              {(["ALL", "YouTube", "Instagram Reel"] as PlatformFilter[]).map(
                (tab) => (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={filter === tab}
                    onClick={() => handleFilterChange(tab)}
                    className={`tab rounded-full px-4 font-mono-tech text-[10px] tracking-[0.18em] uppercase transition-all ${
                      filter === tab
                        ? "tab-active bg-primary! text-primary-content! shadow-[0_0_20px_rgba(255,0,60,0.45)]"
                        : "text-base-content/60 hover:text-base-content"
                    }`}
                  >
                    {tab === "ALL" ? `ALL (${SELECTED_PROJECTS.length})` : tab}
                  </button>
                )
              )}
            </div>

            {/* Cinema Deck Prev/Next Controls */}
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => stepProject("prev")}
                aria-label="Project sebelumnya"
                data-cursor="interactive"
                className="btn btn-circle btn-sm h-10 w-10 border-white/15 bg-base-200 text-base-content hover:border-primary hover:bg-primary/15 hover:text-primary"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <span className="font-mono-tech text-xs tracking-[0.24em] text-base-content/60 tabular-nums">
                0{safeIndex + 1} / 0{filteredProjects.length}
              </span>
              <button
                type="button"
                onClick={() => stepProject("next")}
                aria-label="Project berikutnya"
                data-cursor="interactive"
                className="btn btn-circle btn-sm h-10 w-10 border-white/15 bg-base-200 text-base-content hover:border-primary hover:bg-primary/15 hover:text-primary"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Large Featured Cinema Theater Stage (DaisyUI Mockup Window Aesthetic) */}
        <div className="mockup-window glass-panel-red overflow-hidden rounded-3xl border border-primary/30 bg-base-200/60">
          <div className="border-t border-white/10">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProject.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-1 lg:grid-cols-12"
              >
                {/* Visual Preview Link */}
                <a
                  href={activeProject.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="interactive"
                  data-cursor-label="WATCH"
                  aria-label={`Buka ${activeProject.title} di ${activeProject.platform}`}
                  className="relative block min-h-[300px] sm:min-h-[380px] lg:col-span-7 lg:min-h-[440px]"
                >
                  <ProjectPreviewVisual project={activeProject} />
                </a>

                {/* Editorial Detail Panel */}
                <div className="flex flex-col justify-between border-t border-white/10 bg-base-100/55 p-8 sm:p-10 lg:col-span-5 lg:border-l lg:border-t-0">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono-tech text-xs font-semibold tracking-[0.3em] text-primary uppercase">
                        {activeProject.code}
                      </span>
                      <span className="badge badge-outline h-auto gap-1.5 rounded-full border-white/12 bg-black/50 px-3 py-1 font-mono-tech text-[10px] tracking-[0.18em] text-base-content/70 uppercase">
                        <Video className="h-3 w-3 text-primary" />
                        {activeProject.platform}
                      </span>
                    </div>

                    <h3 className="mt-6 font-display text-2xl font-extrabold leading-tight tracking-tight text-base-content sm:text-3xl">
                      {activeProject.title}
                    </h3>

                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <span className="badge badge-soft badge-primary badge-sm font-mono-tech text-[10px] tracking-[0.16em] uppercase">
                        {activeProject.course}
                      </span>
                      <span className="badge badge-ghost badge-sm font-mono-tech text-[10px] tracking-[0.16em] text-base-content/60 uppercase">
                        {activeProject.formatTag}
                      </span>
                    </div>

                    <p className="mt-6 text-base leading-relaxed text-base-content/75">
                      {activeProject.description}
                    </p>
                  </div>

                  <div className="mt-10 flex flex-col gap-4 border-t border-white/10 pt-6">
                    <MagneticButton
                      href={activeProject.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      wrapperClassName="block w-full"
                      cursorLabel="OPEN"
                      className="btn btn-primary btn-lg group h-auto min-h-0 w-full rounded-full py-4 font-mono-tech text-xs font-bold tracking-[0.22em] text-primary-content uppercase shadow-[0_0_30px_rgba(255,0,60,0.45)] hover:shadow-[0_0_46px_rgba(255,0,60,0.7)]"
                    >
                      <span>
                        {activeProject.platform === "YouTube"
                          ? "WATCH ON YOUTUBE"
                          : "OPEN INSTAGRAM REEL"}
                      </span>
                      <ExternalLink className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </MagneticButton>

                    <div className="hidden items-center justify-between font-mono-tech text-[10px] text-base-content/45 lg:flex">
                      <span>KEYBOARD NAV</span>
                      <span className="flex items-center gap-1.5">
                        <kbd className="kbd kbd-xs border-white/15 bg-base-200">
                          ←
                        </kbd>
                        <kbd className="kbd kbd-xs border-white/15 bg-base-200">
                          →
                        </kbd>
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Interactive Project Cards Deck */}
        <div
          ref={galleryRef}
          className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {filteredProjects.map((project, idx) => {
            const isSelected = idx === safeIndex;
            return (
              <div
                key={project.id}
                onClick={() => setActiveIndex(idx)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveIndex(idx);
                  }
                }}
                data-cursor="interactive"
                data-cursor-label="VIEW"
                className={`card group relative flex flex-col justify-between overflow-hidden rounded-2xl border p-6 text-left transition-all duration-300 ${
                  isSelected
                    ? "border-primary bg-[#19050d]/90 shadow-[0_0_36px_rgba(255,0,60,0.24)]"
                    : "border-white/[0.08] bg-base-200/80 hover:-translate-y-1 hover:border-primary/50 hover:bg-[#14070c]"
                }`}
              >
                {/* Animated Left Accent Bar */}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 top-0 h-full w-[2.5px] origin-top bg-primary transition-transform duration-500 ${
                    isSelected
                      ? "scale-y-100 shadow-[0_0_12px_#ff003c]"
                      : "scale-y-0 group-hover:scale-y-100"
                  }`}
                />

                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-tech text-[10px] font-semibold tracking-[0.26em] text-primary uppercase">
                      {project.code}
                    </span>
                    <span className="badge badge-ghost badge-xs font-mono-tech text-[9px] tracking-[0.16em] text-base-content/55 uppercase">
                      {project.platform}
                    </span>
                  </div>
                  <h4 className="mt-3.5 font-display text-base font-extrabold leading-snug text-base-content transition-colors group-hover:text-white">
                    {project.title}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-base-content/60">
                    {project.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-white/[0.08] pt-4">
                  <span className="font-mono-tech text-[10px] tracking-[0.18em] text-base-content/50">
                    {isSelected ? "● ACTIVE" : "SELECT"}
                  </span>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    aria-label={`Buka link ${project.title}`}
                    className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] font-semibold tracking-[0.2em] text-primary uppercase transition-colors hover:text-white"
                  >
                    <span>OPEN</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
