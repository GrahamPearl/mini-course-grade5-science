/**
 * app.js - Grade 5 Natural Sciences Explorer: 3-in-1 Simulator Core
 * Supports Sim 1 (Food Chains), Sim 2 (Materials Rig), and Sim 3 (Electric Circuits)
 * Fully offline-compatible for South African classroom LANs
 */

// Global State
const state = {
    currentScreen: "login", // login, hub, sim
    currentSimId: "", // sim_1_kruger_food_chain, sim_2_metals_non_metals, sim_3_electric_circuits
    topicTree: null,
    simData: null,
    currentTaskId: null,
    currentTaskIndex: 0,
    userSlots: [], // Slots used by Sim 1 and Sim 3
    binSelections: {}, // Used by Sim 2 { binId: [itemIds] }
    activeToolId: null, // Used by Sim 2
    activeTestItemId: null, // Used by Sim 2
    attempts: {},
    taskStartTime: null,
    score: 0,
    currentLearner: { id: "", name: "", class: "", studentNumber: "" }
};

// DOM Element Bindings
const elements = {
    screenLogin: document.getElementById("login-screen"),
    screenHub: document.getElementById("hub-screen"),
    screenSim: document.getElementById("sim-screen"),
    loginForm: document.getElementById("login-form"),
    inputName: document.getElementById("student-name"),
    selectClass: document.getElementById("student-class"),
    inputNumber: document.getElementById("student-number"),
    hubUserName: document.getElementById("hub-user-name"),
    hubUserClass: document.getElementById("hub-user-class"),
    welcomeName: document.getElementById("welcome-name"),
    btnLogout: document.getElementById("btn-logout"),
    btnBackHub: document.getElementById("btn-back-hub"),
    headerSimTitle: document.getElementById("header-sim-title"),
    headerSimStrand: document.getElementById("header-sim-strand"),
    learnerName: document.getElementById("learner-name"),
    learnerClass: document.getElementById("learner-class"),
    progressFill: document.getElementById("progress-fill"),
    progressText: document.getElementById("progress-text"),
    taskTitle: document.getElementById("task-title"),
    taskPrompt: document.getElementById("task-prompt"),
    taskProgress: document.getElementById("task-progress"),
    hintBtn: document.getElementById("hint-btn"),
    resetBtn: document.getElementById("reset-btn"),
    checkBtn: document.getElementById("check-btn"),
    nextBtn: document.getElementById("next-btn"),
    slotsContainer: document.getElementById("slots-container"),
    sim2TestRig: document.getElementById("sim2-test-rig"),
    sim2Bins: document.getElementById("sim2-bins"),
    activeTestZone: document.getElementById("active-test-zone"),
    testedItemDisplay: document.getElementById("tested-item-display"),
    organismPool: document.getElementById("organism-pool"),
    poolSectionTitle: document.getElementById("pool-section-title"),
    feedbackOverlay: document.getElementById("feedback-overlay"),
    feedbackTitle: document.getElementById("feedback-title"),
    feedbackMessage: document.getElementById("feedback-message"),
    feedbackBadge: document.getElementById("feedback-badge"),
    closeFeedback: document.getElementById("close-feedback"),
    sidebarSim1Controls: document.getElementById("sidebar-sim1-controls"),
    sidebarCapsSummary: document.getElementById("sidebar-caps-summary"),
    capsSummaryTitle: document.getElementById("caps-summary-title"),
    capsNotesContent: document.getElementById("caps-notes-content"),
    sidebarGraphSection: document.getElementById("sidebar-graph-section"),
    graphTitle: document.getElementById("graph-title"),
    energyGraphCanvas: document.getElementById("energy-graph"),
    infoCard: document.getElementById("info-card"),
    infoImage: document.getElementById("info-image"),
    infoName: document.getElementById("info-name"),
    infoSciName: document.getElementById("info-sci-name"),
    infoRole: document.getElementById("info-role"),
    infoDesc: document.getElementById("info-desc"),
    infoFact: document.getElementById("info-fact"),
    infoClose: document.getElementById("info-close"),
    sunlightSlider: document.getElementById("slider-sunlight"),
    sunlightVal: document.getElementById("val-sunlight"),
    rainfallSlider: document.getElementById("slider-rainfall"),
    rainfallVal: document.getElementById("val-rainfall"),
    herbivoreSlider: document.getElementById("slider-herbivore"),
    herbivoreVal: document.getElementById("val-herbivore")
};

