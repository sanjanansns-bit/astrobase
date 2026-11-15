# 🚀 AstroBase – Junior Astronaut Mission Trainer

A fun space-learning game for children aged 8–14. Built with plain **HTML, CSS and JavaScript**. No backend needed. Progress is saved in the browser with **LocalStorage**.

---

## 1. Run it on your computer (VS Code)

1. Install **VS Code** (https://code.visualstudio.com) and the extension **Live Server** (by Ritwick Dey).
2. Unzip the project. In VS Code choose **File → Open Folder…** and pick the `astrobase` folder.
3. Open `index.html`, then **right-click → Open with Live Server** (or click **Go Live** at the bottom right).
4. The site opens in your browser. Edit a file, press **Ctrl+S**, and the page refreshes by itself.

> You need an internet connection for the NASA pictures and Google Fonts. Without internet the site still works and shows **sample content** instead.

---

## 2. Folder map (who owns what)

```
astrobase/
├── index.html        Home dashboard          (Member 1)
├── learn.html        Space Learning Zone     (Member 2)
├── missions.html     Mission Training Zone   (Member 3)
├── quiz.html         Quiz Zone               (Member 3)
├── lab.html          Space Lab (NEW)         (Member 2 + 3)
├── rewards.html      Rewards Centre          (Member 4)
├── profile.html      Astronaut Profile       (Member 4)
├── css/
│   ├── style.css     Shared colours, navbar, buttons, planets   (Member 1)
│   ├── home.css      Home page only                             (Member 1)
│   ├── learn.css     Learning Zone only                         (Member 2)
│   ├── missions.css  Missions only                              (Member 3)
│   ├── quiz.css      Quiz only                                  (Member 3)
│   ├── lab.css       Space Lab only                             (Member 2)
│   └── profile.css   Profile + Rewards pages                    (Member 4)
└── js/
    ├── config.js         NASA API key + addresses               (Member 4)
    ├── storage.js        Save/load player data (LocalStorage)   (Member 4)
    ├── rewards.js        Points, stars, badges, ranks, unlocks  (Member 4)
    ├── nasa.js           NASA APOD, Image Library, Mars photos  (Member 4)
    ├── rewards-page.js   Rewards page                           (Member 4)
    ├── profile.js        Profile page                           (Member 4)
    ├── art.js            Cartoon astronaut and rocket (SVG)     (Member 1)
    ├── nav.js            Navbar, toasts, pop-ups, confetti      (Member 1)
    ├── home.js           Home page logic                        (Member 1)
    ├── learn-data.js     ALL learning text and facts            (Member 2)
    ├── learn.js          Learning Zone logic                    (Member 2)
    ├── missions-data.js  Mission texts                          (Member 3)
    ├── missions.js       The 5 mission games                    (Member 3)
    ├── quiz-data.js      ALL quiz questions                     (Member 3)
    ├── glossary-data.js  Space words + fun facts (NEW)          (Member 2)
    ├── settings.js       Settings window, welcome tour, read-aloud (NEW) (Member 1)
    ├── sound.js          Sound effects with Web Audio (NEW)     (Member 1)
    ├── cosmo.js          "Ask Cosmo" chat helper (NEW)          (Member 2)
    ├── lab.js            Space Lab tools and memory game (NEW)  (Member 3)
    └── quiz.js           Quiz logic and scoring                 (Member 3)
```

**Script order matters.** In each HTML file the `<script>` lines go from the "basic" files (config, storage) to the page's own file. Every page loads the same shared chain (config, storage, art, missions-data, rewards, nav, learn-data, glossary-data, quiz-data, settings, sound, cosmo) and then its own file, so Cosmo can answer from the data files. Never load a data file twice: a repeated `const` stops the page. A file can only use things defined above it.

---

## 3. How the game rules work

| Action | Reward |
|---|---|
| Finish a mission (first time) | +50 points, and 1–3 ⭐ (fewer mistakes = more stars) |
| Replay a mission | Only better star scores count, with no extra points |
| Correct quiz answer | +10 Easy, +15 Medium, +20 Hard |
| "I learned this!" on a topic | +10 points |
| Finish a mission | Unlocks the next mission |
| Daily Challenge (Home page, once a day) | +5 points for a right answer |
| Try each of the 4 Space Lab tools (first time) | +5 points each |
| First memory-game win | +10 points |
| Quiz combo (3rd right answer in a row onward) | +5 bonus points each |
| Visit on consecutive days | 🔥 streak, shown in the navbar |

Missions unlock in order: Moon → Mars → Solar System → Rocket Launch → Space Station.
There are 14 badges (see `js/rewards.js`) and 5 ranks.

**Easy changes for beginners**
- Add a quiz question: copy one block in `js/quiz-data.js`.
- Add a fact or topic: edit `js/learn-data.js` (if you add a topic, also change `TOPIC_TOTAL` in `js/rewards.js`).
- Change colours: edit the `:root { ... }` block at the top of `css/style.css`.
- Change point values: edit the top of `js/rewards.js`.

---

## 4. NASA data

| Feature | API | Where it shows | Key needed? |
|---|---|---|---|
| Astronomy Picture of the Day | `api.nasa.gov/planetary/apod` | Home page | Yes (DEMO_KEY works) |
| NASA photo gallery | `images-api.nasa.gov/search` | Learn topics and missions | No |
| Curiosity rover photos | `api.nasa.gov/mars-photos/...` | Mars mission | Yes (falls back to the Image Library) |

**Get your own free key:** go to https://api.nasa.gov, fill in the form, and paste the key from the email into `js/config.js` (`API_KEY`). `DEMO_KEY` works but allows only a few requests per hour.

**How `fetch()` is used** (from `js/nasa.js`):
```js
const response = await fetch(url);          // ask NASA
if (!response.ok) throw new Error("Problem"); // check the answer
const data = await response.json();         // turn it into a JS object
```
Everything is wrapped in `try / catch` with an 8-second time limit. If NASA fails, **sample content** appears with a yellow "Sample content (offline)" label, so the site never looks broken.

**Real data vs simulation:** every NASA section has a green **🛰️ Real NASA Data** tag. Every game has an orange **🎮 Training Simulation** tag.

**About API key safety:** a website with no backend cannot hide a key, because anyone can open the browser tools and see it. NASA keys are free and low-risk. Never put passwords or paid keys in this project. If you use your own key, add `js/config.js` to `.gitignore` (and keep a copy named `config.example.js` with `DEMO_KEY`). When you add a backend later, keep the key on the server in an environment variable.

---

## 5. Working together with Git and GitHub

**One-time setup (Member 4 does this):**
1. Create a free account at github.com. Click **New repository**, name it `astrobase`, and leave all the "Add a README / .gitignore / license" boxes **unticked** (the project already has them).
2. In VS Code, open the terminal (**Terminal → New Terminal**) inside the `astrobase` folder:
```
git init
git add .
git commit -m "Initial AstroBase project"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/astrobase.git
git push -u origin main
```
3. On GitHub: **Settings → Collaborators → Add people**, then add the other three members.

**Everyone else (once):**
```
git clone https://github.com/MEMBER4-USERNAME/astrobase.git
```
Then open the cloned folder in VS Code.

**Daily routine for every member.** Work on your **own branch**:
```
git checkout main
git pull                          # get the latest team work
git checkout -b member2-learning  # your own branch (new name per task)
   ... edit YOUR files, test with Live Server ...
git add .
git commit -m "Add stars and galaxies facts"
git push -u origin member2-learning
```
Then on GitHub click **Compare & pull request → Create pull request**. Member 4 reviews it, clicks **Merge**, and everyone runs `git checkout main` and `git pull`.

**Rules to avoid conflicts**
- Only edit files you own (see the folder map). If you need a change in someone else's file, ask them.
- `git pull` before you start every session.
- Commit small and often, with clear messages.
- If Git says **CONFLICT**, don't panic: open the file, find the `<<<<<<<` lines, keep the right version, delete the marker lines, then `git add .` and `git commit`. Ask Member 4 for help.

---

## 6. Finding and fixing errors

1. Open the site, then press **F12** (Developer Tools) and click the **Console** tab. Red text is an error. It tells you the file and line number, for example `home.js:42`.
2. Common problems:

| Symptom | Likely cause and fix |
|---|---|
| Blank page, red error "X is not defined" | A `<script>` line is missing or in the wrong order in the HTML file |
| Style doesn't change | Hard refresh with **Ctrl+Shift+R**, and check the `<link>` filename |
| NASA picture shows "Sample" | No internet, or `DEMO_KEY` limit reached. Wait or use your own key |
| Progress vanished | Browser "private mode" or cleared site data. Normal mode keeps it |
| Want to start over | Profile page → **Reset all my progress** |

3. To inspect saved data: **F12 → Application → Local Storage → `astrobase_player_v1`**.

---

## 7. Test checklist (Member 4)

- [ ] Every navbar button opens the right page (also in the phone menu ☰)
- [ ] Home: name pop-up works, progress bars fill, "Another fact" changes the fact
- [ ] NASA picture shows (or the sample appears when offline, with a Try again button)
- [ ] Learn: all 8 topics open; planet explorer works; "I learned this!" gives points only once
- [ ] Missions: only Moon is open at the start; each mission can be completed; the next unlocks
- [ ] Quiz: all 3 levels; 4 options; ✅/❌ feedback; score = correct × points; results screen
- [ ] Badges appear on Rewards and Profile; the navbar ⭐ / 🏆 numbers update
- [ ] Refresh the page: everything is still saved
- [ ] Resize the browser to a phone width: no sideways scrolling

---

## 8. Ideas for later (backend and database)

Because only `js/storage.js` touches LocalStorage, you can replace its `get / update / reset` with `fetch()` calls to a server (Node.js + Express, or Firebase) and add logins, classroom leaderboards and teacher dashboards without rewriting the games.


---

## 9. What is new in version 2 (more interactive, informative and friendly)

- **Home:** time-of-day greeting, 🔥 daily streak, a Daily Challenge question, and a welcome tour for new players.
- **Learn:** search box, reading time, 🔊 "Read to me", a Quick check question (a right answer marks the topic learned) and previous/next buttons.
- **Quiz:** a 50:50 helper (once per round) and a combo bonus.
- **Space Lab (new page):** weight on other planets, age on other planets, travel-time calculator, planet memory game and a searchable glossary of 31 space words.
- **Ask Cosmo (every page):** a chat helper that answers from the data files with keyword matching. It is not an AI service, so it works offline and is safe for children. To teach it something, add to `learn-data.js` or `glossary-data.js`, or add a rule inside `reply()` in `cosmo.js`.
- **Friendly settings (⚙️):** bigger text, sound effects on/off, calm mode (fewer animations), skip-to-content link for keyboard users.
- **Profile:** choose your astronaut suit colour; see streaks and lab stats.
- **3 new badges:** Daily Explorer, Lab Scientist, Daily Hero.


Website link: https://effortless-zabaione-35a80c.netlify.app/
