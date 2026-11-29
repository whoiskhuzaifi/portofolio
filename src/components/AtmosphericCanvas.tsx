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
    scene.fog = new THREE.FogExp2(0x050505, 0.042);

    const camera = new THREE.PerspectiveCamera(
      55,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.z = 16;

    // Layer 1: Neon Crimson & Starlight Depth Particle Field
    const particleCount = isMobile ? 170 : 440;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    const neonCrimson = new THREE.Color("#ff003c");
    const plasmaPinkRed = new THREE.Color("#ff2e63");
    const volcanicRed = new THREE.Color("#6b001a");
    const crispWhite = new THREE.Color("#f7f7fb");

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      positions[i3] = (Math.random() - 0.5) * 36;
      positions[i3 + 1] = (Math.random() - 0.5) * 28;
      positions[i3 + 2] = (Math.random() - 0.5) * 24;

      const pick = Math.random();
      const c =
        pick < 0.48
          ? neonCrimson
          : pick < 0.72
            ? plasmaPinkRed
            : pick < 0.88
              ? volcanicRed
              : crispWhite;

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
      size: isMobile ? 0.085 : 0.095,
      vertexColors: true,
      transparent: true,
      opacity: 0.78,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);

    // Layer 2: Dual Cybernetic Wireframe Orbitals
    const outerRingGeo = new THREE.TorusGeometry(7.2, 0.015, 10, 96);
    const outerRingMat = new THREE.MeshBasicMaterial({
      color: 0xff003c,
      transparent: true,
      opacity: 0.16,
      wireframe: true,
    });
    const outerRing = new THREE.Mesh(outerRingGeo, outerRingMat);
    outerRing.position.set(3.8, 0.6, -5.8);
    outerRing.rotation.x = Math.PI * 0.34;
    scene.add(outerRing);

    const innerRingGeo = new THREE.TorusGeometry(4.6, 0.012, 8, 72);
    const innerRingMat = new THREE.MeshBasicMaterial({
      color: 0xff5c8a,
      transparent: true,
      opacity: 0.1,
      wireframe: true,
    });
    const innerRing = new THREE.Mesh(innerRingGeo, innerRingMat);
    innerRing.position.set(3.8, 0.6, -5.8);
    innerRing.rotation.y = Math.PI * 0.28;
    scene.add(innerRing);

    // Layer 3: Sculptural Geodesic Depth Core + Subtle Perspective Floor Grid
    const coreGeo = new THREE.IcosahedronGeometry(2.7, 1);
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0xff003c,
      transparent: true,
      opacity: 0.075,
      wireframe: true,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    coreMesh.position.set(-5.2, -1.8, -6.5);
    scene.add(coreMesh);

    const horizonGeo = new THREE.PlaneGeometry(46, 26, 26, 16);
    const horizonMat = new THREE.MeshBasicMaterial({
      color: 0xff003c,
      transparent: true,
      opacity: 0.055,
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

        particles.rotation.y = elapsed * 0.026 + mouseX * 0.16;
        particles.rotation.x =
          elapsed * 0.011 - mouseY * 0.11 + scrollRatio * 0.55;
        particles.position.y = -scrollRatio * 3.4;

        outerRing.rotation.z = elapsed * 0.085;
        outerRing.rotation.y = mouseX * 0.34 + scrollRatio * 1.15;

        innerRing.rotation.z = -elapsed * 0.06;
        innerRing.rotation.x = Math.PI * 0.25 + mouseY * 0.24 - scrollRatio * 0.8;

        coreMesh.rotation.x = elapsed * 0.085 + scrollRatio * 0.75;
        coreMesh.rotation.y = elapsed * 0.11 - mouseX * 0.24;

        horizonPlane.position.z = -6 + ((elapsed * 0.45) % 1.6);
        horizonPlane.rotation.z = mouseX * 0.04;

        camera.position.x = mouseX * 0.95;
        camera.position.y = -mouseY * 0.62;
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
      className="pointer-events-none fixed inset-0 z-0 opacity-85"
    />
  );
}
