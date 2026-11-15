/* =========================================================
   art.js – cartoon drawings made with code (Member 1)
   No image files needed: the astronaut and rocket are SVG,
   the planets are CSS gradients (see style.css section 8).
   ========================================================= */
const Art = (function () {
  let uid = 0; // makes gradient ids unique when 2 drawings share a page

  // Friendly cartoon astronaut. size = width in pixels.
  // suit = optional colour (boots and antenna), e.g. "#ff7a3d"
  function astronaut(size, suit) {
    const id = "av" + ++uid;
    const w = size || 220;
    const c = suit || "#ff7a3d";
    return `
<svg class="astronaut-svg" viewBox="0 0 200 260" width="${w}" role="img" aria-label="Friendly cartoon astronaut waving" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#3b4cff"/><stop offset="1" stop-color="#1b1f6b"/>
    </linearGradient>
  </defs>
  <!-- backpack -->
  <rect x="46" y="96" width="108" height="98" rx="24" fill="#c3cbf5"/>
  <!-- legs + boots -->
  <rect x="66" y="172" width="30" height="62" rx="15" fill="#fff"/>
  <rect x="104" y="172" width="30" height="62" rx="15" fill="#fff"/>
  <rect x="58" y="222" width="42" height="26" rx="13" fill="${c}"/>
  <rect x="100" y="222" width="42" height="26" rx="13" fill="${c}"/>
  <!-- body -->
  <rect x="54" y="98" width="92" height="92" rx="32" fill="#fff"/>
  <!-- chest panel -->
  <rect x="78" y="126" width="44" height="28" rx="9" fill="#e2e7ff"/>
  <circle cx="90" cy="140" r="5" fill="#ff5d6c"/><circle cx="101" cy="140" r="5" fill="#ffd93d"/>
  <circle cx="112" cy="140" r="5" fill="#3ddc84"/>
  <!-- left arm -->
  <rect x="30" y="112" width="26" height="62" rx="13" fill="#fff" transform="rotate(14 43 120)"/>
  <circle cx="34" cy="176" r="13" fill="#ffd93d"/>
  <!-- right arm (waving) -->
  <g class="wave-arm">
    <rect x="144" y="76" width="26" height="62" rx="13" fill="#fff" transform="rotate(-24 157 130)"/>
    <circle cx="170" cy="72" r="13" fill="#ffd93d"/>
  </g>
  <!-- flag patch -->
  <rect x="34" y="130" width="18" height="12" rx="3" fill="#ff5fa2" transform="rotate(14 43 136)"/>
  <!-- helmet -->
  <circle cx="100" cy="70" r="56" fill="#fff" stroke="#dfe5ff" stroke-width="4"/>
  <rect x="58" y="38" width="84" height="62" rx="30" fill="url(#${id})"/>
  <!-- face in the visor -->
  <circle cx="84" cy="66" r="8" fill="#fff"/><circle cx="116" cy="66" r="8" fill="#fff"/>
  <circle cx="86" cy="67" r="4" fill="#0b1033"/><circle cx="118" cy="67" r="4" fill="#0b1033"/>
  <circle cx="88" cy="65" r="1.6" fill="#fff"/><circle cx="120" cy="65" r="1.6" fill="#fff"/>
  <path d="M86 80 Q100 94 114 80" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
  <circle cx="72" cy="80" r="5" fill="#ff5fa2" opacity=".55"/><circle cx="128" cy="80" r="5" fill="#ff5fa2" opacity=".55"/>
  <!-- visor shine -->
  <ellipse cx="76" cy="50" rx="12" ry="6" fill="#fff" opacity=".35" transform="rotate(-25 76 50)"/>
  <!-- antenna -->
  <line x1="100" y1="14" x2="100" y2="2" stroke="#c3cbf5" stroke-width="4" stroke-linecap="round"/>
  <circle cx="100" cy="4" r="6" fill="${c}"/>
</svg>`;
  }

  // Cartoon rocket. flame = true draws the engine fire.
  function rocket(size, flame) {
    const w = size || 120;
    return `
<svg class="rocket-svg" viewBox="0 0 100 200" width="${w}" role="img" aria-label="Cartoon rocket" xmlns="http://www.w3.org/2000/svg">
  ${flame ? '<g class="flame"><path d="M38 150 Q50 205 62 150 Z" fill="#ff7a3d"/><path d="M43 150 Q50 190 57 150 Z" fill="#ffd93d"/></g>' : ""}
  <path d="M50 6 C78 34 82 82 78 148 L22 148 C18 82 22 34 50 6 Z" fill="#fff" stroke="#dfe5ff" stroke-width="3"/>
  <path d="M50 6 C62 20 68 34 71 48 L29 48 C32 34 38 20 50 6 Z" fill="#ff5d6c"/>
  <circle cx="50" cy="82" r="17" fill="#4dabff" stroke="#c3cbf5" stroke-width="5"/>
  <ellipse cx="45" cy="76" rx="5" ry="3" fill="#fff" opacity=".6"/>
  <path d="M22 148 L22 112 L2 152 Z" fill="#ff7a3d"/><path d="M78 148 L78 112 L98 152 Z" fill="#ff7a3d"/>
  <rect x="34" y="144" width="32" height="12" rx="5" fill="#8d96d9"/>
  <rect x="30" y="112" width="40" height="8" rx="4" fill="#ffd93d"/>
</svg>`;
  }

  // A CSS planet. name = mercury, venus, earth, mars, jupiter, saturn, uranus, neptune, sun, moon
  function planet(name, size) {
    const s = size || 60;
    return `<span class="planet planet-${name}" style="width:${s}px;height:${s}px" aria-hidden="true"></span>`;
  }

  return { astronaut, rocket, planet };
})();
