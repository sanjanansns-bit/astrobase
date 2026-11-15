/* =========================================================
   nasa.js – talks to NASA's public APIs (Member 4)
   ---------------------------------------------------------
   Three data sources:
     1. APOD  – Astronomy Picture of the Day   (needs API key)
     2. NASA Image & Video Library              (no key needed)
     3. Mars Rover Photos (Curiosity)           (needs API key)

   Every function:
     - uses fetch() with a time limit,
     - never crashes the page (errors are caught),
     - returns SAMPLE content with  fallback: true  if NASA
       can't be reached, so the website always looks good.
   ========================================================= */
const NASA = (function () {
  const C = NASA_CONFIG;

  // ----- Basic helper: fetch JSON, but give up after TIMEOUT_MS -----
  async function fetchJSON(url) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), C.TIMEOUT_MS);
    try {
      const response = await fetch(url, { signal: controller.signal });
      if (!response.ok) throw new Error("NASA answered with status " + response.status);
      return await response.json();
    } finally {
      clearTimeout(timer);
    }
  }

  // ----- Sample content shown when NASA is unreachable -----
  const FALLBACK_APOD = {
    fallback: true,
    title: "Our Home Galaxy: The Milky Way (sample)",
    explanation: "This is sample content because NASA could not be reached right now. " +
      "Every night NASA shares a new space picture with an explanation written by an astronomer. " +
      "Our Milky Way galaxy holds hundreds of billions of stars, and our Sun is just one of them! " +
      "Check your internet connection and press Try Again to see today's real picture.",
    emoji: "🌌",
    date: "",
    media_type: "sample"
  };
  const FALLBACK_PHOTOS = [
    { title: "Sample: The Moon", emoji: "🌕" },
    { title: "Sample: Mars rover", emoji: "🤖" },
    { title: "Sample: A rocket launch", emoji: "🚀" },
    { title: "Sample: The Space Station", emoji: "🛰️" }
  ];

  // ----- 1. Astronomy Picture of the Day -----
  // We remember today's picture in LocalStorage so we don't ask NASA again and again.
  async function getAPOD() {
    const today = new Date().toISOString().slice(0, 10);
    try {
      const cached = JSON.parse(localStorage.getItem("astrobase_apod") || "null");
      if (cached && cached.savedOn === today && cached.data) return cached.data;
    } catch (err) { /* ignore a broken cache */ }

    try {
      const data = await fetchJSON(`${C.APOD_URL}?api_key=${C.API_KEY}&thumbs=true`);
      if (!data || !data.title) throw new Error("Unexpected APOD answer");
      data.fallback = false;
      try { localStorage.setItem("astrobase_apod", JSON.stringify({ savedOn: today, data })); } catch (e) { /* ignore */ }
      return data;
    } catch (err) {
      console.warn("APOD failed, using sample:", err.message);
      return FALLBACK_APOD;
    }
  }

  // ----- 2. NASA Image and Video Library search -----
  // Returns { fallback, photos: [{title, url, description}] }
  async function searchImages(query, count) {
    const max = count || 4;
    try {
      const url = `${C.IMAGE_SEARCH_URL}?q=${encodeURIComponent(query)}&media_type=image`;
      const data = await fetchJSON(url);
      const items = (data.collection && data.collection.items) || [];
      const photos = items
        .filter(it => it.links && it.links[0] && it.data && it.data[0])
        .slice(0, max)
        .map(it => ({ title: it.data[0].title, url: it.links[0].href, description: it.data[0].description || "" }));
      if (photos.length === 0) throw new Error("No photos found");
      return { fallback: false, photos };
    } catch (err) {
      console.warn("Image search failed, using sample:", err.message);
      return { fallback: true, photos: FALLBACK_PHOTOS.slice(0, max) };
    }
  }

  // ----- 3. Mars Rover photos (Curiosity). If this API is down, we try the image library. -----
  async function getMarsPhotos(count) {
    const max = count || 4;
    try {
      const data = await fetchJSON(`${C.MARS_URL}?api_key=${C.API_KEY}`);
      const list = (data.latest_photos || []).slice(0, max).map(ph => ({
        title: `Curiosity rover – ${ph.camera.full_name} (${ph.earth_date})`,
        url: ph.img_src
      }));
      if (list.length === 0) throw new Error("No rover photos");
      return { fallback: false, photos: list };
    } catch (err) {
      console.warn("Mars Rover API failed, trying image library:", err.message);
      return searchImages("curiosity rover mars", max);
    }
  }

  return { getAPOD, searchImages, getMarsPhotos };
})();
