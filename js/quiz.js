/* =========================================================
   quiz.js – quiz logic and score calculation (Member 3)
   Flow: choose level → 5 questions → results.
   Points are saved ONCE at the end (Rewards.finishQuiz).
   ========================================================= */
(function () {
  const QUESTIONS_PER_ROUND = 5;
  const LETTERS = ["A", "B", "C", "D"];

  const views = {
    levels: document.getElementById("view-levels"),
    play: document.getElementById("view-play"),
    result: document.getElementById("view-result")
  };
  function show(name) {
    Object.keys(views).forEach(k => views[k].classList.toggle("hidden", k !== name));
    window.scrollTo({ top: 0 });
  }

  // The current game's state
  let state = null;

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // ---------- LEVEL SELECTION ----------
  function renderLevels() {
    const p = AstroStore.get();
    document.getElementById("level-grid").innerHTML = Object.keys(QUIZ_LEVELS).map((key, i) => {
      const L = QUIZ_LEVELS[key];
      const best = p.quizBest[key];
      return `
        <button class="card card-link level-card rise" style="--accent:${L.color};animation-delay:${i * 0.08}s" data-level="${key}" type="button">
          <span class="level-icon">${L.icon}</span>
          <h3>${L.label}</h3>
          <p>${L.blurb}</p>
          <div class="level-meta">
            <span>+${Rewards.QUIZ_POINTS[key]} pts / answer</span>
            <span>${best === null ? "Not played yet" : `Best: ${best}/${QUESTIONS_PER_ROUND}`}</span>
          </div>
        </button>`;
    }).join("");
    document.querySelectorAll(".level-card").forEach(c => c.addEventListener("click", () => startQuiz(c.dataset.level)));
    show("levels");
  }

  // ---------- START A ROUND ----------
  function startQuiz(level) {
    const L = QUIZ_LEVELS[level];
    // pick 5 random questions, and shuffle each question's answers
    const picked = shuffle(L.questions).slice(0, QUESTIONS_PER_ROUND).map(q => {
      const correctText = q.options[q.answer];
      const options = shuffle(q.options);
      return { q: q.q, options, answerIndex: options.indexOf(correctText), why: q.why };
    });
    state = { level, questions: picked, index: 0, correct: 0, answered: false, log: [], streak: 0, bonus: 0, bestCombo: 0, lifeline: true };

    const pill = document.getElementById("level-pill");
    pill.textContent = `${L.icon} ${L.label} level`;
    pill.style.cssText = `background:${L.color}33;color:${L.color};border:1px solid ${L.color}`;
    show("play");
    renderQuestion();
  }

  // ---------- SHOW ONE QUESTION ----------
  function renderQuestion() {
    const q = state.questions[state.index];
    state.answered = false;
    document.getElementById("q-count").textContent = `Question ${state.index + 1} of ${state.questions.length}`;
    document.getElementById("q-text").textContent = q.q;
    document.getElementById("quiz-bar").style.width = (state.index / state.questions.length) * 100 + "%";
    updateScore();
    const ll = document.getElementById("lifeline-btn");
    ll.disabled = !state.lifeline;
    ll.textContent = state.lifeline ? "✂️ 50:50 helper" : "✂️ Helper used";

    const choices = document.getElementById("choices");
    choices.innerHTML = q.options.map((text, i) => `
      <button class="choice" type="button" data-i="${i}">
        <span class="letter">${LETTERS[i]}</span><span class="text"></span><span class="mark"></span>
      </button>`).join("");
    // set text with textContent so special characters can never break the page
    choices.querySelectorAll(".choice").forEach((btn, i) => {
      btn.querySelector(".text").textContent = q.options[i];
      btn.addEventListener("click", () => answer(i));
    });

    document.getElementById("feedback").classList.add("hidden");
    document.getElementById("next-btn").classList.add("hidden");
  }

  function updateScore() {
    const pts = state.correct * Rewards.QUIZ_POINTS[state.level] + state.bonus;
    document.getElementById("live-score").textContent = pts;
    const c = document.getElementById("combo");
    c.textContent = state.streak >= 2 ? `🔥 ${state.streak} in a row!` : "";
  }

  // 50:50 helper: hides two wrong answers (once per round)
  document.getElementById("lifeline-btn").addEventListener("click", () => {
    if (!state || state.answered || !state.lifeline) return;
    state.lifeline = false;
    const q = state.questions[state.index];
    const wrong = [0, 1, 2, 3].filter(i => i !== q.answerIndex).sort(() => Math.random() - 0.5).slice(0, 2);
    document.querySelectorAll(".choice").forEach((btn, i) => {
      if (wrong.includes(i)) { btn.disabled = true; btn.classList.add("removed"); btn.setAttribute("aria-hidden", "true"); }
    });
    const ll = document.getElementById("lifeline-btn");
    ll.disabled = true;
    ll.textContent = "✂️ Helper used";
  });

  // ---------- CHECK AN ANSWER (instant feedback) ----------
  function answer(i) {
    if (state.answered) return;           // ignore double clicks
    state.answered = true;
    const q = state.questions[state.index];
    const isRight = i === q.answerIndex;
    let comboBonus = 0;
    if (isRight) {
      state.correct++;
      state.streak++;
      state.bestCombo = Math.max(state.bestCombo, state.streak);
      if (state.streak >= 3) { comboBonus = Rewards.COMBO_POINTS; state.bonus += comboBonus; }
    } else state.streak = 0;
    state.log.push({ q: q.q, correctText: q.options[q.answerIndex], right: isRight });

    document.querySelectorAll(".choice").forEach((btn, idx) => {
      btn.disabled = true;
      if (idx === q.answerIndex) { btn.classList.add("correct"); btn.querySelector(".mark").textContent = "✅"; }
      else if (idx === i) { btn.classList.add("wrong"); btn.querySelector(".mark").textContent = "❌"; }
    });

    const fb = document.getElementById("feedback");
    const pts = Rewards.QUIZ_POINTS[state.level];
    fb.className = "feedback " + (isRight ? "good" : "bad");
    fb.innerHTML = `<b>${isRight ? `🎉 Correct! +${pts} points${comboBonus ? ` 🔥 +${comboBonus} combo bonus!` : ""}` : "😮 Not quite!"}</b><span></span>`;
    fb.querySelector("span").textContent = (isRight ? "" : `The answer is "${q.options[q.answerIndex]}". `) + q.why;
    updateScore();

    const next = document.getElementById("next-btn");
    next.textContent = state.index === state.questions.length - 1 ? "See my results 🏁" : "Next ➜";
    next.classList.remove("hidden");
    next.focus();
  }

  document.getElementById("next-btn").addEventListener("click", () => {
    if (!state || !state.answered) return;
    state.index++;
    if (state.index >= state.questions.length) finish();
    else renderQuestion();
  });

  document.getElementById("quit-btn").addEventListener("click", () => {
    if (state && state.index > 0 && !confirm("Quit this quiz? Your score for this round will not be saved.")) return;
    state = null;
    renderLevels();
  });

  // ---------- FINAL RESULTS ----------
  function finish() {
    const total = state.questions.length;
    const level = state.level;
    const correct = state.correct;
    const res = Rewards.finishQuiz(level, correct, total, state.bonus);
    refreshNavStats();

    const ratio = correct / total;
    const stars = ratio === 1 ? 3 : ratio >= 0.6 ? 2 : ratio > 0 ? 1 : 0;
    const message = ratio === 1 ? "🏆 Perfect! You are a space genius!"
      : ratio >= 0.6 ? "🚀 Great flying, astronaut!"
      : ratio > 0 ? "🌱 Good try! Read the Learning Zone and try again."
      : "📚 Visit the Learning Zone, then come back stronger!";
    if (ratio >= 0.6) celebrate();

    const rows = state.log.map(l =>
      `<div class="result-row ${l.right ? "ok" : "no"}"><span>${l.right ? "✅" : "❌"}</span><span></span></div>`).join("");
    const badges = res.newBadges.map(b => `<span class="badge-pop">${b.icon} ${b.name}</span>`).join("");

    views.result.innerHTML = `
      <article class="card result-card rise">
        <h2>Quiz Complete!</h2>
        <div class="result-stars">${"⭐".repeat(stars)}${"☆".repeat(3 - stars)}</div>
        <div class="result-score">${correct} / ${total}</div>
        <p><b>${message}</b></p>
        <p class="reward-line" style="margin-top:8px">🏆 You earned <b>+${res.points}</b> points (${Rewards.QUIZ_POINTS[level]} per correct answer${state.bonus ? ` + ${state.bonus} combo bonus 🔥` : ""})</p>
        ${state.bestCombo >= 2 ? `<p class="muted">Best streak this round: ${state.bestCombo} in a row</p>` : ""}
        ${badges ? `<div>${badges}</div>` : ""}
        <div class="result-list" id="result-list">${rows}</div>
        <div class="result-actions">
          <button class="btn btn-orange" id="again-btn" type="button">🔁 Play again</button>
          <button class="btn btn-teal" id="levels-btn" type="button">Choose level</button>
          <a class="btn btn-ghost" href="profile.html">👩‍🚀 My profile</a>
        </div>
      </article>`;
    // fill question text safely
    views.result.querySelectorAll("#result-list .result-row").forEach((row, i) => {
      const l = state.log[i];
      row.lastElementChild.textContent = l.right ? l.q : `${l.q} → ${l.correctText}`;
    });
    document.getElementById("again-btn").addEventListener("click", () => startQuiz(level));
    document.getElementById("levels-btn").addEventListener("click", renderLevels);
    show("result");
  }

  renderLevels();
})();
