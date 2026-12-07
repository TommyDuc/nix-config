/* Reusable interactive retrieval-practice quiz component */
(function () {
  function initQuiz(quizEl) {
    const questions = Array.from(quizEl.querySelectorAll(".quiz-question"));
    const scoreEl = quizEl.querySelector("[data-quiz-score]");
    const resetBtn = quizEl.querySelector("[data-quiz-reset]");
    let answered = 0;
    let correct = 0;

    function updateScore() {
      if (!scoreEl) return;
      scoreEl.textContent = `Score: ${correct} / ${questions.length} answered (${answered} attempted)`;
    }

    questions.forEach((qEl) => {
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
        });
      });
    });

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        answered = 0;
        correct = 0;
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
      });
    }

    updateScore();
  }

  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("[data-quiz]").forEach(initQuiz);
  });
})();
