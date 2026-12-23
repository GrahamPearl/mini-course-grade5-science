export const MASTERY_STORAGE_KEY = "topic_tree_mastery_v1";

const qaWarnings = [];

export function recordWarning(msg) {
  if (!qaWarnings.includes(msg)) {
    qaWarnings.push(msg);
    console.warn("[TopicTree QA]", msg);
  }
}

export function getQaWarnings() {
  return qaWarnings;
}

export function escapeHtml(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function escapeRegex(str = "") {
  return String(str).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export function clamp(val, min, max) {
  return Math.min(max, Math.max(min, val));
}

export function renderQaNotice(container) {
  if (!container || !qaWarnings.length) return;
  let notice = document.getElementById("qa-warnings-banner");
  if (!notice) {
    notice = document.createElement("aside");
    notice.id = "qa-warnings-banner";
    notice.className = "card qa-warning";
    container.prepend(notice);
  }
  notice.innerHTML = `<strong>Content QA Notes:</strong><ul>${qaWarnings
    .map((w) => `<li>${escapeHtml(w)}</li>`)
    .join("")}</ul>`;
}

export async function fetchJson(url, fallbackUrl = null) {
  try {
    const res = await fetch(url);
    if (res.ok) return await res.json();
  } catch (_) {}
  if (fallbackUrl) {
    try {
      const res = await fetch(fallbackUrl);
      if (res.ok) return await res.json();
    } catch (_) {}
  }
  return null;
}

export function getPageUrl(pageFile, nodeId) {
  return `${pageFile}?topic=${encodeURIComponent(nodeId)}`;
}

export function setHref(id, url) {
  const el = document.getElementById(id);
  if (el) el.href = url;
}

export function updateTopNav(nodeId) {
  setHref("nav-topic", getPageUrl("index.html", nodeId));
  setHref("nav-glossary", getPageUrl("glossary.html", nodeId));
  setHref("nav-theory", getPageUrl("theory.html", nodeId));
  setHref("nav-quiz", getPageUrl("quiz.html", nodeId));
  setHref("open-quiz-link", getPageUrl("quiz.html", nodeId));
}

export function loadMasteryMap() {
  try {
    const raw = JSON.parse(localStorage.getItem(MASTERY_STORAGE_KEY) || "{}");
    return raw && typeof raw === "object" ? raw : {};
  } catch (_) {
    return {};
  }
}

export function recordQuizMastery(nodeId, pct, passedCount, totalCount) {
  if (!nodeId || !totalCount) return;
  const map = loadMasteryMap();
  const prev = map[nodeId] || { attempts: 0, bestPct: 0, lastPct: 0, passed: false };
  const bestPct = Math.max(prev.bestPct || 0, pct);
  map[nodeId] = {
    attempts: (prev.attempts || 0) + 1,
    bestPct,
    lastPct: pct,
    passed: prev.passed || bestPct >= 70,
    lastCount: `${passedCount}/${totalCount}`,
    updatedAt: new Date().toISOString(),
  };
  try {
    localStorage.setItem(MASTERY_STORAGE_KEY, JSON.stringify(map));
  } catch (_) {}
}

export function getNodeMasterySummary(nodeId, masteryMap, treeData, visited = new Set()) {
  if (!nodeId || visited.has(nodeId)) return { bestPct: 0, passed: false };
  visited.add(nodeId);
  const own = masteryMap[nodeId];
  const node = treeData?.nodes?.find((n) => n.id === nodeId);
  const childIds = node?.childNodeIds || [];
  if (!childIds.length) {
    return { bestPct: own?.bestPct || 0, passed: Boolean(own?.passed) };
  }
  const childSummaries = childIds.map((id) =>
    getNodeMasterySummary(id, masteryMap, treeData, visited)
  );
  const avgPct = Math.round(
    childSummaries.reduce((sum, s) => sum + s.bestPct, 0) / childSummaries.length
  );
  const combinedPct = own?.bestPct ? Math.max(own.bestPct, avgPct) : avgPct;
  return { bestPct: combinedPct, passed: combinedPct >= 70 };
}
