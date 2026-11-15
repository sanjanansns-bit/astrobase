/* =========================================================
   learn-data.js – all the educational text (Member 2)
   Want to add a topic or fact? Edit ONLY this file.
   Each topic: id, icon, title, blurb, visual, paragraphs, facts, didYouKnow, check {q, options, answer}, nasaQuery
   visual = which picture to show: "orbits" | "planets" | "moonsun" | "stars" | "astronaut" | "rocket" | "iss" | "explore"
   ========================================================= */
const TOPICS = [
  {
    id: "solar", icon: "☀️", title: "The Solar System", color: "#ffb300", visual: "orbits",
    blurb: "Our cosmic neighbourhood: one star and everything that goes around it!",
    paragraphs: [
      "The Solar System is the Sun and everything that travels around it: eight planets, their moons, dwarf planets, asteroids and comets.",
      "The Sun's gravity is like an invisible rope that keeps every planet moving in a path called an orbit. The planets closest to the Sun go around fastest."
    ],
    facts: [
      { icon: "🌍", text: "The four inner planets (Mercury, Venus, Earth, Mars) are small and rocky." },
      { icon: "🪐", text: "The four outer planets (Jupiter, Saturn, Uranus, Neptune) are giants made mostly of gas and ice." },
      { icon: "☄️", text: "Between Mars and Jupiter is the asteroid belt, full of space rocks." },
      { icon: "🧮", text: "The Sun holds about 99.8% of all the mass in the Solar System." }
    ],
    didYouKnow: "A memory trick for the planet order: \"My Very Educated Mother Just Served Us Noodles\" (Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune).",
    check: { q: "What keeps the planets moving around the Sun?", options: ["Wind", "Gravity", "Magnets", "Sound"], answer: 1 },
    nasaQuery: "solar system"
  },
  {
    id: "planets", icon: "🪐", title: "The Eight Planets", color: "#ff7a3d", visual: "planets",
    blurb: "Meet every planet! Tap one to learn its secrets.",
    paragraphs: [
      "A planet is a big round world that orbits a star. Our Sun has eight of them, and each one is totally different.",
      "Tap a planet below to see how far it is from the Sun, how long its year lasts and one surprising fact."
    ],
    facts: [], // the planet explorer (PLANETS list below) is used instead
    didYouKnow: "Pluto used to be called the ninth planet. In 2006 scientists named it a dwarf planet because it is much smaller than the eight planets.",
    check: { q: "Which planet is tilted so much that it spins on its side?", options: ["Uranus", "Mars", "Earth", "Mercury"], answer: 0 },
    nasaQuery: "planets"
  },
  {
    id: "moonsun", icon: "🌙", title: "The Moon and the Sun", color: "#ffd93d", visual: "moonsun",
    blurb: "Our nearest rock and our nearest star.",
    paragraphs: [
      "The Moon is Earth's natural satellite. It is about 384,400 km away and travels around Earth about once a month. It shines because it reflects sunlight, it makes no light of its own.",
      "The Sun is a star: a giant ball of hot glowing gas. Its light and heat make life on Earth possible. It is about 4.6 billion years old."
    ],
    facts: [
      { icon: "🏋️", text: "Moon gravity is about 1/6 of Earth's. You could jump six times higher!" },
      { icon: "👨‍🚀", text: "Twelve astronauts have walked on the Moon, during the Apollo missions from 1969 to 1972." },
      { icon: "🔥", text: "The Sun's surface is about 5,500 °C. Its core is about 15 million °C!" },
      { icon: "🌗", text: "The Moon's phases happen because we see different amounts of its sunlit side." }
    ],
    didYouKnow: "NEVER look straight at the Sun, not even with sunglasses. Its light can hurt your eyes. Scientists use special filters and telescopes.",
    check: { q: "Why does the Moon shine in the night sky?", options: ["It makes its own light", "It reflects sunlight", "It is a small star", "It glows from lava"], answer: 1 },
    nasaQuery: "moon sun"
  },
  {
    id: "stars", icon: "✨", title: "Stars and Galaxies", color: "#8f6bff", visual: "stars",
    blurb: "Billions of suns in giant swirling cities of stars.",
    paragraphs: [
      "A star is a huge ball of gas that makes its own light and heat. Stars shine because they squeeze tiny atoms together in their cores.",
      "Stars live in giant groups called galaxies. Our home galaxy is the Milky Way, a spiral that holds hundreds of billions of stars. The universe has billions of galaxies!"
    ],
    facts: [
      { icon: "🎨", text: "Star colours show temperature: blue stars are the hottest, red stars are cooler." },
      { icon: "🌀", text: "Galaxies come in shapes: spiral, elliptical and irregular." },
      { icon: "📏", text: "A light-year is how far light travels in one year, about 9.5 trillion km." },
      { icon: "⭐", text: "The closest star after the Sun is Proxima Centauri, about 4.2 light-years away." }
    ],
    didYouKnow: "When you look at far-away stars, you see their OLD light. Some of it left the star thousands of years ago, so you are looking back in time!",
    check: { q: "Which colour of star is the hottest?", options: ["Red", "Yellow", "Blue", "Orange"], answer: 2 },
    nasaQuery: "galaxy stars hubble"
  },
  {
    id: "astronauts", icon: "👩‍🚀", title: "Astronauts", color: "#4dabff", visual: "astronaut",
    blurb: "The brave explorers who travel beyond Earth.",
    paragraphs: [
      "Astronauts train for years. They practise in giant swimming pools (to feel weightless), learn to fix machines, study science and learn to work as a team.",
      "In space there is almost no gravity, so everything floats, including astronauts, food and pencils. Astronauts sleep in sleeping bags tied to the wall so they don't drift away!"
    ],
    facts: [
      { icon: "🥇", text: "Yuri Gagarin became the first human in space on 12 April 1961." },
      { icon: "🌕", text: "Neil Armstrong was the first person to walk on the Moon in 1969." },
      { icon: "🇮🇳", text: "Rakesh Sharma became India's first astronaut in 1984. Shubhanshu Shukla visited the ISS in 2025." },
      { icon: "💪", text: "Astronauts exercise about 2 hours a day to keep their bones and muscles strong." }
    ],
    didYouKnow: "A spacesuit is like a tiny personal spaceship. It gives air to breathe, keeps the right temperature, and protects against tiny space dust travelling super fast.",
    check: { q: "Who was the first human in space?", options: ["Neil Armstrong", "Yuri Gagarin", "Rakesh Sharma", "Buzz Aldrin"], answer: 1 },
    nasaQuery: "astronaut spacewalk"
  },
  {
    id: "rockets", icon: "🚀", title: "Rockets and Spacecraft", color: "#ff5d6c", visual: "rocket",
    blurb: "The powerful machines that lift us into space.",
    paragraphs: [
      "A rocket pushes hot gas out of its engines very fast. The gas goes down and the rocket goes UP! This is Newton's rule: every action has an equal and opposite reaction.",
      "To stay in orbit around Earth a spacecraft must fly at about 28,000 km/h. Rockets have stages: parts that fall away when their fuel is used up, so the rocket gets lighter."
    ],
    facts: [
      { icon: "📏", text: "The Saturn V Moon rocket was 110 metres tall, taller than a 30-storey building." },
      { icon: "♻️", text: "Some modern rockets, such as the Falcon 9, land their boosters to be used again." },
      { icon: "🇮🇳", text: "India's ISRO launches rockets like PSLV and GSLV from Sriharikota." },
      { icon: "🛸", text: "Spacecraft types include crew capsules, space shuttles, satellites and space probes." }
    ],
    didYouKnow: "To escape Earth's gravity completely, a spacecraft needs a speed of about 11.2 km every SECOND. That's called escape velocity!",
    check: { q: "Why do big rockets drop parts called stages while flying?", options: ["To get lighter and go faster", "To make noise", "To save paint", "To look cool"], answer: 0 },
    nasaQuery: "rocket launch"
  },
  {
    id: "iss", icon: "🛰️", title: "International Space Station", color: "#2ee6c5", visual: "iss",
    blurb: "A science lab and home that orbits Earth.",
    paragraphs: [
      "The International Space Station (ISS) is a huge science laboratory orbiting about 400 km above Earth. Astronauts from many countries live and work there, and people have lived on it non-stop since November 2000.",
      "It travels at about 28,000 km/h and circles Earth every 90 minutes. Giant solar panels turn sunlight into electricity, and a robotic arm helps move equipment."
    ],
    facts: [
      { icon: "🌍", text: "It was built by the USA, Russia, Europe, Japan and Canada working together." },
      { icon: "🏟️", text: "The ISS is about as big as a football field (109 metres long)." },
      { icon: "🌅", text: "Astronauts see 16 sunrises and sunsets every 24 hours." },
      { icon: "🔬", text: "Experiments there study plants, medicine, materials and how bodies change in space." }
    ],
    didYouKnow: "You can sometimes spot the ISS from your home! It looks like a very bright star moving quickly across the sky. NASA's \"Spot the Station\" website tells you when.",
    check: { q: "About how long does the ISS take to circle Earth once?", options: ["90 minutes", "24 hours", "1 week", "10 seconds"], answer: 0 },
    nasaQuery: "international space station"
  },
  {
    id: "explore", icon: "🔭", title: "Space Exploration", color: "#3ddc84", visual: "explore",
    blurb: "A timeline of humanity's greatest space adventures.",
    paragraphs: [
      "People have always looked up at the sky with questions. In the last 70 years, we have sent satellites, humans, robots and telescopes far beyond Earth.",
      "Space agencies like NASA (USA), ISRO (India), ESA (Europe), Roscosmos (Russia), JAXA (Japan) and CNSA (China) explore space and often work together."
    ],
    facts: [
      { icon: "🛰️", text: "1957: Sputnik 1 became the first artificial satellite." },
      { icon: "🌕", text: "1969: Apollo 11 landed the first humans on the Moon." },
      { icon: "🔭", text: "1990: The Hubble Space Telescope began taking amazing pictures. In 2021 the James Webb Space Telescope followed." },
      { icon: "🔴", text: "2014: India's Mangalyaan reached Mars orbit on its very first try. 2023: Chandrayaan-3 landed near the Moon's south pole." }
    ],
    didYouKnow: "Voyager 1, launched in 1977, is now the farthest human-made object from Earth. It is travelling through interstellar space, between the stars!",
    check: { q: "What was the first artificial satellite sent into space?", options: ["Voyager 1", "Hubble", "Sputnik 1", "Chandrayaan-1"], answer: 2 },
    nasaQuery: "space exploration"
  }
];

