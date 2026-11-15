/* =========================================================
   cosmo.js – "Ask Cosmo", the friendly astronaut helper (Member 2 + 3)
   A chat window in the corner of every page. It is NOT an AI service:
   it looks for keywords in what the child types and answers from
   learn-data.js, glossary-data.js and quiz-data.js, so it works offline
   and is 100% safe for children.
   To teach Cosmo something new, add to those data files, or add a
   rule inside reply() below.
   ========================================================= */
(function () {
  // Which topic page matches which words
  const TOPIC_WORDS = {
    solar: "solar system|\\borbit",
    planets: "\\bplanets?\\b",
    moonsun: "\\bmoons?\\b|\\bsun\\b",
    stars: "\\bstars?\\b|galax|milky way|constellation",
    astronauts: "astronaut|spacesuit|spacewalk",
    rockets: "rocket|\\blaunch",
    iss: "\\biss\\b|space station",
    explore: "explor|\\bisro\\b|chandrayaan|voyager|mangalyaan|\\bnasa\\b"
  };

  const CHIPS = [
    { label: "🪐 Tell me about Mars", ask: "Tell me about Mars" },
    { label: "🎲 Fun fact", ask: "fun fact" },
    { label: "🧠 Quiz me!", ask: "quiz me" },
    { label: "🏅 How do I get badges?", ask: "how do i get badges" },
    { label: "❓ What can you do?", ask: "help" }
  ];

  let panel, log, input, started = false, pendingQuiz = null;

  function build() {
    const p = AstroStore.get();
    const fab = document.createElement("button");
    fab.id = "cosmo-fab";
    fab.type = "button";
    fab.setAttribute("aria-label", "Ask Cosmo, the astronaut helper");
    fab.innerHTML = `<span class="fab-face" aria-hidden="true">🧑‍🚀</span><span class="fab-label">Ask Cosmo</span>`;
    document.body.appendChild(fab);

    panel = document.createElement("section");
    panel.id = "cosmo-panel";
    panel.className = "hidden";
    panel.setAttribute("aria-label", "Chat with Cosmo");
    panel.innerHTML = `
      <header><span class="c-avatar" aria-hidden="true">🧑‍🚀</span>
        <div><b>Cosmo</b><small>Your astronaut helper</small></div>
        <button type="button" id="cosmo-close" aria-label="Close chat">✕</button></header>
      <div id="cosmo-log" class="c-log" aria-live="polite"></div>
      <div id="cosmo-chips" class="c-chips"></div>
      <form id="cosmo-form" class="c-form" autocomplete="off">
        <input id="cosmo-input" type="text" maxlength="120" placeholder="Ask about space…" aria-label="Type your question">
        <button class="btn btn-small btn-orange" type="submit">Send</button>
      </form>`;
    document.body.appendChild(panel);

    log = panel.querySelector("#cosmo-log");
    input = panel.querySelector("#cosmo-input");

    const chips = panel.querySelector("#cosmo-chips");
    CHIPS.forEach(c => {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = c.label;
      b.addEventListener("click", () => ask(c.ask, c.label));
      chips.appendChild(b);
    });

    fab.addEventListener("click", toggle);
    panel.querySelector("#cosmo-close").addEventListener("click", toggle);
    panel.querySelector("#cosmo-form").addEventListener("submit", e => {
      e.preventDefault();
      const text = input.value.trim();
      if (!text) return;
      input.value = "";
      ask(text, text);
    });
    document.addEventListener("keydown", e => { if (e.key === "Escape" && !panel.classList.contains("hidden")) toggle(); });
    window.openCosmo = () => { if (panel.classList.contains("hidden")) toggle(); };
  }

  function toggle() {
    const open = panel.classList.toggle("hidden") === false;
    document.getElementById("cosmo-fab").classList.toggle("hide", open && window.innerWidth < 600);
    if (open) {
      if (!started) {
        started = true;
        const name = AstroStore.get().name;
        say({ text: `Hi ${name === "Cadet" ? "there" : name}! I'm Cosmo. Ask me about planets, the Moon, rockets, astronauts or how AstroBase works. You can also tap a button below.` });
      }
      input.focus();
    } else {
      document.getElementById("cosmo-fab").classList.remove("hide");
    }
  }

  // ----- message helpers -----
  function addBubble(who, text, extra) {
    const b = document.createElement("div");
    b.className = "c-msg " + who;
    const t = document.createElement("span");
    t.textContent = text;           // textContent keeps typed text safe
    b.appendChild(t);
    if (extra) b.appendChild(extra);
    log.appendChild(b);
    log.scrollTop = log.scrollHeight;
    return b;
  }
  function linksEl(links) {
    if (!links || !links.length) return null;
    const wrap = document.createElement("div");
    wrap.className = "c-links";
    links.forEach(l => {
      const a = document.createElement("a");
      a.href = l.href;
      a.textContent = l.label;
      wrap.appendChild(a);
    });
    return wrap;
  }
  function say(msg) {
    if (msg.quiz) { return quizMe(); }
    addBubble("bot", msg.text, linksEl(msg.links));
  }

  function ask(text, shown) {
    addBubble("me", shown);
    if (pendingQuiz) { pendingQuiz = null; }
    const typing = addBubble("bot typing", "…");
    setTimeout(() => {
      typing.remove();
      say(reply(text));
    }, 350);
  }

  // ----- quiz inside the chat -----
  function quizMe() {
    const levels = Object.keys(QUIZ_LEVELS);
    const L = QUIZ_LEVELS[levels[Math.floor(Math.random() * levels.length)]];
    const q = L.questions[Math.floor(Math.random() * L.questions.length)];
    const opts = q.options.map((t, i) => ({ t, ok: i === q.answer })).sort(() => Math.random() - 0.5);
    const holder = document.createElement("div");
    holder.className = "c-quiz";
    opts.forEach(o => {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = o.t;
      b.addEventListener("click", () => {
        holder.querySelectorAll("button").forEach(x => { x.disabled = true; });
        b.classList.add(o.ok ? "correct" : "wrong");
        if (!o.ok) holder.querySelectorAll("button").forEach((x, i) => { if (opts[i].ok) x.classList.add("correct"); });
        addBubble("bot", (o.ok ? "🎉 Correct! " : "😮 Not quite. ") + q.why, linksEl([{ label: "🧠 Another one", href: "#" }]));
        const again = log.lastChild.querySelector("a");
        again.addEventListener("click", ev => { ev.preventDefault(); ask("quiz me", "🧠 Another one"); });
      });
      holder.appendChild(b);
    });
    addBubble("bot", "Quick question: " + q.q, holder);
  }

  // ----- the brain: keyword rules -----
  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
  function has(t, words) { return words.some(w => t.includes(w)); }

  function reply(raw) {
    const t = raw.toLowerCase().replace(/[?!.,]/g, " ").replace(/\s+/g, " ").trim();
    const p = AstroStore.get();

    if (/^(hi|hello|hey|hii|namaste|yo)( |$)/.test(t)) return { text: `Hello ${p.name === "Cadet" ? "cadet" : p.name}! 🚀 What would you like to know about space?` };
    if (has(t, ["thank"])) return { text: "You're welcome! Keep exploring, future astronaut! ⭐" };
    if (has(t, ["quiz me", "test me", "ask me a question", "question for me"])) return { quiz: true };
    if (has(t, ["fun fact", "tell me a fact", "tell me something", "surprise", "random fact", " fact"])) return { text: pick(SPACE_FACTS) };
    if (has(t, ["badge", "achievement", "trophy"])) {
      const names = Rewards.BADGES.slice(0, 5).map(b => b.name).join(", ");
      return { text: `There are ${Rewards.BADGES.length} badges, such as ${names} and more. You've earned ${p.badges.length} so far. Finish missions, ace quizzes, learn topics and visit every day to unlock them!`, links: [{ label: "🏅 See all badges", href: "rewards.html" }] };
    }
    if (/\b(points?|scores?|rewards?|ranks?|earn)\b/.test(t)) {
      return { text: `You earn ${Rewards.MISSION_POINTS} points for each new mission, ${Rewards.QUIZ_POINTS.easy}-${Rewards.QUIZ_POINTS.hard} points for each right quiz answer, ${Rewards.TOPIC_POINTS} points for learning a topic and ${Rewards.DAILY_POINTS} for the Daily Challenge. You have ${p.points} points now!`, links: [{ label: "🏆 Rewards Centre", href: "rewards.html" }] };
    }
    if (has(t, ["streak", "daily"])) return { text: `You're on a ${p.streak}-day streak! Visit every day to keep it going, and try the Daily Challenge on the Home page. 🔥`, links: [{ label: "🏠 Home", href: "index.html" }] };
    if (has(t, ["help", "what can you do", "how do i", "how to", "how does", "guide", "tour"])) {
      return { text: "I can tell you about planets and space words, share fun facts, quiz you, and explain how to earn points and badges. Try: \"What is a black hole?\", \"How big is Jupiter?\" or \"quiz me\".", links: [{ label: "🎓 Replay the tour", href: "#tour" }] };
    }
    if (/\b(lab|weight|memory|glossary)\b|age on/.test(t)) return { text: "The Space Lab has a weight calculator, an age calculator, a travel-time tool, a memory game and a glossary of space words.", links: [{ label: "🔬 Open the Space Lab", href: "lab.html" }] };
    if (has(t, ["mission"]) && !has(t, ["planet"])) {
      return { text: `There are ${MISSIONS.length} missions: ${MISSIONS.map(m => m.title.replace(" Mission", "")).join(", ")}. You've finished ${p.completedMissions.length}. Finishing one unlocks the next!`, links: [{ label: "🛰️ Go to missions", href: "missions.html" }] };
    }
    if (has(t, ["nasa picture", "picture of the day", "apod"])) return { text: "The Home page shows NASA's Astronomy Picture of the Day, a new real space photo every day!", links: [{ label: "🏠 See it", href: "index.html" }] };

    // a planet?
    const planet = PLANETS.find(x => new RegExp("\\b" + x.name.toLowerCase() + "\\b").test(t));
    if (planet && !has(t, ["moon of", "moons of"])) {
      return { text: `${planet.name} (${planet.type.toLowerCase()}): ${planet.fact} It is ${planet.distance} from the Sun, one year lasts ${planet.year}, and it has ${planet.moons.toLowerCase()} moon${planet.moons === "1" ? "" : "s"}.`, links: [{ label: "🪐 Planet Explorer", href: "learn.html#planets" }] };
    }
    // a glossary word? (longest match first)
    const term = GLOSSARY.slice().sort((a, b) => b.term.length - a.term.length).find(g => new RegExp("\\b" + g.term.toLowerCase() + "s?\\b").test(t));
    if (term) return { text: `${term.term}: ${term.def}`, links: [{ label: "📖 Glossary", href: "lab.html#glossary" }] };
    // a topic?
    for (const id in TOPIC_WORDS) {
      if (new RegExp(TOPIC_WORDS[id]).test(t)) {
        const topic = TOPICS.find(x => x.id === id);
        return { text: `${topic.title}: ${topic.paragraphs[0]}`, links: [{ label: `${topic.icon} Read more`, href: "learn.html#" + id }] };
      }
    }
    return { text: pick([
      "Hmm, I'm not sure about that one. Try asking about a planet, the Moon, rockets, astronauts or a space word like \"nebula\".",
      "I'm still learning! Ask me about planets, stars, the ISS, or say \"quiz me\" or \"fun fact\"."
    ]) };
  }

  // The "#tour" link replays the welcome tour
  document.addEventListener("click", e => {
    const a = e.target.closest && e.target.closest("#cosmo-panel a");
    if (a && a.getAttribute("href") === "#tour") { e.preventDefault(); Tour.start(); }
  });

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", build);
  else build();
})();
