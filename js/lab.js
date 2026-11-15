/* =========================================================
   lab.js – the Space Lab page (Member 2 + 3)
   Five tools in tabs: weight, age, travel time, memory game, glossary.
   Each tool earns points the first time it is used (Rewards.labUse).
   ========================================================= */
(function () {
  const $ = id => document.getElementById(id);
  const fmt = n => n.toLocaleString("en-US", { maximumFractionDigits: 1 });

  // ---------- Tabs ----------
  const TABS = ["weight", "age", "travel", "memory", "glossary"];
  function showTab(name) {
    if (!TABS.includes(name)) name = "weight";
    TABS.forEach(t => {
      $("tab-" + t).classList.toggle("hidden", t !== name);
      const b = document.querySelector(`.lab-tab[data-tab="${t}"]`);
      b.classList.toggle("on", t === name);
      b.setAttribute("aria-selected", t === name);
    });
    if (name === "glossary") useTool("glossary");
    if (name === "weight") useTool("weight");
    if (location.hash.replace("#", "") !== name) history.replaceState("", "", "#" + name);
  }
  document.querySelectorAll(".lab-tab").forEach(b => b.addEventListener("click", () => showTab(b.dataset.tab)));

  // First use of a tool gives points
  function useTool(tool) {
    const res = Rewards.labUse(tool);
    if (res.first) {
      showToast(`🔬 +${res.points} points for trying a new lab tool!`);
      if (res.newBadges.length) celebrate();
      refreshNavStats();
    }
  }

  // ---------- WEIGHT ----------
  const GRAVITY = [
    ["mercury", "Mercury", 0.38], ["venus", "Venus", 0.91], ["earth", "Earth", 1], ["moon", "Moon", 0.165],
    ["mars", "Mars", 0.38], ["jupiter", "Jupiter", 2.53], ["saturn", "Saturn", 1.07],
    ["uranus", "Uranus", 0.89], ["neptune", "Neptune", 1.14], ["sun", "Sun", 28]
  ];
  function renderWeight() {
    const kg = parseFloat($("w-kg").value);
    if (!(kg > 0)) { $("w-out").innerHTML = '<p class="muted">Type a weight to see the results.</p>'; return; }
    $("w-out").innerHTML = GRAVITY.map(([id, name, g]) =>
      `<div class="w-card">${Art.planet(id, 46)}<b>${fmt(kg * g)} kg</b><span>on ${name}</span></div>`).join("");
  }
  $("w-kg").addEventListener("input", renderWeight);

  // ---------- AGE ----------
  const YEARS = [["mercury", "Mercury", 0.2408], ["venus", "Venus", 0.6152], ["earth", "Earth", 1], ["mars", "Mars", 1.8808],
    ["jupiter", "Jupiter", 11.862], ["saturn", "Saturn", 29.457], ["uranus", "Uranus", 84.011], ["neptune", "Neptune", 164.79]];
  $("a-date").max = AstroStore.today();
  $("a-date").addEventListener("change", () => {
    const v = $("a-date").value;
    const out = $("a-out"), msg = $("a-msg");
    if (!v) { out.innerHTML = ""; msg.textContent = ""; return; }
    const [y, m, d] = v.split("-").map(Number);
    const days = (Date.now() - new Date(y, m - 1, d).getTime()) / 86400000;
    if (!(days > 0)) { out.innerHTML = ""; msg.textContent = "Pick a birthday in the past, please."; return; }
    if (days > 365.25 * 120) { out.innerHTML = ""; msg.textContent = "Wow, that is very old! Check the year."; return; }
    msg.textContent = `You have lived ${fmt(Math.floor(days))} Earth days!`;
    out.innerHTML = YEARS.map(([id, name, per]) => {
      const len = per * 365.25;
      const age = days / len;
      const toNext = Math.ceil(len * (Math.floor(age) + 1) - days);
      return `<div class="age-card">${Art.planet(id, 46)}<b>${age >= 10 ? fmt(age) : age.toFixed(2)}</b><span>on ${name}</span>
        <small>Next birthday in ${fmt(toNext)} Earth days</small></div>`;
    }).join("");
    useTool("age");
  });

  // ---------- TRAVEL ----------
  const DEST = [["The Moon", 384400], ["The Sun", 149600000], ["Mars (closest)", 54600000], ["Jupiter (closest)", 588000000], ["Proxima Centauri (nearest star)", 4.0e13]];
  const VEH = [["Walking 🚶", 5], ["Bicycle 🚲", 20], ["Car 🚗", 100], ["Jet plane ✈️", 900], ["Apollo rocket 🚀", 40000], ["Voyager 1 probe 🛰️", 61000], ["Light ⚡", 1079252849]];
  $("t-dest").innerHTML = DEST.map((d, i) => `<option value="${i}">${d[0]} (${fmt(d[1])} km)</option>`).join("");
  $("t-veh").innerHTML = VEH.map((v, i) => `<option value="${i}">${v[0]} · ${fmt(v[1])} km/h</option>`).join("");
  $("t-veh").value = 2;
  function niceTime(hours) {
    if (hours < 1 / 60) return `${fmt(hours * 3600)} seconds`;
    if (hours < 1) return `${fmt(hours * 60)} minutes`;
    if (hours < 48) return `${fmt(hours)} hours`;
    const days = hours / 24;
    if (days < 730) return `${fmt(days)} days`;
    const years = days / 365.25;
    return years < 10000 ? `${fmt(years)} years` : `${fmt(years)} years (that is longer than all of human history!)`;
  }
  function renderTravel() {
    const d = DEST[$("t-dest").value], v = VEH[$("t-veh").value];
    $("t-out").innerHTML = `Going to <b>${d[0]}</b> by <b>${v[0]}</b> would take about<span class="time">${niceTime(d[1] / v[1])}</span>`;
    useTool("travel");
  }
  $("t-dest").addEventListener("change", renderTravel);
  $("t-veh").addEventListener("change", renderTravel);
  $("t-out").innerHTML = 'Choose a place and a vehicle above to start.';

  // ---------- MEMORY ----------
  const PL = ["mercury", "venus", "earth", "mars", "jupiter", "saturn", "uranus", "neptune"];
  const NAME = id => id[0].toUpperCase() + id.slice(1);
  let mem = null, timer = null;
  function memBest() { const b = AstroStore.get().memoryBest; $("m-best").textContent = b === null ? "–" : b + " moves"; }
  function newMemory() {
    clearInterval(timer);
    const cards = [];
    PL.forEach(id => { cards.push({ id, kind: "pic" }); cards.push({ id, kind: "name" }); });
    cards.sort(() => Math.random() - 0.5);
    mem = { cards, open: [], moves: 0, matched: 0, secs: 0, started: false, lock: false };
    $("m-moves").textContent = 0; $("m-time").textContent = 0; $("m-msg").textContent = "";
    memBest();
    $("m-grid").innerHTML = cards.map((c, i) => `
      <button type="button" class="mem-card" data-i="${i}" aria-label="Hidden card ${i + 1}">
        <span class="back" aria-hidden="true">❓</span>
        <span class="face">${c.kind === "pic" ? Art.planet(c.id, 46) : NAME(c.id)}</span>
      </button>`).join("");
    $("m-grid").querySelectorAll(".mem-card").forEach(b => b.addEventListener("click", () => flip(b)));
  }
  function flip(btn) {
    if (mem.lock || btn.classList.contains("flipped") || btn.classList.contains("matched")) return;
    if (!mem.started) { mem.started = true; timer = setInterval(() => { mem.secs++; $("m-time").textContent = mem.secs; }, 1000); }
    btn.classList.add("flipped");
    const c = mem.cards[btn.dataset.i];
    btn.setAttribute("aria-label", c.kind === "pic" ? "Picture of " + NAME(c.id) : NAME(c.id));
    mem.open.push(btn);
    if (mem.open.length < 2) return;
    mem.moves++;
    $("m-moves").textContent = mem.moves;
    const [a, b] = mem.open;
    const ca = mem.cards[a.dataset.i], cb = mem.cards[b.dataset.i];
    mem.open = [];
    if (ca.id === cb.id && ca.kind !== cb.kind) {
      [a, b].forEach(x => { x.classList.remove("flipped"); x.classList.add("matched"); });
      mem.matched++;
      if (mem.matched === PL.length) win();
    } else {
      mem.lock = true;
      setTimeout(() => {
        [a, b].forEach(x => { x.classList.remove("flipped"); x.setAttribute("aria-label", "Hidden card"); });
        mem.lock = false;
      }, 900);
    }
  }
  function win() {
    clearInterval(timer);
    const res = Rewards.memoryWin(mem.moves);
    celebrate();
    $("m-msg").textContent = `🎉 You matched all 8 planets in ${mem.moves} moves and ${mem.secs} seconds!` +
      (res.newBest ? " That is your new best!" : "") + (res.first ? ` +${res.points} points!` : "");
    memBest();
    refreshNavStats();
  }
  $("m-new").addEventListener("click", newMemory);

  // ---------- GLOSSARY ----------
  function renderGlossary(term) {
    const t = (term || "").trim().toLowerCase();
    const list = GLOSSARY.filter(g => !t || g.term.toLowerCase().includes(t) || g.def.toLowerCase().includes(t));
    $("g-list").innerHTML = list.length
      ? list.map(g => `<div class="g-item" id="g-${g.term.toLowerCase().replace(/\W+/g, "-")}"><b>${escapeHTML(g.term)}</b><br>${escapeHTML(g.def)}</div>`).join("")
      : '<p class="muted">No words found. Try a shorter word, or ask Cosmo!</p>';
  }
  $("g-search").addEventListener("input", e => renderGlossary(e.target.value));

  // ---------- Start ----------
  renderWeight();
  renderGlossary("");
  newMemory();
  window.addEventListener("hashchange", () => showTab(location.hash.replace("#", "")));
  showTab(location.hash.replace("#", "") || "weight");
})();
