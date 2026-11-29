"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { SITE_CONFIG } from "@/data/portfolio";

interface PreloaderProps {
  onComplete: () => void;
}

const EMBERS = [
  { left: "12%", top: "24%", size: 4, delay: "0s" },
  { left: "26%", top: "74%", size: 3, delay: "0.4s" },
  { left: "42%", top: "18%", size: 5, delay: "0.8s" },
  { left: "63%", top: "82%", size: 4, delay: "0.2s" },
  { left: "78%", top: "28%", size: 3, delay: "0.6s" },
  { left: "88%", top: "66%", size: 5, delay: "1.0s" },
  { left: "18%", top: "52%", size: 3, delay: "1.2s" },
  { left: "72%", top: "48%", size: 4, delay: "0.5s" },
];

export default function Preloader({ onComplete }: PreloaderProps) {
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const logoWrapRef = useRef<HTMLDivElement | null>(null);
  const textRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const [percent, setPercent] = useState(0);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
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

    // Hard fail-safe timer: never trap the user in loading
    const safetyTimer = window.setTimeout(finish, 3600);

    const counter = { value: 0 };
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: finish,
      });

      tl.fromTo(
        logoWrapRef.current,
        { opacity: 0, scale: 0.82 },
        { opacity: 1, scale: 1, duration: 0.65, ease: "power3.out" }
      )
        .fromTo(
          textRef.current,
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.55, ease: "power3.out" },
          "-=0.3"
        )
        .to(
          counter,
          {
            value: 100,
            duration: 1.45,
            ease: "power2.inOut",
            onUpdate: () => {
              const v = Math.round(counter.value);
              setPercent(v);
              if (progressBarRef.current) {
                progressBarRef.current.style.transform = `scaleX(${v / 100})`;
              }
            },
          },
          "-=0.25"
        )
        .to(overlayRef.current, {
          clipPath: "inset(0% 0% 100% 0%)",
          opacity: 0,
          duration: 0.7,
          ease: "power4.inOut",
          delay: 0.12,
        });
    }, overlayRef);

    return () => {
      window.clearTimeout(safetyTimer);
      ctx.revert();
    };
  }, [onComplete]);

  if (dismissed) return null;

  return (
    <div
      ref={overlayRef}
      role="status"
      aria-live="polite"
      aria-label="Memuat portfolio Utsman Khuzaifi Abdillah"
      className="preloader-overlay fixed inset-0 z-[120] flex flex-col items-center justify-center overflow-hidden bg-[#050505] px-6"
      style={{ clipPath: "inset(0% 0% 0% 0%)" }}
    >
      {/* Ambient crimson glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-[420px] w-[420px] rounded-full bg-[#FF2020]/15 blur-[130px]"
      />

      {/* Red glowing floating particles */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {EMBERS.map((ember, i) => (
          <span
            key={i}
            className="absolute animate-pulse rounded-full bg-[#FF3333]"
            style={{
              left: ember.left,
              top: ember.top,
              width: `${ember.size}px`,
              height: `${ember.size}px`,
              animationDelay: ember.delay,
              boxShadow: "0 0 14px #FF3333, 0 0 28px rgba(255,32,32,0.7)",
            }}
          />
        ))}
      </div>

      {/* UNPAM Emblem with rotating neon ring */}
      <div ref={logoWrapRef} className="relative z-10 mb-8 flex items-center justify-center">
        <div className="conic-red-ring absolute -inset-[3px] rounded-full opacity-90 blur-[1px]" />
        <div className="relative flex h-28 w-28 sm:h-32 sm:w-32 items-center justify-center overflow-hidden rounded-full border border-[#FF2020]/40 bg-black p-2 shadow-[0_0_45px_rgba(255,32,32,0.3)]">
          <img
            src={SITE_CONFIG.assets.unpamLogo}
            alt="Logo Universitas Pamulang"
            className="h-full w-full object-contain"
          />
        </div>
      </div>

      {/* Futuristic Loader Copy */}
      <div ref={textRef} className="relative z-10 flex w-full max-w-md flex-col items-center text-center">
        <p className="font-mono-tech text-[10px] sm:text-xs tracking-[0.38em] text-[#FF3333] uppercase">
          PREPARING DIGITAL EXPERIENCE
        </p>
        <h2 className="mt-3 font-display text-xl sm:text-2xl font-extrabold tracking-[0.16em] text-[#F5F5F5] uppercase">
          UTSMAN KHUZAIFI ABDILLAH
        </h2>

        {/* Progress Bar */}
        <div className="mt-7 h-[2px] w-full overflow-hidden rounded-full bg-white/10">
          <div
            ref={progressBarRef}
            className="h-full origin-left bg-gradient-to-r from-[#650000] via-[#FF2020] to-[#FF3333] shadow-[0_0_16px_#FF3333]"
            style={{ transform: "scaleX(0)" }}
          />
        </div>

        <div className="mt-3 flex w-full items-center justify-between font-mono-tech text-xs">
          <span className="tracking-[0.22em] text-[#888888] uppercase">
            SYSTEM INIT
          </span>
          <span className="text-sm font-semibold tabular-nums text-[#F5F5F5]">
            {String(percent).padStart(3, "0")}%
          </span>
        </div>

        <button
          type="button"
          onClick={() => {
            setDismissed(true);
            onComplete();
          }}
          className="mt-8 font-mono-tech text-[10px] tracking-[0.3em] text-[#888888] uppercase transition-colors hover:text-[#FF3333]"
        >
          Skip Intro →
        </button>
      </div>
    </div>
  );
}
