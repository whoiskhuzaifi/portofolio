"use client";

import { useCallback, useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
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
    wrap.style.setProperty("--rotate-x", `${(-(cx / 5.5)).toFixed(2)}deg`);
    wrap.style.setProperty("--rotate-y", `${(cy / 5.5).toFixed(2)}deg`);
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
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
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
    <div ref={wrapRef} className="pc-card-wrapper mx-auto w-full max-w-md">
      <div className="pc-behind" aria-hidden="true" />
      <div ref={shellRef} className="pc-card-shell">
        <div className="pc-card">
          <div className="pc-inside p-6 sm:p-7">
            <div className="pc-glare" aria-hidden="true" />

            {/* Top HUD Header */}
            <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-2.5">
                <span className="inline-grid *:[grid-area:1/1]">
                  <span className="status status-primary status-xs animate-ping" />
                  <span className="status status-primary status-xs" />
                </span>
                <span className="font-mono-tech text-[10px] tracking-[0.28em] text-base-content/65 uppercase">
                  IDENTITY DOSSIER
                </span>
              </div>
              <span className="badge badge-soft badge-primary badge-xs font-mono-tech tracking-[0.2em]">
                UNPAM · PPKn
              </span>
            </div>

            {/* Holographic Portrait Stage */}
            <div className="relative z-10 my-5 flex h-68 items-center justify-center overflow-hidden rounded-2xl border border-primary/20 bg-gradient-to-b from-[#250410]/70 via-[#0a0a0f] to-[#050505] sm:h-76">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute h-48 w-48 rounded-full bg-primary/28 blur-[60px]"
              />
              <div
                aria-hidden="true"
                className="scan-beam pointer-events-none absolute inset-x-0 top-0 h-24 opacity-60"
              />
              <img
                src={SITE_CONFIG.assets.portrait}
                alt="Utsman Khuzaifi Abdillah"
                loading="lazy"
                className="portrait-fade-mask relative z-10 h-[138%] w-auto max-w-none object-contain drop-shadow-[0_0_28px_rgba(255,0,60,0.38)]"
              />
            </div>

            {/* Identity Strip */}
            <div className="relative z-10 flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-base-100/75 px-4 py-3.5 backdrop-blur-md">
              <div className="min-w-0">
                <p className="truncate font-display text-sm font-bold tracking-tight text-base-content">
                  {SITE_CONFIG.owner}
                </p>
                <p className="truncate font-mono-tech text-[10px] tracking-[0.18em] text-base-content/55 uppercase">
                  {SITE_CONFIG.location}
                </p>
              </div>
              {onConnectClick && (
                <button
                  type="button"
                  onClick={onConnectClick}
                  data-cursor="interactive"
                  data-cursor-label="PING"
                  className="btn btn-primary btn-xs shrink-0 rounded-full px-3.5 font-mono-tech text-[10px] tracking-[0.18em] uppercase shadow-[0_0_18px_rgba(255,0,60,0.45)]"
                >
                  <span>Connect</span>
                  <ArrowUpRight className="h-3 w-3" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
