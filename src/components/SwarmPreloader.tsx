"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { FastForward, Play, Volume2, VolumeX, X } from "lucide-react";
import { PROJECTS_LIST, SITE_CONFIG, TOOLS_LIST } from "@/data/portfolio";
import { SwarmAudioEngine } from "@/lib/swarmAudio";

interface SwarmPreloaderProps {
  active: boolean;
  isReplay?: boolean;
  onComplete: () => void;
}

type CursorTool = "pointer" | "crosshair" | "text" | "pen" | "duplicate";

interface LiveRect {
  key: string;
  el: HTMLElement;
  x: number;
  y: number;
  w: number;
  h: number;
  radius: number;
  visible: boolean;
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
  el: HTMLElement;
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

interface ScrollStops {
  top: number;
  about: number;
  tools: number;
  projectTop: number;
  projectBottom: number;
  contact: number;
  thanks: number;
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

// Full-page Tour Timeline (seconds at 1x speed):
// 0.00–2.55 Hero | 2.55–4.55 About | 4.55–6.35 Tools | 6.35–8.45 Projects |
// 8.45–10.15 Contact | 10.15–11.95 Special Thanks & Footer | 11.95–13.35 Glide back to top & exit
const BUILD_COMPLETE_AT = 11.75;
const RETURN_START_AT = 11.95;
const RETURN_END_AT = 12.88;
const TOTAL_DURATION = 13.45;
const SAFETY_TIMEOUT_MS = 24000;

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

function easeInOutQuint(t: number): number {
  const u = clamp(t, 0, 1);
  return u < 0.5
    ? 16 * u * u * u * u * u
    : 1 - Math.pow(-2 * u + 2, 5) / 2;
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
  const radius = Math.min(Math.max(0, r), Math.abs(w) / 2, Math.abs(h) / 2);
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

function collectSwarmElements(): Map<string, HTMLElement> {
  const map = new Map<string, HTMLElement>();
  const nodes = document.querySelectorAll<HTMLElement>("[data-swarm]");
  nodes.forEach((el) => {
    const key = el.getAttribute("data-swarm");
    if (key) map.set(key, el);
  });
  return map;
}

function computeScrollStops(): ScrollStops {
  const vh = window.innerHeight;
  const maxScroll = Math.max(0, document.documentElement.scrollHeight - vh);
  const stopFor = (id: string, topMarginRatio: number): number => {
    const el = document.getElementById(id);
    if (!el) return 0;
    const absTop = el.getBoundingClientRect().top + window.scrollY;
    return clamp(absTop - vh * topMarginRatio, 0, maxScroll);
  };

  const projectTop = stopFor("project", 0.08);
  const projectEl = document.getElementById("project");
  const projectSpan = projectEl
    ? Math.max(0, projectEl.offsetHeight - vh * 0.82)
    : 320;
  const projectBottom = clamp(projectTop + projectSpan, projectTop, maxScroll);

  return {
    top: 0,
    about: stopFor("about", 0.09),
    tools: stopFor("tools", 0.11),
    projectTop,
    projectBottom,
    contact: stopFor("contact", 0.08),
    thanks: maxScroll,
  };
}

function computeCameraScrollY(t: number, stops: ScrollStops): number {
  if (t <= 2.55) return stops.top;
  if (t <= 3.12) {
    return lerp(stops.top, stops.about, easeInOutCubic(phaseProgress(t, 2.55, 3.12)));
  }
  if (t <= 4.55) return stops.about;
  if (t <= 5.05) {
    return lerp(stops.about, stops.tools, easeInOutCubic(phaseProgress(t, 4.55, 5.05)));
  }
  if (t <= 6.35) return stops.tools;
  if (t <= 6.85) {
    return lerp(stops.tools, stops.projectTop, easeInOutCubic(phaseProgress(t, 6.35, 6.85)));
  }
  if (t <= 8.45) {
    return lerp(stops.projectTop, stops.projectBottom, easeInOutCubic(phaseProgress(t, 6.85, 8.45)));
  }
  if (t <= 8.95) {
    return lerp(stops.projectBottom, stops.contact, easeInOutCubic(phaseProgress(t, 8.45, 8.95)));
  }
  if (t <= 10.15) return stops.contact;
  if (t <= 10.65) {
    return lerp(stops.contact, stops.thanks, easeInOutCubic(phaseProgress(t, 10.15, 10.65)));
  }
  if (t <= RETURN_START_AT) return stops.thanks;
  if (t <= RETURN_END_AT) {
    // Smooth expressive glide straight back to tampilan awal (top Hero)!
    return lerp(
      stops.thanks,
      0,
      easeInOutQuint(phaseProgress(t, RETURN_START_AT, RETURN_END_AT))
    );
  }
  return 0;
}

function resetAllSwarmDomAttributes(): void {
  const nodes = document.querySelectorAll<HTMLElement>("[data-swarm]");
  nodes.forEach((el) => {
    el.removeAttribute("data-swarm-revealed");
    el.removeAttribute("data-swarm-wiping");
    el.style.clipPath = "";
  });
}

function revealAllSwarmDomElements(): void {
  const nodes = document.querySelectorAll<HTMLElement>("[data-swarm]");
  nodes.forEach((el) => {
    el.setAttribute("data-swarm-revealed", "true");
    el.removeAttribute("data-swarm-wiping");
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
    if (ok) engine.playClick();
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
      window.scrollTo({ top: 0, behavior: "auto" });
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

    // Start cleanly at top of page
    window.scrollTo({ top: 0, behavior: "auto" });

    const audio = new SwarmAudioEngine();
    audioRef.current = audio;
    if (isReplay) {
      setSoundOn(audio.unlock());
    } else {
      setSoundOn(false);
    }

    speedRef.current = 1;
    setSpeed(1);
    setProgressPct(0);
    setStatusLabel("Gathering swarm");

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

    let elMap = collectSwarmElements();
    let scrollStops = computeScrollStops();

    const radiusCache = new Map<string, number>();
    const getLiveRect = (key: string): LiveRect | null => {
      const el = elMap.get(key);
      if (!el) return null;
      const rect = el.getBoundingClientRect();
      if (rect.width < 2 || rect.height < 2) return null;

      let radius = radiusCache.get(key);
      if (radius === undefined) {
        radius = Math.min(parseFloat(window.getComputedStyle(el).borderTopLeftRadius) || 12, 28);
        radiusCache.set(key, radius);
      }

      const visible = rect.bottom > -20 && rect.top < height + 20;
      return {
        key,
        el,
        x: rect.left,
        y: rect.top,
        w: rect.width,
        h: rect.height,
        radius,
        visible,
      };
    };

    const isMobile = width < 768;
    const agentSpecs = isMobile ? MOBILE_AGENTS : DESKTOP_AGENTS;
    setAgentCount(agentSpecs.length);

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
        springK: 230 + (idx % 3) * 24,
        damping: 22.5 + (idx % 2) * 2.5,
      };
    });

    const getAgent = (index: number): BoidAgent =>
      agents[index % agents.length];

    const realPointer = { x: width * 0.5, y: height * 0.44, moved: false };
    const onPointerMove = (e: PointerEvent) => {
      realPointer.x = e.clientX;
      realPointer.y = e.clientY;
      realPointer.moved = true;
    };

    const onResize = () => {
      syncCanvasSize();
      elMap = collectSwarmElements();
      scrollStops = computeScrollStops();
    };

    if (typeof document !== "undefined" && "fonts" in document) {
      void document.fonts.ready.then(() => {
        if (!finished) {
          scrollStops = computeScrollStops();
        }
      });
    }

    const revealedKeys = new Set<string>();
    const startedKeys = new Set<string>();
    const lockPulses: LockPulse[] = [];
    const clickRipples: ClickRipple[] = [];
    const typedCounters = new Map<string, number>();
    let completionChordPlayed = false;

    const markStarted = (
      key: string,
      x: number,
      y: number,
      ag: BoidAgent,
      t: number,
      silent = false
    ) => {
      if (startedKeys.has(key)) return;
      startedKeys.add(key);
      ag.clicking = 1;
      if (!silent) audio.playClick();
      clickRipples.push({ x, y, color: ag.color, bornAt: t, duration: 0.3 });
    };

    const revealTarget = (
      key: string,
      color: string,
      t: number,
      silentChime = false
    ) => {
      if (revealedKeys.has(key)) return;
      revealedKeys.add(key);
      const el = elMap.get(key);
      if (el) {
        el.removeAttribute("data-swarm-wiping");
        el.style.clipPath = "";
        el.setAttribute("data-swarm-revealed", "true");
        lockPulses.push({
          el,
          radius: radiusCache.get(key) ?? 14,
          color,
          bornAt: t,
          duration: 0.38,
        });
      }
      if (!silentChime) audio.playLockChime();
    };

    let finished = false;
    let rafId = 0;

    const finish = () => {
      if (finished) return;
      finished = true;
      if (rafId) window.cancelAnimationFrame(rafId);
      revealAllSwarmDomElements();
      window.scrollTo({ top: 0, behavior: "auto" });
      audio.dispose();
      onComplete();
    };
    finishRef.current = finish;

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
        setSoundOn(audio.setEnabled(!audio.isEnabled()));
      }
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("keydown", onKeyDown);

