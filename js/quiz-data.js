/* =========================================================
   quiz-data.js – all quiz questions (Member 3)
   To add a question, copy one block and change it.
     q       = the question
     options = exactly 4 answers
     answer  = position of the correct option (0 = first, 1 = second ...)
     why     = short explanation shown after answering
   The quiz shuffles the answer order, so the position can be anything.
   ========================================================= */
const QUIZ_LEVELS = {
  easy: {
    label: "Easy", icon: "🌱", color: "#3ddc84", blurb: "Perfect for new cadets!",
    questions: [
      { q: "Which planet is called the Red Planet?", options: ["Mars", "Venus", "Jupiter", "Mercury"], answer: 0, why: "Mars looks red because its soil contains rusty iron." },
      { q: "What is the name of the galaxy we live in?", options: ["Andromeda", "Milky Way", "Whirlpool", "Sombrero"], answer: 1, why: "Our Solar System is inside the Milky Way galaxy." },
      { q: "What is at the centre of our Solar System?", options: ["The Earth", "The Moon", "The Sun", "Jupiter"], answer: 2, why: "The Sun is a star. Its gravity keeps the planets in orbit." },
      { q: "Which is the biggest planet in our Solar System?", options: ["Earth", "Saturn", "Neptune", "Jupiter"], answer: 3, why: "Jupiter is so big that all the other planets could fit inside it." },
      { q: "Who was the first person to walk on the Moon?", options: ["Neil Armstrong", "Yuri Gagarin", "Rakesh Sharma", "Sunita Williams"], answer: 0, why: "Neil Armstrong stepped onto the Moon in 1969 during Apollo 11." },
      { q: "How many planets are in our Solar System?", options: ["6", "7", "8", "9"], answer: 2, why: "There are 8 planets. Pluto is now called a dwarf planet." },
      { q: "What do astronauts wear to stay safe in space?", options: ["A raincoat", "A spacesuit", "A swimsuit", "A winter jacket"], answer: 1, why: "A spacesuit gives air, the right temperature and protection." },
      { q: "Which planet is famous for its beautiful rings?", options: ["Saturn", "Mars", "Mercury", "Earth"], answer: 0, why: "Saturn's rings are made of ice and rock." },
      { q: "What does the Moon travel around?", options: ["The Sun", "Mars", "The Earth", "Jupiter"], answer: 2, why: "The Moon orbits Earth about once every month." },
      { q: "Where do astronauts live and work while orbiting Earth?", options: ["Moon Castle", "Mars Base", "International Space Station", "Sun Tower"], answer: 2, why: "The ISS is a science laboratory about 400 km above Earth." }
    ]
  },
  medium: {
    label: "Medium", icon: "🚀", color: "#ffd93d", blurb: "For brave pilots with some space knowledge.",
    questions: [
      { q: "Which planet is closest to the Sun?", options: ["Venus", "Mercury", "Earth", "Mars"], answer: 1, why: "Mercury is the closest, only about 58 million km from the Sun." },
      { q: "What force keeps the planets moving around the Sun?", options: ["Magnetism", "Friction", "Gravity", "Wind"], answer: 2, why: "The Sun's gravity pulls the planets so they travel in orbits." },
      { q: "In which year did humans first land on the Moon?", options: ["1957", "1969", "1981", "1999"], answer: 1, why: "Apollo 11 landed on the Moon in 1969." },
      { q: "Which planet spins on its side?", options: ["Uranus", "Mars", "Venus", "Mercury"], answer: 0, why: "Uranus is tilted about 98 degrees, so it rolls around the Sun like a ball." },
      { q: "Which NASA rover landed on Mars in February 2021?", options: ["Opportunity", "Spirit", "Perseverance", "Sojourner"], answer: 2, why: "Perseverance landed in Jezero Crater on 18 February 2021." },
      { q: "About how long does sunlight take to reach Earth?", options: ["8 seconds", "8 minutes", "8 hours", "8 days"], answer: 1, why: "Light travels so fast that it only needs about 8 minutes." },
      { q: "What is Jupiter's Great Red Spot?", options: ["A giant volcano", "A giant storm", "A crater", "A moon"], answer: 1, why: "It is a huge storm, bigger than Earth, that has lasted for hundreds of years." },
      { q: "What is a \"shooting star\" really?", options: ["A meteor", "A comet", "A planet", "A satellite"], answer: 0, why: "A meteor is a space rock burning up as it enters Earth's air." },
      { q: "Which planet is the hottest?", options: ["Mercury", "Mars", "Venus", "Jupiter"], answer: 2, why: "Venus's thick clouds trap heat, making it about 465 °C." },
      { q: "Which gas makes up most of the Sun?", options: ["Oxygen", "Water vapour", "Hydrogen", "Carbon dioxide"], answer: 2, why: "The Sun is mostly hydrogen, which it turns into helium to make energy." }
    ]
  },
  hard: {
    label: "Hard", icon: "🔥", color: "#ff5d6c", blurb: "Only for true Mission Commanders!",
    questions: [
      { q: "What is the largest moon of Saturn?", options: ["Titan", "Europa", "Io", "Triton"], answer: 0, why: "Titan is bigger than the planet Mercury and has a thick atmosphere." },
      { q: "What was the first artificial satellite sent into space?", options: ["Explorer 1", "Sputnik 1", "Hubble", "Apollo 1"], answer: 1, why: "The Soviet Union launched Sputnik 1 in 1957." },
      { q: "Who was the first human to travel into space?", options: ["Neil Armstrong", "John Glenn", "Yuri Gagarin", "Alan Shepard"], answer: 2, why: "Yuri Gagarin orbited Earth on 12 April 1961." },
      { q: "Which dwarf planet is found in the asteroid belt?", options: ["Pluto", "Eris", "Haumea", "Ceres"], answer: 3, why: "Ceres is the largest object in the asteroid belt between Mars and Jupiter." },
      { q: "About how fast does the ISS travel?", options: ["About 280 km/h", "About 2,800 km/h", "About 28,000 km/h", "About 280,000 km/h"], answer: 2, why: "It circles Earth about every 90 minutes at roughly 28,000 km/h." },
      { q: "Which telescope, launched in December 2021, studies the universe in infrared light?", options: ["Hubble", "James Webb", "Kepler", "Chandra"], answer: 1, why: "The James Webb Space Telescope can see very old, distant galaxies." },
      { q: "Which Apollo mission first landed humans on the Moon?", options: ["Apollo 8", "Apollo 11", "Apollo 13", "Apollo 17"], answer: 1, why: "Apollo 11 landed in July 1969." },
      { q: "A light-year is a measure of what?", options: ["Time", "Speed", "Distance", "Brightness"], answer: 2, why: "It is how far light travels in one year, about 9.5 trillion km." },
      { q: "Which planet has the shortest day, at only about 10 hours?", options: ["Earth", "Mars", "Jupiter", "Venus"], answer: 2, why: "Jupiter spins very fast, even though it is the biggest planet." },
      { q: "Olympus Mons, the tallest volcano in the Solar System, is on which planet?", options: ["Mars", "Venus", "Earth", "Mercury"], answer: 0, why: "Olympus Mons on Mars is about 22 km high, nearly three times taller than Mount Everest." },
      { q: "Which Indian mission landed near the Moon's south pole in 2023?", options: ["Mangalyaan", "Chandrayaan-3", "Aditya-L1", "Gaganyaan"], answer: 1, why: "Chandrayaan-3 made India the first country to land near the lunar south pole." }
    ]
  }
};
