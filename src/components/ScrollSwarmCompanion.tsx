"use client";

import { useEffect, useRef } from "react";

interface ScrollSwarmCompanionProps {
  enabled: boolean;
  activeSection: string;
}

interface ScrollAgent {
  name: string;
  color: string;
  textColor: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  homeSide: "left" | "right";
  laneY: number;
  trail: Array<{ x: number; y: number }>;
  opacity: number;
  tilt: number;
  thresholdSpeed: number;
}

const SCROLL_AGENTS_SPEC: Array<{
  name: string;
  color: string;
  textColor: string;
  homeSide: "left" | "right";
  laneY: number;
  thresholdSpeed: number;
}> = [
  { name: "Khuzaifi", color: "#38bdf8", textColor: "#030712", homeSide: "right", laneY: 0.3, thresholdSpeed: 0 },
  { name: "Motion", color: "#fb7185", textColor: "#ffffff", homeSide: "left", laneY: 0.56, thresholdSpeed: 0 },
  { name: "Antigravity", color: "#06b6d4", textColor: "#030712", homeSide: "right", laneY: 0.68, thresholdSpeed: 380 },
  { name: "Layout", color: "#818cf8", textColor: "#ffffff", homeSide: "left", laneY: 0.28, thresholdSpeed: 720 },
  { name: "Shader", color: "#a78bfa", textColor: "#030712", homeSide: "right", laneY: 0.48, thresholdSpeed: 1050 },
];

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.lineTo(x + w - rad, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
  ctx.lineTo(x + w, y + h - rad);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
  ctx.lineTo(x + rad, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
  ctx.lineTo(x, y + rad);
  ctx.quadraticCurveTo(x, y, x + rad, y);
  ctx.closePath();
}

export default function ScrollSwarmCompanion({
  enabled,
  activeSection,
}: ScrollSwarmCompanionProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const sectionRef = useRef<string>(activeSection);

  useEffect(() => {
    sectionRef.current = activeSection;
  }, [activeSection]);

  useEffect(() => {
    if (!enabled) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let isMobile = width < 768;

    const syncSize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      isMobile = width < 768;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
    };
    syncSize();

    const activeSpecs = isMobile
      ? SCROLL_AGENTS_SPEC.slice(0, 2)
      : SCROLL_AGENTS_SPEC;

    const agents: ScrollAgent[] = activeSpecs.map((spec) => ({
      ...spec,
      x: spec.homeSide === "right" ? width + 48 : -48,
      y: height * spec.laneY,
      vx: 0,
      vy: 0,
      trail: [],
      opacity: 0,
      tilt: 0,
    }));

    let lastScrollY = window.scrollY;
    let lastScrollTime = performance.now();
    let scrollVelocity = 0;
    let smoothVelocity = 0;
    let peakEnergy = 0;
    let hudOpacity = 0;
    let rafId = 0;
    let lastFrameTime = performance.now();

    const updateTopProgressBar = () => {
      if (!progressBarRef.current) return;
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const ratio = clamp(window.scrollY / maxScroll, 0, 1);
      progressBarRef.current.style.transform = `scaleX(${ratio.toFixed(4)})`;
    };
    updateTopProgressBar();

    const drawFrame = (now: number) => {
      const dt = Math.min((now - lastFrameTime) / 1000, 0.05);
      lastFrameTime = now;

      const timeSinceScroll = (now - lastScrollTime) / 1000;
      const isScrolling = timeSinceScroll < 0.42;

      // Decay velocity smoothly when user stops scrolling
      if (timeSinceScroll > 0.08) {
        scrollVelocity *= Math.exp(-dt * 9);
      }
      smoothVelocity = lerp(smoothVelocity, scrollVelocity, 1 - Math.exp(-dt * 12));
      const absSpeed = Math.abs(smoothVelocity);

      peakEnergy = isScrolling
        ? Math.max(peakEnergy * Math.exp(-dt * 1.4), clamp(absSpeed / 1100, 0.35, 1))
        : peakEnergy * Math.exp(-dt * 3.8);

      const targetHud = isScrolling ? 0.92 : 0;
      hudOpacity = lerp(hudOpacity, targetHud, 1 - Math.exp(-dt * 9));

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      // Subtle right-edge Figma scroll telemetry ruler while scrolling
      if (hudOpacity > 0.02 && !isMobile) {
        const docH = Math.max(1, document.documentElement.scrollHeight - height);
        const scrollRatio = clamp(window.scrollY / docH, 0, 1);
        const railTop = height * 0.2;
        const railH = height * 0.6;
        const railX = width - 16;
        const markerY = railTop + railH * scrollRatio;

        ctx.save();
        ctx.globalAlpha = hudOpacity * 0.72;
        ctx.strokeStyle = "rgba(148, 163, 184, 0.25)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(railX, railTop);
        ctx.lineTo(railX, railTop + railH);
        ctx.stroke();

        // Active glowing progress segment along rail
        ctx.strokeStyle = "#38bdf8";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(railX, railTop);
        ctx.lineTo(railX, markerY);
        ctx.stroke();

        // Live scroll coordinate pill (y: 1240px · ABOUT)
        const secLabel = (sectionRef.current || "home").toUpperCase();
        const tag = `${secLabel} · ${Math.round(window.scrollY)}px`;
        ctx.font = '600 9.5px "JetBrains Mono", ui-monospace, monospace';
        const tw = ctx.measureText(tag).width + 14;
        const th = 19;
        const tx = railX - tw - 10;
        const ty = clamp(markerY - th / 2, railTop, railTop + railH - th);

        drawRoundedRect(ctx, tx, ty, tw, th, 5);
        ctx.fillStyle = "rgba(7, 11, 22, 0.92)";
        ctx.fill();
        ctx.strokeStyle = "rgba(56, 189, 248, 0.45)";
        ctx.lineWidth = 1;
        ctx.stroke();

        ctx.fillStyle = "#7dd3fc";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(tag, tx + tw / 2, ty + th / 2 + 0.5);
        ctx.restore();
      }

      // Step and draw Scroll-Chasing Swarm Cursors
      const scrollDir = Math.sign(smoothVelocity) || 1;
      let anyVisible = hudOpacity > 0.02;

      for (let i = 0; i < agents.length; i++) {
        const ag = agents[i];
        const unlockedBySpeed = isScrolling && absSpeed >= ag.thresholdSpeed * 0.65;
        const activeNow = unlockedBySpeed || (isScrolling && i < 2);

        const edgeMargin = isMobile ? 22 : 44;
        const waveX = Math.sin(now * 0.004 + i * 1.9) * (isMobile ? 16 : 36);
        const insideX =
          ag.homeSide === "right"
            ? width - edgeMargin - (i % 2) * 38 - Math.abs(waveX)
            : edgeMargin + (i % 2) * 34 + Math.abs(waveX);
        const outsideX = ag.homeSide === "right" ? width + 64 : -92;

        // Cursors chase scroll momentum vertically with natural spring lag!
        const verticalDrift = clamp(smoothVelocity * 0.14, -140, 140);
        const targetX = activeNow ? insideX : outsideX;
        const targetY = clamp(
          height * ag.laneY +
            verticalDrift +
            Math.cos(now * 0.0032 + i * 2.1) * 24 * scrollDir,
          64,
          height - 84
        );

        const k = activeNow ? 120 : 65;
        const damp = activeNow ? 15 : 13;
        const ax = (targetX - ag.x) * k - ag.vx * damp;
        const ay = (targetY - ag.y) * k - ag.vy * damp;

        ag.vx += ax * dt;
        ag.vy += ay * dt;
        ag.x += ag.vx * dt;
        ag.y += ag.vy * dt;

        const targetAlpha = activeNow ? (isMobile ? 0.62 : 0.82) : 0;
        ag.opacity = lerp(ag.opacity, targetAlpha, 1 - Math.exp(-dt * (activeNow ? 9 : 6)));
        ag.tilt = lerp(ag.tilt, clamp(ag.vx * 0.0005, -0.25, 0.25), 0.18);

        if (ag.opacity > 0.02) {
          anyVisible = true;
          const last = ag.trail[ag.trail.length - 1];
          if (!last || Math.hypot(ag.x - last.x, ag.y - last.y) > 2.5) {
            ag.trail.push({ x: ag.x, y: ag.y });
            if (ag.trail.length > 12) ag.trail.shift();
          }

          // Motion trail
          if (ag.trail.length > 2) {
            ctx.save();
            ctx.lineCap = "round";
            for (let t = 1; t < ag.trail.length; t++) {
              const ratio = t / ag.trail.length;
              ctx.beginPath();
              ctx.moveTo(ag.trail[t - 1].x, ag.trail[t - 1].y);
              ctx.lineTo(ag.trail[t].x, ag.trail[t].y);
              ctx.strokeStyle = ag.color;
              ctx.globalAlpha = ratio * 0.3 * ag.opacity;
              ctx.lineWidth = ratio * 2.2;
              ctx.stroke();
            }
            ctx.restore();
          }

          // Miniature sleek Figma multiplayer cursor + label
          ctx.save();
          ctx.globalAlpha = ag.opacity;
          ctx.translate(ag.x, ag.y);
          ctx.scale(0.88, 0.88);

          ctx.save();
          ctx.rotate(ag.tilt);
          ctx.shadowColor = "rgba(0, 0, 0, 0.5)";
          ctx.shadowBlur = 8;
          ctx.shadowOffsetY = 2;

          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(0, 15.5);
          ctx.lineTo(4.2, 12);
          ctx.lineTo(7.4, 18);
          ctx.lineTo(9.6, 16.8);
          ctx.lineTo(6.4, 11);
          ctx.lineTo(12, 11);
          ctx.closePath();

          ctx.fillStyle = ag.color;
          ctx.fill();
          ctx.lineWidth = 1.4;
          ctx.strokeStyle = "#ffffff";
          ctx.stroke();
          ctx.restore();

          // Name tag pill
          ctx.font = '700 10px "Inter", system-ui, sans-serif';
          const lw = ctx.measureText(ag.name).width;
          const pw = lw + 12;
          const ph = 18;
          const px = ag.homeSide === "right" ? -pw - 6 : 11;
          const py = 13;

          drawRoundedRect(ctx, px, py, pw, ph, 5);
          ctx.fillStyle = ag.color;
          ctx.fill();

          ctx.fillStyle = ag.textColor;
          ctx.textAlign = "left";
          ctx.textBaseline = "middle";
          ctx.fillText(ag.name, px + 6, py + ph / 2 + 0.5);
          ctx.restore();
        } else if (ag.trail.length > 0) {
          ag.trail.length = 0;
        }
      }

      ctx.restore();

      // Sleep loop completely at 0% CPU when idle and faded out!
      if (anyVisible || isScrolling || peakEnergy > 0.02) {
        rafId = window.requestAnimationFrame(drawFrame);
      } else {
        rafId = 0;
      }
    };

    const wakeLoop = () => {
      if (rafId === 0) {
        lastFrameTime = performance.now();
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    const onScroll = () => {
      const now = performance.now();
      const curY = window.scrollY;
      const dt = Math.max((now - lastScrollTime) / 1000, 0.008);
      const delta = curY - lastScrollY;
      lastScrollY = curY;
      lastScrollTime = now;

      if (Math.abs(delta) > 0.5) {
        scrollVelocity = clamp(delta / dt, -2600, 2600);
        wakeLoop();
      }
      updateTopProgressBar();
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", syncSize, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", syncSize);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      {/* Top Neon-Cyan Scroll Progress Beam */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-[90] h-[2px] bg-white/[0.04]"
      >
        <div
          ref={progressBarRef}
          className="h-full w-full origin-left scale-x-0 bg-gradient-to-r from-indigo-500 via-blue-500 to-cyan-300 shadow-[0_0_14px_rgba(56,189,248,0.85)] will-change-transform"
        />
      </div>

      {/* Velocity-Reactive Scroll-Chasing Swarm Cursors & Right Telemetry Rail */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[85] block h-full w-full"
      />
    </>
  );
}
