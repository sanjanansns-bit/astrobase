/* =========================================================
   storage.js – saves and loads the player's progress (Member 4)
   ---------------------------------------------------------
   This is the ONLY file that talks to LocalStorage.
   If you add a backend/database later, change just this file
   and the rest of the website keeps working.

   Usage in other files:
     const p = AstroStore.get();                 // read player data
     AstroStore.update(p => { p.points += 10; }); // change + save
   ========================================================= */
const AstroStore = (function () {
  const KEY = "astrobase_player_v1";
  let memoryCopy = null; // used only if LocalStorage is blocked

  // The shape of a brand-new player
  function defaults() {
    return {
      name: "Cadet",
      nameAsked: false,        // have we asked for the name yet?
      points: 0,
      stars: 0,
      completedMissions: [],   // e.g. ["moon", "mars"]
      missionStars: {},        // e.g. { moon: 3 }
      unlockedMissions: ["moon"],
      badges: [],              // badge ids
      quizBest: { easy: null, medium: null, hard: null }, // best correct answers
      quizPlayed: { easy: 0, medium: 0, hard: 0 },
      perfectQuizzes: 0,
      learnedTopics: [],       // topic ids
      // ---- added in version 2 ----
      lastVisit: "",           // "YYYY-MM-DD" of the last day the player visited
      streak: 0,               // days in a row
      bestStreak: 0,
      labUsed: [],             // Space Lab tools tried: weight, age, travel, memory
      memoryBest: null,        // fewest moves in the memory game
      dailyDone: "",           // date of the last Daily Challenge answered
      dailyCorrect: 0,         // Daily Challenges answered correctly
      memoryWon: false,        // has the memory game ever been won?
      tourDone: false,         // has the welcome tour been seen?
      suit: "#ff7a3d"          // chosen astronaut suit colour
    };
  }

  // Today's date as text, using the player's own clock: "2026-11-11"
  function today() {
    const d = new Date();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${d.getFullYear()}-${m}-${day}`;
  }

  // Call once per page load: counts consecutive days. Returns { streak, increased }
  function touchStreak() {
    const t = today();
    let increased = false;
    const p = update(player => {
      if (player.lastVisit === t) return;                       // already counted today
      const y = new Date(); y.setDate(y.getDate() - 1);
      const yesterday = `${y.getFullYear()}-${String(y.getMonth() + 1).padStart(2, "0")}-${String(y.getDate()).padStart(2, "0")}`;
      player.streak = player.lastVisit === yesterday ? player.streak + 1 : 1;
      player.bestStreak = Math.max(player.bestStreak, player.streak);
      player.lastVisit = t;
      increased = player.streak > 1;
    });
    return { streak: p.streak, increased };
  }

  // Read the player (always returns a complete object)
  function get() {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) return Object.assign(defaults(), JSON.parse(raw));
    } catch (err) {
      console.warn("AstroStore: could not read LocalStorage", err);
      if (memoryCopy) return Object.assign(defaults(), memoryCopy);
    }
    return defaults();
  }

  function save(player) {
    memoryCopy = player;
    try {
      localStorage.setItem(KEY, JSON.stringify(player));
    } catch (err) {
      console.warn("AstroStore: could not save (private mode?)", err);
    }
  }

  // Change the player safely: update(p => { p.points += 5 })
  function update(changeFn) {
    const player = get();
    changeFn(player);
    save(player);
    return player;
  }

  function reset() {
    try { localStorage.removeItem(KEY); } catch (err) { /* ignore */ }
    memoryCopy = null;
  }

  return { get, update, reset, today, touchStreak };
})();
