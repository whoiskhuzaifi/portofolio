"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ArrowUpRight, Code2, Film, Play, ShieldCheck } from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";

interface ChromaGridProps {
  items: ProjectItem[];
  onSelect: (project: ProjectItem, opener: HTMLElement | null) => void;
}

function ProjectCardVisual({ project }: { project: ProjectItem }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (project.thumbnailUrl && !imgFailed) {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#060b18]">
        <img
          src={project.thumbnailUrl}
          alt={`Preview ${project.title}`}
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#090d1a] via-[#090d1a]/25 to-transparent" />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-full border border-cyan-300/60 bg-blue-600/80 text-white shadow-[0_0_28px_rgba(37,99,235,0.75)] backdrop-blur-md transition-transform duration-300 group-hover:scale-110">
            <Play className="ml-0.5 h-5 w-5 fill-white" aria-hidden="true" />
          </span>
        </div>
        <span className="absolute left-3.5 top-3.5 rounded-full border border-cyan-300/40 bg-[#050a18]/80 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider text-cyan-300 uppercase backdrop-blur-md">
          {project.platform}
        </span>
      </div>
    );
  }

  return (
    <div
      className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden p-4"
      style={{
        background: `radial-gradient(circle at 75% 22%, ${project.accentColor}66 0%, transparent 56%), radial-gradient(circle at 18% 82%, rgba(6, 182, 212, 0.34) 0%, transparent 55%), linear-gradient(150deg, #0d1a3a 0%, #070c1c 100%)`,
      }}
    >
      {/* Fine tech grid pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "linear-gradient(rgba(56,189,248,0.16) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.16) 1px, transparent 1px)",
          backgroundSize: "22px 22px",
        }}
      />

      <div className="relative z-10 flex items-center justify-between">
        <span className="rounded-full border border-sky-300/35 bg-[#050a18]/75 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider text-sky-300 uppercase backdrop-blur-md">
          {project.platform}
        </span>
        <span className="font-mono text-[11px] font-bold text-indigo-300/90">
          #{project.number}
        </span>
      </div>

      {/* Center Vivid Emblem / Icon */}
      <div className="relative z-10 my-auto flex items-center justify-center py-2">
        {project.emblemUrl ? (
          <div className="relative flex h-16 w-16 items-center justify-center overflow-hidden rounded-2xl border border-cyan-300/50 bg-[#050915]/85 p-1.5 shadow-[0_0_32px_rgba(37,99,235,0.65)] transition-transform duration-300 group-hover:scale-105">
            <img
              src={project.emblemUrl}
              alt={project.title}
              loading="lazy"
              className="h-full w-full rounded-xl object-cover"
            />
          </div>
        ) : (
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-cyan-300/45 bg-gradient-to-br from-blue-600/55 via-indigo-600/45 to-cyan-500/45 text-white shadow-[0_0_34px_rgba(56,189,248,0.45)] backdrop-blur-md transition-transform duration-300 group-hover:scale-105">
            {project.platform === "Instagram Reel" ? (
              <Film className="h-7 w-7 text-cyan-200" aria-hidden="true" />
            ) : project.platform === "Web App" ? (
              <Code2 className="h-7 w-7 text-sky-200" aria-hidden="true" />
            ) : (
              <ShieldCheck className="h-7 w-7 text-indigo-200" aria-hidden="true" />
            )}
          </div>
        )}
      </div>

      <div className="relative z-10 flex items-center justify-between font-mono text-[10px] tracking-wider text-sky-200/80 uppercase">
        <span>{project.category}</span>
        <span>Inspect ↗</span>
      </div>
    </div>
  );
}

