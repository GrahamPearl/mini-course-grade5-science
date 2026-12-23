import { escapeHtml, fetchJson, getPageUrl, recordQuizMastery, recordWarning } from "./core.js";
import { bindGlossaryChips, loadGlossaryIndex } from "./glossary.js";

export function shuffleQuestionOptions(q) {
  const items = (q.options || []).map((text, origIndex) => ({
    text,
    origIndex,
  }));
  for (let i = items.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [items[i], items[j]] = [items[j], items[i]];
  }
  return items;
}

export function renderShuffledTheoryQuiz(questions, quizSection, quizList) {
  if (!questions.length || !quizSection || !quizList) return;
  quizSection.hidden = false;
  quizList.innerHTML = "";

  questions.forEach((q, idx) => {
    const shuffled = shuffleQuestionOptions(q);
    const box = document.createElement("article");
    box.className = "card quiz-card";
    box.innerHTML = `
      <h4>${idx + 1}. ${escapeHtml(q.prompt || "")}</h4>
      <div class="options">
        ${shuffled
          .map(
            (opt) =>
              `<button type="button" class="opt-btn" data-orig-index="${opt.origIndex}">${escapeHtml(opt.text)}</button>`
          )
          .join("")}
      </div>
      <p class="feedback" hidden></p>
    `;

    const feedback = box.querySelector(".feedback");
    const buttons = box.querySelectorAll(".opt-btn");

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const chosenOrigIndex = Number(btn.dataset.origIndex);
        const isCorrect = chosenOrigIndex === q.correctIndex;

        buttons.forEach((b) => b.classList.remove("correct", "wrong"));
        btn.classList.add(isCorrect ? "correct" : "wrong");
        if (!isCorrect) {
          const correctBtn = box.querySelector(
            `.opt-btn[data-orig-index="${q.correctIndex}"]`
          );
          if (correctBtn) correctBtn.classList.add("correct");
        }

        feedback.hidden = false;
        feedback.textContent = `${isCorrect ? "Correct!" : "Not quite."} ${q.explanation || ""}`;
      });
    });

    quizList.appendChild(box);
  });
}

