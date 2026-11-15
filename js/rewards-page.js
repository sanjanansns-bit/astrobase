/* =========================================================
   rewards-page.js – draws the Rewards Centre page (Member 4)
   The actual reward rules live in rewards.js.
   ========================================================= */
(function () {
  const p = AstroStore.get();
  const $ = id => document.getElementById(id);

  // ---------- Totals ----------
  $("r-points").textContent = p.points;
  $("r-stars").textContent = p.stars;
  $("r-maxstars").textContent = MISSIONS.length * 3;
  $("r-badges").textContent = p.badges.length;
  $("r-totalbadges").textContent = Rewards.BADGES.length;
  $("e-daily").textContent = Rewards.DAILY_POINTS;
  $("e-lab").textContent = Rewards.LAB_POINTS;
  $("e-memory").textContent = Rewards.MEMORY_POINTS;
  $("e-combo").textContent = Rewards.COMBO_POINTS;

  // ---------- Rank bar ----------
  const r = Rewards.rank(p);
  $("rank-title").textContent = `${r.current.icon} Your rank: ${r.current.name}`;
  $("rank-from").textContent = `${p.points} points`;
  $("rank-to").textContent = r.next ? `Next: ${r.next.icon} ${r.next.name} at ${r.next.min} points` : "👑 Highest rank reached!";
  setTimeout(() => { $("rank-bar").style.width = r.percent + "%"; }, 200);
  $("rank-ladder").innerHTML = Rewards.RANKS.map(rk =>
    `<span class="rank-step ${p.points >= rk.min ? "reached" : ""}">${rk.icon} ${rk.name}<small>${rk.min}+ pts</small></span>`).join("");

  // ---------- Badges (earned = bright, locked = grey) ----------
  $("badge-grid").innerHTML = Rewards.BADGES.map((b, i) => {
    const got = p.badges.includes(b.id);
    return `
      <div class="badge-card ${got ? "earned" : "locked"} rise" style="animation-delay:${i * 0.04}s">
        <span class="badge-icon">${got ? b.icon : "🔒"}</span>
        <h4>${b.name}</h4>
        <p>${b.how}</p>
        <span class="tag ${got ? "tag-real" : "tag-sim"}">${got ? "Unlocked ✓" : "Locked"}</span>
      </div>`;
  }).join("");

  // ---------- Rules text (taken from rewards.js so it never goes out of date) ----------
  $("e-mission").textContent = Rewards.MISSION_POINTS;
  $("e-easy").textContent = Rewards.QUIZ_POINTS.easy;
  $("e-medium").textContent = Rewards.QUIZ_POINTS.medium;
  $("e-hard").textContent = Rewards.QUIZ_POINTS.hard;
  $("e-topic").textContent = Rewards.TOPIC_POINTS;

  // ---------- Mission path ----------
  $("mission-path").innerHTML = MISSIONS.map((m, i) => {
    const done = p.completedMissions.includes(m.id);
    const open = p.unlockedMissions.includes(m.id);
    const stars = p.missionStars[m.id] || 0;
    return `
      ${i > 0 ? '<span class="path-arrow" aria-hidden="true">➜</span>' : ""}
      <a class="path-node ${done ? "done" : open ? "open" : "locked"}" href="${open ? "missions.html#" + m.id : "missions.html"}">
        <span class="path-icon">${open ? m.icon : "🔒"}</span>
        <b>${m.title.replace(" Mission", "")}</b>
        <span>${done ? "⭐".repeat(stars) + "☆".repeat(3 - stars) : open ? "Ready!" : "Locked"}</span>
      </a>`;
  }).join("");
})();
