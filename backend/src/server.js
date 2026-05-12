// backend/src/server.js
require("dotenv").config();
const http = require("http");
const app = require("./app");
const MealService = require("./services/mealdb.service");

const PORT = Number(process.env.PORT || 5000);
const server = http.createServer(app);

(async function bootstrap() {
  try {
    console.log("Preloading aggregated meals (this may take a few seconds)...");
    await MealService.preloadAll();    // only place preload runs
    console.log("Preload complete.");
  } catch (err) {
    console.warn("Preload failed (continuing). Error:", err?.message || err);
  }

  server.listen(PORT, () => {
    console.log(`Backend running → http://localhost:${PORT}`);
  });
})();