export async function renderQuizPage(ctx, deps) {
  const { activeNode } = ctx;
  document.getElementById("quiz-title").textContent = `${activeNode.title} — Quiz`;
  const backLink = document.getElementById("back-to-theory");
  if (backLink) backLink.href = getPageUrl("theory.html", activeNode.id);

  const localUrl = `${activeNode.folderPath}/quiz.json`;
  const raw = await fetchJson(localUrl, "quiz.json");
  const allQuestions = Array.isArray(raw) ? raw : raw?.questions || raw?.quiz || [];

  const questions =
    activeNode.quizRefs?.length && raw && !Array.isArray(raw) && localUrl.endsWith("quiz.json")
      ? allQuestions.filter((q) => activeNode.quizRefs.includes(q.id))
      : allQuestions;

  const listEl = document.getElementById("quiz-questions");
  const submitBtn = document.getElementById("submit-quiz-btn");
  const resetBtn = document.getElementById("reset-quiz-btn");
  const bannerEl = document.getElementById("quiz-score-banner");

  if (!questions.length) {
    if (submitBtn) submitBtn.disabled = true;
    listEl.innerHTML = `<article class="card"><p>No quiz questions found for this topic yet.</p></article>`;
    return;
  }

  const glossaryIndex = await loadGlossaryIndex(activeNode);

  let retryMissedBtn = document.getElementById("retry-missed-btn");
  if (!retryMissedBtn && resetBtn?.parentElement) {
    retryMissedBtn = document.createElement("button");
    retryMissedBtn.id = "retry-missed-btn";
    retryMissedBtn.type = "button";
    retryMissedBtn.className = "btn-secondary";
    retryMissedBtn.textContent = "Retry Missed Questions";
    retryMissedBtn.hidden = true;
    resetBtn.parentElement.appendChild(retryMissedBtn);
  }

  let activePool = questions.map((q, origQIdx) => ({
    q,
    key: q.id || `q_${origQIdx}`,
    origQIdx,
  }));
  let lastMissedPool = [];
  const selections = new Map();

  function drawPool(pool) {
    activePool = pool;
    selections.clear();
    listEl.innerHTML = activePool
      .map(({ q, key }, idx) => {
        const shuffled = shuffleQuestionOptions(q);
        return `
          <article class="card quiz-card" data-qidx="${idx}" data-qkey="${escapeHtml(key)}">
            <div class="quiz-meta">
              <span>Question ${idx + 1}</span>
              ${q.difficulty ? `<span class="depth-pill">${escapeHtml(q.difficulty)}</span>` : ""}
            </div>
            <h4>${escapeHtml(q.prompt || "")}</h4>
            <div class="options">
              ${shuffled
                .map(
                  (opt) =>
                    `<button type="button" class="opt-btn" data-qidx="${idx}" data-orig-index="${opt.origIndex}">${escapeHtml(opt.text)}</button>`
                )
                .join("")}
            </div>
            <div class="feedback" hidden></div>
          </article>`;
      })
      .join("");

    listEl.querySelectorAll(".opt-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const qIdx = Number(btn.dataset.qidx);
        selections.set(qIdx, Number(btn.dataset.origIndex));
        const card = btn.closest(".quiz-card");
        card.querySelectorAll(".opt-btn").forEach((b) => b.classList.remove("selected"));
        btn.classList.add("selected");
      });
    });
  }

  drawPool(activePool);
  bindGlossaryChips(listEl, activeNode);

  submitBtn.addEventListener("click", () => {
    let correctCount = 0;
    lastMissedPool = [];

    activePool.forEach((item, idx) => {
      const { q } = item;
      const card = listEl.querySelector(`.quiz-card[data-qidx="${idx}"]`);
      if (!card) return;
      const chosenOrigIndex = selections.get(idx);
      const feedback = card.querySelector(".feedback");
      const buttons = card.querySelectorAll(".opt-btn");
      buttons.forEach((b) => b.classList.remove("correct", "wrong"));

      const validCorrectIdx =
        typeof q.correctIndex === "number" && q.options?.[q.correctIndex] !== undefined
          ? q.correctIndex
          : 0;
      if (q.correctIndex !== validCorrectIdx) {
        recordWarning(`Invalid correctIndex on "${item.key}" in "${activeNode.id}"; defaulted safely.`);
      }

      const isCorrect = chosenOrigIndex === validCorrectIdx;
      if (isCorrect) {
        correctCount += 1;
        card.querySelector(`.opt-btn[data-orig-index="${chosenOrigIndex}"]`)?.classList.add("correct");
      } else {
        lastMissedPool.push(item);
        if (chosenOrigIndex !== undefined) {
          card.querySelector(`.opt-btn[data-orig-index="${chosenOrigIndex}"]`)?.classList.add("wrong");
        }
        card.querySelector(`.opt-btn[data-orig-index="${validCorrectIdx}"]`)?.classList.add("correct");
      }

      const reviewParts = [];
      if (q.glossaryTermId) {
        if (!glossaryIndex.byId.has(String(q.glossaryTermId).toLowerCase())) {
          recordWarning(`Unresolved glossaryTermId "${q.glossaryTermId}" on "${item.key}".`);
        }
        reviewParts.push(
          `<button type="button" class="glossary-chip" data-term-id="${escapeHtml(q.glossaryTermId)}">Review Term</button>`
        );
      }
      if (q.reviewNodeId) {
        reviewParts.push(
          `<a class="inline-link" href="${getPageUrl("quiz.html", q.reviewNodeId)}">Review Topic</a>`
        );
      }

      feedback.hidden = false;
      feedback.innerHTML = `${isCorrect ? "Correct." : "Incorrect."} ${escapeHtml(q.explanation || "")} ${reviewParts.join(" ")}`;
    });

    const pct = Math.round((correctCount / activePool.length) * 100);
    bannerEl.hidden = false;
    bannerEl.innerHTML = `<strong>Score: ${correctCount} / ${activePool.length} (${pct}%)</strong>`;

    recordQuizMastery(activeNode.id, pct, correctCount, activePool.length);
    deps.rebuildTree?.();

    resetBtn.hidden = false;
    if (retryMissedBtn) {
      retryMissedBtn.hidden = lastMissedPool.length === 0;
      retryMissedBtn.textContent = `Retry Missed Questions (${lastMissedPool.length})`;
    }
  });

  retryMissedBtn?.addEventListener("click", () => {
    if (!lastMissedPool.length) return;
    bannerEl.hidden = true;
    retryMissedBtn.hidden = true;
    drawPool(lastMissedPool);
  });

  resetBtn.addEventListener("click", () => {
    bannerEl.hidden = true;
    resetBtn.hidden = true;
    if (retryMissedBtn) retryMissedBtn.hidden = true;
    drawPool(questions.map((q, origQIdx) => ({ q, key: q.id || `q_${origQIdx}`, origQIdx })));
  });
}