/**
 * Initialize Application
 */
document.addEventListener("DOMContentLoaded", async () => {
    setupEventListeners();
    await loadTopicTree();
    checkSession();
});

async function loadTopicTree() {
    try {
        const treeRes = await fetch("topic_tree.json");
        state.topicTree = await treeRes.json();
    } catch (err) {
        console.error("Error loading topic tree:", err);
    }
}

function checkSession() {
    const session = sessionStorage.getItem("current_learner");
    if (session) {
        state.currentLearner = JSON.parse(session);
        showScreen("hub");
    } else {
        showScreen("login");
    }
}

/**
 * Setup Event Listeners
 */
function setupEventListeners() {
    if (elements.loginForm) {
        elements.loginForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const name = elements.inputName.value.trim();
            const cls = elements.selectClass.value;
            const num = elements.inputNumber.value.trim();

            if (name && cls) {
                state.currentLearner = {
                    id: `student_${Date.now()}`,
                    name: name,
                    class: cls,
                    studentNumber: num
                };
                sessionStorage.setItem("current_learner", JSON.stringify(state.currentLearner));
                showScreen("hub");
            }
        });
    }

    document.querySelectorAll(".launch-sim-btn").forEach(btn => {
        btn.addEventListener("click", async () => {
            const simId = btn.getAttribute("data-sim-id");
            await launchSimulation(simId);
        });
    });

    if (elements.btnLogout) {
        elements.btnLogout.addEventListener("click", () => {
            sessionStorage.removeItem("current_learner");
            state.currentLearner = { id: "", name: "", class: "", studentNumber: "" };
            if (elements.loginForm) elements.loginForm.reset();
            showScreen("login");
        });
    }

    if (elements.btnBackHub) {
        elements.btnBackHub.addEventListener("click", () => showScreen("hub"));
    }

    const addClick = (el, handler) => { if (el) el.addEventListener("click", handler); };
    addClick(elements.hintBtn, showHint);
    addClick(elements.resetBtn, resetCurrentTask);
    addClick(elements.checkBtn, validateTask);
    addClick(elements.nextBtn, loadNextTask);
    addClick(elements.closeFeedback, hideFeedback);
    addClick(elements.infoClose, () => {
        if (elements.infoCard) elements.infoCard.classList.add("hidden");
    });

    // Sim 1 Sliders
    const setupSlider = (slider, valEl) => {
        if (slider) {
            slider.addEventListener("input", (e) => {
                if (valEl) valEl.textContent = `${e.target.value}%`;
                if (state.currentSimId === "sim_1_kruger_food_chain") updateEnergyFlowVisualization();
            });
        }
    };
    setupSlider(elements.sunlightSlider, elements.sunlightVal);
    setupSlider(elements.rainfallSlider, elements.rainfallVal);
    setupSlider(elements.herbivoreSlider, elements.herbivoreVal);

    // Sim 2 Tool Interactions
    document.querySelectorAll(".apparatus-box").forEach(box => {
        box.addEventListener("click", () => {
            document.querySelectorAll(".apparatus-box").forEach(b => b.classList.remove("active-tool"));
            box.classList.add("active-tool");
            state.activeToolId = box.id;
            triggerSim2Test();
        });
    });

    // Drag-over for Sim 2 Testing Zone
    if (elements.activeTestZone) {
        elements.activeTestZone.addEventListener("dragover", (e) => e.preventDefault());
        elements.activeTestZone.addEventListener("drop", (e) => {
            e.preventDefault();
            const itemId = e.dataTransfer.getData("text/plain");
            setActiveSim2TestItem(itemId);
        });
    }
}

/**
 * Screen Navigation
 */
function showScreen(screen) {
    state.currentScreen = screen;
    elements.screenLogin.classList.add("hidden");
    elements.screenHub.classList.add("hidden");
    elements.screenSim.classList.add("hidden");

    if (screen === "login") {
        elements.screenLogin.classList.remove("hidden");
    } else if (screen === "hub") {
        elements.hubUserName.textContent = state.currentLearner.name;
        elements.hubUserClass.textContent = state.currentLearner.class;
        elements.welcomeName.textContent = state.currentLearner.name.split(" ")[0];
        elements.screenHub.classList.remove("hidden");
    } else if (screen === "sim") {
        elements.screenSim.classList.remove("hidden");
    }
}

