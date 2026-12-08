/* Reusable interactive retrieval-practice quiz component */
(function () {
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise((resolve, reject) => {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      try {
        const ok = document.execCommand("copy");
        document.body.removeChild(textarea);
        if (ok) resolve();
        else reject(new Error("execCommand copy failed"));
      } catch (err) {
        document.body.removeChild(textarea);
        reject(err);
      }
    });
  }

  function initQuiz(quizEl) {
    const questions = Array.from(quizEl.querySelectorAll(".quiz-question"));
    const summaryEl = quizEl.querySelector(".quiz-summary");
    const scoreEl = quizEl.querySelector("[data-quiz-score]");
    const resetBtn = quizEl.querySelector("[data-quiz-reset]");
    const results = new Array(questions.length).fill(null);
    let answered = 0;
    let correct = 0;
    let copyTimer = null;

    function updateScore() {
      if (!scoreEl) return;
      scoreEl.textContent = `Score: ${correct} / ${questions.length} answered (${answered} attempted)`;
    }

    function buildResultsText() {
      const title = (
        document.title ||
        document.querySelector("h1")?.textContent ||
        "Lesson Quiz"
      ).trim();
      const lines = [
        `## Quiz Results: ${title}`,
        `Score: ${correct} / ${questions.length} (${answered} / ${questions.length} attempted)`,
        "",
      ];

      questions.forEach((qEl, qIdx) => {
        const rawPrompt = (qEl.querySelector(".quiz-prompt")?.textContent || "")
          .trim()
          .replace(/\s+/g, " ");
        const promptText = rawPrompt.replace(/^\d+\.\s*/, "");
        const res = results[qIdx];

        if (!res) {
          lines.push(`${qIdx + 1}. [ ] ${promptText}`);
          lines.push("   - Unanswered");
        } else if (res.isCorrect) {
          lines.push(`${qIdx + 1}. [OK] ${promptText}`);
          lines.push(`   - Answer: ${res.selectedText}`);
        } else {
          lines.push(`${qIdx + 1}. [X] ${promptText}`);
          lines.push(`   - Picked: ${res.selectedText}`);
          lines.push(`   - Correct: ${res.correctText}`);
        }
      });

      return lines.join("\n");
    }

    // Inject "Collect results" button and results panel
    const collectBtn = document.createElement("button");
    collectBtn.className = "quiz-collect";
    collectBtn.type = "button";
    collectBtn.dataset.quizCollect = "";
    collectBtn.textContent = "Collect results";

    if (summaryEl) {
      const actionsEl = document.createElement("div");
      actionsEl.className = "quiz-actions";
      if (resetBtn && resetBtn.parentNode === summaryEl) {
        summaryEl.insertBefore(actionsEl, resetBtn);
        actionsEl.appendChild(collectBtn);
        actionsEl.appendChild(resetBtn);
      } else {
        actionsEl.appendChild(collectBtn);
        summaryEl.appendChild(actionsEl);
      }
    }

    const resultsPanel = document.createElement("div");
    resultsPanel.className = "quiz-results";
    resultsPanel.hidden = true;

    const resultsHeader = document.createElement("div");
    resultsHeader.className = "quiz-results-header";

    const resultsTitle = document.createElement("span");
    resultsTitle.className = "quiz-results-title";
    resultsTitle.textContent = "Quiz results";

    const copyBtn = document.createElement("button");
    copyBtn.className = "quiz-copy";
    copyBtn.type = "button";
    copyBtn.dataset.quizCopy = "";
    copyBtn.textContent = "Copy to clipboard";

    const outputEl = document.createElement("pre");
    outputEl.className = "quiz-results-output";
    outputEl.dataset.quizOutput = "";

    resultsHeader.appendChild(resultsTitle);
    resultsHeader.appendChild(copyBtn);
    resultsPanel.appendChild(resultsHeader);
    resultsPanel.appendChild(outputEl);
    quizEl.appendChild(resultsPanel);

    function resetCopyButton() {
      if (copyTimer) {
        clearTimeout(copyTimer);
        copyTimer = null;
      }
      copyBtn.textContent = "Copy to clipboard";
      copyBtn.classList.remove("copied");
    }

    function renderResults() {
      outputEl.textContent = buildResultsText();
      resultsPanel.hidden = false;
    }

    collectBtn.addEventListener("click", () => {
      renderResults();
      resetCopyButton();
    });

    copyBtn.addEventListener("click", () => {
      const text = outputEl.textContent || buildResultsText();
      copyText(text)
        .then(() => {
          resetCopyButton();
          copyBtn.textContent = "Copied!";
          copyBtn.classList.add("copied");
          copyTimer = setTimeout(resetCopyButton, 2000);
        })
        .catch(() => {
          resetCopyButton();
          copyBtn.textContent = "Copy failed";
          copyTimer = setTimeout(resetCopyButton, 2000);
        });
    });

    questions.forEach((qEl, qIdx) => {
      const answerIdx = Number(qEl.dataset.answer);
      const explanation = qEl.dataset.explanation || "";
      const buttons = Array.from(qEl.querySelectorAll(".quiz-choice"));
      const feedbackEl = qEl.querySelector(".quiz-feedback");

      buttons.forEach((btn, idx) => {
        btn.addEventListener("click", () => {
          if (qEl.dataset.locked === "true") return;
          qEl.dataset.locked = "true";
          answered += 1;

          buttons.forEach((b) => (b.disabled = true));
          const isCorrect = idx === answerIdx;

          results[qIdx] = {
            selectedIdx: idx,
            selectedText: btn.textContent.trim(),
            correctIdx: answerIdx,
            correctText: buttons[answerIdx]
              ? buttons[answerIdx].textContent.trim()
              : "",
            isCorrect,
          };

          if (isCorrect) {
            correct += 1;
            btn.classList.add("correct");
            feedbackEl.className = "quiz-feedback visible ok";
            feedbackEl.textContent = `Correct. ${explanation}`;
          } else {
            btn.classList.add("incorrect");
            if (buttons[answerIdx]) {
              buttons[answerIdx].classList.add("correct");
            }
            feedbackEl.className = "quiz-feedback visible bad";
            feedbackEl.textContent = `Not quite. ${explanation}`;
          }
          updateScore();
          if (!resultsPanel.hidden) {
            renderResults();
          }
        });
      });
    });

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        answered = 0;
        correct = 0;
        results.fill(null);
        questions.forEach((qEl) => {
          delete qEl.dataset.locked;
          qEl.querySelectorAll(".quiz-choice").forEach((b) => {
            b.disabled = false;
            b.classList.remove("correct", "incorrect");
          });
          const feedbackEl = qEl.querySelector(".quiz-feedback");
          if (feedbackEl) {
            feedbackEl.className = "quiz-feedback";
            feedbackEl.textContent = "";
          }
        });
        resultsPanel.hidden = true;
        outputEl.textContent = "";
        resetCopyButton();
        updateScore();
      });
    }

    updateScore();
  }

  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("[data-quiz]").forEach(initQuiz);
  });
})();
