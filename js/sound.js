/* =========================================================
   sound.js – small sound effects made with the browser (Member 1)
   No sound files needed: tones are created with the Web Audio API.
   Use:  Sound.play("good") | "bad" | "win" | "tap"
   Sounds turn on and off in ⚙️ Settings.
   It also listens for class changes, so games get sounds automatically:
     class "shake" or "wrong"             -> bad sound
     class "checked" / "matched" / "correct" -> good sound
   ========================================================= */
const Sound = (function () {
  let ctx = null;
  let lastTime = 0;

  const TONES = {
    good: [[660, 0.09], [880, 0.14]],
    bad:  [[260, 0.12], [190, 0.2]],
    win:  [[523, 0.1], [659, 0.1], [784, 0.1], [1047, 0.28]],
    tap:  [[520, 0.04]]
  };

  function play(name) {
    try {
      if (!AstroSettings.get().sound) return;
      const now = Date.now();
      if (now - lastTime < 80) return;              // never play two sounds on top of each other
      lastTime = now;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (!ctx) ctx = new AudioCtx();
      if (ctx.state === "suspended") ctx.resume();
      let t = ctx.currentTime;
      (TONES[name] || []).forEach(([freq, len]) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = name === "bad" ? "triangle" : "sine";
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.0001, t);
        gain.gain.exponentialRampToValueAtTime(0.07, t + 0.01);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + len);
        osc.connect(gain).connect(ctx.destination);
        osc.start(t);
        osc.stop(t + len + 0.02);
        t += len * 0.9;
      });
    } catch (err) { /* sound is optional: never break the page */ }
  }

  // Automatic sounds for games (watch for class changes)
  function watch() {
    const good = /\b(checked|matched|correct)\b/;
    const bad = /\b(shake|wrong)\b/;
    new MutationObserver(list => {
      for (const m of list) {
        const before = m.oldValue || "";
        const after = (m.target.getAttribute && m.target.getAttribute("class")) || "";
        if (bad.test(after) && !bad.test(before)) { play("bad"); return; }
        if (good.test(after) && !good.test(before)) { play("good"); return; }
      }
    }).observe(document.body, { attributes: true, attributeFilter: ["class"], attributeOldValue: true, subtree: true });

    // A soft tap on buttons
    document.addEventListener("click", e => {
      if (e.target.closest(".btn, .card-link, .planet-btn, .pick-btn")) play("tap");
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", watch);
  else watch();

  return { play };
})();
