/* =========================================================
   home.js – makes the home dashboard come alive (Member 1 + 4)
   ========================================================= */
(function () {
  // ---------- Fun facts (SPACE_FACTS lives in glossary-data.js) ----------
  const FACTS = SPACE_FACTS;

  const player = AstroStore.get();

  // ---------- Name + rank ----------
  function renderPlayer() {
    const p = AstroStore.get();
    document.getElementById("player-name").textContent = p.name;
    const h = new Date().getHours();
    document.getElementById("greet").textContent = h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening";
    const sl = document.getElementById("streak-line");
    if (sl) sl.textContent = p.streak > 0 ? `🔥 ${p.streak}-day streak · best ${p.bestStreak}` : "";
    const r = Rewards.rank(p);
    document.getElementById("hero-rank").textContent = `${r.current.icon} Rank: ${r.current.name}`;
  }

  // ---------- Progress numbers ----------
  function renderProgress() {
    const p = AstroStore.get();
    const total = MISSIONS.length;
    const done = p.completedMissions.length;
    document.getElementById("mission-count").textContent = `${done} / ${total}`;
    document.getElementById("stat-stars").textContent = p.stars;
    document.getElementById("stat-points").textContent = p.points;
    document.getElementById("stat-badges").textContent = p.badges.length;
    const lp = Rewards.learningProgress(p);
    document.getElementById("learn-pct").textContent = lp.percent + "%";
    // small delay so the bars animate from 0
    setTimeout(() => {
      document.getElementById("mission-bar").style.width = (done / total) * 100 + "%";
      document.getElementById("learn-bar").style.width = lp.percent + "%";
    }, 250);

    // "Start Training" jumps to the next mission that is not finished
    const next = MISSIONS.find(m => !p.completedMissions.includes(m.id));
    const btn = document.getElementById("start-btn");
    if (next) {
      btn.href = "missions.html#" + next.id;
      btn.textContent = done === 0 ? "🚀 Start Training" : `🚀 Next: ${next.title}`;
    } else {
      btn.href = "missions.html";
      btn.textContent = "🏆 All missions done! Replay";
    }
  }

  // ---------- Daily fact ----------
  function dayNumber() {
    const now = new Date();
    return Math.floor((now - new Date(now.getFullYear(), 0, 0)) / 86400000);
  }
  let factIndex = dayNumber() % FACTS.length;
  function showFact() { document.getElementById("daily-fact").textContent = FACTS[factIndex]; }
  document.getElementById("new-fact").addEventListener("click", () => {
    factIndex = (factIndex + 1) % FACTS.length;
    showFact();
  });

  // ---------- Cosmo the astronaut ----------
  document.getElementById("hero-astronaut").innerHTML = Art.astronaut(250, player.suit);
  const lines = ["Hi there! Tap Start Training! 👋", "Did you know? Space is silent! 🤫", "Let's earn some stars! ⭐", "3… 2… 1… Blast off! 🚀"];
  let lineIndex = 0;
  setInterval(() => {
    lineIndex = (lineIndex + 1) % lines.length;
    document.getElementById("speech").textContent = lines[lineIndex];
  }, 5000);

  // ---------- Daily Challenge: same question all day, +5 points ----------
  function renderDaily() {
    const box = document.getElementById("daily-body");
    const p = AstroStore.get();
    const all = [];
    Object.keys(QUIZ_LEVELS).forEach(k => QUIZ_LEVELS[k].questions.forEach(q => all.push(q)));
    const t = AstroStore.today();
    let seed = 0;
    for (const ch of t) seed = (seed * 31 + ch.charCodeAt(0)) % 100003;
    const q = all[seed % all.length];
    if (p.dailyDone === t) {
      box.innerHTML = `<p class="fact-text">✅ Challenge done for today! Come back tomorrow for a new one.</p>
        <p class="muted">Today's question: ${escapeHTML(q.q)}<br><b>Answer: ${escapeHTML(q.options[q.answer])}</b></p>`;
      return;
    }
    const opts = q.options.map((text, i) => ({ text, ok: i === q.answer }));
    // fixed order for the day, so it does not jump around on refresh
    opts.sort((a, b) => ((a.text.length * 7 + seed) % 13) - ((b.text.length * 7 + seed) % 13));
    box.innerHTML = `<p class="fact-text">${escapeHTML(q.q)}</p><div class="daily-opts"></div><p id="daily-msg" class="muted" role="status"></p>`;
    const holder = box.querySelector(".daily-opts");
    opts.forEach(o => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "pick-btn";
      b.textContent = o.text;
      b.addEventListener("click", () => {
        holder.querySelectorAll("button").forEach(x => { x.disabled = true; });
        const res = Rewards.dailyAnswer(o.ok);
        b.classList.add(o.ok ? "correct" : "wrong");
        if (!o.ok) holder.querySelectorAll("button").forEach((x, i) => { if (opts[i].ok) x.classList.add("correct"); });
        document.getElementById("daily-msg").textContent = (o.ok ? `🎉 Correct! +${res.points} points. ` : "😮 Not quite. ") + q.why;
        if (o.ok) celebrate();
        refreshNavStats();
        renderProgress();
      });
      holder.appendChild(b);
    });
  }

  // ---------- Ask for the player's name (first visit only) ----------
  function askName() {
    if (player.nameAsked) return;
    const modal = openModal(`
      <div style="font-size:3.5rem">🧑‍🚀</div>
      <h2>Welcome to AstroBase!</h2>
      <p class="muted">What should Mission Control call you?</p>
      <input type="text" id="name-input" maxlength="16" placeholder="Your astronaut name" aria-label="Your name" autocomplete="off">
      <div class="btn-row"><button class="btn btn-orange" id="name-save" type="button">Let's go! 🚀</button></div>`);
    const input = modal.querySelector("#name-input");
    input.focus();
    function save() {
      const name = input.value.trim() || "Cadet";
      AstroStore.update(p => { p.name = name; p.nameAsked = true; });
      closeModal();
      renderPlayer();
      showToast(`Welcome aboard, ${name}! 🚀`);
      setTimeout(() => Tour.start(), 600);
    }
    modal.querySelector("#name-save").addEventListener("click", save);
    input.addEventListener("keydown", e => { if (e.key === "Enter") save(); });
  }

  // ---------- NASA Picture of the Day ----------
  async function loadAPOD() {
    const body = document.getElementById("apod-body");
    const tag = document.getElementById("apod-tag");
    body.innerHTML = '<div class="skeleton" role="status">🛰️ Contacting NASA…</div>';
    const apod = await NASA.getAPOD();

    let media;
    if (apod.media_type === "image" && apod.url) {
      media = `<img src="${escapeHTML(apod.url)}" alt="${escapeHTML(apod.title)}" loading="lazy">`;
    } else if (apod.media_type === "video") {
      const thumb = apod.thumbnail_url ? `<img src="${escapeHTML(apod.thumbnail_url)}" alt="Video thumbnail: ${escapeHTML(apod.title)}">` : '<div class="apod-emoji">🎬</div>';
      media = thumb;
    } else {
      media = `<div class="apod-emoji">${apod.emoji || "🌌"}</div>`;
    }

    const text = apod.explanation || "";
    const short = text.length > 340 ? text.slice(0, 340).replace(/\s+\S*$/, "") + "…" : text;
    const credit = apod.copyright ? `<p class="apod-date">📷 Credit: ${escapeHTML(apod.copyright.trim())}</p>` : "";
    const watch = apod.media_type === "video" && apod.url
      ? `<a class="btn btn-small btn-teal" href="${escapeHTML(apod.url)}" target="_blank" rel="noopener">▶ Watch the video</a>` : "";

    if (apod.fallback) {
      tag.className = "tag tag-sample";
      tag.textContent = "📦 Sample content (offline)";
    } else {
      tag.className = "tag tag-real";
      tag.textContent = "🛰️ Real NASA Data";
    }

    body.innerHTML = `
      <div class="apod-media">${media}</div>
      <div class="apod-text">
        ${apod.fallback ? '<p class="notice">⚠️ Could not reach NASA right now, so here is a sample.</p>' : ""}
        <h3>${escapeHTML(apod.title)}</h3>
        <p class="apod-date">${escapeHTML(apod.date || "")}</p>
        <p>${escapeHTML(short)}</p>
        ${credit}
        <div class="apod-actions">
          ${apod.fallback ? '<button class="btn btn-small btn-orange" id="apod-retry" type="button">🔄 Try again</button>' : ""}
          ${watch}
        </div>
      </div>`;
    const retry = document.getElementById("apod-retry");
    if (retry) retry.addEventListener("click", () => {
      try { localStorage.removeItem("astrobase_apod"); } catch (e) { /* ignore */ }
      loadAPOD();
    });
  }

  renderPlayer();
  renderProgress();
  showFact();
  renderDaily();
  askName();
  if (player.nameAsked && !player.tourDone) setTimeout(() => Tour.start(), 800);
  loadAPOD();
})();
