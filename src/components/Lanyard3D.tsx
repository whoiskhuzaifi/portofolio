"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Move, RotateCw } from "lucide-react";
import { SITE_CONFIG } from "@/data/portfolio";

interface RopeNode {
  x: number;
  y: number;
  z: number;
  oldX: number;
  oldY: number;
  oldZ: number;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function createFrontCardCanvas(portraitImg: HTMLImageElement | null) {
  const canvas = document.createElement("canvas");
  canvas.width = 768;
  canvas.height = 1152;
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;

  const W = canvas.width;
  const H = canvas.height;

  // Deep obsidian-blue brushed card background
  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, "#0d1b3d");
  bg.addColorStop(0.45, "#070c1c");
  bg.addColorStop(1, "#0b1530");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Subtle architectural grid
  ctx.strokeStyle = "rgba(56, 189, 248, 0.07)";
  ctx.lineWidth = 1;
  for (let x = 0; x <= W; x += 36) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, H);
    ctx.stroke();
  }
  for (let y = 0; y <= H; y += 36) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(W, y);
    ctx.stroke();
  }

  // Top aurora ambient wash
  const glow = ctx.createRadialGradient(W * 0.5, 110, 20, W * 0.5, 110, 420);
  glow.addColorStop(0, "rgba(6, 182, 212, 0.34)");
  glow.addColorStop(0.5, "rgba(37, 99, 235, 0.2)");
  glow.addColorStop(1, "rgba(9, 9, 11, 0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, 520);

  // Top holographic accent stripe
  const stripe = ctx.createLinearGradient(0, 0, W, 0);
  stripe.addColorStop(0, "#4f46e5");
  stripe.addColorStop(0.5, "#2563eb");
  stripe.addColorStop(1, "#06b6d4");
  ctx.fillStyle = stripe;
  ctx.fillRect(0, 0, W, 16);

  // Lanyard slot hole visual
  ctx.fillStyle = "#03050a";
  drawRoundedRect(ctx, W / 2 - 64, 44, 128, 26, 13);
  ctx.fill();
  ctx.strokeStyle = "rgba(148, 197, 255, 0.35)";
  ctx.lineWidth = 2;
  ctx.stroke();

  // Header metadata
  ctx.fillStyle = "#38bdf8";
  ctx.font = "700 22px Inter, system-ui, sans-serif";
  ctx.textAlign = "left";
  ctx.fillText("PORTOFOLIO PASS", 56, 122);

  // Active status pill
  ctx.fillStyle = "rgba(16, 185, 129, 0.16)";
  drawRoundedRect(ctx, W - 210, 96, 154, 38, 19);
  ctx.fill();
  ctx.strokeStyle = "rgba(52, 211, 153, 0.45)";
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.fillStyle = "#34d399";
  ctx.beginPath();
  ctx.arc(W - 184, 115, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#ecfdf5";
  ctx.font = "600 18px Inter, system-ui, sans-serif";
  ctx.textAlign = "left";
  ctx.fillText("ONLINE", W - 166, 122);

  // Portrait frame
  const px = 64;
  const py = 166;
  const pw = W - 128;
  const ph = 560;

  ctx.save();
  drawRoundedRect(ctx, px, py, pw, ph, 32);
  ctx.clip();

  const photoBg = ctx.createLinearGradient(px, py, px, py + ph);
  photoBg.addColorStop(0, "#102046");
  photoBg.addColorStop(1, "#050915");
  ctx.fillStyle = photoBg;
  ctx.fillRect(px, py, pw, ph);

  if (portraitImg) {
    // Precise crop around subject head & shoulders in 864x1147 source photo
    const sx = portraitImg.naturalWidth * 0.47;
    const sy = portraitImg.naturalHeight * 0.125;
    const sw = portraitImg.naturalWidth * 0.47;
    const sh = portraitImg.naturalHeight * 0.43;
    ctx.drawImage(portraitImg, sx, sy, sw, sh, px, py, pw, ph);
  }

  // Subtle dark blue vignette at bottom of portrait
  const vig = ctx.createLinearGradient(px, py + ph * 0.62, px, py + ph);
  vig.addColorStop(0, "rgba(7, 12, 28, 0)");
  vig.addColorStop(1, "rgba(7, 12, 28, 0.88)");
  ctx.fillStyle = vig;
  ctx.fillRect(px, py, pw, ph);
  ctx.restore();

  // Portrait border
  drawRoundedRect(ctx, px, py, pw, ph, 32);
  ctx.strokeStyle = "rgba(56, 189, 248, 0.42)";
  ctx.lineWidth = 2.5;
  ctx.stroke();

  // Name & Role
  ctx.textAlign = "left";
  ctx.fillStyle = "#ffffff";
  ctx.font = "800 44px Inter, system-ui, sans-serif";
  ctx.fillText(SITE_CONFIG.displayName, 64, 796);

  ctx.fillStyle = "#38bdf8";
  ctx.font = "600 24px Inter, system-ui, sans-serif";
  ctx.fillText(SITE_CONFIG.role, 64, 840);

  // Subtle divider
  const divGrad = ctx.createLinearGradient(64, 878, W - 64, 878);
  divGrad.addColorStop(0, "rgba(56, 189, 248, 0.55)");
  divGrad.addColorStop(1, "rgba(79, 70, 229, 0.1)");
  ctx.fillStyle = divGrad;
  ctx.fillRect(64, 878, W - 128, 2);

  // Institution & Handle info
  ctx.fillStyle = "#94a3b8";
  ctx.font = "500 20px Inter, system-ui, sans-serif";
  ctx.fillText("UNIVERSITAS PAMULANG · FKIP", 64, 926);

  ctx.fillStyle = "#e2e8f0";
  ctx.font = "600 23px Inter, system-ui, sans-serif";
  ctx.fillText(SITE_CONFIG.handle, 64, 964);

  // Minimal futuristic barcode motif at bottom
  ctx.fillStyle = "rgba(186, 230, 253, 0.48)";
  const barWidths = [6, 3, 10, 4, 8, 3, 5, 11, 4, 6, 3, 9, 4, 6, 12, 3, 7, 4, 9, 5, 3, 8, 6];
  let bx = 64;
  for (let i = 0; i < barWidths.length; i++) {
    ctx.fillRect(bx, 1018, barWidths[i], 54);
    bx += barWidths[i] + 8;
  }

  // Right corner chip badge
  ctx.fillStyle = "rgba(56, 189, 248, 0.14)";
  drawRoundedRect(ctx, W - 186, 1014, 122, 62, 14);
  ctx.fill();
  ctx.strokeStyle = "rgba(56, 189, 248, 0.5)";
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = "#bae6fd";
  ctx.font = "700 22px monospace";
  ctx.textAlign = "center";
  ctx.fillText("ID-26", W - 125, 1053);

  // Outer card rim
  ctx.strokeStyle = "rgba(148, 197, 255, 0.25)";
  ctx.lineWidth = 4;
  ctx.strokeRect(2, 2, W - 4, H - 4);

  return canvas;
}

function createBackCardCanvas(unpamImg: HTMLImageElement | null) {
  const canvas = document.createElement("canvas");
  canvas.width = 768;
  canvas.height = 1152;
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;

  const W = canvas.width;
  const H = canvas.height;

  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, "#0a1228");
  bg.addColorStop(1, "#050712");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Magnetic strip
  ctx.fillStyle = "#020308";
  ctx.fillRect(0, 140, W, 110);

  // Accent line
  const stripe = ctx.createLinearGradient(0, 0, W, 0);
  stripe.addColorStop(0, "#06b6d4");
  stripe.addColorStop(0.5, "#2563eb");
  stripe.addColorStop(1, "#4f46e5");
  ctx.fillStyle = stripe;
  ctx.fillRect(0, 250, W, 6);

  // Centered Emblem
  if (unpamImg) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(W / 2, 510, 110, 0, Math.PI * 2);
    ctx.clip();
    ctx.drawImage(unpamImg, W / 2 - 110, 400, 220, 220);
    ctx.restore();
    ctx.beginPath();
    ctx.arc(W / 2, 510, 114, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(56, 189, 248, 0.45)";
    ctx.lineWidth = 3;
    ctx.stroke();
  }

  ctx.textAlign = "center";
  ctx.fillStyle = "#f8fafc";
  ctx.font = "800 34px Inter, system-ui, sans-serif";
  ctx.fillText(SITE_CONFIG.owner.toUpperCase(), W / 2, 700);

  ctx.fillStyle = "#38bdf8";
  ctx.font = "600 22px Inter, system-ui, sans-serif";
  ctx.fillText("UNIVERSITAS PAMULANG · PPKn", W / 2, 748);

  ctx.fillStyle = "#94a3b8";
  ctx.font = "500 20px monospace";
  ctx.fillText(SITE_CONFIG.email, W / 2, 836);
  ctx.fillText(SITE_CONFIG.location, W / 2, 876);

  ctx.fillStyle = "rgba(148, 163, 184, 0.55)";
  ctx.font = "600 18px monospace";
  ctx.fillText("INTERACTIVE 3D VERLET PHYSICS PASS", W / 2, 1058);

  return canvas;
}

