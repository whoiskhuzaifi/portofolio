"use client";

import { useEffect, useRef } from "react";

type LeafShape = "willow" | "maple" | "oval";

interface LeafParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  depth: number;
  angle: number;
  spin: number;
  swayPhase: number;
  swayFreq: number;
  swayAmp: number;
  flipPhase: number;
  flipSpeed: number;
  shape: LeafShape;
  colorTop: string;
  colorBottom: string;
  veinColor: string;
  baseAlpha: number;
}

// Moonlit botanical palette harmonized with Midnight Aurora dark canvas
const LEAF_PALETTES = [
  { top: "#38bdf8", bottom: "#1d4ed8", vein: "rgba(224, 242, 254, 0.55)" }, // Sky-Electric Blue
  { top: "#34d399", bottom: "#0f766e", vein: "rgba(209, 250, 229, 0.52)" }, // Moonlit Emerald
  { top: "#22d3ee", bottom: "#0e7490", vein: "rgba(207, 250, 254, 0.55)" }, // Luminous Cyan
  { top: "#a5b4fc", bottom: "#4338ca", vein: "rgba(224, 231, 255, 0.5)" },  // Indigo Mist
  { top: "#fbbf24", bottom: "#b45309", vein: "rgba(254, 243, 199, 0.5)" },  // Warm Autumn Gold
  { top: "#fb7185", bottom: "#9f1239", vein: "rgba(255, 228, 230, 0.48)" }, // Soft Sakura Rose
];

const SHAPES: LeafShape[] = ["willow", "oval", "maple", "willow", "oval"];

function rand(min: number, max: number): number {
  return min + Math.random() * (max - min);
}

function createLeaf(width: number, height: number, scatterY: boolean): LeafParticle {
  const depth = rand(0.38, 1);
  const palette = LEAF_PALETTES[Math.floor(Math.random() * LEAF_PALETTES.length)];
  const shape = SHAPES[Math.floor(Math.random() * SHAPES.length)];

  return {
    x: rand(-40, width + 40),
    y: scatterY ? rand(-60, height + 20) : rand(-90, -24),
    vx: rand(-8, 16) * depth,
    vy: rand(22, 48) * (0.45 + depth * 0.65),
    size: rand(10, 20) * (0.55 + depth * 0.55),
    depth,
    angle: rand(0, Math.PI * 2),
    spin: rand(-0.9, 0.9),
    swayPhase: rand(0, Math.PI * 2),
    swayFreq: rand(0.7, 1.5),
    swayAmp: rand(14, 34) * depth,
    flipPhase: rand(0, Math.PI * 2),
    flipSpeed: rand(1.1, 2.3),
    shape,
    colorTop: palette.top,
    colorBottom: palette.bottom,
    veinColor: palette.vein,
    baseAlpha: rand(0.22, 0.56) * (0.55 + depth * 0.5),
  };
}

function drawLeaf(ctx: CanvasRenderingContext2D, leaf: LeafParticle): void {
  const s = leaf.size;
  const flutter = 0.28 + 0.72 * Math.abs(Math.cos(leaf.flipPhase));

  ctx.save();
  ctx.translate(leaf.x, leaf.y);
  ctx.rotate(leaf.angle);
  ctx.scale(1, flutter);
  ctx.globalAlpha = leaf.baseAlpha;

  const grad = ctx.createLinearGradient(0, -s, 0, s);
  grad.addColorStop(0, leaf.colorTop);
  grad.addColorStop(1, leaf.colorBottom);
  ctx.fillStyle = grad;

  if (leaf.shape === "willow") {
    // Graceful pointed botanical leaf
    ctx.beginPath();
    ctx.moveTo(0, -s * 1.15);
    ctx.bezierCurveTo(s * 0.62, -s * 0.52, s * 0.58, s * 0.52, 0, s * 1.02);
    ctx.bezierCurveTo(-s * 0.58, s * 0.52, -s * 0.62, -s * 0.52, 0, -s * 1.15);
    ctx.closePath();
    ctx.fill();

    // Stem + central midrib vein
    ctx.strokeStyle = leaf.veinColor;
    ctx.lineWidth = Math.max(0.7, s * 0.06);
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(0, -s * 0.92);
    ctx.lineTo(0, s * 1.24);
    ctx.moveTo(0, -s * 0.22);
    ctx.lineTo(s * 0.28, -s * 0.45);
    ctx.moveTo(0, s * 0.14);
    ctx.lineTo(-s * 0.3, -s * 0.12);
    ctx.stroke();
  } else if (leaf.shape === "maple") {
    // Delicate 3-lobed autumn leaf silhouette
    ctx.beginPath();
    ctx.moveTo(0, -s * 1.15);
    ctx.quadraticCurveTo(s * 0.26, -s * 0.48, s * 0.9, -s * 0.42);
    ctx.quadraticCurveTo(s * 0.5, -s * 0.02, s * 0.68, s * 0.42);
    ctx.quadraticCurveTo(s * 0.22, s * 0.34, 0, s * 0.85);
    ctx.quadraticCurveTo(-s * 0.22, s * 0.34, -s * 0.68, s * 0.42);
    ctx.quadraticCurveTo(-s * 0.5, -s * 0.02, -s * 0.9, -s * 0.42);
    ctx.quadraticCurveTo(-s * 0.26, -s * 0.48, 0, -s * 1.15);
    ctx.closePath();
    ctx.fill();

    // Central + side lobe veins
    ctx.strokeStyle = leaf.veinColor;
    ctx.lineWidth = Math.max(0.7, s * 0.06);
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(0, -s * 0.88);
    ctx.lineTo(0, s * 1.2);
    ctx.moveTo(0, s * 0.18);
    ctx.lineTo(s * 0.56, -s * 0.22);
    ctx.moveTo(0, s * 0.18);
    ctx.lineTo(-s * 0.56, -s * 0.22);
    ctx.stroke();
  } else {
    // Soft curved petal-leaf
    ctx.beginPath();
    ctx.moveTo(0, -s * 0.95);
    ctx.bezierCurveTo(s * 0.85, -s * 0.65, s * 0.82, s * 0.62, 0, s * 0.92);
    ctx.bezierCurveTo(-s * 0.82, s * 0.62, -s * 0.85, -s * 0.65, 0, -s * 0.95);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = leaf.veinColor;
    ctx.lineWidth = Math.max(0.65, s * 0.055);
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(0, -s * 0.72);
    ctx.quadraticCurveTo(s * 0.08, 0, 0, s * 1.15);
    ctx.stroke();
  }

  ctx.restore();
}

