// ============================================================================
// 3D INTERACTIVE BADUT TINTA + TOMBOL PUKUL + AUDIO PRIKITIW (Three.js r128)
// ============================================================================

(() => {
  const ASSETS = window.ASSETS || {};

      function initClown3D() {
        const stage = document.getElementById("clown-3d-stage");
        const canvas = document.getElementById("clown-3d-canvas");
        const fallback = document.getElementById("clown-3d-fallback");
        const angleReadout = document.getElementById("clown-angle-readout");
        const autoSpinBtn = document.getElementById("clown-autospin-btn");
        const wiggleBtn = document.getElementById("clown-wiggle-btn");
        const resetBtn = document.getElementById("clown-reset-btn");
        const waveBtn = document.getElementById("clown-wave-btn");
        const bonkBtn = document.getElementById("clown-bonk-btn");
        const eyeStatus = document.getElementById("clown-eye-status");

        if (!stage || !canvas || !window.THREE) {
          if (fallback) fallback.classList.remove("hidden");
          return;
        }

        const isMobile3D = window.innerWidth < 768 || window.matchMedia("(pointer: coarse)").matches;
        let renderer;
        try {
          renderer = new THREE.WebGLRenderer({
            canvas,
            alpha: true,
            antialias: !isMobile3D,
            powerPreference: isMobile3D ? "low-power" : "high-performance",
          });
        } catch (err) {
          if (fallback) fallback.classList.remove("hidden");
          return;
        }

        renderer.setPixelRatio(isMobile3D ? 1 : Math.min(window.devicePixelRatio || 1, 1.25));
        renderer.setSize(stage.clientWidth, stage.clientHeight || 400, false);

        const scene = new THREE.Scene();
        const initAspect = stage.clientWidth / (stage.clientHeight || 440);
        const camera = new THREE.PerspectiveCamera(38, initAspect, 0.1, 100);
        camera.position.set(0, 0.45, initAspect < 0.9 ? 9.4 : 8.4);
        camera.lookAt(0, 0.28, 0);

        // Crisp 3-step cel-shading gradient map for 1930s black-and-white cartoon look
        const toonData = new Uint8Array([
          132, 132, 132, 255,
          215, 215, 215, 255,
          255, 255, 255, 255,
        ]);
        const toonGrad = new THREE.DataTexture(toonData, 3, 1, THREE.RGBAFormat);
        toonGrad.minFilter = THREE.NearestFilter;
        toonGrad.magFilter = THREE.NearestFilter;
        toonGrad.needsUpdate = true;

        // Lighting
        scene.add(new THREE.AmbientLight(0xffffff, 0.85));
        const keyLight = new THREE.DirectionalLight(0xffffff, 1.15);
        keyLight.position.set(3.2, 5.0, 4.5);
        scene.add(keyLight);
        const rimLight = new THREE.DirectionalLight(0xf5f2eb, 0.45);
        rimLight.position.set(-4.0, 2.5, -3.5);
        scene.add(rimLight);

        // Materials
        const whiteToon = new THREE.MeshToonMaterial({
          color: 0xfaf8f2,
          gradientMap: toonGrad,
        });
        const pureWhiteMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
        const inkBlackToon = new THREE.MeshToonMaterial({
          color: 0x121214,
          gradientMap: toonGrad,
        });
        const pureBlackMat = new THREE.MeshBasicMaterial({ color: 0x0b0b0c });
        const outlineMat = new THREE.MeshBasicMaterial({
          color: 0x080809,
          side: THREE.BackSide,
        });

        function addOutline(mesh, scaleFactor) {
          const hull = new THREE.Mesh(mesh.geometry, outlineMat);
          hull.scale.setScalar(scaleFactor || 1.075);
          mesh.add(hull);
          return hull;
        }

        // Root turntable & character rig
        const rigRoot = new THREE.Group();
        rigRoot.position.y = -0.12;
        rigRoot.scale.setScalar(0.92);
        scene.add(rigRoot);

        // Vintage inkwell pedestal
        const pedestalGroup = new THREE.Group();
        pedestalGroup.position.y = -1.62;
        const pedBase = new THREE.Mesh(
          new THREE.CylinderGeometry(1.18, 1.32, 0.18, 36),
          inkBlackToon
        );
        addOutline(pedBase, 1.03);
        pedestalGroup.add(pedBase);

        const pedRingOuter = new THREE.Mesh(
          new THREE.TorusGeometry(1.12, 0.025, 10, 48),
          pureWhiteMat
        );
        pedRingOuter.rotation.x = Math.PI / 2;
        pedRingOuter.position.y = 0.095;
        pedestalGroup.add(pedRingOuter);

        const pedRingInner = new THREE.Mesh(
          new THREE.TorusGeometry(0.86, 0.014, 8, 48),
          pureWhiteMat
        );
        pedRingInner.rotation.x = Math.PI / 2;
        pedRingInner.position.y = 0.095;
        pedestalGroup.add(pedRingInner);
        rigRoot.add(pedestalGroup);

        // Character bounce container
        const clownGroup = new THREE.Group();
        rigRoot.add(clownGroup);

        // === LEGS (Jointless rubber-hose curved tubes) ===
        function createHoseTube(points, radius, mat, outlineScale) {
          const curve = new THREE.CatmullRomCurve3(points);
          const geo = new THREE.TubeGeometry(curve, 24, radius, 14, false);
          const mesh = new THREE.Mesh(geo, mat);
          addOutline(mesh, outlineScale || 1.16);
          return mesh;
        }

        const leftLeg = createHoseTube(
          [
            new THREE.Vector3(-0.32, -0.58, 0),
            new THREE.Vector3(-0.42, -0.96, 0.06),
            new THREE.Vector3(-0.38, -1.32, 0.02),
          ],
          0.115,
          inkBlackToon,
          1.18
        );
        clownGroup.add(leftLeg);

        const rightLeg = createHoseTube(
          [
            new THREE.Vector3(0.32, -0.58, 0),
            new THREE.Vector3(0.42, -0.96, 0.06),
            new THREE.Vector3(0.38, -1.32, 0.02),
          ],
          0.115,
          inkBlackToon,
          1.18
        );
        clownGroup.add(rightLeg);

        // === OVERSIZED BULBOUS CARTOON SHOES ===
        function createCartoonShoe(sideSign) {
          const shoe = new THREE.Group();
          const heel = new THREE.Mesh(new THREE.SphereGeometry(0.24, 20, 16), inkBlackToon);
          heel.scale.set(1.0, 0.78, 1.1);
          addOutline(heel, 1.09);
          shoe.add(heel);

          const toe = new THREE.Mesh(new THREE.SphereGeometry(0.29, 22, 18), inkBlackToon);
          toe.position.set(sideSign * 0.06, -0.02, 0.34);
          toe.scale.set(1.05, 0.84, 1.24);
          addOutline(toe, 1.08);
          shoe.add(toe);

          const shine = new THREE.Mesh(new THREE.SphereGeometry(0.085, 12, 10), pureWhiteMat);
          shine.position.set(sideSign * 0.06, 0.16, 0.48);
          shine.scale.set(1.35, 0.45, 0.85);
          shine.rotation.x = 0.25;
          shoe.add(shine);

          const cuff = new THREE.Mesh(new THREE.TorusGeometry(0.145, 0.055, 10, 20), whiteToon);
          cuff.rotation.x = Math.PI / 2;
          cuff.position.set(0, 0.16, -0.02);
          addOutline(cuff, 1.15);
          shoe.add(cuff);

          shoe.position.set(sideSign * 0.4, -1.38, 0.06);
          shoe.rotation.y = sideSign * 0.28;
          return shoe;
        }
        clownGroup.add(createCartoonShoe(-1));
        clownGroup.add(createCartoonShoe(1));

        // === BEAN / PEAR-SHAPED PUFFY CLOWN TORSO ===
        const torsoGroup = new THREE.Group();
        clownGroup.add(torsoGroup);

        const belly = new THREE.Mesh(new THREE.SphereGeometry(0.68, 28, 24), whiteToon);
        belly.position.set(0, -0.22, 0);
        belly.scale.set(1.04, 1.08, 0.96);
        addOutline(belly, 1.06);
        torsoGroup.add(belly);

        const belt = new THREE.Mesh(new THREE.TorusGeometry(0.65, 0.055, 10, 32), inkBlackToon);
        belt.rotation.x = Math.PI / 2;
        belt.position.set(0, -0.45, 0);
        torsoGroup.add(belt);

        const pomY = [0.08, -0.18, -0.44];
        const pomZ = [0.64, 0.68, 0.65];
        for (let i = 0; i < 3; i++) {
          const pom = new THREE.Mesh(new THREE.SphereGeometry(0.115, 16, 14), inkBlackToon);
          pom.position.set(0, pomY[i], pomZ[i]);
          addOutline(pom, 1.14);
          const pomDot = new THREE.Mesh(new THREE.SphereGeometry(0.026, 8, 8), pureWhiteMat);
          pomDot.position.set(-0.035, 0.035, 0.095);
          pom.add(pomDot);
          torsoGroup.add(pom);
        }

        // === RUFFLED CLOWN COLLAR ===
        const collarGroup = new THREE.Group();
        collarGroup.position.set(0, 0.42, 0);
        const ruffCount = 11;
        for (let i = 0; i < ruffCount; i++) {
          const ang = (i / ruffCount) * Math.PI * 2;
          const lobe = new THREE.Mesh(new THREE.SphereGeometry(0.22, 16, 14), whiteToon);
          lobe.scale.set(1.0, 0.56, 1.15);
          lobe.position.set(Math.cos(ang) * 0.48, Math.sin(ang * 2) * 0.03, Math.sin(ang) * 0.46);
          lobe.rotation.y = -ang;
          addOutline(lobe, 1.12);
          collarGroup.add(lobe);
        }
        torsoGroup.add(collarGroup);

        // === RUBBER HOSE ARMS & 3-STITCH WHITE GLOVES ===
        function createCartoonGlove(sideSign) {
          const glove = new THREE.Group();
          const palm = new THREE.Mesh(new THREE.SphereGeometry(0.19, 18, 16), whiteToon);
          palm.scale.set(1.1, 0.95, 0.72);
          addOutline(palm, 1.11);
          glove.add(palm);

          const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, 0.14, 16), whiteToon);
          cuff.position.set(0, -0.18, 0);
          addOutline(cuff, 1.13);
          glove.add(cuff);

          const fingerOffsets = [
            [-0.11, 0.21, 0.02, 0.22],
            [0.0, 0.24, 0.03, 0.0],
            [0.11, 0.20, 0.02, -0.22],
          ];
          fingerOffsets.forEach(([fx, fy, fz, rotZ]) => {
            const f = new THREE.Mesh(new THREE.SphereGeometry(0.075, 12, 10), whiteToon);
            f.scale.set(0.82, 1.75, 0.82);
            f.position.set(fx, fy, fz);
            f.rotation.z = rotZ;
            addOutline(f, 1.15);
            glove.add(f);
          });
          const thumb = new THREE.Mesh(new THREE.SphereGeometry(0.075, 12, 10), whiteToon);
          thumb.scale.set(0.85, 1.45, 0.85);
          thumb.position.set(-sideSign * 0.21, 0.03, 0.04);
          thumb.rotation.z = sideSign * 0.95;
          addOutline(thumb, 1.15);
          glove.add(thumb);

          [-0.06, 0, 0.06].forEach((sx) => {
            const stitch = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.11, 0.02), pureBlackMat);
            stitch.position.set(sx, 0.0, 0.135);
            glove.add(stitch);
          });
          return glove;
        }

        const leftArmPivot = new THREE.Group();
        leftArmPivot.position.set(-0.56, 0.22, 0.02);
        const leftArmTube = createHoseTube(
          [
            new THREE.Vector3(0, 0, 0),
            new THREE.Vector3(-0.46, -0.14, 0.14),
            new THREE.Vector3(-0.34, -0.58, 0.24),
          ],
          0.095,
          inkBlackToon,
          1.2
        );
        leftArmPivot.add(leftArmTube);
        const leftGlove = createCartoonGlove(-1);
        leftGlove.position.set(-0.33, -0.64, 0.26);
        leftGlove.rotation.set(0.3, 0.4, 2.35);
        leftArmPivot.add(leftGlove);
        torsoGroup.add(leftArmPivot);

        const rightArmPivot = new THREE.Group();
        rightArmPivot.position.set(0.56, 0.24, 0.02);
        const rightArmTube = createHoseTube(
          [
            new THREE.Vector3(0, 0, 0),
            new THREE.Vector3(0.48, 0.12, 0.16),
            new THREE.Vector3(0.68, 0.56, 0.24),
          ],
          0.095,
          inkBlackToon,
          1.2
        );
        rightArmPivot.add(rightArmTube);
        const rightGlove = createCartoonGlove(1);
        rightGlove.position.set(0.71, 0.68, 0.25);
        rightGlove.rotation.set(0.08, -0.25, -0.28);
        rightArmPivot.add(rightGlove);
        torsoGroup.add(rightArmPivot);

        // === HEAD GROUP ===
        const headGroup = new THREE.Group();
        headGroup.position.set(0, 1.02, 0.02);
        torsoGroup.add(headGroup);

        const headMesh = new THREE.Mesh(new THREE.SphereGeometry(0.62, 32, 26), whiteToon);
        headMesh.scale.set(1.08, 1.0, 0.98);
        addOutline(headMesh, 1.06);
        headGroup.add(headMesh);

        [-1, 1].forEach((side) => {
          const ear = new THREE.Mesh(new THREE.SphereGeometry(0.14, 16, 14), whiteToon);
          ear.position.set(side * 0.65, -0.02, -0.02);
          ear.scale.set(0.75, 1.05, 0.72);
          addOutline(ear, 1.14);
          headGroup.add(ear);

          for (let j = 0; j < 3; j++) {
            const puff = new THREE.Mesh(
              new THREE.SphereGeometry(0.16 - j * 0.015, 16, 14),
              inkBlackToon
            );
            puff.position.set(
              side * (0.64 + (j === 1 ? 0.07 : 0)),
              0.16 + j * 0.11,
              -0.06 - j * 0.04
            );
            addOutline(puff, 1.1);
            headGroup.add(puff);
          }
        });

        // === PIE-CUT EYES WITH REAL-TIME CURSOR TRACKING ===
        const eyesRig = new THREE.Group();
        headGroup.add(eyesRig);

        function createPieCutEye(sideSign) {
          const eyeSocket = new THREE.Group();
          eyeSocket.position.set(sideSign * 0.21, 0.14, 0.52);
          eyeSocket.rotation.y = sideSign * 0.22;

          const sclera = new THREE.Mesh(new THREE.SphereGeometry(0.18, 22, 18), pureWhiteMat);
          sclera.scale.set(0.86, 1.28, 0.45);
          addOutline(sclera, 1.11);
          eyeSocket.add(sclera);

          const pupilGroup = new THREE.Group();
          pupilGroup.position.set(0, 0, 0.095);

          const pieGeo = new THREE.CircleGeometry(0.095, 28, 0.42, Math.PI * 2 - 0.84);
          const pieMesh = new THREE.Mesh(pieGeo, pureBlackMat);
          pieMesh.scale.set(0.86, 1.18, 1);
          pupilGroup.add(pieMesh);

          eyeSocket.add(pupilGroup);

          const browCurve = new THREE.CatmullRomCurve3([
            new THREE.Vector3(-0.12, 0.29, 0.02),
            new THREE.Vector3(0.0, 0.35, 0.04),
            new THREE.Vector3(0.12, 0.28, 0.02),
          ]);
          const browMesh = new THREE.Mesh(
            new THREE.TubeGeometry(browCurve, 12, 0.024, 8, false),
            pureBlackMat
          );
          eyeSocket.add(browMesh);

          // Pained wincing eye (> / <) shown when bonked
          const painEyeGroup = new THREE.Group();
          painEyeGroup.position.set(0, 0, 0.098);
          painEyeGroup.visible = false;
          const painCurve = new THREE.CatmullRomCurve3([
            new THREE.Vector3(sideSign * 0.08, 0.09, 0),
            new THREE.Vector3(-sideSign * 0.05, 0.0, 0.01),
            new THREE.Vector3(sideSign * 0.08, -0.09, 0),
          ]);
          const painEyeMesh = new THREE.Mesh(
            new THREE.TubeGeometry(painCurve, 12, 0.026, 8, false),
            pureBlackMat
          );
          painEyeGroup.add(painEyeMesh);
          eyeSocket.add(painEyeGroup);

          // Cartoon teardrop on cheek when sad/in pain
          const tearMat = new THREE.MeshToonMaterial({ color: 0x7dd3fc });
          const tearMesh = new THREE.Mesh(new THREE.SphereGeometry(0.042, 12, 10), tearMat);
          tearMesh.scale.set(0.75, 1.35, 0.7);
          tearMesh.position.set(sideSign * 0.08, -0.22, 0.09);
          tearMesh.visible = false;
          addOutline(tearMesh, 1.15);
          eyeSocket.add(tearMesh);

          return { eyeSocket, pupilGroup, browMesh, painEyeGroup, tearMesh };
        }

        const leftEye = createPieCutEye(-1);
        const rightEye = createPieCutEye(1);
        eyesRig.add(leftEye.eyeSocket);
        eyesRig.add(rightEye.eyeSocket);

        // === BIG ROUND GLOSSY BLACK CLOWN NOSE ===
        const nose = new THREE.Mesh(new THREE.SphereGeometry(0.165, 20, 18), inkBlackToon);
        nose.position.set(0, -0.05, 0.66);
        addOutline(nose, 1.1);
        const noseShine = new THREE.Mesh(new THREE.SphereGeometry(0.042, 10, 10), pureWhiteMat);
        noseShine.position.set(-0.045, 0.055, 0.145);
        noseShine.scale.set(1.2, 0.8, 0.6);
        nose.add(noseShine);
        headGroup.add(nose);

        // === WIDE CHEEKY 1930s CARTOON SMILE ===
        const smileCurve = new THREE.CatmullRomCurve3([
          new THREE.Vector3(-0.34, -0.17, 0.49),
          new THREE.Vector3(-0.18, -0.31, 0.56),
          new THREE.Vector3(0.0, -0.35, 0.58),
          new THREE.Vector3(0.18, -0.31, 0.56),
          new THREE.Vector3(0.34, -0.17, 0.49),
        ]);
        const smileMesh = new THREE.Mesh(
          new THREE.TubeGeometry(smileCurve, 24, 0.032, 10, false),
          pureBlackMat
        );
        headGroup.add(smileMesh);

        const smileDimples = [];
        [-1, 1].forEach((side) => {
          const dimple = new THREE.Mesh(new THREE.SphereGeometry(0.042, 10, 10), pureBlackMat);
          dimple.position.set(side * 0.35, -0.15, 0.48);
          dimple.scale.set(0.65, 1.35, 0.5);
          dimple.rotation.z = side * 0.45;
          headGroup.add(dimple);
          smileDimples.push(dimple);
        });

        // === SAD / PAINED FROWN (shown when bonked) ===
        const sadFrownCurve = new THREE.CatmullRomCurve3([
          new THREE.Vector3(-0.29, -0.34, 0.51),
          new THREE.Vector3(-0.14, -0.22, 0.57),
          new THREE.Vector3(0.0, -0.20, 0.59),
          new THREE.Vector3(0.14, -0.22, 0.57),
          new THREE.Vector3(0.29, -0.34, 0.51),
        ]);
        const sadFrownMesh = new THREE.Mesh(
          new THREE.TubeGeometry(sadFrownCurve, 24, 0.034, 10, false),
          pureBlackMat
        );
        sadFrownMesh.visible = false;
        headGroup.add(sadFrownMesh);

        // === CARTOON THROBBING HEAD BUMP (BENJOL) ===
        const bumpMat = new THREE.MeshToonMaterial({ color: 0xef4444 });
        const bonkBump = new THREE.Mesh(new THREE.SphereGeometry(0.19, 18, 16), bumpMat);
        bonkBump.position.set(-0.08, 0.58, 0.08);
        bonkBump.scale.set(0.001, 0.001, 0.001);
        bonkBump.visible = false;
        addOutline(bonkBump, 1.12);
        const bumpShine = new THREE.Mesh(new THREE.SphereGeometry(0.045, 10, 10), pureWhiteMat);
        bumpShine.position.set(-0.06, 0.08, 0.14);
        bonkBump.add(bumpShine);
        headGroup.add(bonkBump);

        // === COMIC IMPACT STARBURST ===
        const impactBurst = new THREE.Group();
        impactBurst.position.set(0.02, 0.68, 0.12);
        impactBurst.visible = false;
        const burstMat = new THREE.MeshBasicMaterial({ color: 0xfef08a });
        for (let i = 0; i < 8; i++) {
          const spike = new THREE.Mesh(new THREE.ConeGeometry(0.065, 0.34, 6), burstMat);
          const ang = (i / 8) * Math.PI * 2;
          spike.position.set(Math.cos(ang) * 0.24, Math.sin(ang) * 0.24, 0);
          spike.rotation.z = ang - Math.PI / 2;
          impactBurst.add(spike);
        }
        headGroup.add(impactBurst);

        // === 3D ORBITING DIZZY BIRDS & STARS ABOVE HEAD ===
        const dizzyOrbitGroup = new THREE.Group();
        dizzyOrbitGroup.position.set(0, 1.48, 0.02);
        dizzyOrbitGroup.visible = false;
        headGroup.add(dizzyOrbitGroup);

        const birdWingPairs = [];
        const birdCreamMat = new THREE.MeshToonMaterial({ color: 0xfef9c3 });
        const birdBeakMat = new THREE.MeshToonMaterial({ color: 0xf59e0b });
        const starGoldMat = new THREE.MeshToonMaterial({ color: 0xfacc15 });

        for (let i = 0; i < 3; i++) {
          const angle = (i / 3) * Math.PI * 2;
          const radius = 0.84;
          const birdPivot = new THREE.Group();
          birdPivot.position.set(Math.cos(angle) * radius, Math.sin(i * 2.1) * 0.07, Math.sin(angle) * radius);
          birdPivot.rotation.y = -angle;

          const body = new THREE.Mesh(new THREE.SphereGeometry(0.11, 14, 12), birdCreamMat);
          body.scale.set(0.95, 0.85, 1.35);
          addOutline(body, 1.14);
          birdPivot.add(body);

          const head = new THREE.Mesh(new THREE.SphereGeometry(0.075, 12, 10), birdCreamMat);
          head.position.set(0, 0.06, 0.12);
          addOutline(head, 1.15);
          birdPivot.add(head);

          const beak = new THREE.Mesh(new THREE.ConeGeometry(0.032, 0.085, 8), birdBeakMat);
          beak.rotation.x = Math.PI / 2;
          beak.position.set(0, 0.055, 0.205);
          birdPivot.add(beak);

          const tail = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.12, 6), birdCreamMat);
          tail.rotation.x = -Math.PI / 2.4;
          tail.position.set(0, 0.04, -0.17);
          addOutline(tail, 1.14);
          birdPivot.add(tail);

          [-1, 1].forEach((side) => {
            const bEye = new THREE.Mesh(new THREE.SphereGeometry(0.016, 8, 8), pureBlackMat);
            bEye.position.set(side * 0.048, 0.08, 0.16);
            birdPivot.add(bEye);
          });

          const leftWingPivot = new THREE.Group();
          leftWingPivot.position.set(-0.085, 0.03, 0);
          const lWing = new THREE.Mesh(new THREE.SphereGeometry(0.085, 10, 8), birdCreamMat);
          lWing.scale.set(1.6, 0.25, 0.85);
          lWing.position.set(-0.08, 0, 0);
          addOutline(lWing, 1.15);
          leftWingPivot.add(lWing);
          birdPivot.add(leftWingPivot);

          const rightWingPivot = new THREE.Group();
          rightWingPivot.position.set(0.085, 0.03, 0);
          const rWing = new THREE.Mesh(new THREE.SphereGeometry(0.085, 10, 8), birdCreamMat);
          rWing.scale.set(1.6, 0.25, 0.85);
          rWing.position.set(0.08, 0, 0);
          addOutline(rWing, 1.15);
          rightWingPivot.add(rWing);
          birdPivot.add(rightWingPivot);

          birdWingPairs.push({ left: leftWingPivot, right: rightWingPivot, phase: i * 2.1, pivot: birdPivot });
          dizzyOrbitGroup.add(birdPivot);

          // Tiny cartoon star trailing behind each bird
          const starAngle = angle - 0.55;
          const star = new THREE.Mesh(new THREE.OctahedronGeometry(0.065, 0), starGoldMat);
          star.position.set(Math.cos(starAngle) * (radius * 0.88), 0.12, Math.sin(starAngle) * (radius * 0.88));
          addOutline(star, 1.16);
          dizzyOrbitGroup.add(star);
        }

        // === 3D CARTOON BASEBALL BAT ===
        const batPivot = new THREE.Group();
        batPivot.position.set(1.38, 1.55, 0.42);
        batPivot.visible = false;
        rigRoot.add(batPivot);

        const woodToon = new THREE.MeshToonMaterial({ color: 0xd9a066 });
        const batGroup = new THREE.Group();
        // Handle grip
        const batGrip = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.052, 0.58, 16), inkBlackToon);
        batGrip.position.y = 0.29;
        addOutline(batGrip, 1.1);
        batGroup.add(batGrip);

        // Pommel knob
        const batKnob = new THREE.Mesh(new THREE.SphereGeometry(0.082, 14, 12), inkBlackToon);
        batKnob.position.y = 0.0;
        addOutline(batKnob, 1.12);
        batGroup.add(batKnob);

        // Tapered wooden barrel
        const batBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.155, 0.062, 1.18, 20), woodToon);
        batBarrel.position.y = 1.15;
        addOutline(batBarrel, 1.08);
        batGroup.add(batBarrel);

        // Rounded barrel tip
        const batTip = new THREE.Mesh(new THREE.SphereGeometry(0.155, 16, 14), woodToon);
        batTip.position.y = 1.74;
        batTip.scale.set(1, 0.72, 1);
        addOutline(batTip, 1.09);
        batGroup.add(batTip);

        // Vintage stripe band on bat
        const batBand = new THREE.Mesh(new THREE.CylinderGeometry(0.132, 0.12, 0.12, 18), inkBlackToon);
        batBand.position.y = 1.38;
        batGroup.add(batBand);

        batPivot.add(batGroup);

        // === CONICAL CLOWN HAT WITH POM-POM ===
        const hatPivot = new THREE.Group();
        hatPivot.position.set(0.06, 0.52, -0.02);
        hatPivot.rotation.z = -0.14;
        headGroup.add(hatPivot);

        const hatCone = new THREE.Mesh(new THREE.ConeGeometry(0.38, 0.92, 24), whiteToon);
        hatCone.position.y = 0.44;
        addOutline(hatCone, 1.08);
        hatPivot.add(hatCone);

        const hatBand1 = new THREE.Mesh(
          new THREE.CylinderGeometry(0.28, 0.33, 0.14, 24),
          inkBlackToon
        );
        hatBand1.position.y = 0.22;
        hatPivot.add(hatBand1);

        const hatBand2 = new THREE.Mesh(
          new THREE.CylinderGeometry(0.14, 0.19, 0.12, 24),
          inkBlackToon
        );
        hatBand2.position.y = 0.56;
        hatPivot.add(hatBand2);

        const hatBrim = new THREE.Mesh(new THREE.TorusGeometry(0.37, 0.065, 12, 28), inkBlackToon);
        hatBrim.rotation.x = Math.PI / 2;
        hatBrim.position.y = 0.02;
        hatPivot.add(hatBrim);

        const hatPom = new THREE.Mesh(new THREE.SphereGeometry(0.14, 16, 14), inkBlackToon);
        hatPom.position.y = 0.96;
        addOutline(hatPom, 1.12);
        const hatPomShine = new THREE.Mesh(new THREE.SphereGeometry(0.032, 8, 8), pureWhiteMat);
        hatPomShine.position.set(-0.04, 0.05, 0.115);
        hatPom.add(hatPomShine);
        hatPivot.add(hatPom);

        // === INTERACTION STATE ===
        let rotY = -0.18;
        let rotX = 0.05;
        let velY = 0;
        let velX = 0;
        let isDragging = false;
        let prevX = 0;
        let prevY = 0;
        let autoSpin = false;

        let targetEyeX = 0;
        let targetEyeY = 0;
        let curEyeX = 0;
        let curEyeY = 0;

        let wiggleEnergy = 0;
        let waveTimer = 0;
        let blinkTimer = 2.6;
        let blinkProgress = 0;

        // Baseball Bat Bonk + Sad/Dizzy State + Prikitiw Audio
        let batAnimTime = -1;
        let bonkImpactDone = false;
        let hurtTimer = 0;
        let burstTimer = 0;

        let prikitiwAudioCtx = null;
        let prikitiwAudioBuf = null;
        let prikitiwDecoding = false;

        const primePrikitiwAudio = () => {
          try {
            const Ctx = window.AudioContext || window.webkitAudioContext;
            if (!Ctx) return;
            if (!prikitiwAudioCtx) prikitiwAudioCtx = new Ctx();
            if (prikitiwAudioCtx.state === "suspended") {
              prikitiwAudioCtx.resume().catch(() => {});
            }
            if (!prikitiwAudioBuf && !prikitiwDecoding && ASSETS.prikitiwAudio) {
              prikitiwDecoding = true;
              const decodeBuf = (arrBuf) => {
                prikitiwAudioCtx.decodeAudioData(
                  arrBuf,
                  (buf) => { prikitiwAudioBuf = buf; prikitiwDecoding = false; },
                  () => { prikitiwDecoding = false; }
                );
              };
              if (ASSETS.prikitiwAudio.startsWith("data:")) {
                const b64 = ASSETS.prikitiwAudio.split(",")[1];
                const bin = atob(b64);
                const bytes = new Uint8Array(bin.length);
                for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
                decodeBuf(bytes.buffer.slice(0));
              } else {
                fetch(ASSETS.prikitiwAudio)
                  .then((r) => r.arrayBuffer())
                  .then((arrBuf) => decodeBuf(arrBuf))
                  .catch(() => { prikitiwDecoding = false; });
              }
            }
          } catch (_) {}
        };

        const playPrikitiwSound = () => {
          try {
            if (prikitiwAudioCtx && prikitiwAudioBuf) {
              if (prikitiwAudioCtx.state === "suspended") prikitiwAudioCtx.resume().catch(() => {});
              const src = prikitiwAudioCtx.createBufferSource();
              src.buffer = prikitiwAudioBuf;
              src.connect(prikitiwAudioCtx.destination);
              src.start(0);
              return;
            }
          } catch (_) {}
          try {
            if (ASSETS.prikitiwAudio) {
              const snd = new Audio(ASSETS.prikitiwAudio);
              snd.volume = 1.0;
              snd.play().catch(() => {});
            }
          } catch (_) {}
        };

        const triggerBonk = () => {
          primePrikitiwAudio();
          batAnimTime = 0;
          bonkImpactDone = false;
          batPivot.visible = true;
          if (!clownRafId && isVisible && !document.hidden) {
            lastTime = performance.now();
            clownRafId = requestAnimationFrame(animate);
          }
        };

        stage.addEventListener("pointerdown", (e) => {
          if (e.target.closest("button")) return;
          isDragging = true;
          prevX = e.clientX;
          prevY = e.clientY;
          velY = 0;
          velX = 0;
          try {
            stage.setPointerCapture(e.pointerId);
          } catch (_) {}
        });

        window.addEventListener(
          "pointermove",
          (e) => {
            const rect = stage.getBoundingClientRect();
            const cx = rect.left + rect.width * 0.5;
            const cy = rect.top + rect.height * 0.42;
            const dx = (e.clientX - cx) / Math.max(rect.width * 0.65, 220);
            const dy = -(e.clientY - cy) / Math.max(rect.height * 0.65, 220);
            targetEyeX = Math.max(-1, Math.min(1, dx));
            targetEyeY = Math.max(-1, Math.min(1, dy));

            if (!isDragging) return;
            const deltaX = e.clientX - prevX;
            const deltaY = e.clientY - prevY;
            prevX = e.clientX;
            prevY = e.clientY;

            velY = deltaX * 0.013;
            velX = deltaY * 0.008;
            rotY += velY;
            rotX = Math.max(-0.52, Math.min(0.52, rotX + velX));
            wiggleEnergy = Math.min(1.4, wiggleEnergy + Math.abs(deltaX) * 0.006);
          },
          { passive: true }
        );

        const stopDrag = () => {
          isDragging = false;
        };
        window.addEventListener("pointerup", stopDrag);
        window.addEventListener("pointercancel", stopDrag);

        if (autoSpinBtn) {
          autoSpinBtn.addEventListener("click", () => {
            autoSpin = !autoSpin;
            autoSpinBtn.setAttribute("aria-pressed", String(autoSpin));
            autoSpinBtn.classList.toggle("border-red-500", autoSpin);
            autoSpinBtn.classList.toggle("bg-red-950/85", autoSpin);
            autoSpinBtn.classList.toggle("text-white", autoSpin);
          });
        }

        if (wiggleBtn) {
          wiggleBtn.addEventListener("click", () => {
            velY += 0.24;
            wiggleEnergy = 1.65;
            waveTimer = 1.6;
          });
        }

        if (waveBtn) {
          waveBtn.addEventListener("click", () => {
            waveTimer = 2.0;
            wiggleEnergy = Math.max(wiggleEnergy, 0.9);
          });
        }

        if (bonkBtn) {
          bonkBtn.addEventListener("click", triggerBonk);
        }

        if (resetBtn) {
          resetBtn.addEventListener("click", () => {
            autoSpin = false;
            if (autoSpinBtn) {
              autoSpinBtn.setAttribute("aria-pressed", "false");
              autoSpinBtn.classList.remove("border-red-500", "bg-red-950/85", "text-white");
            }
            velY = 0;
            velX = 0;
            rotY = -0.18;
            rotX = 0.05;
            wiggleEnergy = 0.5;
          });
        }

        const onResize = () => {
          const w = stage.clientWidth;
          const h = stage.clientHeight || 440;
          if (w > 0 && h > 0) {
            const asp = w / h;
            camera.aspect = asp;
            camera.position.z = asp < 0.9 ? 9.4 : 8.4;
            camera.updateProjectionMatrix();
            renderer.setSize(w, h, false);
          }
        };
        window.addEventListener("resize", onResize, { passive: true });

        let isVisible = true;
        if ("IntersectionObserver" in window) {
          const io = new IntersectionObserver(
            (entries) => {
              isVisible = entries[0]?.isIntersecting ?? true;
              if (isVisible && !document.hidden && !clownRafId) {
                lastTime = performance.now();
                clownRafId = requestAnimationFrame(animate);
              }
            },
            { rootMargin: "150px 0px" }
          );
          io.observe(stage);
        }

        let lastTime = performance.now();
        let elapsed = 0;
        let clownRafId = 0;
        let lastDegShown = -1;
        let lastEyeText = "";

        document.addEventListener("visibilitychange", () => {
          if (!document.hidden && isVisible && !clownRafId) {
            lastTime = performance.now();
            clownRafId = requestAnimationFrame(animate);
          }
        });

        function animate(now) {
          if (!isVisible || document.hidden) {
            clownRafId = 0;
            lastTime = now;
            return;
          }
          clownRafId = requestAnimationFrame(animate);
          const clownActive = isDragging || batAnimTime >= 0 || hurtTimer > 0 || waveTimer > 0 || wiggleEnergy > 0.05;
          if ((isMobile3D || !clownActive) && now - lastTime < 33) return;

          const dt = Math.min(0.05, (now - lastTime) / 1000);
          lastTime = now;
          elapsed += dt;

          if (!isDragging) {
            if (autoSpin) {
              rotY += dt * 1.15;
            } else {
              rotY += velY;
              velY *= 0.94;
            }
            rotX += velX;
            velX *= 0.9;
            rotX = Math.max(-0.52, Math.min(0.52, rotX));
          }

          rigRoot.rotation.y = rotY;
          rigRoot.rotation.x = rotX;

          if (angleReadout) {
            const deg = (((Math.round((rotY * 180) / Math.PI) % 360) + 360) % 360);
            if (deg !== lastDegShown) {
              lastDegShown = deg;
              angleReadout.textContent = `${deg}°`;
            }
          }

          // === BASEBALL BAT SWING & IMPACT ===
          let impactSquash = 0;
          if (batAnimTime >= 0) {
            batAnimTime += dt;
            if (batAnimTime < 0.14) {
              // Wind-up back
              const p = batAnimTime / 0.14;
              const ease = 1 - Math.pow(1 - p, 2);
              batPivot.visible = true;
              batPivot.position.set(1.32, 1.65, 0.36);
              batPivot.rotation.set(0.15, -0.2, -0.35 - ease * 0.65);
              const sc = 0.4 + ease * 0.6;
              batPivot.scale.set(sc, sc, sc);
            } else if (batAnimTime < 0.24) {
              // Fast swing down onto clown's head
              const p = (batAnimTime - 0.14) / 0.10;
              const ease = p * p;
              batPivot.position.set(1.32 - ease * 0.38, 1.65 - ease * 0.18, 0.36 - ease * 0.16);
              batPivot.rotation.set(0.15, -0.2, -1.0 + ease * 2.38);
              batPivot.scale.set(1, 1, 1);
            } else {
              // Trigger exact impact once!
              if (!bonkImpactDone) {
                bonkImpactDone = true;
                playPrikitiwSound();
                hurtTimer = 3.8;
                burstTimer = 0.36;
                wiggleEnergy = 1.9;
              }
              if (batAnimTime < 0.56) {
                const p = (batAnimTime - 0.24) / 0.32;
                const ease = 1 - Math.pow(1 - p, 2);
                batPivot.position.set(0.94 + ease * 0.55, 1.47 + ease * 0.42, 0.20);
                batPivot.rotation.set(0.15, -0.2, 1.38 - ease * 1.15);
                const sc = Math.max(0.01, 1 - ease);
                batPivot.scale.set(sc, sc, sc);
              } else {
                batAnimTime = -1;
                batPivot.visible = false;
              }
            }
          }

          if (burstTimer > 0) {
            burstTimer = Math.max(0, burstTimer - dt);
            const bp = 1 - burstTimer / 0.36;
            impactBurst.visible = true;
            const bScale = bp < 0.35 ? 0.5 + (bp / 0.35) * 0.95 : 1.45 * (1 - (bp - 0.35) / 0.65);
            impactBurst.scale.set(Math.max(0.01, bScale), Math.max(0.01, bScale), Math.max(0.01, bScale));
            impactBurst.rotation.z = bp * 2.2;
          } else {
            impactBurst.visible = false;
          }

          const isHurt = hurtTimer > 0;
          if (isHurt) {
            hurtTimer = Math.max(0, hurtTimer - dt);
            const justHit = hurtTimer > 3.35 ? (hurtTimer - 3.35) / 0.45 : 0;
            impactSquash = Math.sin(justHit * Math.PI) * 0.28;
          }

          wiggleEnergy = Math.max(0, wiggleEnergy - dt * 1.55);
          const bounceBeat = Math.sin(elapsed * (isHurt ? 2.4 : 4.4));
          const wiggleWave = Math.sin(elapsed * 18.0) * wiggleEnergy;

          clownGroup.position.y = Math.abs(bounceBeat) * (isHurt ? 0.025 : 0.065) + Math.abs(wiggleWave) * 0.06 - impactSquash * 0.35;
          clownGroup.scale.y = 1 + bounceBeat * 0.03 + wiggleWave * 0.04 - impactSquash;
          clownGroup.scale.x = 1 - bounceBeat * 0.02 - wiggleWave * 0.03 + impactSquash * 0.72;
          clownGroup.scale.z = 1 - bounceBeat * 0.02 - wiggleWave * 0.03 + impactSquash * 0.72;

          const dizzySway = isHurt ? Math.sin(elapsed * 5.2) * 0.16 * Math.min(1, hurtTimer) : 0;
          torsoGroup.rotation.z =
            Math.max(-0.28, Math.min(0.28, -velY * 1.1)) + wiggleWave * 0.14 + dizzySway;

          // Hat pops up & tilts when bonked
          hatPivot.position.y = 0.52 + impactSquash * 1.15 + (isHurt ? 0.08 : 0);
          hatPivot.rotation.z = -0.14 - torsoGroup.rotation.z * 1.35 + Math.sin(elapsed * 4.4 - 0.8) * 0.06 + (isHurt ? 0.32 : 0);

          if (waveTimer > 0) waveTimer = Math.max(0, waveTimer - dt);
          if (isHurt) {
            // Arms raised outward beside head & trembling in pain (zero head clipping)
            const painTremble = Math.sin(elapsed * 22.0) * 0.08;
            rightArmPivot.rotation.z = 0.16 + painTremble;
            rightArmPivot.rotation.x = -0.12;
            leftArmPivot.rotation.z = -1.52 - painTremble;
            leftArmPivot.rotation.x = -0.12;
          } else {
            const waveSpeed = waveTimer > 0 ? 15.0 : 4.4;
            const waveAmp = waveTimer > 0 ? 0.34 : 0.11;
            rightArmPivot.rotation.z = Math.sin(elapsed * waveSpeed) * waveAmp;
            rightArmPivot.rotation.x = 0;
            leftArmPivot.rotation.z = Math.sin(elapsed * 4.4 + 1.2) * 0.06;
            leftArmPivot.rotation.x = 0;
          }

          curEyeX += (targetEyeX - curEyeX) * Math.min(1, dt * 11);
          curEyeY += (targetEyeY - curEyeY) * Math.min(1, dt * 11);

          const frontFactor = Math.max(0.25, Math.cos(rotY));
          const pupilOffsetX = curEyeX * 0.062;
          const pupilOffsetY = curEyeY * 0.085;

          leftEye.pupilGroup.position.x = pupilOffsetX;
          leftEye.pupilGroup.position.y = pupilOffsetY;
          rightEye.pupilGroup.position.x = pupilOffsetX;
          rightEye.pupilGroup.position.y = pupilOffsetY;

          // Facial expressions: Sad & Pained vs Normal Cheerful
          smileMesh.visible = !isHurt;
          smileDimples.forEach((d) => { d.visible = !isHurt; });
          sadFrownMesh.visible = isHurt;

          leftEye.pupilGroup.visible = !isHurt;
          rightEye.pupilGroup.visible = !isHurt;
          leftEye.painEyeGroup.visible = isHurt;
          rightEye.painEyeGroup.visible = isHurt;
          leftEye.tearMesh.visible = isHurt;
          rightEye.tearMesh.visible = isHurt;

          if (isHurt) {
            const fade = Math.min(1, hurtTimer / 0.55);
            // Furrowed sad/pained eyebrows
            leftEye.browMesh.rotation.z = 0.42;
            rightEye.browMesh.rotation.z = -0.42;
            leftEye.browMesh.position.y = -0.05;
            rightEye.browMesh.position.y = -0.05;
            // Quivering frown & rolling teardrops
            sadFrownMesh.scale.y = 1 + Math.sin(elapsed * 18.0) * 0.12;
            const tearDrop = ((elapsed * 1.4) % 1) * 0.12;
            leftEye.tearMesh.position.y = -0.18 - tearDrop;
            rightEye.tearMesh.position.y = -0.22 - ((elapsed * 1.4 + 0.5) % 1) * 0.12;
            // Dizzy head tilt & shake
            headGroup.rotation.y = Math.sin(elapsed * 7.5) * 0.22 * fade;
            headGroup.rotation.x = 0.18 * fade + Math.sin(elapsed * 14.0) * 0.06 * fade;
            headGroup.rotation.z = Math.sin(elapsed * 9.0) * 0.14 * fade;
            leftEye.eyeSocket.scale.y = 1;
            rightEye.eyeSocket.scale.y = 1;

            // Throbbing red bump on top of head
            bonkBump.visible = true;
            const throb = (0.85 + Math.sin(elapsed * 14.0) * 0.18) * fade;
            bonkBump.scale.set(throb, throb * 1.15, throb);

            // Orbiting dizzy cartoon birds & stars
            dizzyOrbitGroup.visible = true;
            dizzyOrbitGroup.rotation.y += dt * 3.1;
            dizzyOrbitGroup.rotation.z = Math.sin(elapsed * 3.2) * 0.14;
            const birdScale = Math.max(0.01, fade);
            dizzyOrbitGroup.scale.set(birdScale, birdScale, birdScale);
            for (const pair of birdWingPairs) {
              const flap = Math.sin(elapsed * 19.0 + pair.phase) * 0.68;
              pair.left.rotation.z = flap;
              pair.right.rotation.z = -flap;
              pair.pivot.position.y = Math.sin(elapsed * 6.5 + pair.phase) * 0.08;
            }

            if (eyeStatus && lastEyeText !== "Aduh! Pusing...") {
              lastEyeText = "Aduh! Pusing...";
              eyeStatus.textContent = lastEyeText;
              eyeStatus.classList.remove("text-emerald-400");
              eyeStatus.classList.add("text-amber-400");
            }
          } else {
            leftEye.browMesh.rotation.z = 0;
            rightEye.browMesh.rotation.z = 0;
            leftEye.browMesh.position.y = 0;
            rightEye.browMesh.position.y = 0;
            bonkBump.visible = false;
            dizzyOrbitGroup.visible = false;

            headGroup.rotation.y = curEyeX * 0.34 * frontFactor;
            headGroup.rotation.x = -curEyeY * 0.22 * frontFactor;
            headGroup.rotation.z = 0;

            blinkTimer -= dt;
            if (blinkTimer <= 0) {
              blinkProgress += dt * 9.5;
              const scaleY = Math.max(0.08, Math.abs(Math.cos(blinkProgress * Math.PI)));
              leftEye.eyeSocket.scale.y = scaleY;
              rightEye.eyeSocket.scale.y = scaleY;
              if (blinkProgress >= 1) {
                blinkProgress = 0;
                blinkTimer = 2.8 + Math.random() * 2.6;
                leftEye.eyeSocket.scale.y = 1;
                rightEye.eyeSocket.scale.y = 1;
              }
            }

            if (eyeStatus && lastEyeText !== "Ikut Arah Kursor") {
              lastEyeText = "Ikut Arah Kursor";
              eyeStatus.textContent = lastEyeText;
              eyeStatus.classList.remove("text-amber-400");
              eyeStatus.classList.add("text-emerald-400");
            }
          }

          renderer.render(scene, camera);
        }

        clownRafId = requestAnimationFrame(animate);
      }


  window.initClown3D = initClown3D;
})();
