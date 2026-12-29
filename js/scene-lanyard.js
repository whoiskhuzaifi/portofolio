// ============================================================================
// 3D INTERACTIVE PHYSICS LANYARD (Three.js r128)
// ============================================================================

(() => {
  const ASSETS = window.ASSETS || {};

      // 6. Interactive 3D Physics Lanyard (Three.js r128)
      function initLanyard3D() {
        const container = document.getElementById("lanyard-container");
        const canvas = document.getElementById("lanyard-canvas");
        if (!container || !canvas || typeof THREE === "undefined") return;

        function drawRoundedRect(ctx, x, y, w, h, r) {
          ctx.beginPath();
          ctx.moveTo(x + r, y);
          ctx.arcTo(x + w, y, x + w, y + h, r);
          ctx.arcTo(x + w, y + h, x, y + h, r);
          ctx.arcTo(x, y + h, x, y, r);
          ctx.arcTo(x, y, x + w, y, r);
          ctx.closePath();
        }

        function createFrontCanvas(portraitImg) {
          const c = document.createElement("canvas");
          c.width = 768; c.height = 1152;
          const ctx = c.getContext("2d");
          const W = c.width, H = c.height;

          const bg = ctx.createLinearGradient(0, 0, W, H);
          bg.addColorStop(0, "#1d1c1a");
          bg.addColorStop(0.45, "#0e0e10");
          bg.addColorStop(1, "#181715");
          ctx.fillStyle = bg;
          ctx.fillRect(0, 0, W, H);

          ctx.strokeStyle = "rgba(231, 226, 213, 0.06)";
          ctx.lineWidth = 1;
          for (let x = 0; x <= W; x += 36) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
          for (let y = 0; y <= H; y += 36) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }

          const glow = ctx.createRadialGradient(W * 0.5, 110, 20, W * 0.5, 110, 420);
          glow.addColorStop(0, "rgba(245, 242, 235, 0.2)");
          glow.addColorStop(0.5, "rgba(168, 162, 158, 0.1)");
          glow.addColorStop(1, "rgba(9, 9, 11, 0)");
          ctx.fillStyle = glow;
          ctx.fillRect(0, 0, W, 520);

          const stripe = ctx.createLinearGradient(0, 0, W, 0);
          stripe.addColorStop(0, "#450a0a");
          stripe.addColorStop(0.5, "#991b1b");
          stripe.addColorStop(1, "#dc2626");
          ctx.fillStyle = stripe;
          ctx.fillRect(0, 0, W, 16);

          ctx.fillStyle = "#03050a";
          drawRoundedRect(ctx, W / 2 - 64, 44, 128, 26, 13);
          ctx.fill();
          ctx.strokeStyle = "rgba(231, 226, 213, 0.32)";
          ctx.lineWidth = 2;
          ctx.stroke();

          ctx.fillStyle = "#d6d3cd";
          ctx.font = "700 22px Inter, system-ui, sans-serif";
          ctx.textAlign = "left";
          ctx.fillStyle = "#ef4444";
          ctx.fillText("PORTOFOLIO PASS", 56, 122);

          ctx.fillStyle = "rgba(16, 185, 129, 0.16)";
          drawRoundedRect(ctx, W - 210, 96, 154, 38, 19);
          ctx.fill();
          ctx.strokeStyle = "rgba(52, 211, 153, 0.45)";
          ctx.lineWidth = 1.5;
          ctx.stroke();
          ctx.fillStyle = "#34d399";
          ctx.beginPath(); ctx.arc(W - 184, 115, 6, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = "#ecfdf5";
          ctx.font = "600 18px Inter, system-ui, sans-serif";
          ctx.fillText("ONLINE", W - 166, 122);

          const px = 64, py = 166, pw = W - 128, ph = 560;
          ctx.save();
          drawRoundedRect(ctx, px, py, pw, ph, 32);
          ctx.clip();
          const photoBg = ctx.createLinearGradient(px, py, px, py + ph);
          photoBg.addColorStop(0, "#1f1e1c");
          photoBg.addColorStop(1, "#0a0a0c");
          ctx.fillStyle = photoBg;
          ctx.fillRect(px, py, pw, ph);
          if (portraitImg && portraitImg.naturalWidth > 0) {
            const iw = portraitImg.naturalWidth;
            const ih = portraitImg.naturalHeight;
            const boxRatio = pw / ph;
            const imgRatio = iw / ih;
            let sx = 0, sy = 0, sw = iw, sh = ih;
            if (imgRatio > boxRatio) {
              sw = ih * boxRatio;
              sx = (iw - sw) * 0.5;
            } else {
              sh = iw / boxRatio;
              sy = (ih - sh) * 0.18;
            }
            ctx.save();
            ctx.filter = "brightness(0.84) contrast(0.92) saturate(0.9)";
            ctx.drawImage(portraitImg, sx, sy, sw, sh, px, py, pw, ph);
            ctx.restore();
            ctx.fillStyle = "rgba(10, 10, 12, 0.14)";
            ctx.fillRect(px, py, pw, ph);
          }
          const vig = ctx.createLinearGradient(px, py + ph * 0.62, px, py + ph);
          vig.addColorStop(0, "rgba(10, 10, 12, 0)");
          vig.addColorStop(1, "rgba(10, 10, 12, 0.88)");
          ctx.fillStyle = vig;
          ctx.fillRect(px, py, pw, ph);
          ctx.restore();

          drawRoundedRect(ctx, px, py, pw, ph, 32);
          ctx.strokeStyle = "rgba(231, 226, 213, 0.36)";
          ctx.lineWidth = 2.5;
          ctx.stroke();

          ctx.textAlign = "left";
          ctx.fillStyle = "#ffffff";
          ctx.font = "800 44px Inter, system-ui, sans-serif";
          ctx.fillText("Utsman Khuzaifi", 64, 796);
          ctx.fillStyle = "#d6d3cd";
          ctx.font = "600 24px Inter, system-ui, sans-serif";
          ctx.fillText("PPKn Student · Tech & IT Explorer", 64, 840);

          const divGrad = ctx.createLinearGradient(64, 878, W - 64, 878);
          divGrad.addColorStop(0, "rgba(231, 226, 213, 0.5)");
          divGrad.addColorStop(1, "rgba(120, 113, 108, 0.1)");
          ctx.fillStyle = divGrad;
          ctx.fillRect(64, 878, W - 128, 2);

          ctx.fillStyle = "#94a3b8";
          ctx.font = "500 20px Inter, system-ui, sans-serif";
          ctx.fillText("UNIVERSITAS PAMULANG · FKIP", 64, 926);
          ctx.fillStyle = "#e2e8f0";
          ctx.font = "600 23px Inter, system-ui, sans-serif";
          ctx.fillText("@whoiskhuzaifi", 64, 964);

          ctx.fillStyle = "rgba(231, 226, 213, 0.45)";
          const barWidths = [6, 3, 10, 4, 8, 3, 5, 11, 4, 6, 3, 9, 4, 6, 12, 3, 7, 4, 9, 5, 3, 8, 6];
          let bx = 64;
          for (let i = 0; i < barWidths.length; i++) {
            ctx.fillRect(bx, 1018, barWidths[i], 54);
            bx += barWidths[i] + 8;
          }

          ctx.fillStyle = "rgba(231, 226, 213, 0.12)";
          drawRoundedRect(ctx, W - 186, 1014, 122, 62, 14);
          ctx.fill();
          ctx.strokeStyle = "rgba(231, 226, 213, 0.42)";
          ctx.lineWidth = 2;
          ctx.stroke();
          ctx.fillStyle = "#f5f2eb";
          ctx.font = "700 22px monospace";
          ctx.textAlign = "center";
          ctx.fillText("ID-26", W - 125, 1053);

          ctx.strokeStyle = "rgba(231, 226, 213, 0.22)";
          ctx.lineWidth = 4;
          ctx.strokeRect(2, 2, W - 4, H - 4);
          return c;
        }

        function createBackCanvas(unpamImg) {
          const c = document.createElement("canvas");
          c.width = 768; c.height = 1152;
          const ctx = c.getContext("2d");
          const W = c.width, H = c.height;

          const bg = ctx.createLinearGradient(0, 0, W, H);
          bg.addColorStop(0, "#191816");
          bg.addColorStop(1, "#09090b");
          ctx.fillStyle = bg;
          ctx.fillRect(0, 0, W, H);

          ctx.fillStyle = "#020308";
          ctx.fillRect(0, 140, W, 110);

          const stripe = ctx.createLinearGradient(0, 0, W, 0);
          stripe.addColorStop(0, "#dc2626");
          stripe.addColorStop(0.5, "#991b1b");
          stripe.addColorStop(1, "#450a0a");
          ctx.fillStyle = stripe;
          ctx.fillRect(0, 250, W, 6);

          if (unpamImg && unpamImg.naturalWidth > 0) {
            ctx.save();
            ctx.beginPath();
            ctx.arc(W / 2, 510, 110, 0, Math.PI * 2);
            ctx.clip();
            ctx.drawImage(unpamImg, W / 2 - 110, 400, 220, 220);
            ctx.restore();
            ctx.beginPath();
            ctx.arc(W / 2, 510, 114, 0, Math.PI * 2);
            ctx.strokeStyle = "rgba(231, 226, 213, 0.4)";
            ctx.lineWidth = 3;
            ctx.stroke();
          }

          ctx.textAlign = "center";
          ctx.fillStyle = "#f8fafc";
          ctx.font = "700 30px Inter, system-ui, sans-serif";
          ctx.fillText("UNIVERSITAS PAMULANG", W / 2, 695);
          ctx.fillStyle = "#d6d3cd";
          ctx.font = "500 22px Inter, system-ui, sans-serif";
          ctx.fillText("Pendidikan Pancasila & Kewarganegaraan", W / 2, 738);
          ctx.fillStyle = "#94a3b8";
          ctx.font = "500 20px Inter, system-ui, sans-serif";
          ctx.fillText("Jakarta Barat · DKI Jakarta", W / 2, 815);
          ctx.fillStyle = "#64748b";
          ctx.font = "600 18px monospace";
          ctx.fillText("VERIFIED STUDENT PASS · 2026", W / 2, 1020);
          return c;
        }

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(34, container.clientWidth / (container.clientHeight || 1), 0.1, 100);
        camera.position.set(0, 0.15, 7.6);

        let renderer;
        try {
          const isMobLanyard = window.innerWidth < 768 || window.matchMedia("(pointer: coarse)").matches;
          renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: !isMobLanyard, powerPreference: isMobLanyard ? "low-power" : "high-performance" });
        } catch (err) {
          return;
        }
        renderer.setPixelRatio((window.innerWidth < 768 || window.matchMedia("(pointer: coarse)").matches) ? 1 : Math.min(window.devicePixelRatio || 1, 1.25));
        renderer.setSize(container.clientWidth, container.clientHeight);

        scene.add(new THREE.AmbientLight(0xf5f2eb, 0.82));
        const dirLight = new THREE.DirectionalLight(0xf5f2eb, 0.52);
        dirLight.position.set(3, 5, 6);
        scene.add(dirLight);
        const rimLight = new THREE.DirectionalLight(0xa8a29e, 0.34);
        rimLight.position.set(-4, -2, 3);
        scene.add(rimLight);

        // Card Group
        const cardGroup = new THREE.Group();
        const frontTex = new THREE.CanvasTexture(createFrontCanvas(null));
        const backTex = new THREE.CanvasTexture(createBackCanvas(null));

        const cardW = 1.95, cardH = 2.92, cardD = 0.045;
        const sideMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.65, roughness: 0.35 });
        const frontMat = new THREE.MeshStandardMaterial({ map: frontTex, roughness: 0.56, metalness: 0.06 });
        const backMat = new THREE.MeshStandardMaterial({ map: backTex, roughness: 0.35, metalness: 0.22 });
        const cardMesh = new THREE.Mesh(new THREE.BoxGeometry(cardW, cardH, cardD), [sideMat, sideMat, sideMat, sideMat, frontMat, backMat]);
        cardMesh.position.y = -cardH / 2 - 0.12;
        cardGroup.add(cardMesh);

        // Metal Clip
        const clipMesh = new THREE.Mesh(
          new THREE.BoxGeometry(0.32, 0.24, 0.09),
          new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.85, roughness: 0.2 })
        );
        clipMesh.position.y = -0.05;
        cardGroup.add(clipMesh);
        scene.add(cardGroup);

        const hideLanyardSkeleton = () => {
          const skel = document.getElementById("lanyard-skeleton");
          if (skel) skel.classList.add("is-hidden");
          canvas.classList.remove("opacity-0");
        };

        // Load real images onto card textures
        const pImg = new Image();
        pImg.onload = () => {
          frontTex.image = createFrontCanvas(pImg);
          frontTex.needsUpdate = true;
          setTimeout(hideLanyardSkeleton, 220);
        };
        pImg.onerror = hideLanyardSkeleton;
        pImg.src = ASSETS.lanyardPortrait || ASSETS.portrait;

        const uImg = new Image();
        uImg.onload = () => {
          backTex.image = createBackCanvas(uImg);
          backTex.needsUpdate = true;
        };
        uImg.src = ASSETS.ppknLogo;

        // Lanyard Strap (Pre-allocated reusable Ribbon BufferGeometry — zero per-frame allocations!)
        const NODE_COUNT = 8;
        const anchorY = 2.65;
        const segLen = 0.27;
        const nodes = [];
        for (let i = 0; i < NODE_COUNT; i++) {
          nodes.push({ x: 0, y: anchorY - i * segLen, z: 0, ox: 0, oy: anchorY - i * segLen, oz: 0 });
        }
        const strapMat = new THREE.MeshStandardMaterial({ color: 0x7f1d1d, roughness: 0.52, metalness: 0.18, side: THREE.DoubleSide });
        const strapPositions = new Float32Array(NODE_COUNT * 2 * 3);
        const strapIndices = [];
        for (let i = 0; i < NODE_COUNT - 1; i++) {
          const a = i * 2, b = i * 2 + 1, c = (i + 1) * 2, d = (i + 1) * 2 + 1;
          strapIndices.push(a, b, c, b, d, c);
        }
        const strapGeo = new THREE.BufferGeometry();
        strapGeo.setAttribute("position", new THREE.BufferAttribute(strapPositions, 3));
        strapGeo.setIndex(strapIndices);
        const strapMesh = new THREE.Mesh(strapGeo, strapMat);
        scene.add(strapMesh);

        function updateStrapGeometry() {
          const halfW = 0.068;
          const pos = strapGeo.attributes.position.array;
          for (let i = 0; i < NODE_COUNT; i++) {
            const n = nodes[i];
            const base = i * 6;
            pos[base] = n.x - halfW;
            pos[base + 1] = n.y;
            pos[base + 2] = n.z;
            pos[base + 3] = n.x + halfW;
            pos[base + 4] = n.y;
            pos[base + 5] = n.z;
          }
          strapGeo.attributes.position.needsUpdate = true;
        }
        updateStrapGeometry();

        // Pointer drag + Flip interaction
        let dragging = false;
        let dragTarget = { x: 0, y: anchorY - (NODE_COUNT - 1) * segLen };
        let targetFlipY = 0;
        let currentFlipY = 0;

        document.getElementById("lanyard-flip-btn").addEventListener("click", () => {
          targetFlipY = targetFlipY === 0 ? Math.PI : 0;
        });

        function pointerToWorld(clientX, clientY) {
          const rect = container.getBoundingClientRect();
          const nx = ((clientX - rect.left) / (rect.width || 1)) * 2 - 1;
          const ny = -(((clientY - rect.top) / (rect.height || 1)) * 2 - 1);
          return { x: nx * 2.4, y: ny * 2.2 };
        }

        canvas.addEventListener("pointerdown", (e) => {
          dragging = true;
          canvas.setPointerCapture(e.pointerId);
          dragTarget = pointerToWorld(e.clientX, e.clientY);
        });
        canvas.addEventListener("pointermove", (e) => {
          if (!dragging) return;
          dragTarget = pointerToWorld(e.clientX, e.clientY);
        });
        canvas.addEventListener("pointerup", () => { dragging = false; });
        canvas.addEventListener("pointercancel", () => { dragging = false; });

        window.addEventListener("resize", () => {
          if (!container.clientWidth || !container.clientHeight) return;
          camera.aspect = container.clientWidth / container.clientHeight;
          camera.updateProjectionMatrix();
          renderer.setSize(container.clientWidth, container.clientHeight);
        });

        let time = 0;
        let isLanyardVisible = true;
        let lanyardRaf = 0;

        const lanyardVisObs = new IntersectionObserver(
          (entries) => {
            isLanyardVisible = entries[0] ? entries[0].isIntersecting : false;
            if (isLanyardVisible && !lanyardRaf) {
              lanyardRaf = requestAnimationFrame(animate);
            }
          },
          { rootMargin: "120px 0px" }
        );
        lanyardVisObs.observe(container);

        document.addEventListener("visibilitychange", () => {
          if (!document.hidden && isLanyardVisible && !lanyardRaf) {
            lanyardRaf = requestAnimationFrame(animate);
          }
        });

        let lastLanyardFrame = 0;
        function animate(now) {
          if (!isLanyardVisible || document.hidden) {
            lanyardRaf = 0;
            return;
          }
          lanyardRaf = requestAnimationFrame(animate);
          const minStep = dragging ? 16 : 33;
          if (now - lastLanyardFrame < minStep) return;
          const dtL = lastLanyardFrame ? Math.min(0.05, (now - lastLanyardFrame) / 1000) : 0.016;
          lastLanyardFrame = now;
          time += dtL;

          // Verlet Integration
          for (let i = 1; i < NODE_COUNT; i++) {
            const n = nodes[i];
            const vx = (n.x - n.ox) * 0.965;
            const vy = (n.y - n.oy) * 0.965;
            const vz = (n.z - n.oz) * 0.965;
            n.ox = n.x; n.oy = n.y; n.oz = n.z;
            const breeze = Math.sin(time * 1.4 + i * 0.3) * 0.0012;
            n.x += vx + breeze;
            n.y += vy - 0.014;
            n.z += vz;
          }

          if (dragging) {
            const end = nodes[NODE_COUNT - 1];
            end.x += (dragTarget.x - end.x) * 0.32;
            end.y += (dragTarget.y - end.y) * 0.32;
          }

          for (let iter = 0; iter < 8; iter++) {
            nodes[0].x = 0; nodes[0].y = anchorY; nodes[0].z = 0;
            for (let i = 0; i < NODE_COUNT - 1; i++) {
              const a = nodes[i], b = nodes[i + 1];
              const dx = b.x - a.x, dy = b.y - a.y, dz = b.z - a.z;
              const dist = Math.hypot(dx, dy, dz) || 0.0001;
              const diff = (dist - segLen) / dist;
              if (i === 0) {
                b.x -= dx * diff; b.y -= dy * diff; b.z -= dz * diff;
              } else {
                a.x += dx * diff * 0.5; a.y += dy * diff * 0.5; a.z += dz * diff * 0.5;
                b.x -= dx * diff * 0.5; b.y -= dy * diff * 0.5; b.z -= dz * diff * 0.5;
              }
            }
          }

          const end = nodes[NODE_COUNT - 1];
          const prev = nodes[NODE_COUNT - 2];
          cardGroup.position.set(end.x, end.y, end.z);
          const swingZ = Math.atan2(end.x - prev.x, -(end.y - prev.y));
          currentFlipY += (targetFlipY - currentFlipY) * 0.1;
          cardGroup.rotation.z = swingZ * 0.85;
          cardGroup.rotation.y = currentFlipY + Math.sin(time * 0.9) * 0.14 + (end.x * 0.22);
          cardGroup.rotation.x = Math.cos(time * 0.7) * 0.05;

          updateStrapGeometry();
          renderer.render(scene, camera);
        }
        lanyardRaf = requestAnimationFrame(animate);
      }


  window.initLanyard3D = initLanyard3D;
})();