export default function FallingLeavesCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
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

    const syncSize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
    };
    syncSize();

    const targetCount = width < 640 ? 18 : width < 1024 ? 26 : 36;
    const leaves: LeafParticle[] = Array.from({ length: targetCount }, () =>
      createLeaf(width, height, true)
    );

    // Subtle interactive wind gust from mouse horizontal motion & gentle scroll parallax
    let pointerWind = 0;
    let lastPointerX = width * 0.5;
    let lastScrollY = window.scrollY;
    let scrollImpulse = 0;

    const onPointerMove = (e: PointerEvent) => {
      const dx = e.clientX - lastPointerX;
      lastPointerX = e.clientX;
      pointerWind = Math.max(-45, Math.min(45, pointerWind + dx * 0.35));
    };

    const onScroll = () => {
      const curY = window.scrollY;
      const dy = curY - lastScrollY;
      lastScrollY = curY;
      scrollImpulse = Math.max(-90, Math.min(90, scrollImpulse - dy * 0.22));
    };

    let rafId = 0;
    let isTabVisible = !document.hidden;
    let lastTime = performance.now();
    let elapsed = 0;

    const tick = (now: number) => {
      if (!isTabVisible) {
        rafId = 0;
        return;
      }
      rafId = window.requestAnimationFrame(tick);

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      elapsed += dt;

      // Decay wind & scroll impulses smoothly
      pointerWind *= Math.exp(-dt * 2.8);
      scrollImpulse *= Math.exp(-dt * 5.2);

      // Gentle ambient breeze wave
      const ambientWind = Math.sin(elapsed * 0.42) * 14 + 6;

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < leaves.length; i++) {
        const leaf = leaves[i];
        const swayX =
          Math.cos(elapsed * leaf.swayFreq + leaf.swayPhase) * leaf.swayAmp;

        leaf.x += (leaf.vx + ambientWind * leaf.depth + pointerWind * leaf.depth + swayX * 0.65) * dt;
        leaf.y += (leaf.vy + scrollImpulse * leaf.depth) * dt;
        leaf.angle += (leaf.spin + Math.sin(elapsed + leaf.swayPhase) * 0.35) * dt;
        leaf.flipPhase += leaf.flipSpeed * dt;

        // Recycle smoothly once leaf drifts below bottom or far off-sides
        if (leaf.y > height + 50) {
          leaves[i] = createLeaf(width, height, false);
        } else if (leaf.y < -120) {
          leaf.y = height + 36;
        }
        if (leaf.x > width + 70) {
          leaf.x = -50;
        } else if (leaf.x < -70) {
          leaf.x = width + 50;
        }

        drawLeaf(ctx, leaf);
      }

      ctx.restore();
    };

    const onVisibilityChange = () => {
      isTabVisible = !document.hidden;
      if (isTabVisible && rafId === 0) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(tick);
      }
    };

    window.addEventListener("resize", syncSize, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);

    rafId = window.requestAnimationFrame(tick);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", syncSize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[2] block h-full w-full"
    />
  );
}
