"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { SITE_CONFIG } from "@/data/portfolio";

interface PreloaderProps {
  onComplete: () => void;
}

const AURORA_SPARKS = [
  { left: "11%", top: "22%", size: 4, delay: "0s", tone: "#38bdf8" },
  { left: "24%", top: "76%", size: 3, delay: "0.4s", tone: "#3b82f6" },
  { left: "41%", top: "16%", size: 5, delay: "0.8s", tone: "#06b6d4" },
  { left: "64%", top: "82%", size: 4, delay: "0.2s", tone: "#38bdf8" },
  { left: "80%", top: "26%", size: 3, delay: "0.6s", tone: "#2563eb" },
  { left: "89%", top: "68%", size: 5, delay: "1.0s", tone: "#38bdf8" },
  { left: "16%", top: "52%", size: 3, delay: "1.2s", tone: "#06b6d4" },
  { left: "74%", top: "48%", size: 4, delay: "0.5s", tone: "#3b82f6" },
];

export default function Preloader({ onComplete }: PreloaderProps) {
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const logoWrapRef = useRef<HTMLDivElement | null>(null);
  const textRef = useRef<HTMLDivElement | null>(null);
  const [percent, setPercent] = useState(0);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      setPercent(100);
      setDismissed(true);
      onComplete();
      return;
    }

    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      setDismissed(true);
      onComplete();
    };

    const safetyTimer = window.setTimeout(finish, 3200);

    const counter = { value: 0 };
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: finish,
      });

      tl.fromTo(
        logoWrapRef.current,
        { opacity: 0, scale: 0.82, rotate: -8 },
        { opacity: 1, scale: 1, rotate: 0, duration: 0.6, ease: "power3.out" }
      )
        .fromTo(
          textRef.current,
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.48, ease: "power3.out" },
          "-=0.28"
        )
        .to(
          counter,
          {
            value: 100,
            duration: 1.25,
            ease: "power2.inOut",
            onUpdate: () => {
              setPercent(Math.round(counter.value));
            },
          },
          "-=0.18"
        )
        .to(overlayRef.current, {
          clipPath: "inset(0% 0% 100% 0%)",
          opacity: 0,
          duration: 0.65,
          ease: "power4.inOut",
          delay: 0.08,
        });
    }, overlayRef);

    return () => {
      window.clearTimeout(safetyTimer);
      ctx.revert();
    };
  }, [onComplete]);

  if (dismissed) return null;

  const bootPhase =
    percent < 35
      ? "CALIBRATING AURORA FIELD"
      : percent < 75
        ? "REFRACTING LIQUID GLASS"
        : "EXPERIENCE READY";

  return (
    <div
      ref={overlayRef}
      role="status"
      aria-live="polite"
      aria-label="Memuat portfolio Utsman Khuzaifi Abdillah"
      className="preloader-overlay fixed inset-0 z-[120] flex flex-col items-center justify-center overflow-hidden bg-[#02040a] px-6"
      style={{ clipPath: "inset(0% 0% 0% 0%)" }}
    >
      {/* Animated Precision Aurora Grid */}
      <div
        aria-hidden="true"
        className="aurora-grid pointer-events-none absolute inset-0 opacity-35 [mask-image:radial-gradient(circle_at_center,black_25%,transparent_78%)]"
      />

      {/* Ambient Blue & Cyan Volumetric Core */}
      <div
        aria-hidden="true"
        className="aurora-blob-a pointer-events-none absolute h-[460px] w-[460px] rounded-full bg-[#2563eb]/22 blur-[145px]"
      />
      <div
        aria-hidden="true"
        className="aurora-blob-b pointer-events-none absolute h-[340px] w-[340px] translate-x-20 -translate-y-12 rounded-full bg-[#06b6d4]/18 blur-[130px]"
      />

      {/* Floating Aurora Starlight Particles */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {AURORA_SPARKS.map((spark, i) => (
          <span
            key={i}
            className="absolute animate-pulse rounded-full motion-reduce:animate-none"
            style={{
              left: spark.left,
              top: spark.top,
              width: `${spark.size}px`,
              height: `${spark.size}px`,
              backgroundColor: spark.tone,
              animationDelay: spark.delay,
              boxShadow: `0 0 14px ${spark.tone}, 0 0 28px rgba(37,99,235,0.75)`,
            }}
          />
        ))}
      </div>

      {/* UNPAM Emblem Inside Liquid Glass Orbital Medallion */}
      <div
        ref={logoWrapRef}
        className="relative z-10 mb-8 flex items-center justify-center"
      >
        <div
          aria-hidden="true"
          className="conic-aurora-ring-reverse absolute -inset-4 rounded-full p-[1.5px] opacity-70 [mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] [mask-composite:exclude]"
        />
        <div
          className="radial-progress text-[#38bdf8]"
          style={
            {
              "--value": percent,
              "--size": "9.75rem",
              "--thickness": "3px",
            } as React.CSSProperties
          }
          aria-valuenow={percent}
          role="progressbar"
        >
          <div className="liquid-glass-elevated relative flex h-32 w-32 items-center justify-center overflow-hidden rounded-full p-2.5 shadow-[0_0_54px_rgba(37,99,235,0.38)]">
            <img
              src={SITE_CONFIG.assets.unpamLogo}
              alt="Logo Universitas Pamulang"
              className="h-full w-full object-contain"
            />
          </div>
        </div>
      </div>

      {/* HUD Typography & Liquid Progress Telemetry */}
      <div
        ref={textRef}
        className="relative z-10 flex w-full max-w-md flex-col items-center text-center"
      >
        <div className="liquid-glass-pill inline-flex items-center gap-2.5 rounded-full px-4 py-1.5">
          <span className="inline-grid *:[grid-area:1/1]">
            <span className="status status-info animate-ping motion-reduce:animate-none" />
            <span className="status status-info" />
          </span>
          <span className="font-mono-tech text-[10px] tracking-[0.34em] text-[#38bdf8] uppercase sm:text-xs">
            PREPARING DIGITAL EXPERIENCE
          </span>
        </div>

        <h2 className="mt-4 font-display text-xl font-extrabold tracking-[0.16em] text-[#f8fafc] uppercase sm:text-2xl">
          UTSMAN KHUZAIFI ABDILLAH
        </h2>

        {/* Liquid Glass Progress Track */}
        <div className="mt-7 h-2 w-full overflow-hidden rounded-full border border-sky-200/15 bg-[#050814]/90 p-[2px] shadow-[inset_0_1px_2px_rgba(0,0,0,0.65)]">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#1e3a8a] via-[#2563eb] to-[#38bdf8] shadow-[0_0_18px_rgba(56,189,248,0.7)] transition-[width] duration-100 ease-out"
            style={{ width: `${percent}%` }}
          />
        </div>

        <div className="mt-3 flex w-full items-center justify-between font-mono-tech text-xs">
          <span className="tracking-[0.22em] text-[#94a3b8] uppercase">
            {bootPhase}
          </span>
          <span className="text-sm font-bold tabular-nums text-[#f8fafc]">
            {String(percent).padStart(3, "0")}%
          </span>
        </div>

        <button
          type="button"
          onClick={() => {
            setDismissed(true);
            onComplete();
          }}
          className="btn btn-ghost btn-sm mt-7 min-h-11 rounded-full px-5 font-mono-tech text-[10px] tracking-[0.28em] text-[#94a3b8] uppercase hover:bg-sky-400/10 hover:text-[#38bdf8]"
        >
          Skip Intro →
        </button>
      </div>
    </div>
  );
}
