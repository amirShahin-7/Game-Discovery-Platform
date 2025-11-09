export class GameDetails {
  constructor(apiUrl) {
    this.apiUrl = apiUrl;
    this.detailsSection = document.getElementById("gameDetails");
    this.mainSection = document.getElementById("gameData");
    this.mynav = document.querySelector(".mynav");
    this.hero = document.querySelector(".hero-img");
  }

  async fetchGameDetails(id) {
    if (!id || isNaN(id)) {
      throw new Error("Invalid game ID");
    }
    try {
      this.showLoader();

      const options = {
        headers: {
          "x-rapidapi-key":
            "ba35c53fa1msh1fd3ffc608c654bp133365jsn96ec6d873182",
          "x-rapidapi-host": "free-to-play-games-database.p.rapidapi.com",
        },
      };

      const response = await fetch(`${this.apiUrl}?id=${id}`, options);
      const data = await response.json();

      this.displayDetails(data);
    } catch (error) {
      console.error("Error fetching game details:", error);
      this.detailsSection.innerHTML = `<p class='text-danger text-center'>Failed to load details.</p>`;
    } finally {
      this.hideLoader();
    }
  }

  displayDetails(game) {
    this.hero.classList.add("d-none");
    this.mainSection.classList.add("d-none");
    this.mynav.classList.add("d-none");
    this.detailsSection.classList.remove("d-none");

    this.detailsSection.innerHTML = `
      <div class="container py-5">
        <header
            class="d-flex flex-wrap align-items-center justify-content-between"
          >
            <h1 class="text-center h3 py-4">Details Game</h1>
            <button id="backBtn" class="btn btn-outline-info mb-4 text-white">Back</button>
        </header>
        <div class="row g-4 align-items-center">
          <div class="col-lg-4">
            <img src="${game.thumbnail}" alt="${game.title}" class="w-100 rounded" />
          </div>
          <div class="col-lg-8 text-white">
            <h2>Title: ${game.title}</h2>
            <ul class="list-unstyled my-3 d-flex flex-column flex-wrap gap-3">
            <li><strong>Category:</strong> <span class="badge bg-primary">${game.genre}</span> </li>
            <li><strong>Platform:</strong> <span class="badge bg-primary"> ${game.platform}</span></li>
            <li><strong>Status:</strong> <span class="badge bg-primary"> ${game.status}</span></li>
            <li><strong>Release Date:</strong> <span class="badge bg-primary"> ${game.release_date}</span></li>
            <p class="small">${game.description}</p>
            </ul>
            <a href="${game.game_url}" target="_blank" class="view-btn btn btn-outline-warning">Play Now</a>
          </div>
        </div>
      </div>
    `;

    document.getElementById("backBtn").addEventListener("click", () => {
      this.detailsSection.classList.add("d-none");
      this.mainSection.classList.remove("d-none");
      this.mynav.classList.remove("d-none");
      this.hero.classList.remove("d-none");
    });
  }

  showLoader() {
    document.querySelector(".loading").classList.replace("d-none", "d-flex");
  }

  hideLoader() {
    document.querySelector(".loading").classList.replace("d-flex", "d-none");
  }
}