/**
 * Launch Specific Simulation
 */
async function launchSimulation(simId) {
    state.currentSimId = simId;
    let dataUrl = "";

    if (simId === "sim_1_kruger_food_chain") {
        dataUrl = "kruger_savanna_data.json";
        elements.headerSimTitle.textContent = "Kruger Savanna Food Chain Builder";
        elements.headerSimStrand.textContent = "Strand 1: Life and Living • CAPS Grade 5";
        elements.poolSectionTitle.textContent = "Available Savanna Organisms (Drag into Slots or Click to Study)";
        elements.slotsContainer.classList.remove("hidden");
        elements.sim2TestRig.classList.add("hidden");
        elements.sidebarSim1Controls.classList.remove("hidden");
        elements.sidebarCapsSummary.classList.add("hidden");
        elements.sidebarGraphSection.classList.remove("hidden");
        elements.graphTitle.textContent = "Energy Transfer Graph (10% Ecological Rule)";
    } else if (simId === "sim_2_metals_non_metals") {
        dataUrl = "matter_materials_data.json";
        elements.headerSimTitle.textContent = "Metals & Non-Metals Testing Rig";
        elements.headerSimStrand.textContent = "Strand 2: Matter and Materials • CAPS Grade 5";
        elements.poolSectionTitle.textContent = "South African Material Samples (Drag to Apparatus or Bins)";
        elements.slotsContainer.classList.add("hidden");
        elements.sim2TestRig.classList.remove("hidden");
        elements.sidebarSim1Controls.classList.add("hidden");
        elements.sidebarCapsSummary.classList.remove("hidden");
        elements.capsSummaryTitle.textContent = "South African Material Science Laboratory";
        elements.capsNotesContent.innerHTML = `
            <p><strong>CAPS Guide:</strong> Metals are malleable, shiny, and conduct electricity and heat. Non-metals are brittle, dull, and act as insulators.</p>
            <p style="margin-top:8px;"><strong>Testing Steps:</strong> Drag a sample into the testing zone, click a tool above to analyze its properties, then drag into the task sorting bins below.</p>
        `;
        elements.sidebarGraphSection.classList.add("hidden");
    } else if (simId === "sim_3_electric_circuits") {
        dataUrl = "energy_change_data.json";
        elements.headerSimTitle.textContent = "Simple Circuits & Conductors Laboratory";
        elements.headerSimStrand.textContent = "Strand 3: Energy and Change • CAPS Grade 5";
        elements.poolSectionTitle.textContent = "Circuit Components & Test Items (Drag into Loop Slots)";
        elements.slotsContainer.classList.remove("hidden");
        elements.sim2TestRig.classList.add("hidden");
        elements.sidebarSim1Controls.classList.add("hidden");
        elements.sidebarCapsSummary.classList.remove("hidden");
        elements.capsSummaryTitle.textContent = "CAPS Circuit Principles";
        elements.capsNotesContent.innerHTML = `
            <p><strong>Stored Energy:</strong> Cells convert stored chemical energy into electrical current.</p>
            <p style="margin-top:6px;"><strong>Complete Loop:</strong> Electricity must flow continuously from the positive terminal, through conductors, to the device and back to the cell.</p>
        `;
        elements.sidebarGraphSection.classList.remove("hidden");
        elements.graphTitle.textContent = "Electrical Energy Transfer (Current Flow)";
    }

    try {
        const res = await fetch(dataUrl);
        state.simData = await res.json();

        elements.learnerName.textContent = state.currentLearner.name;
        elements.learnerClass.textContent = state.currentLearner.class;
        state.currentTaskIndex = 0;
        state.score = 0;
        state.attempts = {};

        showScreen("sim");
        loadTask(state.simData.tasks[state.currentTaskIndex]);
    } catch (err) {
        console.error("Failed to load sim data file:", dataUrl, err);
        alert("Error loading simulation database. Please ensure file exists on local LAN.");
    }
}

/**
 * Load Active Task
 */
