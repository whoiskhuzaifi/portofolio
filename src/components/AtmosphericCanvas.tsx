"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function AtmosphericCanvas() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isMobile = window.innerWidth < 768;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: !isMobile,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.5);
    renderer.setPixelRatio(dpr);
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x02040a, 0.04);

    const camera = new THREE.PerspectiveCamera(
      55,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.z = 16;

    // Layer 1: Electric Blue, Cyan Glow & Starlight Depth Particle Field
    const particleCount = isMobile ? 160 : 420;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    const electricBlue = new THREE.Color("#2563eb");
    const vividBlue = new THREE.Color("#3b82f6");
    const cyanGlow = new THREE.Color("#06b6d4");
    const cyanIce = new THREE.Color("#38bdf8");
    const deepIndigo = new THREE.Color("#1e3a8a");
    const starlightWhite = new THREE.Color("#f8fafc");

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      positions[i3] = (Math.random() - 0.5) * 38;
      positions[i3 + 1] = (Math.random() - 0.5) * 30;
      positions[i3 + 2] = (Math.random() - 0.5) * 24;

      const pick = Math.random();
      const c =
        pick < 0.3
          ? electricBlue
          : pick < 0.54
            ? vividBlue
            : pick < 0.72
              ? cyanGlow
              : pick < 0.85
                ? cyanIce
                : pick < 0.93
                  ? deepIndigo
                  : starlightWhite;

      colors[i3] = c.r;
      colors[i3 + 1] = c.g;
      colors[i3 + 2] = c.b;
    }

    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3)
    );
    particleGeometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const particleMaterial = new THREE.PointsMaterial({
      size: isMobile ? 0.08 : 0.09,
      vertexColors: true,
      transparent: true,
      opacity: 0.75,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);

    // Layer 2: Dual Luminous Aurora Orbital Rings
    const outerRingGeo = new THREE.TorusGeometry(7.4, 0.015, 10, 96);
    const outerRingMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.14,
      wireframe: true,
    });
    const outerRing = new THREE.Mesh(outerRingGeo, outerRingMat);
    outerRing.position.set(3.9, 0.7, -5.9);
    outerRing.rotation.x = Math.PI * 0.34;
    scene.add(outerRing);

    const innerRingGeo = new THREE.TorusGeometry(4.7, 0.012, 8, 72);
    const innerRingMat = new THREE.MeshBasicMaterial({
      color: 0x2563eb,
      transparent: true,
      opacity: 0.12,
      wireframe: true,
    });
    const innerRing = new THREE.Mesh(innerRingGeo, innerRingMat);
    innerRing.position.set(3.9, 0.7, -5.9);
    innerRing.rotation.y = Math.PI * 0.28;
    scene.add(innerRing);

    // Layer 3: Sculptural Geodesic Depth Core + Subtle Perspective Horizon Mesh
    const coreGeo = new THREE.IcosahedronGeometry(2.7, 1);
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0x06b6d4,
      transparent: true,
      opacity: 0.07,
      wireframe: true,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    coreMesh.position.set(-5.4, -1.8, -6.6);
    scene.add(coreMesh);

    const horizonGeo = new THREE.PlaneGeometry(46, 26, 26, 16);
    const horizonMat = new THREE.MeshBasicMaterial({
      color: 0x1e3a8a,
      transparent: true,
      opacity: 0.08,
      wireframe: true,
    });
    const horizonPlane = new THREE.Mesh(horizonGeo, horizonMat);
    horizonPlane.rotation.x = -Math.PI * 0.43;
    horizonPlane.position.set(0, -7.8, -6);
    scene.add(horizonPlane);

    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;
    let scrollRatio = 0;
    let rafId = 0;
    const clock = new THREE.Clock();

    const onPointerMove = (e: PointerEvent) => {
      targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetMouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onScroll = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      scrollRatio = window.scrollY / maxScroll;
    };

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });

    if (prefersReduced) {
      renderer.render(scene, camera);
    } else {
      const animate = () => {
        rafId = window.requestAnimationFrame(animate);
        const elapsed = clock.getElapsedTime();

        mouseX += (targetMouseX - mouseX) * 0.04;
        mouseY += (targetMouseY - mouseY) * 0.04;

        particles.rotation.y = elapsed * 0.022 + mouseX * 0.14;
        particles.rotation.x =
          elapsed * 0.01 - mouseY * 0.1 + scrollRatio * 0.5;
        particles.position.y = -scrollRatio * 3.2;

        outerRing.rotation.z = elapsed * 0.075;
        outerRing.rotation.y = mouseX * 0.32 + scrollRatio * 1.1;

        innerRing.rotation.z = -elapsed * 0.055;
        innerRing.rotation.x =
          Math.PI * 0.25 + mouseY * 0.22 - scrollRatio * 0.78;

        coreMesh.rotation.x = elapsed * 0.075 + scrollRatio * 0.72;
        coreMesh.rotation.y = elapsed * 0.1 - mouseX * 0.22;

        horizonPlane.position.z = -6 + ((elapsed * 0.42) % 1.6);
        horizonPlane.rotation.z = mouseX * 0.035;

        camera.position.x = mouseX * 0.9;
        camera.position.y = -mouseY * 0.58;
        camera.lookAt(0, 0, 0);

        renderer.render(scene, camera);
      };
      rafId = window.requestAnimationFrame(animate);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);

      particleGeometry.dispose();
      particleMaterial.dispose();
      outerRingGeo.dispose();
      outerRingMat.dispose();
      innerRingGeo.dispose();
      innerRingMat.dispose();
      coreGeo.dispose();
      coreMat.dispose();
      horizonGeo.dispose();
      horizonMat.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1] opacity-80"
    />
  );
}
