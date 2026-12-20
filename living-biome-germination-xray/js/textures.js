(() => {
  function makeCanvas(w, h) {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    return c;
  }

  function createSoilTexture(topColor, midColor) {
    const c = makeCanvas(256, 256);
    const ctx = c.getContext("2d");
    const grad = ctx.createLinearGradient(0, 0, 0, 256);
    grad.addColorStop(0, topColor);
    grad.addColorStop(0.45, midColor);
    grad.addColorStop(0.85, "#3f3f46");
    grad.addColorStop(1, "#27272a");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);

    for (let i = 0; i < 1200; i++) {
      ctx.fillStyle = i % 3 === 0 ? "rgba(255,255,255,0.12)" : "rgba(0,0,0,0.18)";
      ctx.fillRect(Math.random() * 256, Math.random() * 256, 2 + Math.random() * 2, 2);
    }
    const tex = new THREE.CanvasTexture(c);
    tex.anisotropy = 4;
    return tex;
  }

  function createLabelSprite(title, note) {
    const c = makeCanvas(512, 140);
    const ctx = c.getContext("2d");
    ctx.fillStyle = "rgba(15, 23, 42, 0.9)";
    ctx.beginPath();
    ctx.roundRect(12, 12, 488, 116, 20);
    ctx.fill();
    ctx.strokeStyle = "#4ade80";
    ctx.lineWidth = 4;
    ctx.stroke();

    ctx.fillStyle = "#dcfce7";
    ctx.font = "700 28px Segoe UI, sans-serif";
    ctx.fillText(title, 34, 62);

    ctx.fillStyle = "#cbd5e1";
    ctx.font = "500 20px Segoe UI, sans-serif";
    ctx.fillText(note.slice(0, 44), 34, 98);
    return new THREE.CanvasTexture(c);
  }

  window.BiomeTextures = { createSoilTexture, createLabelSprite };
})();
