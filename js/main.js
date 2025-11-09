import { GameUI } from "./gameUI.js";
import { GameDetails } from "./gameDetails.js";

const API_URL = "https://free-to-play-games-database.p.rapidapi.com/api";
const options = {
  headers: {
    "x-rapidapi-key": "ba35c53fa1msh1fd3ffc608c654bp133365jsn96ec6d873182",
    "x-rapidapi-host": "free-to-play-games-database.p.rapidapi.com",
  },
};

const gameCache = new Map();

const ui = new GameUI("gameData", gameCache);
const details = new GameDetails(`${API_URL}/game`);

const categoryButtons = document.querySelectorAll(".nav-link");

categoryButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const category = btn.dataset.category;
    categoryButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    ui.fetchGames(API_URL, category, options);
  });
});

window.addEventListener("load", () => {
  const defaultCategory = "mmorpg";
  const defaultButton = document.querySelector(
    `[data-category="${defaultCategory}"]`
  );
  if (defaultButton) defaultButton.classList.add("active");
  ui.fetchGames(API_URL, defaultCategory, options, true);
});

document.getElementById("gameData").addEventListener("click", (e) => {
  const card = e.target.closest(".game-card");
  if (!card) return;
  const gameId = card.id;
  details.fetchGameDetails(gameId);
});