function loadTask(task) {
    state.currentTaskId = task.task_id;
    state.taskStartTime = Date.now();
    if (!state.attempts[task.task_id]) state.attempts[task.task_id] = 0;

    elements.taskTitle.textContent = task.title;
    elements.taskPrompt.textContent = task.prompt_text;
    elements.taskProgress.textContent = `Task ${state.currentTaskIndex + 1} of ${state.simData.tasks.length}`;

    elements.nextBtn.classList.add("hidden");
    elements.checkBtn.disabled = false;

    updateProgressUI();

    if (state.currentSimId === "sim_1_kruger_food_chain" || state.currentSimId === "sim_3_electric_circuits") {
        state.userSlots = Array(task.slots_required).fill(null);
        renderSlots(task);
    } else if (state.currentSimId === "sim_2_metals_non_metals") {
        state.binSelections = {};
        task.bins.forEach(bin => { state.binSelections[bin.id] = []; });
        state.activeToolId = null;
        state.activeTestItemId = null;
        if (elements.testedItemDisplay) elements.testedItemDisplay.innerHTML = "";
        document.querySelectorAll(".apparatus-box").forEach(b => b.classList.remove("active-tool"));
        renderSim2Bins(task);
    }

    renderItemPool();
    if (state.currentSimId === "sim_1_kruger_food_chain" || state.currentSimId === "sim_3_electric_circuits") {
        updateEnergyFlowVisualization();
    }
}

/**
 * Render Target Slots (Sim 1 & Sim 3)
 */
function renderSlots(task) {
    elements.slotsContainer.innerHTML = "";
    task.slot_labels.forEach((label, index) => {
        const slotEl = document.createElement("div");
        slotEl.className = "slot-box";

        const labelEl = document.createElement("div");
        labelEl.className = "slot-label";
        labelEl.textContent = label;

        const dropArea = document.createElement("div");
        dropArea.className = "slot-dropzone";
        dropArea.innerHTML = `<span class="placeholder-text">Drop ${label}</span>`;

        dropArea.addEventListener("click", () => handleSlotClick(index));
        dropArea.addEventListener("dragover", (e) => e.preventDefault());
        dropArea.addEventListener("drop", (e) => {
            e.preventDefault();
            const itemId = e.dataTransfer.getData("text/plain");
            placeItemInSlot(itemId, index);
        });

        slotEl.appendChild(labelEl);
        slotEl.appendChild(dropArea);
        elements.slotsContainer.appendChild(slotEl);

        if (index < task.slots_required - 1) {
            const arrow = document.createElement("div");
            arrow.className = "slot-arrow";
            arrow.innerHTML = "➔";
            elements.slotsContainer.appendChild(arrow);
        }
    });
}

/**
 * Render Sim 2 Target Bins
 */
function renderSim2Bins(task) {
    elements.sim2Bins.innerHTML = "";
    task.bins.forEach(bin => {
        const binEl = document.createElement("div");
        binEl.className = "sorting-bin";
        binEl.dataset.binId = bin.id;

        const header = document.createElement("div");
        header.className = "bin-header";
        header.textContent = bin.label;

        const itemsArea = document.createElement("div");
        itemsArea.className = "bin-items";
        itemsArea.id = `bin-items-${bin.id}`;
        itemsArea.innerHTML = `<span class="bin-placeholder">Drop items here</span>`;

        binEl.appendChild(header);
        binEl.appendChild(itemsArea);

        binEl.addEventListener("dragover", (e) => e.preventDefault());
        binEl.addEventListener("drop", (e) => {
            e.preventDefault();
            const itemId = e.dataTransfer.getData("text/plain");
            placeItemInBin(itemId, bin.id);
        });

        elements.sim2Bins.appendChild(binEl);
    });
}

/**
 * Render Source Pool
 */
