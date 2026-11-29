"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { SITE_CONFIG } from "@/data/portfolio";

interface PreloaderProps {
  onComplete: () => void;
}

const EMBERS = [
  { left: "10%", top: "22%", size: 4, delay: "0s" },
  { left: "24%", top: "76%", size: 3, delay: "0.4s" },
  { left: "40%", top: "16%", size: 5, delay: "0.8s" },
  { left: "64%", top: "82%", size: 4, delay: "0.2s" },
  { left: "80%", top: "26%", size: 3, delay: "0.6s" },
  { left: "89%", top: "68%", size: 5, delay: "1.0s" },
  { left: "16%", top: "52%", size: 3, delay: "1.2s" },
  { left: "74%", top: "48%", size: 4, delay: "0.5s" },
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

    const safetyTimer = window.setTimeout(finish, 3400);

    const counter = { value: 0 };
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: finish,
      });

      tl.fromTo(
        logoWrapRef.current,
        { opacity: 0, scale: 0.78, rotate: -10 },
        { opacity: 1, scale: 1, rotate: 0, duration: 0.65, ease: "power3.out" }
      )
        .fromTo(
          textRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" },
          "-=0.3"
        )
        .to(
          counter,
          {
            value: 100,
            duration: 1.35,
            ease: "power2.inOut",
            onUpdate: () => {
              setPercent(Math.round(counter.value));
            },
          },
          "-=0.2"
        )
        .to(overlayRef.current, {
          clipPath: "inset(0% 0% 100% 0%)",
          opacity: 0,
          duration: 0.68,
          ease: "power4.inOut",
          delay: 0.1,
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
      ? "CALIBRATING OPTICS"
      : percent < 75
        ? "MOUNTING NEON STAGE"
        : "EXPERIENCE READY";

  return (
    <div
      ref={overlayRef}
      role="status"
      aria-live="polite"
      aria-label="Memuat portfolio Utsman Khuzaifi Abdillah"
      className="preloader-overlay fixed inset-0 z-[120] flex flex-col items-center justify-center overflow-hidden bg-base-100 px-6"
      style={{ clipPath: "inset(0% 0% 0% 0%)" }}
    >
      {/* Animated Perspective Grid */}
      <div
        aria-hidden="true"
        className="cyber-grid pointer-events-none absolute inset-0 opacity-30 [mask-image:radial-gradient(circle_at_center,black_25%,transparent_78%)]"
      />

      {/* Ambient Crimson Volumetric Core */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-[440px] w-[440px] rounded-full bg-primary/18 blur-[140px]"
      />

      {/* Floating Glowing Embers */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {EMBERS.map((ember, i) => (
          <span
            key={i}
            className="absolute animate-pulse rounded-full bg-primary"
            style={{
              left: ember.left,
              top: ember.top,
              width: `${ember.size}px`,
              height: `${ember.size}px`,
              animationDelay: ember.delay,
              boxShadow: "0 0 14px #ff003c, 0 0 28px rgba(255,0,60,0.75)",
            }}
          />
        ))}
      </div>

      {/* UNPAM Emblem Inside DaisyUI Radial Progress + Counter-Rotating Orbit */}
      <div
        ref={logoWrapRef}
        className="relative z-10 mb-8 flex items-center justify-center"
      >
        <div
          aria-hidden="true"
          className="conic-red-ring-reverse absolute -inset-4 rounded-full p-[1.5px] opacity-60 [mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] [mask-composite:exclude]"
        />
        <div
          className="radial-progress text-primary"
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
          <div className="relative flex h-32 w-32 items-center justify-center overflow-hidden rounded-full border border-primary/40 bg-black p-2.5 shadow-[0_0_50px_rgba(255,0,60,0.34)]">
            <img
              src={SITE_CONFIG.assets.unpamLogo}
              alt="Logo Universitas Pamulang"
              className="h-full w-full object-contain"
            />
          </div>
        </div>
      </div>

      {/* HUD Typography & Telemetry Progress */}
      <div
        ref={textRef}
        className="relative z-10 flex w-full max-w-md flex-col items-center text-center"
      >
        <div className="inline-flex items-center gap-2.5 rounded-full border border-primary/35 bg-primary/10 px-4 py-1.5">
          <span className="inline-grid *:[grid-area:1/1]">
            <span className="status status-primary animate-ping" />
            <span className="status status-primary" />
          </span>
          <span className="font-mono-tech text-[10px] tracking-[0.34em] text-primary uppercase sm:text-xs">
            PREPARING DIGITAL EXPERIENCE
          </span>
        </div>

        <h2 className="mt-4 font-display text-xl font-extrabold tracking-[0.16em] text-base-content uppercase sm:text-2xl">
          UTSMAN KHUZAIFI ABDILLAH
        </h2>

        <progress
          className="progress progress-primary mt-7 h-1.5 w-full bg-white/10 shadow-[0_0_16px_rgba(255,0,60,0.45)]"
          value={percent}
          max={100}
        />

        <div className="mt-3 flex w-full items-center justify-between font-mono-tech text-xs">
          <span className="tracking-[0.22em] text-base-content/55 uppercase">
            {bootPhase}
          </span>
          <span className="text-sm font-bold tabular-nums text-base-content">
            {String(percent).padStart(3, "0")}%
          </span>
        </div>

        <button
          type="button"
          onClick={() => {
            setDismissed(true);
            onComplete();
          }}
          className="btn btn-ghost btn-xs mt-7 rounded-full font-mono-tech text-[10px] tracking-[0.28em] text-base-content/55 uppercase hover:text-primary"
        >
          Skip Intro →
        </button>
      </div>
    </div>
  );
}
