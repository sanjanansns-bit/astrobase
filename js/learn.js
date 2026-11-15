/* =========================================================
   learn.js – the Space Learning Zone page (Member 2)
   Uses data from learn-data.js and photos from nasa.js
   ========================================================= */
(function () {
  const listView = document.getElementById("topic-list");
  const detailView = document.getElementById("topic-detail");
  const grid = document.getElementById("topic-grid");

  // Safety check: Rewards needs to know how many topics exist
  if (TOPICS.length !== Rewards.TOPIC_TOTAL) console.warn("TOPIC_TOTAL in rewards.js should be", TOPICS.length);

  // ---------- helpers ----------
  function topicText(t) { return t.paragraphs.join(" ") + " " + t.facts.map(f => f.text).join(" ") + " " + t.didYouKnow; }
  function readMinutes(t) { return Math.max(1, Math.round(topicText(t).split(/\s+/).length / 100)); }
  let readingNow = false;

  // ---------- LIST VIEW ----------
  function renderList() {
    const p = AstroStore.get();
    document.getElementById("learned-count").textContent = `${p.learnedTopics.length} / ${TOPICS.length}`;
    setTimeout(() => {
      document.getElementById("learned-bar").style.width = (p.learnedTopics.length / TOPICS.length) * 100 + "%";
    }, 150);

    const term = (document.getElementById("topic-search").value || "").trim().toLowerCase();
    const shown = TOPICS.filter(t => !term || (t.title + " " + t.blurb + " " + t.paragraphs.join(" ")).toLowerCase().includes(term));
    document.getElementById("no-results").classList.toggle("hidden", shown.length > 0);
    grid.innerHTML = shown.map((t, i) => `
      <button class="card card-link topic-card rise" style="--accent:${t.color};animation-delay:${i * 0.05}s"
              data-id="${t.id}" type="button" aria-label="Open topic: ${t.title}">
        ${p.learnedTopics.includes(t.id) ? '<span class="learned-flag">✓ Learned</span>' : ""}
        <span class="topic-icon">${t.icon}</span>
        <h3>${t.title}</h3>
        <p>${t.blurb}</p>
        <span class="read-time">⏱️ ${readMinutes(t)} min read</span>
      </button>`).join("");

    grid.querySelectorAll(".topic-card").forEach(card =>
      card.addEventListener("click", () => { location.hash = card.dataset.id; }));
  }

  // ---------- VISUALS for each topic ----------
  function visualFor(topic) {
    switch (topic.visual) {
      case "orbits": {
        const names = PLANETS.map(p => p.id);
        const speeds = [6, 9, 12, 16, 24, 30, 38, 46]; // seconds per lap
        const rings = names.map((n, i) =>
          `<div class="orbit" style="--s:${26 + i * 10.2}%;animation-duration:${speeds[i]}s"><span class="planet planet-${n}"></span></div>`).join("");
        return `<div class="orbit-system" role="img" aria-label="Animated diagram of the eight planets orbiting the Sun">
                  <span class="planet planet-sun orbit-sun"></span>${rings}</div>`;
      }
      case "moonsun":  return `<div class="visual-row">${Art.planet("sun", 130)}${Art.planet("moon", 80)}</div>`;
      case "stars":    return `<div style="font-size:5.5rem" class="float">🌌</div>`;
      case "astronaut":return Art.astronaut(180);
      case "rocket":   return `<div class="float">${Art.rocket(110, true)}</div>`;
      case "iss":      return `<div style="font-size:6rem" class="float">🛰️</div>`;
      case "explore":  return `<div style="font-size:6rem" class="float">🔭</div>`;
      default:         return `<div style="font-size:6rem">${topic.icon}</div>`;
    }
  }

  // ---------- Planet explorer (inside "The Eight Planets") ----------
  function planetExplorer() {
    const buttons = PLANETS.map(p => `
      <button class="planet-btn" data-planet="${p.id}" type="button" aria-label="${p.name}">
        ${Art.planet(p.id, p.size * 0.75)}${p.name}
      </button>`).join("");
    return `
      <div class="card" style="margin-bottom:20px">
        <h3>🪐 Planet Explorer <span class="tag tag-sim">🎮 Learning Tool</span></h3>
        <div class="planet-picker">${buttons}</div>
        <div id="planet-info" class="planet-info"></div>
      </div>`;
  }

  function showPlanet(id) {
    const p = PLANETS.find(x => x.id === id);
    document.querySelectorAll(".planet-btn").forEach(b => b.classList.toggle("selected", b.dataset.planet === id));
    document.getElementById("planet-info").innerHTML = `
      <div class="big-planet">${Art.planet(p.id, Math.max(90, p.size * 1.6))}</div>
      <div>
        <h3>${p.name} <span class="tag tag-real">${p.type}</span></h3>
        <div class="planet-stats">
          <div><b>Distance from Sun</b>${p.distance}</div>
          <div><b>One year</b>${p.year}</div>
          <div><b>One day</b>${p.day}</div>
          <div><b>Moons</b>${p.moons}</div>
        </div>
        <p>${p.fact}</p>
      </div>`;
  }

  // ---------- DETAIL VIEW ----------
  function openTopic(id) {
    const t = TOPICS.find(x => x.id === id);
    if (!t) { showList(); return; }
    const learned = AstroStore.get().learnedTopics.includes(t.id);

    const facts = t.facts.length ? `<div class="facts-grid">${t.facts.map(f =>
      `<div class="fact-item"><span>${f.icon}</span><span>${f.text}</span></div>`).join("")}</div>` : "";

    detailView.innerHTML = `
      <a class="btn btn-ghost btn-small" href="learn.html" id="back-link">← All topics</a>
      <div class="detail-head rise">
        <span class="big-icon">${t.icon}</span>
        <div><h1>${t.title}</h1><p class="muted">${t.blurb}</p></div>
      </div>

      <div class="detail-grid">
        <div class="card">
          ${Speech.supported ? `<button id="read-btn" class="btn btn-small btn-teal" type="button">🔊 Read to me</button> ` : ""}<span class="read-time">⏱️ ${readMinutes(t)} min read</span>
          ${t.paragraphs.map(p => `<p>${p}</p>`).join("")}
        </div>
        <div class="card visual-box">${visualFor(t)}</div>
      </div>

      ${t.id === "planets" ? planetExplorer() : ""}
      ${facts}
      <div class="dyk"><b>🤔 Did you know?</b> ${t.didYouKnow}</div>

      ${quickCheckHTML(t)}

      <div class="learn-actions">
        <button id="learn-btn" class="btn btn-learned" type="button" ${learned ? "disabled" : ""}>
          ${learned ? "✅ Learned!" : `✅ I learned this! (+${Rewards.TOPIC_POINTS} pts)`}
        </button>
        <a class="btn btn-teal" href="quiz.html">❓ Test yourself</a>
      </div>

      ${prevNextHTML(t)}

      <div class="card">
        <div class="gallery-head">
          <h3>📸 NASA Photos</h3><span id="gallery-tag" class="tag tag-real">🛰️ Real NASA Data</span>
        </div>
        <div id="gallery" class="gallery"><div class="loading-line">🛰️ Contacting NASA…</div></div>
      </div>`;

    if (t.id === "planets") {
      detailView.querySelectorAll(".planet-btn").forEach(b => b.addEventListener("click", () => showPlanet(b.dataset.planet)));
      showPlanet("earth");
    }

    function markLearned() {
      const btn = document.getElementById("learn-btn");
      const result = Rewards.learnTopic(t.id);
      btn.disabled = true;
      btn.textContent = "✅ Learned!";
      if (result.first) { showToast(`+${result.points} points! 🎉`); celebrate(); }
      refreshNavStats();
    }
    document.getElementById("learn-btn").addEventListener("click", markLearned);

    const readBtn = document.getElementById("read-btn");
    if (readBtn) readBtn.addEventListener("click", () => {
      if (readingNow) { Speech.stop(); readingNow = false; readBtn.textContent = "🔊 Read to me"; return; }
      readingNow = true;
      readBtn.textContent = "⏹ Stop reading";
      Speech.speak(t.title + ". " + topicText(t), () => { readingNow = false; readBtn.textContent = "🔊 Read to me"; });
    });

    // Quick check: a right answer also marks the topic as learned
    const qc = document.getElementById("quick-check");
    if (qc) qc.querySelectorAll("button[data-i]").forEach(b => b.addEventListener("click", () => {
      const ok = Number(b.dataset.i) === t.check.answer;
      qc.querySelectorAll("button[data-i]").forEach(x => { x.disabled = true; if (Number(x.dataset.i) === t.check.answer) x.classList.add("correct"); });
      if (!ok) b.classList.add("wrong");
      document.getElementById("qc-msg").textContent = ok ? "🎉 Correct! Great reading, astronaut." : "😮 Not quite. The right answer is highlighted. Read the facts again and try the next one!";
      if (ok && !AstroStore.get().learnedTopics.includes(t.id)) markLearned();
    }));

    loadGallery(t);
  }

  function quickCheckHTML(t) {
    if (!t.check) return "";
    return `<div class="card quick-check" id="quick-check">
      <h3>🧠 Quick check</h3>
      <p>${t.check.q}</p>
      <div class="qc-opts">${t.check.options.map((o, i) => `<button type="button" class="pick-btn" data-i="${i}">${o}</button>`).join("")}</div>
      <p id="qc-msg" class="muted" role="status">Answer right to mark this topic as learned.</p>
    </div>`;
  }
  function prevNextHTML(t) {
    const i = TOPICS.findIndex(x => x.id === t.id);
    const prev = TOPICS[i - 1], next = TOPICS[i + 1];
    return `<div class="prev-next">
      ${prev ? `<a class="btn btn-ghost btn-small" href="#${prev.id}">← ${prev.icon} ${prev.title}</a>` : "<span></span>"}
      ${next ? `<a class="btn btn-ghost btn-small" href="#${next.id}">${next.icon} ${next.title} →</a>` : "<span></span>"}
    </div>`;
  }

  async function loadGallery(topic) {
    const res = await NASA.searchImages(topic.nasaQuery, 4);
    const gallery = document.getElementById("gallery");
    const tag = document.getElementById("gallery-tag");
    if (!gallery) return; // user left the page/topic
    if (res.fallback) {
      tag.className = "tag tag-sample";
      tag.textContent = "📦 Sample content (offline)";
      gallery.innerHTML = res.photos.map(ph =>
        `<figure><div class="emoji-tile">${ph.emoji}</div><figcaption>${ph.title}</figcaption></figure>`).join("");
    } else {
      gallery.innerHTML = res.photos.map(ph =>
        `<figure><img src="${escapeHTML(ph.url)}" alt="${escapeHTML(ph.title)}" loading="lazy"><figcaption>${escapeHTML(ph.title)}</figcaption></figure>`).join("");
    }
  }

  // ---------- Switch between list and detail using the address (#id) ----------
  function showList() {
    detailView.classList.add("hidden");
    listView.classList.remove("hidden");
    renderList();
  }
  document.getElementById("topic-search").addEventListener("input", renderList);
  function route() {
    Speech.stop(); readingNow = false;
    const id = location.hash.replace("#", "");
    if (id) {
      listView.classList.add("hidden");
      detailView.classList.remove("hidden");
      openTopic(id);
      window.scrollTo({ top: 0 });
    } else {
      showList();
    }
  }
  window.addEventListener("hashchange", route);
  route();

  // The "← All topics" link has no hash, so make it work without reloading oddly
  detailView.addEventListener("click", e => {
    const link = e.target.closest("#back-link");
    if (link) { e.preventDefault(); history.pushState("", document.title, location.pathname); route(); }
  });
})();
