"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

interface PreloaderProps {
  onComplete: () => void;
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const numberRef = useRef<HTMLDivElement | null>(null);
  const [count, setCount] = useState(0);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      setCount(100);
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

    const safetyTimer = window.setTimeout(finish, 2800);
    const tracker = { value: 0 };

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ onComplete: finish });

      tl.fromTo(
        numberRef.current,
        { opacity: 0, scale: 0.92, y: 12 },
        { opacity: 1, scale: 1, y: 0, duration: 0.32, ease: "power3.out" }
      )
        .to(
          tracker,
          {
            value: 100,
            duration: 1.25,
            ease: "power2.inOut",
            onUpdate: () => {
              setCount(Math.round(tracker.value));
            },
          },
          "-=0.12"
        )
        .to(
          numberRef.current,
          {
            opacity: 0,
            y: -26,
            scale: 0.96,
            duration: 0.34,
            ease: "power3.in",
          },
          "+=0.08"
        )
        .to(
          overlayRef.current,
          {
            yPercent: -100,
            opacity: 0,
            duration: 0.62,
            ease: "power4.inOut",
          },
          "-=0.14"
        );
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
      aria-label={`Memuat portofolio ${count} persen`}
      className="preloader-overlay fixed inset-0 z-[120] flex flex-col items-center justify-center overflow-hidden bg-black px-6 select-none"
    >
      {/* Top Soft Cyan / Electric Blue / Indigo Aurora Glow */}
      <div
        aria-hidden="true"
        className="preloader-aurora pointer-events-none absolute -top-28 left-1/2 h-[320px] w-[125vw] max-w-[1400px] -translate-x-1/2 rounded-full blur-[95px]"
        style={{
          background:
            "radial-gradient(ellipse 60% 70% at 50% 20%, rgba(6, 182, 212, 0.45) 0%, rgba(37, 99, 235, 0.38) 38%, rgba(79, 70, 229, 0.24) 64%, transparent 82%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 left-1/2 h-[150px] w-[72vw] max-w-[820px] -translate-x-1/2 rounded-full blur-[65px]"
        style={{
          background:
            "radial-gradient(ellipse 65% 80% at 50% 0%, rgba(56, 189, 248, 0.55) 0%, rgba(37, 99, 235, 0.28) 55%, transparent 85%)",
        }}
      />

      {/* Centered Bold Counter (0 -> 100) */}
      <div ref={numberRef} className="relative z-10 flex flex-col items-center">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-12 rounded-full bg-blue-500/10 blur-[60px]"
        />
        <span className="relative font-sans text-[clamp(4.5rem,14vw,9rem)] font-black leading-none tracking-tighter tabular-nums text-white drop-shadow-[0_0_32px_rgba(56,189,248,0.28)]">
          {count}
        </span>
        <div className="mt-5 h-[2px] w-28 overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-blue-500 to-cyan-400 transition-[width] duration-75 ease-out"
            style={{ width: `${count}%` }}
          />
        </div>
      </div>

      {/* Discreet Accessible Skip Button */}
      <button
        type="button"
        onClick={() => {
          setDismissed(true);
          onComplete();
        }}
        className="absolute bottom-8 z-10 cursor-pointer rounded-full px-4 py-2 font-mono text-[11px] tracking-[0.22em] text-zinc-500 uppercase transition-colors hover:text-sky-300"
      >
        Skip
      </button>
    </div>
  );
}
