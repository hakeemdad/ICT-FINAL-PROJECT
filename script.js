// --- MOVIE DATA ---
const movies = [
  { 
    id: 1,
    title: "Inception",
    genre: "Sci-Fi",
    img: "Interception.jpg",
    trailer: "https://youtu.be/YoHD9XEInc0",
    desc: "A thief who steals corporate secrets through dream-sharing technology."
  },
  { 
    id: 2,
    title: "Avatar",
    genre: "Adventure",
    img: "Avatar.jpg",
    trailer: "https://youtu.be/5PSNL1qE6VY",
    desc: "A Marine on an alien planet torn between duty and compassion."
  },
  { 
    id: 3,
    title: "Interstellar",
    genre: "Sci-Fi",
    img: "Intersteller.jpg",
    trailer: "https://youtu.be/zSWdZVtXT7E",
    desc: "A journey through space to save humanity from extinction."
  }
];


// --- FEATURED MOVIES ON HOME ---
const featuredGrid = document.getElementById("featuredGrid");
if (featuredGrid) {
  featuredGrid.innerHTML = movies.map(m => `
    <div class="movie-card" onclick="openMovie(${m.id})">
      <img src="${m.img}">
      <h4>${m.title}</h4>
    </div>
  `).join("");
}


// --- MOVIE LIST PAGE ---
function showMovies(list) {
  const movieList = document.getElementById("movieList");
  if (!movieList) return;

  movieList.innerHTML = list.map(m => `
    <div class="movie-card" onclick="openMovie(${m.id})">
      <img src="${m.img}">
      <h4>${m.title}</h4>
      <p>${m.genre}</p>
    </div>
  `).join("");
}

showMovies(movies);


// SEARCH
const searchBox = document.getElementById("searchBox");
if (searchBox) {
  searchBox.addEventListener("input", () => {
    const word = searchBox.value.toLowerCase();
    showMovies(movies.filter(m => m.title.toLowerCase().includes(word)));
  });
}


// --- OPEN MOVIE PAGE ---
function openMovie(id) {
  localStorage.setItem("movieID", id);
  window.location.href = "movie.html";
}


// --- MOVIE DETAIL PAGE ---
const moviePage = document.getElementById("moviePage");
if (moviePage) {
  const id = localStorage.getItem("movieID");
  const movie = movies.find(m => m.id == id);

  moviePage.style.backgroundImage = `url(${movie.img})`;

  moviePage.innerHTML = `
    <div class="detail-box">
      <h2>${movie.title}</h2>
      <p><b>Genre:</b> ${movie.genre}</p>
      <p>${movie.desc}</p>

      <button onclick="window.open('${movie.trailer}')">Watch Trailer</button>
      <button onclick="goBooking()">Book Seat</button>
    </div>
  `;
}


// --- GO TO BOOKING ---
function goBooking() {
  window.location.href = "booking.html";
}


// --- BOOKING PAGE ---
const seatContainer = document.getElementById("seatContainer");
if (seatContainer) {
  for (let i = 0; i < 40; i++) {
    const seat = document.createElement("div");
    seat.className = "seat";
    seat.addEventListener("click", () => seat.classList.toggle("selected"));
    seatContainer.appendChild(seat);
  }

  document.getElementById("bookBtn").onclick = () => {
    const total = document.querySelectorAll(".seat.selected").length;
    document.getElementById("bookMsg").innerText =
      total > 0 ? `✔ You booked ${total} seat(s)!` : "Please select at least one seat.";
  };
}
