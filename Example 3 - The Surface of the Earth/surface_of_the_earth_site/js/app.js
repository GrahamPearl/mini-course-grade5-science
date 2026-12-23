import { fetchJson, updateTopNav } from "./core.js";
import { ensureGlossaryDrawer } from "./glossary.js";
import { renderQuizPage } from "./quiz-engine.js";
import {
  buildBreadcrumbs,
  buildTopicTree,
  renderGlossaryPage,
  renderNextStepStrip,
  renderTheoryPage,
  renderTopicPage,
} from "./views.js";

const PAGE = document.body.dataset.page || "topic";
const TREE_URL = "topic_tree.json";
const params = new URLSearchParams(window.location.search);

const ctx = {
  page: PAGE,
  treeData: null,
  activeNode: null,
  findNodeById(id) {
    return this.treeData.nodes.find((n) => n.id === id) || this.treeData.nodes[0];
  },
};

function rebuildTree() {
  const treeEl = document.getElementById("topic-tree");
  if (!treeEl) return;
  treeEl.innerHTML = "";
  buildTopicTree(treeEl, null, ctx);
}

async function init() {
  ctx.treeData = await fetchJson(TREE_URL);
  if (!ctx.treeData || !ctx.treeData.nodes?.length) {
    document.body.innerHTML = `<main class="content"><h2>Could not load topic_tree.json</h2></main>`;
    return;
  }

  document.getElementById("site-title").textContent =
    ctx.treeData.meta?.title || "The Surface of the Earth";
  ctx.activeNode = ctx.findNodeById(params.get("topic") || ctx.treeData.rootNodeId);

  updateTopNav(ctx.activeNode.id);
  ensureGlossaryDrawer();
  rebuildTree();
  buildBreadcrumbs(ctx);

  const deps = { rebuildTree };

  if (PAGE === "glossary") {
    await renderGlossaryPage(ctx);
  } else if (PAGE === "theory") {
    await renderTheoryPage(ctx);
  } else if (PAGE === "quiz") {
    await renderQuizPage(ctx, deps);
  } else {
    await renderTopicPage(ctx);
  }

  renderNextStepStrip(document.querySelector("main.content") || document.body, ctx);
}

init();