function renderItemPool() {
    elements.organismPool.innerHTML = "";
    if (!state.simData) return;

    const items = state.simData.organisms || state.simData.materials || state.simData.components;

    items.forEach(item => {
        let isPlaced = false;

        if (state.currentSimId === "sim_1_kruger_food_chain" || state.currentSimId === "sim_3_electric_circuits") {
            isPlaced = state.userSlots.some(s => s && s.id === item.id);
        } else if (state.currentSimId === "sim_2_metals_non_metals") {
            isPlaced = Object.values(state.binSelections).some(arr => arr.includes(item.id)) || (state.activeTestItemId === item.id);
        }

        const card = document.createElement("div");
        card.className = `organism-card ${isPlaced ? "disabled" : ""}`;
        card.draggable = !isPlaced;

        card.innerHTML = `
            <img src="${item.image_url}" alt="${item.name}" onerror="this.src='data:image/svg+xml;utf8,<svg xmlns=\\'http://www.w3.org/2000/svg\\' width=\\'80\\' height=\\'60\\'><rect width=\\'100%\\' height=\\'100%\\' fill=\\'%23ccc\\'/><text x=\\'50%\\' y=\\'55%\\' dominant-baseline=\\'middle\\' text-anchor=\\'middle\\' fill=\\'%23666\\'>${item.name}</text></svg>';">
            <div class="card-name">${item.name}</div>
            <div class="card-badge">${item.caps_category}</div>
        `;

        card.addEventListener("click", (e) => {
            e.stopPropagation();
            showItemInfo(item);
        });

        card.addEventListener("dragstart", (e) => {
            if (isPlaced) { e.preventDefault(); return; }
            e.dataTransfer.setData("text/plain", item.id);
        });

        elements.organismPool.appendChild(card);
    });
}

/**
 * Item Placement Logic (Slots & Bins)
 */
function placeItemInSlot(itemId, slotIndex) {
    const pool = state.simData.organisms || state.simData.components;
    const item = pool.find(o => o.id === itemId);
    if (!item) return;

    const existing = state.userSlots.findIndex(s => s && s.id === itemId);
    if (existing !== -1) state.userSlots[existing] = null;

    state.userSlots[slotIndex] = item;
    updateSlotUI(slotIndex, item);
    renderItemPool();
    if (state.currentSimId === "sim_1_kruger_food_chain" || state.currentSimId === "sim_3_electric_circuits") {
        updateEnergyFlowVisualization();
    }
}

function handleSlotClick(slotIndex) {
    if (state.userSlots[slotIndex]) {
        state.userSlots[slotIndex] = null;
        const task = state.simData.tasks[state.currentTaskIndex];
        const dropzone = elements.slotsContainer.querySelectorAll(".slot-dropzone")[slotIndex];
        dropzone.innerHTML = `<span class="placeholder-text">Drop ${task.slot_labels[slotIndex]}</span>`;
        dropzone.classList.remove("filled");
        renderItemPool();
        if (state.currentSimId === "sim_1_kruger_food_chain" || state.currentSimId === "sim_3_electric_circuits") {
            updateEnergyFlowVisualization();
        }
    }
}

function updateSlotUI(slotIndex, item) {
    const dropzone = elements.slotsContainer.querySelectorAll(".slot-dropzone")[slotIndex];
    if (dropzone) {
        dropzone.innerHTML = `
            <div class="placed-card">
                <img src="${item.image_url}" alt="${item.name}">
                <div class="placed-name">${item.name}</div>
                <div class="placed-role">${item.caps_category}</div>
                <button class="remove-btn">&times;</button>
            </div>
        `;
        dropzone.classList.add("filled");
    }
}

function setActiveSim2TestItem(itemId) {
    const material = state.simData.materials.find(m => m.id === itemId);
    if (!material) return;

    // Remove from existing sorting bins if dragged back to testing
    Object.keys(state.binSelections).forEach(binId => {
        state.binSelections[binId] = state.binSelections[binId].filter(id => id !== itemId);
        updateBinDisplay(binId);
    });

    state.activeTestItemId = itemId;
    elements.testedItemDisplay.innerHTML = `
        <div class="placed-card" style="max-width: 130px; margin: 0 auto;">
            <img src="${material.image_url}" alt="${material.name}" style="height: 70px;">
            <div class="placed-name" style="font-size:0.75rem;">${material.name}</div>
            <div class="placed-role" style="font-size:0.6rem;">${material.classification.toUpperCase()}</div>
        </div>
    `;
    renderItemPool();
    triggerSim2Test();
}

function placeItemInBin(itemId, binId) {
    if (state.activeTestItemId === itemId) {
        state.activeTestItemId = null;
        elements.testedItemDisplay.innerHTML = "";
    }

    Object.keys(state.binSelections).forEach(bId => {
        state.binSelections[bId] = state.binSelections[bId].filter(id => id !== itemId);
        updateBinDisplay(bId);
    });

    state.binSelections[binId].push(itemId);
    updateBinDisplay(binId);
    renderItemPool();
}

