# AstroBase: Hackathon Presentation Notes

**Suggested flow: 5 minutes + 2 minute live demo.** One slide per heading below.

---

## 1. Title
**AstroBase – Junior Astronaut Mission Trainer**
*Learn space by training like a real astronaut.* (Team name, 4 members)

## 2. Problem Statement
- Many children find science lessons boring because they are text-heavy and passive.
- Space is one of the most exciting topics for kids, but good material is scattered, often too advanced, and rarely interactive.
- Children get no instant feedback or sense of progress, so motivation drops.

## 3. Proposed Solution
A **game-style learning website** where a child becomes a "junior astronaut". They explore space topics, fly 5 training missions, take quizzes, and earn stars, points and badges. It uses **real NASA pictures** so learning connects to real science.

## 4. Objectives
1. Teach space basics (planets, Moon, Sun, stars, rockets, ISS, exploration) in simple language.
2. Make learning active with missions and quizzes.
3. Motivate with rewards, ranks and visible progress.
4. Connect children to real NASA data.
5. Run on any device with no installation.

## 5. Unique Features
- Cartoon astronaut guide (**Cosmo**) and a space-adventure design.
- **5 unlockable missions**, each with its own mini-game (catch moon rocks, drive a Mars rover, order the planets, rocket pre-launch checks and countdown, match ISS parts).
- 3 quiz difficulty levels with instant ✅/❌ feedback and explanations.
- Stars, points, **11 badges**, 5 ranks and a learning-progress meter.
- **Real vs simulation labels:** green "Real NASA Data" and orange "Training Simulation" tags teach children to tell fact from game.
- **Offline-safe:** sample content appears if the NASA API fails.
- Progress saved automatically. Works on laptop, tablet and phone.

## 6. Target Audience
- Primary: children aged **8–14**.
- Secondary: teachers and parents, schools, science clubs and planetariums.

## 7. Technology Stack
| Layer | Tools |
|---|---|
| Structure | HTML5 |
| Style and animation | CSS3 (gradients, animations, responsive grid), SVG art |
| Logic | JavaScript (quiz scoring, missions, rewards) |
| Data saving | Browser LocalStorage |
| Real data | NASA APOD, NASA Image and Video Library, Mars Rover Photos (via `fetch()`) |
| Teamwork | Git and GitHub, VS Code |

## 8. System Architecture
```
 ┌────────────────────────── Browser (child's device) ──────────────────────────┐
 │  Pages:  Home │ Learn │ Missions │ Quiz │ Rewards │ Profile                  │
 │        │            │            │          │         │                      │
 │  Logic: home.js  learn.js   missions.js  quiz.js   rewards-page.js/profile.js│
 │                          ▼                                                   │
 │          rewards.js  (points • stars • badges • unlock rules)                │
 │                          ▼                                                   │
 │          storage.js  ───►  LocalStorage (player progress)                    │
 │                                                                              │
 │  nasa.js ──► NASA APIs (APOD, Image Library, Mars photos) ─ fallback samples │
 └──────────────────────────────────────────────────────────────────────────────┘
        Later: storage.js ──► Backend API ──► Database (accounts, leaderboards)
```
Modular design: each file has one job, so the team can work in parallel and a backend can be added by changing just `storage.js`.

## 9. Demo Script (2 minutes)
1. Home: enter name → show daily fact and NASA picture of the day.
2. Learn: open *Eight Planets*, tap Saturn, press "I learned this!" (+10 points).
3. Missions: play Moon Explorer → mission complete screen, badge, Mars unlocks.
4. Quiz: play a Medium quiz, show ✅/❌ feedback and the final score.
5. Profile and Rewards: show points, badges, learning progress. **Refresh** to prove progress is saved.
6. Resize the window (or show a phone) to show responsive design.

## 10. Future Enhancements
- User accounts, cloud saving, classroom leaderboards (Node.js or Firebase).
- Teacher dashboard with progress reports.
- More missions (Jupiter's moons, black holes) and more quiz questions.
- Voice narration and multiple languages (Hindi, Tamil, Telugu, etc.).
- AR sky map, live ISS tracker and rocket launch calendar.
- Accessibility modes (dyslexia-friendly font, screen-reader improvements).

## 11. Advantages and Real-World Impact
- Makes STEM fun and builds curiosity and early interest in space careers (ISRO, NASA and more).
- Free, lightweight, and runs on low-cost devices and school computers.
- Instant feedback and rewards improve motivation and retention.
- Teaches children to separate real science data from simulations.
- Built entirely with open web technologies, so it is easy for schools and students to extend.

## 12. Thank You and Q&A
**Likely questions**
- *How is the data saved?* In the browser's LocalStorage. A database can be added later.
- *What if NASA is down?* Sample content appears automatically.
- *Is the API key safe?* We use NASA's free public key. A backend would hide keys in production.
- *Is it safe for kids?* No logins, no ads, no personal data collected, and only a first name typed by the child is stored on their own device.
