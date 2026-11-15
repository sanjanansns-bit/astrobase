/* =========================================================
   nav.js – shared navigation, stars, toasts, modals (Member 1)
   Every page has <div id="nav-root"></div>; this file fills it.
   Helpers other files can call:
     showToast("message")      small pop-up message
     openModal(html)           big pop-up window (returns the element)
     closeModal()              close it
     celebrate()               falling emoji confetti
     refreshNavStats()         update ⭐/🏆 numbers in the navbar
   ========================================================= */
(function () {
  const LINKS = [
    { href: "index.html",    icon: "🏠", label: "Home" },
    { href: "learn.html",    icon: "📚", label: "Learn" },
    { href: "missions.html", icon: "🛰️", label: "Missions" },
    { href: "quiz.html",     icon: "❓", label: "Quiz" },
    { href: "lab.html",      icon: "🔬", label: "Lab" },
    { href: "rewards.html",  icon: "🏅", label: "Rewards" },
    { href: "profile.html",  icon: "👩‍🚀", label: "Profile" }
  ];

  // Which page are we on? (index.html if the address ends in "/")
  const currentPage = location.pathname.split("/").pop() || "index.html";

  function buildNav() {
    const root = document.getElementById("nav-root");
    if (!root) return;
    const items = LINKS.map(l =>
      `<li><a href="${l.href}" class="${l.href === currentPage ? "active" : ""}"
          ${l.href === currentPage ? 'aria-current="page"' : ""}>${l.icon} ${l.label}</a></li>`
    ).join("");
    root.innerHTML = `
      <nav class="navbar" aria-label="Main navigation">
        <a class="brand" href="index.html"><span class="brand-logo">🚀</span><span>Astro<b>Base</b></span></a>
        <ul class="nav-links" id="nav-links">${items}</ul>
        <a class="nav-stats" href="profile.html" title="Your streak, stars and points">
          <span id="nav-streak"></span><span id="nav-stars"></span><span id="nav-points"></span>
        </a>
        <button class="nav-gear" id="nav-gear" type="button" aria-label="Settings" title="Settings">⚙️</button>
        <button class="nav-toggle" id="nav-toggle" aria-label="Open menu" aria-expanded="false">☰</button>
      </nav>`;
    refreshNavStats();

    // Mobile menu button
    const nav = root.querySelector(".navbar");
    document.getElementById("nav-gear").addEventListener("click", () => { if (typeof openSettings === "function") openSettings(); });
    const toggle = document.getElementById("nav-toggle");
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open);
      toggle.textContent = open ? "✕" : "☰";
    });
  }

  window.refreshNavStats = function () {
    const p = AstroStore.get();
    const s = document.getElementById("nav-stars");
    const t = document.getElementById("nav-points");
    const f = document.getElementById("nav-streak");
    if (f) { f.textContent = `🔥 ${p.streak}`; f.title = `${p.streak}-day streak`; f.style.display = p.streak > 0 ? "" : "none"; }
    if (s) s.textContent = `⭐ ${p.stars}`;
    if (t) t.textContent = `🏆 ${p.points}`;
  };

  // Random twinkling stars behind everything
  function buildStars() {
    const bg = document.createElement("div");
    bg.className = "space-bg";
    for (let i = 0; i < 90; i++) {
      const s = document.createElement("span");
      s.className = "star";
      const size = Math.random() * 2.6 + 1;
      s.style.cssText = `left:${Math.random() * 100}%;top:${Math.random() * 100}%;width:${size}px;height:${size}px;` +
        `animation-delay:${Math.random() * 3}s;animation-duration:${2 + Math.random() * 3}s`;
      bg.appendChild(s);
    }
    document.body.prepend(bg);
  }

  function buildFooter() {
    const f = document.createElement("footer");
    f.className = "site-footer";
    f.innerHTML = `
      <p><span class="tag tag-real">🛰️ Real NASA Data</span> = photos and facts from NASA &nbsp;
         <span class="tag tag-sim">🎮 Training Simulation</span> = games made for learning</p>
      <p style="margin-top:8px">🚀 AstroBase – Junior Astronaut Mission Trainer · Made by our hackathon team</p>`;
    document.body.appendChild(f);
  }

  // ---------- Toast messages ----------
  window.showToast = function (message, type) {
    let box = document.querySelector(".toast-box");
    if (!box) {
      box = document.createElement("div");
      box.className = "toast-box";
      box.setAttribute("role", "status");
      box.setAttribute("aria-live", "polite");
      document.body.appendChild(box);
    }
    const t = document.createElement("div");
    t.className = "toast " + (type || "");
    t.textContent = message;
    box.appendChild(t);
    setTimeout(() => t.remove(), 3800);
  };

  // ---------- Modal window ----------
  window.openModal = function (html) {
    closeModal();
    const back = document.createElement("div");
    back.className = "modal-backdrop";
    back.id = "modal-backdrop";
    back.innerHTML = `<div class="modal" role="dialog" aria-modal="true">${html}</div>`;
    document.body.appendChild(back);
    return back.querySelector(".modal");
  };
  window.closeModal = function () {
    const b = document.getElementById("modal-backdrop");
    if (b) b.remove();
  };

  // ---------- Confetti ----------
  window.celebrate = function () {
    if (typeof Sound !== "undefined") Sound.play("win");
    const pieces = ["⭐", "✨", "🌟", "🎉", "🚀", "🪐"];
    for (let i = 0; i < 28; i++) {
      const c = document.createElement("span");
      c.className = "confetti";
      c.textContent = pieces[Math.floor(Math.random() * pieces.length)];
      c.style.left = Math.random() * 100 + "vw";
      c.style.animationDuration = 2 + Math.random() * 2.5 + "s";
      c.style.animationDelay = Math.random() * 0.6 + "s";
      document.body.appendChild(c);
      setTimeout(() => c.remove(), 5500);
    }
  };

  // Small helper used by several pages: stops "<" in names breaking the page
  window.escapeHTML = function (text) {
    return String(text).replace(/[&<>"']/g, ch =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
  };

  // "Skip to content" link for keyboard and screen-reader users
  function buildSkipLink() {
    const a = document.createElement("a");
    a.href = "#main";
    a.className = "skip-link";
    a.textContent = "Skip to content";
    document.body.prepend(a);
    const main = document.querySelector("main");
    if (main) { main.id = "main"; main.setAttribute("tabindex", "-1"); }
  }

  // Count today's visit for the streak, and cheer when it grows
  function countStreak() {
    const result = AstroStore.touchStreak();
    Rewards.checkBadges();
    refreshNavStats();
    if (result.increased) setTimeout(() => showToast(`🔥 ${result.streak}-day streak! Keep it up!`, "badge"), 900);
  }

  function start() { buildSkipLink(); buildStars(); buildNav(); buildFooter(); countStreak(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