function createStrapCanvas() {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;

  const grad = ctx.createLinearGradient(0, 0, 512, 0);
  grad.addColorStop(0, "#0c1836");
  grad.addColorStop(0.5, "#172c62");
  grad.addColorStop(1, "#0c1836");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 128);

  // Subtle top/bottom cyan woven stitch borders
  ctx.fillStyle = "rgba(56, 189, 248, 0.72)";
  ctx.fillRect(0, 8, 512, 5);
  ctx.fillRect(0, 115, 512, 5);

  ctx.fillStyle = "#e0f2fe";
  ctx.font = "800 32px Inter, system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("KHUZAIFI   ·   PORTOFOLIO   ·", 256, 66);

  return canvas;
}

export default function Lanyard3D() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const impulseRef = useRef<(() => void) | null>(null);
  const [dragging, setDragging] = useState(false);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      setFallback(true);
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;

    const canvas = renderer.domElement;
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    canvas.style.display = "block";
    canvas.style.touchAction = "none";
    container.appendChild(canvas);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 40);
    camera.position.set(0, 0.15, 7.6);

    // 3-Point Studio Lighting (White Key + Electric Blue Rim + Cyan Fill)
    const ambient = new THREE.AmbientLight(0xdbeafe, 1.35);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    keyLight.position.set(3.5, 4.5, 6);
    scene.add(keyLight);

    const blueRim = new THREE.DirectionalLight(0x2563eb, 2.6);
    blueRim.position.set(-4.5, 2.0, -3.0);
    scene.add(blueRim);

    const cyanFill = new THREE.PointLight(0x38bdf8, 4.5, 16);
    cyanFill.position.set(2.8, -1.2, 4.2);
    scene.add(cyanFill);

    // ── Textures (Dynamic Canvas Textures upgraded when images finish loading) ──
    const frontTexture = new THREE.CanvasTexture(createFrontCardCanvas(null));
    frontTexture.colorSpace = THREE.SRGBColorSpace;
    frontTexture.anisotropy = 4;

    const backTexture = new THREE.CanvasTexture(createBackCardCanvas(null));
    backTexture.colorSpace = THREE.SRGBColorSpace;
    backTexture.anisotropy = 4;

    const strapTexture = new THREE.CanvasTexture(createStrapCanvas());
    strapTexture.colorSpace = THREE.SRGBColorSpace;
    strapTexture.wrapS = THREE.RepeatWrapping;
    strapTexture.wrapT = THREE.ClampToEdgeWrapping;
    strapTexture.repeat.set(3.5, 1);

    let disposed = false;

    const portraitImg = new Image();
    portraitImg.crossOrigin = "anonymous";
    portraitImg.onload = () => {
      if (disposed) return;
      frontTexture.image = createFrontCardCanvas(portraitImg);
      frontTexture.needsUpdate = true;
    };
    portraitImg.src = SITE_CONFIG.assets.portrait;

    const unpamImg = new Image();
    unpamImg.crossOrigin = "anonymous";
    unpamImg.onload = () => {
      if (disposed) return;
      backTexture.image = createBackCardCanvas(unpamImg);
      backTexture.needsUpdate = true;
    };
    unpamImg.src = SITE_CONFIG.assets.unpamLogo;

    // ── 3D Beveled ID Card Assembly ──
    const cardGroup = new THREE.Group();
    scene.add(cardGroup);

    const cardW = 1.62;
    const cardH = 2.43;
    const cardR = 0.14;
    const cardDepth = 0.042;

    const shape = new THREE.Shape();
    const hw = cardW / 2;
    const hh = cardH / 2;
    shape.moveTo(-hw + cardR, -hh);
    shape.lineTo(hw - cardR, -hh);
    shape.quadraticCurveTo(hw, -hh, hw, -hh + cardR);
    shape.lineTo(hw, hh - cardR);
    shape.quadraticCurveTo(hw, hh, hw - cardR, hh);
    shape.lineTo(-hw + cardR, hh);
    shape.quadraticCurveTo(-hw, hh, -hw, hh - cardR);
    shape.lineTo(-hw, -hh + cardR);
    shape.quadraticCurveTo(-hw, -hh, -hw + cardR, -hh);

    const bodyGeo = new THREE.ExtrudeGeometry(shape, {
      depth: cardDepth,
      bevelEnabled: true,
      bevelThickness: 0.012,
      bevelSize: 0.012,
      bevelSegments: 4,
    });
    bodyGeo.translate(0, 0, -cardDepth / 2);

    const bodyMat = new THREE.MeshPhysicalMaterial({
      color: 0x0e172a,
      metalness: 0.45,
      roughness: 0.25,
      clearcoat: 0.9,
      clearcoatRoughness: 0.14,
    });
    const bodyMesh = new THREE.Mesh(bodyGeo, bodyMat);
    // Offset card downward so cardGroup pivot sits right at the top lanyard clip!
    const pivotOffsetY = -(cardH / 2 + 0.16);
    bodyMesh.position.y = pivotOffsetY;
    cardGroup.add(bodyMesh);

    // Front & Back laminated graphic planes
    const faceGeo = new THREE.PlaneGeometry(cardW - 0.04, cardH - 0.04);
    const frontMat = new THREE.MeshPhysicalMaterial({
      map: frontTexture,
      roughness: 0.24,
      metalness: 0.08,
      clearcoat: 0.85,
      clearcoatRoughness: 0.16,
    });
    const frontMesh = new THREE.Mesh(faceGeo, frontMat);
    frontMesh.position.set(0, pivotOffsetY, cardDepth / 2 + 0.014);
    cardGroup.add(frontMesh);

    const backMat = new THREE.MeshPhysicalMaterial({
      map: backTexture,
      roughness: 0.3,
      metalness: 0.12,
      clearcoat: 0.65,
      clearcoatRoughness: 0.2,
    });
    const backMesh = new THREE.Mesh(faceGeo, backMat);
    backMesh.rotation.y = Math.PI;
    backMesh.position.set(0, pivotOffsetY, -(cardDepth / 2 + 0.014));
    cardGroup.add(backMesh);

    // Metallic Swivel Clip & Clasp at Pivot
    const metalMat = new THREE.MeshStandardMaterial({
      color: 0xcbd5e1,
      metalness: 0.88,
      roughness: 0.2,
    });

    const claspGeo = new THREE.BoxGeometry(0.32, 0.16, 0.09);
    const claspMesh = new THREE.Mesh(claspGeo, metalMat);
    claspMesh.position.set(0, -0.08, 0);
    cardGroup.add(claspMesh);

    const ringGeo = new THREE.TorusGeometry(0.11, 0.026, 12, 24);
    const ringMesh = new THREE.Mesh(ringGeo, metalMat);
    ringMesh.position.set(0, 0.04, 0);
    cardGroup.add(ringMesh);

    // Invisible generous hit-target box for effortless pointer/touch grabbing
    const hitGeo = new THREE.BoxGeometry(cardW + 0.35, cardH + 0.4, 0.6);
    const hitMat = new THREE.MeshBasicMaterial({ visible: false });
    const hitMesh = new THREE.Mesh(hitGeo, hitMat);
    hitMesh.position.set(0, pivotOffsetY, 0);
    cardGroup.add(hitMesh);

    // ── Woven 3D Lanyard Ribbon Strap ──
    const SEGMENTS = 28;
    const ribbonGeo = new THREE.BufferGeometry();
    const ribbonPositions = new Float32Array((SEGMENTS + 1) * 2 * 3);
    const ribbonUVs = new Float32Array((SEGMENTS + 1) * 2 * 2);
    const ribbonIndices: number[] = [];

    for (let i = 0; i <= SEGMENTS; i++) {
      const t = i / SEGMENTS;
      ribbonUVs[i * 4 + 0] = t;
      ribbonUVs[i * 4 + 1] = 0;
      ribbonUVs[i * 4 + 2] = t;
      ribbonUVs[i * 4 + 3] = 1;
      if (i < SEGMENTS) {
        const a = i * 2;
        const b = a + 1;
        const c = a + 2;
        const d = a + 3;
        ribbonIndices.push(a, b, c, b, d, c);
      }
    }

    ribbonGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(ribbonPositions, 3)
    );
    ribbonGeo.setAttribute("uv", new THREE.BufferAttribute(ribbonUVs, 2));
    ribbonGeo.setIndex(ribbonIndices);

    const ribbonMat = new THREE.MeshStandardMaterial({
      map: strapTexture,
      roughness: 0.62,
      metalness: 0.15,
      side: THREE.DoubleSide,
    });
    const ribbonMesh = new THREE.Mesh(ribbonGeo, ribbonMat);
    scene.add(ribbonMesh);

    // Top ceiling grommet mount
    const anchorY = 2.65;
    const mountGeo = new THREE.CylinderGeometry(0.12, 0.14, 0.08, 20);
    const mountMesh = new THREE.Mesh(mountGeo, metalMat);
    mountMesh.position.set(0, anchorY, 0);
    scene.add(mountMesh);

    // ── Verlet Rope Physics State ──
    const NODE_COUNT = 7;
    const ROPE_LENGTH = 1.9;
    const SEG_LEN = ROPE_LENGTH / (NODE_COUNT - 1);

    const nodes: RopeNode[] = [];
    for (let i = 0; i < NODE_COUNT; i++) {
      const y = anchorY - i * SEG_LEN;
      // Gentle initial side offset so card visibly swings in on mount!
      const initX = i * 0.12;
      nodes.push({
        x: initX,
        y,
        z: 0,
        oldX: initX - 0.025 * i,
        oldY: y,
        oldZ: 0,
      });
    }

    // Angular spring-damper physics for card yaw/pitch/roll
    let cardYaw = 0.25;
    let cardYawVel = -1.6;
    let cardPitch = 0;
    let cardPitchVel = 0;
    let cardRoll = 0;
    let cardRollVel = 0;

    // Pointer Drag State
    let isDragging = false;
    const dragTarget = new THREE.Vector3();
    const dragVel = new THREE.Vector3();
    const lastDragPos = new THREE.Vector3();
    const dragOffset = new THREE.Vector3();
    const raycaster = new THREE.Raycaster();
    const pointerNDC = new THREE.Vector2();
    const dragPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
    const intersectPt = new THREE.Vector3();

    const updatePointerNDC = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      pointerNDC.x = ((clientX - rect.left) / (rect.width || 1)) * 2 - 1;
      pointerNDC.y = -((clientY - rect.top) / (rect.height || 1)) * 2 + 1;
    };

    const onPointerDown = (e: PointerEvent) => {
      updatePointerNDC(e.clientX, e.clientY);
      raycaster.setFromCamera(pointerNDC, camera);
      const hits = raycaster.intersectObject(hitMesh, false);
      if (hits.length > 0) {
        isDragging = true;
        setDragging(true);
        canvas.setPointerCapture(e.pointerId);
        raycaster.ray.intersectPlane(dragPlane, intersectPt);
        const tip = nodes[NODE_COUNT - 1];
        dragOffset.set(tip.x - intersectPt.x, tip.y - intersectPt.y, 0);
        dragTarget.set(
          THREE.MathUtils.clamp(intersectPt.x + dragOffset.x, -2.1, 2.1),
          THREE.MathUtils.clamp(intersectPt.y + dragOffset.y, -1.6, 2.1),
          0.35
        );
        lastDragPos.copy(dragTarget);
        dragVel.set(0, 0, 0);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      updatePointerNDC(e.clientX, e.clientY);
      raycaster.setFromCamera(pointerNDC, camera);
      if (raycaster.ray.intersectPlane(dragPlane, intersectPt)) {
        const nextX = THREE.MathUtils.clamp(
          intersectPt.x + dragOffset.x,
          -2.2,
          2.2
        );
        const nextY = THREE.MathUtils.clamp(
          intersectPt.y + dragOffset.y,
          -1.65,
          2.15
        );
        dragVel.x = (nextX - lastDragPos.x) * 0.72 + dragVel.x * 0.28;
        dragVel.y = (nextY - lastDragPos.y) * 0.72 + dragVel.y * 0.28;
        dragTarget.set(nextX, nextY, 0.38);
        lastDragPos.copy(dragTarget);
      }
    };

    const releaseDrag = (e?: PointerEvent) => {
      if (!isDragging) return;
      isDragging = false;
      setDragging(false);
      if (e && canvas.hasPointerCapture(e.pointerId)) {
        canvas.releasePointerCapture(e.pointerId);
      }
      // Inject release throw velocity into bottom node + playful spin
      const tip = nodes[NODE_COUNT - 1];
      tip.oldX = tip.x - THREE.MathUtils.clamp(dragVel.x * 0.85, -0.35, 0.35);
      tip.oldY = tip.y - THREE.MathUtils.clamp(dragVel.y * 0.85, -0.35, 0.35);
      cardYawVel += THREE.MathUtils.clamp(dragVel.x * 26, -7.5, 7.5);
    };

    // Accessible button impulse trigger (also fun to click!)
    impulseRef.current = () => {
      const tip = nodes[NODE_COUNT - 1];
      const dir = tip.x >= 0 ? -1 : 1;
      tip.oldX = tip.x - dir * 0.22;
      tip.oldZ = tip.z - 0.08;
      cardYawVel += dir * 6.5;
    };

    canvas.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerup", releaseDrag);
    window.addEventListener("pointercancel", releaseDrag);

    const resize = () => {
      const w = container.clientWidth || 400;
      const h = container.clientHeight || 480;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    resize();

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let isVisible = true;
    let isTabVisible = !document.hidden;
    let rafId = 0;
    let time = 0;
    const curvePoints = nodes.map(() => new THREE.Vector3());
    const tempTangent = new THREE.Vector3();
    const tempSide = new THREE.Vector3();
    const forwardZ = new THREE.Vector3(0, 0, 1);

    const stepPhysics = (dt: number) => {
      time += dt;
      const substeps = 2;
      const subDt = dt / substeps;
      const gravity = -24;
      const damping = 0.986;

      for (let s = 0; s < substeps; s++) {
        // Verlet integration
        for (let i = 1; i < NODE_COUNT; i++) {
          const n = nodes[i];
          const vx = (n.x - n.oldX) * damping;
          const vy = (n.y - n.oldY) * damping;
          const vz = (n.z - n.oldZ) * damping;
          n.oldX = n.x;
          n.oldY = n.y;
          n.oldZ = n.z;

          const breeze =
            !prefersReduced && !isDragging
              ? Math.sin(time * 1.45 + i * 0.35) * 0.32
              : 0;

          n.x += vx + breeze * subDt * subDt;
          n.y += vy + gravity * subDt * subDt;
          n.z += vz - n.z * 2.2 * subDt * subDt;
        }

        // Pin tip to dragged target
        if (isDragging) {
          const tip = nodes[NODE_COUNT - 1];
          tip.x += (dragTarget.x - tip.x) * 0.55;
          tip.y += (dragTarget.y - tip.y) * 0.55;
          tip.z += (dragTarget.z - tip.z) * 0.4;
        }

        // Iterative distance constraints
        for (let iter = 0; iter < 12; iter++) {
          nodes[0].x = 0;
          nodes[0].y = anchorY;
          nodes[0].z = 0;

          if (isDragging) {
            const tip = nodes[NODE_COUNT - 1];
            tip.x = THREE.MathUtils.lerp(tip.x, dragTarget.x, 0.45);
            tip.y = THREE.MathUtils.lerp(tip.y, dragTarget.y, 0.45);
          }

          for (let i = 0; i < NODE_COUNT - 1; i++) {
            const a = nodes[i];
            const b = nodes[i + 1];
            const dx = b.x - a.x;
            const dy = b.y - a.y;
            const dz = b.z - a.z;
            const dist = Math.hypot(dx, dy, dz) || 0.0001;
            const diff = (dist - SEG_LEN) / dist;

            if (i === 0) {
              b.x -= dx * diff;
              b.y -= dy * diff;
              b.z -= dz * diff;
            } else if (isDragging && i === NODE_COUNT - 2) {
              a.x += dx * diff;
              a.y += dy * diff;
              a.z += dz * diff;
            } else {
              a.x += dx * diff * 0.5;
              a.y += dy * diff * 0.5;
              a.z += dz * diff * 0.5;
              b.x -= dx * diff * 0.5;
              b.y -= dy * diff * 0.5;
              b.z -= dz * diff * 0.5;
            }
          }
        }
      }

      // Position card at bottom rope node & compute natural spring angles
      const tip = nodes[NODE_COUNT - 1];
      const prev = nodes[NODE_COUNT - 2];
      const ropeAngleZ = Math.atan2(tip.x - prev.x, -(tip.y - prev.y));
      const lateralSpeed = (tip.x - tip.oldX) / (dt || 0.016);

      // Spring-damper roll, yaw & pitch
      const targetRoll = THREE.MathUtils.clamp(ropeAngleZ * 0.92, -0.78, 0.78);
      cardRollVel += (targetRoll - cardRoll) * 42 * dt;
      cardRollVel *= Math.pow(0.08, dt);
      cardRoll += cardRollVel * dt;

      const targetYaw = isDragging
        ? THREE.MathUtils.clamp(dragVel.x * 3.8, -0.85, 0.85)
        : Math.sin(time * 0.95) * 0.12;
      cardYawVel += (targetYaw - cardYaw) * 14 * dt + lateralSpeed * 0.32 * dt;
      cardYawVel *= Math.pow(0.18, dt);
      cardYaw += cardYawVel * dt;

      const targetPitch = isDragging
        ? THREE.MathUtils.clamp(-dragVel.y * 2.2, -0.45, 0.45)
        : (tip.z - prev.z) * 0.65;
      cardPitchVel += (targetPitch - cardPitch) * 28 * dt;
      cardPitchVel *= Math.pow(0.1, dt);
      cardPitch += cardPitchVel * dt;

      cardGroup.position.set(tip.x, tip.y, tip.z);
      cardGroup.rotation.set(cardPitch, cardYaw, cardRoll);

      // Update ribbon mesh vertices along CatmullRom spline
      for (let i = 0; i < NODE_COUNT; i++) {
        curvePoints[i].set(nodes[i].x, nodes[i].y, nodes[i].z);
      }
      const curve = new THREE.CatmullRomCurve3(curvePoints);
      const posAttr = ribbonGeo.attributes.position as THREE.BufferAttribute;
      const halfWidth = 0.135;

      for (let i = 0; i <= SEGMENTS; i++) {
        const t = i / SEGMENTS;
        const pt = curve.getPoint(t);
        curve.getTangent(t, tempTangent).normalize();
        tempSide.crossVectors(tempTangent, forwardZ);
        if (tempSide.lengthSq() < 0.0001) {
          tempSide.set(1, 0, 0);
        } else {
          tempSide.normalize();
        }
        const twist = Math.sin(t * Math.PI) * cardYaw * 0.25;
        const cosT = Math.cos(twist);
        const sinT = Math.sin(twist);
        const sx = tempSide.x * cosT * halfWidth;
        const sy = tempSide.y * cosT * halfWidth;
        const sz = sinT * halfWidth;

        const base = i * 2;
        posAttr.setXYZ(base, pt.x - sx, pt.y - sy, pt.z - sz);
        posAttr.setXYZ(base + 1, pt.x + sx, pt.y + sy, pt.z + sz);
      }
      posAttr.needsUpdate = true;
      ribbonGeo.computeVertexNormals();
    };

    let lastFrame = performance.now();
    const animate = (now: number) => {
      if (!isVisible || !isTabVisible) {
        rafId = 0;
        return;
      }
      rafId = window.requestAnimationFrame(animate);
      const dt = Math.min((now - lastFrame) / 1000, 0.033);
      lastFrame = now;
      stepPhysics(dt);
      renderer.render(scene, camera);
    };

    const ensureRunning = () => {
      if (isVisible && isTabVisible && rafId === 0) {
        lastFrame = performance.now();
        rafId = window.requestAnimationFrame(animate);
      }
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) ensureRunning();
      },
      { threshold: 0.05 }
    );
    io.observe(container);

    const onVisibility = () => {
      isTabVisible = !document.hidden;
      if (isTabVisible) ensureRunning();
    };

    window.addEventListener("resize", resize, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    ensureRunning();

    return () => {
      disposed = true;
      if (rafId) window.cancelAnimationFrame(rafId);
      io.disconnect();
      canvas.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", releaseDrag);
      window.removeEventListener("pointercancel", releaseDrag);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);

      bodyGeo.dispose();
      bodyMat.dispose();
      faceGeo.dispose();
      frontMat.dispose();
      backMat.dispose();
      claspGeo.dispose();
      ringGeo.dispose();
      metalMat.dispose();
      hitGeo.dispose();
      hitMat.dispose();
      ribbonGeo.dispose();
      ribbonMat.dispose();
      mountGeo.dispose();
      frontTexture.dispose();
      backTexture.dispose();
      strapTexture.dispose();
      renderer.dispose();
      if (canvas.parentNode === container) {
        container.removeChild(canvas);
      }
    };
  }, []);

  if (fallback) {
    return (
      <div className="flex h-[430px] w-full flex-col items-center justify-center rounded-2xl border border-blue-500/20 bg-zinc-950/60 p-6 text-center">
        <div className="h-36 w-28 overflow-hidden rounded-2xl border border-sky-400/35">
          <img
            src={SITE_CONFIG.assets.portrait}
            alt={SITE_CONFIG.owner}
            className="h-full w-full scale-[1.2] object-cover object-[70%_18%]"
          />
        </div>
        <p className="mt-4 text-sm font-bold text-white">
          {SITE_CONFIG.displayName}
        </p>
        <p className="text-xs text-sky-300">{SITE_CONFIG.role}</p>
      </div>
    );
  }

  return (
    <div className="relative h-[430px] w-full select-none sm:h-[490px] lg:h-[520px]">
      {/* Soft top blue/cyan spotlight illuminating the hanging lanyard */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-8 left-1/2 h-48 w-64 -translate-x-1/2 rounded-full bg-blue-500/20 blur-[65px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 left-1/2 h-36 w-52 -translate-x-1/2 rounded-full bg-cyan-500/15 blur-[70px]"
      />

      {/* Interactive 3D WebGL Mount */}
      <div
        ref={mountRef}
        aria-label="Kartu ID 3D interaktif yang bisa ditarik dan diayunkan"
        className={`h-full w-full ${dragging ? "cursor-grabbing" : "cursor-grab"}`}
      />

      {/* Subtle Interactive Hint + Accessible Keyboard/Tap Swing Button */}
      <div className="pointer-events-none absolute inset-x-0 bottom-3 flex items-center justify-center gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-zinc-950/80 px-3 py-1.5 font-mono text-[11px] text-zinc-400 backdrop-blur-md">
          <Move className="h-3 w-3 text-sky-400" aria-hidden="true" />
          <span>Drag &amp; swing ID card</span>
        </span>
        <button
          type="button"
          onClick={() => impulseRef.current?.()}
          aria-label="Ayunkan kartu ID 3D"
          className="pointer-events-auto inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/10 bg-zinc-950/80 text-zinc-300 backdrop-blur-md transition-colors hover:border-sky-400/60 hover:text-sky-300"
          title="Swing Card"
        >
          <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