function updateBinDisplay(binId) {
    const area = document.getElementById(`bin-items-${binId}`);
    if (!area) return;

    const ids = state.binSelections[binId];
    if (ids.length === 0) {
        area.innerHTML = `<span class="bin-placeholder">Drop items here</span>`;
        return;
    }

    area.innerHTML = "";
    ids.forEach(id => {
        const item = state.simData.materials.find(m => m.id === id);
        if (item) {
            const card = document.createElement("div");
            card.className = "placed-card";
            card.style.width = "75px";
            card.style.margin = "4px";
            card.innerHTML = `
                <img src="${item.image_url}" alt="${item.name}" style="height: 45px;">
                <div class="placed-name" style="font-size: 0.65rem; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; width: 100%;">${item.name}</div>
                <button class="remove-btn" style="width:14px; height:14px; font-size:0.55rem; top:-2px; right:-2px;">&times;</button>
            `;
            card.querySelector(".remove-btn").addEventListener("click", () => {
                state.binSelections[binId] = state.binSelections[binId].filter(i => i !== id);
                updateBinDisplay(binId);
                renderItemPool();
            });
            area.appendChild(card);
        }
    });
}

/**
 * Sim 2 Live Testing Interactions
 */
function triggerSim2Test() {
    if (!state.activeTestItemId || !state.activeToolId) return;

    const mat = state.simData.materials.find(m => m.id === state.activeTestItemId);
    let statusText = "";

    if (state.activeToolId === "rig-mallet") {
        statusText = `Impact Strike: ${mat.properties.malleability_detail}`;
    } else if (state.activeToolId === "rig-circuit") {
        statusText = `Circuit Test: ${mat.properties.electrical_conductivity_detail}`;
    } else if (state.activeToolId === "rig-magnet") {
        statusText = `Magnet Test: ${mat.properties.magnetism_detail}`;
    } else if (state.activeToolId === "rig-heater") {
        statusText = `Thermal Test: ${mat.properties.thermal_conductivity_detail}`;
    }

    const appBox = document.getElementById(state.activeToolId);
    if (appBox) {
        const statusEl = appBox.querySelector(".app-status");
        if (statusEl) statusEl.textContent = "Tested!";
    }

    alert(`🔬 Material Test Result (${mat.name}):\n\n${statusText}`);
}

/**
 * Fact File Cards
 */
function showItemInfo(item) {
    elements.infoImage.src = item.image_url;
    elements.infoName.textContent = item.name;
    elements.infoSciName.textContent = item.scientific_name || item.common_use || item.type;
    elements.infoRole.textContent = `CAPS: ${item.caps_category}`;
    elements.infoDesc.textContent = item.description;

    elements.infoFact.innerHTML = "";
    item.facts.forEach(f => {
        const li = document.createElement("li");
        li.textContent = f;
        elements.infoFact.appendChild(li);
    });

    elements.infoCard.classList.remove("hidden");
}

/**
 * Hint Handling
 */
function showHint() {
    const task = state.simData.tasks[state.currentTaskIndex];
    const hintIdx = Math.min(state.attempts[task.task_id] || 0, task.hints.length - 1);
    alert(`💡 CAPS Lab Hint:\n\n${task.hints[hintIdx]}`);
}

/**
 * Reset Task
 */
function resetCurrentTask() {
    loadTask(state.simData.tasks[state.currentTaskIndex]);
}

/**
 * Validate Task Answer
 */
