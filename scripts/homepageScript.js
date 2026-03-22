const API_KEY = '4e3fc3928cefb4246fc83d2b8e660912';
const BASE_URL = 'https://api.themoviedb.org/3';
const IMG_URL = 'https://image.tmdb.org/t/p/w500';

const movieFeed = document.getElementById('movie-feed');
const searchBar = document.getElementById('search-bar');
const searchBtn = document.getElementById('search-btn');
const loader = document.getElementById('loader');

let currentPage = 1;
let favorites = JSON.parse(localStorage.getItem('favorites')) || [];

// Fetch Movies from TMDb
async function fetchMovies(endpoint) {
  try {
    const response = await fetch(endpoint);
    const data = await response.json();
    return data.results; 
  } catch (error) {
    console.error('Error fetching movies:', error);
    return [];
  } 
}

// Rendring of Movies
function renderMovies(movies) {
  if (movies.length === 0) {
    movieFeed.innerHTML = `<p style="color: white; text-align: center;">No movies found.</p>`;
    return;
  }

  movies.forEach(movie => {
    const movieCard = document.createElement('div');
    movieCard.classList.add('movie-card');
    movieCard.innerHTML = `
      <img src="${IMG_URL}${movie.poster_path}" alt="${movie.title}">
      <h5>${movie.title}</h5>
      <i class="fa fa-heart heart-icon ${favorites.some(fav => fav.id === movie.id) ? 'selected' : 'unselected'}" data-movie-id="${movie.id}"></i>
    `;

    // Redirect on Movie Card Click
    movieCard.addEventListener('click', (x) => {
      if (!x.target.classList.contains('heart-icon')) { 
        window.location.href = `movie.html?id=${movie.id}`;
      }
    });

    // Handling Heart Icon Click
    const heartIcon = movieCard.querySelector('.heart-icon');
    heartIcon.addEventListener('click', (x) => {
      x.stopPropagation();
      const movieId = x.target.getAttribute('data-movie-id');
      const movieData = movies.find(m => m.id === parseInt(movieId));
      toggleFavorite(movieData, heartIcon);
    });

    movieFeed.appendChild(movieCard);
  });
}

// Toggle Favorites
function toggleFavorite(movie, heartIcon) {
  const isFavorited = favorites.some(fav => fav.id === movie.id);
  if (isFavorited) {
    favorites = favorites.filter(fav => fav.id !== movie.id); 
    heartIcon.classList.replace('selected', 'unselected');
    alert(`${movie.title} has been removed from favorites.`);
  } else {
    favorites.push(movie);
    heartIcon.classList.replace('unselected', 'selected');
    alert(`${movie.title} has been added to favorites.`);
  }
  localStorage.setItem('favorites', JSON.stringify(favorites));
}

// Load Movies
async function loadMovies() {
  loader.style.display = 'block'; 
  const movies = await fetchMovies(`${BASE_URL}/movie/popular?api_key=${API_KEY}&page=${currentPage}`);
  renderMovies(movies);
  loader.style.display = 'none';
}

// Search Functionality
searchBtn.addEventListener('click', handleSearch);
searchBar.addEventListener('keydown', handleSearch);

async function handleSearch(event) {
  if (event.type === 'click' || (event.type === 'keydown' && event.key === 'Enter')){
    event.preventDefault();

    const query = searchBar.value.trim();
    if (!query) return; 
    
    movieFeed.innerHTML = ''; 
    loader.style.display = 'block'; 
    const movies = await fetchMovies(`${BASE_URL}/search/movie?api_key=${API_KEY}&query=${query}`);
    renderMovies(movies);
    loader.style.display = 'none';
  } 
}

// Responsive Nav
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');
menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('show');
})

// Infinite Scroll
window.addEventListener('scroll', () => {
  if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 500) {
    currentPage++;
    loadMovies();
  }
});

loadMovies();
searchBtn.addEventListener('click', handleSearch);