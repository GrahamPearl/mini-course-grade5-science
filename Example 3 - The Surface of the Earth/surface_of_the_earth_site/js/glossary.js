import { escapeHtml, escapeRegex, fetchJson, getPageUrl, recordWarning } from "./core.js";

const glossaryCache = new Map();

export function normalizeGlossaryEntries(raw) {
  if (!raw) return [];
  const list = Array.isArray(raw) ? raw : Object.values(raw.terms || raw);
  return list
    .filter((item) => item && (item.term || item.definition))
    .map((item, idx) => ({
      id: item.id || `term_${idx}`,
      term: String(item.term || "").trim(),
      definition: String(item.definition || "").trim(),
      example: item.example ? String(item.example).trim() : "",
    }));
}

export async function loadGlossaryIndex(activeNode) {
  const cacheKey = activeNode?.id || "root";
  if (glossaryCache.has(cacheKey)) return glossaryCache.get(cacheKey);

  const localUrl = activeNode?.folderPath
    ? `${activeNode.folderPath}/glossary.json`
    : null;
  const raw = localUrl
    ? await fetchJson(localUrl, "glossary.json")
    : await fetchJson("glossary.json");

  if (!raw) {
    recordWarning(
      `Missing glossary.json for "${activeNode?.id || "root"}"; drawer terms may be empty.`
    );
  }

  const entries = normalizeGlossaryEntries(raw);
  const byId = new Map();
  const byTerm = new Map();
  entries.forEach((entry) => {
    byId.set(entry.id.toLowerCase(), entry);
    if (entry.term) byTerm.set(entry.term.toLowerCase(), entry);
  });

  const index = { entries, byId, byTerm, activeNode };
  glossaryCache.set(cacheKey, index);
  return index;
}

export function ensureGlossaryDrawer() {
  let drawer = document.getElementById("glossary-drawer");
  if (drawer) return drawer;

  drawer = document.createElement("aside");
  drawer.id = "glossary-drawer";
  drawer.className = "glossary-drawer";
  drawer.setAttribute("aria-hidden", "true");
  drawer.innerHTML = `
    <div class="glossary-drawer-backdrop" data-close-drawer="true"></div>
    <div class="glossary-drawer-panel" role="dialog" aria-modal="true" aria-labelledby="drawer-term-title">
      <div class="glossary-drawer-header">
        <span class="depth-pill">Glossary</span>
        <button type="button" class="drawer-close-btn" data-close-drawer="true" aria-label="Close glossary">&times;</button>
      </div>
      <h3 id="drawer-term-title">Term</h3>
      <p id="drawer-term-definition"></p>
      <p id="drawer-term-example" class="example" hidden></p>
      <div class="glossary-drawer-actions">
        <a id="drawer-full-glossary-link" class="btn-secondary" href="glossary.html">Open Full Glossary</a>
      </div>
    </div>
  `;

  drawer.addEventListener("click", (e) => {
    if (e.target.closest("[data-close-drawer='true']")) {
      closeGlossaryDrawer();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && drawer.classList.contains("open")) {
      closeGlossaryDrawer();
    }
  });

  document.body.appendChild(drawer);
  return drawer;
}

export function closeGlossaryDrawer() {
  const drawer = document.getElementById("glossary-drawer");
  if (!drawer) return;
  drawer.classList.remove("open");
  drawer.setAttribute("aria-hidden", "true");
}

export async function openGlossaryDrawer({ termId = "", termText = "", activeNode = null } = {}) {
  const drawer = ensureGlossaryDrawer();
  const index = await loadGlossaryIndex(activeNode);

  const matched =
    (termId && index.byId.get(String(termId).toLowerCase())) ||
    (termText && index.byTerm.get(String(termText).toLowerCase())) ||
    null;

  const titleEl = drawer.querySelector("#drawer-term-title");
  const defEl = drawer.querySelector("#drawer-term-definition");
  const exEl = drawer.querySelector("#drawer-term-example");
  const linkEl = drawer.querySelector("#drawer-full-glossary-link");

  if (linkEl && activeNode?.id) {
    linkEl.href = getPageUrl("glossary.html", activeNode.id);
  }

  if (matched) {
    titleEl.textContent = matched.term;
    defEl.textContent = matched.definition;
    if (matched.example) {
      exEl.hidden = false;
      exEl.innerHTML = `<strong>Example:</strong> ${escapeHtml(matched.example)}`;
    } else {
      exEl.hidden = true;
      exEl.textContent = "";
    }
  } else {
    const label = termText || termId || "Requested term";
    recordWarning(`Glossary entry not found for "${label}" on node "${activeNode?.id || "root"}".`);
    titleEl.textContent = label;
    defEl.textContent =
      "No definition is published for this term in this topic yet. Check the full glossary for related concepts.";
    exEl.hidden = true;
  }

  drawer.classList.add("open");
  drawer.setAttribute("aria-hidden", "false");
}

export function linkifyGlossaryTerms(text = "", glossaryIndex) {
  const safe = escapeHtml(text);
  if (!glossaryIndex?.entries?.length) return safe;

  const terms = [...glossaryIndex.entries]
    .filter((t) => t.term.length >= 3)
    .sort((a, b) => b.term.length - a.term.length);

  if (!terms.length) return safe;

  const pattern = new RegExp(
    `\b(${terms.map((t) => escapeRegex(t.term)).join("|")})\b`,
    "gi"
  );

  const seen = new Set();
  return safe.replace(pattern, (match) => {
    const key = match.toLowerCase();
    if (seen.has(key)) return match;
    seen.add(key);
    const entry = glossaryIndex.byTerm.get(key);
    return `<button type="button" class="glossary-chip" data-term-id="${escapeHtml(
      entry?.id || ""
    )}" data-term-text="${escapeHtml(match)}">${match}</button>`;
  });
}

export function bindGlossaryChips(rootEl, activeNode = null) {
  if (!rootEl || rootEl.dataset.glossaryBound === "true") return;
  rootEl.dataset.glossaryBound = "true";
  rootEl.addEventListener("click", (e) => {
    const chip = e.target.closest(".glossary-chip");
    if (!chip) return;
    openGlossaryDrawer({
      termId: chip.dataset.termId,
      termText: chip.dataset.termText,
      activeNode,
    });
  });
}
