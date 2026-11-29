"use client";

import { useEffect, useRef } from "react";
import { SITE_CONFIG } from "@/data/portfolio";
import "./ProfileCard.css";

interface ProfileCardProps {
  onContactClick?: () => void;
}

export default function ProfileCard({ onContactClick }: ProfileCardProps) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const shellRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const shell = shellRef.current;
    if (!wrap || !shell) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isCoarse = window.matchMedia("(pointer: coarse)").matches;
    if (prefersReduced || isCoarse) return;

    // Exponential-smoothed RAF tilt engine (tau = 0.14s)
    let targetX = 50;
    let targetY = 50;
    let currentX = 50;
    let currentY = 50;
    let targetOpacity = 0;
    let currentOpacity = 0;
    let rafId = 0;
    let lastTime = performance.now();

    const applyVars = () => {
      const cx = currentX - 50;
      const cy = currentY - 50;
      const dist = Math.min(Math.hypot(cx, cy) / 50, 1);
      const bgX = 35 + (currentX / 100) * 30;
      const bgY = 35 + (currentY / 100) * 30;

      wrap.style.setProperty("--pointer-x", `${currentX.toFixed(2)}%`);
      wrap.style.setProperty("--pointer-y", `${currentY.toFixed(2)}%`);
      wrap.style.setProperty("--background-x", `${bgX.toFixed(2)}%`);
      wrap.style.setProperty("--background-y", `${bgY.toFixed(2)}%`);
      wrap.style.setProperty("--pointer-from-center", dist.toFixed(3));
      wrap.style.setProperty("--rotate-x", `${(-(cx / 3.8)).toFixed(2)}deg`);
      wrap.style.setProperty("--rotate-y", `${(cy / 3.8).toFixed(2)}deg`);
      wrap.style.setProperty("--card-opacity", currentOpacity.toFixed(3));
    };

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const tau = 0.14;
      const k = 1 - Math.exp(-dt / tau);

      currentX += (targetX - currentX) * k;
      currentY += (targetY - currentY) * k;
      currentOpacity += (targetOpacity - currentOpacity) * k;

      applyVars();

      const settled =
        Math.abs(targetX - currentX) < 0.04 &&
        Math.abs(targetY - currentY) < 0.04 &&
        Math.abs(targetOpacity - currentOpacity) < 0.005;

      if (!settled) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const startLoop = () => {
      if (rafId === 0) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const updateTarget = (clientX: number, clientY: number) => {
      const rect = shell.getBoundingClientRect();
      const x = Math.min(Math.max(clientX - rect.left, 0), rect.width);
      const y = Math.min(Math.max(clientY - rect.top, 0), rect.height);
      targetX = (x / (rect.width || 1)) * 100;
      targetY = (y / (rect.height || 1)) * 100;
      targetOpacity = 1;
      startLoop();
    };

    const onEnter = (e: PointerEvent) => updateTarget(e.clientX, e.clientY);
    const onMove = (e: PointerEvent) => updateTarget(e.clientX, e.clientY);
    const onLeave = () => {
      targetX = 50;
      targetY = 50;
      targetOpacity = 0;
      startLoop();
    };

    shell.addEventListener("pointerenter", onEnter);
    shell.addEventListener("pointermove", onMove);
    shell.addEventListener("pointerleave", onLeave);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      shell.removeEventListener("pointerenter", onEnter);
      shell.removeEventListener("pointermove", onMove);
      shell.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      className="pc-card-wrapper mx-auto w-full max-w-[350px] sm:max-w-[380px]"
    >
      <div className="pc-behind" aria-hidden="true" />
      <div ref={shellRef} className="pc-card-shell">
        <div className="pc-card">
          <div className="pc-grid" aria-hidden="true" />

          {/* Portrait Photo Layer — Framed on Subject Face & Upper Torso */}
          <div className="absolute inset-0 z-[2] overflow-hidden">
            <img
              src={SITE_CONFIG.assets.portrait}
              alt={SITE_CONFIG.owner}
              className="h-full w-full scale-[1.18] object-cover object-[70%_18%] brightness-[0.95] contrast-[1.06] saturate-[0.92] transition-transform duration-700 ease-out"
            />
            {/* Cool Midnight-Blue & Indigo Atmospheric Color Grade */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-b from-[#060c1f]/90 via-[#071430]/20 to-[#040712]/95"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-tr from-indigo-950/50 via-transparent to-cyan-500/20 mix-blend-color"
            />
          </div>

          {/* Holographic Iridescent Sheen + Cursor Glare + Metallic Rim */}
          <div className="pc-shine" aria-hidden="true" />
          <div className="pc-glare" aria-hidden="true" />
          <div className="pc-rim" aria-hidden="true" />

          {/* Card Content Overlay (Top Identity + Bottom Glass Bar) */}
          <div className="relative z-10 flex h-full flex-col justify-between p-5 sm:p-6">
            {/* Top Centered Name & Role (React Bits ProfileCard Signature) */}
            <div className="pt-2 text-center">
              <h2 className="bg-gradient-to-b from-white via-sky-50 to-sky-200/80 bg-clip-text text-2xl font-extrabold tracking-tight text-transparent drop-shadow-[0_4px_18px_rgba(0,0,0,0.65)] sm:text-[1.75rem]">
                {SITE_CONFIG.displayName}
              </h2>
              <p className="mt-1 text-xs font-medium tracking-wide text-sky-200/85 sm:text-sm">
                {SITE_CONFIG.role}
              </p>
            </div>

            {/* Bottom Frosted Glass Identity Bar */}
            <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/15 bg-[#050915]/70 px-3.5 py-2.5 backdrop-blur-xl shadow-[0_12px_32px_rgba(0,0,0,0.65)]">
              <div className="flex min-w-0 items-center gap-2.5">
                <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border border-sky-300/40 bg-zinc-900">
                  <img
                    src={SITE_CONFIG.assets.portrait}
                    alt={`Avatar ${SITE_CONFIG.displayName}`}
                    className="h-full w-full scale-[2.2] object-cover object-[71%_21%]"
                  />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-xs font-semibold text-white">
                    {SITE_CONFIG.handle}
                  </p>
                  <div className="mt-0.5 flex items-center gap-1.5">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75 motion-reduce:animate-none" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                    </span>
                    <span className="text-[11px] font-medium text-zinc-300">
                      {SITE_CONFIG.statusText}
                    </span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={onContactClick}
                className="shrink-0 cursor-pointer rounded-xl border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white transition-all duration-200 hover:border-sky-400/70 hover:bg-blue-600/90 hover:shadow-[0_0_20px_rgba(37,99,235,0.55)] active:scale-95"
              >
                Contact Me
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
