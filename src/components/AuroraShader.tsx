"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

const VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

// Smooth Simplex-Noise Aurora Shader (React Bits Aurora aesthetic in Electric Blue, Cyan & Indigo)
const FRAGMENT_SHADER = /* glsl */ `
  precision highp float;

  uniform float uTime;
  uniform float uAmplitude;
  uniform vec2 uResolution;
  uniform vec2 uPointer;
  uniform vec3 uColor0;
  uniform vec3 uColor1;
  uniform vec3 uColor2;

  varying vec2 vUv;

  vec3 permute(vec3 x) {
    return mod(((x * 34.0) + 1.0) * x, 289.0);
  }

  float snoise(vec2 v) {
    const vec4 C = vec4(
      0.211324865405187,
      0.366025403784439,
      -0.577350269189626,
      0.024390243902439
    );
    vec2 i  = floor(v + dot(v, C.yy));
    vec2 x0 = v - i + dot(i, C.xx);
    vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    vec4 x12 = x0.xyxy + C.xxzz;
    x12.xy -= i1;
    i = mod(i, 289.0);
    vec3 p = permute(
      permute(i.y + vec3(0.0, i1.y, 1.0))
      + i.x + vec3(0.0, i1.x, 1.0)
    );
    vec3 m = max(0.5 - vec3(
      dot(x0, x0),
      dot(x12.xy, x12.xy),
      dot(x12.zw, x12.zw)
    ), 0.0);
    m = m * m;
    m = m * m;
    vec3 x = 2.0 * fract(p * C.www) - 1.0;
    vec3 h = abs(x) - 0.5;
    vec3 ox = floor(x + 0.5);
    vec3 a0 = x - ox;
    m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
    vec3 g;
    g.x = a0.x * x0.x + h.x * x0.y;
    g.yz = a0.yz * x12.xz + h.yz * x12.yw;
    return 130.0 * dot(m, g);
  }

  vec3 colorRamp(float t) {
    float t1 = smoothstep(0.0, 0.52, t);
    float t2 = smoothstep(0.45, 1.0, t);
    vec3 c = mix(uColor0, uColor1, t1);
    return mix(c, uColor2, t2);
  }

  void main() {
    vec2 uv = vUv;
    float t = uTime * 0.24;

    // Gentle pointer parallax
    vec2 pShift = (uPointer - 0.5) * vec2(0.14, 0.06);

    // Multi-layered flowing aurora curtains hanging from top edge
    float wave1 = snoise(vec2(uv.x * 1.9 + t * 0.6 + pShift.x, t * 0.35));
    float wave2 = snoise(vec2(uv.x * 3.4 - t * 0.45 - pShift.x * 0.6, t * 0.55 + 4.2));
    float wave3 = snoise(vec2(uv.x * 5.2 + t * 0.3, uv.y * 1.6 - t * 0.25));

    float height = (wave1 * 0.52 + wave2 * 0.32 + wave3 * 0.16) * 0.48 * uAmplitude;
    height = exp(height) * 0.42;

    // Top-anchored curtain distance (uv.y = 1.0 is top of canvas)
    float distFromTop = (1.0 - uv.y) - height + 0.12 + pShift.y;
    float band = smoothstep(0.58, -0.06, distFromTop);

    // Secondary bright filament core
    float core = smoothstep(0.28, -0.02, abs(distFromTop - 0.12)) * 0.65;

    // Horizontal shimmering color blend across Indigo -> Electric Blue -> Cyan
    float rampPos = clamp(
      uv.x * 0.85 + 0.12 * sin(t * 1.1 + uv.x * 3.0) + wave2 * 0.15,
      0.0,
      1.0
    );
    vec3 rampColor = colorRamp(rampPos);

    // Crisp luminous cyan edge highlight
    vec3 highlight = vec3(0.22, 0.78, 0.98) * core * 0.42;
    vec3 finalColor = (rampColor * band * 1.12) + highlight;

    // Smooth vertical fade to transparent toward bottom of hero
    float bottomFade = smoothstep(0.0, 0.52, uv.y);
    float alpha = clamp((band * 0.78 + core * 0.28) * bottomFade, 0.0, 0.92);

    gl_FragColor = vec4(finalColor * alpha, alpha);
  }
`;

export default function AuroraShader() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      setFallback(true);
      return;
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: false,
        powerPreference: "high-performance",
        premultipliedAlpha: true,
      });
    } catch {
      setFallback(true);
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    renderer.setPixelRatio(dpr);
    renderer.setClearColor(0x000000, 0);

    const canvas = renderer.domElement;
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    canvas.style.display = "block";
    container.appendChild(canvas);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const uniforms = {
      uTime: { value: 0 },
      uAmplitude: { value: 1.05 },
      uResolution: { value: new THREE.Vector2(1, 1) },
      uPointer: { value: new THREE.Vector2(0.5, 0.5) },
      // Indigo (#4F46E5) -> Electric Blue (#2563EB) -> Cyan (#06B6D4)
      uColor0: { value: new THREE.Color("#4F46E5") },
      uColor1: { value: new THREE.Color("#2563EB") },
      uColor2: { value: new THREE.Color("#06B6D4") },
    };

    const geometry = new THREE.PlaneGeometry(2, 2);
    const material = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      uniforms,
      transparent: true,
      depthWrite: false,
    });

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    const resize = () => {
      const width = container.clientWidth || window.innerWidth;
      const height = container.clientHeight || 560;
      renderer.setSize(width, height, false);
      uniforms.uResolution.value.set(width, height);
    };
    resize();

    const targetPointer = { x: 0.5, y: 0.5 };
    const onPointerMove = (e: PointerEvent) => {
      targetPointer.x = e.clientX / (window.innerWidth || 1);
      targetPointer.y = e.clientY / (window.innerHeight || 1);
    };

    let isVisible = true;
    let isTabVisible = !document.hidden;
    let rafId = 0;
    const clock = new THREE.Clock();

    const renderFrame = () => {
      if (!isVisible || !isTabVisible) {
        rafId = 0;
        return;
      }
      rafId = window.requestAnimationFrame(renderFrame);
      const dt = Math.min(clock.getDelta(), 0.05);
      uniforms.uTime.value += dt;
      uniforms.uPointer.value.x +=
        (targetPointer.x - uniforms.uPointer.value.x) * 0.04;
      uniforms.uPointer.value.y +=
        (targetPointer.y - uniforms.uPointer.value.y) * 0.04;
      renderer.render(scene, camera);
    };

    const ensureRunning = () => {
      if (isVisible && isTabVisible && rafId === 0) {
        clock.getDelta();
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) ensureRunning();
      },
      { threshold: 0.01 }
    );
    io.observe(container);

    const onVisibilityChange = () => {
      isTabVisible = !document.hidden;
      if (isTabVisible) ensureRunning();
    };

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);
    ensureRunning();

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      io.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (canvas.parentNode === container) {
        container.removeChild(canvas);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[560px] w-full overflow-hidden sm:h-[640px]"
    >
      {fallback ? (
        <div
          className="h-full w-full opacity-75"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 25% 0%, rgba(79,70,229,0.42), transparent 65%), radial-gradient(ellipse 70% 55% at 62% 5%, rgba(37,99,235,0.45), transparent 65%), radial-gradient(ellipse 60% 50% at 85% 0%, rgba(6,182,212,0.38), transparent 65%)",
          }}
        />
      ) : null}
    </div>
  );
}
