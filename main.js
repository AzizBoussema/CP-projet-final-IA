const moviesData = [
  {
    title: "Inception",
    rating: 8.8,
    release: "2010",
    image: "https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg"
  },
  {
    title: "Interstellar",
    rating: 8.6,
    release: "2014",
    image: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg"
  },
  {
    title: "The Dark Knight",
    rating: 9.0,
    release: "2008",
    image: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg"
  },
  {
    title: "Fight Club",
    rating: 8.8,
    release: "1999",
    image: "https://image.tmdb.org/t/p/w500/bptfVGEQuv6vDTIMVCHjJ9Dz8PX.jpg"
  },
  {
    title: "Pulp Fiction",
    rating: 8.9,
    release: "1994",
    image: "https://image.tmdb.org/t/p/w500/fIE3lAGcZDV1G6XM5KmuWnNsPp1.jpg"
  },
  {
    title: "Forrest Gump",
    rating: 8.8,
    release: "1994",
    image: "https://image.tmdb.org/t/p/w500/saHP97rTPS5eLmrLQEcANmKrsFl.jpg"
  },
  {
    title: "The Matrix",
    rating: 8.7,
    release: "1999",
    image: "https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg"
  },
  {
    title: "Gladiator",
    rating: 8.5,
    release: "2000",
    image: "https://image.tmdb.org/t/p/w500/ehGpN04mLJIrSnxcZBMvHeG0eDc.jpg"
  },
  {
    title: "Joker",
    rating: 8.4,
    release: "2019",
    image: "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg"
  },
  {
    title: "Avatar",
    rating: 7.9,
    release: "2009",
    image: "https://image.tmdb.org/t/p/w500/jRXYjXNq0Cs2TcJjLkki24MLp7u.jpg"
  },
  {
    title: "Titanic",
    rating: 7.9,
    release: "1997",
    image: "https://image.tmdb.org/t/p/w500/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg"
  },
  {
    title: "The Lord of the Rings",
    rating: 8.8,
    release: "2001",
    image: "https://image.tmdb.org/t/p/w500/6oom5QYQ2yQTMJIbnvbkBL9cHo6.jpg"
  }
];

const container = document.getElementById("movies");
const searchInput = document.getElementById("search");
const noResults = document.getElementById("no-results");
const themeToggle = document.getElementById("themeToggle");

function displayMovies(list) {
  container.innerHTML = "";

  if (list.length === 0) {
    noResults.classList.remove("hidden");
    return;
  }

  noResults.classList.add("hidden");

  list.forEach(movie => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <img src="${movie.image}" alt="${movie.title}">
      <div class="card-content">
        <h3>${movie.title}</h3>
        <p>⭐ ${movie.rating}</p>
        <p>📅 ${movie.release}</p>
      </div>
    `;

    container.appendChild(card);
  });
}

searchInput.addEventListener("input", () => {
  const value = searchInput.value.toLowerCase();
  const filtered = moviesData.filter(movie =>
    movie.title.toLowerCase().includes(value)
  );
  displayMovies(filtered);
});

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  themeToggle.textContent =
    document.body.classList.contains("dark") ? "☀️" : "🌙";
});

displayMovies(moviesData);
