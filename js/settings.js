/* =========================================================
   settings.js – accessibility settings, welcome tour, read-aloud (Member 1)
   Gives every page:
     AstroSettings.get() / .set(key, value)   text size, sound, calm mode
     openSettings()                           the ⚙️ window
     Tour.start()                             the welcome tour
     Speech.speak(text) / Speech.stop()       read-aloud for kids
   Settings are saved separately from game progress.
   ========================================================= */
const AstroSettings = (function () {
  const KEY = "astrobase_settings_v1";
  const DEFAULTS = { textSize: "normal", sound: true, calm: false };

  function get() {
    try { return Object.assign({}, DEFAULTS, JSON.parse(localStorage.getItem(KEY) || "{}")); }
    catch (err) { return Object.assign({}, DEFAULTS); }
  }
  function apply() {
    const s = get();
    document.documentElement.dataset.text = s.textSize;
    document.documentElement.classList.toggle("calm", !!s.calm);
  }
  function set(key, value) {
    const s = get();
    s[key] = value;
    try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (err) { /* ignore */ }
    apply();
  }
  apply(); // run as soon as the page loads
  return { get, set, apply };
})();

/* ---------- Read aloud (uses the browser's built-in voice) ---------- */
const Speech = (function () {
  const supported = "speechSynthesis" in window;
  function speak(text, onEnd) {
    if (!supported) return false;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.rate = 0.95;
    u.pitch = 1.1;
    u.onend = () => { if (onEnd) onEnd(); };
    u.onerror = () => { if (onEnd) onEnd(); };
    window.speechSynthesis.speak(u);
    return true;
  }
  function stop() { if (supported) window.speechSynthesis.cancel(); }
  window.addEventListener("pagehide", stop);
  return { supported, speak, stop };
})();

/* ---------- Settings window ---------- */
function openSettings() {
  const s = AstroSettings.get();
  const modal = openModal(`
    <h2>⚙️ Settings</h2>
    <p class="muted">Make AstroBase comfortable for you.</p>
    <div class="set-group">
      <b>Text size</b>
      <div class="seg" role="group" aria-label="Text size">
        <button type="button" data-size="normal" class="${s.textSize === "normal" ? "on" : ""}">A Normal</button>
        <button type="button" data-size="large" class="${s.textSize === "large" ? "on" : ""}">A+ Large</button>
        <button type="button" data-size="xl" class="${s.textSize === "xl" ? "on" : ""}">A++ Extra</button>
      </div>
    </div>
    <div class="set-group">
      <label class="switch-row"><span>🔊 Sound effects</span>
        <input type="checkbox" id="set-sound" ${s.sound ? "checked" : ""}></label>
      <label class="switch-row"><span>🧘 Calm mode (fewer animations)</span>
        <input type="checkbox" id="set-calm" ${s.calm ? "checked" : ""}></label>
    </div>
    <div class="btn-row">
      <button class="btn btn-teal btn-small" id="set-tour" type="button">🎓 Replay the tour</button>
      <button class="btn btn-orange btn-small" id="set-close" type="button">Done</button>
    </div>`);
  modal.querySelectorAll("[data-size]").forEach(b => b.addEventListener("click", () => {
    AstroSettings.set("textSize", b.dataset.size);
    modal.querySelectorAll("[data-size]").forEach(x => x.classList.toggle("on", x === b));
  }));
  modal.querySelector("#set-sound").addEventListener("change", e => {
    AstroSettings.set("sound", e.target.checked);
    if (e.target.checked && typeof Sound !== "undefined") Sound.play("good");
  });
  modal.querySelector("#set-calm").addEventListener("change", e => AstroSettings.set("calm", e.target.checked));
  modal.querySelector("#set-close").addEventListener("click", closeModal);
  modal.querySelector("#set-tour").addEventListener("click", () => { closeModal(); Tour.start(); });
}

/* ---------- Welcome tour ---------- */
const Tour = (function () {
  const STEPS = [
    { icon: "👋", title: "Welcome aboard!", text: "AstroBase is your training base to become a junior astronaut. Here is a quick look around (it takes 30 seconds)." },
    { icon: "📚", title: "Learn", text: "Read about planets, rockets, the Moon and more. Press the 🔊 button and I will read it to you. Finish a topic to earn points." },
    { icon: "🛰️", title: "Missions", text: "Fly 5 missions and play a different game in each one. Finish a mission to unlock the next. Fewer mistakes means more stars." },
    { icon: "❓", title: "Quiz", text: "Pick Easy, Medium or Hard. Use the 50:50 helper if you are stuck, and answer 3 in a row for a combo bonus." },
    { icon: "🔬", title: "Space Lab", text: "Find out your weight on Mars, your age on Jupiter, play the memory game and look up space words." },
    { icon: "🧑‍🚀", title: "Ask Cosmo", text: "Press the astronaut button in the corner to chat with me anytime. Use ⚙️ for bigger text or to turn sounds off. Ready to launch?" }
  ];

  function start() {
    let i = 0;
    function show() {
      const st = STEPS[i];
      const last = i === STEPS.length - 1;
      const dots = STEPS.map((_, k) => `<span class="dot ${k === i ? "on" : ""}"></span>`).join("");
      const modal = openModal(`
        <div style="font-size:3.6rem" aria-hidden="true">${st.icon}</div>
        <h2>${st.title}</h2>
        <p>${st.text}</p>
        <div class="dots" aria-hidden="true">${dots}</div>
        <div class="btn-row">
          ${last ? "" : '<button class="btn btn-ghost btn-small" id="tour-skip" type="button">Skip</button>'}
          <button class="btn btn-orange" id="tour-next" type="button">${last ? "Let's go! 🚀" : "Next ➜"}</button>
        </div>`);
      modal.querySelector("#tour-next").addEventListener("click", () => { if (last) finish(); else { i++; show(); } });
      const skip = modal.querySelector("#tour-skip");
      if (skip) skip.addEventListener("click", finish);
      modal.querySelector("#tour-next").focus();
    }
    function finish() {
      closeModal();
      AstroStore.update(p => { p.tourDone = true; });
    }
    show();
  }
  return { start };
})();
