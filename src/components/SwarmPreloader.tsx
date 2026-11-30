"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { FastForward, Play, Volume2, VolumeX, X } from "lucide-react";
import { SITE_CONFIG } from "@/data/portfolio";
import { SwarmAudioEngine } from "@/lib/swarmAudio";

interface SwarmPreloaderProps {
  active: boolean;
  isReplay?: boolean;
  onComplete: () => void;
}

type CursorTool = "pointer" | "crosshair" | "text" | "pen" | "duplicate";

interface TargetRect {
  key: string;
  el: HTMLElement;
  x: number;
  y: number;
  w: number;
  h: number;
  radius: number;
  fontSize?: number;
  fontWeight?: string;
  lineHeight?: number;
  text?: string;
  inViewport: boolean;
}

interface AgentConfig {
  id: string;
  name: string;
  color: string;
  textColor: string;
}

interface BoidAgent extends AgentConfig {
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetX: number;
  targetY: number;
  tool: CursorTool;
  trail: Array<{ x: number; y: number }>;
  tilt: number;
  scale: number;
  opacity: number;
  clicking: number;
  springK: number;
  damping: number;
}

interface LockPulse {
  x: number;
  y: number;
  w: number;
  h: number;
  radius: number;
  color: string;
  bornAt: number;
  duration: number;
}

interface ClickRipple {
  x: number;
  y: number;
  color: string;
  bornAt: number;
  duration: number;
}

const DESKTOP_AGENTS: AgentConfig[] = [
  { id: "khuzaifi", name: "Khuzaifi", color: "#38bdf8", textColor: "#030712" },
  { id: "antigravity", name: "Antigravity", color: "#06b6d4", textColor: "#030712" },
  { id: "layout", name: "Layout", color: "#818cf8", textColor: "#ffffff" },
  { id: "type", name: "Type", color: "#f472b6", textColor: "#030712" },
  { id: "shader", name: "Shader", color: "#a78bfa", textColor: "#030712" },
  { id: "motion", name: "Motion", color: "#fb7185", textColor: "#ffffff" },
  { id: "uikit", name: "UI.Kit", color: "#34d399", textColor: "#030712" },
  { id: "pixels", name: "Pixels", color: "#fbbf24", textColor: "#030712" },
];

const MOBILE_AGENTS = DESKTOP_AGENTS.slice(0, 5);

const TOTAL_DURATION = 3.85; // seconds at 1x speed
const SAFETY_TIMEOUT_MS = 7000;

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function easeOutCubic(t: number): number {
  const u = clamp(t, 0, 1);
  return 1 - Math.pow(1 - u, 3);
}

function easeInOutCubic(t: number): number {
  const u = clamp(t, 0, 1);
  return u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
}

function phaseProgress(t: number, start: number, end: number): number {
  return clamp((t - start) / Math.max(0.001, end - start), 0, 1);
}

function drawRoundedRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
): void {
  const radius = Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

/** Sample point along rectangle perimeter for vector pen stroke animation */
function sampleRectPerimeter(
  x: number,
  y: number,
  w: number,
  h: number,
  progress: number
): { x: number; y: number } {
  const p = clamp(progress, 0, 1);
  const perim = 2 * (w + h);
  let dist = p * perim;
  if (dist <= w) return { x: x + dist, y };
  dist -= w;
  if (dist <= h) return { x: x + w, y: y + dist };
  dist -= h;
  if (dist <= w) return { x: x + w - dist, y: y + h };
  dist -= w;
  return { x, y: y + h - dist };
}

/** Word-wrap lines cleanly on canvas to match the real heading width */
function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.split(" ");
  const lines: string[] = [];
  let current = "";

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width <= maxWidth + 6 || !current) {
      current = candidate;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function measureSwarmTargets(): Map<string, TargetRect> {
  const map = new Map<string, TargetRect>();
  const vh = window.innerHeight;
  const nodes = document.querySelectorAll<HTMLElement>("[data-swarm]");

  nodes.forEach((el) => {
    const key = el.getAttribute("data-swarm");
    if (!key) return;
    const rect = el.getBoundingClientRect();
    if (rect.width < 2 || rect.height < 2) return;

    const cs = window.getComputedStyle(el);
    const parsedRadius = parseFloat(cs.borderTopLeftRadius) || 12;

    const entry: TargetRect = {
      key,
      el,
      x: rect.left,
      y: rect.top,
      w: rect.width,
      h: rect.height,
      radius: Math.min(parsedRadius, 28),
      inViewport: rect.top < vh + 110 && rect.bottom > -40,
    };

    if (key === "hero-heading") {
      const h1 = el.querySelector("h1") || el;
      const h1Style = window.getComputedStyle(h1);
      entry.fontSize = parseFloat(h1Style.fontSize) || 56;
      entry.fontWeight = h1Style.fontWeight || "900";
      entry.lineHeight =
        parseFloat(h1Style.lineHeight) || entry.fontSize * 1.08;
      entry.text = `Hi I'm ${SITE_CONFIG.owner}`;
    }

    map.set(key, entry);
  });

  return map;
}

function resetAllSwarmDomAttributes(): void {
  const nodes = document.querySelectorAll<HTMLElement>("[data-swarm]");
  nodes.forEach((el) => {
    el.removeAttribute("data-swarm-revealed");
    el.style.clipPath = "";
  });
}

function revealAllSwarmDomElements(): void {
  const nodes = document.querySelectorAll<HTMLElement>("[data-swarm]");
  nodes.forEach((el) => {
    el.setAttribute("data-swarm-revealed", "true");
    el.style.clipPath = "";
  });
}

export default function SwarmPreloader({
  active,
  isReplay = false,
  onComplete,
}: SwarmPreloaderProps) {
  const backdropRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const audioRef = useRef<SwarmAudioEngine | null>(null);
  const speedRef = useRef<1 | 2 | 3>(1);
  const finishRef = useRef<(() => void) | null>(null);

  const [progressPct, setProgressPct] = useState(0);
  const [speed, setSpeed] = useState<1 | 2 | 3>(1);
  const [soundOn, setSoundOn] = useState(false);
  const [statusLabel, setStatusLabel] = useState("Gathering swarm");
  const [agentCount, setAgentCount] = useState(8);

  const toggleSound = useCallback(() => {
    const engine = audioRef.current;
    if (!engine) return;
    const next = !engine.isEnabled();
    const ok = engine.setEnabled(next);
    setSoundOn(ok);
    if (ok) {
      engine.playClick();
    }
  }, []);

  const cycleSpeed = useCallback(() => {
    setSpeed((prev) => {
      const next: 1 | 2 | 3 = prev === 1 ? 2 : prev === 2 ? 3 : 1;
      speedRef.current = next;
      return next;
    });
  }, []);

  const handleSkip = useCallback(() => {
    finishRef.current?.();
  }, []);

  useEffect(() => {
    if (!active) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      revealAllSwarmDomElements();
      onComplete();
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      revealAllSwarmDomElements();
      onComplete();
      return;
    }

    // Initialize procedural Web Audio engine
    const audio = new SwarmAudioEngine();
    audioRef.current = audio;
    if (isReplay) {
      // Replay is triggered by explicit user click/hotkey — unlock subtle chimes
      const unlocked = audio.unlock();
      setSoundOn(unlocked);
    } else {
      setSoundOn(false);
    }

    speedRef.current = 1;
    setSpeed(1);
    setProgressPct(0);
    setStatusLabel("Gathering swarm");

    // Reset DOM reveal state cleanly for this run
    resetAllSwarmDomAttributes();

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const syncCanvasSize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
    };
    syncCanvasSize();

    let targets = measureSwarmTargets();
    const isMobile = width < 768;
    const agentSpecs = isMobile ? MOBILE_AGENTS : DESKTOP_AGENTS;
    setAgentCount(agentSpecs.length);

    // Spawn agents around screen perimeter so they swoop in organically
    const agents: BoidAgent[] = agentSpecs.map((spec, idx) => {
      const angle = (idx / agentSpecs.length) * Math.PI * 2 - Math.PI / 2;
      const startRadius = Math.max(width, height) * 0.62;
      return {
        ...spec,
        x: width * 0.5 + Math.cos(angle) * startRadius,
        y: height * 0.45 + Math.sin(angle) * startRadius,
        vx: -Math.cos(angle) * 260,
        vy: -Math.sin(angle) * 260,
        targetX: width * 0.5,
        targetY: height * 0.42,
        tool: "pointer",
        trail: [],
        tilt: 0,
        scale: 1,
        opacity: 1,
        clicking: 0,
        springK: 215 + (idx % 3) * 22,
        damping: 22 + (idx % 2) * 2.5,
      };
    });

    const getAgent = (index: number): BoidAgent =>
      agents[index % agents.length];

    // Track user's real pointer for final flocking salute
    const realPointer = {
      x: width * 0.5,
      y: height * 0.46,
      moved: false,
    };

    const onPointerMove = (e: PointerEvent) => {
      realPointer.x = e.clientX;
      realPointer.y = e.clientY;
      realPointer.moved = true;
    };

    const onResizeOrScroll = () => {
      syncCanvasSize();
      targets = measureSwarmTargets();
    };

    const onScroll = () => {
      targets = measureSwarmTargets();
    };

    if (typeof document !== "undefined" && "fonts" in document) {
      void document.fonts.ready.then(() => {
        if (!finished) {
          targets = measureSwarmTargets();
        }
      });
    }

    const revealedKeys = new Set<string>();
    const startedKeys = new Set<string>();
    const lockPulses: LockPulse[] = [];
    const clickRipples: ClickRipple[] = [];
    let lastTypedChars = 0;
    let completionChordPlayed = false;

    const markStarted = (
      key: string,
      x: number,
      y: number,
      ag: BoidAgent,
      t: number
    ) => {
      if (startedKeys.has(key)) return;
      startedKeys.add(key);
      ag.clicking = 1;
      audio.playClick();
      clickRipples.push({ x, y, color: ag.color, bornAt: t, duration: 0.32 });
    };

    const revealTarget = (key: string, color: string, t: number) => {
      if (revealedKeys.has(key)) return;
      revealedKeys.add(key);
      const target = targets.get(key);
      if (target) {
        target.el.setAttribute("data-swarm-revealed", "true");
        target.el.style.clipPath = "";
        lockPulses.push({
          x: target.x,
          y: target.y,
          w: target.w,
          h: target.h,
          radius: target.radius,
          color,
          bornAt: t,
          duration: 0.42,
        });
      }
      audio.playLockChime();
    };

    let finished = false;
    let rafId = 0;

    const finish = () => {
      if (finished) return;
      finished = true;
      if (rafId) window.cancelAnimationFrame(rafId);
      revealAllSwarmDomElements();
      audio.dispose();
      onComplete();
    };
    finishRef.current = finish;

    // Keyboard controls mirroring the Swarm Rebuild Chrome Extension: 1/2/3 speed, M mute, Esc exit
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        finish();
      } else if (e.key === "1") {
        speedRef.current = 1;
        setSpeed(1);
      } else if (e.key === "2") {
        speedRef.current = 2;
        setSpeed(2);
      } else if (e.key === "3") {
        speedRef.current = 3;
        setSpeed(3);
      } else if (e.key.toLowerCase() === "m") {
        const next = !audio.isEnabled();
        setSoundOn(audio.setEnabled(next));
      }
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("resize", onResizeOrScroll, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKeyDown);

    const safetyTimer = window.setTimeout(finish, SAFETY_TIMEOUT_MS);

    let simTime = 0;
    let lastFrameTime = performance.now();
    let lastUiSync = 0;

    // ── Canvas Helper Primitives ─────────────────────────────────────────

    const drawDimensionBadge = (
      cx: number,
      cy: number,
      label: string,
      bg = "#2563eb"
    ) => {
      ctx.save();
      ctx.font = '600 10px "JetBrains Mono", ui-monospace, monospace';
      const padX = 7;
      const metrics = ctx.measureText(label);
      const bw = metrics.width + padX * 2;
      const bh = 18;
      const bx = clamp(cx - bw / 2, 26, width - bw - 8);
      const by = clamp(cy, 26, height - bh - 8);

      drawRoundedRectPath(ctx, bx, by, bw, bh, 5);
      ctx.fillStyle = bg;
      ctx.fill();

      ctx.fillStyle = "#ffffff";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(label, bx + bw / 2, by + bh / 2 + 0.5);
      ctx.restore();
    };

    const drawCornerHandles = (
      x: number,
      y: number,
      w: number,
      h: number,
      strokeColor = "#38bdf8"
    ) => {
      const size = 6;
      const half = size / 2;
      const corners = [
        [x, y],
        [x + w, y],
        [x, y + h],
        [x + w, y + h],
      ];
      ctx.save();
      ctx.fillStyle = "#ffffff";
      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = 1.4;
      for (const [cx, cy] of corners) {
        ctx.fillRect(cx - half, cy - half, size, size);
        ctx.strokeRect(cx - half, cy - half, size, size);
      }
      ctx.restore();
    };

    const drawAlignmentGuides = (
      x: number,
      y: number,
      w: number,
      h: number,
      alpha: number,
      color = "rgba(56, 189, 248, 0.36)"
    ) => {
      if (alpha <= 0.01) return;
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = color;
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 4]);

      ctx.beginPath();
      ctx.moveTo(x, 20);
      ctx.lineTo(x, height);
      ctx.moveTo(20, y);
      ctx.lineTo(width, y);
      ctx.moveTo(x + w, 20);
      ctx.lineTo(x + w, height);
      ctx.stroke();
      ctx.restore();
    };

    const drawDraftBox = (
      target: TargetRect,
      p: number,
      color: string,
      showGuides = true
    ) => {
      const e = easeInOutCubic(p);
      const curW = Math.max(8, target.w * e);
      const curH = Math.max(8, target.h * e);

      if (showGuides) {
        drawAlignmentGuides(target.x, target.y, curW, curH, 0.75);
      }

      ctx.save();
      drawRoundedRectPath(
        ctx,
        target.x,
        target.y,
        curW,
        curH,
        Math.min(target.radius, curH / 2)
      );
      ctx.fillStyle = `${color}16`;
      ctx.fill();
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.25;
      ctx.setLineDash([5, 3]);
      ctx.stroke();
      ctx.restore();

      drawCornerHandles(target.x, target.y, curW, curH, color);
      drawDimensionBadge(
        target.x + curW / 2,
        target.y + curH + 7,
        `${Math.round(curW)} × ${Math.round(curH)}`,
        "#2563eb"
      );

      return { tipX: target.x + curW, tipY: target.y + curH };
    };

    const drawBlueprintOverlay = (bgAlpha: number) => {
      if (backdropRef.current) {
        backdropRef.current.style.opacity = bgAlpha.toFixed(3);
      }
      if (bgAlpha <= 0.005) return;

      ctx.save();

      // 1. Subtle localized blueprint dot illumination near active cursors
      const spacing = isMobile ? 32 : 28;
      for (const ag of agents) {
        if (ag.opacity < 0.2) continue;
        const startX = Math.max(24, Math.floor((ag.x - 76) / spacing) * spacing);
        const endX = Math.min(width, ag.x + 76);
        const startY = Math.max(24, Math.floor((ag.y - 76) / spacing) * spacing);
        const endY = Math.min(height, ag.y + 76);
        for (let gx = startX; gx <= endX; gx += spacing) {
          for (let gy = startY; gy <= endY; gy += spacing) {
            const dist = Math.hypot(gx - ag.x, gy - ag.y);
            if (dist < 76) {
              const boost = (1 - dist / 76) * 0.65 * bgAlpha;
              ctx.fillStyle = `rgba(56, 189, 248, ${boost.toFixed(3)})`;
              ctx.fillRect(gx - 0.5, gy - 0.5, 2.2, 2.2);
            }
          }
        }
      }

      // 2. Figma-style Top & Left Pixel Rulers
      const rulerSize = 20;
      ctx.fillStyle = `rgba(10, 14, 26, ${(0.88 * bgAlpha).toFixed(3)})`;
      ctx.fillRect(0, 0, width, rulerSize);
      ctx.fillRect(0, 0, rulerSize, height);

      ctx.strokeStyle = `rgba(148, 163, 184, ${(0.24 * bgAlpha).toFixed(3)})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, rulerSize + 0.5);
      ctx.lineTo(width, rulerSize + 0.5);
      ctx.moveTo(rulerSize + 0.5, 0);
      ctx.lineTo(rulerSize + 0.5, height);
      ctx.stroke();

      ctx.font = '500 8.5px "JetBrains Mono", ui-monospace, monospace';
      ctx.fillStyle = `rgba(148, 163, 184, ${(0.58 * bgAlpha).toFixed(3)})`;

      // Top ruler ticks
      for (let x = rulerSize; x < width; x += 10) {
        const isMajor = (x - rulerSize) % 100 === 0;
        const isMid = (x - rulerSize) % 50 === 0;
        const tickH = isMajor ? 9 : isMid ? 6 : 3;
        ctx.beginPath();
        ctx.moveTo(x + 0.5, rulerSize);
        ctx.lineTo(x + 0.5, rulerSize - tickH);
        ctx.stroke();
        if (isMajor && x > rulerSize) {
          ctx.fillText(String(x - rulerSize), x + 3, 9);
        }
      }

      // Left ruler ticks
      for (let y = rulerSize; y < height; y += 10) {
        const isMajor = (y - rulerSize) % 100 === 0;
        const isMid = (y - rulerSize) % 50 === 0;
        const tickW = isMajor ? 9 : isMid ? 6 : 3;
        ctx.beginPath();
        ctx.moveTo(rulerSize, y + 0.5);
        ctx.lineTo(rulerSize - tickW, y + 0.5);
        ctx.stroke();
      }

      // Live agent cursor projections along both rulers
      for (const ag of agents) {
        if (ag.x > rulerSize && ag.x < width) {
          ctx.fillStyle = ag.color;
          ctx.globalAlpha = 0.78 * bgAlpha;
          ctx.fillRect(ag.x - 1, rulerSize - 7, 2, 7);
        }
        if (ag.y > rulerSize && ag.y < height) {
          ctx.fillStyle = ag.color;
          ctx.globalAlpha = 0.78 * bgAlpha;
          ctx.fillRect(rulerSize - 7, ag.y - 1, 7, 2);
        }
      }
      ctx.restore();
    };

    const drawAgentCursor = (ag: BoidAgent) => {
      if (ag.opacity <= 0.01) return;

      // 1. Motion trail ribbon
      if (ag.trail.length > 2) {
        ctx.save();
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        for (let i = 1; i < ag.trail.length; i++) {
          const prev = ag.trail[i - 1];
          const curr = ag.trail[i];
          const ratio = i / ag.trail.length;
          ctx.beginPath();
          ctx.moveTo(prev.x, prev.y);
          ctx.lineTo(curr.x, curr.y);
          ctx.strokeStyle = ag.color;
          ctx.globalAlpha = ratio * 0.34 * ag.opacity;
          ctx.lineWidth = ratio * 2.6;
          ctx.stroke();
        }
        ctx.restore();
      }

      ctx.save();
      ctx.globalAlpha = ag.opacity;
      ctx.translate(ag.x, ag.y);
      const clickScale = ag.scale * (1 - ag.clicking * 0.16);
      ctx.scale(clickScale, clickScale);

      // Subtle tool-specific cursor graphic
      if (ag.tool === "crosshair") {
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(-8, 0);
        ctx.lineTo(8, 0);
        ctx.moveTo(0, -8);
        ctx.lineTo(0, 8);
        ctx.stroke();

        ctx.strokeStyle = ag.color;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(-8, 0);
        ctx.lineTo(8, 0);
        ctx.moveTo(0, -8);
        ctx.lineTo(0, 8);
        ctx.stroke();
      } else if (ag.tool === "text") {
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(-4, -8);
        ctx.lineTo(4, -8);
        ctx.moveTo(0, -8);
        ctx.lineTo(0, 8);
        ctx.moveTo(-4, 8);
        ctx.lineTo(4, 8);
        ctx.stroke();

        ctx.strokeStyle = ag.color;
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.moveTo(-4, -8);
        ctx.lineTo(4, -8);
        ctx.moveTo(0, -8);
        ctx.lineTo(0, 8);
        ctx.moveTo(-4, 8);
        ctx.lineTo(4, 8);
        ctx.stroke();
      } else {
        // Classic Figma multiplayer arrow pointer (with subtle lean on velocity)
        ctx.save();
        ctx.rotate(ag.tilt);
        ctx.shadowColor = "rgba(0, 0, 0, 0.55)";
        ctx.shadowBlur = 10;
        ctx.shadowOffsetY = 3;

        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, 16.5);
        ctx.lineTo(4.4, 12.8);
        ctx.lineTo(7.9, 19.2);
        ctx.lineTo(10.3, 18.0);
        ctx.lineTo(6.9, 11.7);
        ctx.lineTo(12.8, 11.7);
        ctx.closePath();

        ctx.fillStyle = ag.color;
        ctx.fill();
        ctx.lineWidth = 1.5;
        ctx.strokeStyle = "#ffffff";
        ctx.stroke();
        ctx.restore();

        // Pen nib badge when stroking vector border
        if (ag.tool === "pen") {
          ctx.save();
          ctx.translate(-7, -7);
          ctx.beginPath();
          ctx.arc(0, 0, 4.5, 0, Math.PI * 2);
          ctx.fillStyle = "#09090b";
          ctx.fill();
          ctx.strokeStyle = ag.color;
          ctx.lineWidth = 1.5;
          ctx.stroke();
          ctx.restore();
        }

        // Option-drag '+' badge when duplicating CTA button
        if (ag.tool === "duplicate") {
          ctx.save();
          ctx.translate(15, 2);
          ctx.beginPath();
          ctx.arc(0, 0, 6.5, 0, Math.PI * 2);
          ctx.fillStyle = "#10b981";
          ctx.fill();
          ctx.strokeStyle = "#ffffff";
          ctx.lineWidth = 1.2;
          ctx.stroke();
          ctx.strokeStyle = "#ffffff";
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(-3, 0);
          ctx.lineTo(3, 0);
          ctx.moveTo(0, -3);
          ctx.lineTo(0, 3);
          ctx.stroke();
          ctx.restore();
        }
      }

      // Iconic Figma multiplayer name pill tag
      ctx.font = '700 10.5px "Inter", system-ui, sans-serif';
      const labelW = ctx.measureText(ag.name).width;
      const pillW = labelW + 13;
      const pillH = 19;
      const pillX = 12;
      const pillY = 14;

      ctx.save();
      ctx.shadowColor = "rgba(0, 0, 0, 0.45)";
      ctx.shadowBlur = 10;
      ctx.shadowOffsetY = 2;
      drawRoundedRectPath(ctx, pillX, pillY, pillW, pillH, 6);
      ctx.fillStyle = ag.color;
      ctx.fill();
      ctx.restore();

      ctx.fillStyle = ag.textColor;
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText(ag.name, pillX + 6.5, pillY + pillH / 2 + 0.5);

      ctx.restore();
    };

    // ── Main 60fps Choreography & Boid Physics Loop ──────────────────────

    const renderFrame = (now: number) => {
      if (finished) return;
      rafId = window.requestAnimationFrame(renderFrame);

      const rawDt = Math.min((now - lastFrameTime) / 1000, 0.05);
      lastFrameTime = now;
      const dt = rawDt * speedRef.current;
      simTime += dt;

      if (simTime >= TOTAL_DURATION) {
        finish();
        return;
      }

      // Sync React HUD state cleanly (~16 times/sec instead of 60)
      if (now - lastUiSync > 60) {
        lastUiSync = now;
        const pct = Math.min(
          100,
          Math.round(clamp(simTime / 3.15, 0, 1) * 100)
        );
        setProgressPct(pct);

        if (simTime < 0.42) {
          setStatusLabel("Gathering swarm");
        } else if (simTime < 1.05) {
          setStatusLabel("Drafting grid & navbar");
        } else if (simTime < 2.25) {
          setStatusLabel("Building typography & 3D card");
        } else if (simTime < 2.95) {
          setStatusLabel("Duplicating CTAs & dock");
        } else if (simTime < 3.25) {
          setStatusLabel("Igniting Aurora shader");
        } else {
          setStatusLabel("Swarm complete");
        }
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      // Background blueprint dissolves cleanly between 2.72s and 3.35s
      const bgFade = phaseProgress(simTime, 2.72, 3.35);
      const bgAlpha = 1 - easeInOutCubic(bgFade);
      drawBlueprintOverlay(bgAlpha);

      // Default tool for every agent each frame
      for (const ag of agents) {
        ag.tool = "pointer";
      }

      // Resolve key DOM targets (with graceful mobile fallbacks)
      const navBrand = targets.get("nav-brand");
      const navLinks = targets.get("nav-links") || targets.get("nav-mobile-btn");
      const heroQuote = targets.get("hero-quote");
      const heroHeading = targets.get("hero-heading");
      const heroBio = targets.get("hero-bio");
      const heroCta1 = targets.get("hero-cta-primary");
      const heroCta2 = targets.get("hero-cta-secondary");
      const heroCard = targets.get("hero-card");
      const dock = targets.get("dock");

      // ── PHASE 0: Gathering around center logo/stage (0.00 -> 0.42s) ────
      if (simTime < 0.44) {
        const gatherP = easeOutCubic(phaseProgress(simTime, 0, 0.4));
        const cx = width * 0.5;
        const cy = height * 0.42;
        const orbitR = lerp(110, 44, gatherP);

        agents.forEach((ag, idx) => {
          const theta =
            (idx / agents.length) * Math.PI * 2 + simTime * 2.4;
          ag.targetX = cx + Math.cos(theta) * orbitR;
          ag.targetY = cy + Math.sin(theta) * orbitR;
        });

        // Subtle gathering radar ring
        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, lerp(14, 72, gatherP), 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(56, 189, 248, ${(0.35 * (1 - gatherP * 0.65)).toFixed(3)})`;
        ctx.lineWidth = 1.25;
        ctx.setLineDash([4, 5]);
        ctx.stroke();
        ctx.restore();
      } else {
        // Gentle default patrol targets for idle agents before exit phase
        agents.forEach((ag, idx) => {
          if (simTime < 3.18) {
            const idleAngle = idx * 0.9 + simTime * 0.8;
            ag.targetX =
              width * (0.25 + (idx % 4) * 0.17) + Math.cos(idleAngle) * 32;
            ag.targetY =
              height * (0.28 + Math.floor(idx / 4) * 0.34) +
              Math.sin(idleAngle) * 26;
          }
        });
      }

      // ── TASK 1: Navbar Brand (0.40 -> 0.92s) ───────────────────────────
      if (navBrand && simTime >= 0.4) {
        const ag = getAgent(0);
        if (simTime < 0.92) {
          const p = phaseProgress(simTime, 0.4, 0.92);
          markStarted("nav-brand", navBrand.x, navBrand.y, ag, simTime);
          const tip = drawDraftBox(navBrand, p, ag.color, true);
          ag.targetX = tip.tipX;
          ag.targetY = tip.tipY;
          ag.tool = "crosshair";
        } else {
          revealTarget("nav-brand", ag.color, simTime);
        }
      }

      // ── TASK 2: Navbar Links / Mobile Menu (0.48 -> 1.05s) ─────────────
      if (navLinks && simTime >= 0.48) {
        const ag = getAgent(2);
        if (simTime < 1.05) {
          const p = phaseProgress(simTime, 0.48, 1.05);
          markStarted(navLinks.key, navLinks.x, navLinks.y, ag, simTime);
          const tip = drawDraftBox(navLinks, p, ag.color, true);
          ag.targetX = tip.tipX;
          ag.targetY = tip.tipY;
          ag.tool = "crosshair";
        } else {
          revealTarget(navLinks.key, ag.color, simTime);
        }
      }

      // ── TASK 3: Hero Quote Pill (0.62 -> 1.22s) ────────────────────────
      if (heroQuote && simTime >= 0.62) {
        const ag = getAgent(6);
        if (simTime < 1.22) {
          const p = phaseProgress(simTime, 0.62, 1.22);
          markStarted("hero-quote", heroQuote.x, heroQuote.y, ag, simTime);
          const tip = drawDraftBox(heroQuote, p, ag.color, false);
          ag.targetX = tip.tipX;
          ag.targetY = tip.tipY;
          ag.tool = "crosshair";
        } else {
          revealTarget("hero-quote", ag.color, simTime);
        }
      }

      // ── TASK 4: Hero Heading Typing with Blinking Caret (0.82 -> 1.98s) ─
      if (heroHeading && simTime >= 0.82) {
        const typeAgent = getAgent(3);
        const coAgent = getAgent(1);

        if (simTime < 1.98) {
          const fullText = heroHeading.text || `Hi I'm ${SITE_CONFIG.owner}`;
          const frameP = phaseProgress(simTime, 0.82, 1.05);
          const typeP = phaseProgress(simTime, 0.98, 1.92);

          markStarted(
            "hero-heading",
            heroHeading.x,
            heroHeading.y,
            typeAgent,
            simTime
          );

          // Draw subtle Figma text-box frame + typography spec pill
          ctx.save();
          const frameW = heroHeading.w * easeOutCubic(frameP);
          drawRoundedRectPath(
            ctx,
            heroHeading.x - 6,
            heroHeading.y - 6,
            frameW + 12,
            heroHeading.h + 12,
            8
          );
          ctx.strokeStyle = "rgba(244, 114, 182, 0.55)";
          ctx.lineWidth = 1;
          ctx.setLineDash([4, 4]);
          ctx.stroke();
          ctx.restore();

          drawCornerHandles(
            heroHeading.x - 6,
            heroHeading.y - 6,
            frameW + 12,
            heroHeading.h + 12,
            "#f472b6"
          );

          const fontSize = heroHeading.fontSize || 52;
          const lineHeight = heroHeading.lineHeight || fontSize * 1.08;
          drawDimensionBadge(
            heroHeading.x + Math.min(frameW, 130) * 0.5 + 32,
            heroHeading.y - 26,
            `Inter 900 · ${Math.round(fontSize)}px`,
            "#db2777"
          );

          // Type out live characters matching exact computed H1 typography
          const charCount = Math.floor(
            easeOutCubic(typeP) * fullText.length
          );
          if (charCount > lastTypedChars) {
            if (charCount - lastTypedChars >= 1 && charCount % 2 === 0) {
              audio.playKeyTick();
            }
            lastTypedChars = charCount;
          }

          const visibleText = fullText.slice(0, charCount);
          ctx.save();
          ctx.font = `900 ${fontSize}px "Inter", system-ui, sans-serif`;
          ctx.textAlign = "left";
          ctx.textBaseline = "top";

          const lines = wrapCanvasText(ctx, visibleText, heroHeading.w);
          const grad = ctx.createLinearGradient(
            heroHeading.x,
            heroHeading.y,
            heroHeading.x + heroHeading.w,
            heroHeading.y
          );
          grad.addColorStop(0, "#ffffff");
          grad.addColorStop(0.55, "#e0f2fe");
          grad.addColorStop(1, "#67e8f9");
          ctx.fillStyle = grad;

          let caretX = heroHeading.x;
          let caretY = heroHeading.y;

          lines.forEach((line, idx) => {
            const ly = heroHeading.y + idx * lineHeight;
            ctx.fillText(line, heroHeading.x, ly);
            if (idx === lines.length - 1) {
              caretX = heroHeading.x + ctx.measureText(line).width + 3;
              caretY = ly;
            }
          });

          // Blinking cyan typing caret
          const blink = Math.floor(simTime * 8) % 2 === 0 || typeP < 0.95;
          if (blink) {
            ctx.fillStyle = "#38bdf8";
            ctx.fillRect(caretX, caretY + 3, 3, fontSize * 0.92);
          }
          ctx.restore();

          typeAgent.targetX = caretX + 6;
          typeAgent.targetY = caretY + fontSize * 0.45;
          typeAgent.tool = "text";

          // Co-agent ("Antigravity") adjusts bounding frame width smoothly
          coAgent.targetX = heroHeading.x + frameW + 6;
          coAgent.targetY = heroHeading.y + heroHeading.h * 0.5;
          coAgent.tool = frameP < 1 ? "crosshair" : "pointer";
        } else {
          revealTarget("hero-heading", typeAgent.color, simTime);
        }
      }

      // ── TASK 5: ProfileCard 3-Stage Build (Drag -> Pen -> Image Wipe) ──
      if (heroCard && simTime >= 0.78) {
        const cardAgent = getAgent(4);
        const penAgent = getAgent(7);

        if (!heroCard.inViewport) {
          // On compact mobile viewports where card is below the fold, reveal seamlessly
          revealTarget("hero-card", cardAgent.color, simTime);
        } else if (simTime < 2.34) {
          const dragP = phaseProgress(simTime, 0.78, 1.32);
          const penP = phaseProgress(simTime, 1.24, 1.78);
          const wipeP = phaseProgress(simTime, 1.66, 2.32);

          markStarted("hero-card", heroCard.x, heroCard.y, cardAgent, simTime);

          if (dragP < 1) {
            // Stage A: Drag out card bounding box with live W x H badge
            const tip = drawDraftBox(heroCard, dragP, cardAgent.color, true);
            cardAgent.targetX = tip.tipX;
            cardAgent.targetY = tip.tipY;
            cardAgent.tool = "crosshair";
          } else {
            // Keep subtle card guide outline & handles while pen + wipe run
            drawAlignmentGuides(
              heroCard.x,
              heroCard.y,
              heroCard.w,
              heroCard.h,
              0.42 * (1 - wipeP * 0.7),
              "rgba(167, 139, 250, 0.4)"
            );
            ctx.save();
            drawRoundedRectPath(
              ctx,
              heroCard.x,
              heroCard.y,
              heroCard.w,
              heroCard.h,
              heroCard.radius
            );
            ctx.strokeStyle = "rgba(167, 139, 250, 0.35)";
            ctx.lineWidth = 1;
            ctx.setLineDash([4, 4]);
            ctx.stroke();
            ctx.restore();
            drawCornerHandles(
              heroCard.x,
              heroCard.y,
              heroCard.w,
              heroCard.h,
              "#a78bfa"
            );
          }

          // Stage B: Vector Pen cursor traces perimeter border
          if (penP > 0 && penP <= 1) {
            const perim = 2 * (heroCard.w + heroCard.h);
            const pt = sampleRectPerimeter(
              heroCard.x,
              heroCard.y,
              heroCard.w,
              heroCard.h,
              easeInOutCubic(penP)
            );

            ctx.save();
            drawRoundedRectPath(
              ctx,
              heroCard.x,
              heroCard.y,
              heroCard.w,
              heroCard.h,
              heroCard.radius
            );
            ctx.strokeStyle = "#38bdf8";
            ctx.lineWidth = 2.2;
            ctx.setLineDash([perim * easeInOutCubic(penP), perim]);
            ctx.shadowColor = "rgba(56, 189, 248, 0.7)";
            ctx.shadowBlur = 12;
            ctx.stroke();
            ctx.restore();

            penAgent.targetX = pt.x;
            penAgent.targetY = pt.y;
            penAgent.tool = "pen";
          }

          // Stage C: Top-to-bottom Image Reveal Wipe on REAL ProfileCard DOM!
          if (wipeP > 0) {
            const easedWipe = easeInOutCubic(wipeP);
            const insetBottom = Math.max(0, (1 - easedWipe) * 100);
            heroCard.el.setAttribute("data-swarm-revealed", "true");
            heroCard.el.style.clipPath = `inset(0% 0% ${insetBottom.toFixed(2)}% 0% round ${heroCard.radius}px)`;

            const scanY = heroCard.y + heroCard.h * easedWipe;

            // Luminous horizontal scanline + soft cyan trail
            ctx.save();
            const scanGrad = ctx.createLinearGradient(
              heroCard.x,
              scanY - 26,
              heroCard.x,
              scanY + 4
            );
            scanGrad.addColorStop(0, "rgba(56, 189, 248, 0)");
            scanGrad.addColorStop(0.85, "rgba(56, 189, 248, 0.25)");
            scanGrad.addColorStop(1, "rgba(56, 189, 248, 0.85)");
            ctx.fillStyle = scanGrad;
            ctx.fillRect(heroCard.x, scanY - 26, heroCard.w, 28);

            ctx.strokeStyle = "#67e8f9";
            ctx.lineWidth = 2;
            ctx.shadowColor = "#38bdf8";
            ctx.shadowBlur = 12;
            ctx.beginPath();
            ctx.moveTo(heroCard.x, scanY);
            ctx.lineTo(heroCard.x + heroCard.w, scanY);
            ctx.stroke();
            ctx.restore();

            drawDimensionBadge(
              heroCard.x + heroCard.w / 2,
              heroCard.y + heroCard.h + 8,
              `RENDER ${Math.round(easedWipe * 100)}% · ${Math.round(heroCard.w)}×${Math.round(heroCard.h)}`,
              "#4f46e5"
            );

            cardAgent.targetX =
              heroCard.x + heroCard.w * (0.2 + 0.6 * Math.sin(easedWipe * Math.PI));
            cardAgent.targetY = scanY;
            cardAgent.tool = "pointer";
          }
        } else {
          revealTarget("hero-card", cardAgent.color, simTime);
        }
      }

      // ── TASK 6: Hero Bio Paragraph Sweep (1.52 -> 2.26s) ───────────────
      if (heroBio && simTime >= 1.52) {
        const ag = getAgent(5);
        if (simTime < 2.26) {
          const p = phaseProgress(simTime, 1.52, 2.26);
          const e = easeInOutCubic(p);
          markStarted("hero-bio", heroBio.x, heroBio.y, ag, simTime);

          // Draw text frame + 3 animated skeleton typing bars
          ctx.save();
          drawRoundedRectPath(
            ctx,
            heroBio.x - 4,
            heroBio.y - 4,
            heroBio.w + 8,
            heroBio.h + 8,
            6
          );
          ctx.strokeStyle = "rgba(251, 113, 133, 0.45)";
          ctx.lineWidth = 1;
          ctx.setLineDash([4, 4]);
          ctx.stroke();

          const lineCount = 3;
          const lineGap = heroBio.h / lineCount;
          let activeX = heroBio.x;
          let activeY = heroBio.y + 8;

          for (let i = 0; i < lineCount; i++) {
            const lp = clamp(e * lineCount - i, 0, 1);
            const maxLineW = i === lineCount - 1 ? heroBio.w * 0.72 : heroBio.w * 0.96;
            const lw = maxLineW * lp;
            const ly = heroBio.y + i * lineGap + 6;
            if (lw > 2) {
              drawRoundedRectPath(ctx, heroBio.x, ly, lw, 10, 4);
              ctx.fillStyle = "rgba(161, 161, 170, 0.34)";
              ctx.fill();
              activeX = heroBio.x + lw;
              activeY = ly + 5;
            }
          }

          // Caret at end of bio sweep
          ctx.fillStyle = ag.color;
          ctx.fillRect(activeX + 3, activeY - 7, 2.5, 14);
          ctx.restore();

          ag.targetX = activeX + 5;
          ag.targetY = activeY;
          ag.tool = "text";
        } else {
          revealTarget("hero-bio", ag.color, simTime);
        }
      }

      // ── TASK 7: Primary CTA Button (1.86 -> 2.40s) ─────────────────────
      if (heroCta1 && simTime >= 1.86) {
        const ag = getAgent(0);
        if (simTime < 2.4) {
          const p = phaseProgress(simTime, 1.86, 2.4);
          markStarted("hero-cta-primary", heroCta1.x, heroCta1.y, ag, simTime);
          const tip = drawDraftBox(heroCta1, p, ag.color, false);
          ag.targetX = tip.tipX;
          ag.targetY = tip.tipY;
          ag.tool = "crosshair";
        } else {
          revealTarget("hero-cta-primary", ag.color, simTime);
        }
      }

      // ── TASK 8: Secondary CTA Option-Drag Duplication (2.15 -> 2.68s) ──
      if (heroCta2 && simTime >= 2.15) {
        const ag = getAgent(1);
        if (simTime < 2.68) {
          const p = phaseProgress(simTime, 2.15, 2.68);
          const e = easeInOutCubic(p);
          markStarted(
            "hero-cta-secondary",
            heroCta1 ? heroCta1.x : heroCta2.x,
            heroCta2.y,
            ag,
            simTime
          );

          const startX = heroCta1 ? heroCta1.x : heroCta2.x - 40;
          const startY = heroCta1 ? heroCta1.y : heroCta2.y;
          const curX = lerp(startX, heroCta2.x, e);
          const curY = lerp(startY, heroCta2.y, e);

          ctx.save();
          drawRoundedRectPath(
            ctx,
            curX,
            curY,
            heroCta2.w,
            heroCta2.h,
            heroCta2.radius
          );
          ctx.fillStyle = "rgba(6, 182, 212, 0.14)";
          ctx.fill();
          ctx.strokeStyle = "#22d3ee";
          ctx.lineWidth = 1.4;
          ctx.setLineDash([5, 3]);
          ctx.stroke();
          ctx.restore();

          // Redline horizontal spacing measurement between CTA 1 & CTA 2!
          if (heroCta1 && curX > heroCta1.x + heroCta1.w + 4) {
            const gapStart = heroCta1.x + heroCta1.w;
            const gapEnd = curX;
            const gapPx = Math.round(gapEnd - gapStart);
            const midY = curY + heroCta2.h / 2;

            ctx.save();
            ctx.strokeStyle = "#f43f5e";
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.moveTo(gapStart, midY);
            ctx.lineTo(gapEnd, midY);
            ctx.moveTo(gapStart, midY - 5);
            ctx.lineTo(gapStart, midY + 5);
            ctx.moveTo(gapEnd, midY - 5);
            ctx.lineTo(gapEnd, midY + 5);
            ctx.stroke();
            ctx.restore();

            drawDimensionBadge(
              (gapStart + gapEnd) / 2,
              curY - 22,
              `${gapPx}px`,
              "#f43f5e"
            );
          }

          ag.targetX = curX + heroCta2.w * 0.55;
          ag.targetY = curY + heroCta2.h * 0.5;
          ag.tool = "duplicate";
        } else {
          revealTarget("hero-cta-secondary", ag.color, simTime);
        }
      }

      // ── TASK 9: MacOS Dock (2.40 -> 2.95s) ─────────────────────────────
      if (dock && simTime >= 2.4) {
        const ag = getAgent(2);
        const helper = getAgent(6);
        if (simTime < 2.95) {
          const p = phaseProgress(simTime, 2.4, 2.95);
          markStarted("dock", dock.x, dock.y, ag, simTime);
          const tip = drawDraftBox(dock, p, ag.color, false);
          ag.targetX = tip.tipX;
          ag.targetY = tip.tipY;
          ag.tool = "crosshair";

          helper.targetX = dock.x + dock.w * easeInOutCubic(p);
          helper.targetY = dock.y + dock.h * 0.4;
          helper.tool = "pointer";
        } else {
          revealTarget("dock", ag.color, simTime);
        }
      }

      // ── PHASE 3: Completion Reveal & Chord (2.98s) ─────────────────────
      if (simTime >= 2.98 && !completionChordPlayed) {
        completionChordPlayed = true;
        revealAllSwarmDomElements();
        audio.playCompleteChord();
      }

      // ── PHASE 4: Flock toward real mouse pointer & exit gracefully ─────
      if (simTime >= 3.16) {
        const exitP = phaseProgress(simTime, 3.16, TOTAL_DURATION);
        const fadeOut = 1 - easeInOutCubic(phaseProgress(simTime, 3.45, TOTAL_DURATION));

        agents.forEach((ag, idx) => {
          const ringAngle = (idx / agents.length) * Math.PI * 2 + exitP * 2.2;
          if (realPointer.moved && exitP < 0.58) {
            // Brief magnetic flock salute around the user's real cursor
            ag.targetX = realPointer.x + Math.cos(ringAngle) * 46;
            ag.targetY = realPointer.y + Math.sin(ringAngle) * 46;
          } else {
            // Cleanly peel out toward edges
            const escapeR = lerp(80, Math.max(width, height) * 0.72, exitP);
            ag.targetX = realPointer.x + Math.cos(ringAngle) * escapeR;
            ag.targetY = realPointer.y + Math.sin(ringAngle) * escapeR;
          }
          ag.opacity = fadeOut;
          ag.scale = lerp(1, 0.75, 1 - fadeOut);
        });
      }

      // ── Render Lock-in Selection Flashes & Click Ripples ───────────────
      for (let i = lockPulses.length - 1; i >= 0; i--) {
        const pulse = lockPulses[i];
        const lp = (simTime - pulse.bornAt) / pulse.duration;
        if (lp >= 1) {
          lockPulses.splice(i, 1);
          continue;
        }
        const alpha = (1 - easeOutCubic(lp)) * 0.85;
        const expand = easeOutCubic(lp) * 6;
        ctx.save();
        drawRoundedRectPath(
          ctx,
          pulse.x - expand,
          pulse.y - expand,
          pulse.w + expand * 2,
          pulse.h + expand * 2,
          pulse.radius + expand * 0.5
        );
        ctx.strokeStyle = pulse.color;
        ctx.globalAlpha = alpha;
        ctx.lineWidth = 1.6;
        ctx.stroke();
        ctx.restore();
      }

      for (let i = clickRipples.length - 1; i >= 0; i--) {
        const rip = clickRipples[i];
        const rp = (simTime - rip.bornAt) / rip.duration;
        if (rp >= 1) {
          clickRipples.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.beginPath();
        ctx.arc(rip.x, rip.y, lerp(3, 24, easeOutCubic(rp)), 0, Math.PI * 2);
        ctx.strokeStyle = rip.color;
        ctx.globalAlpha = (1 - rp) * 0.7;
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.restore();
      }

      // ── Step Boid Separation + Spring Physics for Every Cursor Agent ───
      const physicsDt = Math.min(rawDt, 0.033);
      for (let i = 0; i < agents.length; i++) {
        const ag = agents[i];

        // Spring pull toward assigned waypoint
        let ax = (ag.targetX - ag.x) * ag.springK - ag.vx * ag.damping;
        let ay = (ag.targetY - ag.y) * ag.springK - ag.vy * ag.damping;

        // Subtle boid separation so agents avoid exact collisions while flocking
        const isWorking = ag.tool !== "pointer";
        const sepWeight = isWorking ? 22 : 95;
        for (let j = 0; j < agents.length; j++) {
          if (i === j) continue;
          const other = agents[j];
          const dx = ag.x - other.x;
          const dy = ag.y - other.y;
          const distSq = dx * dx + dy * dy;
          if (distSq > 1 && distSq < 54 * 54) {
            const dist = Math.sqrt(distSq);
            const push = ((54 - dist) / 54) * sepWeight;
            ax += (dx / dist) * push * 18;
            ay += (dy / dist) * push * 18;
          }
        }

        ag.vx += ax * physicsDt;
        ag.vy += ay * physicsDt;
        ag.x += ag.vx * physicsDt;
        ag.y += ag.vy * physicsDt;

        // Smooth velocity lean + click squeeze decay
        const desiredTilt = clamp(ag.vx * 0.00042, -0.26, 0.26);
        ag.tilt = lerp(ag.tilt, desiredTilt, 0.18);
        ag.clicking = Math.max(0, ag.clicking - physicsDt * 6.5);

        // Append trail point
        const lastPt = ag.trail[ag.trail.length - 1];
        if (!lastPt || Math.hypot(ag.x - lastPt.x, ag.y - lastPt.y) > 2.5) {
          ag.trail.push({ x: ag.x, y: ag.y });
          if (ag.trail.length > 14) {
            ag.trail.shift();
          }
        }
      }

      // Draw every multiplayer cursor on top of all drafting graphics
      for (const ag of agents) {
        drawAgentCursor(ag);
      }

      ctx.restore();
    };

    rafId = window.requestAnimationFrame(renderFrame);

    return () => {
      window.clearTimeout(safetyTimer);
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResizeOrScroll);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKeyDown);
      audio.dispose();
    };
  }, [active, isReplay, onComplete]);

  if (!active) return null;

  return (
    <>
      {/* Layer 1 (z-[5]): GPU-Composited Blueprint Grid Backdrop — sits above AuroraShader (z-0) and BELOW real DOM elements (z-10/z-50) so built elements appear live immediately! */}
      <div
        ref={backdropRef}
        aria-hidden="true"
        className="preloader-overlay pointer-events-none fixed inset-0 z-[5] bg-[#070910]"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 65% 55% at 50% 0%, rgba(37, 99, 235, 0.16) 0%, rgba(6, 182, 212, 0.05) 45%, transparent 72%), radial-gradient(rgba(148, 163, 184, 0.2) 1px, transparent 1px)",
          backgroundSize: "100% 100%, 28px 28px",
          backgroundPosition: "0 0, 24px 24px",
        }}
      />

      {/* Layer 2 (z-[115]): Transparent Foreground Drafting, Guides & Multiplayer Cursors */}
      <div
        role="status"
        aria-live="polite"
        aria-label={`Swarm Rebuild animasi membangun halaman ${progressPct} persen`}
        className="preloader-overlay fixed inset-0 z-[115] select-none pointer-events-none"
      >
        {/* Fullscreen High-DPI Swarm Drafting & Multiplayer Cursor Canvas */}
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="block h-full w-full"
        />

        {/* Sleek Chrome-Extension-Style Floating Control HUD */}
        <div className="pointer-events-auto fixed bottom-[86px] left-1/2 z-[125] flex -translate-x-1/2 items-center gap-2 rounded-full border border-sky-400/30 bg-[#070b16]/90 px-3.5 py-2 text-xs text-zinc-100 shadow-[0_14px_44px_rgba(0,0,0,0.85),0_0_28px_rgba(37,99,235,0.28)] backdrop-blur-xl sm:bottom-6">
          {/* Live Swarm Status */}
          <div className="flex items-center gap-2 pr-1">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#38bdf8]" />
            </span>
            <span className="font-mono text-[10.5px] font-semibold tracking-[0.14em] text-sky-300 uppercase">
              Swarm
            </span>
            <span className="hidden text-[11px] text-zinc-400 sm:inline">
              {statusLabel}
            </span>
            <span className="rounded-md bg-blue-500/20 px-1.5 py-0.5 font-mono text-[10.5px] font-bold tabular-nums text-cyan-300">
              {progressPct}%
            </span>
            <span className="hidden font-mono text-[10px] text-zinc-500 md:inline">
              · {agentCount} cursors
            </span>
          </div>

          <div className="h-4 w-px bg-white/12" aria-hidden="true" />

          {/* Speed Toggle (1x / 2x / 3x) */}
          <button
            type="button"
            onClick={cycleSpeed}
            title="Ubah kecepatan Swarm (tombol 1 / 2 / 3)"
            className="inline-flex h-7 cursor-pointer items-center gap-1 rounded-full border border-white/10 bg-white/5 px-2.5 font-mono text-[10.5px] font-semibold text-zinc-200 transition-colors hover:border-sky-400/50 hover:bg-blue-500/20 hover:text-white"
          >
            {speed === 1 ? (
              <Play className="h-3 w-3 text-sky-400" aria-hidden="true" />
            ) : (
              <FastForward className="h-3 w-3 text-cyan-300" aria-hidden="true" />
            )}
            <span>{speed}×</span>
          </button>

          {/* Web Audio Sound Toggle (M) */}
          <button
            type="button"
            onClick={toggleSound}
            aria-pressed={soundOn}
            title={soundOn ? "Matikan suara Swarm (M)" : "Aktifkan suara Swarm (M)"}
            className={`inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border transition-colors ${
              soundOn
                ? "border-cyan-400/50 bg-cyan-500/20 text-cyan-200"
                : "border-white/10 bg-white/5 text-zinc-400 hover:border-sky-400/40 hover:text-white"
            }`}
          >
            {soundOn ? (
              <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>

          {/* Skip / Go Live Button (Esc) */}
          <button
            type="button"
            onClick={handleSkip}
            title="Lewati animasi (Esc)"
            className="inline-flex h-7 cursor-pointer items-center gap-1 rounded-full border border-white/12 bg-white/10 px-2.5 font-mono text-[10.5px] font-semibold tracking-wide text-white transition-colors hover:border-sky-400/60 hover:bg-blue-600/80"
          >
            <span>Skip</span>
            <X className="h-3 w-3" aria-hidden="true" />
          </button>
        </div>
      </div>
    </>
  );
}
