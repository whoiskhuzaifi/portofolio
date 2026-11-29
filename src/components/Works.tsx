"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Expand,
  ExternalLink,
  Film,
  Play,
  Video,
  X,
} from "lucide-react";
import { SELECTED_PROJECTS, type ProjectWork } from "@/data/portfolio";
import LiquidGlassCard from "./LiquidGlassCard";
import MagneticButton from "./MagneticButton";

type PlatformFilter = "ALL" | "YouTube" | "Instagram Reel";

interface WorksProps {
  onModalOpenChange?: (isOpen: boolean) => void;
}

function ProjectPreviewVisual({ project }: { project: ProjectWork }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (project.thumbnailUrl && !imgFailed) {
    return (
      <div className="group relative h-full w-full overflow-hidden bg-[#02040a]">
        <img
          src={project.thumbnailUrl}
          alt={`Preview ${project.title}`}
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#02040a] via-[#02040a]/35 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#02040a]/65 via-transparent to-[#2563eb]/25 mix-blend-screen" />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="liquid-glass-pill flex h-18 w-18 items-center justify-center rounded-full border-[#38bdf8]/65 text-white shadow-[0_0_42px_rgba(56,189,248,0.55)] transition-transform duration-300 group-hover:scale-110">
            <Play
              className="ml-1 h-7 w-7 fill-[#38bdf8] text-[#38bdf8]"
              aria-hidden="true"
            />
          </span>
        </div>
        <span className="liquid-glass-pill absolute left-5 top-5 rounded-full px-3.5 py-1.5 font-mono-tech text-[10px] tracking-[0.22em] text-[#38bdf8] uppercase">
          OFFICIAL YOUTUBE PREVIEW
        </span>
      </div>
    );
  }

  // Honest, ultra-cinematic HUD Motion Reel Cover Plate (no fabricated screenshots)
  return (
    <div className="group relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#030816] p-7 sm:p-9">
      <div
        aria-hidden="true"
        className="aurora-grid pointer-events-none absolute inset-0 opacity-45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-68 w-68 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#2563eb]/28 blur-[95px] transition-transform duration-700 group-hover:scale-125"
      />
      <div
        aria-hidden="true"
        className="scan-beam pointer-events-none absolute inset-x-0 top-0 h-28 opacity-75"
      />

      {/* Top Cinema Frame Bar */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
        <span className="liquid-glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-mono-tech text-[10px] tracking-[0.22em] text-[#38bdf8] uppercase">
          <Film className="h-3.5 w-3.5" aria-hidden="true" />
          {project.platform}
        </span>
        <span className="font-mono-tech text-[10px] tracking-[0.24em] text-[#94a3b8] uppercase">
          {project.aspectLabel}
        </span>
      </div>

      {/* Center Interactive Reel Emblem */}
      <div className="relative z-10 my-auto flex flex-col items-center py-6 text-center">
        <div className="liquid-glass-elevated relative flex h-24 w-24 items-center justify-center rounded-full shadow-[0_0_50px_rgba(37,99,235,0.4)] transition-transform duration-500 group-hover:scale-110">
          <div className="conic-aurora-ring absolute -inset-[2px] rounded-full p-[2px] opacity-85 [mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] [mask-composite:exclude]" />
          <Play
            className="ml-1 h-9 w-9 fill-[#38bdf8] text-[#38bdf8]"
            aria-hidden="true"
          />
        </div>
        <p className="mt-5 font-mono-tech text-[10px] tracking-[0.34em] text-[#38bdf8] uppercase">
          {project.course}
        </p>
        <p className="mt-1.5 font-display text-lg font-extrabold tracking-tight text-[#f8fafc] sm:text-xl">
          {project.title}
        </p>
      </div>

      {/* Bottom Timecode HUD */}
      <div className="relative z-10 flex items-center justify-between border-t border-sky-200/12 pt-4 font-mono-tech text-[10px] tracking-[0.22em] text-[#94a3b8] uppercase">
        <span>EXTERNAL REEL · INSTAGRAM</span>
        <span className="text-[#38bdf8]">OPEN TO WATCH ↗</span>
      </div>
    </div>
  );
}

export default function Works({ onModalOpenChange }: WorksProps) {
  const [filter, setFilter] = useState<PlatformFilter>("ALL");
  const [activeIndex, setActiveIndex] = useState(0);
  const [modalProject, setModalProject] = useState<ProjectWork | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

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

  const openModal = (project: ProjectWork, opener?: HTMLElement | null) => {
    triggerRef.current = opener ?? (document.activeElement as HTMLElement | null);
    setModalProject(project);
    onModalOpenChange?.(true);
  };

  const closeModal = () => {
    setModalProject(null);
    onModalOpenChange?.(false);
    window.requestAnimationFrame(() => {
      triggerRef.current?.focus();
    });
  };

  // Focus management, body lock, and Escape handler for Liquid Glass Modal
  useEffect(() => {
    if (!modalProject) return;

    document.body.style.overflow = "hidden";
    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 40);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setModalProject(null);
        onModalOpenChange?.(false);
        window.requestAnimationFrame(() => {
          triggerRef.current?.focus();
        });
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [modalProject, onModalOpenChange]);

  // Arrow-key navigation inside Works section when modal is closed
  useEffect(() => {
    if (modalProject) return;

    const onKeyDown = (e: KeyboardEvent) => {
      const worksEl = document.getElementById("works");
      if (!worksEl) return;
      const rect = worksEl.getBoundingClientRect();
      const inViewport =
        rect.top < window.innerHeight * 0.7 && rect.bottom > 120;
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
  }, [filteredProjects.length, modalProject]);

  return (
    <section
      id="works"
      aria-labelledby="works-heading"
      className="section-seam relative overflow-hidden bg-[#02040a]/45 py-28 md:py-36"
    >
      {/* Background Ambient Blue-Cyan Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 bottom-1/4 h-[480px] w-[480px] rounded-full bg-[#2563eb]/15 blur-[160px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/4 h-[400px] w-[400px] rounded-full bg-[#06b6d4]/12 blur-[150px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-12">
        {/* Header + Filter Controls */}
        <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="badge badge-soft badge-info rounded-full border border-[#38bdf8]/35 font-mono-tech text-[10px] tracking-[0.28em] uppercase">
                06 / PROJECTS — SELECTED WORKS
              </span>
              <span className="h-[1px] w-14 bg-gradient-to-r from-[#38bdf8] to-transparent" />
            </div>
            <h2
              id="works-heading"
              className="text-balance-heading mt-4 font-display text-[clamp(2.25rem,6vw,5rem)] font-extrabold leading-[0.95] tracking-tighter text-[#f8fafc]"
            >
              SELECTED{" "}
              <span className="ghost-aurora block sm:inline">WORKS</span>
            </h2>
            <p className="mt-4 font-serif text-lg italic text-[#94a3b8] sm:text-xl">
              &ldquo;Learning, Creating, and Sharing Knowledge.&rdquo;
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            {/* Liquid Glass Platform Filter Tabs with Spring Indicator */}
            <div
              role="tablist"
              aria-label="Filter platform project"
              className="liquid-glass-pill flex flex-wrap items-center gap-1 rounded-full p-1"
            >
              {(["ALL", "YouTube", "Instagram Reel"] as PlatformFilter[]).map(
                (tab) => {
                  const isActive = filter === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => handleFilterChange(tab)}
                      className={`relative min-h-9 rounded-full px-4 py-1.5 font-mono-tech text-[10px] tracking-[0.16em] uppercase transition-colors ${
                        isActive
                          ? "text-[#f8fafc]"
                          : "text-[#94a3b8] hover:text-[#f8fafc]"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="works-filter-pill"
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 30,
                          }}
                          className="absolute inset-0 -z-10 rounded-full border border-[#38bdf8]/55 bg-gradient-to-r from-[#2563eb]/85 to-[#06b6d4]/75 shadow-[0_0_20px_rgba(56,189,248,0.4)]"
                        />
                      )}
                      {tab === "ALL"
                        ? `ALL (${SELECTED_PROJECTS.length})`
                        : tab}
                    </button>
                  );
                }
              )}
            </div>

            {/* Cinema Deck Prev/Next Controls */}
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => stepProject("prev")}
                aria-label="Project sebelumnya"
                data-cursor="interactive"
                className="btn liquid-glass-btn-ghost btn-circle h-11 w-11 min-h-0"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <span className="font-mono-tech text-xs tracking-[0.24em] text-[#94a3b8] tabular-nums">
                0{safeIndex + 1} / 0{filteredProjects.length}
              </span>
              <button
                type="button"
                onClick={() => stepProject("next")}
                aria-label="Project berikutnya"
                data-cursor="interactive"
                className="btn liquid-glass-btn-ghost btn-circle h-11 w-11 min-h-0"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Large Featured Liquid Glass Cinema Theater Stage */}
        <LiquidGlassCard
          variant="elevated"
          spotlightSize={600}
          className="rounded-3xl"
        >
          {/* Subtle Glass Window Header Chrome */}
          <div className="relative z-10 flex items-center justify-between border-b border-sky-200/12 bg-[#050b1c]/65 px-5 py-3.5">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-sky-400/50" />
              <span className="h-2.5 w-2.5 rounded-full bg-blue-500/50" />
              <span className="h-2.5 w-2.5 rounded-full bg-indigo-400/50" />
              <span className="ml-2 font-mono-tech text-[10px] tracking-[0.24em] text-[#94a3b8] uppercase">
                SHOWCASE // {activeProject.code}
              </span>
            </div>
            <button
              type="button"
              onClick={(e) => openModal(activeProject, e.currentTarget)}
              data-cursor="interactive"
              data-cursor-label="MODAL"
              className="btn liquid-glass-btn-ghost btn-xs h-8 min-h-0 gap-1.5 rounded-full px-3.5 font-mono-tech text-[10px] tracking-[0.18em] text-[#38bdf8] uppercase"
            >
              <Expand className="h-3 w-3" aria-hidden="true" />
              <span>QUICK PREVIEW</span>
            </button>
          </div>

          <div className="relative z-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProject.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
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
                <div className="flex flex-col justify-between border-t border-sky-200/12 bg-[#040916]/70 p-8 sm:p-10 lg:col-span-5 lg:border-l lg:border-t-0">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono-tech text-xs font-semibold tracking-[0.3em] text-[#38bdf8] uppercase">
                        {activeProject.code}
                      </span>
                      <span className="badge badge-outline h-auto gap-1.5 rounded-full border-sky-200/18 bg-[#02040a]/65 px-3 py-1 font-mono-tech text-[10px] tracking-[0.18em] text-[#cbd5e1] uppercase">
                        <Video
                          className="h-3 w-3 text-[#38bdf8]"
                          aria-hidden="true"
                        />
                        {activeProject.platform}
                      </span>
                    </div>

                    <h3 className="mt-6 font-display text-2xl font-extrabold leading-tight tracking-tight text-[#f8fafc] sm:text-3xl">
                      {activeProject.title}
                    </h3>

                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <span className="badge badge-soft badge-info badge-sm font-mono-tech text-[10px] tracking-[0.16em] uppercase">
                        {activeProject.course}
                      </span>
                      <span className="badge badge-ghost badge-sm font-mono-tech text-[10px] tracking-[0.16em] text-[#94a3b8] uppercase">
                        {activeProject.formatTag}
                      </span>
                    </div>

                    <p className="mt-6 text-base leading-relaxed text-[#cbd5e1]">
                      {activeProject.description}
                    </p>
                  </div>

                  <div className="mt-10 flex flex-col gap-3.5 border-t border-sky-200/12 pt-6">
                    <MagneticButton
                      href={activeProject.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      wrapperClassName="block w-full"
                      cursorLabel="OPEN"
                      className="btn liquid-glass-btn-primary group h-auto min-h-12 w-full rounded-full py-4 font-mono-tech text-xs font-bold tracking-[0.22em] uppercase"
                    >
                      <span>
                        {activeProject.platform === "YouTube"
                          ? "WATCH ON YOUTUBE"
                          : "OPEN INSTAGRAM REEL"}
                      </span>
                      <ExternalLink
                        className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </MagneticButton>

                    <button
                      type="button"
                      onClick={(e) => openModal(activeProject, e.currentTarget)}
                      data-cursor="interactive"
                      className="btn liquid-glass-btn-ghost h-auto min-h-11 w-full rounded-full py-3 font-mono-tech text-[11px] font-semibold tracking-[0.2em] uppercase"
                    >
                      <Expand className="h-3.5 w-3.5 text-[#38bdf8]" aria-hidden="true" />
                      <span>INSPECT IN GLASS MODAL</span>
                    </button>

                    <div className="hidden items-center justify-between pt-1 font-mono-tech text-[10px] text-[#94a3b8]/75 lg:flex">
                      <span>KEYBOARD NAV</span>
                      <span className="flex items-center gap-1.5">
                        <kbd className="kbd kbd-xs border-sky-200/20 bg-[#050814] text-[#cbd5e1]">
                          ←
                        </kbd>
                        <kbd className="kbd kbd-xs border-sky-200/20 bg-[#050814] text-[#cbd5e1]">
                          →
                        </kbd>
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </LiquidGlassCard>

        {/* Interactive Liquid Glass Project Cards Deck */}
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {filteredProjects.map((project, idx) => {
            const isSelected = idx === safeIndex;
            return (
              <LiquidGlassCard
                key={project.id}
                variant={isSelected ? "elevated" : "default"}
                spotlightSize={300}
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
                className={`aurora-border-hover flex cursor-pointer flex-col justify-between rounded-2xl p-6 text-left transition-all duration-300 ${
                  isSelected
                    ? "border-[#38bdf8]/70 shadow-[0_0_38px_rgba(37,99,235,0.3)]"
                    : "hover:-translate-y-1"
                }`}
              >
                {/* Animated Left Aurora Accent Bar */}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 top-0 z-10 h-full w-[2.5px] origin-top bg-gradient-to-b from-[#38bdf8] via-[#2563eb] to-[#06b6d4] transition-transform duration-500 ${
                    isSelected
                      ? "scale-y-100 shadow-[0_0_14px_rgba(56,189,248,0.85)]"
                      : "scale-y-0 group-hover:scale-y-100"
                  }`}
                />

                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-tech text-[10px] font-semibold tracking-[0.26em] text-[#38bdf8] uppercase">
                      {project.code}
                    </span>
                    <span className="badge badge-ghost badge-xs font-mono-tech text-[9px] tracking-[0.16em] text-[#94a3b8] uppercase">
                      {project.platform}
                    </span>
                  </div>
                  <h4 className="mt-3.5 font-display text-base font-extrabold leading-snug text-[#f8fafc] transition-colors group-hover:text-white">
                    {project.title}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-[#94a3b8]">
                    {project.description}
                  </p>
                </div>

                <div className="relative z-10 mt-6 flex items-center justify-between border-t border-sky-200/10 pt-4">
                  <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[#94a3b8]">
                    {isSelected ? "● ACTIVE" : "SELECT"}
                  </span>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveIndex(idx);
                        openModal(project, e.currentTarget);
                      }}
                      aria-label={`Pratinjau modal ${project.title}`}
                      className="font-mono-tech text-[10px] font-semibold tracking-[0.16em] text-[#cbd5e1] uppercase transition-colors hover:text-[#38bdf8]"
                    >
                      PREVIEW
                    </button>
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`Buka link ${project.title}`}
                      className="inline-flex items-center gap-1 font-mono-tech text-[10px] font-semibold tracking-[0.2em] text-[#38bdf8] uppercase transition-colors hover:text-white"
                    >
                      <span>OPEN</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </LiquidGlassCard>
            );
          })}
        </div>
      </div>

      {/* Liquid Glass Project Preview & Dossier Modal */}
      <AnimatePresence>
        {modalProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={closeModal}
            className="fixed inset-0 z-[105] flex items-center justify-center bg-[#02040a]/80 p-4 backdrop-blur-2xl sm:p-6"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ type: "spring", stiffness: 320, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="liquid-glass-elevated relative max-h-[90dvh] w-full max-w-3xl overflow-y-auto rounded-3xl"
            >
              {/* Specular Top Edge Reflection */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-10 top-0 z-20 h-[1px] bg-gradient-to-r from-transparent via-sky-100/65 to-transparent"
              />

              {/* Modal Header */}
              <div className="flex items-center justify-between gap-4 border-b border-sky-200/14 px-6 py-4 sm:px-8">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="badge badge-soft badge-info font-mono-tech text-[10px] tracking-[0.22em] uppercase">
                    {modalProject.code}
                  </span>
                  <span className="font-mono-tech text-[10px] tracking-[0.22em] text-[#94a3b8] uppercase">
                    {modalProject.platform} · {modalProject.aspectLabel}
                  </span>
                </div>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={closeModal}
                  aria-label="Tutup modal pratinjau project"
                  className="btn liquid-glass-btn-ghost btn-circle h-10 w-10 min-h-0"
                >
                  <X className="h-4 w-4 text-[#f8fafc]" aria-hidden="true" />
                </button>
              </div>

              {/* Modal Media Stage */}
              <div className="p-6 sm:p-8">
                {modalProject.youtubeId ? (
                  <div className="aspect-video w-full overflow-hidden rounded-2xl border border-sky-300/25 bg-[#02040a] shadow-[0_16px_48px_rgba(0,0,0,0.75)]">
                    <iframe
                      src={`https://www.youtube-nocookie.com/embed/${modalProject.youtubeId}?rel=0`}
                      title={modalProject.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="h-full w-full border-0"
                    />
                  </div>
                ) : (
                  <div className="overflow-hidden rounded-2xl border border-sky-300/25">
                    <div className="min-h-[280px] sm:min-h-[320px]">
                      <ProjectPreviewVisual project={modalProject} />
                    </div>
                  </div>
                )}

                {/* Modal Project Details */}
                <div className="mt-6">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="badge badge-soft badge-info badge-sm font-mono-tech text-[10px] tracking-[0.16em] uppercase">
                      {modalProject.course}
                    </span>
                    <span className="badge badge-outline badge-sm border-sky-200/20 font-mono-tech text-[10px] tracking-[0.16em] text-[#94a3b8] uppercase">
                      {modalProject.formatTag}
                    </span>
                  </div>

                  <h3
                    id="project-modal-title"
                    className="mt-3 font-display text-2xl font-extrabold tracking-tight text-[#f8fafc] sm:text-3xl"
                  >
                    {modalProject.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#cbd5e1] sm:text-base">
                    {modalProject.description}
                  </p>
                </div>

                {/* Modal Actions */}
                <div className="mt-7 flex flex-col-reverse gap-3 border-t border-sky-200/12 pt-6 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="button"
                    onClick={closeModal}
                    className="btn liquid-glass-btn-ghost h-auto min-h-11 rounded-full px-6 py-3 font-mono-tech text-xs tracking-[0.2em] uppercase"
                  >
                    CLOSE (ESC)
                  </button>

                  <a
                    href={modalProject.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn liquid-glass-btn-primary h-auto min-h-11 rounded-full px-7 py-3 font-mono-tech text-xs font-bold tracking-[0.2em] uppercase"
                  >
                    <span>
                      {modalProject.platform === "YouTube"
                        ? "WATCH ON YOUTUBE"
                        : "OPEN INSTAGRAM REEL"}
                    </span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
