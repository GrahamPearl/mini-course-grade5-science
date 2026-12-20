(() => {
  const viewport = document.getElementById("viewport");
  const stage = document.getElementById("stage");
  const hotspotsEl = document.getElementById("hotspots");
  const inspTag = document.getElementById("insp-tag");
  const inspTitle = document.getElementById("insp-title");
  const inspDesc = document.getElementById("insp-desc");
  const zoomReadout = document.getElementById("zoom-readout");
  const soilSelect = document.getElementById("soil-select");
  const pillsEl = document.getElementById("process-pills");

  const SCENE_W = 1800;
  const SCENE_H = 1000;

  let scale = 0.72;
  let tx = 0;
  let ty = 0;
  let targetScale = scale, targetTx = tx, targetTy = ty;

  const processes = ["Movement", "Nutrition", "Growth", "Reproduction", "Excretion", "Sensitivity", "Respiration"];
  processes.forEach((p) => {
    const s = document.createElement("span");
    s.className = "pill";
    s.textContent = p;
    pillsEl.appendChild(s);
  });

  function fitOverview() {
    const vw = viewport.clientWidth;
    const vh = viewport.clientHeight;
    targetScale = Math.min(vw / SCENE_W, vh / SCENE_H) * 0.96;
    targetTx = (vw - SCENE_W * targetScale) * 0.5;
    targetTy = (vh - SCENE_H * targetScale) * 0.5;
  }

  function focusPoint(x, y, z) {
    const vw = viewport.clientWidth;
    const vh = viewport.clientHeight;
    targetScale = Math.max(0.45, Math.min(3.2, z));
    targetTx = vw * 0.5 - x * targetScale;
    targetTy = vh * 0.5 - y * targetScale;
  }

  // Render Explorable Hotspots
  window.PlantHotspots.forEach((h) => {
    const btn = document.createElement("button");
    btn.className = "hotspot";
    btn.style.left = `${h.x}px`;
    btn.style.top = `${h.y}px`;
    btn.textContent = String(h.id);
    btn.title = h.title;
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      document.querySelectorAll(".hotspot").forEach((el) => el.classList.remove("active"));
      btn.classList.add("active");
      inspTag.textContent = `${h.tag} • ${h.process}`;
      inspTitle.textContent = h.title;
      inspDesc.textContent = h.desc;
      focusPoint(h.x, h.y, h.zoom);
    });
    hotspotsEl.appendChild(btn);
  });

  // Pan & Zoom
  let dragging = false, lx = 0, ly = 0;
  viewport.addEventListener("pointerdown", (e) => {
    dragging = true; lx = e.clientX; ly = e.clientY;
  });
  window.addEventListener("pointerup", () => { dragging = false; });
  window.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    targetTx += e.clientX - lx;
    targetTy += e.clientY - ly;
    lx = e.clientX; ly = e.clientY;
  });
  viewport.addEventListener("wheel", (e) => {
    e.preventDefault();
    const rect = viewport.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;
    const factor = e.deltaY < 0 ? 1.15 : 0.87;
    const nextScale = Math.max(0.45, Math.min(3.5, targetScale * factor));
    const ratio = nextScale / targetScale;
    targetTx = mx - (mx - targetTx) * ratio;
    targetTy = my - (my - targetTy) * ratio;
    targetScale = nextScale;
  }, { passive: false });

  // Toolbar controls
  document.getElementById("btn-reset").addEventListener("click", fitOverview);
  document.getElementById("btn-maize").addEventListener("click", () => focusPoint(300, 490, 1.45));
  document.getElementById("btn-protea").addEventListener("click", () => focusPoint(900, 480, 1.45));
  document.getElementById("btn-aloe").addEventListener("click", () => focusPoint(1500, 490, 1.45));
  document.getElementById("btn-zoom-in").addEventListener("click", () => {
    const cx = viewport.clientWidth * 0.5, cy = viewport.clientHeight * 0.5;
    const ns = Math.min(3.5, targetScale * 1.25);
    const r = ns / targetScale;
    targetTx = cx - (cx - targetTx) * r;
    targetTy = cy - (cy - targetTy) * r;
    targetScale = ns;
  });
  document.getElementById("btn-zoom-out").addEventListener("click", () => {
    const cx = viewport.clientWidth * 0.5, cy = viewport.clientHeight * 0.5;
    const ns = Math.max(0.45, targetScale * 0.8);
    const r = ns / targetScale;
    targetTx = cx - (cx - targetTx) * r;
    targetTy = cy - (cy - targetTy) * r;
    targetScale = ns;
  });

  // Soil color tint overlay hint
  soilSelect.addEventListener("change", () => {
    const v = soilSelect.value;
    if (v === "loam") {
      inspTag.textContent = "Soil Preset • Loam";
      inspTitle.textContent = "Balanced Loam Soil";
      inspDesc.textContent = "Holds enough moisture for Maize roots while still draining excess water and allowing air to reach the roots.";
    } else if (v === "sandy") {
      inspTag.textContent = "Soil Preset • Sandy";
      inspTitle.textContent = "Fast-Draining Sandy Soil";
      inspDesc.textContent = "Water drains quickly through large spaces. Ideal for Fynbos Proteas and Karoo Aloes that dislike soggy roots.";
    } else {
      inspTag.textContent = "Soil Preset • Clay";
      inspTitle.textContent = "Dense Clay Soil";
      inspDesc.textContent = "Tiny tightly-packed particles hold water for a long time, which can waterlog roots if over-watered.";
    }
  });

  window.addEventListener("resize", fitOverview);
  fitOverview();
  scale = targetScale; tx = targetTx; ty = targetTy;

  function loop() {
    requestAnimationFrame(loop);
    scale += (targetScale - scale) * 0.14;
    tx += (targetTx - tx) * 0.14;
    ty += (targetTy - ty) * 0.14;
    stage.style.transform = `translate(${tx}px, ${ty}px) scale(${scale})`;
    zoomReadout.textContent = `${Math.round(scale * 100)}%`;
  }
  loop();
})();
