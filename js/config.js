/* =========================================================
   config.js – NASA API settings (Member 4)
   ---------------------------------------------------------
   HOW TO GET YOUR OWN FREE NASA API KEY:
     1. Go to https://api.nasa.gov
     2. Fill in the "Generate API Key" form (name + email).
     3. NASA emails you a key within a minute.
     4. Replace "DEMO_KEY" below with your key.

   ABOUT KEY SAFETY (important for the hackathon!):
     - A website with no backend cannot truly hide a key:
       anyone can press F12 and see it. NASA keys are free and
       low-risk, but still: NEVER put passwords or paid keys here.
     - "DEMO_KEY" works for light use (limited requests per hour).
     - When you add a backend later, move the key to the server
       (an environment variable) and call NASA from there.
     - If you use your own key, add js/config.js to .gitignore
       so it is not uploaded to GitHub (see README).
   ========================================================= */
const NASA_CONFIG = {
  API_KEY: "DEMO_KEY",
  APOD_URL: "https://api.nasa.gov/planetary/apod",
  MARS_URL: "https://api.nasa.gov/mars-photos/api/v1/rovers/curiosity/latest_photos",
  IMAGE_SEARCH_URL: "https://images-api.nasa.gov/search",
  TIMEOUT_MS: 8000 // give up on slow requests after 8 seconds
};
