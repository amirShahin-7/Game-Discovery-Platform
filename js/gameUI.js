export class GameUI {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    this.loader = document.querySelector(".loading");
  }

  showLoader() {
    this.loader.classList.replace("d-none", "d-flex");
  }

  hideLoader() {
    this.loader.classList.replace("d-flex", "d-none");
  }

  async fetchGames(apiUrl, category, options) {
    this.showLoader();
    try {
      const res = await fetch(`${apiUrl}/games?category=${category}`, options);
      if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
      const data = await res.json();
      this.displayGames(data);
    } catch (error) {
      console.error("Error fetching games:", error);
      this.container.innerHTML = `
        <div class="alert alert-danger text-center">
          Failed to load games: ${error.message}
        </div>`;
    } finally {
      this.hideLoader();
    }
  }

  displayGames(games) {
    this.container.innerHTML = "";

    if (!games.length) {
      this.container.innerHTML =
        "<p class='text-center text-white'>No games found.</p>";
      return;
    }

    const cards = games
      .map(
        (game) => `
        <div class="col-md-6 col-lg-4 col-xl-3">
          <div id="${
            game.id
          }" class="card h-100 bg-transparent game-card" role="button">
            <div class="card-body h-100 pb-0">
              <figure class="position-relative">
                <img class="card-img-top h-100" src="${game.thumbnail}" alt="${
          game.title
        }" />
              </figure>
              <figcaption class="d-flex flex-wrap text-white justify-content-between align-items-center mb-1">
                <h3 class="h6 small">${game.title}</h3>
                <span class="badge text-bg-primary p-2 text-capitalize">${
                  game.genre
                }</span>
              </figcaption>
              <p class="card-text text-white small text-center opacity-50">${game.short_description
                .split(" ", 15)
                .join(" ")}</p>
              </div>
              <footer class="card-footer small d-flex justify-content-between align-items-center text-white">
                <span class="badge badge-color p-2">${game.platform}</span>
                <span class="badge badge-color p-2">${game.release_date}</span>
              </footer>
          </div>
        </div>
      `
      )
      .join("");

    this.container.innerHTML = cards;
  }
}
