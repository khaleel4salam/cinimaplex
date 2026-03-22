const API_KEY = '4e3fc3928cefb4246fc83d2b8e660912';
const BASE_URL = 'https://api.themoviedb.org/3';
const IMG_URL = 'https://image.tmdb.org/t/p/w500';

const params = new URLSearchParams(window.location.search);
const movieId = params.get('id');

// DOM Elements
const moviePoster = document.getElementById('movie-poster');
const movieTitle = document.getElementById('movie-title');
const movieReleaseDate = document.getElementById('movie-release-date');
const movieGenres = document.getElementById('movie-genres');
const movieOverview = document.getElementById('movie-overview');
const movieTrailer = document.getElementById('movie-trailer');

// Fetch movie details
async function fetchMovieDetails(movieId) {
  try {
    const response = await fetch(`${BASE_URL}/movie/${movieId}?api_key=${API_KEY}&append_to_response=videos`);
    if (!response.ok) throw new Error(`Error fetching movie details: ${response.statusText}`);
    return await response.json();
  } catch (error) {
    console.error(error);
    alert('Failed to fetch movie details. Please try again.');
  }
}

// Render movie details
async function renderMovieDetails() {
  const movie = await fetchMovieDetails(movieId);

  if (!movie) return;

  moviePoster.src = `${IMG_URL}${movie.poster_path}`;
  moviePoster.alt = movie.title;
  movieTitle.textContent = movie.title;
  movieReleaseDate.textContent = `Release Date: ${movie.release_date || 'Unknown'}`;
  movieGenres.textContent = `Genres: ${movie.genres.map(genre => genre.name).join(', ') || 'N/A'}`;
  movieOverview.textContent = movie.overview || 'No overview available.';

  const trailer = movie.videos.results.find(video => video.type === 'Trailer' && video.site === 'YouTube');
  if (trailer) {
    movieTrailer.src = `https://www.youtube.com/embed/${trailer.key}`;
  } else {
    movieTrailer.style.display = 'none';
  }
}

renderMovieDetails();