// 🍔 Toggle mobile menu
function toggleMenu() {
  document.querySelector(".nav-links").classList.toggle("active");
}

// 🔎 Search Function
const searchInput = document.getElementById("search");
const movies = document.querySelectorAll(".movie-card");

if (searchInput) {
  searchInput.addEventListener("keyup", function () {
    let filter = searchInput.value.toLowerCase();
    movies.forEach((movie) => {
      let title = movie.querySelector("h3").textContent.toLowerCase();
      movie.style.display = title.includes(filter) ? "" : "none";
    });
  });
}

// 🎬 Filter by Genre / Language / Year
function filterMovies(filter) {
  movies.forEach((movie) => {
    const genres = movie.dataset.genre.split(","); // allow multiple genres
    if (
      genres.includes(filter) ||
      movie.dataset.language === filter ||
      movie.dataset.year === filter
    ) {
      movie.style.display = "";
    } else {
      movie.style.display = "none";
    }
  });
}

// 🎬 Movie data
const movieData = {
  weapons: {
    title: "Weapons (2025)",
    genre: "Horror, Mystery",
    year: "2025",
    description:
      "Weapons is a 2025 American mystery horror film directed, written, produced, and co-scored by Zach Cregger. The film stars an ensemble cast including Josh Brolin, Julia Garner, Alden Ehrenreich, Austin Abrams, Cary Christopher, Toby Huss, Benedict Wong, and Amy Madigan. Its plot follows the seemingly inexplicable case of seventeen children from the same classroom who mysteriously run away on the same night at the same time.",
    image: "/images/images.jpg",
    download: "/films/Weapons%20(2025)%20[720p]%20[WEBRip]%20[YTS.MX].zip",
  },
  "Sitaare Zameen Par": {
    title: "Sitaare Zameen Par (2025)",
    genre: "Comedy, Drama",
    year: "2025",
    description:
      "Sitaare Zameen Par is an entertaining and heartwarming film filled with joy, laughter, and happiness. It follows Gulshan, a smug basketball coach sentenced to community service after a drunk driving incident. Assigned to train a team of Neurodivergent adults, he starts off with prejudice and condescension—only to discover that they're the ones teaching him how to truly live.",
    image: "/images/sitaare.jpg",
    download: "/films/Sitaare%20Zameen%20Par%20(2025)%20[720p]%20[YTS.MX].zip",
  },
  "Lilo and Stitch": {
    title: "Lilo & Stitch (2025)",
    genre: "Comedy, Sci-fi",
    year: "2025",
    description:
      "In Lilo & Stitch (2025), a live-action remake of the Disney classic, Experiment 626 escapes galactic custody and crash-lands on Kauaʻi. At the same time, six-year-old Lilo Pelekai and her older sister Nani struggle to stay together after their parents died, while social services threaten to split them up. Lilo adopts 626 (whom she names Stitch), not knowing he’s an alien. As Stitch causes chaos, he slowly learns the meaning of ‘ohana (family), helping to reunite and heal Lilo’s fragile family.",
    image: "/images/lilo.jpg",
    download: "/films/Lilo%20Stitch%20(2025)%20[720p]%20[BluRay]%20[YTS.MX].zip",
  },
};

// 🎯 Load movie details + use movieId for ratings
const params = new URLSearchParams(window.location.search);
const movieId = params.get("id");

if (movieId && movieData[movieId]) {
  const movie = movieData[movieId];

  document.getElementById("movie-img").src = movie.image;
  document.getElementById("movie-img").alt = movie.title;
  document.getElementById("movie-title").textContent = movie.title;
  document.getElementById("movie-genre").textContent = movie.genre;
  document.getElementById("movie-year").textContent = movie.year;
  document.getElementById("movie-desc").textContent = movie.description;
  document.getElementById("movie-download").href = movie.download;
  document.getElementById("movie-download").setAttribute("download", "");

  // Update page title dynamically
  document.title = movie.title + " - Box Office";
} else {
  const details = document.querySelector(".movie-details");
  if (details) {
    details.innerHTML = "<p>Movie not found.</p>";
  }
}

// ⭐ Rating System (per movie)
const stars = document.querySelectorAll(".star");
const ratingDisplay = document.getElementById("rating-display");

// Load saved ratings
let ratings =
  JSON.parse(localStorage.getItem(movieId + "_ratings")) || {
    total: 0,
    count: 0,
  };
updateRatingDisplay();

// Add click listeners to stars
stars.forEach((star) => {
  star.addEventListener("click", () => {
    let value = parseInt(star.getAttribute("data-value"));

    // Update ratings
    ratings.total += value;
    ratings.count += 1;

    // Save to localStorage
    localStorage.setItem(movieId + "_ratings", JSON.stringify(ratings));

    updateRatingDisplay();

    // Highlight selected stars
    stars.forEach((s) => s.classList.remove("active"));
    for (let i = 0; i < value; i++) {
      stars[i].classList.add("active");
    }
  });
});

// Update rating display
function updateRatingDisplay() {
  if (ratings.count === 0) {
    ratingDisplay.textContent = "Average Rating: 0 (0 votes)";
  } else {
    let average = (ratings.total / ratings.count).toFixed(1);
    ratingDisplay.textContent = `Average Rating: ${average} (${ratings.count} votes)`;
  }
}
