"use client";

import { useEffect, useRef, useState } from "react";

export default function Cursor() {
  const outerRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);
  const labelRef = useRef<HTMLSpanElement | null>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const isCoarse = window.matchMedia("(pointer: coarse)").matches;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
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
    const labelEl = labelRef.current;
    if (!outer || !dot || !labelEl) return;

    let mx = -200;
    let my = -200;
    let cx = -200;
    let cy = -200;
    let scale = 1;
    let targetScale = 1;
    let isHovered = false;
    let isVisible = false;
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      if (!isVisible) {
        isVisible = true;
        outer.style.opacity = "1";
        dot.style.opacity = "1";
      }
    };

    const onLeaveWindow = () => {
      isVisible = false;
      outer.style.opacity = "0";
      dot.style.opacity = "0";
    };

    const onPointerOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const interactive = target?.closest(
        "a, button, [role='tab'], [role='button'], [data-cursor='interactive']"
      ) as HTMLElement | null;

      if (interactive) {
        const customLabel = interactive.getAttribute("data-cursor-label") || "";
        labelEl.textContent = customLabel;
        labelEl.style.opacity = customLabel ? "1" : "0";
        targetScale = customLabel ? 2.4 : 1.92;
        isHovered = true;
      } else {
        labelEl.textContent = "";
        labelEl.style.opacity = "0";
        targetScale = 1;
        isHovered = false;
      }
    };

    const onMouseDown = () => {
      targetScale = isHovered ? 1.52 : 0.72;
    };

    const onMouseUp = () => {
      targetScale = isHovered ? (labelEl.textContent ? 2.4 : 1.92) : 1;
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeaveWindow, { passive: true });
    document.addEventListener("mouseover", onPointerOver, { passive: true });
    window.addEventListener("mousedown", onMouseDown, { passive: true });
    window.addEventListener("mouseup", onMouseUp, { passive: true });

    const frame = () => {
      rafId = window.requestAnimationFrame(frame);
      cx += (mx - cx) * 0.16;
      cy += (my - cy) * 0.16;
      scale += (targetScale - scale) * 0.17;

      outer.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -50%) scale(${scale})`;
      outer.style.borderColor = isHovered
        ? "rgba(56, 189, 248, 0.92)"
        : "rgba(186, 230, 253, 0.36)";
      outer.style.backgroundColor = isHovered
        ? "rgba(37, 99, 235, 0.22)"
        : "rgba(56, 189, 248, 0.04)";
      dot.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`;
    };
    rafId = window.requestAnimationFrame(frame);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeaveWindow);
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
        className="pointer-events-none fixed left-0 top-0 z-[9999] flex h-10 w-10 items-center justify-center rounded-full border border-sky-200/40 opacity-0 backdrop-blur-[2px] transition-[border-color,background-color,opacity] duration-200"
        style={{
          willChange: "transform",
          boxShadow:
            "0 0 28px rgba(56, 189, 248, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.25)",
        }}
      >
        <span
          ref={labelRef}
          className="font-mono-tech text-[4.5px] font-bold tracking-[0.2em] text-sky-50 uppercase opacity-0 transition-opacity duration-150"
        />
      </div>
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[9999] h-1.5 w-1.5 rounded-full bg-[#38bdf8] opacity-0 transition-opacity duration-200"
        style={{
          willChange: "transform",
          boxShadow: "0 0 12px #38bdf8, 0 0 24px rgba(37, 99, 235, 0.9)",
        }}
      />
    </>
  );
}