    const safetyTimer = window.setTimeout(finish, SAFETY_TIMEOUT_MS);

    let simTime = 0;
    let lastFrameTime = performance.now();
    let lastUiSync = 0;
    let lastScrollStopsRefresh = 0;

    // ── Canvas Drawing Primitives ────────────────────────────────────────

    const drawDimensionBadge = (
      cx: number,
      cy: number,
      label: string,
      bg = "#2563eb"
    ) => {
      ctx.save();
      ctx.font = '600 10px "JetBrains Mono", ui-monospace, monospace';
      const padX = 7;
      const bw = ctx.measureText(label).width + padX * 2;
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
      color = "rgba(56, 189, 248, 0.34)"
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
      rect: LiveRect,
      p: number,
      color: string,
      showGuides = true,
      showBadge = true
    ) => {
      const e = easeInOutCubic(p);
      const curW = Math.max(8, rect.w * e);
      const curH = Math.max(8, rect.h * e);

      if (showGuides) {
        drawAlignmentGuides(rect.x, rect.y, curW, curH, 0.65);
      }

      ctx.save();
      drawRoundedRectPath(
        ctx,
        rect.x,
        rect.y,
        curW,
        curH,
        Math.min(rect.radius, curH / 2)
      );
      ctx.fillStyle = `${color}16`;
      ctx.fill();
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.25;
      ctx.setLineDash([5, 3]);
      ctx.stroke();
      ctx.restore();

      drawCornerHandles(rect.x, rect.y, curW, curH, color);
      if (showBadge) {
        drawDimensionBadge(
          rect.x + curW / 2,
          rect.y + curH + 7,
          `${Math.round(curW)} × ${Math.round(curH)}`,
          "#2563eb"
        );
      }

      return { tipX: rect.x + curW, tipY: rect.y + curH };
    };