// Details for the planet explorer (Eight Planets topic)
const PLANETS = [
  { id: "mercury", name: "Mercury", type: "Rocky", size: 38, distance: "58 million km", year: "88 Earth days", day: "59 Earth days to spin once", moons: "0",
    fact: "Mercury is the smallest planet and has no air to hold in heat: it is scorching by day (about 430 °C) and freezing by night (about −180 °C)." },
  { id: "venus", name: "Venus", type: "Rocky", size: 56, distance: "108 million km", year: "225 Earth days", day: "243 Earth days to spin once", moons: "0",
    fact: "Venus is the hottest planet (about 465 °C) because thick clouds trap heat. It also spins backwards compared to most planets." },
  { id: "earth", name: "Earth", type: "Rocky", size: 60, distance: "150 million km", year: "365 days", day: "24 hours", moons: "1",
    fact: "Earth is the only planet we know that has life. About 71% of its surface is covered by water." },
  { id: "mars", name: "Mars", type: "Rocky", size: 46, distance: "228 million km", year: "687 Earth days", day: "24 hours 37 minutes", moons: "2 (Phobos and Deimos)",
    fact: "Mars is red because of rusty iron in its soil. It has Olympus Mons, the tallest volcano in the Solar System (about 22 km high)." },
  { id: "jupiter", name: "Jupiter", type: "Gas giant", size: 108, distance: "778 million km", year: "12 Earth years", day: "About 10 hours", moons: "More than 90",
    fact: "Jupiter is the biggest planet. Its Great Red Spot is a storm that has raged for hundreds of years and is bigger than Earth." },
  { id: "saturn", name: "Saturn", type: "Gas giant", size: 94, distance: "1,434 million km", year: "29 Earth years", day: "About 10.7 hours", moons: "More than 140",
    fact: "Saturn's beautiful rings are made of billions of pieces of ice and rock. The planet is so light it would float on water!" },
  { id: "uranus", name: "Uranus", type: "Ice giant", size: 74, distance: "2,871 million km", year: "84 Earth years", day: "About 17 hours", moons: "More than 25",
    fact: "Uranus is tipped over on its side, so it rolls around the Sun like a ball. It looks blue-green because of methane gas." },
  { id: "neptune", name: "Neptune", type: "Ice giant", size: 72, distance: "4,495 million km", year: "165 Earth years", day: "About 16 hours", moons: "About 16",
    fact: "Neptune is the farthest planet and has the fastest winds in the Solar System, faster than the speed of sound." }
];
