import { clamp } from "./core.js";

export function createImageStageController(img, hotspotLayer) {
  const stage = img?.parentElement;
  if (!stage || !img || !hotspotLayer) return null;

  stage.classList.add("image-stage");
  let scale = 1;
  let panX = 0;
  let panY = 0;
  let focusMode = false;
  let dragging = false;
  let dragStartX = 0;
  let dragStartY = 0;
  let originPanX = 0;
  let originPanY = 0;

  let toolbar = stage.parentElement?.querySelector(".image-stage-toolbar");
  if (!toolbar) {
    toolbar = document.createElement("div");
    toolbar.className = "image-stage-toolbar";
    toolbar.innerHTML = `
      <button type="button" class="btn-secondary stage-zoom-in" aria-label="Zoom in">+</button>
      <button type="button" class="btn-secondary stage-zoom-out" aria-label="Zoom out">-</button>
      <button type="button" class="btn-secondary stage-reset" aria-label="Reset view">100%</button>
      <button type="button" class="btn-secondary stage-focus-toggle" aria-pressed="false">Hotspot Focus</button>
    `;
    stage.insertAdjacentElement("afterend", toolbar);
  }

  const zoomLabel = toolbar.querySelector(".stage-reset");
  const focusBtn = toolbar.querySelector(".stage-focus-toggle");

  function applyTransform() {
    const maxPanX = Math.max(0, ((scale - 1) * stage.clientWidth) / 2);
    const maxPanY = Math.max(0, ((scale - 1) * stage.clientHeight) / 2);
    panX = clamp(panX, -maxPanX, maxPanX);
    panY = clamp(panY, -maxPanY, maxPanY);

    const transform = `translate(${panX}px, ${panY}px) scale(${scale})`;
    img.style.transform = transform;
    hotspotLayer.style.transform = transform;
    if (zoomLabel) zoomLabel.textContent = `${Math.round(scale * 100)}%`;
    stage.classList.toggle("is-zoomed", scale > 1.01);
  }

  function setZoom(nextScale, anchorClientX = null, anchorClientY = null) {
    const prevScale = scale;
    scale = clamp(nextScale, 1, 3.5);
    if (scale === 1) {
      panX = 0;
      panY = 0;
    } else if (anchorClientX !== null && anchorClientY !== null) {
      const rect = stage.getBoundingClientRect();
      const cx = anchorClientX - rect.left - rect.width / 2;
      const cy = anchorClientY - rect.top - rect.height / 2;
      const ratio = scale / prevScale;
      panX = cx - (cx - panX) * ratio;
      panY = cy - (cy - panY) * ratio;
    }
    applyTransform();
  }

  function focusHotspot(hs, el) {
    stage.querySelectorAll(".hotspot.is-focused").forEach((h) => h.classList.remove("is-focused"));
    if (el) el.classList.add("is-focused");
    stage.classList.add("focus-mode");
    focusMode = true;
    focusBtn?.setAttribute("aria-pressed", "true");

    scale = Math.max(scale, 1.85);
    panX = ((50 - Number(hs.xPercent || 50)) / 100) * stage.clientWidth * scale;
    panY = ((50 - Number(hs.yPercent || 50)) / 100) * stage.clientHeight * scale;
    applyTransform();
  }

  toolbar.querySelector(".stage-zoom-in")?.addEventListener("click", () => setZoom(scale + 0.35));
  toolbar.querySelector(".stage-zoom-out")?.addEventListener("click", () => setZoom(scale - 0.35));
  toolbar.querySelector(".stage-reset")?.addEventListener("click", () => setZoom(1));
  focusBtn?.addEventListener("click", () => {
    focusMode = !focusMode;
    stage.classList.toggle("focus-mode", focusMode);
    focusBtn.setAttribute("aria-pressed", String(focusMode));
    if (!focusMode) {
      stage.querySelectorAll(".hotspot.is-focused").forEach((h) => h.classList.remove("is-focused"));
    }
  });

  stage.addEventListener(
    "wheel",
    (e) => {
      e.preventDefault();
      setZoom(scale + (e.deltaY < 0 ? 0.25 : -0.25), e.clientX, e.clientY);
    },
    { passive: false }
  );

  stage.addEventListener("pointerdown", (e) => {
    if (e.target.closest(".hotspot") || scale <= 1.01) return;
    dragging = true;
    dragStartX = e.clientX;
    dragStartY = e.clientY;
    originPanX = panX;
    originPanY = panY;
    stage.setPointerCapture(e.pointerId);
  });

  stage.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    panX = originPanX + (e.clientX - dragStartX);
    panY = originPanY + (e.clientY - dragStartY);
    applyTransform();
  });

  const endDrag = () => {
    dragging = false;
  };
  stage.addEventListener("pointerup", endDrag);
  stage.addEventListener("pointercancel", endDrag);

  stage.tabIndex = 0;
  stage.addEventListener("keydown", (e) => {
    if (e.key === "+" || e.key === "=") setZoom(scale + 0.35);
    else if (e.key === "-") setZoom(scale - 0.35);
    else if (e.key === "0") setZoom(1);
    else if (e.key.toLowerCase() === "f") focusBtn?.click();
  });

  applyTransform();
  return { focusHotspot, reset: () => setZoom(1) };
}
