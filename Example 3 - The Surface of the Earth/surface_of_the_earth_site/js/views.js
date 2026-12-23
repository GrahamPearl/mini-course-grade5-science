import {
  escapeHtml,
  fetchJson,
  getNodeMasterySummary,
  getPageUrl,
  loadMasteryMap,
  renderQaNotice,
} from "./core.js";
import { bindGlossaryChips, linkifyGlossaryTerms, loadGlossaryIndex } from "./glossary.js";
import { createImageStageController } from "./media-stage.js";
import { renderShuffledTheoryQuiz } from "./quiz-engine.js";

export function buildTopicTree(container, parentId, ctx) {
  const { treeData, activeNode, page } = ctx;
  const children = treeData.nodes.filter((n) => n.parentId === parentId);
  if (!children.length) return;

  const ul = document.createElement("ul");
  ul.className = "tree-list";
  const masteryMap = loadMasteryMap();

  children.forEach((node) => {
    const li = document.createElement("li");
    const a = document.createElement("a");
    const targetFile =
      page === "glossary"
        ? "glossary.html"
        : page === "theory"
          ? "theory.html"
          : page === "quiz"
            ? "quiz.html"
            : "index.html";

    a.href = getPageUrl(targetFile, node.id);
    a.textContent = node.title;
    a.className = node.id === activeNode.id ? "tree-link active" : "tree-link";
    li.appendChild(a);

    const summary = getNodeMasterySummary(node.id, masteryMap, treeData);
    if (summary.bestPct > 0) {
      const badge = document.createElement("span");
      badge.className = summary.passed ? "mastery-badge passed" : "mastery-badge";
      badge.textContent = `${summary.bestPct}%`;
      li.appendChild(badge);
    }

    buildTopicTree(li, node.id, ctx);
    ul.appendChild(li);
  });

  container.appendChild(ul);
}

export function buildBreadcrumbs(ctx) {
  const nav = document.getElementById("breadcrumbs");
  if (!nav) return;
  const { activeNode, page } = ctx;
  const chain = [];
  let current = activeNode;
  while (current) {
    chain.unshift(current);
    current = current.parentId ? ctx.findNodeById(current.parentId) : null;
  }

  const targetFile =
    page === "glossary"
      ? "glossary.html"
      : page === "theory"
        ? "theory.html"
        : page === "quiz"
          ? "quiz.html"
          : "index.html";

  nav.innerHTML = chain
    .map((node, idx) => {
      const sep = idx < chain.length - 1 ? `<span class="sep">/</span>` : "";
      return `<a href="${getPageUrl(targetFile, node.id)}">${escapeHtml(node.title)}</a>${sep}`;
    })
    .join("");
}

export async function renderTopicPage(ctx) {
  const { activeNode, treeData } = ctx;
  const localData = (await fetchJson(`${activeNode.folderPath}/data.json`)) || activeNode;

  document.getElementById("node-depth").textContent = `Level ${activeNode.depth}`;
  document.getElementById("node-title").textContent = localData.title || activeNode.title;
  document.getElementById("node-subtitle").textContent = localData.subtitle || activeNode.subtitle || "";
  document.getElementById("node-summary").textContent = localData.summary || activeNode.summary || "";

  const img = document.getElementById("topic-image");
  img.src = `${activeNode.folderPath}/${localData.imageFile || activeNode.imageFile || "image.jpg"}`;
  img.alt = localData.title || activeNode.title;

  const hotspotLayer = document.getElementById("hotspot-layer");
  hotspotLayer.innerHTML = "";
  const hotspots = localData.hotspots || activeNode.hotspots || [];
  const stageCtrl = createImageStageController(img, hotspotLayer);

  hotspots.forEach((hs) => {
    const btn = document.createElement("a");
    btn.className = "hotspot";
    btn.href = getPageUrl("index.html", hs.targetNodeId);
    btn.style.left = `${hs.xPercent}%`;
    btn.style.top = `${hs.yPercent}%`;
    btn.innerHTML = `<span class="dot"></span><span class="label">${escapeHtml(hs.label)}</span>`;
    btn.addEventListener("click", (e) => {
      if (!stageCtrl || e.metaKey || e.ctrlKey || e.shiftKey) return;
      if (!btn.classList.contains("is-focused")) {
        e.preventDefault();
        stageCtrl.focusHotspot(hs, btn);
      }
    });
    hotspotLayer.appendChild(btn);
  });

  const glossaryIndex = await loadGlossaryIndex(activeNode);
  const blocksEl = document.getElementById("content-blocks");
  blocksEl.innerHTML = "";
  (localData.contentBlocks || []).forEach((block) => {
    const card = document.createElement("article");
    card.className = `card ${block.type || ""}`;
    card.innerHTML = `<h3>${escapeHtml(block.heading || "")}</h3><p>${linkifyGlossaryTerms(
      block.body || "",
      glossaryIndex
    )}</p>`;
    blocksEl.appendChild(card);
  });
  bindGlossaryChips(blocksEl, activeNode);
  renderQaNotice(document.querySelector("main.content") || document.body);

  const subSection = document.getElementById("subtopics-section");
  const subList = document.getElementById("subtopics-list");
  const childIds = activeNode.childNodeIds || [];
  if (subSection && subList && childIds.length) {
    subSection.hidden = false;
    subList.innerHTML = childIds
      .map((id) => {
        const child = ctx.findNodeById(id);
        return `<a class="subtopic-card" href="${getPageUrl("index.html", child.id)}">
          <strong>${escapeHtml(child.title)}</strong>
          <span>${escapeHtml(child.subtitle || "")}</span>
        </a>`;
      })
      .join("");
  } else if (subSection) {
    subSection.hidden = true;
  }
  void treeData;
}