    // ── Reusable Declarative Task Runners ────────────────────────────────

    const runBoxTask = (
      key: string,
      start: number,
      end: number,
      agentIdx: number,
      opts?: { showGuides?: boolean; showBadge?: boolean; silent?: boolean }
    ) => {
      if (simTime < start) return;
      const ag = getAgent(agentIdx);
      if (simTime < end) {
        const rect = getLiveRect(key);
        if (!rect || !rect.visible) return;
        const p = phaseProgress(simTime, start, end);
        markStarted(key, rect.x, rect.y, ag, simTime, opts?.silent);
        const tip = drawDraftBox(
          rect,
          p,
          ag.color,
          opts?.showGuides ?? false,
          opts?.showBadge ?? true
        );
        ag.targetX = tip.tipX;
        ag.targetY = tip.tipY;
        ag.tool = "crosshair";
      } else {
        revealTarget(key, ag.color, simTime, opts?.silent);
      }
    };

    const runDuplicateTask = (
      key: string,
      fromKey: string,
      start: number,
      end: number,
      agentIdx: number,
      silent = false
    ) => {
      if (simTime < start) return;
      const ag = getAgent(agentIdx);
      if (simTime < end) {
        const rect = getLiveRect(key);
        if (!rect || !rect.visible) return;
        const fromRect = getLiveRect(fromKey);
        const p = phaseProgress(simTime, start, end);
        const e = easeInOutCubic(p);

        const sx = fromRect ? fromRect.x : rect.x - 40;
        const sy = fromRect ? fromRect.y : rect.y;
        const curX = lerp(sx, rect.x, e);
        const curY = lerp(sy, rect.y, e);

        markStarted(key, sx, sy, ag, simTime, silent);

        ctx.save();
        drawRoundedRectPath(ctx, curX, curY, rect.w, rect.h, rect.radius);
        ctx.fillStyle = "rgba(6, 182, 212, 0.14)";
        ctx.fill();
        ctx.strokeStyle = "#22d3ee";
        ctx.lineWidth = 1.4;
        ctx.setLineDash([5, 3]);
        ctx.stroke();
        ctx.restore();

        if (fromRect && Math.abs(rect.y - fromRect.y) < 16 && curX > fromRect.x + fromRect.w + 4) {
          const gapStart = fromRect.x + fromRect.w;
          const gapEnd = curX;
          const gapPx = Math.round(gapEnd - gapStart);
          const midY = curY + rect.h / 2;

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

          drawDimensionBadge((gapStart + gapEnd) / 2, curY - 22, `${gapPx}px`, "#f43f5e");
        }

        ag.targetX = curX + rect.w * 0.55;
        ag.targetY = curY + rect.h * 0.5;
        ag.tool = "duplicate";
      } else {
        revealTarget(key, ag.color, simTime, silent);
      }
    };

    const runTypeHeadingTask = (
      key: string,
      fullText: string,
      start: number,
      end: number,
      typeAgentIdx: number,
      coAgentIdx?: number
    ) => {
      if (simTime < start) return;
      const typeAg = getAgent(typeAgentIdx);
      if (simTime < end) {
        const rect = getLiveRect(key);
        if (!rect || !rect.visible) return;

        const targetTextEl = (rect.el.querySelector("h1, h2") as HTMLElement | null) || rect.el;
        const textRect = targetTextEl.getBoundingClientRect();
        const cs = window.getComputedStyle(targetTextEl);
        const fontSize = parseFloat(cs.fontSize) || 44;
        const lineHeight = parseFloat(cs.lineHeight) || fontSize * 1.1;
        const isCentered = cs.textAlign === "center";

        const dur = end - start;
        const frameP = phaseProgress(simTime, start, start + dur * 0.2);
        const typeP = phaseProgress(simTime, start + dur * 0.14, end - dur * 0.06);

        markStarted(key, textRect.left, textRect.top, typeAg, simTime);

        const frameW = textRect.width * easeOutCubic(frameP);
        ctx.save();
        drawRoundedRectPath(
          ctx,
          textRect.left - 6,
          textRect.top - 6,
          frameW + 12,
          textRect.height + 12,
          8
        );
        ctx.strokeStyle = "rgba(244, 114, 182, 0.55)";
        ctx.lineWidth = 1;
        ctx.setLineDash([4, 4]);
        ctx.stroke();
        ctx.restore();

        drawCornerHandles(
          textRect.left - 6,
          textRect.top - 6,
          frameW + 12,
          textRect.height + 12,
          "#f472b6"
        );
        drawDimensionBadge(
          isCentered
            ? textRect.left + textRect.width / 2
            : textRect.left + Math.min(frameW, 130) * 0.5 + 32,
          textRect.top - 25,
          `Inter 900 · ${Math.round(fontSize)}px`,
          "#db2777"
        );

        const charCount = Math.floor(easeOutCubic(typeP) * fullText.length);
        const prevChars = typedCounters.get(key) ?? 0;
        if (charCount > prevChars) {
          if (charCount % 2 === 0) audio.playKeyTick();
          typedCounters.set(key, charCount);
        }

        const visibleText = fullText.slice(0, charCount);
        ctx.save();
        ctx.font = `900 ${fontSize}px "Inter", system-ui, sans-serif`;
        ctx.textAlign = "left";
        ctx.textBaseline = "top";

        const lines = wrapCanvasText(ctx, visibleText, textRect.width);
        const grad = ctx.createLinearGradient(
          textRect.left,
          textRect.top,
          textRect.left + textRect.width,
          textRect.top
        );
        grad.addColorStop(0, "#ffffff");
        grad.addColorStop(0.55, "#e0f2fe");
        grad.addColorStop(1, "#67e8f9");
        ctx.fillStyle = grad;

        let caretX = isCentered
          ? textRect.left + textRect.width / 2
          : textRect.left;
        let caretY = textRect.top;
        lines.forEach((line, idx) => {
          const lineW = ctx.measureText(line).width;
          const drawX = isCentered
            ? textRect.left + (textRect.width - lineW) / 2
            : textRect.left;
          const ly = textRect.top + idx * lineHeight;
          ctx.fillText(line, drawX, ly);
          if (idx === lines.length - 1) {
            caretX = drawX + lineW + 3;
            caretY = ly;
          }
        });

        const blink = Math.floor(simTime * 8) % 2 === 0 || typeP < 0.95;
        if (blink) {
          ctx.fillStyle = "#38bdf8";
          ctx.fillRect(caretX, caretY + 3, 3, fontSize * 0.9);
        }
        ctx.restore();

        typeAg.targetX = caretX + 6;
        typeAg.targetY = caretY + fontSize * 0.45;
        typeAg.tool = "text";

        if (coAgentIdx !== undefined) {
          const coAg = getAgent(coAgentIdx);
          coAg.targetX = textRect.left + frameW + 6;
          coAg.targetY = textRect.top + textRect.height * 0.5;
          coAg.tool = frameP < 1 ? "crosshair" : "pointer";
        }
      } else {
        revealTarget(key, typeAg.color, simTime);
      }
    };