export default function ChromaGrid({ items, onSelect }: ChromaGridProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const fadeRef = useRef<HTMLDivElement | null>(null);
  const glowRef = useRef<HTMLDivElement | null>(null);
  const posRef = useRef({ x: 0, y: 0 });
  const setXRef = useRef<((val: number) => void) | null>(null);
  const setYRef = useRef<((val: number) => void) | null>(null);
  const [enableChroma, setEnableChroma] = useState(false);

  useEffect(() => {
    const isCoarse = window.matchMedia("(pointer: coarse)").matches;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (isCoarse || prefersReduced) {
      setEnableChroma(false);
      return;
    }

    setEnableChroma(true);
    const el = rootRef.current;
    if (!el) return;

    const { width, height } = el.getBoundingClientRect();
    posRef.current = { x: width / 2, y: height / 2 };

    setXRef.current = gsap.quickSetter(el, "--x", "px") as (v: number) => void;
    setYRef.current = gsap.quickSetter(el, "--y", "px") as (v: number) => void;
    setXRef.current(posRef.current.x);
    setYRef.current(posRef.current.y);
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!enableChroma || !rootRef.current) return;
    const rect = rootRef.current.getBoundingClientRect();
    const nextX = e.clientX - rect.left;
    const nextY = e.clientY - rect.top;

    gsap.to(posRef.current, {
      x: nextX,
      y: nextY,
      duration: 0.36,
      ease: "power3.out",
      overwrite: true,
      onUpdate: () => {
        setXRef.current?.(posRef.current.x);
        setYRef.current?.(posRef.current.y);
      },
    });

    if (fadeRef.current) {
      gsap.to(fadeRef.current, {
        opacity: 0,
        duration: 0.28,
        overwrite: true,
      });
    }
    if (glowRef.current) {
      gsap.to(glowRef.current, {
        opacity: 1,
        duration: 0.28,
        overwrite: true,
      });
    }
  };

  const handlePointerLeave = () => {
    if (!enableChroma) return;
    if (fadeRef.current) {
      gsap.to(fadeRef.current, {
        opacity: 1,
        duration: 0.55,
        overwrite: true,
      });
    }
    if (glowRef.current) {
      gsap.to(glowRef.current, {
        opacity: 0,
        duration: 0.45,
        overwrite: true,
      });
    }
  };

  return (
    <div
      ref={rootRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={
        {
          "--r": "320px",
          "--x": "50%",
          "--y": "50%",
        } as React.CSSProperties
      }
      className="relative rounded-3xl p-1"
    >
      {/* 3-Column ChromaGrid Cards */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {items.map((project, idx) => (
          <article
            key={project.id}
            data-swarm={`project-${idx}`}
            style={{
              background: project.gradient,
              borderColor: `${project.accentColor}66`,
            }}
            className="group relative flex flex-col overflow-hidden rounded-2xl border shadow-[0_18px_48px_rgba(0,0,0,0.65)] transition-transform duration-300 hover:-translate-y-1.5"
          >
            {/* Card Clickable Trigger */}
            <button
              type="button"
              onClick={(e) => onSelect(project, e.currentTarget)}
              className="flex h-full w-full cursor-pointer flex-col text-left focus-visible:outline-none"
            >
              <ProjectCardVisual project={project} />

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-lg font-bold leading-snug text-white transition-colors group-hover:text-sky-200">
                      {project.title}
                    </h3>
                    <ArrowUpRight
                      className="mt-0.5 h-4 w-4 shrink-0 text-sky-400 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-1 text-xs font-medium text-sky-300/85">
                    {project.subtitle}
                  </p>
                  <p className="mt-3 line-clamp-2 text-xs leading-relaxed text-zinc-300 sm:text-sm">
                    {project.description}
                  </p>
                </div>

                {/* Tech Stack Chips */}
                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-white/10 pt-4">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-blue-400/25 bg-blue-500/12 px-2.5 py-1 font-mono text-[10px] font-medium text-sky-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </button>
          </article>
        ))}
      </div>

      {/* ChromaGrid Layer 1: Desaturated Grayscale Mask with Cursor Spotlight Hole */}
      {enableChroma ? (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 rounded-3xl"
            style={{
              backdropFilter: "grayscale(0.95) brightness(0.62)",
              WebkitBackdropFilter: "grayscale(0.95) brightness(0.62)",
              background: "rgba(5, 8, 20, 0.12)",
              maskImage:
                "radial-gradient(circle var(--r) at var(--x) var(--y), transparent 0%, transparent 18%, rgba(0,0,0,0.16) 36%, rgba(0,0,0,0.52) 60%, rgba(0,0,0,0.88) 82%, white 100%)",
              WebkitMaskImage:
                "radial-gradient(circle var(--r) at var(--x) var(--y), transparent 0%, transparent 18%, rgba(0,0,0,0.16) 36%, rgba(0,0,0,0.52) 60%, rgba(0,0,0,0.88) 82%, white 100%)",
            }}
          />

          {/* ChromaGrid Layer 2: Resting Full-Grid Monochrome Veil (Fades Out on Hover) */}
          <div
            ref={fadeRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 rounded-3xl"
            style={{
              backdropFilter: "grayscale(0.92) brightness(0.68)",
              WebkitBackdropFilter: "grayscale(0.92) brightness(0.68)",
              background: "rgba(5, 8, 20, 0.14)",
              maskImage:
                "radial-gradient(circle var(--r) at var(--x) var(--y), white 0%, white 22%, rgba(255,255,255,0.6) 52%, transparent 100%)",
              WebkitMaskImage:
                "radial-gradient(circle var(--r) at var(--x) var(--y), white 0%, white 22%, rgba(255,255,255,0.6) 52%, transparent 100%)",
              opacity: 1,
            }}
          />

          {/* ChromaGrid Layer 3: Luminous Blue/Cyan/Indigo Cursor Spotlight Beam */}
          <div
            ref={glowRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-30 rounded-3xl opacity-0 mix-blend-screen"
            style={{
              background:
                "radial-gradient(circle var(--r) at var(--x) var(--y), rgba(56, 189, 248, 0.22) 0%, rgba(37, 99, 235, 0.14) 38%, rgba(79, 70, 229, 0.08) 62%, transparent 80%)",
            }}
          />
        </>
      ) : null}
    </div>
  );
}