function validateTask() {
    const task = state.simData.tasks[state.currentTaskIndex];
    state.attempts[task.task_id]++;

    if (state.currentSimId === "sim_1_kruger_food_chain" || state.currentSimId === "sim_3_electric_circuits") {
        if (state.userSlots.some(slot => slot === null)) {
            showFeedback("Incomplete Circuit / Chain", "Make sure all slots are filled before checking!", false);
            return;
        }

        const userSequence = state.userSlots.map(slot => slot.id);
        const isValid = task.valid_combinations.some(combo => {
            return combo.length === userSequence.length && combo.every((id, idx) => id === userSequence[idx]);
        });

        if (isValid) {
            const penalty = Math.max(0, (state.attempts[task.task_id] - 1) * 15);
            const taskScore = Math.max(50, 100 - penalty);
            state.score += taskScore;

            showFeedback("Well Done!", task.success_message, true, taskScore);
            elements.checkBtn.disabled = true;
            elements.nextBtn.classList.remove("hidden");
        } else {
            let err = "Check your sequence and connections!";
            if (state.currentSimId === "sim_3_electric_circuits") {
                if (userSequence[0] !== "cell_battery") {
                    err = "A circuit needs an energy source (Cell) at the start of the loop!";
                } else if (task.task_id === "task_3_conductor_test_gap" && userSequence[2] !== "steel_paperclip") {
                    err = "The test gap needs a conductive material (metal) to let electricity flow through!";
                }
            } else if (state.currentSimId === "sim_1_kruger_food_chain") {
                if (userSequence[0] !== "sun") {
                    err = "Every food chain starts with the Sun (the source of energy)!";
                } else if (state.userSlots[1]?.trophic_role !== "producer") {
                    err = "The second slot must be a Producer plant.";
                }
            }
            showFeedback("Incomplete Connection", err, false);
        }
    } else if (state.currentSimId === "sim_2_metals_non_metals") {
        let totalItemsPlaced = 0;
        Object.values(state.binSelections).forEach(arr => { totalItemsPlaced += arr.length; });

        if (totalItemsPlaced < task.required_correct_count) {
            showFeedback("Sorting Incomplete", `Please place at least ${task.required_correct_count} materials into the sorting bins!`, false);
            return;
        }

        let correctCount = 0;
        task.bins.forEach(bin => {
            const userPlaced = state.binSelections[bin.id];
            userPlaced.forEach(id => {
                if (bin.expected_ids.includes(id)) correctCount++;
            });
        });

        if (correctCount >= task.required_correct_count) {
            const penalty = Math.max(0, (state.attempts[task.task_id] - 1) * 15);
            const taskScore = Math.max(50, 100 - penalty);
            state.score += taskScore;

            showFeedback("Correct Categorisation!", task.success_message, true, taskScore);
            elements.checkBtn.disabled = true;
            elements.nextBtn.classList.remove("hidden");
        } else {
            showFeedback("Incorrect Categorisation", "Some materials are in the wrong bins. Retest with your tools and try again!", false);
        }
    }
}

/**
 * Load Next Task or Finish
 */
function loadNextTask() {
    hideFeedback();
    state.currentTaskIndex++;
    updateProgressUI();

    if (state.currentTaskIndex < state.simData.tasks.length) {
        loadTask(state.simData.tasks[state.currentTaskIndex]);
    } else {
        saveProgressToLocalLAN();
        showFeedback(
            "Laboratory Completed!",
            `Well done, ${state.currentLearner.name}! Results saved locally and sent to classroom server. Final Score: ${state.score} / 300.`,
            true,
            state.score,
            true
        );
    }
}

function updateProgressUI() {
    const pct = Math.round((state.currentTaskIndex / state.simData.tasks.length) * 100);
    elements.progressFill.style.width = `${pct}%`;
    elements.progressText.textContent = `${pct}% Complete`;
}

/**
 * Feedback Overlays
 */
function showFeedback(title, msg, isSuccess, scoreAwarded = 0, isFinished = false) {
    elements.feedbackTitle.textContent = title;
    elements.feedbackMessage.textContent = msg;

    if (isSuccess) {
        elements.feedbackOverlay.className = "feedback-box success";
        elements.feedbackBadge.textContent = `+${scoreAwarded} Points`;
        elements.feedbackBadge.classList.remove("hidden");
        elements.closeFeedback.textContent = isFinished ? "Return to Hub" : "Continue";
        if (isFinished) {
            elements.closeFeedback.onclick = () => {
                hideFeedback();
                showScreen("hub");
            };
        } else {
            elements.closeFeedback.onclick = hideFeedback;
        }
    } else {
        elements.feedbackOverlay.className = "feedback-box error";
        elements.feedbackBadge.classList.add("hidden");
        elements.closeFeedback.textContent = "Try Again";
        elements.closeFeedback.onclick = hideFeedback;
    }
    elements.feedbackOverlay.classList.remove("hidden");
}