    const runWipeCardTask = (
      key: string,
      start: number,
      end: number,
      leadAgentIdx: number,
      penAgentIdx: number,
      opts?: { badgeColor?: string; showBadge?: boolean; silent?: boolean }
    ) => {
      if (simTime < start) return;
      const leadAg = getAgent(leadAgentIdx);
      const penAg = getAgent(penAgentIdx);

      if (simTime < end) {
        const rect = getLiveRect(key);
        if (!rect || !rect.visible) return;

        const dur = end - start;
        const dragP = phaseProgress(simTime, start, start + dur * 0.36);
        const penP = phaseProgress(simTime, start + dur * 0.28, start + dur * 0.66);
        const wipeP = phaseProgress(simTime, start + dur * 0.52, end);

        markStarted(key, rect.x, rect.y, leadAg, simTime, opts?.silent);

        if (dragP < 1) {
          const tip = drawDraftBox(rect, dragP, leadAg.color, true, opts?.showBadge ?? true);
          leadAg.targetX = tip.tipX;
          leadAg.targetY = tip.tipY;
          leadAg.tool = "crosshair";
        } else {
          ctx.save();
          drawRoundedRectPath(ctx, rect.x, rect.y, rect.w, rect.h, rect.radius);
          ctx.strokeStyle = `${leadAg.color}55`;
          ctx.lineWidth = 1;
          ctx.setLineDash([4, 4]);
          ctx.stroke();
          ctx.restore();
          drawCornerHandles(rect.x, rect.y, rect.w, rect.h, leadAg.color);
        }

        if (penP > 0 && penP <= 1) {
          const perim = 2 * (rect.w + rect.h);
          const pt = sampleRectPerimeter(rect.x, rect.y, rect.w, rect.h, easeInOutCubic(penP));
          ctx.save();
          drawRoundedRectPath(ctx, rect.x, rect.y, rect.w, rect.h, rect.radius);
          ctx.strokeStyle = "#38bdf8";
          ctx.lineWidth = 2.1;
          ctx.setLineDash([perim * easeInOutCubic(penP), perim]);
          ctx.shadowColor = "rgba(56, 189, 248, 0.7)";
          ctx.shadowBlur = 10;
          ctx.stroke();
          ctx.restore();

          penAg.targetX = pt.x;
          penAg.targetY = pt.y;
          penAg.tool = "pen";
        }

        if (wipeP > 0) {
          const easedWipe = easeInOutCubic(wipeP);
          const insetBottom = Math.max(0, (1 - easedWipe) * 100);
          rect.el.setAttribute("data-swarm-wiping", "true");
          rect.el.setAttribute("data-swarm-revealed", "true");
          rect.el.style.clipPath = `inset(0% 0% ${insetBottom.toFixed(2)}% 0% round ${rect.radius}px)`;

          const scanY = rect.y + rect.h * easedWipe;
          ctx.save();
          const scanGrad = ctx.createLinearGradient(rect.x, scanY - 22, rect.x, scanY + 3);
          scanGrad.addColorStop(0, "rgba(56, 189, 248, 0)");
          scanGrad.addColorStop(0.85, "rgba(56, 189, 248, 0.25)");
          scanGrad.addColorStop(1, "rgba(56, 189, 248, 0.85)");
          ctx.fillStyle = scanGrad;
          ctx.fillRect(rect.x, scanY - 22, rect.w, 24);

          ctx.strokeStyle = "#67e8f9";
          ctx.lineWidth = 2;
          ctx.shadowColor = "#38bdf8";
          ctx.shadowBlur = 10;
          ctx.beginPath();
          ctx.moveTo(rect.x, scanY);
          ctx.lineTo(rect.x + rect.w, scanY);
          ctx.stroke();
          ctx.restore();

          if (opts?.showBadge ?? true) {
            drawDimensionBadge(
              rect.x + rect.w / 2,
              rect.y + rect.h + 8,
              `RENDER ${Math.round(easedWipe * 100)}% · ${Math.round(rect.w)}×${Math.round(rect.h)}`,
              opts?.badgeColor ?? "#4f46e5"
            );
          }

          leadAg.targetX = rect.x + rect.w * (0.2 + 0.6 * Math.sin(easedWipe * Math.PI));
          leadAg.targetY = scanY;
          leadAg.tool = "pointer";
        }
      } else {
        revealTarget(key, leadAg.color, simTime, opts?.silent);
      }
    };

