"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, ExternalLink, X } from "lucide-react";
import { PROJECTS_LIST, type ProjectItem } from "@/data/portfolio";
import ChromaGrid from "./ChromaGrid";

interface ProjectSectionProps {
  onModalOpenChange?: (isOpen: boolean) => void;
}

export default function ProjectSection({
  onModalOpenChange,
}: ProjectSectionProps) {
  const [selected, setSelected] = useState<ProjectItem | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  const openModal = (project: ProjectItem, opener: HTMLElement | null) => {
    triggerRef.current = opener;
    setSelected(project);
    onModalOpenChange?.(true);
  };

  const closeModal = () => {
    setSelected(null);
    onModalOpenChange?.(false);
    window.requestAnimationFrame(() => {
      triggerRef.current?.focus();
    });
  };

  useEffect(() => {
    if (!selected) return;

    document.body.style.overflow = "hidden";
    const timer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 40);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelected(null);
        onModalOpenChange?.(false);
        window.requestAnimationFrame(() => {
          triggerRef.current?.focus();
        });
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selected, onModalOpenChange]);

  return (
    <section
      id="project"
      aria-labelledby="project-heading"
      className="relative py-20 sm:py-28"
    >
      {/* Subtle Ambient Background Aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-24 h-80 w-[640px] -translate-x-1/2 rounded-full bg-blue-600/12 blur-[140px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        {/* Centered Header */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mb-12 max-w-2xl text-center sm:mb-14"
        >
          <h2
            id="project-heading"
            className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl"
          >
            Project
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
            Karya terpilih dari tugas akademik, animasi edukasi, hingga
            eksplorasi pengembangan website modern — arahkan kursor untuk
            menyorot setiap project.
          </p>
        </motion.div>

        {/* React Bits ChromaGrid */}
        <ChromaGrid items={PROJECTS_LIST} onSelect={openModal} />
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selected ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeModal}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-xl sm:p-6"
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
              className="relative max-h-[90dvh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-blue-500/35 bg-[#090d1a]/95 shadow-[0_24px_80px_rgba(0,0,0,0.88),0_0_50px_rgba(37,99,235,0.22)]"
            >
              {/* Modal Top Bar */}
              <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
                <div className="flex items-center gap-2.5">
                  <span className="rounded-full border border-blue-400/35 bg-blue-500/15 px-3 py-0.5 font-mono text-[11px] font-semibold text-sky-300">
                    PROJECT {selected.number}
                  </span>
                  <span className="text-xs text-zinc-400">
                    {selected.platform}
                  </span>
                </div>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={closeModal}
                  aria-label="Tutup detail project"
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/10 bg-white/5 text-zinc-300 transition-colors hover:border-sky-400/50 hover:text-white"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="p-6 sm:p-7">
                {/* Embedded YouTube Preview if available */}
                {selected.youtubeId ? (
                  <div className="mb-6 aspect-video w-full overflow-hidden rounded-2xl border border-white/10 bg-black">
                    <iframe
                      src={`https://www.youtube-nocookie.com/embed/${selected.youtubeId}?rel=0`}
                      title={selected.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="h-full w-full border-0"
                    />
                  </div>
                ) : null}

                <h3
                  id="project-modal-title"
                  className="text-2xl font-extrabold tracking-tight text-white"
                >
                  {selected.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-sky-300">
                  {selected.subtitle}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-zinc-300 sm:text-base">
                  {selected.details}
                </p>

                {/* Build Process Breakdown (for Antigravity AI Portfolio Card) */}
                {selected.buildSteps && selected.buildSteps.length > 0 ? (
                  <div className="mt-6 rounded-2xl border border-blue-500/25 bg-blue-950/20 p-4 sm:p-5">
                    <p className="font-mono text-[11px] font-semibold tracking-wider text-sky-300 uppercase">
                      Proses Pembuatan bersama AI Agent Antigravity
                    </p>
                    <ul className="mt-3 space-y-2.5">
                      {selected.buildSteps.map((step, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2.5 text-xs leading-relaxed text-zinc-300 sm:text-sm"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400"
                            aria-hidden="true"
                          />
                          <span>{step}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}

                {/* Tech Stack Chips */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {selected.techStack.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-blue-400/25 bg-blue-500/12 px-3 py-1 font-mono text-xs text-sky-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Modal Footer Actions */}
                <div className="mt-7 flex flex-col-reverse gap-3 border-t border-white/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="button"
                    onClick={closeModal}
                    className="rb-btn-dark inline-flex min-h-11 cursor-pointer items-center justify-center rounded-full px-5 py-2.5 text-xs font-semibold"
                  >
                    Close
                  </button>
                  <a
                    href={selected.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rb-btn-accent inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-full px-6 py-2.5 text-xs font-semibold"
                  >
                    <span>{selected.ctaLabel}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
