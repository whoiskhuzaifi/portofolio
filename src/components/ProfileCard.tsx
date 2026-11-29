"use client";

import { useCallback, useEffect, useRef } from "react";
import { SITE_CONFIG } from "@/data/portfolio";
import "./ProfileCard.css";

interface ProfileCardProps {
  onConnectClick?: () => void;
}

export default function ProfileCard({ onConnectClick }: ProfileCardProps) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const shellRef = useRef<HTMLDivElement | null>(null);

  const setTilt = useCallback((clientX: number, clientY: number) => {
    const wrap = wrapRef.current;
    const shell = shellRef.current;
    if (!wrap || !shell) return;

    const rect = shell.getBoundingClientRect();
    const x = Math.min(Math.max(clientX - rect.left, 0), rect.width);
    const y = Math.min(Math.max(clientY - rect.top, 0), rect.height);
    const px = (x / (rect.width || 1)) * 100;
    const py = (y / (rect.height || 1)) * 100;
    const cx = px - 50;
    const cy = py - 50;

    wrap.style.setProperty("--pointer-x", `${px.toFixed(2)}%`);
    wrap.style.setProperty("--pointer-y", `${py.toFixed(2)}%`);
    wrap.style.setProperty("--rotate-x", `${(-(cx / 6)).toFixed(2)}deg`);
    wrap.style.setProperty("--rotate-y", `${(cy / 6).toFixed(2)}deg`);
  }, []);

  const resetTilt = useCallback(() => {
    const wrap = wrapRef.current;
    const shell = shellRef.current;
    if (!wrap || !shell) return;
    shell.classList.remove("active");
    wrap.style.setProperty("--pointer-x", "50%");
    wrap.style.setProperty("--pointer-y", "50%");
    wrap.style.setProperty("--rotate-x", "0deg");
    wrap.style.setProperty("--rotate-y", "0deg");
  }, []);

  useEffect(() => {
    const shell = shellRef.current;
    if (!shell) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isCoarse = window.matchMedia("(pointer: coarse)").matches;
    if (prefersReduced || isCoarse) return;

    const handleEnter = (e: PointerEvent) => {
      shell.classList.add("active");
      setTilt(e.clientX, e.clientY);
    };
    const handleMove = (e: PointerEvent) => {
      setTilt(e.clientX, e.clientY);
    };

    shell.addEventListener("pointerenter", handleEnter);
    shell.addEventListener("pointermove", handleMove);
    shell.addEventListener("pointerleave", resetTilt);

    return () => {
      shell.removeEventListener("pointerenter", handleEnter);
      shell.removeEventListener("pointermove", handleMove);
      shell.removeEventListener("pointerleave", resetTilt);
    };
  }, [setTilt, resetTilt]);

  return (
    <div ref={wrapRef} className="pc-card-wrapper w-full max-w-md mx-auto">
      <div className="pc-behind" aria-hidden="true" />
      <div ref={shellRef} className="pc-card-shell">
        <div className="pc-card">
          <div className="pc-inside p-6 sm:p-7">
            <div className="pc-glare" aria-hidden="true" />

            {/* Top HUD Header */}
            <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-2.5">
                <span className="h-2 w-2 rounded-full bg-[#FF3333] shadow-[0_0_12px_#FF3333]" />
                <span className="font-mono-tech text-[10px] tracking-[0.28em] text-[#888888] uppercase">
                  IDENTITY DOSSIER
                </span>
              </div>
              <span className="font-mono-tech text-[10px] tracking-[0.2em] text-[#FF3333]">
                UNPAM · PPKn
              </span>
            </div>

            {/* Portrait Stage */}
            <div className="relative z-10 my-5 flex h-64 sm:h-72 items-center justify-center overflow-hidden rounded-2xl border border-white/[0.07] bg-gradient-to-b from-[#1a0505]/70 via-[#080808] to-[#050505]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute h-44 w-44 rounded-full bg-[#FF2020]/25 blur-[55px]"
              />
              <img
                src={SITE_CONFIG.assets.portrait}
                alt="Utsman Khuzaifi Abdillah"
                loading="lazy"
                className="portrait-fade-mask relative z-10 h-[138%] w-auto max-w-none object-contain drop-shadow-[0_0_24px_rgba(255,32,32,0.3)]"
              />
            </div>

            {/* Identity Strip */}
            <div className="relative z-10 flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-black/60 px-4 py-3 backdrop-blur-md">
              <div className="min-w-0">
                <p className="font-display text-sm font-bold tracking-tight text-[#F5F5F5] truncate">
                  {SITE_CONFIG.owner}
                </p>
                <p className="font-mono-tech text-[10px] tracking-[0.18em] text-[#888888] uppercase truncate">
                  {SITE_CONFIG.location}
                </p>
              </div>
              {onConnectClick && (
                <button
                  type="button"
                  onClick={onConnectClick}
                  data-cursor="interactive"
                  className="shrink-0 rounded-full border border-[#FF2020]/60 bg-[#FF2020]/15 px-3.5 py-1.5 font-mono-tech text-[10px] font-semibold tracking-[0.2em] text-[#F5F5F5] uppercase transition-all duration-300 hover:bg-[#FF2020] hover:text-[#050505] hover:shadow-[0_0_20px_rgba(255,32,32,0.5)]"
                >
                  Connect
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
