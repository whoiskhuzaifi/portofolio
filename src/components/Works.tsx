"use client";

import { useRef, useState } from "react";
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
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-black/30 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050505]/60 via-transparent to-[#FF2020]/15 mix-blend-screen" />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-full border border-[#FF3333]/80 bg-[#050505]/80 text-[#F5F5F5] shadow-[0_0_35px_rgba(255,32,32,0.55)] backdrop-blur-md transition-transform duration-300 group-hover:scale-110">
            <Play className="ml-1 h-7 w-7 fill-[#FF3333] text-[#FF3333]" />
          </span>
        </div>
        <span className="absolute left-5 top-5 rounded-full border border-white/15 bg-black/75 px-3.5 py-1 font-mono-tech text-[10px] tracking-[0.22em] text-[#F5F5F5] uppercase backdrop-blur-md">
          OFFICIAL YOUTUBE PREVIEW
        </span>
      </div>
    );
  }

  // Honest, ultra-cinematic HUD Reel Plate for Instagram Reels (no fabricated fake screenshots)
  return (
    <div className="group relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#080506] p-7 sm:p-9">
      {/* Moving Crimson Grid & Ambient Glow */}
      <div
        aria-hidden="true"
        className="cyber-grid pointer-events-none absolute inset-0 opacity-45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF2020]/22 blur-[90px] transition-transform duration-700 group-hover:scale-125"
      />

      {/* Top Cinema Frame Bar */}
      <div className="relative z-10 flex items-center justify-between">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#FF2020]/45 bg-[#FF2020]/10 px-3.5 py-1 font-mono-tech text-[10px] tracking-[0.24em] text-[#FF3333] uppercase">
          <Film className="h-3.5 w-3.5" />
          {project.platform}
        </span>
        <span className="font-mono-tech text-[10px] tracking-[0.26em] text-[#888888] uppercase">
          {project.aspectLabel}
        </span>
      </div>

      {/* Center Interactive Reel Emblem */}
      <div className="relative z-10 my-auto flex flex-col items-center text-center">
        <div className="relative flex h-24 w-24 items-center justify-center rounded-full border border-[#FF2020]/50 bg-black/70 shadow-[0_0_45px_rgba(255,32,32,0.3)] backdrop-blur-md transition-transform duration-500 group-hover:scale-110">
          <div className="conic-red-ring absolute -inset-[2px] rounded-full opacity-75 [mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] [mask-composite:exclude] p-[2px]" />
          <Play className="ml-1 h-9 w-9 fill-[#FF3333] text-[#FF3333]" />
        </div>
        <p className="mt-5 font-mono-tech text-[10px] tracking-[0.34em] text-[#FF3333] uppercase">
          {project.course}
        </p>
        <p className="mt-1.5 font-display text-lg sm:text-xl font-bold tracking-tight text-[#F5F5F5]">
          {project.title}
        </p>
      </div>

      {/* Bottom Timecode HUD */}
      <div className="relative z-10 flex items-center justify-between border-t border-white/10 pt-4 font-mono-tech text-[10px] tracking-[0.24em] text-[#888888] uppercase">
        <span>EXTERNAL REEL · INSTAGRAM</span>
        <span className="text-[#FF3333]">TAP TO WATCH ↗</span>
      </div>
    </div>
  );
}

