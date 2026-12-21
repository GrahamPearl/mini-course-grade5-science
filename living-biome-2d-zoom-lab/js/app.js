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
  const linkedBtn = document.getElementById("btn-linked-drawer");
  const drawer = document.getElementById("linked-drawer");
  const drawerBand = document.getElementById("drawer-band");
  const drawerTitle = document.getElementById("drawer-title");
  const drawerStats = document.getElementById("drawer-stats");
  const linkedSearch = document.getElementById("linked-search");
  const linkedCards = document.getElementById("linked-cards");

  const SCENE_W = 1800;
  const SCENE_H = 1000;

  let scale = 0.72, tx = 0, ty = 0;
  let targetScale = scale, targetTx = tx, targetTy = ty;

  const processes = ["Movement", "Nutrition", "Growth", "Reproduction", "Excretion", "Sensitivity", "Respiration"];
  processes.forEach((p) => {
    const s = document.createElement("span");
    s.className = "pill";
    s.textContent = p;
    pillsEl.appendChild(s);
  });

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderLinkedDrawer(query = "", forceOpenAll = null) {
    const mod = window.SeedLinkedContent;
    if (!mod) return;
    drawerBand.textContent = `Hotspot #${mod.hotspotId} • ${mod.gradeBand}`;
    drawerTitle.textContent = mod.title;

    const q = query.trim().toLowerCase();
    const modules = Array.isArray(mod.modules) ? mod.modules : [];
    let totalTerms = 0;

    const rendered = modules
      .map((m) => {
        const glossary = Array.isArray(m.glossary) ? m.glossary : [];
        const moduleMatches =
          !q ||
          [m.strand, m.title, m.summary, m.classroomDemo, m.checkQuestion]
            .some((field) => String(field || "").toLowerCase().includes(q));

        const filteredGlossary = q && !moduleMatches
          ? glossary.filter(
              (g) =>
                String(g.word || "").toLowerCase().includes(q) ||
                String(g.pron || "").toLowerCase().includes(q) ||
                String(g.def || "").toLowerCase().includes(q)
            )
          : glossary;

        if (!moduleMatches && filteredGlossary.length === 0) return null;

        totalTerms += filteredGlossary.length;
        const isOpen = forceOpenAll !== null ? forceOpenAll : Boolean(q && filteredGlossary.length > 0);

        const rows = filteredGlossary
          .map(
            (g) => `
              <tr>
                <td class="l-word">${escapeHtml(g.word)}</td>
                <td class="l-pron">[${escapeHtml(g.pron)}]</td>
                <td>${escapeHtml(g.def)}</td>
              </tr>
            `
          )
          .join("");

        return `
          <article class="l-card">
            <div class="l-strand">${escapeHtml(m.strand)}</div>
            <h3>${escapeHtml(m.title)}</h3>
            <p>${escapeHtml(m.summary)}</p>
            <div class="l-demo"><strong>Class Demo:</strong> ${escapeHtml(m.classroomDemo)}</div>
            <div class="l-q"><strong>Check:</strong> ${escapeHtml(m.checkQuestion)}</div>
            <details class="l-glossary-details" ${isOpen ? "open" : ""}>
              <summary>Grade 3–4 Glossary (${filteredGlossary.length} words)</summary>
              <table class="l-glossary-table">
                <thead>
                  <tr>
                    <th>Word</th>
                    <th>Say</th>
                    <th>Meaning</th>
                  </tr>
                </thead>
                <tbody>${rows}</tbody>
              </table>
            </details>
          </article>
        `;
      })
      .filter(Boolean);

    drawerStats.textContent = `${rendered.length} of ${modules.length} modules • ${totalTerms} glossary terms`;
    linkedCards.innerHTML = rendered.length
      ? rendered.join("")
      : `<div class="drawer-empty">No matching topics or glossary words for "${escapeHtml(query)}".</div>`;
  }

  renderLinkedDrawer();

  linkedSearch.addEventListener("input", (e) => renderLinkedDrawer(e.target.value));
  document.getElementById("btn-expand-all").addEventListener("click", () => renderLinkedDrawer(linkedSearch.value, true));
  document.getElementById("btn-collapse-all").addEventListener("click", () => renderLinkedDrawer(linkedSearch.value, false));

  linkedBtn.addEventListener("click", () => { drawer.hidden = !drawer.hidden; });
  document.getElementById("btn-close-drawer").addEventListener("click", () => { drawer.hidden = true; });

  function fitOverview() {
    const vw = viewport.clientWidth, vh = viewport.clientHeight;
    targetScale = Math.min(vw / SCENE_W, vh / SCENE_H) * 0.96;
    targetTx = (vw - SCENE_W * targetScale) * 0.5;
    targetTy = (vh - SCENE_H * targetScale) * 0.5;
  }

  function focusPoint(x, y, z) {
    const vw = viewport.clientWidth, vh = viewport.clientHeight;
    targetScale = Math.max(0.45, Math.min(3.2, z));
    targetTx = vw * 0.5 - x * targetScale;
    targetTy = vh * 0.5 - y * targetScale;
  }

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
      linkedBtn.hidden = h.id !== 1;
      if (h.id !== 1) drawer.hidden = true;
      focusPoint(h.x, h.y, h.zoom);
    });
    hotspotsEl.appendChild(btn);
  });

  let dragging = false, lx = 0, ly = 0;
  viewport.addEventListener("pointerdown", (e) => { dragging = true; lx = e.clientX; ly = e.clientY; });
  window.addEventListener("pointerup", () => { dragging = false; });
  window.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    targetTx += e.clientX - lx; targetTy += e.clientY - ly;
    lx = e.clientX; ly = e.clientY;
  });
  viewport.addEventListener("wheel", (e) => {
    e.preventDefault();
    const rect = viewport.getBoundingClientRect();
    const mx = e.clientX - rect.left, my = e.clientY - rect.top;
    const factor = e.deltaY < 0 ? 1.15 : 0.87;
    const nextScale = Math.max(0.45, Math.min(3.5, targetScale * factor));
    const ratio = nextScale / targetScale;
    targetTx = mx - (mx - targetTx) * ratio;
    targetTy = my - (my - targetTy) * ratio;
    targetScale = nextScale;
  }, { passive: false });

  document.getElementById("btn-reset").addEventListener("click", fitOverview);
  document.getElementById("btn-maize").addEventListener("click", () => focusPoint(300, 490, 1.45));
  document.getElementById("btn-protea").addEventListener("click", () => focusPoint(900, 480, 1.45));
  document.getElementById("btn-aloe").addEventListener("click", () => focusPoint(1500, 490, 1.45));
  document.getElementById("btn-zoom-in").addEventListener("click", () => {
    const cx = viewport.clientWidth * 0.5, cy = viewport.clientHeight * 0.5;
    const ns = Math.min(3.5, targetScale * 1.25), r = ns / targetScale;
    targetTx = cx - (cx - targetTx) * r; targetTy = cy - (cy - targetTy) * r; targetScale = ns;
  });
  document.getElementById("btn-zoom-out").addEventListener("click", () => {
    const cx = viewport.clientWidth * 0.5, cy = viewport.clientHeight * 0.5;
    const ns = Math.max(0.45, targetScale * 0.8), r = ns / targetScale;
    targetTx = cx - (cx - targetTx) * r; targetTy = cy - (cy - targetTy) * r; targetScale = ns;
  });

  soilSelect.addEventListener("change", () => {
    const v = soilSelect.value;
    if (v === "loam") {
      inspTag.textContent = "Soil Preset • Loam";
      inspTitle.textContent = "Balanced Loam Soil";
      inspDesc.textContent = "Holds moisture for Maize roots while draining excess water and keeping air spaces open.";
    } else if (v === "sandy") {
      inspTag.textContent = "Soil Preset • Sandy";
      inspTitle.textContent = "Fast-Draining Sandy Soil";
      inspDesc.textContent = "Drains quickly; suits Fynbos Proteas and Karoo Aloes.";
    } else {
      inspTag.textContent = "Soil Preset • Clay";
      inspTitle.textContent = "Dense Clay Soil";
      inspDesc.textContent = "Holds water longer, which can waterlog seeds if over-watered.";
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