function hideFeedback() {
    elements.feedbackOverlay.classList.add("hidden");
}

/**
 * LAN Result Logging
 */
function saveProgressToLocalLAN() {
    const record = {
        learnerId: state.currentLearner.id,
        learnerName: state.currentLearner.name,
        learnerClass: state.currentLearner.class,
        studentNumber: state.currentLearner.studentNumber || "N/A",
        simulationId: state.currentSimId,
        title: state.simData.title,
        score: state.score,
        completedAt: new Date().toISOString(),
        attemptsPerTask: state.attempts
    };

    const allRecords = JSON.parse(localStorage.getItem("classroom_lan_records") || "[]");
    allRecords.push(record);
    localStorage.setItem("classroom_lan_records", JSON.stringify(allRecords));

    fetch("/api/record-result", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(record)
    }).catch(() => {
        console.log("Offline Mode: Result saved locally to device storage.");
    });
}

/**
 * Energy & Current Flow Canvas (Sim 1 & 3)
 */
function updateEnergyFlowVisualization() {
    if (!elements.energyGraphCanvas) return;
    const ctx = elements.energyGraphCanvas.getContext("2d");
    const w = elements.energyGraphCanvas.width;
    const h = elements.energyGraphCanvas.height;

    ctx.clearRect(0, 0, w, h);

    // Baseline inputs from Sim 1 sliders
    const sunInput = elements.sunlightSlider ? parseInt(elements.sunlightSlider.value) / 100 : 0.8;
    const rainInput = elements.rainfallSlider ? parseInt(elements.rainfallSlider.value) / 100 : 0.5;
    const herbivorePressure = elements.herbivoreSlider ? parseInt(elements.herbivoreSlider.value) / 100 : 0.5;

    // Grid Lines
    ctx.strokeStyle = "#e2e8f0";
    ctx.lineWidth = 1;
    for (let x = 0; x < w; x += 40) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
    }

    const activeSlots = state.userSlots.filter(s => s !== null);
    if (activeSlots.length === 0) {
        ctx.fillStyle = "#94a3b8";
        ctx.font = "12px sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("Place components to visualize energy transfer", w / 2, h / 2);
        return;
    }

    const points = [];
    const step = w / (state.userSlots.length + 1);

    state.userSlots.forEach((slot, index) => {
        const x = step * (index + 1);
        let energy = 0;

        if (slot) {
            if (state.currentSimId === "sim_1_kruger_food_chain") {
                if (slot.id === "sun") energy = 10000 * sunInput;
                else if (slot.trophic_role === "producer") energy = 1000 * sunInput * rainInput;
                else if (slot.trophic_role === "primary_consumer") energy = 100 * (1 - Math.abs(0.5 - herbivorePressure));
                else if (slot.trophic_role === "secondary_consumer") energy = 10;
                else if (slot.trophic_role === "decomposer") energy = 1;
            } else if (state.currentSimId === "sim_3_electric_circuits") {
                if (slot.type === "energy_source") energy = 100;
                else if (slot.type === "conductor") energy = 98;
                else if (slot.type === "control") energy = 96;
                else if (slot.type === "output_device") energy = 20;
                else if (slot.type === "test_material") energy = slot.is_conductor ? 90 : 0;
            }
        }

        const logVal = energy > 0 ? Math.log10(energy) : 0;
        const y = h - 25 - (logVal / 4) * (h - 50);
        points.push({ x, y, val: Math.round(energy) });
    });

    ctx.beginPath();
    ctx.strokeStyle = state.currentSimId === "sim_3_electric_circuits" ? "#f59e0b" : "#16a34a";
    ctx.lineWidth = 3;
    points.forEach((pt, idx) => {
        if (idx === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
    });
    ctx.stroke();

    points.forEach(pt => {
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 6, 0, Math.PI * 2);
        ctx.fillStyle = state.currentSimId === "sim_3_electric_circuits" ? "#d97706" : "#15803d";
        ctx.fill();
        ctx.strokeStyle = "#fff";
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.fillStyle = "#1e293b";
        ctx.font = "bold 9px sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(state.currentSimId === "sim_3_electric_circuits" ? `${pt.val}% Volts` : `${pt.val} kJ`, pt.x, pt.y - 12);
    });
}