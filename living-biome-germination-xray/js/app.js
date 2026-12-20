(() => {
  function boot() {
    const data = window.BiomeData;
    const texGen = window.BiomeTextures;
    const canvas = document.getElementById("scene-canvas");

    const daySlider = document.getElementById("day-slider");
    const waterSlider = document.getElementById("water-slider");
    const sunSlider = document.getElementById("sun-slider");
    const soilSelect = document.getElementById("soil-select");

    const dayVal = document.getElementById("day-val");
    const waterVal = document.getElementById("water-val");
    const sunVal = document.getElementById("sun-val");
    const inquiryTag = document.getElementById("inquiry-tag");
    const inquiryText = document.getElementById("inquiry-text");

    const tStage = document.getElementById("t-stage");
    const tRoot = document.getElementById("t-root");
    const tTrans = document.getElementById("t-trans");
    const tPoll = document.getElementById("t-poll");

    // --- Renderer ---
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0f172a);
    scene.fog = new THREE.FogExp2(0x1e293b, 0.018);

    const camera = new THREE.PerspectiveCamera(44, window.innerWidth / window.innerHeight, 0.1, 140);

    // --- Lighting ---
    const hemi = new THREE.HemisphereLight(0xe0f2fe, 0x3f6212, 0.9);
    scene.add(hemi);

    const sunLight = new THREE.DirectionalLight(0xfffbeb, 2.2);
    sunLight.position.set(12, 18, 12);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.set(1024, 1024);
    scene.add(sunLight);

    // --- Lab Bench Base ---
    const bench = new THREE.Mesh(
      new THREE.BoxGeometry(26, 0.6, 10),
      new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.75 })
    );
    bench.position.set(0, -3.5, 0);
    bench.receiveShadow = true;
    scene.add(bench);

    // --- Build 3 Biome Planters ---
    const soilMats = [];
    const planterRigs = [];
    const frameMat = new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.4, roughness: 0.4 });
    const glassMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, transparent: true, opacity: 0.22, depthWrite: false });

    function makePlanter(cfg) {
      const group = new THREE.Group();
      group.position.set(cfg.x, 0, 0);

      // Soil block (front cutaway toggles transparency for X-Ray)
      const soilInit = data.soils.loam;
      const soilMat = new THREE.MeshStandardMaterial({
        map: texGen.createSoilTexture(soilInit.colorTop, soilInit.colorMid),
        roughness: 0.92,
        transparent: true,
        opacity: 0.32
      });
      soilMats.push(soilMat);

      const soilBlock = new THREE.Mesh(new THREE.BoxGeometry(5.2, 3.2, 4.4), soilMat);
      soilBlock.position.set(0, -1.6, 0);
      group.add(soilBlock);

      // Glass chamber walls
      const glass = new THREE.Mesh(new THREE.BoxGeometry(5.32, 3.3, 4.52), glassMat);
      glass.position.set(0, -1.6, 0);
      group.add(glass);

      // Rim frame
      const rim = new THREE.Mesh(new THREE.BoxGeometry(5.5, 0.22, 4.7), frameMat);
      rim.position.set(0, 0.02, 0);
      group.add(rim);

      // Seed
      const seed = new THREE.Mesh(
        new THREE.SphereGeometry(0.28, 12, 12),
        new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.7 })
      );
      seed.position.set(0, -0.75, 0);
      group.add(seed);

      // Root system (grows downward)
      const rootGroup = new THREE.Group();
      rootGroup.position.set(0, -0.75, 0);
      const rootMat = new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.8 });
      const tapRoot = new THREE.Mesh(new THREE.ConeGeometry(0.12, 2.0, 8), rootMat);
      tapRoot.rotation.x = Math.PI;
      tapRoot.position.y = -1.0;
      rootGroup.add(tapRoot);

      for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        const hair = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.015, 1.3, 6), rootMat);
        hair.position.set(Math.cos(ang) * 0.45, -0.8 - (i % 2) * 0.35, Math.sin(ang) * 0.45);
        hair.rotation.z = Math.cos(ang) * 0.65;
        hair.rotation.x = -Math.sin(ang) * 0.65;
        rootGroup.add(hair);
      }
      group.add(rootGroup);

      // Shoot / Stem & Biome-specific Foliage
      const shootGroup = new THREE.Group();
      shootGroup.position.set(0, 0.0, 0);
      const stemColor = cfg.id === "succulent" ? 0x15803d : 0x22c55e;
      const stemMat = new THREE.MeshStandardMaterial({ color: stemColor, roughness: 0.7 });

      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.16, 2.6, 8), stemMat);
      stem.position.y = 1.3;
      shootGroup.add(stem);

      const leafGroup = new THREE.Group();
      if (cfg.id === "maize") {
        for (let i = 0; i < 4; i++) {
          const leaf = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.08, 0.32), stemMat);
          leaf.position.set(i % 2 === 0 ? 0.7 : -0.7, 0.9 + i * 0.42, 0);
          leaf.rotation.z = i % 2 === 0 ? 0.35 : -0.35;
          leafGroup.add(leaf);
        }
      } else if (cfg.id === "protea") {
        const bush = new THREE.Mesh(new THREE.DodecahedronGeometry(0.95, 1), stemMat);
        bush.position.y = 1.65;
        leafGroup.add(bush);
        const bloom = new THREE.Mesh(
          new THREE.ConeGeometry(0.55, 0.75, 10),
          new THREE.MeshStandardMaterial({ color: 0xec4899, roughness: 0.5 })
        );
        bloom.rotation.x = Math.PI;
        bloom.position.y = 2.55;
        leafGroup.add(bloom);
      } else {
        for (let i = 0; i < 7; i++) {
          const ang = (i / 7) * Math.PI * 2;
          const spike = new THREE.Mesh(new THREE.ConeGeometry(0.24, 1.85, 6), stemMat);
          spike.position.set(Math.cos(ang) * 0.42, 0.85, Math.sin(ang) * 0.42);
          spike.rotation.z = -Math.cos(ang) * 0.48;
          spike.rotation.x = Math.sin(ang) * 0.48;
          leafGroup.add(spike);
        }
      }
      shootGroup.add(leafGroup);
      group.add(shootGroup);

      // Planter nameplate
      const label = new THREE.Sprite(
        new THREE.SpriteMaterial({ map: texGen.createLabelSprite(cfg.label.split(" (")[0], cfg.label), transparent: true })
      );
      label.position.set(0, -3.75, 2.55);
      label.scale.set(4.6, 1.25, 1);
      group.add(label);

      scene.add(group);
      return { cfg, group, seed, rootGroup, shootGroup, leafGroup, stemMat };
    }

    data.planters.forEach((p) => planterRigs.push(makePlanter(p)));

    // --- Water Uptake Particles (Rising through X-Ray soil) ---
    const flowCount = 150;
    const flowGeo = new THREE.BufferGeometry();
    const flowArr = new Float32Array(flowCount * 3);
    for (let i = 0; i < flowCount; i++) {
      const pIdx = i % 3;
      const baseX = data.planters[pIdx].x;
      flowArr[i * 3] = baseX + (Math.random() - 0.5) * 1.4;
      flowArr[i * 3 + 1] = -2.8 + Math.random() * 2.8;
      flowArr[i * 3 + 2] = (Math.random() - 0.5) * 1.4;
    }
    flowGeo.setAttribute("position", new THREE.BufferAttribute(flowArr, 3));
    const flowPts = new THREE.Points(
      flowGeo,
      new THREE.PointsMaterial({ color: 0x38bdf8, size: 0.16, transparent: true, opacity: 0.85 })
    );
    scene.add(flowPts);

    // --- Pollinator Bees ---
    const bees = [];
    const beeMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.4 });
    for (let i = 0; i < 3; i++) {
      const bee = new THREE.Mesh(new THREE.SphereGeometry(0.14, 8, 8), beeMat);
      scene.add(bee);
      bees.push(bee);
    }

    // --- 7 Life Processes Overlay ---
    const lifeGroup = new THREE.Group();
    data.lifeProcesses.forEach((lp) => {
      const sp = new THREE.Sprite(
        new THREE.SpriteMaterial({ map: texGen.createLabelSprite(lp.title, lp.note), transparent: true })
      );
      sp.position.set(...lp.pos);
      sp.scale.set(4.8, 1.3, 1);
      lifeGroup.add(sp);
    });
    lifeGroup.visible = false;
    scene.add(lifeGroup);

    // --- Camera Controls ---
    const camPos = new THREE.Vector3(0, 7.5, 22);
    const camTarget = new THREE.Vector3(0, 0.2, 0);
    const desiredPos = camPos.clone();
    const desiredTarget = camTarget.clone();

    let isDragging = false, lastX = 0, lastY = 0;
    canvas.addEventListener("pointerdown", (e) => { isDragging = true; lastX = e.clientX; lastY = e.clientY; });
    window.addEventListener("pointerup", () => { isDragging = false; });
    window.addEventListener("pointermove", (e) => {
      if (!isDragging) return;
      const dx = e.clientX - lastX, dy = e.clientY - lastY;
      lastX = e.clientX; lastY = e.clientY;
      const offset = desiredPos.clone().sub(desiredTarget);
      const sph = new THREE.Spherical().setFromVector3(offset);
      sph.theta -= dx * 0.006;
      sph.phi = Math.max(0.2, Math.min(1.42, sph.phi - dy * 0.006));
      offset.setFromSpherical(sph);
      desiredPos.copy(desiredTarget).add(offset);
    });
    canvas.addEventListener("wheel", (e) => {
      const dir = desiredPos.clone().sub(desiredTarget);
      dir.setLength(Math.max(8, Math.min(36, dir.length() + e.deltaY * 0.02)));
      desiredPos.copy(desiredTarget).add(dir);
    }, { passive: true });

    // --- Sync State ---
    let autoGrow = false;
    let xrayOn = true;

    function syncSim() {
      const day = Number(daySlider.value);
      const water = Number(waterSlider.value) / 100;
      const sun = Number(sunSlider.value) / 100;
      const soilKey = soilSelect.value;
      const soil = data.soils[soilKey];

      dayVal.textContent = `Day ${day}`;
      waterVal.textContent = `${Math.round(water * 100)}%`;
      sunVal.textContent = `${Math.round(sun * 100)}%`;

      sunLight.intensity = 0.7 + sun * 2.0;

      const rootProgress = Math.min(1, Math.max(0.08, day / 18));
      const shootProgress = Math.min(1, Math.max(0.05, (day - 2) / 22));
      const leafProgress = Math.min(1, Math.max(0.01, (day - 6) / 16));

      planterRigs.forEach((r) => {
        const moistureFit = Math.max(0.25, 1 - Math.abs(water * soil.retention - r.cfg.waterNeed));
        const vigour = moistureFit * (0.45 + sun * 0.55);
        r.rootGroup.scale.set(0.4 + rootProgress * 0.7, 0.25 + rootProgress * 0.9, 0.4 + rootProgress * 0.7);
        r.shootGroup.scale.set(0.35 + shootProgress * 0.65, Math.max(0.05, shootProgress * vigour * 1.15), 0.35 + shootProgress * 0.65);
        r.leafGroup.scale.setScalar(leafProgress);
        r.leafGroup.visible = day > 5;
        r.stemMat.color.setHex(moistureFit < 0.55 ? 0xca8a04 : (r.cfg.id === "succulent" ? 0x15803d : 0x22c55e));
      });

      tStage.textContent = day < 4 ? "Seed" : day < 9 ? "Germinating" : day < 18 ? "Seedling" : "Flowering";
      tRoot.textContent = water < 0.2 ? "Dry Stress" : water * soil.retention > 1.0 ? "Waterlogged" : "Strong";
      tTrans.textContent = sun < 0.35 ? "Low" : sun < 0.7 ? "Steady" : "High";
      tPoll.textContent = day >= 16 ? "Active" : "Waiting";
    }

    soilSelect.addEventListener("change", () => {
      const s = data.soils[soilSelect.value];
      const nextTex = texGen.createSoilTexture(s.colorTop, s.colorMid);
      soilMats.forEach((m) => { m.map = nextTex; m.needsUpdate = true; });
      syncSim();
    });
    [daySlider, waterSlider, sunSlider].forEach((el) => el.addEventListener("input", syncSim));

    document.getElementById("toggle-xray").addEventListener("click", (e) => {
      xrayOn = !xrayOn;
      soilMats.forEach((m) => { m.opacity = xrayOn ? 0.32 : 0.96; });
      e.currentTarget.classList.toggle("active", xrayOn);
    });
    document.getElementById("toggle-flow").addEventListener("click", (e) => {
      flowPts.visible = !flowPts.visible;
      e.currentTarget.classList.toggle("active", flowPts.visible);
    });
    document.getElementById("toggle-life").addEventListener("click", (e) => {
      lifeGroup.visible = !lifeGroup.visible;
      e.currentTarget.classList.toggle("active", lifeGroup.visible);
    });
    document.getElementById("toggle-play").addEventListener("click", (e) => {
      autoGrow = !autoGrow;
      e.currentTarget.classList.toggle("active", autoGrow);
      e.currentTarget.textContent = autoGrow ? "⏸ Pause" : "▶ Auto-Grow";
    });

    document.querySelectorAll(".stage-grid button").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".stage-grid button").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const focus = btn.dataset.focus;
        if (focus === "all") {
          desiredPos.set(0, 7.5, 22);
          desiredTarget.set(0, 0.2, 0);
          inquiryTag.textContent = "Predict • Observe • Explain";
          inquiryText.textContent = "Compare all three South African biomes side by side across loam, sandy, and clay soils.";
        } else {
          const p = data.planters.find((item) => item.id === focus);
          if (p) {
            desiredPos.set(...p.camera.pos);
            desiredTarget.set(...p.camera.target);
            inquiryTag.textContent = p.label;
            inquiryText.textContent = p.prompt;
          }
        }
      });
    });

    window.addEventListener("resize", () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    });

    syncSim();
    let growTimer = 0;
    let lastTime = performance.now();

    function animate(now) {
      requestAnimationFrame(animate);
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const t = now * 0.001;

      if (autoGrow) {
        growTimer += dt;
        if (growTimer > 0.35) {
          growTimer = 0;
          const next = (Number(daySlider.value) + 1) % 29;
          daySlider.value = String(next);
          syncSim();
        }
      }

      // Rising water-uptake particles
      const arr = flowGeo.attributes.position.array;
      const speed = 0.6 + (Number(waterSlider.value) / 100) * 1.4;
      for (let i = 0; i < flowCount; i++) {
        arr[i * 3 + 1] += dt * speed;
        if (arr[i * 3 + 1] > 0.2) arr[i * 3 + 1] = -2.9;
      }
      flowGeo.attributes.position.needsUpdate = true;

      // Pollinators orbiting flowering planters
      const day = Number(daySlider.value);
      bees.forEach((bee, idx) => {
        bee.visible = day >= 14;
        const centerX = data.planters[idx].x;
        bee.position.set(
          centerX + Math.cos(t * 2.2 + idx) * 1.5,
          2.6 + Math.sin(t * 3.5 + idx) * 0.35,
          Math.sin(t * 2.2 + idx) * 1.5
        );
      });

      camPos.lerp(desiredPos, 0.08);
      camTarget.lerp(desiredTarget, 0.08);
      camera.position.copy(camPos);
      camera.lookAt(camTarget);

      renderer.render(scene, camera);
    }
    requestAnimationFrame(animate);
  }

  if (window.THREE) boot();
  else window.addEventListener("three-ready", boot, { once: true });
})();
