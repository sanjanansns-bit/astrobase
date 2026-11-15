/* =========================================================
   missions.js – mission list, mission pages and the 5 games (Member 3)
   Text for each mission is in missions-data.js.
   Rewards are handled by rewards.js (Rewards.completeMission).
   ---------------------------------------------------------
   Every game is a function:  game(area, finish)
     area   = the <div> where the game draws itself
     finish = call finish(mistakes) when the player wins
   It returns a cleanup() function that stops timers/keys.
   ========================================================= */
(function () {
  const listView = document.getElementById("mission-list");
  const detailView = document.getElementById("mission-detail");
  const PLANET_ORDER = ["mercury", "venus", "earth", "mars", "jupiter", "saturn", "uranus", "neptune"];
  let cleanup = null; // stops the running game when the player leaves

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  const starText = n => "⭐".repeat(n) + "☆".repeat(3 - n);

  /* =====================================================
     GAME 1 – Moon Explorer: click the moon rocks in time
     ===================================================== */
  function moonGame(area, finish) {
    const GOAL = 5;
    let collected = 0, missed = 0, timers = [], running = false;
    area.innerHTML = `
      <div class="hud"><span>🪨 Samples: <b id="m-count">0</b> / ${GOAL}</span><span>💨 Missed: <b id="m-miss">0</b></span></div>
      <div class="moon-field" id="moon-field"><button class="btn btn-orange" id="moon-start" type="button">▶ Start Moonwalk</button></div>
      <p class="hint">Click each rock 🪨 before it disappears!</p>`;
    const field = area.querySelector("#moon-field");
    const clearTimers = () => { timers.forEach(clearTimeout); timers = []; };

    function spawn() {
      if (!running) return;
      const rock = document.createElement("button");
      rock.className = "moon-rock";
      rock.type = "button";
      rock.setAttribute("aria-label", "Moon rock sample");
      rock.textContent = "🪨";
      rock.style.left = 6 + Math.random() * 80 + "%";
      rock.style.top = 8 + Math.random() * 66 + "%";
      field.appendChild(rock);

      let handled = false;
      rock.addEventListener("click", () => {
        if (handled || !running) return;
        handled = true;
        rock.remove();
        collected++;
        area.querySelector("#m-count").textContent = collected;
        if (collected >= GOAL) { running = false; clearTimers(); finish(missed); return; }
        timers.push(setTimeout(spawn, 350));
      });
      timers.push(setTimeout(() => {          // too slow → missed
        if (handled || !running) return;
        handled = true;
        rock.remove();
        missed++;
        area.querySelector("#m-miss").textContent = missed;
        timers.push(setTimeout(spawn, 350));
      }, 2300));
    }

    area.querySelector("#moon-start").addEventListener("click", e => {
      e.target.remove();
      running = true;
      spawn();
    });
    return () => { running = false; clearTimers(); };
  }

  /* =====================================================
     GAME 2 – Mars Rover: drive to the sample
     ===================================================== */
  function marsGame(area, finish) {
    const SIZE = 6;
    const rocks = ["1,1", "1,3", "2,1", "2,3", "3,3", "3,4", "4,1", "4,2", "5,3"]; // "row,col"
    const goal = [5, 5];
    let row = 0, col = 0, bumps = 0, done = false;

    area.innerHTML = `
      <div class="hud"><span>💥 Bumps: <b id="bumps">0</b></span></div>
      <div class="mars-wrap">
        <div class="mars-grid" id="mars-grid" role="img" aria-label="Mars map with a rover, boulders and a science sample"></div>
        <div class="dpad">
          <button class="btn up" type="button" data-d="up" aria-label="Move up">⬆️</button>
          <button class="btn left" type="button" data-d="left" aria-label="Move left">⬅️</button>
          <button class="btn right" type="button" data-d="right" aria-label="Move right">➡️</button>
          <button class="btn down" type="button" data-d="down" aria-label="Move down">⬇️</button>
        </div>
      </div>
      <p class="msg" id="mars-msg">Drive the rover 🤖 to the sample 🧪!</p>
      <p class="hint">Tip: you can also use your keyboard arrow keys.</p>`;

    function draw() {
      let html = "";
      for (let r = 0; r < SIZE; r++) for (let c = 0; c < SIZE; c++) {
        let icon = "";
        if (r === row && c === col) icon = "🤖";
        else if (r === goal[0] && c === goal[1]) icon = "🧪";
        else if (rocks.includes(r + "," + c)) icon = "🪨";
        html += `<div class="mars-cell ${r === row && c === col ? "rover" : ""}">${icon}</div>`;
      }
      area.querySelector("#mars-grid").innerHTML = html;
    }

    function move(dir) {
      if (done) return;
      const dr = { up: -1, down: 1, left: 0, right: 0 }[dir];
      const dc = { up: 0, down: 0, left: -1, right: 1 }[dir];
      const nr = row + dr, nc = col + dc;
      const msg = area.querySelector("#mars-msg");
      if (nr < 0 || nc < 0 || nr >= SIZE || nc >= SIZE || rocks.includes(nr + "," + nc)) {
        bumps++;
        area.querySelector("#bumps").textContent = bumps;
        msg.textContent = nr < 0 || nc < 0 || nr >= SIZE || nc >= SIZE ? "💥 That's the edge of the map!" : "💥 Bump! A boulder is in the way!";
        const g = area.querySelector("#mars-grid");
        g.classList.remove("shake"); void g.offsetWidth; g.classList.add("shake");
        return;
      }
      row = nr; col = nc;
      msg.textContent = "Rolling along…";
      draw();
      if (row === goal[0] && col === goal[1]) { done = true; finish(bumps); }
    }

    area.querySelectorAll(".dpad button").forEach(b => b.addEventListener("click", () => move(b.dataset.d)));
    function onKey(e) {
      const map = { ArrowUp: "up", ArrowDown: "down", ArrowLeft: "left", ArrowRight: "right" };
      if (map[e.key]) { e.preventDefault(); move(map[e.key]); }
    }
    document.addEventListener("keydown", onKey);
    draw();
    return () => document.removeEventListener("keydown", onKey);
  }

  /* =====================================================
     GAME 3 – Solar System Explorer: put planets in order
     ===================================================== */
  function solarGame(area, finish) {
    let next = 0, mistakes = 0, done = false;
    area.innerHTML = `
      <div class="hud"><span>❌ Mistakes: <b id="s-miss">0</b></span><button class="btn btn-small btn-ghost" id="s-hint" type="button">💡 Hint</button></div>
      <div class="order-line" id="order-line"></div>
      <div class="order-pick" id="order-pick"></div>
      <p class="msg" id="s-msg">Which planet is closest to the Sun?</p>`;
    const line = area.querySelector("#order-line");
    const pick = area.querySelector("#order-pick");
    const msg = area.querySelector("#s-msg");
    line.innerHTML = `<div class="order-slot">${Art.planet("sun", 56)}<span>Sun</span></div>`;

    shuffle(PLANET_ORDER).forEach(id => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "pick-btn";
      b.dataset.planet = id;
      b.innerHTML = `${Art.planet(id, 50)}<br>${id[0].toUpperCase() + id.slice(1)}`;
      pick.appendChild(b);
    });

    pick.addEventListener("click", e => {
      const b = e.target.closest(".pick-btn");
      if (!b || done) return;
      if (b.dataset.planet === PLANET_ORDER[next]) {
        const slot = document.createElement("div");
        slot.className = "order-slot";
        slot.innerHTML = `${Art.planet(b.dataset.planet, 44)}<span>${next + 1}</span>`;
        line.appendChild(slot);
        b.remove();
        next++;
        if (next === PLANET_ORDER.length) { done = true; msg.textContent = "🎉 All planets in order!"; finish(mistakes); }
        else msg.textContent = "Great! Which planet comes next?";
      } else {
        mistakes++;
        area.querySelector("#s-miss").textContent = mistakes;
        msg.textContent = "Not that one, try again!";
        b.classList.remove("shake"); void b.offsetWidth; b.classList.add("shake");
      }
    });

    area.querySelector("#s-hint").addEventListener("click", () => {
      if (done) return;
      mistakes++;
      area.querySelector("#s-miss").textContent = mistakes;
      const n = PLANET_ORDER[next];
      msg.textContent = `💡 The next planet starts with "${n[0].toUpperCase()}" and has ${n.length} letters.`;
    });
    return () => {};
  }

  /* =====================================================
     GAME 4 – Rocket Launch: checklist, countdown, liftoff
     ===================================================== */
  function rocketGame(area, finish) {
    const good = ["⛽ Fuel tanks are full", "👨‍🚀 Crew belted in their seats", "📡 Radio check with Mission Control", "🧭 Navigation computer is set", "🌤️ Weather is clear"];
    const bad = ["🍕 Order pizza for the rocket", "🎈 Tie balloons to the rocket"];
    let checked = 0, mistakes = 0, timers = [];

    area.innerHTML = `
      <div class="hud"><span>✅ Checks: <b id="r-count">0</b> / ${good.length}</span><span>❌ Mistakes: <b id="r-miss">0</b></span></div>
      <div class="rocket-layout">
        <div>
          <div class="check-list" id="check-list"></div>
          <p class="msg" id="r-msg">Click the items a real rocket needs.</p>
          <div class="center"><button class="btn btn-orange btn-big" id="launch-btn" type="button" disabled>🔥 LAUNCH!</button></div>
        </div>
        <div class="pad" id="pad">
          <div class="rocket-wrap">${Art.rocket(90, true)}</div>
          <div class="countdown" id="countdown"></div>
        </div>
      </div>`;
    const list = area.querySelector("#check-list");
    shuffle(good.concat(bad)).forEach(text => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "check-item";
      b.dataset.good = good.includes(text) ? "1" : "0";
      b.textContent = text;
      list.appendChild(b);
    });

    list.addEventListener("click", e => {
      const b = e.target.closest(".check-item");
      if (!b || b.classList.contains("checked")) return;
      const msg = area.querySelector("#r-msg");
      if (b.dataset.good === "1") {
        b.classList.add("checked");
        checked++;
        area.querySelector("#r-count").textContent = checked;
        msg.textContent = "Check complete! 👍";
        if (checked === good.length) {
          area.querySelector("#launch-btn").disabled = false;
          msg.textContent = "All systems GO! Press LAUNCH!";
        }
      } else {
        mistakes++;
        area.querySelector("#r-miss").textContent = mistakes;
        msg.textContent = "😅 That is not on a launch checklist!";
        b.classList.remove("shake"); void b.offsetWidth; b.classList.add("shake");
      }
    });

    area.querySelector("#launch-btn").addEventListener("click", e => {
      e.target.disabled = true;
      list.querySelectorAll("button").forEach(b => (b.disabled = true));
      const cd = area.querySelector("#countdown");
      [5, 4, 3, 2, 1].forEach((n, i) => timers.push(setTimeout(() => { cd.textContent = n; }, i * 800)));
      timers.push(setTimeout(() => { cd.textContent = "🚀"; area.querySelector("#pad").classList.add("launching"); }, 4000));
      timers.push(setTimeout(() => { cd.textContent = ""; finish(mistakes); }, 6200));
    });
    return () => timers.forEach(clearTimeout);
  }

  /* =====================================================
     GAME 5 – Space Station: match parts to their jobs
     ===================================================== */
  function stationGame(area, finish) {
    const pairs = [
      { id: "solar", part: "☀️ Solar panels", job: "Turn sunlight into electricity" },
      { id: "arm", part: "🦾 Robotic arm (Canadarm2)", job: "Grabs visiting spacecraft and moves equipment" },
      { id: "cupola", part: "🪟 The Cupola", job: "A dome of windows for viewing Earth" },
      { id: "treadmill", part: "🏃 Treadmill", job: "Exercise keeps bones and muscles strong" },
      { id: "suit", part: "🧑‍🚀 Spacesuit", job: "Protects astronauts during spacewalks" }
    ];
    let selected = null, matched = 0, mistakes = 0;
    area.innerHTML = `
      <div class="hud"><span>🔗 Matched: <b id="st-count">0</b> / ${pairs.length}</span><span>❌ Mistakes: <b id="st-miss">0</b></span></div>
      <div class="match-grid">
        <div class="match-col" id="col-parts"></div>
        <div class="match-col" id="col-jobs"></div>
      </div>
      <p class="msg" id="st-msg">Click a part, then click its job.</p>`;
    const makeBtn = (p, type) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "match-btn";
      b.dataset.id = p.id;
      b.dataset.type = type;
      b.textContent = type === "part" ? p.part : p.job;
      return b;
    };
    pairs.forEach(p => area.querySelector("#col-parts").appendChild(makeBtn(p, "part")));
    shuffle(pairs).forEach(p => area.querySelector("#col-jobs").appendChild(makeBtn(p, "job")));

    area.addEventListener("click", e => {
      const b = e.target.closest(".match-btn");
      if (!b || b.classList.contains("matched")) return;
      const msg = area.querySelector("#st-msg");
      if (b.dataset.type === "part") {          // choosing a part
        area.querySelectorAll('.match-btn[data-type="part"]').forEach(x => x.classList.remove("selected"));
        b.classList.add("selected");
        selected = b;
        msg.textContent = "Now click the matching job →";
        return;
      }
      if (!selected) { msg.textContent = "Pick a part on the left first!"; return; }
      if (selected.dataset.id === b.dataset.id) {   // correct match
        selected.classList.remove("selected");
        selected.classList.add("matched");
        b.classList.add("matched");
        selected = null;
        matched++;
        area.querySelector("#st-count").textContent = matched;
        msg.textContent = "✅ Correct match!";
        if (matched === pairs.length) finish(mistakes);
      } else {
        mistakes++;
        area.querySelector("#st-miss").textContent = mistakes;
        msg.textContent = "❌ Not a match, try again!";
        b.classList.remove("shake"); void b.offsetWidth; b.classList.add("shake");
      }
    });
    return () => {};
  }

  const GAMES = { moon: moonGame, mars: marsGame, solar: solarGame, rocket: rocketGame, station: stationGame };

  /* =====================================================
     MISSION LIST
     ===================================================== */
  function renderList() {
    const p = AstroStore.get();
    document.getElementById("mission-summary").textContent = `${p.completedMissions.length} / ${MISSIONS.length}`;
    setTimeout(() => {
      document.getElementById("mission-bar").style.width = (p.completedMissions.length / MISSIONS.length) * 100 + "%";
    }, 150);

    document.getElementById("mission-grid").innerHTML = MISSIONS.map((m, i) => {
      const unlocked = p.unlockedMissions.includes(m.id);
      const done = p.completedMissions.includes(m.id);
      const prev = MISSIONS[i - 1];
      let status;
      if (done) status = `<span class="status done">✅ Completed ${starText(p.missionStars[m.id] || 1)}</span>`;
      else if (unlocked) status = `<span class="status ready">▶ Ready to launch</span>`;
      else status = `<span class="status locked">🔒 Locked: finish “${prev.title}”</span>`;
      return `
        <button class="card card-link mission-card rise ${unlocked ? "" : "locked"} ${done ? "done" : ""}"
                style="animation-delay:${i * 0.07}s" data-id="${m.id}" type="button" ${unlocked ? "" : 'aria-disabled="true"'}>
          <span class="num">${m.number}</span>
          <div class="m-top"><span class="m-icon">${m.icon}</span><h3>${m.title}</h3></div>
          <p>${m.tagline}</p>
          ${status}
        </button>`;
    }).join("");

    document.querySelectorAll(".mission-card").forEach(card => card.addEventListener("click", () => {
      const m = MISSIONS.find(x => x.id === card.dataset.id);
      if (card.classList.contains("locked")) {
        const prev = MISSIONS[MISSIONS.indexOf(m) - 1];
        showToast(`🔒 Finish “${prev.title}” first!`, "bad");
        card.classList.remove("shake"); void card.offsetWidth; card.classList.add("shake");
        return;
      }
      location.hash = m.id;
    }));
  }

  /* =====================================================
     MISSION DETAIL PAGE
     ===================================================== */
  function openMission(id) {
    const m = MISSIONS.find(x => x.id === id);
    const p = AstroStore.get();
    if (!m || !p.unlockedMissions.includes(id)) {
      if (m) showToast("🔒 That mission is still locked!", "bad");
      history.replaceState("", document.title, location.pathname);
      showList();
      return;
    }
    const done = p.completedMissions.includes(m.id);

    detailView.innerHTML = `
      <a class="btn btn-ghost btn-small" href="missions.html" id="back-link">← All missions</a>
      <div class="mission-header rise">
        ${Art.planet(m.planet, 84)}
        <div>
          <p class="muted">Mission ${m.number} of ${MISSIONS.length}</p>
          <h1>${m.icon} ${m.title}</h1>
          <span id="status-pill" class="status ${done ? "done" : "ready"}">${done ? "✅ Completed " + starText(p.missionStars[m.id] || 1) : "▶ In progress"}</span>
        </div>
      </div>

      <div class="mission-body">
        <section class="card">
          <h3>📖 Mission Briefing</h3>
          <p>${m.intro}</p>
        </section>
        <section class="card">
          <h3>🎯 Objectives</h3>
          <ul class="objectives ${done ? "all-done" : ""}" id="objectives">${m.objectives.map(o => `<li>${o}</li>`).join("")}</ul>
          <h3>📋 Instructions</h3>
          <ol>${m.instructions.map(i => `<li>${i}</li>`).join("")}</ol>
        </section>
      </div>

      <section class="card activity-card">
        <div class="activity-head">
          <h3>🎮 Your Mission Activity</h3>
          <span class="tag tag-sim">🎮 Training Simulation</span>
        </div>
        <div id="activity-area"></div>
      </section>

      <section class="card">
        <div class="activity-head">
          <h3>📸 Real Photos from NASA</h3>
          <span id="gallery-tag" class="tag tag-real">🛰️ Real NASA Data</span>
        </div>
        <div id="gallery" class="gallery"><div class="loading-line">🛰️ Contacting NASA…</div></div>
      </section>`;

    startGame(m);
    loadGallery(m);
  }

  function startGame(m) {
    if (cleanup) cleanup();
    const area = document.getElementById("activity-area");
    cleanup = GAMES[m.activity](area, mistakes => finishMission(m, mistakes));
  }

  function finishMission(m, mistakes) {
    const [t3, t2] = m.starThresholds;
    const stars = mistakes <= t3 ? 3 : mistakes <= t2 ? 2 : 1;
    const res = Rewards.completeMission(m.id, stars);
    refreshNavStats();
    celebrate();

    // update the page behind the pop-up
    const pill = document.getElementById("status-pill");
    if (pill) { pill.className = "status done"; pill.textContent = "✅ Completed " + starText(Math.max(stars, AstroStore.get().missionStars[m.id] || 0)); }
    const obj = document.getElementById("objectives");
    if (obj) obj.classList.add("all-done");

    const idx = MISSIONS.indexOf(m);
    const next = MISSIONS[idx + 1];
    const badges = res.newBadges.map(b => `<span class="badge-pop">${b.icon} ${b.name}</span>`).join("");
    const modal = openModal(`
      <div style="font-size:3.4rem">${m.icon}</div>
      <h2>Mission Complete!</h2>
      <div class="big-stars">${starText(stars)}</div>
      <p class="muted">${mistakes === 0 ? "Perfect run, no mistakes!" : `You made ${mistakes} mistake${mistakes === 1 ? "" : "s"}.`}</p>
      <p class="reward-line">${res.first ? `🏆 +${res.points} points` : "🔁 Practice run: points are only given the first time."}</p>
      ${res.starsGained ? `<p class="reward-line">⭐ +${res.starsGained} new star${res.starsGained === 1 ? "" : "s"}</p>` : ""}
      ${res.unlocked ? `<p class="reward-line">🔓 Unlocked: ${res.unlocked.icon} ${res.unlocked.title}</p>` : ""}
      ${badges ? `<div>${badges}</div>` : ""}
      <div class="btn-row">
        ${next ? `<button class="btn btn-orange" id="go-next" type="button">Next mission ➜</button>` : ""}
        <button class="btn btn-teal" id="go-again" type="button">🔁 Play again</button>
        <button class="btn btn-ghost" id="go-list" type="button">All missions</button>
      </div>`);
    const q = s => modal.querySelector(s);
    if (q("#go-next")) q("#go-next").addEventListener("click", () => { closeModal(); location.hash = next.id; });
    q("#go-again").addEventListener("click", () => { closeModal(); startGame(m); });
    q("#go-list").addEventListener("click", () => { closeModal(); location.hash = ""; history.pushState("", document.title, location.pathname); route(); });
  }

  async function loadGallery(m) {
    const res = m.id === "mars" ? await NASA.getMarsPhotos(4) : await NASA.searchImages(m.nasaQuery, 4);
    const gallery = document.getElementById("gallery");
    const tag = document.getElementById("gallery-tag");
    if (!gallery) return;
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

  /* =====================================================
     Switch between list and mission using the address (#id)
     ===================================================== */
  function showList() {
    if (cleanup) { cleanup(); cleanup = null; }
    closeModal();
    detailView.classList.add("hidden");
    listView.classList.remove("hidden");
    renderList();
  }
  function route() {
    const id = location.hash.replace("#", "");
    if (cleanup) { cleanup(); cleanup = null; }
    closeModal();
    if (id) {
      listView.classList.add("hidden");
      detailView.classList.remove("hidden");
      openMission(id);
      window.scrollTo({ top: 0 });
    } else {
      showList();
    }
  }
  window.addEventListener("hashchange", route);
  detailView.addEventListener("click", e => {
    const link = e.target.closest("#back-link");
    if (link) { e.preventDefault(); history.pushState("", document.title, location.pathname); route(); }
  });
  route();
})();
