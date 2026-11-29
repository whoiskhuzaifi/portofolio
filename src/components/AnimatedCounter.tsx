"use client";

import { useEffect, useRef, useState } from "react";

interface AnimatedCounterProps {
  value: number;
  pad?: number;
  suffix?: string;
  duration?: number;
  className?: string;
}

export default function AnimatedCounter({
  value,
  pad = 0,
  suffix = "",
  duration = 1200,
  className = "",
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [display, setDisplay] = useState(value);
  const hasRunRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || hasRunRef.current) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      hasRunRef.current = true;
      setDisplay(value);
      return;
    }

    let rafId = 0;

    const runAnimation = () => {
      if (hasRunRef.current) return;
      hasRunRef.current = true;

      const startValue = value >= 1000 ? Math.max(0, value - 35) : 0;
      const startTime = performance.now();

      const step = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(startValue + (value - startValue) * eased);
        setDisplay(current);
        if (progress < 1) {
          rafId = window.requestAnimationFrame(step);
        }
      };

      setDisplay(startValue);
      rafId = window.requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          runAnimation();
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(rafId);
    };
  }, [value, duration]);

  const formatted = pad > 0 ? String(display).padStart(pad, "0") : String(display);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {formatted}
      {suffix}
    </span>
  );
}