    const runPenCardTask = (
      key: string,
      start: number,
      end: number,
      agentIdx: number,
      strokeColor = "#38bdf8",
      badgeText?: string
    ) => {
      if (simTime < start) return;
      const ag = getAgent(agentIdx);
      if (simTime < end) {
        const rect = getLiveRect(key);
        if (!rect || !rect.visible) return;
        const p = phaseProgress(simTime, start, end);
        const e = easeInOutCubic(p);
        markStarted(key, rect.x, rect.y, ag, simTime);

        const perim = 2 * (rect.w + rect.h);
        const pt = sampleRectPerimeter(rect.x, rect.y, rect.w, rect.h, e);

        ctx.save();
        drawRoundedRectPath(ctx, rect.x, rect.y, rect.w, rect.h, rect.radius);
        ctx.fillStyle = `${strokeColor}14`;
        ctx.fill();
        ctx.strokeStyle = strokeColor;
        ctx.lineWidth = 2;
        ctx.setLineDash([perim * e, perim]);
        ctx.shadowColor = strokeColor;
        ctx.shadowBlur = 10;
        ctx.stroke();
        ctx.restore();

        drawCornerHandles(rect.x, rect.y, rect.w, rect.h, strokeColor);
        drawDimensionBadge(
          rect.x + rect.w / 2,
          rect.y + rect.h + 7,
          badgeText ?? `${Math.round(rect.w)} × ${Math.round(rect.h)}`,
          "#2563eb"
        );

        ag.targetX = pt.x;
        ag.targetY = pt.y;
        ag.tool = "pen";
      } else {
        revealTarget(key, strokeColor, simTime);
      }
    };

    const runLinesSweepTask = (
      key: string,
      start: number,
      end: number,
      agentIdx: number,
      lineCount = 3
    ) => {
      if (simTime < start) return;
      const ag = getAgent(agentIdx);
      if (simTime < end) {
        const rect = getLiveRect(key);
        if (!rect || !rect.visible) return;
        const e = easeInOutCubic(phaseProgress(simTime, start, end));
        markStarted(key, rect.x, rect.y, ag, simTime);

        ctx.save();
        drawRoundedRectPath(ctx, rect.x - 4, rect.y - 4, rect.w + 8, rect.h + 8, 6);
        ctx.strokeStyle = `${ag.color}66`;
        ctx.lineWidth = 1;
        ctx.setLineDash([4, 4]);
        ctx.stroke();

        const lineGap = rect.h / lineCount;
        let activeX = rect.x;
        let activeY = rect.y + 8;

        for (let i = 0; i < lineCount; i++) {
          const lp = clamp(e * lineCount - i, 0, 1);
          const maxLineW = i === lineCount - 1 ? rect.w * 0.72 : rect.w * 0.96;
          const lw = maxLineW * lp;
          const ly = rect.y + i * lineGap + 6;
          if (lw > 2) {
            drawRoundedRectPath(ctx, rect.x, ly, lw, 10, 4);
            ctx.fillStyle = "rgba(161, 161, 170, 0.34)";
            ctx.fill();
            activeX = rect.x + lw;
            activeY = ly + 5;
          }
        }

        ctx.fillStyle = ag.color;
        ctx.fillRect(activeX + 3, activeY - 7, 2.5, 14);
        ctx.restore();

        ag.targetX = activeX + 5;
        ag.targetY = activeY;
        ag.tool = "text";
      } else {
        revealTarget(key, ag.color, simTime);
      }
    };

    // ── Blueprint Overlay + Scrolling Figma Pixel Rulers ─────────────────

