/* =========================================================
   profile.js – the astronaut profile page (Member 4)
   ========================================================= */
(function () {
  const $ = id => document.getElementById(id);

  function render() {
    const p = AstroStore.get();
    const rank = Rewards.rank(p);

    // ID card
    $("profile-astronaut").innerHTML = Art.astronaut(180, p.suit);
    $("p-name").textContent = p.name;
    $("p-rank").textContent = `${rank.current.icon} ${rank.current.name}`;

    // Stats
    $("p-points").textContent = p.points;
    $("p-missions").textContent = `${p.completedMissions.length} / ${MISSIONS.length}`;
    $("p-stars").textContent = p.stars;
    $("p-streak").textContent = `${p.streak} 🔥`;
    $("p-best-streak").textContent = p.bestStreak;
    $("p-lab").textContent = `${p.labUsed.filter(x => x !== "memory").length} / ${Rewards.LAB_TOOLS}`;
    $("p-memory").textContent = p.memoryBest === null ? "–" : p.memoryBest + " moves";
    document.querySelectorAll("#suit-picker .swatch").forEach(b => {
      b.classList.toggle("on", b.dataset.color.toLowerCase() === (p.suit || "").toLowerCase());
    });
    // Learning progress
    const lp = Rewards.learningProgress(p);
    $("lp-detail").textContent = `${lp.done} of ${lp.total} goals done`;
    $("lp-pct").textContent = lp.percent + "%";
    setTimeout(() => { $("lp-bar").style.width = lp.percent + "%"; }, 200);
    $("lp-breakdown").innerHTML = `
      <span class="tag tag-real">📚 Topics: ${p.learnedTopics.length}/${Rewards.TOPIC_TOTAL}</span>
      <span class="tag tag-real">🛰️ Missions: ${p.completedMissions.length}/${MISSIONS.length}</span>
      <span class="tag tag-real">❓ Quiz levels tried: ${lp.quizzes}/3</span>`;

    // Missions list
    $("p-mission-list").innerHTML = MISSIONS.map(m => {
      const done = p.completedMissions.includes(m.id);
      const open = p.unlockedMissions.includes(m.id);
      const s = p.missionStars[m.id] || 0;
      return `<div class="p-row ${done ? "done" : ""}">
        <span>${open ? m.icon : "🔒"} ${m.title}</span>
        <span>${done ? "⭐".repeat(s) + "☆".repeat(3 - s) : open ? "Not done yet" : "Locked"}</span></div>`;
    }).join("");

    // Quiz list
    $("p-quiz-list").innerHTML = Object.keys(QUIZ_LEVELS).map(key => {
      const L = QUIZ_LEVELS[key];
      const best = p.quizBest[key];
      return `<div class="p-row ${best !== null ? "done" : ""}">
        <span>${L.icon} ${L.label}</span>
        <span>${best === null ? "Not played" : `Best ${best}/5 · played ${p.quizPlayed[key]}×`}</span></div>`;
    }).join("");

    // Badges
    const earned = Rewards.BADGES.filter(b => p.badges.includes(b.id));
    $("p-badges").innerHTML = earned.length
      ? earned.map(b => `<div class="mini-badge" title="${b.how}"><span>${b.icon}</span>${b.name}</div>`).join("")
      : `<p class="muted">No badges yet. Finish a mission to earn your first one! <a href="missions.html" style="color:var(--yellow)">Go to missions →</a></p>`;
  }

  // Pick a suit colour
  const SUITS = [["#ff7a3d", "Orange"], ["#4dabff", "Blue"], ["#3ddc84", "Green"], ["#ff6fb1", "Pink"], ["#ffd93d", "Yellow"], ["#8f6bff", "Purple"]];
  $("suit-picker").innerHTML = SUITS.map(([c, n]) =>
    `<button type="button" class="swatch" data-color="${c}" style="background:${c}" aria-label="${n} suit" title="${n}"></button>`).join("");
  $("suit-picker").addEventListener("click", e => {
    const b = e.target.closest(".swatch");
    if (!b) return;
    AstroStore.update(p => { p.suit = b.dataset.color; });
    render();
    showToast("Suit colour changed! 🎨");
  });

  // Change the name
  $("name-form").addEventListener("submit", e => {
    e.preventDefault();
    const name = $("name-input").value.trim();
    if (!name) { showToast("Please type a name first!", "bad"); return; }
    AstroStore.update(p => { p.name = name; p.nameAsked = true; });
    $("name-input").value = "";
    render();
    showToast(`Name changed to ${name} ✅`);
  });

  // Reset everything (asks first!)
  $("reset-btn").addEventListener("click", () => {
    if (confirm("Are you sure? This will delete ALL your points, stars, badges and missions.")) {
      AstroStore.reset();
      location.reload();
    }
  });

  render();
})();
