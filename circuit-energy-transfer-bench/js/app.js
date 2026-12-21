(() => {
  const terminalsLayer = document.getElementById("terminals-layer");
  const wiresLayer = document.getElementById("wires-layer");
  const switchObj = document.getElementById("switch-obj");
  const switchBlade = document.getElementById("switch-blade");
  const switchHandle = document.getElementById("switch-handle");
  const bulbGlow = document.getElementById("bulb-glow");
  const bulbFilament = document.getElementById("bulb-filament");
  const buzzerCore = document.getElementById("buzzer-core");
  const placedMatLabel = document.getElementById("placed-material-label");
  const circuitStatus = document.getElementById("circuit-status");
  const energyReadout = document.getElementById("energy-readout");
  const missionBanner = document.getElementById("mission-banner");

  const TERMINALS = [
    { id: "bat_neg", x: 96, y: 230, label: "−" },
    { id: "bat_pos", x: 274, y: 230, label: "+" },
    { id: "sw_a", x: 415, y: 396, label: "S1" },
    { id: "sw_b", x: 525, y: 396, label: "S2" },
    { id: "gap_a", x: 405, y: 155, label: "G1" },
    { id: "gap_b", x: 535, y: 155, label: "G2" },
    { id: "bulb_a", x: 675, y: 222, label: "B1" },
    { id: "bulb_b", x: 795, y: 222, label: "B2" },
    { id: "buz_a", x: 675, y: 372, label: "Z1" },
    { id: "buz_b", x: 795, y: 372, label: "Z2" }
  ];

  const MATERIALS = {
    iron: { name: "Iron Nail", conductive: true },
    copper: { name: "Copper Coin", conductive: true },
    foil: { name: "Aluminium Foil", conductive: true },
    wood: { name: "Wood Stick", conductive: false },
    plastic: { name: "Plastic Straw", conductive: false },
    rubber: { name: "Rubber Eraser", conductive: false }
  };

  let mission = "bulb";
  let switchClosed = false;
  let placedMaterial = null;
  let selectedTerm = null;
  let wires = []; // array of [idA, idB]

  // Build Glossary
  const glossaryList = document.getElementById("glossary-list");
  const glossarySearch = document.getElementById("glossary-search");
  function renderGlossary(filter = "") {
    const q = filter.trim().toLowerCase();
    glossaryList.innerHTML = "";
    window.ScienceGlossary.filter(
      (g) => !q || g.word.toLowerCase().includes(q) || g.af.toLowerCase().includes(q) || g.def.toLowerCase().includes(q)
    ).forEach((g) => {
      const card = document.createElement("div");
      card.className = "g-card";
      card.innerHTML = `
        <div class="g-head"><span class="g-word">${g.word}</span><span class="g-af">${g.af}</span></div>
        <div class="g-pron">Pronounced: [${g.pron}]</div>
        <div class="g-def">${g.def}</div>
      `;
      glossaryList.appendChild(card);
    });
  }
  glossarySearch.addEventListener("input", (e) => renderGlossary(e.target.value));
  renderGlossary();

  // Render Brass Terminals
  const svgNS = "http://www.w3.org/2000/svg";
  TERMINALS.forEach((t) => {
    const c = document.createElementNS(svgNS, "circle");
    c.setAttribute("cx", t.x);
    c.setAttribute("cy", t.y);
    c.setAttribute("r", 11);
    c.setAttribute("fill", "#f59e0b");
    c.setAttribute("stroke", "#fef3c7");
    c.setAttribute("stroke-width", "2.5");
    c.classList.add("terminal");
    c.dataset.id = t.id;
    c.addEventListener("click", () => handleTerminalClick(t.id));
    terminalsLayer.appendChild(c);
  });

  function getTerm(id) {
    return TERMINALS.find((t) => t.id === id);
  }

  function handleTerminalClick(id) {
    if (!selectedTerm) {
      selectedTerm = id;
    } else if (selectedTerm === id) {
      selectedTerm = null;
    } else {
      const exists = wires.some(
        ([a, b]) => (a === selectedTerm && b === id) || (a === id && b === selectedTerm)
      );
      if (!exists) wires.push([selectedTerm, id]);
      selectedTerm = null;
    }
    updateVisuals();
  }

  // BFS Connectivity Check from bat_pos to bat_neg
  function buildGraph() {
    const adj = {};
    TERMINALS.forEach((t) => { adj[t.id] = []; });
    const addEdge = (u, v) => { adj[u].push(v); adj[v].push(u); };
    wires.forEach(([a, b]) => addEdge(a, b));
    if (switchClosed) addEdge("sw_a", "sw_b");
    if (placedMaterial && MATERIALS[placedMaterial].conductive) addEdge("gap_a", "gap_b");
    return adj;
  }

  function isDevicePowered(devA, devB) {
    const adj = buildGraph();
    // Add device internal link temporarily to see if bat_pos -> dev -> bat_neg exists
    const canReach = (start, target, blockedEdge) => {
      const q = [start];
      const seen = new Set([start]);
      while (q.length) {
        const cur = q.shift();
        if (cur === target) return true;
        for (const nxt of adj[cur]) {
          if (blockedEdge && ((cur === blockedEdge[0] && nxt === blockedEdge[1]) || (cur === blockedEdge[1] && nxt === blockedEdge[0]))) continue;
          if (!seen.has(nxt)) { seen.add(nxt); q.push(nxt); }
        }
      }
      return false;
    };
    const path1 = canReach("bat_pos", devA) && canReach(devB, "bat_neg");
    const path2 = canReach("bat_pos", devB) && canReach(devA, "bat_neg");
    return path1 || path2;
  }

  function updateVisuals() {
    // Highlight selected terminal
    document.querySelectorAll(".terminal").forEach((el) => {
      el.classList.toggle("selected", el.dataset.id === selectedTerm);
    });

    // Switch position
    if (switchClosed) {
      switchBlade.setAttribute("y2", "36");
      switchHandle.setAttribute("cy", "36");
    } else {
      switchBlade.setAttribute("y2", "6");
      switchHandle.setAttribute("cy", "6");
    }

    const bulbOn = isDevicePowered("bulb_a", "bulb_b");
    const buzzerOn = isDevicePowered("buz_a", "buz_b");
    const anyOn = bulbOn || buzzerOn;

    // Draw wires
    wiresLayer.innerHTML = "";
    const colors = ["#ef4444", "#22c55e", "#38bdf8", "#facc15", "#e879f9"];
    wires.forEach(([a, b], idx) => {
      const ta = getTerm(a), tb = getTerm(b);
      const path = document.createElementNS(svgNS, "path");
      const mx = (ta.x + tb.x) * 0.5;
      const my = (ta.y + tb.y) * 0.5 + 32;
      path.setAttribute("d", `M ${ta.x} ${ta.y} Q ${mx} ${my} ${tb.x} ${tb.y}`);
      path.setAttribute("fill", "none");
      path.setAttribute("stroke", colors[idx % colors.length]);
      path.setAttribute("stroke-width", "6");
      path.setAttribute("stroke-linecap", "round");
      if (anyOn) path.classList.add("wire-flow");
      wiresLayer.appendChild(path);
    });

    // Bulb output
    bulbGlow.setAttribute("opacity", bulbOn ? "1" : "0");
    bulbFilament.setAttribute("stroke", bulbOn ? "#fef08a" : "#475569");
    bulbFilament.setAttribute("stroke-width", bulbOn ? "5" : "3");

    // Buzzer output
    buzzerCore.setAttribute("fill", buzzerOn ? "#22c55e" : "#ef4444");

    circuitStatus.innerHTML = `Circuit: <strong>${anyOn ? "Closed (Flowing)" : "Open"}</strong>`;
    if (bulbOn && buzzerOn) energyReadout.innerHTML = "Output: <strong>Light + Sound</strong>";
    else if (bulbOn) energyReadout.innerHTML = "Output: <strong>Light Energy</strong>";
    else if (buzzerOn) energyReadout.innerHTML = "Output: <strong>Sound Energy (BZZZ!)</strong>";
    else energyReadout.innerHTML = "Output: <strong>None</strong>";
  }

  switchObj.addEventListener("click", () => {
    switchClosed = !switchClosed;
    updateVisuals();
  });

  document.querySelectorAll(".mat-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".mat-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      placedMaterial = btn.dataset.mat;
      const info = MATERIALS[placedMaterial];
      placedMatLabel.textContent = info.name;
      updateVisuals();
    });
  });

  document.getElementById("btn-clear-wires").addEventListener("click", () => {
    wires = [];
    selectedTerm = null;
    updateVisuals();
  });

  document.getElementById("btn-auto-wire").addEventListener("click", () => {
    if (mission === "bulb") {
      wires = [["bat_pos", "bulb_a"], ["bulb_b", "sw_a"], ["sw_b", "bat_neg"]];
      switchClosed = true;
    } else if (mission === "buzzer") {
      wires = [["bat_pos", "buz_a"], ["buz_b", "sw_a"], ["sw_b", "bat_neg"]];
      switchClosed = true;
    } else {
      wires = [["bat_pos", "gap_a"], ["gap_b", "bulb_a"], ["bulb_b", "sw_a"], ["sw_b", "bat_neg"]];
      switchClosed = true;
    }
    updateVisuals();
  });

  document.querySelectorAll(".tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".tab").forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      mission = tab.dataset.mission;
      if (mission === "bulb") {
        missionBanner.innerHTML = "<strong>Mission 1: Light the Bulb</strong> — Click any two brass terminals to connect wires between the Battery, Knife Switch, and Light Bulb.";
      } else if (mission === "buzzer") {
        missionBanner.innerHTML = "<strong>Mission 2: Sound the Buzzer</strong> — Build a closed loop through the Buzzer and Knife Switch to produce sound energy.";
      } else {
        missionBanner.innerHTML = "<strong>Mission 3: Conductors &amp; Insulators</strong> — Wire the circuit through the Test Gap (G1–G2), then click materials below to test conductivity.";
      }
      updateVisuals();
    });
  });

  updateVisuals();
})();
