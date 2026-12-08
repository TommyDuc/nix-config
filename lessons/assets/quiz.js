/* Reusable interactive retrieval-practice quiz & lesson results component */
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

  function normalizeText(text) {
    return (text || "").trim().replace(/\s+/g, " ");
  }

  function formatMultiline(prefix, text, continuationIndent) {
    const rawLines = text.trim().split(/\r?\n/);
    return rawLines.map((line, idx) =>
      idx === 0 ? `${prefix}${line}` : `${continuationIndent}${line}`
    );
  }

  function getNoteLabel(noteEl) {
    if (noteEl.dataset.label) {
      return normalizeText(noteEl.dataset.label);
    }
    if (noteEl.id) {
      const associated = document.querySelector(
        `label[for="${CSS.escape(noteEl.id)}"]`
      );
      if (associated) return normalizeText(associated.textContent);
    }
    const wrappingLabel = noteEl.closest("label");
    if (wrappingLabel) {
      const clone = wrappingLabel.cloneNode(true);
      clone
        .querySelectorAll("textarea, input")
        .forEach((el) => el.remove());
      const labelText = normalizeText(clone.textContent);
      if (labelText) return labelText;
    }
    if (noteEl.getAttribute("aria-label")) {
      return normalizeText(noteEl.getAttribute("aria-label"));
    }
    if (noteEl.placeholder) {
      return normalizeText(noteEl.placeholder);
    }
    return "Note";
  }

  function getChecklistItemLabel(liEl) {
    const labelEl = liEl.querySelector("label");
    if (labelEl) {
      const clone = labelEl.cloneNode(true);
      clone
        .querySelectorAll("textarea, input")
        .forEach((el) => el.remove());
      return normalizeText(clone.textContent);
    }
    const clone = liEl.cloneNode(true);
    clone
      .querySelectorAll("textarea, input, [data-hands-on-note]")
      .forEach((el) => el.remove());
    return normalizeText(clone.textContent);
  }

  function initQuiz(quizEl, onUpdate) {
    const questions = Array.from(quizEl.querySelectorAll(".quiz-question"));
    const scoreEl = quizEl.querySelector("[data-quiz-score]");
    const resetBtn = quizEl.querySelector("[data-quiz-reset]");
    const results = new Array(questions.length).fill(null);
    let answered = 0;
    let correct = 0;

    function updateScore() {
      if (!scoreEl) return;
      scoreEl.textContent = `Score: ${correct} / ${questions.length} answered (${answered} attempted)`;
    }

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
            selectedText: normalizeText(btn.textContent),
            correctIdx: answerIdx,
            correctText: buttons[answerIdx]
              ? normalizeText(buttons[answerIdx].textContent)
              : "",
            isCorrect,
          };

          if (isCorrect) {
            correct += 1;
            btn.classList.add("correct");
            if (feedbackEl) {
              feedbackEl.className = "quiz-feedback visible ok";
              feedbackEl.textContent = `Correct. ${explanation}`;
            }
          } else {
            btn.classList.add("incorrect");
            if (buttons[answerIdx]) {
              buttons[answerIdx].classList.add("correct");
            }
            if (feedbackEl) {
              feedbackEl.className = "quiz-feedback visible bad";
              feedbackEl.textContent = `Not quite. ${explanation}`;
            }
          }
          updateScore();
          onUpdate();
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
        updateScore();
        onUpdate();
      });
    }

    updateScore();

    return {
      getLines(heading) {
        const lines = [
          heading,
          `Score: ${correct} / ${questions.length} (${answered} / ${questions.length} attempted)`,
          "",
        ];

        questions.forEach((qEl, qIdx) => {
          const rawPrompt = normalizeText(
            qEl.querySelector(".quiz-prompt")?.textContent
          );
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

        return lines;
      },
    };
  }

  function buildHandsOnLines() {
    const checklistItems = Array.from(
      document.querySelectorAll(".checklist li")
    ).filter((li) => li.querySelector('input[type="checkbox"]'));

    const standaloneNotes = Array.from(
      document.querySelectorAll("[data-hands-on-note]")
    ).filter((el) => !el.closest(".checklist li"));

    const sections = [];

    if (checklistItems.length > 0) {
      const checkedCount = checklistItems.filter(
        (li) => li.querySelector('input[type="checkbox"]').checked
      ).length;

      const lines = [
        "### Hands-On",
        `Completed: ${checkedCount} / ${checklistItems.length}`,
        "",
      ];

      checklistItems.forEach((li) => {
        const checkbox = li.querySelector('input[type="checkbox"]');
        const mark = checkbox.checked ? "x" : " ";
        const label = getChecklistItemLabel(li) || "Step";
        lines.push(`- [${mark}] ${label}`);

        const nestedNotes = Array.from(
          li.querySelectorAll("[data-hands-on-note]")
        );
        nestedNotes.forEach((noteEl) => {
          const value = (noteEl.value || "").trim();
          if (!value) return;
          const noteLabel = noteEl.dataset.label
            ? normalizeText(noteEl.dataset.label)
            : "Note";
          lines.push(...formatMultiline(`  - ${noteLabel}: `, value, "    "));
        });
      });

      sections.push(lines.join("\n"));
    }

    const filledStandalone = standaloneNotes
      .map((noteEl) => ({
        label: getNoteLabel(noteEl),
        value: (noteEl.value || "").trim(),
      }))
      .filter((entry) => entry.value.length > 0);

    if (filledStandalone.length > 0) {
      const noteLines = ["### Notes", ""];
      filledStandalone.forEach(({ label, value }) => {
        noteLines.push(...formatMultiline(`- ${label}: `, value, "  "));
      });
      sections.push(noteLines.join("\n"));
    }

    return sections;
  }

  function initLessonResults() {
    const quizEls = Array.from(document.querySelectorAll("[data-quiz]"));
    const checkboxes = Array.from(
      document.querySelectorAll('.checklist li input[type="checkbox"]')
    );
    const noteEls = Array.from(
      document.querySelectorAll("[data-hands-on-note]")
    );

    if (
      quizEls.length === 0 &&
      checkboxes.length === 0 &&
      noteEls.length === 0
    ) {
      return;
    }

    let copyTimer = null;
    let outputVisible = false;

    const section = document.createElement("section");
    section.className = "lesson-results";
    section.dataset.lessonResults = "";

    const header = document.createElement("div");
    header.className = "lesson-results-header";

    const title = document.createElement("span");
    title.className = "lesson-results-title";
    title.textContent = "Lesson results";

    const actions = document.createElement("div");
    actions.className = "lesson-results-actions";

    const collectBtn = document.createElement("button");
    collectBtn.className = "quiz-collect";
    collectBtn.type = "button";
    collectBtn.dataset.resultsCollect = "";
    collectBtn.textContent = "Collect results";

    const copyBtn = document.createElement("button");
    copyBtn.className = "quiz-copy";
    copyBtn.type = "button";
    copyBtn.dataset.resultsCopy = "";
    copyBtn.textContent = "Copy to clipboard";

    const outputEl = document.createElement("pre");
    outputEl.className = "quiz-results-output";
    outputEl.dataset.resultsOutput = "";
    outputEl.hidden = true;

    actions.appendChild(collectBtn);
    actions.appendChild(copyBtn);
    header.appendChild(title);
    header.appendChild(actions);
    section.appendChild(header);
    section.appendChild(outputEl);

    const mainEl = document.querySelector("main");
    const footerEl = mainEl ? mainEl.querySelector("footer.lesson-footer") : null;
    if (mainEl && footerEl) {
      mainEl.insertBefore(section, footerEl);
    } else if (mainEl) {
      mainEl.appendChild(section);
    } else {
      document.body.appendChild(section);
    }

    const quizInstances = quizEls.map((quizEl) =>
      initQuiz(quizEl, () => {
        if (outputVisible) renderResults();
      })
    );

    function buildResultsText() {
      const pageTitle = normalizeText(
        document.title ||
          document.querySelector("h1")?.textContent ||
          "Lesson"
      );
      const blocks = [`## Lesson Results: ${pageTitle}`];

      quizInstances.forEach((quiz, idx) => {
        const heading =
          quizInstances.length > 1 ? `### Quiz ${idx + 1}` : "### Quiz";
        blocks.push(quiz.getLines(heading).join("\n"));
      });

      blocks.push(...buildHandsOnLines());
      return blocks.join("\n\n");
    }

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
      outputEl.hidden = false;
      outputVisible = true;
    }

    collectBtn.addEventListener("click", () => {
      renderResults();
      resetCopyButton();
    });

    copyBtn.addEventListener("click", () => {
      renderResults();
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

    checkboxes.forEach((cb) => {
      cb.addEventListener("change", () => {
        if (outputVisible) renderResults();
      });
    });

    noteEls.forEach((noteEl) => {
      noteEl.addEventListener("input", () => {
        if (outputVisible) renderResults();
      });
    });
  }

  document.addEventListener("DOMContentLoaded", initLessonResults);
})();
