/* =========================================================
   missions-data.js – the 5 missions' information (Member 3)
   Only TEXT lives here. The games are in missions.js.
   Missions unlock in this order (top to bottom).
   starThresholds: [maxMistakesFor3Stars, maxMistakesFor2Stars]
   ========================================================= */
const MISSIONS = [
  {
    id: "moon", number: 1, icon: "🌙", planet: "moon",
    title: "Moon Explorer Mission",
    tagline: "Walk on the Moon and collect rock samples!",
    intro: "Cadet, the Moon is our closest neighbour in space, about 384,400 km away. Twelve astronauts have walked on it. Today it is YOUR turn! Rocks on the Moon are millions of years old and help scientists learn how the Moon was born.",
    objectives: ["Put on your moon boots", "Collect 5 moon rock samples", "Miss as few rocks as you can"],
    instructions: ["Press the Start button.", "Moon rocks 🪨 will pop up, but only for a moment!", "Click each rock quickly to collect it.", "Collect 5 rocks to finish the mission."],
    nasaQuery: "apollo moon landing astronaut", activity: "moon", starThresholds: [1, 3]
  },
  {
    id: "mars", number: 2, icon: "🔴", planet: "mars",
    title: "Mars Exploration Mission",
    tagline: "Drive the rover across the red planet!",
    intro: "Mars is called the Red Planet because its soil is full of rusty iron. Robot rovers like Curiosity and Perseverance explore it for NASA. Your job is to drive the rover to a rock sample without bumping into boulders.",
    objectives: ["Drive the rover safely", "Avoid every boulder 🪨", "Reach the science sample 🧪"],
    instructions: ["Use the arrow buttons (or your keyboard arrow keys).", "The rover 🤖 starts at the top-left corner.", "Boulders and the edge of the map make you bump!", "Reach the sample 🧪 in the bottom-right corner."],
    nasaQuery: "mars rover curiosity", activity: "mars", starThresholds: [1, 3]
  },
  {
    id: "solar", number: 3, icon: "🪐", planet: "saturn",
    title: "Solar System Explorer",
    tagline: "Put the eight planets in order from the Sun!",
    intro: "Our Solar System has one star (the Sun) and eight planets going around it. Planet order is a classic astronaut test. Can you remember which planet comes first, and which is the farthest from the Sun?",
    objectives: ["Start with the planet nearest the Sun", "Place all 8 planets in order", "Use hints only if you need them"],
    instructions: ["Click the planet that is CLOSEST to the Sun first.", "Then click the next closest, and so on.", "A wrong click counts as a mistake.", "Stuck? Press Hint (it counts as a mistake)."],
    nasaQuery: "solar system planets", activity: "solar", starThresholds: [1, 4]
  },
  {
    id: "rocket", number: 4, icon: "🚀", planet: "mars",
    title: "Rocket Launch Mission",
    tagline: "Run the pre-launch checks and blast off!",
    intro: "Before a rocket launches, the crew checks every system. A rocket needs to reach about 28,000 km/h to stay in orbit around Earth. Mission Control needs YOU to run the checklist and press the launch button!",
    objectives: ["Complete all 5 real launch checks", "Ignore silly items", "Launch the rocket!"],
    instructions: ["Click each item that a real rocket needs.", "Watch out! Some items are NOT part of a launch checklist.", "When all 5 real checks are done, the LAUNCH button turns on.", "Press LAUNCH and watch the countdown."],
    nasaQuery: "rocket launch", activity: "rocket", starThresholds: [0, 2]
  },
  {
    id: "station", number: 5, icon: "🛰️", planet: "earth",
    title: "Space Station Mission",
    tagline: "Match the parts of the International Space Station!",
    intro: "The International Space Station (ISS) orbits Earth about 400 km up, racing around our planet every 90 minutes. Astronauts from many countries live and work there. Show that you know what its important parts do!",
    objectives: ["Match 5 ISS parts to their jobs", "Learn how the station works", "Become Station Commander"],
    instructions: ["Click a part on the left.", "Then click the job that matches it on the right.", "Correct matches turn green and stay locked.", "Match all 5 pairs to finish."],
    nasaQuery: "international space station", activity: "station", starThresholds: [1, 3]
  }
];