    const drawBlueprintOverlay = (bgAlpha: number, currentScrollY: number) => {
      if (backdropRef.current) {
        backdropRef.current.style.opacity = bgAlpha.toFixed(3);
        // Parallax dot-grid cleanly with scroll so the canvas moves physically!
        const gridY = -(currentScrollY % 28);
        backdropRef.current.style.backgroundPosition = `0 0, 24px ${gridY.toFixed(1)}px`;
      }
      if (bgAlpha <= 0.005) return;

      ctx.save();

      // Localized glowing grid dots around active cursors
      const spacing = isMobile ? 32 : 28;
      const offsetY = ((24 - currentScrollY) % spacing + spacing) % spacing;
      for (const ag of agents) {
        if (ag.opacity < 0.2) continue;
        const startX = Math.max(24, Math.floor((ag.x - 74) / spacing) * spacing);
        const endX = Math.min(width, ag.x + 74);
        const startY = Math.max(
          24,
          Math.floor((ag.y - 74 - offsetY) / spacing) * spacing + offsetY
        );
        const endY = Math.min(height, ag.y + 74);
        for (let gx = startX; gx <= endX; gx += spacing) {
          for (let gy = startY; gy <= endY; gy += spacing) {
            const dist = Math.hypot(gx - ag.x, gy - ag.y);
            if (dist < 74) {
              const boost = (1 - dist / 74) * 0.62 * bgAlpha;
              ctx.fillStyle = `rgba(56, 189, 248, ${boost.toFixed(3)})`;
              ctx.fillRect(gx - 0.5, gy - 0.5, 2.2, 2.2);
            }
          }
        }
      }

      // Figma-style Top & Left Pixel Rulers (Left ruler shows LIVE absolute page Y!)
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

      const firstTickDocY = Math.floor(currentScrollY / 10) * 10;
      for (let docY = firstTickDocY; docY < currentScrollY + height; docY += 10) {
        const screenY = docY - currentScrollY + rulerSize;
        if (screenY < rulerSize || screenY > height) continue;
        const isMajor = docY % 100 === 0;
        const isMid = docY % 50 === 0;
        const tickW = isMajor ? 9 : isMid ? 6 : 3;
        ctx.beginPath();
        ctx.moveTo(rulerSize, screenY + 0.5);
        ctx.lineTo(rulerSize - tickW, screenY + 0.5);
        ctx.stroke();
      }

      // Live agent projections on both rulers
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

      // Multiplayer Name Pill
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

    // ── Main 60fps Full-Page Tour & Boid Physics Loop ────────────────────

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

      // Periodically refresh scroll stops in case dynamic components (e.g. Lanyard3D) changed height
      if (now - lastScrollStopsRefresh > 500) {
        lastScrollStopsRefresh = now;
        scrollStops = computeScrollStops();
      }

      // Drive smooth Auto-Scroll Tour camera from Hero -> About -> Tools -> Projects -> Contact -> Special Thanks -> Top!
      const targetScrollY = computeCameraScrollY(simTime, scrollStops);
      window.scrollTo(0, targetScrollY);
      const currentScrollY = window.scrollY;

      // Sync HUD status cleanly (~16Hz)
      if (now - lastUiSync > 60) {
        lastUiSync = now;
        const pct = Math.min(
          100,
          Math.round(clamp(simTime / BUILD_COMPLETE_AT, 0, 1) * 100)
        );
        setProgressPct(pct);

        if (simTime < 0.42) {
          setStatusLabel("Gathering swarm");
        } else if (simTime < 2.6) {
          setStatusLabel("Hero & 3D Profile Card");
        } else if (simTime < 4.6) {
          setStatusLabel("About Me & 3D Lanyard");
        } else if (simTime < 6.4) {
          setStatusLabel("Tools & Technologies");
        } else if (simTime < 8.5) {
          setStatusLabel("Projects ChromaGrid");
        } else if (simTime < 10.2) {
          setStatusLabel("Contact Console");
        } else if (simTime < RETURN_START_AT) {
          setStatusLabel("Special Thanks & Footer");
        } else {
          setStatusLabel("Returning to top...");
        }
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      // Blueprint grid stays active through Special Thanks, then dissolves smoothly during return to top!
      const bgFade = phaseProgress(simTime, RETURN_START_AT, RETURN_END_AT);
      const bgAlpha = 1 - easeInOutCubic(bgFade);
      drawBlueprintOverlay(bgAlpha, currentScrollY);

      // Default tool for every agent each frame
      for (const ag of agents) {
        ag.tool = "pointer";
      }

      // ── STAGE 0: Gathering around center (0.00 -> 0.42s) ───────────────
      if (simTime < 0.42) {
        const gatherP = easeOutCubic(phaseProgress(simTime, 0, 0.4));
        const cx = width * 0.5;
        const cy = height * 0.42;
        const orbitR = lerp(110, 44, gatherP);

        agents.forEach((ag, idx) => {
          const theta = (idx / agents.length) * Math.PI * 2 + simTime * 2.4;
          ag.targetX = cx + Math.cos(theta) * orbitR;
          ag.targetY = cy + Math.sin(theta) * orbitR;
        });

        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, lerp(14, 72, gatherP), 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(56, 189, 248, ${(0.35 * (1 - gatherP * 0.65)).toFixed(3)})`;
        ctx.lineWidth = 1.25;
        ctx.setLineDash([4, 5]);
        ctx.stroke();
        ctx.restore();
      } else if (simTime < RETURN_START_AT) {
        // Gentle flocking patrol for any currently unassigned agent
        agents.forEach((ag, idx) => {
          const idleAngle = idx * 0.85 + simTime * 0.9;
          ag.targetX =
            width * (0.2 + (idx % 4) * 0.2) + Math.cos(idleAngle) * 34;
          ag.targetY =
            height * (0.28 + Math.floor(idx / 4) * 0.36) +
            Math.sin(idleAngle) * 26;
        });
      }

      // ── STAGE 1: HERO & NAVBAR (0.38 -> 2.55s) ─────────────────────────
      runBoxTask("nav-brand", 0.38, 0.82, 0, { showGuides: true });
      const navLinksKey = getLiveRect("nav-links") ? "nav-links" : "nav-mobile-btn";
      runBoxTask(navLinksKey, 0.44, 0.92, 2, { showGuides: true });
      runBoxTask("hero-quote", 0.56, 1.06, 6);
      runTypeHeadingTask("hero-heading", `Hi I'm ${SITE_CONFIG.owner}`, 0.72, 1.72, 3, 1);
      runWipeCardTask("hero-card", 0.68, 2.08, 4, 7);
      runLinesSweepTask("hero-bio", 1.35, 1.98, 5, 3);
      runBoxTask("hero-cta-primary", 1.72, 2.16, 0);
      runDuplicateTask("hero-cta-secondary", "hero-cta-primary", 1.98, 2.48, 1);

      // ── STAGE 2: ABOUT ME & 3D LANYARD (2.90 -> 4.55s) ─────────────────
      runPenCardTask("about-shell", 2.92, 3.36, 2, "#38bdf8", "ABOUT CONTAINER");
      runTypeHeadingTask("about-heading", "About Me", 3.32, 3.74, 3);
      runLinesSweepTask("about-body", 3.44, 4.02, 5, 4);
      runBoxTask("about-badges", 3.82, 4.18, 6);
      runBoxTask("about-stats", 3.96, 4.42, 0);
      runWipeCardTask("about-lanyard", 3.34, 4.46, 4, 7, { badgeColor: "#0284c7" });

      // ── STAGE 3: TOOLS & TECHNOLOGIES BLITZ (4.92 -> 6.32s) ────────────
      runTypeHeadingTask("tools-heading", "Tools & Technologies", 4.92, 5.32, 3);
      const toolStep = Math.min(0.068, 0.86 / Math.max(1, TOOLS_LIST.length));
      for (let i = 0; i < TOOLS_LIST.length; i++) {
        const tStart = 5.16 + i * toolStep;
        const tEnd = Math.min(6.34, tStart + 0.34);
        const agIdx = i % agents.length;
        if (i > 0 && i % 4 !== 0) {
          runDuplicateTask(`tool-${i}`, `tool-${i - 1}`, tStart, tEnd, agIdx, i % 3 !== 0);
        } else {
          runBoxTask(`tool-${i}`, tStart, tEnd, agIdx, {
            showBadge: i % 4 === 0,
            silent: i % 3 !== 0,
          });
        }
      }

      // ── STAGE 4: PROJECTS CHROMAGRID (6.72 -> 8.45s) ───────────────────
      runTypeHeadingTask("project-heading", "Project", 6.72, 7.08, 3);
      const projectRows = Math.max(1, Math.ceil(PROJECTS_LIST.length / 3));
      const rowStep = projectRows > 2 ? 0.42 : 0.56;
      for (let i = 0; i < PROJECTS_LIST.length; i++) {
        const pStart = 6.94 + Math.floor(i / 3) * rowStep + (i % 3) * 0.12;
        const pEnd = Math.min(8.44, pStart + 0.64);
        runWipeCardTask(`project-${i}`, pStart, pEnd, (i * 2) % agents.length, (i * 2 + 1) % agents.length, {
          badgeColor: "#2563eb",
          showBadge: true,
          silent: i % 2 === 1,
        });
      }

      // ── STAGE 5: CONTACT CONSOLE (8.82 -> 10.15s) ──────────────────────
      runTypeHeadingTask("contact-heading", "Contact", 8.82, 9.16, 3);
      runBoxTask("contact-info", 9.06, 9.68, 0, { showGuides: true });
      runPenCardTask("contact-form", 9.16, 9.98, 4, "#06b6d4", "CONTACT FORM");

      // ── STAGE 6: SPECIAL THANKS & FOOTER ("sampai thanks to") (10.48 -> 11.75s)
      runPenCardTask("thanks-box", 10.52, 11.34, 5, "#f472b6", "SPECIAL THANKS");
      // Second helper cursor sweeps inside Special Thanks lines for extra love!
      if (simTime >= 10.72 && simTime < 11.34) {
        const tRect = getLiveRect("thanks-box");
        if (tRect && tRect.visible) {
          const tp = easeInOutCubic(phaseProgress(simTime, 10.72, 11.34));
          const helper = getAgent(1);
          helper.targetX = tRect.x + 24 + (tRect.w - 48) * tp;
          helper.targetY = tRect.y + tRect.h * (0.45 + 0.25 * Math.sin(tp * Math.PI * 2));
          helper.tool = "text";
        }
      }
      runBoxTask("footer-bar", 11.12, 11.58, 2, { showGuides: true });
      runBoxTask("dock", 11.24, 11.68, 6);

      // ── COMPLETION CHORD AT SPECIAL THANKS (11.75s) ────────────────────
      if (simTime >= BUILD_COMPLETE_AT && !completionChordPlayed) {
        completionChordPlayed = true;
        revealAllSwarmDomElements();
        audio.playCompleteChord();
      }

      // ── STAGE 7: GLIDE BACK TO TAMPILAN AWAL (TOP) & EXIT SALUTE ───────
      if (simTime >= RETURN_START_AT) {
        const retP = phaseProgress(simTime, RETURN_START_AT, RETURN_END_AT);
        const exitP = phaseProgress(simTime, RETURN_END_AT, TOTAL_DURATION);
        const fadeOut = 1 - easeInOutCubic(phaseProgress(simTime, RETURN_END_AT + 0.14, TOTAL_DURATION));

        agents.forEach((ag, idx) => {
          const ringAngle = (idx / agents.length) * Math.PI * 2 + simTime * 2.2;
          if (retP < 1) {
            // Stream upward in an aerodynamic V-formation while camera glides back to tampilan awal!
            const spread = (idx - (agents.length - 1) / 2) * (isMobile ? 42 : 58);
            ag.targetX = width * 0.5 + spread + Math.sin(simTime * 5 + idx) * 16;
            ag.targetY = height * 0.26 + Math.abs(spread) * 0.35;
          } else if (realPointer.moved && exitP < 0.55) {
            // Brief magnetic salute around user's real cursor at Hero
            ag.targetX = realPointer.x + Math.cos(ringAngle) * 48;
            ag.targetY = realPointer.y + Math.sin(ringAngle) * 48;
          } else {
            // Peel away smoothly toward edges
            const escapeR = lerp(70, Math.max(width, height) * 0.72, exitP);
            ag.targetX = realPointer.x + Math.cos(ringAngle) * escapeR;
            ag.targetY = realPointer.y + Math.sin(ringAngle) * escapeR;
          }
          ag.opacity = fadeOut;
          ag.scale = lerp(1, 0.75, 1 - fadeOut);
        });
      }

      // ── Render Lock-in Selection Pulses (tracking live rects!) & Ripples
      for (let i = lockPulses.length - 1; i >= 0; i--) {
        const pulse = lockPulses[i];
        const lp = (simTime - pulse.bornAt) / pulse.duration;
        if (lp >= 1) {
          lockPulses.splice(i, 1);
          continue;
        }
        const r = pulse.el.getBoundingClientRect();
        if (r.bottom < 0 || r.top > height) continue;

        const alpha = (1 - easeOutCubic(lp)) * 0.85;
        const expand = easeOutCubic(lp) * 6;
        ctx.save();
        drawRoundedRectPath(
          ctx,
          r.left - expand,
          r.top - expand,
          r.width + expand * 2,
          r.height + expand * 2,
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

      // ── Step Boid Separation + Spring Physics for Every Agent ──────────
      const physicsDt = Math.min(rawDt, 0.033);
      for (let i = 0; i < agents.length; i++) {
        const ag = agents[i];

        let ax = (ag.targetX - ag.x) * ag.springK - ag.vx * ag.damping;
        let ay = (ag.targetY - ag.y) * ag.springK - ag.vy * ag.damping;

        const isWorking = ag.tool !== "pointer";
        const sepWeight = isWorking ? 20 : 90;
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

        const desiredTilt = clamp(ag.vx * 0.00042, -0.26, 0.26);
        ag.tilt = lerp(ag.tilt, desiredTilt, 0.18);
        ag.clicking = Math.max(0, ag.clicking - physicsDt * 6.5);

        const lastPt = ag.trail[ag.trail.length - 1];
        if (!lastPt || Math.hypot(ag.x - lastPt.x, ag.y - lastPt.y) > 2.5) {
          ag.trail.push({ x: ag.x, y: ag.y });
          if (ag.trail.length > 14) ag.trail.shift();
        }
      }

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
      window.removeEventListener("resize", onResize);
      window.removeEventListener("keydown", onKeyDown);
      audio.dispose();
    };
  }, [active, isReplay, onComplete]);

  if (!active) return null;

  return (
    <>
      {/* Layer 1 (z-[5]): GPU-Composited Blueprint Grid Backdrop (below live DOM elements, above AuroraShader) */}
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

      {/* Layer 2 (z-[115]): Transparent Foreground Drafting, Rulers & Multiplayer Cursors */}
      <div
        role="status"
        aria-live="polite"
        aria-label={`Swarm Rebuild animasi membangun seluruh halaman ${progressPct} persen`}
        className="preloader-overlay fixed inset-0 z-[115] select-none pointer-events-none"
      >
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="block h-full w-full"
        />

        {/* Floating Swarm Tour Control HUD */}
        <div className="pointer-events-auto fixed bottom-[86px] left-1/2 z-[125] flex -translate-x-1/2 flex-col items-center gap-1.5 sm:bottom-6">
          <div className="flex items-center gap-2 rounded-full border border-sky-400/30 bg-[#070b16]/92 px-3.5 py-2 text-xs text-zinc-100 shadow-[0_14px_44px_rgba(0,0,0,0.85),0_0_28px_rgba(37,99,235,0.28)] backdrop-blur-xl">
            <div className="flex items-center gap-2 pr-1">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#38bdf8]" />
              </span>
              <span className="font-mono text-[10.5px] font-semibold tracking-[0.14em] text-sky-300 uppercase">
                Swarm Tour
              </span>
              <span className="hidden max-w-[180px] truncate text-[11px] text-zinc-400 sm:inline">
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

            <button
              type="button"
              onClick={handleSkip}
              title="Lewati animasi & kembali ke atas (Esc)"
              className="inline-flex h-7 cursor-pointer items-center gap-1 rounded-full border border-white/12 bg-white/10 px-2.5 font-mono text-[10.5px] font-semibold tracking-wide text-white transition-colors hover:border-sky-400/60 hover:bg-blue-600/80"
            >
              <span>Skip</span>
              <X className="h-3 w-3" aria-hidden="true" />
            </button>
          </div>

          {/* Slim Tour Progress Bar */}
          <div className="h-[2px] w-44 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-blue-500 to-cyan-400 transition-[width] duration-75 ease-out"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </div>
    </>
  );
}