export default function Works() {
  const [activeIndex, setActiveIndex] = useState(0);
  const galleryRef = useRef<HTMLDivElement | null>(null);

  const activeProject = SELECTED_PROJECTS[activeIndex];

  const scrollGallery = (dir: "left" | "right") => {
    const el = galleryRef.current;
    if (!el) return;
    el.scrollBy({
      left: dir === "left" ? -340 : 340,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="works"
      aria-labelledby="works-heading"
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#050505] py-28 md:py-36"
    >
      {/* Background Ambient Red Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 bottom-1/4 h-[460px] w-[460px] rounded-full bg-[#FF2020]/10 blur-[150px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-12">
        {/* Header */}
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="font-mono-tech text-xs tracking-[0.34em] text-[#FF3333] uppercase">
                06 / SELECTED PROJECTS — MY WORKS
              </span>
              <span className="h-[1px] w-16 bg-gradient-to-r from-[#FF2020] to-transparent" />
            </div>
            <h2
              id="works-heading"
              className="mt-4 font-display text-[clamp(2.25rem,6vw,5rem)] font-extrabold leading-[0.95] tracking-tighter text-[#F5F5F5]"
            >
              SELECTED{" "}
              <span className="ghost-red block sm:inline">WORKS</span>
            </h2>
            <p className="mt-4 font-serif text-lg sm:text-xl italic text-[#F5F5F5]/65">
              &ldquo;Learning, Creating, and Sharing Knowledge.&rdquo;
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                setActiveIndex((prev) =>
                  prev === 0 ? SELECTED_PROJECTS.length - 1 : prev - 1
                );
                scrollGallery("left");
              }}
              aria-label="Project sebelumnya"
              data-cursor="interactive"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#0D0D0D] text-[#F5F5F5] transition-all duration-300 hover:border-[#FF3333] hover:bg-[#FF2020]/15 hover:text-[#FF3333]"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <span className="font-mono-tech text-xs tracking-[0.26em] text-[#888888] tabular-nums">
              0{activeIndex + 1} / 0{SELECTED_PROJECTS.length}
            </span>
            <button
              type="button"
              onClick={() => {
                setActiveIndex((prev) =>
                  prev === SELECTED_PROJECTS.length - 1 ? 0 : prev + 1
                );
                scrollGallery("right");
              }}
              aria-label="Project berikutnya"
              data-cursor="interactive"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#0D0D0D] text-[#F5F5F5] transition-all duration-300 hover:border-[#FF3333] hover:bg-[#FF2020]/15 hover:text-[#FF3333]"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Large Featured Cinematic Project Stage */}
        <div className="glass-panel-red overflow-hidden rounded-3xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeProject.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -18 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12"
            >
              {/* Visual Preview Link */}
              <a
                href={activeProject.url}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="interactive"
                aria-label={`Buka ${activeProject.title} di ${activeProject.platform}`}
                className="relative block min-h-[300px] sm:min-h-[380px] lg:col-span-7 lg:min-h-[430px]"
              >
                <ProjectPreviewVisual project={activeProject} />
              </a>

              {/* Editorial Detail Panel */}
              <div className="flex flex-col justify-between border-t border-white/10 p-8 sm:p-10 lg:col-span-5 lg:border-l lg:border-t-0">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tech text-xs font-semibold tracking-[0.3em] text-[#FF3333] uppercase">
                      {activeProject.code}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-black/50 px-3 py-1 font-mono-tech text-[10px] tracking-[0.2em] text-[#888888] uppercase">
                      <Video className="h-3 w-3 text-[#FF3333]" />
                      {activeProject.platform}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-2xl sm:text-3xl font-extrabold leading-tight tracking-tight text-[#F5F5F5]">
                    {activeProject.title}
                  </h3>

                  <p className="mt-2 font-mono-tech text-xs tracking-[0.2em] text-[#FF3333]/85 uppercase">
                    {activeProject.course}
                  </p>

                  <p className="mt-6 text-base leading-relaxed text-[#F5F5F5]/70">
                    {activeProject.description}
                  </p>
                </div>

                <div className="mt-10 flex flex-col gap-4 border-t border-white/10 pt-6">
                  <MagneticButton
                    href={activeProject.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#FF2020] px-6 py-4 font-mono-tech text-xs font-bold tracking-[0.22em] text-[#050505] uppercase shadow-[0_0_28px_rgba(255,32,32,0.45)] transition-all duration-300 hover:bg-[#FF3333] hover:shadow-[0_0_40px_rgba(255,51,51,0.65)]"
                  >
                    <span>
                      {activeProject.platform === "YouTube"
                        ? "WATCH ON YOUTUBE"
                        : "OPEN INSTAGRAM REEL"}
                    </span>
                    <ExternalLink className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </MagneticButton>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Horizontal Scrolling Interactive Gallery Cards */}
        <div
          ref={galleryRef}
          className="scrollbar-hide mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4"
        >
          {SELECTED_PROJECTS.map((project, idx) => {
            const isSelected = idx === activeIndex;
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
                className={`group relative flex w-[290px] sm:w-[320px] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-2xl border p-6 text-left transition-all duration-300 ${
                  isSelected
                    ? "border-[#FF3333] bg-[#160606]/90 shadow-[0_0_32px_rgba(255,32,32,0.22)]"
                    : "border-white/[0.08] bg-[#0B0B0B] hover:border-[#FF2020]/45 hover:bg-[#110808]"
                }`}
              >
                {/* Top Left Accent Line */}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 top-0 h-full w-[2px] bg-[#FF3333] transition-transform duration-500 origin-top ${
                    isSelected ? "scale-y-100" : "scale-y-0 group-hover:scale-y-100"
                  }`}
                />

                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-tech text-[10px] font-semibold tracking-[0.28em] text-[#FF3333] uppercase">
                      {project.code}
                    </span>
                    <span className="font-mono-tech text-[9px] tracking-[0.2em] text-[#888888] uppercase">
                      {project.platform}
                    </span>
                  </div>
                  <h4 className="mt-3 font-display text-base font-bold leading-snug text-[#F5F5F5] transition-colors group-hover:text-white">
                    {project.title}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-[#888888]">
                    {project.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-white/[0.08] pt-4">
                  <span className="font-mono-tech text-[10px] tracking-[0.2em] text-[#888888]">
                    {isSelected ? "ACTIVE PREVIEW" : "SELECT"}
                  </span>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    aria-label={`Buka link ${project.title}`}
                    className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] font-semibold tracking-[0.2em] text-[#FF3333] uppercase transition-colors hover:text-white"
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
