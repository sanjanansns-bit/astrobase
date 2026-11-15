/* =========================================================
   rewards.js – points, stars, badges, ranks, unlocking (Member 4)
   Every page uses this file, so rewards always work the same.
   Needs: storage.js and missions-data.js loaded first.
   ========================================================= */
const Rewards = (function () {
  const MISSION_POINTS = 50;          // points for finishing a mission the first time
  const QUIZ_POINTS = { easy: 10, medium: 15, hard: 20 }; // per correct answer
  const TOPIC_POINTS = 10;            // points for learning a topic
  const TOPIC_TOTAL = 8;              // number of topics in learn-data.js
  const QUIZ_LEVELS = ["easy", "medium", "hard"];
  const LAB_TOOLS = 4;                // weight, age, travel, memory
  const LAB_POINTS = 5;               // points the first time each Lab tool is used
  const DAILY_POINTS = 5;             // points for a correct Daily Challenge
  const MEMORY_POINTS = 10;           // points for the first memory-game win
  const COMBO_POINTS = 5;             // bonus per correct answer from the 3rd in a row

  // Ranks – a bigger point total means a higher rank
  const RANKS = [
    { min: 0,   name: "Space Cadet",       icon: "🧑‍🚀" },
    { min: 100, name: "Junior Pilot",      icon: "🛩️" },
    { min: 250, name: "Star Navigator",    icon: "🧭" },
    { min: 500, name: "Mission Commander", icon: "🎖️" },
    { min: 900, name: "Galaxy Captain",    icon: "👑" }
  ];

  // Badges – "test" returns true when the badge should be unlocked
  const BADGES = [
    { id: "first_launch",    icon: "🚀", name: "First Launch",      how: "Complete any mission",             test: p => p.completedMissions.length >= 1 },
    { id: "moon_walker",     icon: "🌙", name: "Moon Walker",       how: "Finish the Moon Explorer mission", test: p => p.completedMissions.includes("moon") },
    { id: "mars_pioneer",    icon: "🔴", name: "Mars Pioneer",      how: "Finish the Mars mission",          test: p => p.completedMissions.includes("mars") },
    { id: "planet_expert",   icon: "🪐", name: "Planet Expert",     how: "Finish Solar System Explorer",     test: p => p.completedMissions.includes("solar") },
    { id: "rocket_scientist",icon: "🔥", name: "Rocket Scientist",  how: "Finish the Rocket Launch mission", test: p => p.completedMissions.includes("rocket") },
    { id: "station_commander",icon:"🛰️", name: "Station Commander", how: "Finish the Space Station mission", test: p => p.completedMissions.includes("station") },
    { id: "quiz_master",     icon: "🧠", name: "Quiz Master",       how: "Get a perfect score in any quiz",  test: p => p.perfectQuizzes >= 1 },
    { id: "space_scholar",   icon: "📚", name: "Space Scholar",     how: "Learn all 8 topics",               test: p => p.learnedTopics.length >= TOPIC_TOTAL },
    { id: "star_collector",  icon: "⭐", name: "Star Collector",    how: "Collect 10 stars",                 test: p => p.stars >= 10 },
    { id: "point_champion",  icon: "💯", name: "Point Champion",    how: "Reach 500 points",                 test: p => p.points >= 500 },
    { id: "mission_commander",icon:"👑", name: "Mission Commander", how: "Complete all 5 missions",          test: p => p.completedMissions.length >= MISSIONS.length },
    { id: "daily_explorer",  icon: "🔥", name: "Daily Explorer",    how: "Visit 3 days in a row",            test: p => p.bestStreak >= 3 },
    { id: "lab_scientist",   icon: "🔬", name: "Lab Scientist",     how: "Try all 4 tools in the Space Lab", test: p => p.labUsed.filter(x => x !== "memory").length >= LAB_TOOLS },
    { id: "daily_hero",      icon: "📅", name: "Daily Hero",        how: "Answer 5 Daily Challenges right",  test: p => p.dailyCorrect >= 5 }
  ];

  // Update the points/stars chip in the navbar (function lives in nav.js)
  function refreshUI() {
    if (typeof window.refreshNavStats === "function") window.refreshNavStats();
  }

  // Look for newly earned badges, save them, show a toast for each
  function checkBadges() {
    const fresh = [];
    AstroStore.update(p => {
      BADGES.forEach(b => {
        if (!p.badges.includes(b.id) && b.test(p)) { p.badges.push(b.id); fresh.push(b); }
      });
    });
    fresh.forEach(b => { if (window.showToast) showToast(`${b.icon} New badge: ${b.name}!`, "badge"); });
    refreshUI();
    return fresh;
  }

  // Called when a mission is finished. stars = 1, 2 or 3
  function completeMission(id, stars) {
    const result = { first: false, points: 0, starsGained: 0, unlocked: null, newBadges: [] };
    AstroStore.update(p => {
      const alreadyDone = p.completedMissions.includes(id);
      const oldStars = p.missionStars[id] || 0;
      if (!alreadyDone) {
        p.completedMissions.push(id);
        p.points += MISSION_POINTS;
        result.first = true;
        result.points = MISSION_POINTS;
      }
      if (stars > oldStars) {             // only keep the best result
        p.stars += stars - oldStars;
        result.starsGained = stars - oldStars;
        p.missionStars[id] = stars;
      }
      const index = MISSIONS.findIndex(m => m.id === id);
      const next = MISSIONS[index + 1];   // unlock the next mission
      if (next && !p.unlockedMissions.includes(next.id)) {
        p.unlockedMissions.push(next.id);
        result.unlocked = next;
      }
    });
    result.newBadges = checkBadges();
    return result;
  }

  // Called when a quiz round ends
  // bonus = extra points from combos (3 or more right answers in a row)
  function finishQuiz(level, correct, total, bonus) {
    const points = correct * QUIZ_POINTS[level] + (bonus || 0);
    const perfect = correct === total;
    AstroStore.update(p => {
      p.points += points;
      p.quizPlayed[level] = (p.quizPlayed[level] || 0) + 1;
      if (p.quizBest[level] === null || correct > p.quizBest[level]) p.quizBest[level] = correct;
      if (perfect) p.perfectQuizzes += 1;
    });
    return { points, perfect, newBadges: checkBadges() };
  }

  // Called when the player presses "I learned this!"
  function learnTopic(topicId) {
    let first = false;
    AstroStore.update(p => {
      if (!p.learnedTopics.includes(topicId)) {
        p.learnedTopics.push(topicId);
        p.points += TOPIC_POINTS;
        first = true;
      }
    });
    return { first, points: first ? TOPIC_POINTS : 0, newBadges: checkBadges() };
  }

  // Called the first time a Space Lab tool is used ("weight", "age", "travel", "memory")
  function labUse(tool) {
    let first = false;
    AstroStore.update(p => {
      if (!p.labUsed.includes(tool)) { p.labUsed.push(tool); p.points += LAB_POINTS; first = true; }
    });
    return { first, points: first ? LAB_POINTS : 0, newBadges: checkBadges() };
  }

  // Called when the player answers today's Daily Challenge (only counts once per day)
  function dailyAnswer(isCorrect) {
    const t = AstroStore.today();
    let counted = false;
    AstroStore.update(p => {
      if (p.dailyDone === t) return;
      p.dailyDone = t;
      counted = true;
      if (isCorrect) { p.points += DAILY_POINTS; p.dailyCorrect += 1; }
    });
    return { counted, points: counted && isCorrect ? DAILY_POINTS : 0, newBadges: checkBadges() };
  }

  // Called when the memory game is won; moves = number of tries
  function memoryWin(moves) {
    let first = false, newBest = false;
    AstroStore.update(p => {
      if (p.memoryBest === null || moves < p.memoryBest) { p.memoryBest = moves; newBest = true; }
      if (!p.labUsed.includes("memory")) { p.labUsed.push("memory"); p.points += LAB_POINTS; }
      if (!p.memoryWon) { p.memoryWon = true; p.points += MEMORY_POINTS; first = true; }
    });
    return { first, newBest, points: first ? MEMORY_POINTS + LAB_POINTS : 0, newBadges: checkBadges() };
  }

  // Overall learning progress as a number 0–100
  function learningProgress(p) {
    const total = TOPIC_TOTAL + MISSIONS.length + QUIZ_LEVELS.length;
    const quizzes = QUIZ_LEVELS.filter(l => p.quizPlayed[l] > 0).length;
    const done = p.learnedTopics.length + p.completedMissions.length + quizzes;
    return { percent: Math.round((done / total) * 100), done, total, quizzes };
  }

  // Current rank + progress toward the next one
  function rank(p) {
    let index = 0;
    RANKS.forEach((r, i) => { if (p.points >= r.min) index = i; });
    const current = RANKS[index];
    const next = RANKS[index + 1] || null;
    const percent = next ? Math.round(((p.points - current.min) / (next.min - current.min)) * 100) : 100;
    return { current, next, percent };
  }

  return {
    MISSION_POINTS, QUIZ_POINTS, TOPIC_POINTS, TOPIC_TOTAL, LAB_POINTS, LAB_TOOLS, DAILY_POINTS, MEMORY_POINTS, COMBO_POINTS, RANKS, BADGES,
    checkBadges, completeMission, finishQuiz, learnTopic, labUse, dailyAnswer, memoryWin, learningProgress, rank
  };
})();
