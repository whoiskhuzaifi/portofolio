"use client";

import { useEffect, useRef, useState } from "react";

export default function Cursor() {
  const outerRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const isCoarse = window.matchMedia("(pointer: coarse)").matches;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (isCoarse || prefersReduced) {
      setEnabled(false);
      return;
    }

    setEnabled(true);
    document.documentElement.classList.add("custom-cursor-ready");
    return () => {
      document.documentElement.classList.remove("custom-cursor-ready");
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const outer = outerRef.current;
    const dot = dotRef.current;
    if (!outer || !dot) return;

    let mx = -200;
    let my = -200;
    let cx = -200;
    let cy = -200;
    let scale = 1;
    let targetScale = 1;
    let isHovered = false;
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
    };

    const onPointerOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest("a, button, [data-cursor='interactive']")) {
        targetScale = 2.15;
        isHovered = true;
      } else {
        targetScale = 1;
        isHovered = false;
      }
    };

    const onMouseDown = () => {
      targetScale = isHovered ? 1.75 : 0.78;
    };

    const onMouseUp = () => {
      targetScale = isHovered ? 2.15 : 1;
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseover", onPointerOver, { passive: true });
    window.addEventListener("mousedown", onMouseDown, { passive: true });
    window.addEventListener("mouseup", onMouseUp, { passive: true });

    const frame = () => {
      rafId = window.requestAnimationFrame(frame);
      cx += (mx - cx) * 0.14;
      cy += (my - cy) * 0.14;
      scale += (targetScale - scale) * 0.14;

      outer.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -50%) scale(${scale})`;
      outer.style.borderColor = isHovered ? "rgba(255, 51, 51, 0.9)" : "rgba(245, 245, 245, 0.5)";
      outer.style.backgroundColor = isHovered ? "rgba(255, 32, 32, 0.14)" : "transparent";
      dot.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`;
    };
    rafId = window.requestAnimationFrame(frame);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onPointerOver);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={outerRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[9999] h-9 w-9 rounded-full border border-white/50 transition-colors duration-200"
        style={{
          willChange: "transform",
          boxShadow: "0 0 22px rgba(255, 32, 32, 0.25)",
        }}
      />
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[9999] h-1.5 w-1.5 rounded-full bg-[#FF3333]"
        style={{
          willChange: "transform",
          boxShadow: "0 0 10px #FF3333",
        }}
      />
    </>
  );
}