export async function renderGlossaryPage(ctx) {
  const { activeNode } = ctx;
  document.getElementById("glossary-title").textContent = `${activeNode.title} — Glossary`;
  const glossaryIndex = await loadGlossaryIndex(activeNode);
  const entries = glossaryIndex.entries;

  const container = document.getElementById("glossary-cards");
  const renderCards = (filter = "") => {
    const q = filter.trim().toLowerCase();
    const filtered = entries.filter(
      (item) =>
        !q ||
        item.term.toLowerCase().includes(q) ||
        item.definition.toLowerCase().includes(q)
    );

    if (!filtered.length) {
      container.innerHTML = `<article class="card"><p>No glossary terms found for this topic.</p></article>`;
      return;
    }

    container.innerHTML = filtered
      .map(
        (item) => `
          <article class="card glossary-card">
            <h3>${escapeHtml(item.term)}</h3>
            <p>${escapeHtml(item.definition)}</p>
            ${item.example ? `<p class="example"><strong>Example:</strong> ${escapeHtml(item.example)}</p>` : ""}
          </article>`
      )
      .join("");
  };

  renderCards();
  document
    .getElementById("glossary-search")
    ?.addEventListener("input", (e) => renderCards(e.target.value));
}

export async function renderTheoryPage(ctx) {
  const { activeNode } = ctx;
  document.getElementById("theory-title").textContent = `${activeNode.title} — Theory`;
  const localUrl = `${activeNode.folderPath}/theory.json`;
  const data = await fetchJson(localUrl, "theory.json");

  const cardsEl = document.getElementById("theory-cards");
  if (!data) {
    cardsEl.innerHTML = `<article class="card"><p>No theory.json found for this topic yet.</p></article>`;
    return;
  }

  const sections = data.sections || data.contentBlocks || [];
  const glossaryIndex = await loadGlossaryIndex(activeNode);
  cardsEl.innerHTML = sections
    .map(
      (sec) => `
        <article class="card">
          <h3>${escapeHtml(sec.heading || sec.title || "Concept")}</h3>
          <p>${linkifyGlossaryTerms(sec.body || sec.content || "", glossaryIndex)}</p>
        </article>`
    )
    .join("");
  bindGlossaryChips(cardsEl, activeNode);

  const questions = data.questions || data.quiz || [];
  const quizSection = document.getElementById("theory-quiz");
  const quizList = document.getElementById("quiz-list");
  if (questions.length && quizSection && quizList) {
    renderShuffledTheoryQuiz(questions, quizSection, quizList);
  }
}

export function renderNextStepStrip(container, ctx) {
  const { page, treeData, activeNode } = ctx;
  if (!container || !treeData?.nodes?.length || !activeNode) return;
  const masteryMap = loadMasteryMap();
  const current = masteryMap[activeNode.id] || { bestPct: 0, passed: false };

  let nextAction = {
    label: "Open Quiz",
    href: getPageUrl("quiz.html", activeNode.id),
    reason: "Check your understanding of this topic.",
  };

  if (page === "quiz" && !current.passed && current.bestPct > 0) {
    nextAction = {
      label: "Review Theory",
      href: getPageUrl("theory.html", activeNode.id),
      reason: `Best score is ${current.bestPct}% (target: 70%).`,
    };
  } else if (current.passed) {
    const siblingOrChildId =
      (activeNode.childNodeIds || []).find((id) => !loadMasteryMap()[id]?.passed) ||
      treeData.nodes.find((n) => n.id !== activeNode.id && !loadMasteryMap()[n.id]?.passed)?.id;
    if (siblingOrChildId) {
      const target = ctx.findNodeById(siblingOrChildId);
      nextAction = {
        label: `Next: ${target.title}`,
        href: getPageUrl("index.html", target.id),
        reason: "Topic mastered — continue through the tree.",
      };
    }
  }

  let strip = document.getElementById("next-step-strip");
  if (!strip) {
    strip = document.createElement("section");
    strip.id = "next-step-strip";
    strip.className = "card next-step-strip";
    container.appendChild(strip);
  }
  strip.innerHTML = `<strong>Recommended Next Step:</strong> ${escapeHtml(nextAction.reason)} <a class="btn-secondary" href="${nextAction.href}">${escapeHtml(nextAction.label)}</a>`;
}
